# Independent check, round 2: Larimer County Court, Small Claims Division, 8th JD, Larimer County Sheriff

Staging file: `legal-tracker/research/staging/court-larimer.csv` (19 rows, after round 1's fixes). Checked 2026-12-03 from disk only. I did not edit the CSV, and I did not take round 1's or the drafter's reading as given.

**Counts: 19 checked. OK 15, MINOR 2, SERIOUS 2.**

SERIOUS: `crt-co-larimer-sheriff-removed-property` (round 1's rewrite drops the lien's limits and conditions), `crt-co-larimer-sc-filing` (the venue line invites reliance on the deposit exception).

MINOR: `crt-co-8jd-ao-2019-16-efiling`, `crt-co-larimer-fed-mediation`.

What I did:
- **Quotes.** I split every quote on `[...]`, normalized it (NFKC, curly quotes, dashes, whitespace) and searched each piece in `larimer/txt/` and `ocr/`, `rules/` and the official C.R.S. 2026 titles 13, 30 and 38. **All pieces were found verbatim.** I rendered AO 2019-16 (both pages) at 100 dpi: the handwritten date "5th of September, 2019" and Chief Judge Stephen E. Howard's signature are on page 2, so round 1's date fix is right. Items 3 and 5 on page 1 match the row.
- **Related ids.** Every `crt-`/`co-`/`edu-` id named in a rule, note or lease_row exists in `court-rules-CO.csv`, the staging file or `lease-clauses.csv` (`edu-post-writ-possessions-co`). I read the statewide rows that the Larimer rows rely on.
- **Higher law read in full:**
  - C.R.S. 13-40-111(1); 112; 113(1), (4); 113.5; 115; 122 (whole).
  - C.R.S. 13-6-303; 403; 405; 407; 410; 411.5; 415.
  - C.R.S. 30-1-104 ((1)(a)-(b.5), (h.5), (gg), (1.5), (2)); 30-1-109.
  - C.R.S. 38-20-101, 102, 107, 108, 109, 111-115 and 116 ((1)-(2), plus (3)'s structure).
  - C.R.C.P. 306(a), 312(a), 316.5 and 305.5(b)-(d), all on the saved Lexis text.
- **Court and sheriff documents read in full:**
  - Court: the eviction guide; all 14 presentation slides; the Setting Procedures; the Small Claims handout; the Resource Center and Ask-a-Lawyer sheets and the overview paragraph; AO 2025-02, 2025-06, 2016-11, 2016-7, 2019-2, 2019-3, 2019-6, 2007-05 and the amended 2023-1; the magistrate assignments; the county and location pages.
  - Sheriff: the Civil Process page; the Eviction Preparation checklist; the Intake Form.

---

## SERIOUS

### 1. crt-co-larimer-sheriff-removed-property: the title 38 lien is stated without its limits, and 38-20-116 is presented as the whole procedure

Round 1's other changes are accurate against 13-40-122:
- the (2) immunity turns on the officer's lawful directions;
- (3)'s no duty to store, inventory or determine ownership;
- no bailment;
- whether (3)'s loss-or-damage immunity reaches unstored property is for the courts;
- (4)'s two ways to recover storage costs;
- the page and checklist placement difference.

The problem is the new title 38 sentence and the landlord line built on it.

**Sources.**

C.R.S. 38-20-102(3)(a)-(b):
> Any person who rents furnished or unfurnished rooms or apartments for the housekeeping purposes of the person's tenants, as well as the keeper of a trailer court who rents trailer space, shall have a lien upon the tenant's personal property that is then on or in the rental premises. The value of the lien shall be for the amount of unpaid board, lodging, or rent and for reasonable costs incurred in enforcing the lien, not including attorney fees. The lien shall be upon the household furniture, goods, appliances, and other personal property of the tenant and members of the tenant's household then being upon the rental premises but exclusive of pet animals, small kitchen appliances, cooking utensils, beds, bedding, necessary wearing apparel, personal or business records and documents, and the personal effects of the tenant and the members of the tenant's household.
> (b) In the event the tenant has vacated the premises, the landlord shall allow the tenant and members of his household access to the premises at any reasonable time and in a reasonable manner to remove any property not covered by the lien.

C.R.S. 38-20-107(1)-(3):
> In the event that the lienholder does not foreclose the lien by commencing a judicial action within sixty days ... the lien shall terminate.
> (2) If the lienholder sells or otherwise disposes of the property of the owner without substantially complying with this article, the owner is entitled to recover from the lienholder the value of the property, but in no event less than one hundred dollars, and reasonable attorney fees.
> (3) Nothing in this article shall require a lienholder to commence a judicial action to foreclose his lien if the property held is abandoned as defined in section 38-20-116.

C.R.S. 38-20-116(1)-(2):
> (1) Property is presumed to be abandoned if the owner has failed to contact the lienholder for a period of not less than thirty days and the lienholder, in good faith, is without knowledge of any evidence indicating that the owner does not intend to abandon the property.
> (2) ... by registered or certified mail, return receipt requested, signed by the addressee only. The lienholder shall maintain in his records for a period of one year a copy of said notice together with the return receipt signed by the addressee, or, if said notice is returned unclaimed, said notice and the proof of return unclaimed shall be so maintained. If the written notice is returned unclaimed, the lienholder shall publish said notice at least one day in a newspaper in the county in which the property is located ...

C.R.S. 38-20-109(1) (sale after a foreclosure judgment):
> When the lienor has received a judgment and after giving ten days' prior notice of the time and place of such sale, with a description of the property to be sold, by one publication in some newspaper ...

**Problems.**
1. **Exceptions dropped.** The row says a storing landlord recovers costs "by disposing of it under the landlord's lien rights". It doesn't say:
   - the lien reaches only some property: it excludes beds, bedding, necessary clothing, cooking utensils, small kitchen appliances, records and documents, personal effects and pets;
   - it attaches to property "then on or in the rental premises";
   - it secures rent and enforcement costs;
   - property outside the lien must be released on access (102(3)(b)).

   Under 13-40-122(4) the landlord may dispose only "under any lien rights the landlord has".
2. **38-20-116 is not the whole procedure.**
   - Disposal without a court action is allowed only for property that is *abandoned* (107(3)). Abandonment needs the 30 days without contact *and* the lienholder's good-faith lack of contrary evidence. The row drops that second condition.
   - If the tenant does get in touch, the lien is enforced by a foreclosure action, and it ends after 60 days without one (107(1)). A sale then needs a judgment and published notice (109(1)).
   - 116(2) also requires a return receipt signed by the addressee only, newspaper publication if the notice comes back unclaimed, and keeping the records for a year.
3. **The landlord line is unsafe.** "dispose of it only after the title 38 lien notice (38-20-116)" tells a landlord that one mailed notice is enough to dispose of everything stored. That includes exempt items and property the tenant has asked about. A landlord who disposes without substantially complying owes the property's value, at least $100, plus attorney fees (107(2)).
4. **Smaller, same row.**
   - The identity-theft items stay inside "for the landlord to secure and dispose of". These are records and documents, which the lien doesn't cover. The checklist the landlord signs promises a reasonable time "to access their personal property before disposal", but the landlord line says only "later dispose of".
   - The citation field still reads "C.R.S. 13-40-122(2)-(3), (2.5)", which leaves out (4) and title 38.

**Replace** the sentence "Under that part, property is presumed abandoned only after the owner hasn't contacted the lienholder for at least thirty days, and the lienholder must give at least fifteen days' notice by registered or certified mail before disposing of it (C.R.S. 38-20-116(1)-(2))." **with**:
> Under that part, the landlord's lien secures unpaid rent and the reasonable costs of enforcing it (not attorney fees), reaches only the household furniture, goods, appliances and other personal property of the tenant's household then on or in the rental premises, and excludes pet animals, small kitchen appliances, cooking utensils, beds, bedding, necessary wearing apparel, personal or business records and documents, and personal effects (C.R.S. 38-20-102(3)(a)); once the tenant has vacated, the landlord must allow access at any reasonable time to remove property the lien doesn't cover (38-20-102(3)(b)). Property held under the lien may be disposed of without a court action only if it is abandoned: the owner hasn't contacted the lienholder for at least thirty days and the lienholder, in good faith, knows of no evidence that the owner doesn't intend to abandon it (38-20-107(3), 38-20-116(1)); at least fifteen days before disposal, the lienholder sends notice of the manner and date to the owner's last-known address by registered or certified mail, return receipt requested, signed by the addressee only, publishes it once in a county newspaper if it comes back unclaimed, and keeps the notice and receipt for a year (38-20-116(2)). Otherwise the lien is enforced by a foreclosure action and ends if none is started within sixty days (38-20-107(1)), and a sale follows the judgment and ten days' published notice (38-20-109(1)). A lienholder who disposes of property without substantially complying owes its value, at least one hundred dollars, and reasonable attorney fees (38-20-107(2)). Whether the lien reaches property the deputies have already moved outside, and whether storage charges are costs the lien secures, are for the courts.

**Replace** in the "For a landlord:" sentence "keep, secure and later dispose of identity-theft items yourself; if you choose to store the property and want storage costs, dispose of it only after the title 38 lien notice (38-20-116);" **with**:
> keep and secure identity-theft items yourself, allow the same reasonable time to retrieve them, then dispose of them securely; if you choose to store the property and want storage costs, either release it when the tenant pays the storage charges or dispose of it only under the lien: never items the lien excludes (pets, beds, bedding, clothing, cooking utensils, small kitchen appliances, records and documents, personal effects), and only after 38-20-116's abandonment conditions and notice are met, or after a foreclosure judgment;

**Replace** the citation "C.R.S. 13-40-122(2)-(3), (2.5)" **with** "C.R.S. 13-40-122(2)-(4), (2.5); 38-20-102(3), 38-20-107, 38-20-109(1), 38-20-116(1)-(2)". In notes, add that 38-20-102, 107, 109 and 116 were read 2026-12-03.

---

### 2. crt-co-larimer-sc-filing: the landlord line's venue exception goes beyond the cautious course

**Sources.**

C.R.S. 13-6-411.5(2):
> Actions to enforce restrictive covenants and actions arising under part 1 of article 12 of title 38, C.R.S., including, but not limited to, actions involving claims for the recovery of a security deposit or for damage to property arising from a landlord-tenant relationship, may be brought in the county in which the defendant's property that is the subject of the action is situated.

`co-rule-small-claims-venue-check-before-filing` (VERIFIED):
> Whether a landlord's claim for damage beyond the deposit, or for late fees or pet rent ..., can use the exception, given the statute's words 'the defendant's property', is for the courts; the cautious course is not to rely on it and to file where a defendant lives, works, studies or has a business office.

**Problem.** The landlord line says: "file in Larimer only if a defendant lives, works, studies or has a business office there when you file, **or the claim arises under the security deposit law and is about the Larimer rental**". A landlord who keeps a deposit for damage and sues for damage beyond it would read that claim as one "under the security deposit law" and "about the Larimer rental", and would file in Larimer against a tenant who has moved away. That is lesson 6's dismissed claim. In a landlord's suit the rental is not "the defendant's property". The statewide row's cautious course is not to rely on the exception. Round 1 called this line consistent with that row, but it isn't.

**Replace** "file in Larimer only if a defendant lives, works, studies or has a business office there when you file, or the claim arises under the security deposit law and is about the Larimer rental;" **with**:
> file in Larimer only if, on the day you file, a defendant lives, is regularly employed, is a student at a college or university, or has a business office there; as the cautious course, don't rely on the security deposit exception for rent, late fees, pet rent or damage beyond the deposit, since in a landlord's suit the rental isn't 'the defendant's property' (co-rule-small-claims-venue-check-before-filing);

---

## MINOR

### 3. crt-co-8jd-ao-2019-16-efiling: the statewide rule that lets pro se parties register for e-filing is left out

**Source.** C.R.C.P. 305.5(c)(2):
> Where the system and necessary equipment are in place to permit it, pro se parties and government entities and agencies may register to use the E-System.

(305.5(b): "E-Filing and E-Service may be used for all cases filed in county court as the service becomes available.")

**Problem.** The row sizes the order against 13-40-113.5 only. The landlord line says "in a money case, file on paper unless the court authorizes otherwise". The higher rule already lets a pro se party register where the system is in place, and the order's "except as otherwise authorized" leaves room for that. Paper filing is still accepted, so the line is safe, but it is incomplete.

**Replace** "in a money case, file on paper unless the court authorizes otherwise;" **with**:
> in a money case, file on paper, or register for e-filing where the Judicial Branch's system offers it to parties without attorneys (C.R.C.P. 305.5(c)(2), which the order's 'except as otherwise authorized' leaves room for);

Add "C.R.C.P. 305.5(b)-(c)" to the citation.

### 4. crt-co-larimer-fed-mediation: "the mediator will have read the case file" overstates the order

**Source.** AO 2025-02, item 1:
> Court-approved volunteer mediators assigned to FED matters through the Court's mediation program shall be granted access to FED case files, including electronic and physical case records, for the limited purpose of preparing for and conducting mediation.

**Problem.** The order grants access to the file. It doesn't say the mediator reads it.

**Replace** "the mediator will have read the case file;" **with** "the mediator may see the case file (not sealed or confidential records);".

---

## OK (15)

| id | basis |
|---|---|
| crt-co-larimer-filing-locations | AO 2007-05, 2019-3 and 2019-6 text match; 13-6-303 read whole; the Conference Room 305 difference is handled in notes |
| crt-co-larimer-civil-settings | Setting Procedures (both locations, all three settings) match; 13-40-111(1) and C.R.C.P. 312(a) read; the landlord line is framed as the cautious course |
| crt-co-larimer-fed-return-date | Round 1 fix checked against 13-40-112(1)-(2) and 115(1): the mailing is "no later than the next business day following the day on which the plaintiff files the complaint"; personal service only for a victim-survivor who gave notice; possession only after posting. Guide and slides 3 and 13 match |
| crt-co-larimer-fed-answer-service | Slide 5 verbatim; 113.5(1)(e) read; the "doesn't mesh" is sized right |
| crt-co-larimer-fed-hearing-after-answer | Round 1 fix checked against 316.5(b) ("Except as provided by statute"; pretrial conference; sanctions including attorney fees) and 13-40-113(4)(a), (a.5), (b); the exceptions are kept |
| crt-co-larimer-fed-remote-participation | Guide matches; 113.5(1)(a), (2) and 113(4)(c) stated correctly |
| crt-co-larimer-clerk-filing | Hours, phones and the email match the county and location pages; AO 2019-2 items 1, 2, 4 and 7 match; 113.5(1)(b), (c)(II) and (e) right |
| crt-co-larimer-self-help | Resource Center sheet, Ask-a-Lawyer sheet and overview match |
| crt-co-larimer-sheriff-service-request | Page and Intake Form match; 30-1-104(1)(a.5), (b.5), (h.5)(II) and 30-1-109 read; 13-40-112 kept |
| crt-co-larimer-sheriff-writ-scheduling | Page and checklist match; 13-40-115(3) and 122(1), (2.5) read; the timing exceptions are carried through crt-co-writ-timing |
| crt-co-larimer-sheriff-writ-fee | (gg), (1.5) and (2) read; the $200 and two-hour limits, the accounting condition and once per location are right; the conflict is sized right |
| crt-co-larimer-sc-service-exhibits | Handout matches; 13-6-415 read; 504 row consistent; the "must be personally served" mismatch is sized right |
| crt-co-larimer-sc-magistrates-efiling | AO 2025-06, assignments (July 10, 2026, 2A Siegel, small claims) and AO 2016-11 match; 13-6-405(3)-(4) and 410 read |
| crt-co-8jd-transcripts-audio | Amended 2023-1 read in full; both exceptions kept; AO 2019-2 item 4 matches; 13-6-410 read |
| crt-co-8jd-ao-2016-7-closures | AO 2016-7 I.A-D and II.A-B match; the county page's December 11, 2026 early closing matches; 306(a)(1)-(2) read |

**Outside this unit (no finding):** the VERIFIED statewide row `crt-co-writ-property-immunity` uses the same short form ("disposing of it under title 38 article 20 part 1 lien rights"). It is accurate but has none of the limits above. If the Legal Tracker relies on it for disposal steps, it could take a targeted fix like finding 1.
