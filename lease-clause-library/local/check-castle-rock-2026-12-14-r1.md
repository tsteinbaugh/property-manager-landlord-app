# Castle Rock town (GEOID 0812415): independent check, round 1 (2026-12-14)

Scope: the 13 Castle Rock rows in `local-clauses-CO.csv` (ids ending `-castle-rock`; all LANDLORD_EDUCATION, NEEDS_REVIEW, inactive, ADDS) and their 31 lines in `citations-local-CO.csv` (22 READ, 9 LEAD), as drafted in commit ef9186d, with the drafting record "Castle Rock town: Municode read in Taylor's local Chrome; drafting (2026-12-14)" (the 2026-12-09 section read as background). I did not draft them. I read them against the 14 saved Chrome files (`~/local-corpus-build/CO/castle-rock/chrome/`, with `SOURCES.txt` and `fetch-log.tsv`), the Department of Revenue's July-December 2026 rate workbook and the DR 1003 transcript (`~/local-corpus-build/CO/county-lodging-2026-12-02/`), the saved 2026 C.R.S. (titles 29, 31, 38 and 39, last table-of-contents match), the parent rows (through `library.py`), Douglas County's and Parker's rows, and today's VERIFIED Fruita, Rifle, Fort Lupton and La Junta rows. I edited no row, left status and last_checked alone, and made no web or browser request.

**Result: 0 serious and 14 minor findings.** The round isn't clean. Twelve rows can close after their fixes and a clean round 2. The noise row should stay NEEDS_REVIEW until the reenacted Title 9 (Ordinance No. 2026-031) is read (question g). Every quote is exact. The lien conditions, the no-notice cases and the evicted-property rule are kept. No body or title states that unread code says anything, apart from three small slips (m3, m12, m13).

## Integrity

- **Hashes.** All 14 `chrome/` files match `SOURCES.txt` (`sha256sum -c` from the folder: 14 OK).
- **Cut-off reads, confirmed on the files.** Each of the five long pages ends with the tool's "[cut off here ...]" line:
  - Chapter 3.04: about 65,600 characters after the page title, ending at 3.04.090(VV).
  - Title 6: ends inside 6.02.240. The title's footnote says the chapter runs to 6.02.350, so its penalty section is past the cut.
  - Title 8: ends at 8.24.100. The Title 9 page's navigation shows that Title 8 runs to 8.28.070.
  - Title 9: ends inside 9.16.030(B)(8)(a).
  - Title 10: ends inside 10.12.020.
  - The Title 15 Article II file and the Title 5 file are excerpts, from the first 30,000 characters of each page.
  - No row states anything from past a cut.
- **Header and note errors** (m14):
  - The Title 8 file's header says "Whole title returned (77,332 characters)". The file itself is cut at 8.24.100, as the nuisance citation note says correctly (65,412 characters).
  - The record's Limits line, the tax row's notes and citation line 5268 say Chapter 3.04 is saved "to 72,000 of 88,636 characters". About 65,600 are saved.
  - The business license row's drafting call (3) says 5.05.010(I) was cut before its table. The saved (I) is whole.
- **Node ids: what the record can support** (m14):
  - **What the record claims:** "Node ids taken from links (clicked from `find` results), except Title 1's title page (`TIT1GEPR`) and the title pages of Titles 6, 9 and 10, opened by their title node from the code's own table of contents."
  - **What `fetch-log.tsv` records:** for each of the 15 Chrome reads, only the address and the saved file. Five lines add that the title's table of contents ("mini table of contents") was read first: Titles 5, 3, 17, 13 and 15. The Title 8 line adds the two failed tries at the 8.26 node. Every time is the placeholder `2026-12-14T00:00:00Z`.
  - **What the log doesn't record:** whether any id came from a link, a `find` result or a typed address. It also doesn't record the pauses or the "about 24 page loads".
  - **Internal inconsistency:** `TIT8HESA` and `TIT12STSIPUPL` are title nodes too, yet the record's list of title-node openings names only Titles 1, 6, 9 and 10. The record doesn't say where the 8.26 node id `TIT8HESA_CH8.26OPFIOPBURE` came from.
  - **What the files support:** the five verbatim files (3.04, Titles 6, 8, 9, 10) carry Municode's own "URL:" line, and each matches its log line. The nine excerpt files carry only the drafter's header.
  - **What the record can support:** each address that was read, and, for five titles, that the title's table of contents was read first. It can't support how any id was obtained.
- **Quote check (my own, `scratchpad/qc/qc.py`, `python3 -I`):**
  - **Method:** I checked every double-quoted passage in the 13 titles and bodies, split at ellipses and normalized for quote marks, dashes, whitespace and the C.R.S. page breaks. I searched for each against the 14 Chrome files, C.R.S. titles 29, 31, 38 and 39, and the DR 1003 transcript.
  - **Result:** 81 passages, 80 found. The one miss is the 3.04.040 exclusion sentence, where the row prints the code's inner "Lodging" in single quotes. Read by hand, it is exact.
  - **Near-misses:** I planted 16, kept outside the corpus. All 16 were absent:
    - "within twenty-four (24) hours following the termination of any weather condition"
    - "more than four (4) dogs that are six (6) months of age"
    - "an administrative fee equaling twenty percent (20%) of the abatement cost"
    - "prior to 6:00 p.m. on the calendar day before the scheduled collection"
    - "more than 24 hours after collection"
    - "a group of not more than four unrelated persons"
    - "the tenant is primarily responsible for the timely and complete payment"
    - "a tax of 6.5% of the sale price of such lodging"
    - "for a period of at least twenty-eight (28) consecutive days"
    - "for a consecutive period in excess of fifteen (15) minutes"
    - "within sixty (60) days after having moved into the Town"
    - "to a height greater than ten (10) inches"
    - "shall not exceed sixty percent (60%) of the Primary Dwelling Unit"
    - "It shall be unlawful for all persons to engage in business in the Town"
    - "Any noise level measuring in excess of fifty-five (55) decibels"
    - "only if the municipality notifies the property owner or tenant"
  - **True control:** found ("It is unlawful to keep a dog which, individually or in combination with another dog").
- **`check-local.py`:** `check-local: OK`.
- **DOR and DR 1003:**
  - Workbook sheet 1 row 55 and sheet 2 row 350: "CASTLE ROCK | 470002 | DOUGLAS | Self-collected | 969 | 8.1 | State 2.9 | County 1 | City 4.2", with no special district. Confirmed.
  - DR 1003 County Lodging District table: "1 - 37 / 37", with no Douglas County. Confirmed. Douglas County's VERIFIED rows are for unincorporated land only and don't overlap the town.
- **Statutes read:**
  - 39-26-704(3)(a), (b)
  - 29-35-402 whole and 29-35-403 whole
  - 29-20-111 whole
  - 31-15-401(1)(c), (d)
  - 38-12-103(1)(b)
  - 38-12-510(1), for the utilities pointer
- **Parents and topics.** All 13 parent rows exist, are active and are tagged CO, and each row's topic_key matches its parent's. No row says a state row is untrue, so no flag is needed.
- **Research notes in bodyText.** I searched all 13 titles and bodies for "not read", "wasn't read", "unread", "corpus", "LEAD", "Chrome", "saved text", "result limit", "not reached", "excerpt", "table of contents", "drafting" and "checker": 0 hits. "cut" matches only ordinary words.

## Points the brief named

- **Taxes:**
  - The 4.2 percent tax reaches tangible personal property and the 3.04.080 services. Lodging isn't among them, but 3.04.050(B)'s "In addition to the tax imposed by subsection A" and 3.04.024(A)'s "additional 6.0% sales tax on lodging" leave the question open. So the row's cautious course (collect both on short stays, or get Finance's answer in writing) is right, and it isn't a reading.
  - The 30-day exclusion keeps "natural person", "permanent resident" and "written agreement" in the quote. The "Ordinary leases" sentence drops "natural person" (m1).
  - The 704(3)(a), (b) paragraph matches Rifle's VERIFIED wording.
  - DR 1003 is right.
  - The 2026-044 caveat matches the ordinance title ("ELIMINATE THE SALES TAX EXEMPTION FOR CIGARETTES ... AND TO FURTHER CLARIFY DEFINITIONS AND PROCESSES") and is no wider than it.
- **Business license:**
  - 5.05.010(A)'s second sentence, (B)'s lead-in ("performing or providing services, or selling, leasing, renting ... tangible personal property") and (B)(3) are stated together. (B) says the term "includes, but is not limited to" the listed acts.
  - The row gives no reading, only the cautious course. That is fair, and (J) belongs.
- **ADU:**
  - State law is conditional on the metropolitan planning organization test, rightly.
  - 402(5)(a), (9) and (18)(a) to (d) are as the statute words them.
  - The owner rule (an "existing primary dwelling unit", at application) fits 403(2)(b)(I).
  - The town standards that may not hold: the design rule is named. The MH ban and the parking claim need m3.
- **Household:**
  - 29-20-111(3), (4) is worded as Parker's VERIFIED row.
  - "For the courts" is used only for whether the cap can still be applied. The legislature called the subject "mixed statewide and local concern" (29-20-111(2)), and Parker's VERIFIED row leaves the question to the courts the same way, so no change.
  - The definition isn't called a lease limit.
  - Children are counted under (c), and the row points to the permitted-occupants entry.
  - "A household of relatives has no limit" is right: (a) is "One or more persons", with no cap.
- **Water:**
  - 13.14.030(A)(8) is quoted exactly.
  - The lien and the certification are in the code's own words.
  - No statute is cited for the lien. The notes are right that 31-35-402(1)(f) creates none and that 31-20-105 only permits certification.
  - 2026-037 is stated as the home page titles it (a slightly narrower list, never wider). Changes are needed only per m4 and m5.
- **Nuisance:**
  - Ord. 2026-028 is confirmed by each section's history note ("Ord. No. 2026-028, § 3, 9-1-2026").
  - 8.01.050(A)(4) is quoted whole (criminal summons, public property, evicted property).
  - 8.01.070 is right: notice goes to the owner of the belongings, and reimbursement falls on the premises owner, with a lien only after 30 days unpaid from receipt of the invoice.
  - The 15 percent fee is tied to abatement under 8.01.060.A.
  - The 8.01.090(B)(3) condition is kept.
  - The 31-15-401(1)(c) paragraph appears only where the code calls the matter a nuisance: nuisance, weeds (8.01.100(R), 8.04.040) and trash (8.01.100(A)). It rightly does not appear in snow, parking, pets or building.
- **Trash:**
  - The two time rules are both stated. The advice "follow the shorter limits of section 8.12.040(C)" is not always the shorter (m7).
- **Snow:**
  - The 48-hour sentence is quoted with "It is deemed appropriate". The title and one later phrase restate it as a hard deadline (m8).
- **Noise:**
  - The quotes are exact, and the (B)(1)(a) permit exception is kept.
  - "Willfully" is dropped from disorderly conduct (m9).
  - The 2026-031 caveat is worded as the title reads.
- **Parking:**
  - 10.04.020's private-property sentence is quoted exactly. 1208's subject is supported by the code's own amendment heading ("Reserve parking for persons with disabilities").
  - Changes are needed only per m10.
- **Pets:**
  - The three limits are set against each other correctly: 6.02.090 (dogs and cats over six months, per person on any premises), 17.14.010 (more than four animals over four months, not "household pets") and 17.61.050(C)(13) (per lot).
  - The cautious course is fair.
  - 6.02.230 is stated beside fair housing. Changes are needed only per m11.
- **Building codes:**
  - "Section 101.4.4, Property Maintenance, is deleted in its entirety" is stated without any inference about a property maintenance code.
  - The homeowner exception is quoted, and its reach is put as a question for the Building Division, rightly.
  - m12 covers the chapter list and the title.
- **Penalties:** every row's penalty matches its section:
  - 17.61.070: $1,000, no jail, injunction.
  - 13.14.140: $1,000 or one year.
  - 12.16.120: $300 or 90 days, after proper notice.
  - 10.10.090: $300 or 90 days.
  - 8.01.110, 8.04.050, 8.12.080 and 8.20.070 point to Chapter 1 or 1.08.
  - Elsewhere 1.08.010 is used, with its "Except in cases where a different punishment is prescribed".
  - No penalty is stated from past a cut.
- **Landlord-facing text:** clean (see Integrity).
- **Citations:** m13.

## Findings

### Serious

None.

### Minor

**m1. Taxes: the 3.04.090(JJ) restatement, and "natural person" dropped** (`edu-sales-lodging-tax-castle-rock`; question a).

- (JJ) exempts "All sales and purchases of commodities and services incident to the furnishing rooms or accommodations ... to any occupant who is a permanent resident" with the written 30-day agreement. "The same permanent resident's purchases" reads as the resident's own shopping.
- The exclusion in 3.04.040 reaches only "any natural person who is a permanent resident", which "a tenant who lives there" drops. A lease to a company isn't within those words.
- **Fix:**
  1. Replace "The sales tax exemptions add the same permanent resident's purchases incident to furnishing the rooms (section 3.04.090(JJ))." with "The sales tax exemptions also cover sales and purchases of commodities and services incident to furnishing rooms or accommodations to an occupant who is such a permanent resident under such a written agreement (section 3.04.090(JJ))."
  2. Replace "A written lease of 30 consecutive days or more to a tenant who lives there is outside the lodging tax as the code words it." with "A written lease of 30 consecutive days or more to a natural person who lives there as a permanent resident is outside the lodging tax as the code words it; the exclusion speaks only of a natural person, so for a lease to a company get the Finance Department's answer in writing."
  3. Notes: replace "the saved text is the first 72,000 of 88,636 characters, ending inside 3.04.090" with "the saved text is about 65,600 characters of the page (the tool's result limit), ending at 3.04.090(VV)".

**m2. Business license: the expiry qualifier, and a wrong drafting note** (`edu-business-license-castle-rock`; question b).

- 5.05.010(I): licenses expire on December 31 "or such shorter term as necessary to reflect the particular nature of the business and/or compliance with other Town regulations". The November 15 rule also covers "a transfer of ownership".
- Drafting call (3) says (I) was cut before its table. The saved (I) is whole.
- **Fix:**
  1. Replace "Every license expires on December 31; one issued on or after November 15 for a new business is good for the next full calendar year." with "Every license expires on December 31, or after a shorter term the town sets to fit the business or its other rules; one issued on or after November 15 for a new business or a change of ownership is good for the next full calendar year."
  2. Notes: replace "(3) 5.05.010(I)'s text after "Failure to obtain a renewal license by the December 31 expiration da" was cut in the saved text before the table; the row states only the table." with "(3) 5.05.010(I) is whole in the saved text; the row states its penalty table (check round 1, m2)."

**m3. ADU: 17.61.020(B) dropped, the zone rules in (C)(7) dropped, "parking" in the fit list, and the MH ban** (`edu-accessory-dwelling-castle-rock`; question c).

- 17.61.020(B), added by Ord. 2025-023, says that where planned development rules on creating an ADU as an accessory use to a single-unit detached dwelling conflict with the chapter, "the provisions of this chapter shall govern and control". The row gives only 17.61.040(A)'s "more permissive" rule.
- (C)(7) also says "All district zoning regulations applicable to the construction and placement of structures shall apply to ADUs". With 17.54 unread, that is why "The town's ... parking ... rules fit these limits" can't be said: the chapter sets no parking rule, and the district's parking rules weren't read.
- 403(1) requires allowing an ADU wherever single-unit detached dwellings are allowed. The flat ban in the MH zone (17.61.040(B)(1)) is a second town rule that may not hold, if that district allows such dwellings (its chapter wasn't read, so this is stated conditionally).
- **Fix:**
  1. After ""the more permissive provision(s) shall apply" (section 17.61.040(A))." insert " But where a planned development's rules on creating an ADU as an accessory use to a single-unit detached home conflict with the chapter, the chapter governs (section 17.61.020(B))."
  2. Replace "on an engineered foundation ((C)(7))." with "on an engineered foundation, and the zone district's rules on building and placing structures apply to it ((C)(7))."
  3. Replace "The town's size, setback, parking and owner-at-application rules fit these limits; its design rule, which ties the unit's style, siding, roof pitch and color to the main home rather than to what the zone requires of a single-unit home, may not." with "The town's size, setback and owner-at-application rules fit these limits; its design rule, which ties the unit's style, siding, roof pitch and color to the main home rather than to what the zone requires of a single-unit home, may not, and neither may its ban on ADUs in the MH Manufactured Home Zone District wherever that district allows single-unit detached homes (403(1))."
  4. Notes, drafting call (4): replace "the row says only that Chapter 17.61 sets none." with "the row says only that Chapter 17.61 sets none, and makes no claim that the district parking rules (17.54, applied by (C)(7)) fit 403(2)(a) (check round 1, m3)."

**m4. Utilities: an unsaved section, the SFE expansion, "shall" made "may", and a dispute condition** (`edu-town-water-utilities-castle-rock`; question d).

- The first sentence cites 13.14.010, which is not in the saved excerpt (its header gives only a summary). It also says "Castle Rock Water bills", which no saved text says: the code says the Town, and 13.14.080(B)(1) names the "Director of Castle Rock Water".
- "SFE (single-family equivalent)" is not in any saved text. 13.12 wasn't read.
- 13.14.060(B): "Notice of lien shall be prepared and filed by the Town Clerk ... at any time after payment of the utility charges is delinquent". The row has "The town may record".
- 13.14.080(B): the appeal is available "provided that the dispute was not the subject of a prior dispute and resolution".
- **Fix:**
  1. Replace "Castle Rock Water bills the town's water, sewer, nonpotable irrigation and stormwater charges (sections 13.14.010, 13.14.040(D))." with "The town's utility bill covers water, sewer, nonpotable irrigation and stormwater charges and surcharges (section 13.14.040(D))."
  2. Replace "a late charge of $5.00 per SFE (single-family equivalent) (section 13.14.040(C))" with "a late charge of $5.00 per SFE, the billing unit the code uses (section 13.14.040(C))".
  3. Replace "The town may record a notice of lien with the county clerk, but not until any administrative appeal has ended, mailing a copy to the owner's billing address," with "The Town Clerk is to file a notice of lien with the county clerk and recorder any time after the charges are delinquent, but not until any administrative appeal has ended, mailing a copy to the owner's billing address,".
  4. Replace "A customer may dispute a bill in writing within ten days after the disconnect notice," with "A customer may dispute a bill in writing within ten days after the disconnect notice, unless the same dispute was already raised and resolved,".
  5. Notes: replace drafting call (2) ("(2) "SFE" expanded as single-family equivalent: the expansion is not in the saved excerpt; checker to confirm against 13.12 or drop it.") with "(2) "SFE" left unexpanded: the expansion is in no saved text; 13.12 is a lead (check round 1, m4)."

**m5. Utilities: the state-law pointer misnamed and widened** (`edu-town-water-utilities-castle-rock`).

- "Colorado's entry on utility transfers" is `utility-transfer-reimbursement-co`, a lease clause about moving accounts. The explanation is in "Utility Shutoffs: What Colorado Law Actually Says" (`edu-utility-shutoff-statute-co`).
- The statute reaches "the willful termination of utilities" and a landlord who "willfully and unlawfully causes the termination of ... running water" (38-12-510(1)). "Letting service be cut off is treated as removing the tenant" is wider than that.
- The cautious course still stands, because the owner is primarily responsible and the charges are a lien.
- **Fix:** replace "If an account falls behind while a tenant lives there, pay it, since Colorado's entry on utility transfers explains why letting service be cut off is treated as removing the tenant." with "If an account falls behind while a tenant lives there, the cautious course is to pay it: the unpaid charges become a lien on your property either way, and willfully causing a tenant's water to be cut off counts as removing the tenant without court process (see Colorado's entry on utility shutoffs)."

**m6. Nuisance enforcement paragraph: the lien and the owner's statement put in an order the code doesn't give** (`edu-nuisance-castle-rock`, `edu-weeds-castle-rock`; question e).

- 8.01.090(B)(3): the town "may prepare a statement ... and file a first and prior lien"; (a) "A copy of the Town's statement shall be deposited in the United States mail or personally hand delivered to the owner." The code doesn't say the lien is filed only "after" the statement is mailed or handed over.
- **Fix (both rows):** replace "by filing "a first and prior lien upon the property relating back to the date upon which the abatement was performed", after mailing or handing the owner a statement;" with "by preparing a statement of the costs and filing "a first and prior lien upon the property relating back to the date upon which the abatement was performed", with a copy of the statement mailed or handed to the owner;".

**m7. Trash: the cautious course on container hours isn't always the shorter, and the zoning condition dropped** (`edu-trash-castle-rock`).

- 8.12.040(C) lets a container go out from 5 p.m. the day before and stay until 12 hours after collection. With an afternoon pickup, that runs past 24 hours. 8.20.040(C) caps any "refuse container" (its definition includes garbage cans) placed for pickup at 24 hours in all, "whether or not such refuse container contains solid waste". Following 8.12.040(C) alone can break 8.20.040(C).
- 8.01.100(A): the accumulation is a nuisance "on any property not zoned for such purposes".
- **Fix:**
  1. Replace "A container may be placed on the property or the right-of-way next to it for pickup by a licensed hauler for no more than 24 hours (section 8.20.040(C)); follow the shorter limits of section 8.12.040(C)." with "Another chapter lets a refuse container sit on the property or the right-of-way next to it for pickup by a licensed hauler for no more than 24 hours in all, full or empty (section 8.20.040(C)). Both apply, so put containers out no earlier than 5 p.m. the day before pickup, and bring them back within 12 hours after pickup and within 24 hours of putting them out, whichever comes first."
  2. Replace "and an accumulation of trash, rubbish, garbage or junk is a nuisance (section 8.01.100(A))." with "and an accumulation of trash, rubbish, garbage or junk on property not zoned for it is a nuisance (section 8.01.100(A))."
  3. Notes, drafting call (1): replace "the row advises the shorter limits rather than reconciling them." with "the row has the landlord meet both (check round 1, m7)."

**m8. Snow: the title's deadline, "deadline" in the advice, the repair notice duty, and the business-entity rule** (`edu-sidewalk-snow-castle-rock`; question f).

- 12.16.030(D) puts the duty in its first sentence; the 48 hours are what "It is deemed appropriate". The title ("Within 48 Hours") and "the 48-hour deadline" state it as a fixed deadline.
- 12.16.030(B)(1): an owner who observes disrepair "shall give written notice to the Town within ten (10) days", saying whether they will repair it or have the Town do it. The town repairs at the owner's option under (C)(2), which "the town may do it" blurs.
- 12.16.120: if the accused is a partnership, corporation or other business entity other than a sole proprietorship, "every partner of a partnership, officer of a corporation and local manager or operator of the business shall be a responsible party". That bears on landlords who own through an LLC.
- **Fix:**
  1. Title: replace "Clearing the Public Sidewalk Within 48 Hours After a Storm of Two Inches or More: The Owner's Duty" with "Clearing the Public Sidewalk of Snow Is the Owner's Duty; the Code Deems Removal Within 48 Hours After Two Inches or More Appropriate".
  2. Replace "add your own clause naming the sidewalk and the 48-hour deadline," with "add your own clause naming the sidewalk and the 48 hours,".
  3. Replace "Repairing the sidewalk next to the property is the owner's responsibility too; the town may do it and assess the cost plus five percent," with "Repairing the sidewalk next to the property is the owner's responsibility too: an owner who sees disrepair tells the town in writing within ten days whether they will repair it or have the town do it, and if the town does it, it assesses the cost plus five percent,".
  4. Replace "After proper notice, a violation is punishable by a fine of up to $300, up to 90 days in jail, or both, each day a separate offense (section 12.16.120)." with "After proper notice, a violation is punishable by a fine of up to $300, up to 90 days in jail, or both, each day a separate offense; if the person charged is a partnership, corporation or other business entity, not a sole proprietorship, every partner, officer and local manager or operator is a responsible party (section 12.16.120)."

**m9. Noise: "willfully" dropped from disorderly conduct** (`edu-noise-castle-rock`; question g).

- 9.04.110: "It is unlawful for any person or persons to willfully commit disorderly conduct. A person commits disorderly conduct by: A. Making, causing or permitting ...".
- **Fix:** replace "Disorderly conduct includes "Making, causing or permitting to be made or caused unreasonably loud or offensive noises" (section 9.04.110(A))." with "It is unlawful to willfully commit disorderly conduct, which includes "Making, causing or permitting to be made or caused unreasonably loud or offensive noises" (section 9.04.110(A))."

**m10. Parking: the tow condition, the permit program read as downtown only, and "unregistered"** (`edu-parking-vehicles-castle-rock`).

- 10.10.050(B): removal only of a vehicle "for which a citation has been issued", and (A) first orders an owner or operator who is present to move it.
- 10.08.010(C)'s neighborhood parking permit program is for "any neighborhood parking permit areas" the council designates, not only downtown.
- "Unregistered" has no source read (the drafter's own call 2).
- **Fix:**
  1. Replace "and a vehicle left there may be towed at the owner's or operator's cost;" with "and once a citation has issued, a vehicle left there may be towed at the owner's or operator's cost (an owner or operator who is present is first ordered to move it);".
  2. Replace "- **Downtown.** Downtown on-street and public parking follows the town's posted restrictions and any neighborhood parking permit program the council adopts (section 10.08.010)." with "- **Downtown and permit areas.** Downtown on-street and public parking follows the town's posted restrictions, and the council may adopt a neighborhood parking permit program by resolution for areas it designates (section 10.08.010)."
  3. Replace "that inoperable or unregistered vehicles must be kept in the garage or removed," with "that inoperable vehicles must be kept in the garage or removed,".
  4. Notes: replace drafting call (2) with "(2) "unregistered" dropped from the lease advice (check round 1, m10)."

**m11. Pets: the license-timing restatement, the tags worn at all times, and the 12-month warning rule** (`edu-pets-castle-rock`; question h).

- 6.02.070(A)(1): "It shall be unlawful for any owner of any dog, over the age of six (6) months, or within thirty (30) days of acquisition of said dog, whichever occurs last, to fail to obtain a license". So the license is due by the later of the two dates. "A dog over six months old needs a town license within 30 days of acquiring it, whichever is later" names only one date.
- (B)(1): a dog that must be licensed must display its current license tag on a collar or harness, on or off the premises.
- 6.02.080(C): the rabies tag "shall be worn by the vaccinated dog, cat or ferret at all times". "Or be microchipped" suggests a chip replaces the tags.
- 6.02.110(D): once a written warning is served, "no further written warning shall be provided to such premises in any twelve-month period".
- **Fix:**
  1. Replace "A dog over six months old needs a town license within 30 days of acquiring it, whichever is later, from the Castle Rock Police Department, with the fee the Town Manager sets; a dog or cat off its owner's premises must wear a collar with identification and a rabies tag, or be microchipped (section 6.02.070)." with "A dog needs a town license from the Castle Rock Police Department by the later of the day it turns six months old and 30 days after you acquire it, with the fee the Town Manager sets, and a licensed dog must wear its current license tag on a collar or harness; a dog or cat off its owner's premises must wear a collar with identification and a current rabies tag, or be microchipped (section 6.02.070), and a vaccinated dog, cat or ferret is to wear its rabies tag at all times (section 6.02.080(C))."
  2. Replace "and a summons follows only for a violation at least five days later (section 6.02.110)." with "and a summons follows only for a violation at least five days later; once a written warning has been served, no further warning is given at those premises for twelve months (section 6.02.110)."
  3. Notes: replace drafting call (3) with "(3) 6.02.070(A)(1)'s "whichever occurs last" stated as the later of six months of age and 30 days after acquisition (check round 1, m11)."

**m12. Building codes: chapter titles stated as adoptions, and an unread code in the title** (`edu-building-codes-castle-rock`).

- Only Title 15's table of contents was read for 15.06 to 15.28. "Title 15's chapters also adopt ..." states what the unread chapters do.
- The title names "the Dangerous Buildings Code" as a subject, but the body says nothing about Chapter 15.22 beyond its name.
- **Fix:**
  1. Title: replace "Repairs and Building Work on a Rental: The 2024 Building Code, the Dangerous Buildings Code, and Registered Contractors" with "Repairs and Building Work on a Rental: The 2024 Building Code and Registered Contractors".
  2. Replace "Title 15's chapters also adopt the residential, mechanical, plumbing, electrical, energy, fuel gas and fire codes, the Wildfire Resiliency Code, the Uniform Code for the Abatement of Dangerous Buildings (Chapter 15.22) and the Existing Building Code." with "Title 15's table of contents also lists chapters for the residential, mechanical, plumbing, electrical, energy, fuel gas and fire codes, the Wildfire Resiliency Code, the Uniform Code for the Abatement of Dangerous Buildings (Chapter 15.22) and the Existing Building Code; ask the Building Division which of them a repair falls under."

**m13. Citations: LEAD lines that say "read", and sources the bodies rely on with no line** (rows as listed).

- **LEAD lines that say "read".** Five LEAD lines say in their citation field that the source was "read 2026-12-14 in Taylor's local Chrome (Windows) through Claude in Chrome", while their notes say "Not read" or "Not reached": 17.54.070 (ADU), 17.01.030 and 17.62 (household), 17.54.070 (parking), 15.06/15.22/15.28 (building) and 8.26 (nuisance).
- **Missing lines.** These rows rely on sources with no line of their own:
  - the general penalty: household, noise, pets, nuisance, weeds, trash;
  - Chapter 8.01 and 31-15-401(1)(c): weeds and trash, which carry the nuisance paragraphs;
  - 8.01.100(I): parking;
  - 5.05.010(J): building codes;
  - 17.14.010 and 17.61.050(C)(13): pets.
- **The home page.** Every row's closing paragraph rests on the home page banner, which only the tax row cites. Fruita's round 1 added such a line for every row.
- **Fix:**
  1. In each of those five LEAD lines' citation field, replace ", read 2026-12-14 in Taylor's local Chrome (Windows) through Claude in Chrome" with ", not read (lead)".
  2. Add these lines (CRLF, 10 fields, READ, NEEDS_REVIEW, last_checked 2026-12-14):
     - For each of `edu-household-definition-castle-rock`, `edu-noise-castle-rock`, `edu-pets-castle-rock`, `edu-nuisance-castle-rock`, `edu-weeds-castle-rock`, `edu-trash-castle-rock`: a copy of line 5274 (Chapter 1.08, section 1.08.010) with the clause_id changed.
     - For `edu-weeds-castle-rock` and `edu-trash-castle-rock`: copies of line 5285 (Chapter 8.01) and line 5286 (C.R.S. 31-15-401(1)(c)) with the clause_id changed.
     - `edu-parking-vehicles-castle-rock,LANDLORD_EDUCATION,0812415,"Castle Rock Municipal Code, Title 8, Chapter 8.01 (Nuisances), section 8.01.100(I), https://library.municode.com/co/castle_rock/codes/municipal_code?nodeId=TIT8HESA, read 2026-12-14 in Taylor's local Chrome (Windows) through Claude in Chrome",READ,NEEDS_REVIEW,,2026-12-14,,"Saved in chrome/crmc-title8-2026-12-14.txt. Inoperable vehicles; 'This Subsection shall not apply to a person with one (1) vehicle which is inoperable for a period of less than thirty (30) consecutive days'."`
     - `edu-building-codes-castle-rock`: a copy of line 5273 (Chapter 5.05) with the clause_id changed and its note replaced by "Saved as chrome/crmc-ch5.05-2026-12-14.txt. 5.05.010(J): no final inspection or certificate of occupancy without a license."
     - For `edu-pets-castle-rock`: copies of line 5279 (17.14.010; note "Household pets: 'the keeping of more than four animals of over four months of age'") and line 5275 (Chapter 17.61; note "17.61.050(C)(13): the limit on the number of animals is per lot") with the clause_id changed.
     - For each of the other 12 rows: a copy of line 5269 (the Municode home page) with the clause_id changed.

**m14. Drafting record, notes and corpus notes: the node-id claim, the 3.04 length, and the Title 8 header** (record; `SOURCES.txt`; citation line 5268).

- See Integrity.
- **Fix:**
  1. Record, Source bullet: replace "Node ids taken from links (clicked from `find` results), except Title 1's title page (`TIT1GEPR`) and the title pages of Titles 6, 9 and 10, opened by their title node from the code's own table of contents." with "Each address read is in `fetch-log.tsv`, five of them after the title's table of contents was read first (Titles 3, 5, 13, 15 and 17); the log doesn't record how each node id was obtained or the time of each read. Six addresses are title nodes (`TIT1GEPR`, `TIT6AN`, `TIT8HESA`, `TIT9PUPEMOWE`, `TIT10VETR`, `TIT12STSIPUPL`)."
  2. Record, Limits bullet: replace "Chapter 3.04 is saved to 72,000 of 88,636 characters (ends inside 3.04.090)" with "Chapter 3.04 is saved to about 65,600 characters of the page (ends at 3.04.090(VV))".
  3. Citation line 5268 note: replace "(first 72,000 of 88,636 characters; Title 3 table of contents read first)" with "(about 65,600 characters of the page, ending at 3.04.090(VV); Title 3 table of contents read first)".
  4. `SOURCES.txt`: add after the Chrome paragraph, without changing any hashed file: "Corrections (check round 1, 2026-12-14): chrome/crmc-title8-2026-12-14.txt's header says 'Whole title returned (77,332 characters)'; the saved text ends at 8.24.100 at the tool's result limit (about 65,400 characters). chrome/crmc-ch3.04-2026-12-14.txt's header says 'First 72,000'; about 65,600 characters were saved. The CHROME lines in fetch-log.tsv carry the placeholder time 00:00:00Z; times were not recorded."

## Drafter's questions

- **(a) Taxes:** the cautious course is right. 3.04.080 doesn't list lodging, while 3.04.050(B)'s "In addition to the tax imposed by subsection A" and 3.04.024(A)'s "additional 6.0% sales tax on lodging" point both ways, and the row gives no reading. The furniture sentence is warranted by 3.04.080(A) ("All tangible personal property ... that is sold, leased or rented"), put as a question to Finance. Fix the (JJ) and "natural person" points (m1).
- **(b) Business license:** fair. The row states the lead-in and (B)(3) side by side and gives the cautious course, and (B) says the term "includes, but is not limited to" the listed acts. (J) belongs, in both rows. Only m2.
- **(c) ADU:** "fit these limits" isn't safe for parking. Drop "parking" (m3): 17.54 wasn't read, and (C)(7) applies district rules to ADUs. The design rule against 402(18)(a) is a fair "may not". The MH zone ban is a second "may not" (m3).
- **(d) SFE:** drop the expansion (m4). It is in no saved text.
- **(e) "After notice":** fair. 8.01.090(A) attaches liability to abatement "under Section 8.01.060.A", and 8.01.060.A is "Abatement after notice" (after written notice and failure to abate in time). The eviction sentence's pointer to Colorado's entries is fine. Only m6.
- **(f) Snow title:** reword it (m8). The duty is the owner's, and the 48 hours are what the code "deem[s] appropriate".
- **(g) Noise:** keep it inactive and NEEDS_REVIEW until the reenacted Title 9 is read. Ordinance No. 2026-031 was adopted October 6, 2026 and "AUTHORIZ[ES] THE REPEAL AND REENACTMENT OF TITLE 9", so the decibel line, the hours and 9.04.110 may already be gone. The rest of 9.16 (exemptions, variances, penalty) is also past the cut. The ordinance should be reachable: the town's site in Chrome, or Municode once codified. If it proves unreachable, the row can close after m9 with its caveat, which is worded right.
- **(h) Pet license:** the restatement is garbled. Use m11's "the later of the day it turns six months old and 30 days after you acquire it".

## Checked and agreed, no change

- **Tax row:**
  - 3.04.024(A) (the November 2, 2021 special election);
  - 3.04.050(A) to (C) quoted ("imposed upon the consumer");
  - the lodging definition and its exclusion, whole;
  - 3.04.080's list, with no rent;
  - the 8.1 / 2.9 / 1 / 4.2 rate;
  - 704(3)(a), (b) and "for the courts" as in Rifle's VERIFIED row;
  - the 2026-044 caveat.
- **Business license row:**
  - (A) quoted;
  - (B)(3) with its lead-in;
  - $10;
  - the renewal penalty table ($5, $10, $15 from January 1, February 1 and March 1);
  - (D), (G) and (J);
  - 5.05.020 and 1.08.010 with its exception.
- **ADU row:**
  - 17.61.040(B), (C) quoted;
  - the definition;
  - (C)(1) to (10), (13) and (14) as stated;
  - "The chapter doesn't say the owner must keep living there afterward" (right: the whole chapter is saved);
  - 402(5)(a), (9), (18)(a) to (d), (21)(a);
  - 403(1), (2)(a) to (c), (3)(a), (b), (g) and (4);
  - the size, side setback and rear setback fits;
  - 17.61.070.
- **Household row:**
  - the family (a) to (c), dwelling, dwelling unit and boarding house definitions quoted;
  - "as last amended by Ordinance No. 2026-029" (the section's history note);
  - 29-20-111(3), (4);
  - the cautious course and the occupants pointer.
- **Utilities row:**
  - 13.14.030(A), (A)(8), (C), (D);
  - 13.14.040(C);
  - 13.14.060(A), (C) quoted;
  - 13.14.070(A) ("to the customer and the occupant at the service address", ten days);
  - 13.14.090 whole;
  - 13.14.080(C);
  - 38-12-103(1)(b)(II);
  - 13.14.140;
  - the 2026-037 caveat.
- **Nuisance row:**
  - 8.01.030(A) to (C);
  - 8.01.100(A), (C)(4), (H), (I), (J), (K), (P);
  - 8.01.020 (evicted property);
  - 8.01.070 whole;
  - 8.01.050(A)(1), (2), (4), (B);
  - 8.01.080;
  - 8.01.090(A), (B)(1) to (3) and (a), (b);
  - 8.01.110;
  - the 31-15-401(1)(c) paragraph as in Parker's VERIFIED weeds row.
- **Weeds row:**
  - 8.12.030(A) to (D);
  - 8.12.050(A), (C);
  - 8.04.020(B), (C);
  - 8.04.030 (seven days from the notice);
  - 8.04.040;
  - 8.12.070;
  - 8.01.100(R);
  - 8.12.080 and 8.04.050.
- **Trash row:**
  - 8.12.040(A), (B) quoted and (C) quoted;
  - the container definition;
  - 8.20.030(B), (C) and 8.20.040(D) (they belong: a landlord's renovation dumpster or pod is the usual case);
  - 8.12.070's notice;
  - the penalties.
- **Snow row:**
  - 12.16.030(D) quoted;
  - 12.16.010;
  - 12.16.110 (16 hours; hand delivery to an adult resident is effective notice);
  - 12.16.120's $300, 90 days, after proper notice;
  - 12.16.090;
  - no nuisance paragraph (right).
- **Noise row:**
  - 9.16.030(A) ("cause to made" as printed);
  - 9.16.020 (noise disturbance and the 50-decibel line);
  - (B)(1)(a), (4), (5), (6) with their exceptions;
  - the 2026-031 caveat;
  - 1.08.010.
- **Parking row:**
  - 8.01.100(I);
  - 10.04.010 (the 2024 Model Traffic Code);
  - 10.04.020 quoted;
  - 1214 added by 10.04.030(R);
  - 10.10.040, 10.10.090;
  - no RV statement (right).
- **Pets row:**
  - 6.02.090 quoted;
  - 17.14.010's household pets;
  - 17.61.050(C)(13);
  - the cautious course;
  - 6.02.080(B) quoted;
  - 6.02.110(A) quoted, with (C) and (F);
  - 6.02.100, 6.02.120(E), 6.02.140;
  - 6.02.030's "owner";
  - 6.02.230;
  - the general penalty with its exception.
- **Building codes row:**
  - 15.04.010(A) quoted;
  - 15.04.030(C), (D);
  - 15.03.010(A) and its three exceptions;
  - the homeowner cautious course;
  - 5.05.010(J).
- **No short-term rental row and no rental-license sentence:** agreed. Title 5's chapter list has no rental chapter, and R-1's uses list no lodging use. The bodies say "ask Development Services" and state nothing about unread zoning chapters.

## Per-row outlook

- **VERIFIED after fixes and a clean round 2** (each on what was read, with the current-code paragraph):
  - taxes (m1, m13, m14);
  - business license (m2, m13);
  - ADU (m3, m13);
  - household (m13);
  - utilities (m4, m5, m13);
  - nuisance (m6, m13);
  - weeds (m6, m13);
  - trash (m7, m13);
  - snow (m8, m13);
  - parking (m10, m13);
  - pets (m11, m13);
  - building codes (m12, m13).
- **Stays NEEDS_REVIEW:** noise, on Ordinance No. 2026-031 (the reenacted Title 9), and on the rest of Chapter 9.16 past the cut (9.16.030(B)(8) onward: the exemptions in 9.16.050, the variances in 9.16.070 and the penalty). Apply m9 meanwhile. If 2026-031 proves unreachable, close it on the caveat.

## Municode chapters still wanted (to read later in Chrome, page by page)

The leads that would improve rows already drafted:
- Chapter 3.04 from 3.04.090(VV) (the rest of the exemptions, licensing, returns, penalties), Chapter 3.05, and Ord. 2026-044 (tax row).
- Title 6 from 6.02.240 to 6.02.350, including the chapter's penalty section (pets row).
- Chapters 8.24 (rest), 8.26 and 8.28, and Ord. 2026-035 (open burning; no row yet).
- The reenacted Title 9 (Ord. 2026-031), or the codified Title 9 from 9.16.030(B)(8) (noise row).
- Title 10 from 10.12.
- Chapter 13.12 (rates; what an SFE is) and Ord. 2026-037 (utilities row).
- Chapters 15.06, 15.22 and 15.28 (building codes row).
- 17.01.030 (zoning enforcement and penalty), 17.54 including 17.54.070 (ADU and vehicle parking), 17.62 (group homes), 17.52.230 (home occupations), and the MH district chapter (for m3's conditional).
- 13.14.010, to save the sentence read on screen.
- The 2021 Noxious Weed Management Plan, on the town's site.

A round 2 is needed because round 1 isn't clean.
