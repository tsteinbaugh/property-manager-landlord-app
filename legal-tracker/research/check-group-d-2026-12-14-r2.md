# Check round 2: targeted fix, writ, lien and fees, group D (2026-12-14)

Independent check of commit 81600b8 (round 1 applied; decision-log-CO.md, "Targeted fix, group D: round 1 applied (2026-12-14)"), with a light pass over group D's other lien rows. I did not make the fix or run round 1. Read whole: C.R.S. 38-20-102 (with (3)(b) and (3)(c) across the page header), 38-20-107(1)-(3) and 38-20-116(1)-(2) (`crs2026-title-38.txt`); 30-1-104(1)(h.5) and 30-1-105.5 (`crs2026-title-30.txt`); 50 U.S.C. 3958 whole (`federal/usc-50-3958.htm`); the saved sheriff fee pages for Delta (`txt/sheriff-fees.txt`), Teller (`txt/sheriff-fees.pdf.txt`), Routt (`txt/sheriff-fees.pdf.txt`), Clear Creek (`txt/sheriff-civil-fees.txt`) and Lake (`sheriff-civil.html`). No web, no browser.

**Result: 0 serious, 3 minor.**

## What was checked and held up

- **Question 1, the hub row's new limits.** Each clause of `crt-co-writ-property-immunity`'s new passage matches its text, neither wider nor narrower:
  - 102(3)(b): "let the tenant and household in at any reasonable time and in a reasonable manner to remove property the lien doesn't cover" is the subsection, applied "once the tenant has vacated" as the statute says.
  - 102(3)(c), last sentence: "substantially interferes with the tenant's right to reasonably occupy and enjoy the premises is unlawful, forfeits the lien and gives rise to an action for damages" matches.
  - 107(2): "sells or otherwise disposes ... without substantially complying with title 38, article 20 ... its value, at least one hundred dollars, and reasonable attorney fees" matches ("this article" is article 20 of title 38).
  - 3958(a)(1)-(2): "property or effects", "a lien for storage included", "during military service or for 90 days after", "without a court order obtained beforehand" ("granted before foreclosure or enforcement") match. 3958(c): "knowingly doing so, or trying to, is a federal crime" matches "knowingly takes an action contrary to this section, or attempts to do so" with fine or imprisonment up to a year (the statute's heading is "Misdemeanor"; "federal crime" is accurate).
  - The course ("otherwise use the lien only within these limits, and get a court order first if the tenant is in military service or was within the last 90 days") is safe: it covers the abandoned-property route too, since 3958 bars "enforce any lien" without an order. Two small gaps remain (finding 1), and the servicemember step is narrower than the statute (finding 2). The 116 notice steps the instruction asked about are there (fifteen days, registered or certified mail, return receipt, addressee only, one-day publication if unclaimed); only the one-year record is missing.
- **Question 2, the seven county lien rows and Garfield's attorney step.** Each of Pueblo liens, Larimer, Douglas, Mesa, Broomfield, Garfield and Montrose has the pointer sentence after its lien-limits passage, word for word the Routt row's item (8), and the course step "get a court order before enforcing the lien if the tenant is in military service or was within the last 90 days", placed in the branch for landlords the lien may reach (after "otherwise" in Mesa and Broomfield, beside the store-and-sell steps elsewhere), so it never reads as an instruction to whole-house landlords to enforce. Citation "50 U.S.C. 3958(a)(1)" appended in each; the quote is carried by `crt-co-scra-storage-lien` (VERIFIED), as the pointer says. Garfield's "talking to an attorney before disposing of anything the tenant leaves unclaimed" closes round 1's finding 2 without adding a legal claim, and fits the page's referral of disposition questions to an attorney.
- **Question 3, the five collection rows.** Against 30-1-105.5(1)-(2) (read whole: (1) "Except as provided in subsection (2)", "highest individual fee allowable pursuant to section 30-1-104"; (2) "If a county has adopted a zone- or zip code-based mileage fee structure, as that term is described in section 30-1-104(1)(h.5)(II)") and (h.5)(II) (a sheriff "may establish" the structure; "The single mileage fees for each zone or zip code shall be set by resolution of the board of county commissioners"):
  - Lake, conditional: right. The page's "Milage Costs Per Attempt" zones name no resolution, and the service-fees row leaves (II) conditional on one. "Highest individual fee" is the statute's words.
  - Delta, conditional: right. The Fees page heads its chart "Zip Code Based Mileage Fee Structure (round trip mileage at .40 a mile)" and names no resolution. The page's own "$10.00 to serve a second party/paper" fits either subsection.
  - Teller, conditional: right. The schedule's "Mileage Fees (Effective 8/2010)" ZIP chart names no resolution. Its line "a service fee and mileage fee are charged for first person and an additional service fee of $10.00" fits the cautious course (pay the first paper's service fee if asked).
  - Routt, zone county: right. The sheet is headed "Resolution No. 2010-048 A resolution concerning fees charged by the Routt County Sheriff's Office" and sets "CIVIL SERVICE "ZONE BASED" MILEAGE" by zone. Its "Serving Two or More Papers" line (highest allowable fee for the first, $10 for each further one, "plus one mileage fee") is what the cautious course pays.
  - Clear Creek, zone county: right. The zone fees are "approved by the Clear Creek County Board of Commissioners under resolution number R-10-81, on August 11, 2010".
  - No row contradicts its own fee figures or course.
- **Question 4, quotes, fields and checkers.** My own script, comparing `81600b8^` with the working file (Python csv, quotes split at "[...]", text normalized for whitespace, curly quotes and the statute's page headers, and searched in titles 38 and 30, the 3958 file and the row's county folder): 13 rows changed, 1,003 rows before and after, same ids. Only rule, quote, citation and notes changed. Every quote, citation and notes change is an append, and every notes append carries the dated round 1 sentence. All 19 appended quote pieces were found (7 in the hub row; 4 Delta, 3 Teller, 1 Lake, 2 Routt, 2 Clear Creek). Every new single-quoted phrase in the rule text is in its row's quote ('Zip Code Based Mileage Fee Structure', 'Except as provided in subsection (2)', and the 105.5(2) passage). `check-court-research.py CO`: OK (151 courts, 1003 rule rows). `check-court-contacts.py CO`: OK.
- **Light pass, the other lien rows.** I listed every rule row naming the lien or 38-20 (46 rows) and noted which of the limits each states. The 30 `-writ-not-published` rows and the Summit and Clear Creek writ rows (not group D) send a landlord who relies on the lien to `crt-co-routt-sheriff-landlord-lien`, which has every limit, the servicemember bar included. `crt-co-pueblo-sheriff-writ-execution` points to the Pueblo liens row. Of group D's own rows, five state fewer limits and send the landlord to "the lien statute" without that pointer (finding 3).

## Findings

### 1. Minor: the hub row's limits still leave out 116(2)'s one-year record and 102(3)(c)'s "peaceably"

`crt-co-writ-property-immunity` tells the landlord to "use the lien only within these limits", but its list leaves out:
- 116(2)'s record duty: "The lienholder shall maintain in his records for a period of one year a copy of said notice together with the return receipt signed by the addressee, or, if said notice is returned unclaimed, said notice and the proof of return unclaimed shall be so maintained." The Larimer, Pueblo, Mesa, Broomfield and Routt rows have it. Failing to substantially comply with article 20 is what 107(2) penalizes.
- 102(3)(c)'s first sentence. Before the tenant has vacated, the landlord may enter "at any reasonable time" and assert dominion only "in a reasonable manner and peaceably". It matters less after a writ, since the tenant is out, but the row states the lien generally and the Routt row has it.

Not serious: the abandoned-property notice steps are there, and a landlord after a writ is past the occupancy stage.

Fix text, in that row only:
- Rule: replace "and published at least one day in a newspaper if it comes back unclaimed (38-20-116(1)-(2))" with "and published at least one day in a newspaper if it comes back unclaimed, with the notice and the return receipt (or the notice and the proof of return unclaimed) kept for one year (38-20-116(1)-(2))".
- Rule: replace "asserting the lien in a way that substantially interferes" with "before the tenant has vacated, the landlord may enter at a reasonable time to assert the lien and take control of the property it covers only in a reasonable manner and peaceably, and asserting the lien in a way that substantially interferes".
- Course: replace "otherwise use the lien only within these limits," with "otherwise use the lien only within these limits, following the steps in crt-co-routt-sheriff-landlord-lien,".
- Quote: append 116(2)'s record sentence (above) and 102(3)(c)'s first sentence ("In the event the tenant has not vacated the premises, the landlord or his agent may enter upon the premises at any reasonable time for the purpose of asserting the lien and, in a reasonable manner and peaceably, the landlord may assert dominion over the personal property covered by the lien."), both on title 38 lines before the page header.
- Citation: no change (102(3)(b)-(c) and 116(1)-(2) are already cited).

### 2. Minor: the servicemember step names only "the tenant", but the lien reaches household members' property

3958(a)(1) bars enforcing "any lien on such property or effects" of "a servicemember". The landlord's lien reaches "the household furniture, goods, appliances, and other personal property of the tenant and members of the tenant's household" (102(3)(a)). A servicemember in the household who isn't on the lease (a spouse stationed elsewhere, for example) is protected, but the course step asks only about "the tenant". The rule sentence ("a lien on a servicemember's property") is right; only the course is narrower. The same wording is in `crt-co-routt-sheriff-landlord-lien` (VERIFIED, not group D); that's a lead for the same pass, not a finding here.

Fix text:
- In `crt-co-writ-property-immunity`'s course, replace "get a court order first if the tenant is in military service or was within the last 90 days" with "get a court order first if the tenant, or a household member whose property it is, is in military service or was within the last 90 days".
- In each of `crt-co-pueblo-sheriff-faq-liens`, `-larimer-sheriff-removed-property`, `-douglas-sheriff-removed-property`, `-mesa-sheriff-property-pets`, `-broomfield-bpd-property-pets`, `-garfield-sheriff-property-pets` and `-montrose-sheriff-property-pets`, replace "get a court order before enforcing the lien if the tenant is in military service or was within the last 90 days" with "get a court order before enforcing the lien if the tenant, or a household member whose property it is, is in military service or was within the last 90 days".
- Quote and citation: no change (3958(a)(1) is already cited; 102(3)(a)'s household words are in each row's quote or rule).

### 3. Minor: five group D lien rows send the landlord to "the lien statute" without the full limits or the Routt pointer

After round 1, these rows still state fewer limits than the hub and Routt rows:
- Garfield and Montrose: no excluded items, no 102(3)(b) access duty, no 107(2) damages, no one-year record.
- Mesa and Broomfield: no 107(2).
- Douglas: no 102(3)(b), no one-year record.

Their courses say to follow "the lien statute", which isn't wrong, but they don't point to the row that sets it out. The other 32 writ rows that state the lien do ("where you do rely on the lien, follow crt-co-routt-sheriff-landlord-lien"). Larimer and Pueblo are complete (Larimer lacks only 102(3)(c), which is moot after a writ), so they need nothing.

Fix text (course pointer only; quote and citation unchanged):
- `crt-co-garfield-sheriff-property-pets`: "the cautious course is to store it and follow the lien statute before selling or disposing of anything" → "the cautious course is to store it and follow the lien statute (crt-co-routt-sheriff-landlord-lien) before selling or disposing of anything".
- `crt-co-montrose-sheriff-property-pets`: "must follow the lien statute before selling or disposing of anything" → "must follow the lien statute (crt-co-routt-sheriff-landlord-lien) before selling or disposing of anything".
- `crt-co-mesa-sheriff-property-pets` and `crt-co-broomfield-bpd-property-pets`: "otherwise follow the lien statute exactly before selling anything" → "otherwise follow the lien statute exactly (crt-co-routt-sheriff-landlord-lien) before selling anything".
- `crt-co-douglas-sheriff-removed-property`: "dispose of it only under the lien's limits and notice (never the excluded items)" → "dispose of it only under the lien's limits and notice (never the excluded items; crt-co-routt-sheriff-landlord-lien)".

## Next

No serious finding. Apply the three minor fixes; then Claude Code's rule 80 reads of the rows they touch (and of round 1's 13 rows), unless the routine calls for a round 3.
