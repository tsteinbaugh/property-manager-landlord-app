# [Local law] Glenwood Springs city (GEOID 0830780, Garfield County, home rule): independent check, round 3 of 3 (2026-12-10; SOP rule 80)

*Checked 2026-12-10 by a fresh Claude Code agent that didn't draft the rows or run rounds 1 and 2. Read-only on the repo apart from this report. Nothing was fetched from the web. Read from the saved corpus (`~/local-corpus-build/CO/glenwood-springs/`) and the saved 2026 C.R.S. (`~/local-corpus-build/CO/_state/statutes/`); amended and disputed pages were read on page images (pdftoppm, scratch, deleted). Status and last_checked are left alone. The fixes are in an apply script in the checker's scratchpad (see the end); nothing has been applied.*

## Result
- **Rows checked:** 10 (all `-glenwood-springs` rows, found by id; NEEDS_REVIEW, inactive, ADDS, 0830780). Citation lines: 111, CRLF.
- **Findings: 0 serious, 5 minor** (m1 to m5).
- **Is the round clean?** Not strictly. Every finding is minor, and three change what a row tells a landlord, in a small way:
  - **m1**, utility: who must show they can't pay, for the medical no-shutoff case (the customer, not "a resident who can't pay");
  - **m2**, utility: only Pay-As-You-Throw service is on the water bill (it excludes buildings of eight or more units);
  - **m3**, deed-restricted: the leave-of-absence tenant must also apply and agree to abide by the association, covenants, rules and regulations.
  - m4 names the Guidelines beside the rental application (no change to the rule); m5 removes a wrong print note (notes only).
- **Can the four rows be VERIFIED now?** **Yes, all four**, once Claude Code applies the script and reads the passages named under "Rule 80" below:
  - deed-restricted homes (m3, m4);
  - utility disconnection (m1, m2, m5);
  - sidewalk snow (no change);
  - property maintenance code (no change).
  - When setting them VERIFIED, the notes' sentence "The row stays NEEDS_REVIEW until the code sections it names are read in the current code on Municode." needs replacing in those four rows (the script leaves it, since status is Claude Code's to set).
- **The other six** wait on needs-taylor item 59 (Municode); what that read must confirm is listed below. Nothing new was found in them.
- **Round 2's edits all hold** (checked below).

## What was read
- `docs/local-law.md` (verification section); the decision log's three Glenwood Springs sections (drafting; rounds 1 and 2 applied); rounds 1 and 2's reports; Steamboat Springs' round 3 report and the Steamboat and Teller County round 3 log sections (the closing test: every rule rests on code printed whole in a dated city document, the city's own dated ordinance, form or handout, or a statute read whole; attributed statements no rule depends on may rest on an undated page).
- The 10 rows (LF, 20 fields) and their citation lines.
- Corpus, afresh: `txt/adid-3168` (Ordinance 2026-12, whole), `adid-2142` (2021-11, whole), `adid-3179` (2026-15, whole), `adid-3066` (2025-06, the 110/010.020.080 and 060.060.010(b) pages), `dc-8461` (Ordinance 2022-06: Sections 1-3, both reading blocks, Article 060.060 whole), `dc-9908` (Guidelines: Parts I.C, II.D and its reporting requirement, III.A, III.G, III.H, III.J.9, Part VI definitions), `dc-8574` (same passages), `dc-10143` (rental application pages 1-2), pages 846, 845, 761, 250, 719, 844, 757, 283; the 2023-2025 and 2026 ordinance lists (AMID 95, 97); `adid-3182` (2026-11) and `adid-3138` (2025-30) for reach.
- Page images: `adid-3179` page 3; `adid-2142` pages 3 and 4; `adid-3168` page 4.
- Statutes read whole: C.R.S. 31-35-617; 13-10-103; 13-10-113; 31-15-401(1)(c) with its paragraph; 38-12-301; 38-12-503 (all of (1) to (7), to (8)'s start).
- The state row `edu-no-recycling-notice-rule-co` (`lease-clause-library/clauses/CO.csv`), its first sentence.

## Quotes and near-misses
`gs3/tools/qc.py` (`python3 -I`; lowercase alphanumerics) over every double-quoted passage of 6 or more characters in the 10 titles and bodies, against `txt/` and C.R.S. titles 12, 13, 29, 31 and 38: **65 found, 0 missing** (and 65 of 65 after the fixes, on the scratch copy).
- **Planted near-misses, 10 absent:** snow left 48 hours; charges unpaid thirty (30) days; deposits 2 times the rent; $25 a month over costs; an eighty (80) square foot one-person bedroom; "submit a written request" (III.H); a hearing request within fourteen days; 72 hours where the condition materially interferes; a (60)-day single-meter notice; a hearing within seven days of the notice.
- **Controls, 7 found:** twenty-four (24) hours (2142); thirty-one (31) days (3168); 1.5 times and $20 (9908, 8574); seventy (70) square feet (8461); "submit a request" (9908, 8574); and the principal-office employment-area sentence, found in **dc-9908, dc-8574 and dc-10143**.

## Round 2's edits, checked fresh
- **Trash, 100.010.060(a) sentence.** Page 3 image of Ordinance No. 15, Series of 2026 (ADID 3179): the (a) "Removal." lead-in is unmarked existing text, with only "solid waste," double-underlined; nothing struck. "It shall be the responsibility of the residential customer including the homeowner, property manager and/or resident to remove solid waste, furniture, appliances, dirt, rocks, or construction debris from their property", and "Each violation shall constitute a separate and distinct offense that is punishable as provided in this article." Second reading July 16, 2026 (Mayor Pro Tem), effective ten days after second publication. The row's sentence and its attribution ("as Ordinance No. 15, Series of 2026 prints it") **hold**.
- **The flag text.** The quoted sentence matches the state row's first sentence word for word ("Colorado does not require you to tell tenants where or how to recycle, to hand out a recycling notice, or to provide recycling containers or collection at a rental."). Its two local claims match the row's recycling paragraph (2024-18, 100.010.060(f)(1)) and 2026-15 (a)(3) to (5) (access, proof, training). **Holds.**
- **Deed-restricted, "a request" (III.H).** dc-9908 line 1405: "The owner must submit a request to rent the unit at least 30 days prior to when the owner plans to leave the area." Only III.J.9 says "A written request must be sent to the Administrator". **Holds.**
- **Employment area one and its attribution.** dc-10143 page 2 gives area one with the principal-office case. The Guidelines carry the same three areas word for word in **Part I.C, "Employment Area Exemption"** (dc-9908 lines 147-170; dc-8574 line 196), "If no qualified applicants are received for a for sale or rental unit, applicants may be drawn from the next prioritized employment area." Part III.A.1's lottery "priority areas" (for buyers) omit the principal-office case. So the row's attribution to the rental application is right, and round 2's log entry ("in dc-9908 and dc-10143") is right too; naming the Guidelines as well rests the rule on the governing document (m4).
- **Lodging sentence.** The last paragraph now reads "...set by the code's definition in section 040.010.010, which isn't on the city's pages; ..." and "...so check that definition before treating a longer stay as untaxed." No research wording remains; the claim is a plain fact for the landlord. **Holds.**
- **2C sunset.** Page 844: "(A 20-year sunset was also included in the question so that taxpayers can have an opportunity to review the program in the future.)" In the notes and on the 844 citation line, not the body. **Holds** (a 2022 tax with a 20-year term changes nothing for a landlord now).
- **Utility notes.** "4 CCR 923-3-3408(c)" is as printed in (b)(2)b. **Holds.** But the drafting note "(d) appeal heading partly missing in the print" is wrong: the page 4 image prints "(d) *Appeal.*" whole (m5).

## Findings (all minor)
**m1. Utility row: the medical no-shutoff case attaches the inability to pay to the wrong person.**
- Row: "...a medical emergency for a residential customer or a permanent resident of the household who can't pay as billed or can pay only in installments".
- 080.010.060(f)(3) (Ordinance 2026-12): "...any residential customer or permanent resident of the customer's household and **such customer has established that he/she was unable to pay** for the service as regularly billed by the City or is able to pay for such service but only in reasonable installments." The physician is "licensed by the State"; the condition is "an existing medical condition"; the extension needs a second certification "prior to the expiration of the initial sixty-day nontermination".
- **Fix:** restated as (f)(3) has it.

**m2. Utility row: "The city's trash charges are on the water bill too".**
- Page 719: "PAYT services are billed monthly on water bills", and PAYT excludes "Multi-family residences of eight units or more" (and complexes sharing a dumpster, and businesses). Trash for a larger building isn't a city charge.
- **Fix:** "The city's Pay-As-You-Throw trash and recycling service, which excludes buildings of eight or more units, is billed on the water bill too".

**m3. Deed-restricted row: a condition on the leave-of-absence tenant is missing.**
- III.H: "The tenant must complete an application form, subject to the review and approval of the Administrator, to certify eligibility **and agree to abide by the Homeowner's Association, Covenants, Rules and Regulations for the unit**." The row has the approval but not the agreement.
- **Fix:** "...who meets the guidelines' eligibility and income rules, completes an application the Administrator reviews and approves, and agrees to abide by the homeowners association, covenants, rules and regulations for the unit;" plus the 9908 citation line.

**m4. Deed-restricted row: name the Guidelines for the employment areas.**
- See above. **Fix:** "(2025 Community Housing Program Rental Application; the guidelines' Part I.C gives the same employment areas)", the notes and the 9908 citation line (which also records that III.A.1's lottery areas omit the principal-office case).

**m5. Utility notes: a wrong print note.** "(d) appeal heading partly missing in the print" is removed (page 4 image).

## The four closing rows, sentence by sentence
### `edu-deed-restricted-homes-glenwood-springs`: **can be VERIFIED** (after m3, m4 and the rule 80 reads)
- **RO and capped units, CHFA tables, "Regardless of unit type ... Housing Guidelines":** Deed Restricted Units page (846; quoted and attributed). No rule rests on the RO statement alone (the cautious course keeps rent within the cap; the dated 2025 application says income limits don't apply to RO units).
- **Resolution No. 14, Series 2021:** page 845, attributed; a description, not a rule (LEAD line kept).
- **Rent (II.D), primary residence (III.G), yearly report (II.D's reporting requirement), leave of absence (III.H), listed-for-sale rental (III.J.9):** the Guidelines (dc-9908, and dc-8574 marked "Last updated 4/01/2021"), each read whole against the row:
  - II.D: "including utility allowance and non-optional fees", "at the time of leasing", 120 percent of Garfield County AMI; the development average at 100 percent "as determined at the time each individual unit was leased". Holds.
  - Reporting: "shall annually provide a report and proof", items "may include but are not limited to" (units, periods and how occupants qualified, rent, taxes, assessments, association and management fees, other charges). Holds.
  - III.G: "The purchaser or renter of a community housing unit must occupy the unit as his or her primary residence." The definitions call a deed-restricted rental unit a "Community housing rental unit" with "residency, employment and income qualifications for owners and occupants". Holds.
  - III.H: one year, more than one but not past two except active military duty, request 30 days before leaving with reasons, duration and intent to rent; rent capped at the listed costs plus $20; deposits together at most 1.5 times rent; priority-area employee or resident meeting eligibility and income provisions; application and approval; covenants statement; lease copy. Holds after m3.
  - III.J.9: listed for sale, owner must relocate before the sale, city approval, written request to the Administrator, owner's cost per III.H, two years, tenants qualified per III.G, lease terms (listed for sale; showings with sufficient notice; termination after six months on sixty days' notice due to the sale). Holds.
- **Qualification packet, property manager submits, requalification affidavit:** page 846 and the dated 2025 application (dc-10143). Holds.
- **Letter of qualification and employment areas:** dc-10143 page 1-2; and Guidelines I.C (m4). Holds.
- **Inclusionary sentence:** makes no rule claim. Holds.
- **38-12-301 paragraph:** read whole: (1), (2)(a), (b), (3) (term, later owners, early-termination remedies) and (5). Holds.
- **Residual risk:** a later Guidelines version (845: "updated from time to time"); Resolution 14 unread; the recorded restriction controls, as the row says.

### `edu-utility-disconnection-glenwood-springs`: **can be VERIFIED** (after m1, m2, m5 and the rule 80 reads)
- **Utilities the city runs:** page 299. A fact.
- **080.010.060 (a), (b)(1)-(3), (b)(2)c-f, (f)(1)-(4), (g):** Ordinance No. 12, Series of 2026 (ADID 3168), Exhibit A repeals and replaces the section in clean text; signed; first reading June 4, second reading June 18, 2026, effective ten days after second publication. Each bullet read against it: 31 days; call at "ten (15)" days (given as 15, noted); final notice five days after the call, by first class mail or posting "at or near the main entrance", to the customer and, at the city's option, the occupant and/or owner; English and Spanish; a hearing in person if requested within ten days; shutoff if no response within fifteen days; the 72-hour call; the single-meter 30 days, each-unit notice (quoted) and common-area posting; installments up to six; noon Friday to 8 a.m. Monday and the holiday window; medical case (m1); full payment proffered; reconnection fee by resolution and all charges for that service paid. Hold.
- **31-35-617 sentences:** read whole; the home rule question "for the courts" with a cautious course that works under every reading. Holds.
- **Fee figures:** pages 761 and 250 (attributed): $75 per meter; $100 residential after a past disconnection "only if no deposit is currently on account file"; $25 per meter; $50 residential deposit waived with good history; "applied to accounts after 12 months of consecutive on-time bill payment". Hold.
- **Lease advice:** follows from (b)(2) and (b)(2)f. Holds.
- **Residual risk:** Title 080's lien and owner-account rules unread (LEAD; the row states none); the 4 CCR notice contents cited, not summarized.

### `edu-sidewalk-snow-glenwood-springs`: **can be VERIFIED** (no change; rule 80 read of nothing new)
- **090.040.080 (a)-(c), (e) and 090.040.070 (a)-(e):** Ordinance No. 11, Series of 2021 (ADID 2142), page images 3 and 4: 090.040.080(a), (c), (d), (e) unmarked; (b)'s "under the following circumstances:" and items (1) and (2) struck (so the deposit ban reaches all property, as the row says); 090.040.070(b) double-underlined and (b)-(d) relettered (c)-(e). Signed; second reading October 7, 2021. Every sentence holds: two days after receipt of notice; immediate performance for a hazard; lien certified "to the County Treasurer and/or Assessor and enforced in the same manner as ... real property taxes"; attorney fees and 1 percent a month after 30 days; (e) misdemeanor.
- **No later amendment** in the 2023-2026 lists; 2025-06 and 2026-11 don't touch 090.040.070-.080 (2026-11 reaches 080.030.030, 080.040.060 and 100.010.100 only).
- **Library snow clause:** the shared `snow-removal` clause reads "the areas of the property Tenant uses for walking, parking and access. This does not include areas shared with other residents." Holds.
- **31-15-401(1)(c):** read; "only if the municipality notifies the property owner and tenant of the nuisance before a fine or other liability is imposed". Holds.
- **Penalty paragraph:** 2025-06's general penalty (printed "110.020.080"; $2,650, 364 days, each day, state-penalty cap); 13-10-113(1), (1)(b), (1.5) and 13-10-103 read whole ((1.5) is in 103's list a home rule city can't supersede; (1) isn't). The court-of-record question is left open in words. Holds.

### `edu-property-maintenance-code-glenwood-springs`: **can be VERIFIED** (no change)
- **dc-8461 is Ordinance No. 6, Series of 2022:** Section 2 "repeals and reenacts Title 060 ... in its entirety, consistent with Exhibit A"; first reading February 17, 2022; second reading "PASSED AND ORDERED PUBLISHED ... TO BE EFFECTIVE 90 DAYS FOLLOWING THE DATE OF SECOND PUBLICATION THIS 3rd DAY OF MARCH 2022".
- **060.060.010 (a), (c), (d) and 060.060.020 §107.1, 404.4.1, 404.5 with Table 404.5, 404.5.1, 404.5.2:** read whole; every sentence holds (appeal to the Building Board of Appeals, which is the Planning and Zoning Commission, within 14 days; waiver; stay unless imminent peril; 120/70/50; table figures; sleeping area; combined rooms; conflicts; discretion).
- **(b) penalty:** 2025-06 page (ADID 3066) adds the state-penalty cap to the $1,000-a-day misdemeanor. Holds.
- **STR occupancy by the IPMC:** Ordinance 2024-09 (ADID 3040 line 249). Holds.
- **Building Department date:** page 283, "On June 6, 2022, the City will require building permits to use the 2021 editions" (attributed). Holds.
- **Habitability paragraph against 38-12-503 read whole:** governmental written notice is notice ((3)(e)(I)); 24 hours where the condition materially interferes, 72 hours otherwise ((2)(b)(I)(A), (B)); continue and complete in a reasonable time ((2)(b)(II), (III)); presumption at 7 and 14 calendar days unless rebutted ((3)(a)(II), (b)(I)); comparable unit or hotel room within 24 hours of the tenant's request ((4)(a)(II)). Holds. Observation, no change: the paragraph doesn't repeat (6)(a)'s 24-hour duty to contact the tenant or (3)(a)(I)'s presumption for failing to; the state's habitability entries carry them, and the row points there.
- **Later amendments:** the 2023-2026 lists show 2024-12 (snow loads) and 2026-04 (060.095 Wildfire Resiliency Code) in Title 060; neither amends Article 060.060.

## Spot-check: five high-stakes rules, quoted against source
1. **Utility shutoff threshold** (utility row): 080.010.060(a), Ordinance 2026-12: "If any utility service charges remain unpaid for thirty-one (31) days after their due date, the City may terminate service for the type of utility service for which payment has not been made." Row: "unpaid 31 days after their due date, the city may terminate that type of service". **Matches.**
2. **Single-meter buildings** (utility row): (b)(2)f.1: "Provide written notice to each individual unit, stating that a notice of termination has been sent to the party responsible for the payment of utility bills for the unit and that the occupants of the units may avoid discontinuance by paying the next new bill in full within 30 days of its issuance and successive new bills within 30 days of issuance". The row quotes it whole, with the 30-day notice and the common-area posting. **Matches** (page 4 image).
3. **Sidewalk snow** (snow row): 090.040.080(a), Ordinance 2021-11: "...to allow any snow or ice to accumulate or remain upon the entire width of any sidewalk in the public right-of-way abutting such property longer than twenty-four (24) hours from the time of the last accretion of such snow or ice." Quoted whole; unmarked on the page 3 image. **Matches.**
4. **Leave-of-absence rent and deposits** (deed row): III.H: "The rent that may be charged shall not exceed the owner's monthly mortgage, homeowner's association dues, utilities remaining in the owner's name, taxes and insurance, and private mortgage insurance not included in the monthly mortgage amount and land lease costs, if any. An additional $20 per month may be included ... the combination of security deposit and damage deposit may not exceed 1.5 times the monthly rent." **Matches.**
5. **Room area** (property maintenance code row): §404.4.1, Ordinance 2022-06: "Every living room shall contain at least one hundred twenty (120) square feet and every bedroom occupied by one (1) person shall contain at least seventy (70) square feet, and every bedroom occupied by more than one (1) person shall contain at least fifty (50) square feet of floor area for each occupant thereof." Quoted whole. **Matches.**

## The other six: lighter pass, and what the code read (needs-taylor item 59) must confirm
No new finding. Round 2's list stands:
- **Short-term rentals:** 070.030.030(e)(7) and (e)(9) as 2024-09 and 2026-22 left them; the short-term rental definition (070.070.020); the August 1, 2019 buffer date (guide only); Resolution 2023-20's fee indexing (the page's current figures).
- **Lodging tax:** 040.010.010's definition of accommodations and any exemption for longer stays; 040.010.030(a) and 040.020.030(a) as 2024-19 and 2026-03 print them; the business license rule in Title 050; optionally the 2C ballot text.
- **ADU:** 070.030.040(d)(1) in the current code, including parking (page: one per bedroom; use table: one per unit); whether ADUs are allowed in every zone with single-family homes; 070.100.080(e)(1).
- **Trash:** 100.010.060 (a) and (f)(1), 100.010.090 and 100.010.100 as 2024-10, 2024-17, 2024-18, 2025-01, 2026-11 and 2026-15 left them; the adopting action for the spring 2027 wildlife-resistant cart rule (council action or minutes, CivicClerk); the PAYT exclusions (page only).
- **Contractor license:** Article 050.040, especially the exemptions (homeowner, owner/leaseholder ordinary maintenance, utilities, the homeowner limits) and whether the primary-residence exemption reaches a rented unit in an owner-occupied building.
- **Watering:** 080.040.060 whole, including (a) and the (d)/(e) lettering after 10A and 2026-11.
- **Every row with a penalty paragraph:** the charter's municipal court provisions (court of record) and 010.020.080 as codified.

## Rule 80: passages for Claude Code to read after applying
- **Deed-restricted row:**
  - the new leave-of-absence tenant clause, against `txt/dc-9908.txt` lines 1422-1430 (III.H, "The tenant must complete an application form ... and agree to abide by the Homeowner's Association, Covenants, Rules and Regulations for the unit");
  - the new attribution, against `txt/dc-9908.txt` lines 147-170 (Part I.C, Employment Area Exemption) and `txt/dc-10143.txt` lines 61-69;
  - the notes sentence and the 9908 citation line (III.A.1.a at lines 1165-1168 omits the principal-office case).
- **Utility row:**
  - the medical-certification sentence, against `txt/adid-3168.txt` 080.010.060(f)(3) ("such customer has established that he/she was unable to pay"; "a physician licensed by the State"; "an existing medical condition"; "prior to the expiration of the initial sixty-day nontermination");
  - the water-bill sentence, against `txt/719__Trash-Recycling-PAYT.txt` ("PAYT services are billed monthly on water bills"; "Multi-family residences of eight units or more" under "Excluded");
  - the notes (the (d) note removed; page 4 image of `raw/adid-3168.pdf`).
- **All 10 rows:** the "Check round 3" notes sentence.

## Apply script
`/tmp/claude-1000/s/073765674145/scratchpad/gs3/tools/apply-glenwood-springs-r3.py` (SHA-256 921c76c672e78aa78b2e1e2c7451a4e998aba6bf24d2bec1449a79872873fea9)

- **Usage:** `python3 -I /tmp/claude-1000/s/073765674145/scratchpad/gs3/tools/apply-glenwood-springs-r3.py [--dry-run] [--root REPO_ROOT]`. The default root is the live repo; `--root` is only for a scratch tree. Any other argument is refused.
- **Edits:** 10 rows, 15 field edits (2 bodies, 10 notes; never title, status or last_checked), 2 citation edits (both on the dc-9908 line). Rows are found by id; each field round-trips byte for byte before it is edited; each old text must occur exactly once in its field or line, or the script refuses and writes nothing. The clauses file stays LF with no CR (and ASCII); the citations file stays CRLF with the same line count.
- **Tested** on a scratch copy of the two CSVs plus places, topics, subjects and `check-local.py`:
  - dry run, then a real run: 10 rows, 15 field edits, 2 citation edits;
  - a field diff shows only `-glenwood-springs` rows changed, only bodyText and notes (deed-restricted and utility: both; the rest: notes);
  - the citations file kept 3,800 CRLF lines; one line changed, still 10 fields;
  - `check-local: OK`; quote check 65 of 65 after the fixes;
  - a second run refuses (old text found 0 times) and writes nothing; `--bogus` and a bare `--root` are refused;
  - a dry run against the live files passes (live SHA-256 prefixes: clauses f0738fba68e23f13, citations 8d9ba1cd167193f7).
  - The scratch tree and page images were deleted.
