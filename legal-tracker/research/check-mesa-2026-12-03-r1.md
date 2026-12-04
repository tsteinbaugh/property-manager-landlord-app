# Independent check, round 1: Mesa County Court, Small Claims Division, 21st JD, Mesa County Sheriff

Staging file: `legal-tracker/research/staging/court-mesa.csv` (16 rows). I checked it on 2026-12-03 from disk only, with no fetches, and did not edit the CSV.

**Counts: 16 checked. OK 9, MINOR 6, SERIOUS 1.**

SERIOUS: `crt-co-mesa-sheriff-notices`.
MINOR: `crt-co-mesa-sheriff-writ-fee`, `crt-co-mesa-clerk-filing`, `crt-co-mesa-sheriff-property-pets`, `crt-co-mesa-sheriff-writ-execution`, `crt-co-mesa-fed-hearings-not-published`, `crt-co-mesa-sheriff-pamphlet-summons`.

What I did:
- **Quotes.** I split each quote on `[...]`, applied NFKC, folded curly quotes and dashes, and collapsed whitespace. I then searched each piece in `courts/mesa/` (HTML text, `txt/`, `ocr/`, and `pdftotext` of every Mesa PDF), the Douglas copy of the E-Filing for Non-Attorneys page, `rules/lexis/`, and C.R.S. 2026 titles 13, 30 and 38. Every piece was found verbatim.
- **AO 15-03 page image** (`ao-15-03-transcripts.pdf`, 100 dpi). The quoted passages match the image word for word: "This district has no court reporters.", the "unable to provide copies ... reasonable charge for this service" paragraph, the V.E.3. paragraph, "Done this 29th day of July, 2015", "(replacing 05-07)", and the Chief Judge's signature (Bottger).
- **Higher law read in full** (official C.R.S. 2026):
  - 13-6-410; 13-6-501.
  - 13-40-104(1), (4); 106; 107; 108; 111; 112; 113(4); 113.5; 115; 117; 118; 119; 120; 122.
  - 38-12-1302; 1303; 1304; 1305; 38-20-102; 107; 109; 116(1)-(2).
  - 30-1-104 (whole); 105.5; 106; 108; 109; 116.
  - C.R.C.P. 507 and 515.
- **Related ids.** Every `crt-`, `co-` and `edu-` id in the rows exists in `court-rules-CO.csv`, the staging files or `lease-clauses.csv`.
- **Points asked about:**
  - **The writ fee.** The conflict is real and sized right. The $63 per deputy-hour starts after the included hour, so an eviction that ends between one and two hours can run past $200 in actual expenses. (gg) allows that only "if the work performed exceeds two hours in duration".
    - The base fees aren't a conflict, and this can be shown rather than left open. The two zone fees differ by $25.50, exactly the Zone 2 minus Zone 1 mileage ($33.00 - $7.50). So each writ fee is $186.00 plus one zone mileage fee, which is under $200.
    - The order of possession's hourly charge has the same problem and isn't flagged. The rows also leave "prepay" and "after a detailed accounting" side by side, as Adams did in round 1. (MINOR below.)
  - **Remote (13-40-113.5).** The row is sized right:
    - The statute's "shall allow either party and any witness to choose" applies to a residential action in county court.
    - The page's prior-approval rule can't condition that choice.
    - The 48-hour discretion, the in-person reset within a week "to the extent practicable" and the default bar are each stated correctly.
    - Outside that case, the court's approval rule and CJD 23-03 apply.
  - **AO 15-03 against 13-6-410.** The difference is limited to small claims appeals. 13-6-410 reads as quoted, and Rule 519 sends small claims appeals to 13-6-410. The 118 deposit is right: not perfected without it at filing, and "shall affirm" on the appellee's motion for a later miss. 120 is right for appeals from district court.
  - **AO 2024-10 against 13-6-501(5).** The AO's "with the parties' consent" for FED and money trials matches (5): waiver on the record, with a re-referral to a judge on failure or objection.
    - The traffic and civil infraction carve-out in (5) doesn't touch landlord cases.
    - The small claims distinction (13-6-405, Rule 511(b), no consent needed) matches the VERIFIED `co-rule-511-b-small-claims-magistrate`.
    - The division and name changes match `judges-staff.html` and `virtual-courtrooms.html`: Garcia in 6, Hardin in 7, Acker in 4, Scott in 3.
  - **Zone mileage.** (h.5)(II) is quoted with "during a sheriff's operational period". The 105.5(1)-(2) restatement matches the fee schedule. The (a.5) $35, (b.5) $20 and (g) $20 caps match.
  - **Posting-only judgment** gives possession only (115(1)-(2)). **Next-business-day mailing** (112(2), (4)): the pamphlet's "next day" meets it. **Rule 306(a)** counts backward. **The 49-day expiry** is at 115(3). **Victim-survivor service** (112(1): personal service only, triggered by the defendant's written or actual notice). Each is stated correctly.

---

## SERIOUS

### crt-co-mesa-sheriff-notices: SERIOUS (the pamphlet's list of what a notice must say is never sized against 13-40-106)

The pamphlet (sheriff-eviction-pamphlet.pdf, Step One) tells the landlord what the notice must contain:
> This notice must set forth the grounds for the landlord's demand for possession of the property, the date/time that the tenancy will terminate, the name(s) of all tenants or occupants needing to vacate and must be signed by the landlord or his agent/attorney.

C.R.S. 13-40-106 requires more:
> (1) ... specifying the grounds of the demandant's right to the possession of the premises, including a specific description of the alleged violation or no-fault eviction grounds, describing the premises, and indicating the date and time when the premises shall be delivered up ... (2) The demand or notice required by section 13-40-104 or 38-12-1303 must also include a statement that a residential tenant who receives supplemental security income, social security disability insurance ... or cash assistance through the Colorado works program ... has a right to mediation prior to the landlord filing an eviction complaint ... (3) ... must be written in English, Spanish, or any other language that the landlord knows, or has reason to know, is the primary language of the tenant. (4) If the demand or notice ... includes a demand for unpaid rent, the demand or notice must include a statement that if the tenant has experienced unlawful sexual behavior, stalking, domestic violence, or domestic abuse that has caused the tenant to miss a rent payment, the tenant may provide the landlord with documentation ... and is entitled to a repayment plan ...

A landlord who writes a notice from the pamphlet's list serves a defective demand: no mediation statement, no language rule, no repayment-plan statement, no description of the premises. The row is the Mesa sheriff-notices row, and the brief asks that it be read against 106 in full. But it neither quotes this list nor cites 106. The landlord line's pointer to the JDF forms helps only a landlord who uses them.

Two smaller gaps in the same row, fixed together:
- The row calls the pamphlet's "relative over the age of 18" narrower, but says nothing of its "other occupant". That phrase gives no age, so it is wider than 108(1)'s "a person or a member of the tenant's family who is older than fifteen years of age, residing on or in charge of the premises".
- The landlord line says to try personal service on two separate days before posting. For a victim-survivor tenant that isn't enough: 108(2) requires "all reasonable efforts" at personal service, and after three failed attempts, posting plus certified mail or a courier. The rule body says this, but the landlord line doesn't.
- The CARES Act 30-day notice, which the Adams and El Paso sheriff-notice rows carry, is missing.

**Fixes.**

1. Replace:
> ; the pamphlet's 'relative over the age of 18' is narrower than the statute's 'older than fifteen years' and isn't a conflict. The statutes control.

with:
> ; the pamphlet's 'relative over the age of 18' is narrower than the statute's 'older than fifteen years' and isn't a conflict, but its 'other occupant', with no age given, is wider than the statute's 'a person or a member of the tenant's family who is older than fifteen years of age, residing on or in charge of the premises' (13-40-108(1)). The pamphlet's list of what the notice must say (the grounds, the date and time the tenancy ends, the names, and a signature) is incomplete: a demand or notice under 13-40-104 or 38-12-1303 must also give a specific description of the alleged violation or no-fault grounds and describe the premises; state that a residential tenant who receives SSI, SSDI or Colorado Works cash assistance has a right to mediation before the landlord files; be in English, Spanish or any other language the landlord knows, or has reason to know, is the tenant's primary language; and, if it demands unpaid rent, state that a tenant whose missed rent was caused by unlawful sexual behavior, stalking, domestic violence or domestic abuse may provide documentation and is entitled to a repayment plan (13-40-106(1)-(4); crt-co-demand-contents). At a property covered by the federal CARES Act, the landlord must give 30 days' notice before filing (crt-co-cares-30-day-notice). The statutes control.

2. In the landlord line, replace:
> try personal service on two separate days before posting.

with:
> make sure the notice has everything 13-40-106 requires; leave it only with the tenant or with a person or family member older than fifteen who lives there or is in charge of the premises; try personal service on two separate days before posting; and if the tenant has given you written or actual notice of being a victim-survivor, make every reasonable effort to serve that tenant personally, and only after three failed attempts post the notice and also send it by certified mail or a courier with proof of delivery.

3. In `citation`, replace:
> Mesa County Sheriff's Office, Evictions page (FAQ) and The Eviction Process pamphlet (2024), Step One; C.R.S. 13-40-104(1)(d), (e), 13-40-107, 13-40-108, 38-12-1302(1), 38-12-1303(1), (3), (5)

with:
> Mesa County Sheriff's Office, Evictions page (FAQ) and The Eviction Process pamphlet (2024), Step One; C.R.S. 13-40-104(1)(d), (e), 13-40-106, 13-40-107, 13-40-108, 38-12-1302(1), 38-12-1303(1), (3), (5)

Optional: add the pamphlet sentence quoted above to `quote` (it is verbatim in `sheriff-eviction-pamphlet.pdf`).

---

## MINOR

### crt-co-mesa-sheriff-writ-fee: MINOR (order of possession not sized; "prepay" next to "accounting"; the base-fee computation is available)

The fee schedule:
> Order of Possession $ 75.00 + mileage + $ 63.00 per hour / per deputy

> Mileage on all Civil Matters: ZONE 1: $ 7.50 (per attempt) ZONE 2: $ 33.00 (per attempt)

> FEES FOR SERVICE MUST BE PAID IN ADVANCE

C.R.S. 30-1-116(1):
> Except as provided in section 30-1-106, every officer shall collect every fee, as prescribed, for services performed by him or her in advance, if the same can be ascertained

30-1-106(2):
> A sheriff shall have the authority to establish billing accounts for licensed attorneys and licensed collection agencies that have a principal office located in the state.

30-1-109:
> Any person liable for any costs or fees shall be entitled to receive on demand a certified bill of the same in which the items of service and the charges therefor shall be specifically stated.

**Fixes.**

1. Replace:
> which (gg) doesn't allow for work within two hours. The statute controls.

with:
> which (gg) doesn't allow for work within two hours. The order of possession's hourly charge has the same problem: $75 plus $63 per deputy-hour from the first hour passes $200 once more than about two deputy-hours are billed (two deputies for an hour and a half: $75 + $189 = $264), within two hours of work. Sheriffs collect fees in advance where they can be worked out, except for billing accounts a sheriff may set up for licensed attorneys and licensed collection agencies with a principal office in Colorado (30-1-116(1), 30-1-106(2)); anyone liable for a fee may demand a certified fee bill (30-1-109). The statute controls.

2. Replace:
> For a landlord: prepay the zone fee; if billed for extra deputy hours, ask for the detailed accounting under (gg) and point out

with:
> For a landlord: prepay the zone fee, as the sheriff requires; you are entitled to a detailed accounting of the sheriff's actual expenses under (gg) and may demand a certified fee bill (30-1-109); if billed for extra deputy hours, point out

3. In `notes`, replace:
> How much of each writ fee is mileage isn't published, so whether the base fee alone stays under $200 in actual expenses can't be computed; the row doesn't call the base fees a conflict.

with:
> The two zone writ fees differ by $25.50 ($219.00 - $193.50), exactly the Zone 2 minus Zone 1 civil mileage ($33.00 - $7.50), so each writ fee reads as $186.00 plus one zone mileage fee: under the $200 cap on actual expenses, so the row doesn't call the base fees a conflict.

4. In `citation`, replace:
> MCSO Civil Fees for Service (Revised January 1, 2024); Writ of Restitution - Eviction Procedures form (Revised December 2019); C.R.S. 30-1-104(1)(gg), (2)

with:
> MCSO Civil Fees for Service (Revised January 1, 2024); Writ of Restitution - Eviction Procedures form (Revised December 2019); C.R.S. 30-1-104(1)(gg), (2), 30-1-106(2), 30-1-109, 30-1-116(1)

### crt-co-mesa-clerk-filing: MINOR (the landlord line says any case can be e-filed once open)

The statewide E-Filing for Non-Attorneys page (douglas/e-filing-non-attorneys.html):
> Colorado Courts E-filing is only available for certain case types. The system is only available in domestic relations (DR) and eviction cases.

A landlord without an attorney in a county money case can't e-file later papers.

**Fix.** Replace:
> without an attorney, file on paper; after the case is open you may e-file or email later papers.

with:
> without an attorney, file on paper; once an eviction case is open you may e-file later papers in it (e-filing for non-attorneys is 'only available in domestic relations (DR) and eviction cases'), and in any case you may email later papers (crt-co-21jd-email-filing).

### crt-co-mesa-sheriff-property-pets: MINOR (38-20-116 conditions dropped)

C.R.S. 38-20-116:
> (1) Property is presumed to be abandoned if the owner has failed to contact the lienholder for a period of not less than thirty days and the lienholder, in good faith, is without knowledge of any evidence indicating that the owner does not intend to abandon the property. (2) At least fifteen days prior to selling or otherwise disposing of abandoned property, the lienholder shall notify the owner of the proposed manner and date of disposition by transmitting said notice to the owner's last-known address by registered or certified mail, return receipt requested, signed by the addressee only. The lienholder shall maintain in his records for a period of one year a copy of said notice together with the return receipt ... If the written notice is returned unclaimed, the lienholder shall publish said notice at least one day in a newspaper in the county in which the property is located ...

**Fix.** Replace:
> abandoned property (no contact for at least thirty days) may be disposed of only after fifteen days' notice by registered or certified mail, return receipt, signed by the addressee only (38-20-116(1)-(2))

with:
> property is presumed abandoned only if the owner hasn't contacted the landlord for at least thirty days and the landlord, in good faith, knows of no evidence that the owner doesn't intend to abandon it; it may be sold or disposed of only after at least fifteen days' notice of the manner and date, sent to the owner's last-known address by registered or certified mail, return receipt requested, signed by the addressee only, with the notice and receipt kept for a year, and, if the notice comes back unclaimed, published at least one day in a newspaper in the county (38-20-116(1)-(2))

### crt-co-mesa-sheriff-writ-execution: MINOR (the landlord's own victim-survivor step isn't in the landlord line)

C.R.S. 13-40-122(1)(a.5):
> If the writ of restitution concerns a residential tenant who asserts a defense pursuant to section 13-40-104 (4)(a) and provides the required documentation, any filing submitted by the plaintiff that requests a writ must include a statement that identifies the defendant as a victim-survivor ... and a statement specifying that the writ is not executable for thirty days after entry.

The rule body states this, but the landlord line, which covers the landlord's next steps after judgment, leaves out the one statement the landlord must write.

**Fix.** Replace:
> For a landlord: take the writ to the Civil Unit as soon as it issues,

with:
> For a landlord: if the tenant asserted the victim-survivor defense with documentation, your request for the writ must say so and state that the writ isn't executable for thirty days after entry; take the writ to the Civil Unit as soon as it issues,

### crt-co-mesa-fed-hearings-not-published: MINOR ((a.5) worded so it can be read backward)

C.R.S. 13-40-113(4)(a.5):
> If a defendant ... asserts a defense described in section 13-40-104 (4)(a) and requests an extension of a scheduled trial date, the court shall find good cause exists to extend the trial date beyond ten days after the answer is filed and shall make all reasonable efforts to schedule the trial date to accommodate any safety concerns raised by the defendant requesting the extension.

The row's "the court must find good cause to set it more than ten days after the answer" can be read as a condition the tenant must meet. The statute makes the finding mandatory.

**Fix.** Replace:
> the court must find good cause to set it more than ten days after the answer

with:
> the court must find that good cause exists to extend the trial beyond ten days after the answer, and must make all reasonable efforts to schedule it to accommodate the tenant's safety concerns

### crt-co-mesa-sheriff-pamphlet-summons: MINOR (venue narrower than the statewide row it points to)

C.R.S. 13-6-411.5(1), as stated in the VERIFIED `co-rule-small-claims-venue-check-before-filing`: a defendant who "lives, is regularly employed, is a student at an institution of higher education, or has an office for the transaction of business" in the county, with an exception in (2) for deposit and property-damage claims. "Lives or works" drops two grounds and the exception.

**Fix.** Replace:
> A later small claims case for the money must be filed where a defendant lives or works when the claim is filed (co-rule-small-claims-venue-check-before-filing).

with:
> A later small claims case for the money must be filed in a county where, on the day it is filed, a defendant lives, is regularly employed, is a student at an institution of higher education, or has an office for the transaction of business, except as that row describes for deposit and property-damage claims (co-rule-small-claims-venue-check-before-filing).

---

## OK

| Row | Why it is OK |
|---|---|
| crt-co-21jd-which-orders-govern | Five-item listing, the three "No results found." searches, the order titles and the pointers all match the saved pages. "Weak evidence" is kept in the notes. |
| crt-co-21jd-email-filing | Every guideline matches the county page, including "should" for PDF/Word with the rejection line and the "not considered filed" sentence. The cautious course for new-case fees is stated as a course, not a rule. |
| crt-co-21jd-ao-2025-02-civil-assignment | Paragraphs 2, 6, 11, 14 and 17 match the text layer. Effective October 10, 2025; supersedes 2024-04; signed October 7, 2025. Division 8 gets county court appeals and Rule 120. |
| crt-co-21jd-ao-2024-10-magistrates | Order text, date and supersession match. 13-6-501(5) is quoted and sized correctly. The small claims difference matches 13-6-405 and Rule 511(b). The current division/name mismatch is shown from the judges-staff and virtual-courtrooms pages. |
| crt-co-21jd-ao-15-03-transcripts | Quote matches the page image. The 13-6-410 difference is limited to small claims appeals. 117(1), 118 (not perfected; "shall affirm") and 120 are stated correctly. |
| crt-co-mesa-remote | Page text and Webex codes match. 113.5(1)(a), (2) are stated with the 48-hour discretion and "to the extent practicable". The statute controls only in residential county court evictions. |
| crt-co-mesa-self-help | Emails, phone numbers, coordinator lines and the phone sheet entries match. The pamphlet's no-legal-advice line is quoted correctly. |
| crt-co-mesa-sheriff-civil-service | Contact data, payment terms, fees and zones match the page, schedule and information sheet. (h.5)(II) is sized to one operational period. 105.5(1)-(2) and the (a.5)/(b.5) caps are right. The 13-40-112 victim-survivor rule and next-business-day mailing are kept. |
| crt-co-mesa-sc-not-published | The search result, the AO 2024-10 assignment, and Rules 507 and 515(a) are quoted correctly. The venue and 15-day pointers match the statewide rows. |

## Summary

16 rows: 9 OK, 6 MINOR, 1 SERIOUS. Not a clean round.
