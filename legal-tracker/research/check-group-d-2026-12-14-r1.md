# Check round 1: targeted fix, writ, lien and fees, group D (2026-12-14)

Independent check of commit b305f9e (decision-log-CO.md, "Targeted fix: writ, lien and fees, group D (2026-12-14)"). Read whole: C.R.S. 38-20-102 (with its annotation III, "Lien of Landlord"), 38-20-107 and 38-20-116(1)-(2) (title 38); 30-1-104(1)(a.5), (b.5), (h.5), 30-1-105.5, 30-1-106, 30-1-109, 30-1-116 (title 30); 13-40-122(2)-(4) (title 13); the saved sheriff pages for Boulder, Jefferson, Larimer, Garfield, Pueblo and Montezuma; `SOURCES.txt` in `courts/montrose/`, `courts/alamosa/`, `courts/delta/`. No web, no browser.

**Result: 1 serious, 4 minor.**

## What was checked and held up

- **Fields (question 5).** My own csv compare of b305f9e^ and b305f9e: court-rules-CO.csv changed only rule (42), notes (42), quote (28) and citation (14) in 42 rows; court-contacts-CO.csv only source_url (3) and notes (3) in 3 contacts. Same ids and order (1,003 rule rows, 428 contacts). Every notes, quote and citation change is an append, and every changed row's notes carry the group D sentence. `check-court-research.py CO`: OK (151 courts, 1003 rows). `check-court-contacts.py CO`: OK.
- **Quotes (question 5).** My own script (statute titles 13, 24, 30, 38 and 00 plus each county's folder, whitespace and page headers normalized): all 53 appended quote pieces found. Every new single-quoted phrase in the rule text is in its row's quote and in the corpus (my two script hits were apostrophes, not quotes). The fixer's 5 misses are the same before and after, all in old quote text; one of them, the Kit Carson row's "(b.5) For making a return on a summons ... not more than twenty dollars;", is verbatim in title 30 (lines 590-591): the tool searched only the county folder.
- **The lien's reach (question 1).** 38-20-102(3)(a) gives the lien to "Any person who rents furnished or unfurnished rooms or apartments for the housekeeping purposes of the person's tenants, as well as the keeper of a trailer court who rents trailer space". The rows quote that accurately. "Whether that reaches a whole house let to one household is for the courts" is fair, and if anything generous to the landlord: the annotation reads the words as reaching persons renting rooms "for lodging purposes" (Morse v. Morrison) and says (3)(a) "applies to hotels, boardinghouses, rooming houses, and the like" (McDonnell v. Solomon), and the section "must be strictly construed". The cautious course (don't hold, sell or dispose under the lien; sue instead) is safe. It reaches only a whole house let to one household, so it isn't wider than needed, and every row keeps the store-and-release route of 13-40-122(4).
- **The added limits (question 1).** Each one checked against the text. "Not including attorney fees" and the excluded items match (3)(a). The lien ends if no judicial action is started "within sixty days", which the parties may extend "for an additional period not to exceed thirty days" (107(1)). No court action is needed for abandoned property (107(3)). For abandonment, 116(1) requires "not less than thirty days" without contact and that the lienholder in good faith knows of no contrary evidence. The notice comes at least fifteen days before disposal, "by registered or certified mail, return receipt requested, signed by the addressee only", and is published "at least one day in a newspaper" if returned unclaimed (116(2)). 13-40-122(4) is paraphrased correctly in the Pueblo writ row. My own search of every rule row for "lien" finds no row stating the landlord's lien without the caution. `crt-co-montezuma-sheriff-faq-outdated` only points to the lease library, and the rest are other liens (judgment, garnishment, SCRA, CARES).
- **Item 10 reading (question 2).** 105.5(1) applies "Except as provided in subsection (2)". 105.5(2) names only "the single zone- or zip code-based mileage fee for the first process and an additional ten dollars for each subsequent process served", while 104(1)(a.5) is a fee "on each party served" and (h.5)(II) is itself a mileage fee. Both readings stand on the text, and title 30 has no annotation on 105.5, so "for the courts" is fair. The course suits the paying landlord: if the office asks, paying the first paper's fee costs at most $35, against service held up in a 7-day window. Fees are collected in advance (30-1-116(1)), the sheriff need serve only on tender of the fees allowed (30-1-106(1)), and anyone liable may demand a certified fee bill (30-1-109). The "fits if (2) replaces only the mileage charge" rewrites (Otero, Fremont, Routt, Summit, Clear Creek) are fair to the earlier measurements: they had settled one reading, and the Routt row's old "no more than either reading allows" was wrong for a sheet that charges the highest fee and the zone fee for the first paper.
- **Item 10 county conditions (question 2).** Checked against the saved pages:
  - Boulder: "All fees for mileage are based upon an established zone system", kept conditional.
  - Jefferson: "Mileage for the service of civil papers is charged by ZIP code", from July 13, 2026, conditional.
  - Larimer: "based upon a zip code system ... round trip, per mile", conditional.
  - Garfield: "ZIP Code specific ... actual mileage traveled", conditional.
  - Pueblo: a ZIP-code schedule, conditional.
  - Mesa (two zones), Broomfield (five zones), Fremont (zone structure), Clear Creek (zones under R-10-81), Summit (Resolution 2010-69) and Otero (nine zones) are stated as zone counties, as their own rows already did.
  - Adams (Resolution 2014-116), El Paso (Resolution 10-286), Kit Carson and Douglas are ZIP counties, as their rows already said.
  - Logan, Delta, Morgan and Eagle are conditional, and La Plata ("where (2) applies") publishes no mileage method.
  
  No row now contradicts its own fee figures or course. Leaving Montezuma alone is right: its saved fee pages publish no rate, zone or ZIP code, and its $10 for co-tenants holds under either subsection. Leaving Denver alone is right too, since its fees come from its own ordinance. Teller, Lake and Moffat already left the question to the courts.
- **Collection rows (question 3).** The several-papers sentence is accurate, and the cautious course is harmless where the fee lines are per paper (a garnishment and interrogatories on one garnishee, for example). See finding 3 for Lake's condition and finding 5 for the collection rows not touched.
- **C follow-ups (question 3).** All seven rewordings say an order doesn't set the statute aside and leave the reset-hearing question to the courts. Each course still follows both: Saguache, Conejos, Costilla, Alamosa and Mineral attend on the continued day and reschedule at the clerk's window. Rio Grande attends each continued weekday and contacts the clerk the next business day, and the 23rd JD row is there from 8 a.m. through the original time. Leaving Archuleta small claims alone is right. There, 13-6-410 (a small claims trial recording satisfies the transcript requirement for appeal) controls over the 6th JD recordings order on that appeal point; that is a statute over an administrative order, not the 24-11-110 reset question.
- **Contacts (question 4).** Each of the three now pairs source_url and source_file item for item (Nucla 4/4, Alamosa clerk 4/4, Delta clerk 4/4). The added URLs match their folders' `SOURCES.txt`: `collections-d07.html` is `/courts/trial-courts/collections-payments-d07`, `media-17354.pdf` is `/media/17354`, and `delta-county.html` is `/courts/trial-courts/delta-county`. The closures file matches `courts/custer/SOURCES.txt`.

## Findings

### 1. Serious: the statewide row's "only within these limits" leaves out four limits

`crt-co-writ-property-immunity` now lists the lien's limits and tells the landlord to "use the lien only within these limits". The list leaves out:

- the duty to let a tenant who has vacated remove what the lien doesn't cover (38-20-102(3)(b));
- forfeiture and damages for asserting the lien in a way that substantially interferes with occupancy (102(3)(c));
- the value-plus-$100-and-attorney-fees remedy for disposing of property without substantial compliance (107(2));
- the federal bar on enforcing any lien, a storage lien included, against a servicemember's property during service and for 90 days after without a prior court order (50 U.S.C. 3958(a); `crt-co-scra-storage-lien`). Knowingly breaching that bar is a federal crime.

This is the hub row the county rows point to. A landlord who follows its course as written could keep non-lien items from a vacated tenant or enforce the lien against a servicemember's property.

Fix text. In the rule, replace "; the sale after a judgment is in crt-co-larimer-sheriff-removed-property. For a landlord:" with:

> ; the sale after a judgment is in crt-co-larimer-sheriff-removed-property. Once the tenant has vacated, the landlord must let the tenant and household in at any reasonable time and in a reasonable manner to remove property the lien doesn't cover (38-20-102(3)(b)); asserting the lien in a way that substantially interferes with the tenant's right to reasonably occupy and enjoy the premises is unlawful, forfeits the lien and gives rise to an action for damages (102(3)(c)); a lienholder who sells or disposes of the property without substantially complying owes its value, at least one hundred dollars, and reasonable attorney fees (38-20-107(2)); and a lien on a servicemember's property may not be foreclosed or enforced during military service or for 90 days after without a court order obtained beforehand, a federal crime if done knowingly (50 U.S.C. 3958(a), (c); crt-co-scra-storage-lien). For a landlord:

In the course, replace "otherwise use the lien only within these limits." with "otherwise use the lien only within these limits, and get a court order first if the tenant is in military service or was within the last 90 days."

Quote: append 102(3)(b) (whole), 102(3)(c)'s last sentence ("Assertion of the lien ... shall give rise to an action for damages.") and 107(2) (whole), all from title 38.

Citation: append "C.R.S. 38-20-102(3)(b)-(c), 38-20-107(2); 50 U.S.C. 3958(a), (c)". The 3958 quote is in `crt-co-scra-storage-lien`, so add it to this row's quote too, or cite through that row as the other rows do.

### 2. Minor: Garfield's whole-house course leaves stored, unclaimed property with no next step

`crt-co-garfield-sheriff-property-pets` keeps "the cautious course is to store it and follow the lien statute before selling or disposing of anything", then tells a whole-house landlord not to dispose of anything under the lien and to recover storage costs "only by letting the tenant pay them and take the property back". A whole-house landlord who followed the first step and stored the property is left holding it with no route if the tenant never comes back. (The other rows say the landlord need not store at all.)

Fix text: replace "recovering the storage costs only by letting the tenant pay them and take the property back." with "recovering the storage costs only by letting the tenant pay them and take the property back, and talking to an attorney before disposing of anything the tenant leaves unclaimed."

### 3. Minor: the Lake collection row applies 105.5(2) without the zone-structure condition

`crt-co-lake-sheriff-collection-fees` says "30-1-105.5(2) charges the single zone mileage fee for the first and $10 for each one after". (2) applies only "If a county has adopted a zone- or zip code-based mileage fee structure", and Lake's own service-fees row says the page's zones fit (h.5)(II) "only if a commissioners' resolution sets the zone figures", which isn't published.

Fix text, in that row only: replace "30-1-105.5(2) charges the single zone mileage fee for the first and $10 for each one after, and whether" with "30-1-105.5(1) charges the highest single fee for the first and $10 for each one after; if the zone figures are a structure under 30-1-104(1)(h.5)(II) (crt-co-lake-sheriff-service-fees), 105.5(2) charges instead the single zone mileage fee for the first and $10 for each one after, and whether".

The Summit and Otero collection rows are right as written: Summit's zones rest on Resolution 2010-69, and Otero's row calls its guide's zone table a zone structure.

### 4. Minor: seven county lien rows don't mention the servicemember bar

`crt-co-pueblo-sheriff-faq-liens`, `-larimer-sheriff-removed-property`, `-douglas-sheriff-removed-property`, `-mesa-sheriff-property-pets`, `-broomfield-bpd-property-pets`, `-garfield-sheriff-property-pets` and `-montrose-sheriff-property-pets` state the lien's limits for the landlords it reaches but not 50 U.S.C. 3958. `crt-co-routt-sheriff-landlord-lien`, whose wording this fix borrowed, does. This predates the fix and is outside item 2's scope, so it is a lead for the same pass as finding 1. (`crt-co-pueblo-sheriff-writ-execution` points to the Pueblo liens row and needs nothing of its own.)

Fix text, in each of the seven: at the end of the lien-limits passage (before "For a landlord:"), add "A lien on a servicemember's property may not be foreclosed or enforced during military service or for 90 days after without a court order obtained beforehand (50 U.S.C. 3958(a); crt-co-scra-storage-lien)."; in each course, add "; get a court order before enforcing the lien if the tenant is in military service or was within the last 90 days". Citation: append "50 U.S.C. 3958(a)".

### 5. Minor (consistency lead): four zone or ZIP collection rows lack the several-papers sentence

The sentence went into the Lake, Summit and Otero collection rows. `crt-co-delta-sheriff-collection-fees`, `-routt-sheriff-collection-fees`, `-clear-creek-sheriff-collection-fees` and `-teller-sheriff-collection-fees` also price per paper plus ZIP or zone mileage, and they have no 105.5 line. Nothing in them is wrong, so no fix is required; for consistency, a later pass could add the same sentence (conditional on the structure, as in finding 3, where the row leaves it open).
