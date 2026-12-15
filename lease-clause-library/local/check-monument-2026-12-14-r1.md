# Monument town (GEOID 0851800): independent check, round 1 (2026-12-14)

Scope: the 15 Monument rows in `local-clauses-CO.csv` (ids ending `-monument`, lines 10360 to 10521; all LANDLORD_EDUCATION, NEEDS_REVIEW, inactive, ADDS) and their 71 lines in `citations-local-CO.csv` (lines 5390 to 5460, all READ), from commits 1c822d3 (drafted from the town's pages) and f317ab4 (Municode read in Chrome; 10 rows added, 5 filled in). I read the two drafting sections of the decision log ("Monument town: drafting (2026-12-14)" and "Monument town: Municode read in Taylor's local Chrome; rows added and filled in (2026-12-14)"). I did not draft these rows. I read them against:

- the town's pages and forms (`~/local-corpus-build/CO/monument/txt/`, `raw/`);
- the 22 Chrome files (`chrome/`, with `SOURCES.txt` and `fetch-log.tsv`);
- the Department of Revenue rate workbook (sheet XML, read by me) and the DR 1003 transcript (`~/local-corpus-build/CO/county-lodging-2026-12-02/`);
- the saved 2026 C.R.S. (titles 18, 29, 30, 31, 38, 39 and 43, last match of each heading);
- the parent rows (through `library.py`), Colorado Springs' VERIFIED marijuana-grow row and El Paso County's rows, and today's VERIFIED Castle Rock rows and round reports.

I edited no row and made no web or browser request.

**Result: 2 serious and 14 minor findings.** The round isn't clean. Both serious findings are in the water row: its lease advice runs into a resale ban it doesn't mention (S1), and it drops the payment agreement's immediate shut-off on default, a no-notice case (S2). Every quote is exact (176 passages; the one miss is the workbook's "MONUMENT PIF", confirmed in the sheet). No body or title states cut-off or unread code as read. The lien conditions are kept, apart from "shall" made "may" (m3). The snow and short-term rental rows are clean. Every row can close after its fixes and a clean round 2; none needs a new Chrome read to close.

## Integrity

- **Hashes.** All 22 `chrome/` files match `SOURCES.txt` (`sha256sum -c`: 22 OK), and every `raw/` file listed matches too.
- **Cut-off reads, confirmed on the files.** Each of the seven long pages ends with the tool's "[cut off here ...]" line, where its header says:
  - Title 3: inside 3.10.030(B).
  - Title 12: at 12.36.090.
  - Title 13: inside 13.16.040(E).
  - 18.03: inside 18.03.340(D)(5)(e).
  - 18.04: inside 18.04.320.
  - 18.05: inside Article 3.
  - 18.07: at "Sign, Permanent".
  - Titles 1, 9 and 10 are excerpts with `[EXCERPT BREAK]` / `[EXCERPT END]` markers.
  - No row states anything from past a cut or outside an excerpt. The noise row's general penalty for 9.12.030 is conditional ("where no specific penalty is provided"), which is right, since 9.12.040 onward wasn't saved.
- **Fetch log.** 30 CHROME lines: 22 saved, 7 table-of-contents or home loads not saved, and 1 not-found address. This matches the record.
  - `SOURCES.txt`'s Chrome header says "read 2026-12-15 04:39Z to 04:53Z UTC". The log has 8.08 at 04:55:30Z and a Title 8 reload at 04:56:20Z. The rows' "04:39Z to 04:56Z" is right (m14).
- **Quote check (my own, `scratchpad/qc/qc.py`, `python3 -I`):**
  - **Method:** I checked every double-quoted passage in the 15 titles and bodies, paired in order, split at ellipses and normalized for quote marks, dashes, ligatures, whitespace and the C.R.S. page breaks. I searched for each against the 22 Chrome files, the 58 town text files, C.R.S. titles 18, 29, 30, 31, 39 and 43, and the DR 1003 transcript.
  - **Result:** 176 passages, 175 found. The one miss is "MONUMENT PIF", which I found in the workbook's sheet 1: `MONUMENT PIF|040100|EL PASO|Self-collected|A,B,C,K|6.63|State|2.9|0|County|1.23|0|City|2.5|0`.
  - **Near-misses:** I planted 16, kept outside the corpus. All 16 were absent:
    - "All sales of lodging provided to any person for a period of thirty (30) consecutive days or more"
    - "All accounts for water shall be kept in the name of the owner or tenant of the property"
    - "a sales tax of three and seventy-hundredths percent"
    - "within twenty-four (24) hours after receipt of the notice"
    - "shall not exceed three over the age of four months"
    - "seven hundred fifty (750) square feet, whichever is greater"
    - "Kennel means any premises, building or structure in which five or more animals"
    - "No more than six (6) marijuana plants"
    - "It is unlawful for any owner of a premises, or any part thereof, to fail to cut"
    - "No work is permitted on Saturdays and Federal and State Holidays"
    - "which shall be not less than ten days from the date of the notice"
    - "a ten (10) percent fee for inspection and other incidental costs"
    - "Notice of lien may be prepared and filed by the Town Clerk"
    - "a group of not to exceed four unrelated persons"
    - "for a period exceeding forty-eight (48) hours after receiving notice of the graffiti"
    - "Excepted automobiles, vehicles, or trucks may be stored in the front yard setback area"
  - **True control:** found ("Separate water and sewer taps shall not be permitted for ADUs").
- **`check-local.py`:** `check-local: OK`.
- **DOR and DR 1003:**
  - The workbook's three Monument lines are confirmed: 7.63 (City 3.5), 8.63 in PPRTA (RTA 1) and PIF 6.63 (City 2.5).
  - In the sales tax row's notes, the column given as "770" reads "A,B,C,K" in the sheet; 770 is the raw shared-string index (m1).
  - DR 1003's County Lodging District table is "1 - 37 / 37", with no El Paso County. Confirmed.
- **Statutes read:**
  - 18-18-406(3)(a)
  - 29-20-111 whole
  - 29-35-402 whole and 29-35-403 whole
  - 31-15-401(1)(c), (d)
  - 38-12-510(1)
  - 43-5-301
- **Parents and topics.** All 15 parent rows exist, are active and are tagged CO, and each row's topic_key matches its parent's. No row says a state row is untrue, so no flag is needed.
- **Research notes in bodyText.** I searched all 15 titles and bodies for "not read", "wasn't read", "unread", "corpus", "LEAD", "Chrome", "saved text", "result limit", "not reached", "excerpt", "table of contents", "drafting", "checker", "get_page_text" and "cut". There are 0 research-note hits. "cut" and "lead" match only ordinary words, and "Municode" appears only in the standard code sentence.

## Points the brief named

- **Taxes:**
  - **The 3.5 percent tax.** 3.09.010 imposes it, and 3.09.050(H) reaches lodging. There is no separate lodging tax: 3.08.030 defines a "Lodging tax", but Title 3's chapter list (in the file header) has no chapter imposing one. The row's "ask the town" is right.
  - **The 30-day exemption.** 3.09.060(FF) is quoted exactly with "natural person". The "Ordinary leases" sentence says "a person" (m1).
  - **County lodging tax.** El Paso County isn't on DR 1003's complete list of 37 county lodging districts, and no El Paso County row names a county lodging tax. Giving no collect course is right. The DR 1003 city list for Monument is unread, and the row's "ask the town" covers it.
  - **Business license.** The row gives a cautious course, not a reading, which is fair. Its 3.08.060(A) sentence, though, implies a link the code doesn't make (m2).
- **Water:**
  - **13.04.060.** Quoted exactly, with 13.04.010's "Owner".
  - **13.08.080's lien and certification.** In the code's words, except "may file" for "shall be prepared and filed" (m3).
  - **The dropped statute sentence.** Dropping it loses nothing: 31-35-402(1)(f) created no lien, and 13.08.080 itself makes the charges a lien and provides for certification. The code's added sentence applying "All State laws for assessing and collecting general taxes", including tax sales, should be carried (m3).
  - **Two code rules the row misses:** the resale ban in 13.04.170(G) (S1) and the default shut-off in 13.08.080 (S2).
  - **Drafting call (5).** Leaving out the 38-12-103 deposit sentence is right.
- **ADU:**
  - **State law.** Stated conditionally, on the subject-jurisdiction test, rightly.
  - **402(9) and (18)(a), (b).** As the statute words them.
  - **402(5).** Not stated. Together with 402(17) it is the stronger reason the compatibility rule may not hold (m7).
  - **The 650/750 figure.** Quoted as printed. The example is right and can be made exact (m7).
  - **The owner rule.** (4)(h) mirrors 403(2)(b)(I) word for word. The brief's "403(2)(a)" is the parking rule.
  - **Parking.** (4)(g)(i) tracks 403(2)(a) and (3)(b). The only difference is that the town uses the district's current parking requirement where the statute fixes it "as of January 1, 2024". That can only matter if a district's rule changes, so "fit these limits" stands.
- **Household:**
  - 29-20-111(3), (4) is stated exactly.
  - "For the courts" is used only for whether the cap can still be applied.
  - The definition isn't called a lease limit.
  - The group home sentence drops "state-licensed" (m6).
- **Snow.** 1.04.020 is quoted whole, with its "unless ... expressly provided ... or ... inconsistent with the manifest intent" lead-in, and "can reach" is hedged. Clean.
- **Animals:**
  - **Four dogs against the kennel definition.** 6.08.040 allows four dogs over four months. 18.07.110 makes any premises with "four or more animals of more than four months of age" (cats count too) a kennel. "No more than three animals over four months unless the Planning Department confirms more" is the fair cautious course.
  - **6.08.010(B).** Quoted whole as printed, and only "don't allow a declared dangerous dog" is drawn from it. Right.
- **Marijuana grow:**
  - **Against the statute.** 18.04.230(F) (12 per residence, half or fewer mature) fits 18-18-406(3)(a)(II).
  - **"Attached homes can't grow."** Exact: (A)(1) alone allows growing only as an accessory use to a single-family detached dwelling unit, and (C)(2)(a) adds "any multi-family or attached residential development".
  - **Owner consent.** (E) is quoted exactly, and the alteration consent is kept.
  - **Missing:** (J)(1)'s no-written-order rule, the state's "knowingly allow" sentence that Colorado Springs' VERIFIED row carries, and the 31-15-401(1)(c) paragraph (m13).
- **Nuisance:**
  - **Where the 31-15-401(1)(c) paragraph appears.** Only where the code calls the matter a nuisance: nuisance (8.04, 8.08, 8.24), weeds (8.28.045(A)), trash (8.24.020, 8.24.060), noise (8.20.010, 8.20.040) and parking (8.12.020, "public nuisance"). It rightly doesn't appear in snow (12.04 uses no nuisance words), water, watering, ADU, household or short-term rentals. The marijuana row should carry it (m13).
  - **Penalties.** Each matches its section: 1.20.010 ($2,650, adjusted yearly, a year, or both, "where no specific penalty is provided"), 2.36.550 and 2.36.555, 15.04.060, 10.08.030 ($999) and 10.08.020(D).
- **bodyText.** Clean (see Integrity).
- **Citations.** Every line is READ, and READ is right for each. Gaps: no Chapter 2.36 line for the trash row's fines (m10); no LEAD line for the El Paso County animal rules the town adopts (m12); and the building row's 8.20.040(D) is cited but not stated (m5).

## Answers to the drafting record's 8 questions

1. **ADU, 650/750 and the compatibility rule.** The example is right. With 650, the cap is the greater of half the main home or 650, so a 650 to 750 square foot unit is refused next to any main home under 1,500 square feet. Saying "under 1,500 square feet" makes the example exact (m7).
   - The compatibility rule is fairly named against 402(18)(a) "if it is applied more strictly". But the stronger point is missing. 403(1) requires an administrative approval process, which decides "based solely on its compliance with objective standards" (402(5)(a)). 402(17)(b)(II) and (III) say a standard needing a judgment of compatibility with the surrounding area or neighborhood character isn't objective. (4)(b)'s "compatible with ... the surrounding neighborhood" is that kind of standard (m7).
2. **Pets.** Yes, the cautious course is right. The kennel count is "animals", not dogs, and the row says "animals".
3. **Snow and weeds.** Yes for snow, as worded with the definitions' own condition. In weeds the paraphrase drops "or any part" and the "unless ... inconsistent with the manifest intent" condition. That condition matters there, because 8.28.045(B) itself says "owner or tenant", so in that chapter "owner" may not include a tenant. Say "may reach" and keep the duty on the landlord (m9).
4. **Sales tax.**
   - **The business license reading.** It is fair as a cautious course, but the sentence chain isn't. 3.08.060(A) ties the license to a "Town engaged business, as defined in Section 5.12.000", and that list has no real property item; 3.08.030's item (4) belongs to the tax chapter's own definition.
   - **Better support for the course.** 5.12.010(A) ("engage in business"), with 5.12.000's broad "Business", is the textual hook. 5.12.040 has the Town Clerk decide exemptions in writing, with the burden on the claimant (m2).
   - **The ordinary-lease sentence.** Safe for a lease to an individual. It should say "natural person" (m1).
5. **Noise, parking and marijuana.** Yes in noise and parking: both chapters call the matter a nuisance. The marijuana row should have the paragraph too: (J)(2) makes any violation "a public nuisance, which may be abated pursuant to the provisions of Title 8" (m13).
6. **Nuisance.** Yes, the summons sentence is right. 2.36.515(C)'s notice-first rule is in Article 5 and governs its citations only, and 2.36.130 and 2.36.140 (commencement of a Municipal Court action) require no notice and demand. Relying on 8.04.030(B), which names Articles 5, 6 and 7 itself, is right, since 2.36.500(A) prints "Title 8, Chapter 8." No change.
7. **Household.** Mostly fair. The definition covers people "related by blood or marriage" and doesn't mention adoption (which 18.04.130(A) names separately) or foster care, so "a household of relatives" is slightly wider than the words (m6). The mixed-household sentence is right.
8. **Marijuana.** Yes, a fair reading of (A)(1) and (C)(2)(a). One gap: whether a tenant in an accessory dwelling unit may grow isn't settled, since (C)(1) excludes accessory buildings from a "primary residence" (m13).

## Findings

### Serious

**S1. Water: the lease advice runs into the code's resale ban** (`edu-town-water-monument`, line 10371).

- **The rule.** 13.04.170(G) (`chrome/mmc-title13-2026-12-14.txt` line 412): "No person shall resell water received from the water system." The row doesn't mention it.
- **The conflict.** The row advises "Say in the lease whether the rent includes water or the tenant repays you for it, how the amount is figured". With the account required in the owner's name (13.04.060), any tenant charge for water is the landlord passing on town water. Whether that is reselling isn't settled by the code.
- **The pointer.** The same sentence carries the utility-transfers pointer that Castle Rock's round 1 (m5) found misnamed and wider than 38-12-510(1) ("willful termination of utilities").
- **Fix:**
  1. Replace "Say in the lease whether the rent includes water or the tenant repays you for it, how the amount is figured and when it is due, and pay the town on time, since Colorado's entry on utility transfers explains why letting service be cut off while a tenant lives there is treated as removing the tenant." with "The water code also says "No person shall resell water received from the water system." (section 13.04.170(G)). Whether billing a tenant for the town's water charges is reselling water isn't settled by the code, so the cautious course is to include water in the rent; if you want the tenant to repay you instead, pass on only the town's actual charges for the home, with no markup, and get the town's answer in writing first. Say in the lease which way you've chosen and, if the tenant repays you, how the amount is figured and when it is due. Pay the town on time: the unpaid charges become a lien on your property either way, and willfully causing a tenant's water to be cut off counts as removing the tenant without court process (see Colorado's entry on utility shutoffs)."
  2. Citation line 5408: in the citation, "sections 13.04.010, 13.04.060, 13.08.080, 13.08.100, 13.08.101," → "sections 13.04.010, 13.04.060, 13.04.170(G), 13.08.080, 13.08.100, 13.08.101,"; in the notes, after the 13.04.060 quote add "; 13.04.170(G) 'No person shall resell water received from the water system.' (check round 1, S1)".
- **Aside, outside this round.** The old sentence ("Colorado's entry on utility transfers explains why letting service be cut off is treated as removing the tenant") is still in about 20 VERIFIED local rows. Castle Rock's m5 wording is the targeted fix for them, if Claude Code wants to propose it.

**S2. Water: the payment agreement's default shut-off, a no-notice case, dropped** (`edu-town-water-monument`).

- **The rule.** 13.08.080, last paragraph (line 580): "If payment is not received in accordance with the agreement by the twenty-first of the third month, the agreement will be in default, the Town shall assess the prospectively waived late fees, a shut off fee will be added to the account, and the water services to the property will be shut off immediately."
- **What the row says.** Only "with late fees waived going forward unless the agreement is defaulted". It omits the immediate shut-off, which comes without the notice of intent that 13.08.100(B) otherwise describes. That is exactly what leaves a tenant without water.
- **Fix:** replace "An owner with a delinquent account may enter into a three-month payment agreement, interest free, with late fees waived going forward unless the agreement is defaulted (section 13.08.080)." with "An owner with a delinquent account may enter into a three-month payment agreement, interest free, with late fees waived going forward; but if a payment under it isn't received by the twenty-first of the third month, the agreement is in default, the waived late fees are assessed, a shut-off fee is added and "the water services to the property will be shut off immediately" (section 13.08.080). A missed payment under an agreement can leave your tenant without water at once, so make every payment on time."

### Minor

**m1. Taxes: "a person", the penalty's source, and a notes transcription** (`edu-sales-tax-monument`, line 10360; question 4).

- **Fix:**
  1. Replace "Rent for a home leased to a person for thirty consecutive days or more falls within that exemption" with "Rent for a home leased to a natural person (an individual) for thirty consecutive days or more falls within that exemption".
  2. Replace "A late return carries a "Penalty of $15 or 10% of the tax due, whichever is greater", and interest of 1 percent a month;" with "The Taxation page says a late return carries a "Penalty of $15 or 10% of the tax due, whichever is greater" (the Taxation FAQ page words the penalty differently), and interest of 1 percent a month;". The code's penalty sections, in Chapters 3.11 to 3.13, are past the cut. The two pages differ, and the row's closing "(Taxation page; Taxation FAQ page)" makes both seem to support the figure.
  3. Notes: in the three DOR strings, replace "|Self-collected|770|" with "|Self-collected|A,B,C,K|". In the sheet, 770 is the shared-string index, not the value. The drafting log's Tax collection line has the same slip; that file isn't this round's to edit.

**m2. Business license: 3.08.060(A) points to Chapter 5.12's definition, not the tax chapter's** (`edu-sales-tax-monument`; question 4).

- 3.08.060(A) (Title 3 file, line 645): "Any person or entity that is a Town engaged business, as defined in Section 5.12.000 is subject to tax ...". 5.12.000's "Town engaged business" list has no real property item. Read in sequence, the row's sentence chain makes 3.08.030's item (4) the trigger for 3.08.060(A).
- 5.12.040's last paragraph (line 164 of the 5.12 file) supports the cautious course.
- **Fix:**
  1. Replace "and a Town engaged business subject to the tax "shall obtain and maintain a current business license" (section 3.08.060(A))." with "and the tax chapter requires a "Town engaged business, as defined in Section 5.12.000" that is subject to the tax to "obtain and maintain a current business license" (section 3.08.060(A)); that definition's list doesn't include the real property item."
  2. After "so the cautious course is to get a license, or to get the Town Clerk's answer in writing before relying on not having one." insert " The licensing chapter puts the burden of proving an exemption on the person claiming it, and the Town Clerk decides it in writing (section 5.12.040)."
  3. Citation line 5397: "sections 5.12.000, 5.12.010(A)," → "sections 5.12.000, 5.12.010(A), 5.12.040,".
  4. Citation line 5396: add to the notes "3.08.060(A) 'Town engaged business, as defined in Section 5.12.000' (check round 1, m2)".

**m3. Water: "shall" made "may", the tax-sale laws, the reconnect alternative, and a dispute condition** (`edu-town-water-monument`).

- **Fix:**
  1. Replace "The Town Clerk may file a notice of lien with the county Clerk and Recorder at any time after the charges are delinquent," with "The Town Clerk prepares and files a notice of lien with the county Clerk and Recorder at any time after the charges are delinquent,". The code says "shall be prepared and filed" (line 558).
  2. Replace "to be collected like taxes with an administrative lien fee added; the town records a release once the account is paid (section 13.08.080)." with "to be collected like taxes with an administrative lien fee added, under the state laws for collecting general taxes, including the sale of property for taxes; the town records a release once the account is paid (section 13.08.080)." The source is line 578: "All State laws for assessing and collecting general taxes shall apply, including the laws for the sale of property for taxes and redemption of the same."
  3. Replace "the property isn't reconnected until everything owed is paid, and" with "the property isn't reconnected until everything owed is paid (section 13.08.080 also lets the water be turned back on once the Finance Director approves payment arrangements), and".
  4. Replace "An owner may dispute the bill in writing to the Finance Director within ten (10) days of the notice to disconnect;" with "An owner may dispute the bill in writing to the Finance Director within ten (10) days of the notice to disconnect, unless the same dispute was raised and resolved before;". This is 13.08.101(B)'s "provided that the dispute was not the subject of a prior dispute or resolution" (line 624).

**m4. Watering: the reach sentence can rest on the code, and the emergency restrictions are missing** (`edu-watering-schedule-monument`, line 10382; the record's checker question).

- "The water system" is defined: 13.04.010 (line 62), "'Water system' means the Town water supply system."; 13.04.170(A) (line 388) applies Title 13 to "all water system customers".
- 13.04.120 bans lawn watering during declared emergencies.
- **Fix:**
  1. Replace "The section is part of the town's water code and speaks of the town's water system;" with "The water code defines the water system as "the Town water supply system" (section 13.04.010) and applies to the town's water system customers (section 13.04.170(A));".
  2. After the "New sod" bullet insert the bullet "- **Emergencies.** While emergency water restrictions are declared, lawn watering, watering trees, shrubs and gardens, washing vehicles (other than at commercial car washes) and other outdoor uses are prohibited without a special exception from the Town Manager or Public Works Director; the town posts notice of the restrictions on its website (section 13.04.120)."
  3. Citation line 5412: "section 13.04.110," → "sections 13.04.010, 13.04.110, 13.04.120, 13.04.170(A),".

**m5. Building and noise: "adopts no separate property maintenance code" says more than was read, and 8.20.040(D) is cited but not stated** (`edu-building-permits-monument` line 10401, `edu-noise-monument` line 10489; the record's checker question).

- 15.04.010 adopts the regional building code "and all secondary codes duly described or referenced therein". Those secondary codes weren't read.
- Citation line 5429 cites 8.20.040(D) (construction held to the Light Industrial limits, 70 / 65 db(A)), but neither row states it.
- **Fix:**
  1. Building: replace "The code's buildings title adopts no separate property maintenance code; the nuisance chapters reach a building's condition instead:" with "The code's buildings title names no property maintenance code of its own (whether the regional building code's secondary codes include one isn't settled here); the nuisance chapters reach a building's condition:".
  2. Building: after "The town may require work to stop during the Saturday hours if it is too loud or draws too many complaints (section 8.20.050)." insert " During construction, a project is held to the noise limits for Light Industrial zones, 70 db(A) by day and 65 at night, for the construction period in its permit or, if the permit sets none, a reasonable time to finish (section 8.20.040(D))."
  3. Noise: replace "- **Construction.** Construction work near homes keeps to set hours (section 8.20.050; see the town's entry on repairs and building codes)." with "- **Construction.** Construction projects are held to the Light Industrial limits, 70 db(A) by day and 65 at night, during the construction period (section 8.20.040(D)), and construction work near homes keeps to set hours (section 8.20.050; see the town's entry on repairs and building codes)."

**m6. Household: "relatives", and the group home conditions** (`edu-household-definition-monument`, line 10412; question 7).

- **What the code says:**
  - 18.07.110 (line 305): "related by blood or marriage".
  - The group home definition (line 379) is "a state-licensed home".
  - 18.04.130(A) (line 113) also bars a person required to register as a sex offender unless related to others there "by blood, marriage or adoption or in foster care".
- **Fix:**
  1. Replace "a household of relatives has no limit in the definition" with "a household of people related by blood or marriage has no limit in the definition (it doesn't mention adoption or foster care)".
  2. Replace "A group home with no more than eight residents with disabilities, as the zoning code defines them, plus the people needed to care for them, is a permitted use in the zone districts the code lists; one with more than eight is reviewed as a conditional use and a request for reasonable accommodation under the federal Fair Housing Amendments Act (section 18.04.130(A))." with "A state-licensed group home with no more than eight residents with disabilities, as the zoning code defines them, plus the people needed to care for them, is a permitted use in the zone districts the code lists; one with more than eight is reviewed as a conditional use and a request for reasonable accommodation under the federal Fair Housing Amendments Act. A group home may not include a person required to register as a sex offender unless related to others in the home by blood, marriage or adoption or in foster care (sections 18.04.130(A), 18.07.110)."
  3. Citation line 5432: add "Group Home for the Handicapped or Disabled" to the definitions named.

**m7. ADU: the administrative approval process and objective standards, the example, and an inference about water accounts** (`edu-accessory-dwelling-monument`, line 10419; question 1).

- **Fix:**
  1. After "subject to an administrative approval process (403(1))." insert " That is a process in which staff approve, approve with conditions or deny a proposal "based solely on its compliance with objective standards set forth in local laws", with no public hearing and no decision by an elected or appointed body or a hearing officer (402(5)(a)); a standard that requires a subjective judgment, such as whether a proposal is compatible with the surrounding area or consistent with neighborhood character, isn't an objective standard (402(17))."
  2. Replace "a unit between 650 and 750 square feet next to a smaller main home could be refused" with "a unit between 650 and 750 square feet next to a main home under 1,500 square feet could be refused".
  3. Replace "and its rule that an ADU be architecturally consistent with the main home and the neighborhood may not hold if it is applied more strictly than the zone's rules for a single-unit home (402(18)(a))." with "and its rule that an ADU be compatible and architecturally consistent with the main home and the surrounding neighborhood may not hold, both as a judgment that isn't an objective standard (402(5)(a), (17)) and if it is applied more strictly than the zone's rules for a single-unit home (402(18)(a))."
  4. Replace "So town water for the unit runs through the main home's account, which the town keeps in the owner's name (see the town's entry on town water)." with "Ask the Water Department how the unit's water is metered and billed; the town keeps every water account in the owner's name (see the town's entry on town water)." The code bars separate taps; it doesn't say how the unit is billed.
  5. Citation line 5437: "C.R.S. 29-35-402(9), (18)(a), (b), (21)(a)," → "C.R.S. 29-35-402(5)(a), (9), (17), (18)(a), (b), (21)(a),".
  6. Notes, drafting call (1): "402(5)'s definition of an administrative approval process isn't quoted:" → "402(5)(a) and (17) are stated (check round 1, m7);".

**m8. Nuisance: the cover standard, forced entry, the five-day appeal and the owner's copy** (`edu-nuisance-monument`, line 10446; the record's checker question).

- **What the code adds:**
  - 8.08.030(B) (line 57) excuses an excavation, cistern or well that is "adequately covered with a locked lid, other covering weighing at least sixty (60) pounds, or securely fenced with a solid fence at least five feet high", and makes it unlawful to let one remain on premises a person owns or occupies. "Uncovered or unfenced" drops the standard.
  - 8.04.080(E), (G) allow reasonable force with a warrant or in an emergency, and the town doesn't compensate the owner for damage from force used with a warrant.
  - 2.36.535(A) (line 740): a citation appeal must be filed within five days, and the limit is jurisdictional.
  - 2.36.730(D) (line 1194): the Code Officer also mails the abatement application to the owner's Assessor address.
- **Fix:**
  1. Replace "an uncovered or unfenced excavation deeper than five feet, cistern or well (section 8.08.030(B))" with "an excavation deeper than five feet, a cistern, a well or an excavation used to store water, unless it has a locked lid or a cover weighing at least 60 pounds or a solid fence at least five feet high around it; letting one remain on premises you own or occupy is unlawful (section 8.08.030(B))".
  2. Replace "an inspector may enter after presenting credentials (section 8.04.080)." with "an inspector may enter after presenting credentials. With a warrant, or in an emergency, an inspector may use reasonable force to enter, and the town doesn't compensate the owner for damage from reasonable force used with a warrant (section 8.04.080)."
  3. After "an unpaid fine may bring a $50 late fee (sections 2.36.550, 2.36.555)." insert " A citation can be appealed only by a written notice of appeal filed with the Municipal Court within five days of service (section 2.36.535(A))."
  4. After "the town may file a notice of lis pendens against the property when it applies (sections 2.36.710(F), 2.36.740(C)(6), (E))." insert " A copy of the application is also mailed to the property owner at the address in the County Assessor's records (section 2.36.730(D))."

**m9. Weeds and trash: the owner definition's conditions, the right-of-way proviso, and the lien worded as automatic** (`edu-weeds-monument` line 10466, `edu-trash-junk-monument` line 10477; question 3).

- **What the code says:**
  - 1.04.020 says "tenant of the whole or any part", "unless ... expressly provided" or "inconsistent with the manifest intent". 8.28.045(B) itself says "owner or tenant".
  - 8.28.040(B) (line 93) adds "unless the right-of-way has been otherwise established".
  - 2.36.755(D) "authorized" the town to assess unpaid costs as a lien. It isn't automatic.
- **Fix:**
  1. Weeds: replace "the hazard sections speak of owners, which the code's general definitions extend to a tenant of the whole property (section 1.04.020)." with "the hazard sections speak of owners, and the code's general definitions count a tenant of the whole or any part of a property as an owner unless a section provides otherwise or that would be inconsistent with the ordinance's manifest intent (section 1.04.020), so those duties may reach your tenant too, but they stay yours."
  2. Weeds: replace "must be cut back at least 12 feet from the edge of the street or base of the curb" with "must be cut and removed to at least 12 feet from the edge of the street or base of the curb, unless the right-of-way has been otherwise established".
  3. Weeds and trash: replace "with unpaid costs a lien on the property" with "and unpaid costs can be made a lien on the property".

**m10. Trash: no Chapter 2.36 citation for the fines it states** (`edu-trash-junk-monument`).

- The body states the notice and demand, the $250 / $500 / $1,000 fines, abatement and the lien. Its citation lines (5447 to 5449) cite only 8.24, 9.08.040 and 31-15-401.
- **Fix:** after line 5448 add a line, mirroring line 5445: `edu-trash-junk-monument,LANDLORD_EDUCATION,0851800,"Monument Municipal Code, Chapter 2.36, sections 2.36.515(C), 2.36.520, 2.36.550, 2.36.740, 2.36.755, https://library.municode.com/co/monument/codes/code_of_ordinances, read 2026-12-14 in Taylor's local Chrome (Windows) through Claude in Chrome",READ,NEEDS_REVIEW,,2026-12-14,,Saved as chrome/mmc-ch2.36-2026-12-14.txt (whole). Added at check round 1 (m10).`

**m11. Parking: a contorted quote, and the printed cross-reference** (`edu-parking-vehicles-monument`, line 10500; drafting calls (1) and (3)).

- 18.05.220(C)(3) (line 927) reads "No parked recreational vehicle may be used for ...". The row's ""may be used ..." by no one" keeps the words but changes the subject.
- 8.12.050's "Section 18.12.030" is printed. The exceptions are in 8.12.030, and no Chapter 18.12 exists in Title 18's list.
- **Fix:**
  1. Replace "\"may be used for the conduct of business or for living or housekeeping purposes\" by no one," with "may not be used for business or for living or housekeeping purposes,".
  2. Replace "may be maintained upon any property within the Town." (section 8.12.050)." with "may be maintained upon any property within the Town." (section 8.12.050; its reference to Section 18.12.030 appears to mean the exceptions in section 8.12.030)."

**m12. Pets: the grandfather conditions, "retail", and the county rules' citation** (`edu-pets-monument`, line 10512; question 2).

- **What the code says:**
  - 6.08.040 (line 137): the grandfathered dogs stay "provided they continue to comply with all other applicable animal codes, statutes, and regulations", and "If an animal is declared a dangerous dog, it no longer qualifies".
  - 6.08.060(I) (line 239): "Retail sale of eggs or chickens".
- **Fix:**
  1. Replace "A resident who had six registered dogs as of July 1, 2025 may keep those dogs, but the exemption" with "A resident who had six registered dogs as of July 1, 2025 may keep those dogs while they keep complying with all other animal codes, statutes and regulations, and a dog declared dangerous loses the exemption; the exemption".
  2. Replace "with no sale of eggs or chickens, breeding or slaughtering" with "with no retail sale of eggs or chickens, breeding or slaughtering".
  3. Citations: add a LEAD line, `edu-pets-monument,LANDLORD_EDUCATION,0851800,"El Paso County Pet Animal Control/Dog Licensing Rules and Regulation, adopted by reference by Monument Municipal Code section 6.08.010",LEAD,NEEDS_REVIEW,,2026-12-14,,A county document; not read. The row states only that the town adopted it and quotes 6.08.010(B). Added at check round 1 (m12).`

**m13. Marijuana: the no-written-order rule, the state's "knowingly allow" rule, the nuisance paragraph, and ADUs** (`edu-home-marijuana-grow-monument`, line 10521; questions 5 and 8).

- **What the code and statute say:**
  - 18.04.230(J)(1) (18.04 file line 1140): "The requirements of issuing a written order in person or by registered mail to the violator or property owner shall not apply to the enforcement of standards related to personal cultivation of marijuana". This is a no-notice case.
  - 18-18-406(3)(a)(II)(A) makes it unlawful "to knowingly allow more than twelve marijuana plants to be cultivated" on residential property. Colorado Springs' VERIFIED row states this.
  - (J)(2) (line 1144) makes any violation "a public nuisance".
  - (C)(1): "A primary residence shall not include accessory buildings."
- **Fix:**
  1. At the end of the "Inspections and enforcement" bullet, after "(section 18.04.230(J)(2), (3), (K), (L)(5))." add " The written order the town otherwise serves in person or by registered mail on the violator or property owner isn't required before it enforces these standards (section 18.04.230(J)(1))."
  2. After "In an apartment, a duplex or any other attached home, the town bars growing whatever the lease says." insert " The section allows growing only as an accessory use to a single-family detached dwelling unit and doesn't count accessory buildings as a primary residence, so ask the town before allowing a tenant in an accessory dwelling unit to grow (section 18.04.230(A)(1), (C)(1))."
  3. Before "State law lets you ban growing," insert "State law also makes it unlawful to knowingly grow, or knowingly allow to be grown, more than 12 marijuana plants on or in a residential property, with exceptions for some medical marijuana patients and primary caregivers and where a local law expressly allows more plants in an enclosed and locked space, which Monument's code doesn't (C.R.S. 18-18-406(3)(a)(II)). "
  4. Before the "Not every "Monument, CO 80132" address" paragraph insert the standard paragraph, as in the nuisance row: "Colorado law says a municipal ordinance may impose liability on the owner of real property for a nuisance committed on the property by a tenant in lawful possession "only if the municipality notifies the property owner and tenant of the nuisance before a fine or other liability is imposed" (C.R.S. 31-15-401(1)(c)). Monument is a home rule town, and whether that state rule limits its own code is for the courts, so the cautious course is to act on any notice at once and to ask your tenant to tell you at once about any notice or summons left at the property."
  5. Citations: add two READ lines for C.R.S. 18-18-406(3)(a)(II) and 31-15-401(1)(c), mirroring lines 5443 and 5446.
  6. Notes: drafting calls (3) and (5) → "superseded at check round 1 (m13)".

**m14. Corpus header** (`~/local-corpus-build/CO/monument/SOURCES.txt`; not a row).

- **Fix:** in the Municode header line, "read 2026-12-15 04:39Z to 04:53Z UTC" → "read 2026-12-15 04:39Z to 04:56Z UTC". The 8.08 read is logged at 04:55:30Z.

## Per-row outlook

| Row | Findings | After fixes and a clean round 2 |
|---|---|---|
| `edu-sales-tax-monument` | m1, m2 | VERIFIED. The penalty stays named as the Taxation page's (3.11 to 3.13 are past the cut). |
| `edu-town-water-monument` | S1, S2, m3 | VERIFIED, once round 2 confirms S1's course and S2's wording. |
| `edu-watering-schedule-monument` | m4 | VERIFIED |
| `edu-snow-monument` | none | VERIFIED as it stands |
| `edu-building-permits-monument` | m5 | VERIFIED |
| `edu-household-definition-monument` | m6 | VERIFIED |
| `edu-accessory-dwelling-monument` | m7 | VERIFIED. Nothing past (D)(5)(e) is stated. |
| `edu-short-term-rental-monument` | none | VERIFIED as it stands |
| `edu-nuisance-monument` | m8 | VERIFIED |
| `edu-weeds-monument` | m9 | VERIFIED |
| `edu-trash-junk-monument` | m9, m10 | VERIFIED |
| `edu-noise-monument` | m5 | VERIFIED. 9.12's own enforcement section is past the excerpt, and the general penalty is stated conditionally. |
| `edu-parking-vehicles-monument` | m11 | VERIFIED |
| `edu-pets-monument` | m12 | VERIFIED |
| `edu-home-marijuana-grow-monument` | m13 | VERIFIED |

No row needs to stay NEEDS_REVIEW on an unread source.

## Municode sections still wanted

None is needed to close a row. Each would confirm or extend a row, and Claude Code can read them on the Monument Municode pages already used.

1. **Title 3, Chapters 3.11 to 3.13** (tax procedures, administration, enforcement): the late-filing penalty and interest the sales tax row takes from the Taxation page. Also Ordinance No. 27-2026's text if posted.
2. **18.03.150** (site plan approval): whether the ADU's site plan approval is an administrative approval process under 402(5).
3. **The rest of 18.03.340 after (D)(5)(e), and 18.03.380 to 18.03.460** (the use schedule, which `get_page_text` doesn't expose): where kennels, group homes, boarding houses and bed and breakfast inns are allowed.
4. **18.07.110 after "Sign, Permanent"**: any "Short-term rental" definition, and the "Visibility triangle" the parking row cites.
5. **18.01.180** (zoning enforcement), which 18.04.230(J)(1) names.
6. **Title 9, 9.12.040 onward** (any penalty or enforcement section for 9.12), and **9.08.050** (fireworks, left out of the saved excerpt).
7. **Title 5's chapter list** (read, not saved): any short-term rental or lodging license chapter. Also **5.36** (refuse haulers), for any container or set-out rule.
8. **10.16.030 to 10.16.070** (fire lane enforcement and towing), for the parking row.
