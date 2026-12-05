# Independent check, round 3 (last): Summit County Court, its Small Claims Division, and the Summit County Sheriff

Staging file: `legal-tracker/research/staging/court-summit.csv` (11 rows, all NEEDS_REVIEW): 5 county court rows, 5 Summit County Sheriff rows (filed under Summit County Court) and 1 Small Claims Division row. I checked it on 2026-12-05 from disk only. I fetched nothing, ran no backend tests, didn't use git and edited nothing but this report. I didn't draft the rows or run rounds 1 and 2. I read every row in full, including `quote`, `citation` and `notes`.

**Counts: 11 checked. OK 6, MINOR 5, SERIOUS 0** (18 edits in staging; no contact edits).

No SERIOUS findings. Round 2's fixes hold and add no new error:
- **The new quotes are verbatim** and each sits under the section its row cites:
  - 2-4-108(1)-(2) in title 2 and C.R.C.P. 306(a)(1) in `crcp-306.txt` (guides row), with both now in `citation`;
  - 13-40-104(1)(e) from "When a tenant or lessee holds over", so "material" is quoted;
  - the end of 13-6-407(2)(b), "shall be permitted to represent the owner of the property in such action.";
  - (h.5)(II)'s single-fee and operational-period sentences in the eviction-service row;
  - (b.5) and the Civil Section page's "fees for the service and mileage are still due" in the small claims row, with 30-1-104(1)(b.5) and the Civil Section page now in `citation`.
- **The statements built on them** are no wider or narrower than the text:
  - a last day on a Saturday, Sunday or legal holiday runs to the next day that isn't, under either source, and whether either governs a notice served before filing is left to the courts;
  - "material condition or covenant", with 10, 3 and 5 days;
  - a property manager "may represent the owner" (but see the guides finding: the row narrows which actions);
  - $20 at most for a summons not served, and the statute controls over the page.
- **The same-zone and other-zone co-tenant sentence** in the eviction-service row is right. (h.5)(II) sets "a single mileage fee ... in each separate zone or zip code". A co-tenant served in another zone draws that zone's fee under either reading. One served in the same zone at another time draws the fee again only in a later operational period under the one-fee-per-zone reading, but always under the one-fee-per-paper reading. Papers served together at the same time and place fall under 105.5(2).

The five MINOR findings:
- **crt-co-summit-sheriff-service-fees:** the course's co-tenant parenthetical still has the wording round 2 fixed in the eviction-service row. It gives "the zone's mileage again" only for a later operational period or under one reading, and is silent on a co-tenant served in another zone, who draws that zone's fee under either reading. The two rows of this unit should say the same.
- **crt-co-summit-sheriff-eviction-service:** three points.
  1. Item (5) says serving "a notice or summons" is (a.5)'s $35. But (a.5) covers "a summons or other writ of process". The VERIFIED Eagle and Lake fee rows hold that a notice to quit fits (a.5) only if it is "other writ of process" and leave that to the courts. The row is wider than the text.
  2. Item (4) states 304(d)(1)'s workplace and authorized-agent service and 304(b)(2)'s blank answer and blank JDF 108. But both quoted pieces stop before that text.
  3. Item (1) states 13-40-106(4)'s documentation and repayment plan of up to nine months. But the quoted (4) piece stops at "to miss a rent payment,".
- **crt-co-summit-sheriff-writ:** the row discusses removed property and storage costs ("may charge reasonable storage costs (122(4))"). It leaves out 122(4)'s second sentence: storage costs are recovered by disposing of the property "under any lien rights the landlord has", or by release after payment. The brochure tells the landlord to "Refer to that statute for more information on recovery of costs and property disposition." So a landlord sent to 122(4) meets the lien with no whole-house caution and no 38-20-116(2) steps. The VERIFIED Routt writ and lien rows carry both, and the brief requires them in any row on removed property. This is MINOR, not serious, because the course doesn't tell the landlord to hold, sell or dispose of anything.
- **crt-co-summit-sheriff-collection-fees:** the rule says that under (z) "the plaintiff or anyone making the settlement is liable to the sheriff for it". The quoted (z) piece stops at "one hundred and fifty dollars;", before that clause.
- **crt-co-summit-sheriff-guides-outdated:** two points.
  1. The Tenant-Landlord Facts has a landlord lien section, which the row names but doesn't measure. It says the landlord "of any apartment or room rented for housekeeping purposes has a lien" and lists the exempt items without pet animals or cooking utensils. Under the brief, a row on the landlord lien carries the whole-house caution and the 116(2) steps.
  2. Two sentences narrow 13-6-407(2)(b) and 13-6-411.5(2). Both statutes speak of actions "including, but not limited to, actions involving claims for the recovery of a security deposit or for damage to property arising from a landlord-tenant relationship". The row says "(deposit claims included)" and "including claims for the recovery of a security deposit". For 407(2)(b) this matters to a landlord: a property manager may represent the owner in a damage claim too. The small claims row already words 411.5(2) in full.

What I did:
- **Quotes.** I wrote and ran my own scripts (`python3 -I`, paths as arguments, in `/tmp/claude-1000/s/955936699601/scratchpad/chk-summit-r3/`). I didn't use the drafter's builder or the earlier rounds' scripts.
  - Normalization: each quote is split on `[...]`; NFKC folding; curly quotes and dashes folded; soft hyphens, zero-width spaces, BOMs and no-break spaces handled; whitespace collapsed. Each piece is tried three ways, case-sensitive: with a lowercase hyphen at a line break joined, with the hyphen kept and the line joined, and as is.
  - HTML goes through my own parser (script and style skipped; block tags become a space). Every Summit PDF goes through my own `pdftotext` runs, plain and `-layout`, cached in the scratch folder. The `txt/` copies, the resolution transcript and the tesseract text are read too.
  - Sources:
    - every `courts/summit/*.html`, `*.pdf` and `txt/*.txt`, and `ocr/bocc-reso-2010-69.ocr.txt`;
    - the Eagle unit's `e-filing-non-attorneys.txt`, `media-21444`, `media-21445`, `media-13828` and `media-5609` (text and OCR);
    - every `rules/lexis/*.txt`, cut at its first "Annotations"/"ANNOTATION" line;
    - C.R.S. 2026 titles 2, 13, 30 and 38, split into sections at their headings, with page headers dropped and every ANNOTATION block cut to the next section heading;
    - `federal/*.htm` and my own `pdftotext` run of the 2023 CO 24 opinion.
  - **All 300 pieces are found, none only in an annotation.** Each statute piece was mapped to the section it sits under and compared with its row's `citation`. Every quoted section is cited, and each rule piece is in its own rule file:
    - 13-40-113.5 in the clerk row;
    - 111, 112 and 113 in the returns row;
    - 30-1-104, 105.5, 106, 108, 109 and 116 in the fee row;
    - 13-52-111 and Rules 304 and 403 in the collection row;
    - 2-4-108, 13-6-403, 407 and 411.5, 13-32-101 and 38-12-1303 and 1502 in the guides row;
    - and so on.

    The page, brochure, fee-sheet and resolution pieces are each found in the files their citations name.
  - **Quoted spans inside `rule`.** 125 single-quoted spans (131 in the fixed copy) were checked against the same sources. Every real quotation is found; the only unmatched spans are apostrophe mis-pairings and the two search terms ("Summit eviction", "Summit small claims").
  - **The fixes below were applied to a scratch copy** and checked with the same scripts. Every old text occurs exactly once in its field and once in the whole row. All 311 pieces of the fixed copy are found, the 300 plus 11 new ones, and each extended piece is still found whole. Each new piece is in its own source:
    - 122(4)'s second sentence under 13-40-122;
    - 102(3)(a) under 38-20-102;
    - 116(1)-(2) under 38-20-116;
    - the extended pieces of Rule 304(b)(2) and (d)(1) in `crcp-304.txt`;
    - 13-40-106(4) under 13-40-106;
    - (z)'s liability clause under 30-1-104;
    - the brochure's two sentences in `sheriff-writ-requirements.pdf`;
    - the lien sentence in `sheriff-tenant-landlord-facts.pdf`.

    The new spans quoted inside `rule` are each found too: "under any lien rights ...", "who rents furnished or unfurnished rooms ...", "not free for the taking ...", the fact sheet's lien sentence and "other writ of process".
  - **Planted tests: 38, all passed** (29 near misses, 3 annotation-only pieces, 6 positive controls). None repeats the drafter's or the earlier rounds'.
    - Near misses, aimed mostly at round 2's and this round's new text:
      - 2-4-108(1) "the first day is included and the last day is excluded";
      - Rule 306(a)(1) "the next business day";
      - 104(1)(e) "material term or covenant", and "three days" for an exempt residential agreement;
      - 407(2)(b) "rents, and fees" and "a rental agreement";
      - (h.5)(II) "in each zone or zip code" (without "separate") and "operating period";
      - (b.5) "twenty-five dollars";
      - the Civil Section page's "are not due";
      - 105.5(2) "for each process";
      - 122(4) "the actual costs of storing" and "under the lien rights";
      - 102(3)(a) "rooms, apartments, or houses", and the exempt list without "cooking utensils";
      - 116(1) "sixty days";
      - 116(2) "ten days", "two years" and "signed by any adult";
      - Rule 304(d)(1) "the person's coworker";
      - Rule 304(b)(2) "Request for Documents in Civil Cases";
      - the writ brochure's "passes to the landlord";
      - the fact sheet's "apartment or house";
      - "Breckenridge $1.25";
      - the resolution's "BLUE RIVER | 14";
      - the staff meeting "from 3:00pm";
      - the window "1:30 - 5:00 p.m.";
      - 411.5(1) "any institution";
      - 113.5(1)(b) "A pro se plaintiff".
    - Annotation-only pieces, each confirmed in the raw title text and absent once annotations are cut:
      - title 13's "Section limits time of enforcement of" and "following eviction. The sheriff has no duty" (13-40-122 annotations);
      - title 38's "Possession is essential to support lien and that possession must be exclusive." (38-20-102 annotations).
    - Positive controls: 2-4-108(2); 104(1)(e) with "material"; the end of 407(2)(b); 116(2)'s opening; Rule 304(d)(1)'s workplace clause; the brochure's "nor is it immediately considered abandoned."
- **Statutes and rules read for this check** (official 2026 text, annotations cut; rules text only):
  - C.R.S. 2-4-108;
  - 13-6-407(2);
  - 13-40-104(1)(c)-(e.5), 106 (whole), 110(1) (whole) and 122(2)-(4);
  - 30-1-104(1)(b.5) to (h.5) and (z);
  - 38-20-102(3) and 38-20-116(1)-(2);
  - C.R.C.P. 304(b)-(d), 306(a) and 403.
- **Pointer ids.** Every `crt-co-*`, `co-*` and `edu-*` id named in `rule`, `notes`, `citation`, `lease_row` or `quote` exists in `court-rules-CO.csv`, the staging file or `lease-clauses.csv`. That includes the two the fixes add, `edu-landlord-lien-co` and the VERIFIED `crt-co-routt-sheriff-landlord-lien`. The only unmatched tokens are the words "co-tenant" and "co-tenants". No staging id is already merged.
- **Plain words, the clerk and safety.**
  - No `rule` carries a research note.
  - No row sends the landlord to the clerk with questions or tells the landlord to research the court. The collection row's "ask what the $200 will cover" is put to the sheriff, at the sale.
  - Every course is safe under every reading the rows name. Paying the brochure's $35 for a notice is safe whichever way (a.5) is read. Letting the tenant take stored property back after paying storage costs is open to any storing landlord under 122(4), with or without a lien.
- **Conflicts.** Each conflict quotes both sides and says the statute controls:
  - the fee row's mileage "for each attempt" and "still due";
  - the eviction brochure's posting, 7-to-14 days and 10 days;
  - the writ brochure's 10 days, "may attach" and "most pets";
  - the guides row's seven items, and now its eighth.

  The resolution's "(Maximum)" and (gg)'s two readings are measured conditionally, as in the VERIFIED Lake and Routt rows.
- **Lien and removed property.** Only two rows reach the landlord lien or removed property: the writ row (storage under 122(3)-(4)) and the guides row (the fact sheet's lien section). The fixes give each the whole-house caution and the 116(2) steps, worded from the VERIFIED crt-co-routt-sheriff-landlord-lien. The collection row's levy and sale are execution on a judgment, not the lien, and no other row speaks of the tenant's property.

---

## FINDINGS

### crt-co-summit-clerk-filing: OK

These all match their pages:
- the address, P.O. Box 269, phones and fax;
- the 5thJDclerks@ email and the transcript-request email and fax;
- the first-and-third-Thursday closure;
- Heidi Hershberger;
- the window hours, payment types and "Cash not accepted by mail.";
- "**Auto-payments are not available";
- the Collection Investigator;
- the three statewide e-filing lines.

13-40-113.5(1)(b) and (e) are quoted and stated rightly. The fee-waiver mesh is left to the courts. The course is doable and safe.

### crt-co-summit-returns: OK

The returns line, the two "No results found." pages, Judges and Staff, 2026-14 (with its printed "compromise") and 2026-13 match. These are stated rightly:
- 13-40-111(1), 112(3) and 113(4)(a);
- C.R.C.P. 304(b)(2), 312(a) and 355(a)-(b).

The weekday course avoiding the first and third Thursday reads cleanly with the eviction-service row's "latest return the statute allows".

### crt-co-summit-remote: OK

These match:
- the virtual page's prior-approval and livestream lines;
- Courtroom G, code 2663 342 8057, 720-650-7664 and the interpretation line;
- the March 7, 2022 order (OCR).

13-40-113(4)(c) and 113.5(1)(a) and (2) are stated rightly, with the statute controlling in a residential county court eviction. "within about a week" fairly renders "no later than one week ... to the extent practicable". The course is safe under every reading.

### crt-co-summit-self-help: OK

These match:
- the coordinator lines;
- Claudia Gallardo;
- the resource list's Legal and Housing items and its interpreter sentences;
- the Important Links.

The course gives no legal advice and claims nothing about what the housing resources offer.

### crt-co-summit-mediation-not-published: OK

The order listing has no mediation order. 13-40-110(1)(a) and (d) are stated with every exception kept: the written inquiry, the 501(c)(3) route, and five or fewer single-family homes with no more than five units. The course's Office of Dispute Resolution step rests on the pointer `co-form-mandatory-mediation-odr`. The course is safe.

### crt-co-summit-sheriff-service-fees: MINOR (the co-tenant parenthetical doesn't cover another zone)

Every page, PDF and resolution line matches. These are stated rightly against the official text:
- 30-1-104(1)(a.5), (b.5), (c.5), (d.5), (h.5)(I)-(II) and (2);
- 105.5(1)-(2);
- 106(1), 108, 109 and 116(1).

Round 2 changed nothing here, and the row adds no new error.

But the course's parenthetical gives "the zone's mileage again" for a co-tenant served at another time only in a later operational period, or under one reading. It doesn't say that a co-tenant served in another zone draws that zone's fee under either reading ((h.5)(II): "a single mileage fee ... in each separate zone or zip code"). Round 2 fixed the same wording in the eviction-service row. This row should match it. (h.5)(II)'s single-fee sentence is already in `quote`, so no quote is added.

Replace:
> plus the zone's mileage again if served in a later operational period, or in any case under one reading of (h.5)(II))
with:
> plus the zone's mileage again if served in the same zone in a later operational period, or in any case under one reading of (h.5)(II), and that zone's fee if served in another zone)

### crt-co-summit-sheriff-eviction-service: MINOR (item (5) treats a notice as (a.5) process; three statements rest on text past the quoted pieces)

The brochure and page lines match. These are stated rightly:
- 13-40-104(1)(d), 106(1)-(3), 108(1)-(2), 110(3.5), 111(1), 112(1)-(3), 115(1)-(2) and 123;
- C.R.C.P. 304(c), 355(a)-(b) and 515(a);
- 30-1-104(1)(h.5) and 105.5(2);
- the CARES and 1502 sentences, worded as in the VERIFIED Teller and Lake rows.

Round 2's same-zone and other-zone sentence is right (see above).

The findings:
1. **The notice fee.** Item (5) opens "serving a notice or summons is actual expenses up to $35 ... ((a.5) ...)". (a.5) is for "a summons or other writ of process". The VERIFIED crt-co-eagle-sheriff-service-fees and crt-co-lake-sheriff-service-fees treat a notice to quit as fitting (a.5) only if it is "other writ of process", which is for the courts. The course's "($35 plus zone mileage)" stays: paying it is safe either way.
2. **Rule 304.** Item (4) states service "at the tenant's usual workplace with the tenant's supervisor or another person the rule names, or by delivering it to a person authorized by appointment or by law". It also says the landlord serves "a blank answer and a blank JDF 108". But the 304(d)(1) piece stops at "a member of the person's family", and the 304(b)(2) piece stops at "(2) completed Form JDF 101: Eviction Complaint (for residential tenancies)". Both pieces are extended to the rule's own text.
3. **13-40-106(4).** Item (1) states that the tenant "may give the landlord documentation and is entitled to a repayment plan of up to nine months". The quoted (4) piece stops at "to miss a rent payment,". It is extended.

Replace:
> (5) serving a notice or summons is actual expenses up to $35 for each party served plus mileage ((a.5), (h.5); crt-co-summit-sheriff-service-fees), and in a county
with:
> (5) serving a summons is actual expenses up to $35 for each party served plus mileage ((a.5), (h.5); crt-co-summit-sheriff-service-fees), and the brochure's $35 for a written notice fits (a.5) if a notice to quit is 'other writ of process', and otherwise no paragraph of 30-1-104 names it, which is for the courts; in a county

In `quote`, replace:
> that has caused the tenant to miss a rent payment, [...] Except as provided
with:
> that has caused the tenant to miss a rent payment, the tenant may provide the landlord with documentation of the unlawful sexual behavior, stalking, domestic violence, or domestic abuse and is entitled to a repayment plan that allows the tenant to repay the unpaid rent over a period of time not to exceed nine months. [...] Except as provided

In `quote`, replace:
> Eviction Complaint (for residential tenancies) [...] Process may be served
with:
> Eviction Complaint (for residential tenancies) or Form JDF 141: Eviction Complaint (for mobile home tenancies); (3) a blank copy of Form JDF 103: Eviction Answer (for residential tenancies), Form JDF 143: Eviction Answer (for mobile home tenancies), or CRCCP Form 3 (for all other FED cases); and (4) a blank copy of Form JDF 108: Request for Documents in Eviction Cases. [...] Process may be served

In `quote`, replace:
> who is a member of the person's family [...] A summons may be served
with:
> who is a member of the person's family, or at the person's usual workplace, with the person's supervisor, secretary, administrative assistant, bookkeeper, human resources representative or managing agent; or by delivering a copy to a person authorized by appointment or by law to receive service of process. [...] A summons may be served

### crt-co-summit-sheriff-writ: MINOR (removed property without 122(4)'s lien route, the whole-house caution or the 116(2) steps)

The writ brochure, Eviction Process brochure, Fees page and resolution lines match. These are stated rightly, read whole in the official text:
- 13-40-115(3);
- 122(1)(a)-(c) and (a.5), (2), (2.5) and (3);
- 30-1-104(1)(gg), (1.5) and (2);
- 106(1), 109 and 116(1).

(gg)'s two readings and the resolution's "(Maximum)" are measured at the right width.

But item (3) reduces 122(4) to "may charge reasonable storage costs". The statute goes on: "To recover such costs, the landlord may either dispose of the personal property under any lien rights the landlord has under part 1 of article 20 of title 38, C.R.S., or the landlord may allow the tenant to recover the personal property after paying the reasonable storage charges incurred by the landlord." The writ brochure sends the landlord to that statute "for more information on recovery of costs and property disposition".

So the row reaches removed property and the lien route without:
- the whole-house caution: 38-20-102(3)(a) gives the lien to one "who rents furnished or unfurnished rooms or apartments for the housekeeping purposes of the person's tenants", and whether that reaches a whole house is for the courts (edu-landlord-lien-co);
- 38-20-116(2)'s steps for property presumed abandoned.

The fix states 122(4) whole, adds both points worded from the VERIFIED crt-co-routt-sheriff-landlord-lien, and measures the brochure's "not free for the taking, nor is it immediately considered abandoned" (it fits). The course gets the release-after-payment route, the whole-house caution and the 116(2) steps. The new rule text carries its quotes and citations (38-20-102(3)(a), 38-20-116(1)-(2); 122(4) is already cited).

Replace:
> and may charge reasonable storage costs (122(4)); so
with:
> and may charge the tenant reasonable storage costs, recovered either by disposing of the property 'under any lien rights the landlord has under part 1 of article 20 of title 38' or by letting the tenant take it back after paying them (122(4)); so

Replace:
> is the office's guideline (no statute read sets a time); (4)
with:
> is the office's guideline (no statute read sets a time); the landlord's lien belongs to a person 'who rents furnished or unfurnished rooms or apartments for the housekeeping purposes of the person's tenants' (C.R.S. 38-20-102(3)(a)), and whether that reaches a whole house let to one household is for the courts, so the cautious course assumes it may not (edu-landlord-lien-co, crt-co-routt-sheriff-landlord-lien); and property presumed abandoned (no contact from the owner for at least thirty days, and nothing known in good faith showing the owner doesn't mean to abandon it) may be sold or otherwise disposed of under a lien only after notice to the owner at least fifteen days ahead by registered or certified mail, return receipt requested, signed by the addressee only, with the notice and the receipt (or the proof of return unclaimed) kept for a year, and the notice published at least one day in a newspaper in the county where the property is (or an adjoining county if none is published there) if it comes back unclaimed (38-20-116(1)-(2)); the brochure's 'not free for the taking, nor is it immediately considered abandoned' fits; (4)

Replace:
> follow the deputy's directions about the tenant's property and pets;
with:
> follow the deputy's directions about the tenant's property and pets; if you store the tenant's property, recover the storage costs by letting the tenant take it back after paying them; if you rent a whole house to one household, assume the landlord's lien may not reach it: don't hold, sell or dispose of the tenant's property under it, and sue for what is owed instead; where you do rely on the lien, follow crt-co-routt-sheriff-landlord-lien, and before selling or disposing of property as abandoned, send the owner the fifteen-day notice by registered or certified mail, return receipt requested, signed by the addressee only, keep the notice and the receipt (or the proof of return unclaimed) for a year, and, if it comes back unclaimed, publish it at least one day in a newspaper in the county where the property is (or an adjoining county if none is published there) (38-20-116(2));

In `quote`, replace:
> [...] Also be aware that by taking possession
with:
> [...] (Refer to that statute for more information on recovery of costs and property disposition.) Also be aware that by taking possession

In `quote`, replace:
> No pet animal shall be removed from the premises during the execution of a writ of restitution and left unattended on public or private property.
with:
> No pet animal shall be removed from the premises during the execution of a writ of restitution and left unattended on public or private property. [...] Ownership of the property removed remains with the tenant and is not free for the taking, nor is it immediately considered abandoned. [...] To recover such costs, the landlord may either dispose of the personal property under any lien rights the landlord has under part 1 of article 20 of title 38, C.R.S., or the landlord may allow the tenant to recover the personal property after paying the reasonable storage charges incurred by the landlord. [...] Any person who rents furnished or unfurnished rooms or apartments for the housekeeping purposes of the person's tenants, as well as the keeper of a trailer court who rents trailer space, shall have a lien upon the tenant's personal property that is then on or in the rental premises. [...] The lien shall be upon the household furniture, goods, appliances, and other personal property of the tenant and members of the tenant's household then being upon the rental premises but exclusive of pet animals, small kitchen appliances, cooking utensils, beds, bedding, necessary wearing apparel, personal or business records and documents, and the personal effects of the tenant and the members of the tenant's household. [...] Property is presumed to be abandoned if the owner has failed to contact the lienholder for a period of not less than thirty days and the lienholder, in good faith, is without knowledge of any evidence indicating that the owner does not intend to abandon the property. [...] At least fifteen days prior to selling or otherwise disposing of abandoned property, the lienholder shall notify the owner of the proposed manner and date of disposition by transmitting said notice to the owner's last-known address by registered or certified mail, return receipt requested, signed by the addressee only. The lienholder shall maintain in his records for a period of one year a copy of said notice together with the return receipt signed by the addressee, or, if said notice is returned unclaimed, said notice and the proof of return unclaimed shall be so maintained. If the written notice is returned unclaimed, the lienholder shall publish said notice at least one day in a newspaper in the county in which the property is located or, if no newspaper is published in that county, then a newspaper in some adjoining county.

In `citation`, replace:
> 30-1-109, 30-1-116(1)
with:
> 30-1-109, 30-1-116(1), 38-20-102(3)(a), 38-20-116(1)-(2)

### crt-co-summit-sheriff-collection-fees: MINOR ((z)'s liability clause isn't quoted)

The Fees, Civil Section and Sheriff's Sales pages, the sale instructions and the resolution's "(g) ... $ 20.00" match. These are stated rightly against the official text:
- 30-1-104(1)(a.5), (f), (g), (i), (j), (k), (l), (m), (r), (s), (t), (x), (y), (z) and (ee);
- 13-52-111;
- C.R.C.P. 403 (its writs served "in accordance with C.R.C.P. 304") and 304(c).

The $200 sale advance is measured as in the VERIFIED Teller row.

But the rule's "the plaintiff or anyone making the settlement is liable to the sheriff for it ((z))" rests on (z)'s last clause, "and the plaintiff or any person making any settlement shall be liable to the sheriff for such fees;". The quoted (z) piece stops just before it.

In `quote`, replace:
> but the fee in no case shall exceed the sum of one hundred and fifty dollars;
with:
> but the fee in no case shall exceed the sum of one hundred and fifty dollars; and the plaintiff or any person making any settlement shall be liable to the sheriff for such fees;

### crt-co-summit-sheriff-guides-outdated: MINOR (the fact sheet's lien section has no whole-house caution or 116(2) steps; two venue and representation sentences narrow their statutes)

Every Tenant-Landlord Facts quote matches the PDF. Round 2's additions are verbatim and stated rightly:
- 2-4-108(1)-(2) and C.R.C.P. 306(a)(1), quoted and cited;
- 104(1)(e) with "material";
- the end of 13-6-407(2)(b).

The rest is stated rightly:
- the CARES and 1502 passage;
- 13-32-101(1)(c)(V) and 113.5(1)(c)(II);
- 111(1), 113(4)(a) and 122(1)(a)-(b);
- 107.5(4) and 104(1)(e.5)(II);
- 38-12-1303(1) and (2)(c);
- 13-40-107(1)-(2);
- 13-6-403(1)(a) and 411.5(1);
- C.R.C.P. 355(b) and 520(b).

The findings:
1. **The lien section.** The row lists "liens" among the fact sheet's topics, and its notes leave the landlord lien section unmeasured. The sheet says landlords "should consult an attorney". But its item 1 gives the lien to "the landlord of any apartment or room rented for housekeeping purposes" and lists the exempt items without pet animals or cooking utensils (38-20-102(3)(a) has both). A landlord using the sheet gets no whole-house caution and no 116(2) steps. The fix adds item (8) and the matching course steps, worded as in the writ fix and the VERIFIED Routt lien row, with their quotes and citations. The notes no longer call the lien section unmeasured.
2. **Narrowed statutes.** 13-6-407(2)(b) and 13-6-411.5(2) both say "including, but not limited to, actions involving claims for the recovery of a security deposit or for damage to property arising from a landlord-tenant relationship". The row has "(deposit claims included)" and "including claims for the recovery of a security deposit". For 407(2)(b), a landlord whose property manager would bring a damage claim needs the full words. Both are already in `quote`. The small claims row words 411.5(2) in full.

Replace:
> separately, in actions under part 1 of article 12 of title 38 (deposit claims included), a property manager
with:
> separately, in actions arising under part 1 of article 12 of title 38, including claims for the recovery of a security deposit or for damage to property arising from a landlord-tenant relationship, a property manager

Replace:
> including claims for the recovery of a security deposit, may also be brought where
with:
> including claims for the recovery of a security deposit or for damage to property arising from a landlord-tenant relationship, may also be brought where

Replace:
> may represent the owner (13-6-407(2)(b)). For a landlord in Summit County: don't use the Tenant-Landlord Facts for periods, fees, steps or timing;
with:
> may represent the owner (13-6-407(2)(b)); (8) the guide's landlord lien section says 'the landlord of any apartment or room rented for housekeeping purposes has a lien on the personal property of the tenant except beds, bedding, small kitchen appliances, clothes, documents, and personal effects'; the statute's list of what the lien doesn't reach also includes pet animals and cooking utensils, and the landlord's lien belongs to a person 'who rents furnished or unfurnished rooms or apartments for the housekeeping purposes of the person's tenants' (C.R.S. 38-20-102(3)(a)), and whether that reaches a whole house let to one household is for the courts, so the cautious course assumes it may not (edu-landlord-lien-co, crt-co-routt-sheriff-landlord-lien); and property presumed abandoned (no contact from the owner for at least thirty days, and nothing known in good faith showing the owner doesn't mean to abandon it) may be sold or otherwise disposed of under a lien only after notice to the owner at least fifteen days ahead by registered or certified mail, return receipt requested, signed by the addressee only, with the notice and the receipt (or the proof of return unclaimed) kept for a year, and the notice published at least one day in a newspaper in the county where the property is (or an adjoining county if none is published there) if it comes back unclaimed (38-20-116(1)-(2)). For a landlord in Summit County: don't use the Tenant-Landlord Facts for periods, fees, steps or timing; if you rent a whole house to one household, assume the landlord's lien may not reach it: don't hold, sell or dispose of the tenant's property under it, and sue for what is owed instead; where you do rely on the lien, follow crt-co-routt-sheriff-landlord-lien, and before selling or disposing of property as abandoned, send the owner the fifteen-day notice by registered or certified mail, return receipt requested, signed by the addressee only, keep the notice and the receipt (or the proof of return unclaimed) for a year, and, if it comes back unclaimed, publish it at least one day in a newspaper in the county where the property is (or an adjoining county if none is published there) (38-20-116(2));

In `quote`, replace:
> shall be permitted to represent the owner of the property in such action.
with:
> shall be permitted to represent the owner of the property in such action. [...] According to Colorado Statute, the landlord of any apartment or room rented for housekeeping purposes has a lien on the personal property of the tenant except beds, bedding, small kitchen appliances, clothes, documents, and personal effects. [...] Any person who rents furnished or unfurnished rooms or apartments for the housekeeping purposes of the person's tenants, as well as the keeper of a trailer court who rents trailer space, shall have a lien upon the tenant's personal property that is then on or in the rental premises. [...] The lien shall be upon the household furniture, goods, appliances, and other personal property of the tenant and members of the tenant's household then being upon the rental premises but exclusive of pet animals, small kitchen appliances, cooking utensils, beds, bedding, necessary wearing apparel, personal or business records and documents, and the personal effects of the tenant and the members of the tenant's household. [...] Property is presumed to be abandoned if the owner has failed to contact the lienholder for a period of not less than thirty days and the lienholder, in good faith, is without knowledge of any evidence indicating that the owner does not intend to abandon the property. [...] At least fifteen days prior to selling or otherwise disposing of abandoned property, the lienholder shall notify the owner of the proposed manner and date of disposition by transmitting said notice to the owner's last-known address by registered or certified mail, return receipt requested, signed by the addressee only. The lienholder shall maintain in his records for a period of one year a copy of said notice together with the return receipt signed by the addressee, or, if said notice is returned unclaimed, said notice and the proof of return unclaimed shall be so maintained. If the written notice is returned unclaimed, the lienholder shall publish said notice at least one day in a newspaper in the county in which the property is located or, if no newspaper is published in that county, then a newspaper in some adjoining county.

In `citation`, replace:
> 38-12-1303(1), (2)(c), 38-12-1502(1);
with:
> 38-12-1303(1), (2)(c), 38-12-1502(1), 38-20-102(3)(a), 38-20-116(1)-(2);

In `notes`, replace:
> Its lease, landlord lien, lockout, rent hike, entry, mobile home, deposit and move-in sections are lease-library topics, not measured here
with:
> Its lease, lockout, rent hike, entry, mobile home, deposit and move-in sections are lease-library topics, not measured here, and its landlord lien section is measured only on who has the lien, what it leaves out and abandoned property (C.R.S. 38-20-102(3)(a) and 38-20-116(1)-(2), read 2026-12-05 in the official 2026 text, annotations cut)

### crt-co-summit-sc-not-published: OK

These match:
- the search page and the returns line;
- Judges and Staff;
- 2024-6 and 13-6-410;
- round 2's new pieces: the Civil Section page's "still due" sentence and (b.5).

These are stated rightly:
- Rules 504(a), 507, 511(b) and 515(a);
- 13-6-411.5(1)-(2), in full, with lesson 6 and the no-Colorado-county course;
- (b.5)'s "not more than twenty dollars" for a summons not served, with the statute controlling over the page.

`citation` now names the Civil Section page and 30-1-104(1)(b.5), and the notes record the (b.5) read.

---

## Contact edits

None. The six Summit rows (lines 216-221 of `court-contacts-CO.csv`) carry the round 1 and round 2 edits. I machine-checked them against the saved text:
- the clerk and small claims clerk rows: 501 N. Park Avenue, P.O. Box 269, 970-453-2272, the email noted as not a filing address, 970-453-1134 for transcripts, fax 970-423-2150 (location page), the hours and the payments;
- Heidi Hershberger (heidi.hershberger@, (970) 547-2613), Judge Gregory ((970) 547-2610) and the Collection Investigator (970-547-2612);
- the self-help row: Webex 2661 236 7715, password SRLC, Claudia Gallardo and 05SelfHelp@, interpreters at 970-328-8563 (resource list), and Laurie Mactavish ((970) 328-8566);
- the courthouse row: Courtroom G and its code, the interpretation line, and parking via Rankin Place (county page);
- the sheriff_civil row:
  - "Attn: Civil Section, P.O. Box 210" (Civil Section page) and the main office 970-453-2232;
  - fax 970-423-8894;
  - Randolph Wells on the Civil Section page and the writ and Facts PDFs, and Tina Mojzer at the same number on the Eviction Process brochure;
  - Kenneth Wu 970-423-8955 and Thomas Whelan 970-423-8906;
  - closed on legal holidays;
  - round 2's email-payment sentence ("send you a link" on the request page);
- the 5th JD courthouse row: Judges Owens ((970) 547-2640, Courtroom O, 922 350 507) and Romeo ((970) 547-2635, Courtroom R, 923 706 590).

Lead, not an edit (outside the Summit rows, as round 2 noted): the Eagle-unit 5th JD clerk and courthouse rows (lines 190 and 192) still say "The Clear Creek and Summit courthouses are later units". Summit's courthouse row is now line 221.

---

## Spot-check

Five high-stakes rules, read against the official text (chosen apart from rounds 1 and 2's where they could be):
1. **C.R.S. 38-20-102(3)(a) and 38-20-116(1)-(2).**
   - The lien belongs to one "who rents furnished or unfurnished rooms or apartments for the housekeeping purposes of the person's tenants". It excludes pet animals, small kitchen appliances, cooking utensils, beds, bedding, necessary wearing apparel, records and documents, and personal effects.
   - Property is presumed abandoned after thirty days without contact, absent good-faith knowledge otherwise.
   - At least fifteen days before disposal: registered or certified mail, return receipt requested, signed by the addressee only; the records kept one year; publication at least one day in a newspaper in the county (or an adjoining one) if the notice comes back unclaimed.

   The writ and guides rows match once fixed.
2. **13-40-122(2)-(4).**
   - Officer and landlord immunity.
   - No duty to store or inventory; no bailment.
   - Storage costs recoverable by disposing "under any lien rights the landlord has" or by release after payment.

   The writ row matches once fixed.
3. **13-40-106(1)-(4).**
   - Grounds with a specific description, the premises, and the date and time.
   - Signed by the claimant, agent or attorney.
   - The SSI/SSDI/Colorado Works mediation statement.
   - English, Spanish or the tenant's known primary language.
   - For a rent demand, the victim-survivor documentation and a repayment plan "not to exceed nine months".

   The eviction-service row matches; (4)'s quote is extended.
4. **30-1-104(1)(a.5), (b.5), (h.5)(I)-(II) and (z).**
   - $35 for "a summons or other writ of process".
   - $20 for a summons not served.
   - The mileage rate, or "a single mileage fee ... in each separate zone or zip code", charged regardless of attempts within an operational period.
   - For money collected without sale, 3%, 2% or 1.5%, at most $150, with the plaintiff or the person settling liable.

   The fee, eviction-service, collection and small claims rows match, subject to the fixes above.
5. **13-40-104(1)(d), (e), (e.5) and 13-6-407(2)(b), with 2-4-108 and C.R.C.P. 306(a).**
   - Ten days for rent or a "material condition or covenant" (three nonresidential or employer-provided, five exempt), "requiring either compliance ... or the delivery of the possession".
   - A repeat of the same violation ends a residential tenancy ten days after notice.
   - A property manager who received deposits or rents, or signed the lease, "shall be permitted to represent the owner" in part 1 actions, damage claims included.
   - The first day excluded; every day counted; a weekend or holiday last day runs to the next day.

   The guides row matches once its 407(2)(b) wording is widened.
