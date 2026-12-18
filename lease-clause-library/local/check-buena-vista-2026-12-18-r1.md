# Buena Vista town (GEOID 0810105): independent check, round 1 (2026-12-18)

Scope: the 15 Buena Vista town rows in `local-clauses-CO.csv` (all LANDLORD_EDUCATION, NEEDS_REVIEW, inactive, ADDS) and their 68 lines in `citations-local-CO.csv` (lines 5598 to 5665: 67 READ, 1 LEAD). I read the drafting record ("Buena Vista town: drafting (2026-12-18)" and "Buena Vista town: Municode read in Taylor's local Chrome; rows added and filled in (2026-12-18)" in the decision log). I did not draft these rows. I read them against:

- the town's pages and documents (`~/local-corpus-build/CO/buena-vista/txt/`, `ocr/`), and the 11 saved Municode files (`chrome/`, Supplement 33, Update 4), including the TRANSCRIBED file;
- the ordinance OCR, cross-checked against the codified and transcribed text where both exist: Ordinance No. 01-2024 (open fires), No. 07-2022 (single room occupancy), No. 10-2026 (household), No. 12-2025 (small accessory structures, ADU 3.3.4.A.2.d), No. 16-2026 (STR, UDC hotel definition), No. 18-2026 (animals), No. 20-2023 (building codes, pages 30, 31 and the IFGC amendments);
- the Recent Ordinances page (2022 to 2026 lists), to see what amended the chapters the rows rest on;
- the DOR rate workbook (Buena Vista rows read with `lake-county/tools/xlsx-rows.py`) and the DR 1003 transcript (`../county-lodging-2026-12-02/`);
- the saved 2026 C.R.S.: 29-35-402(21); 30-11-107.5(1); 31-20-105; 39-26-704(3)(a), (b); the 38-12-505 receptacles item behind the trash row's pointer;
- the parent rows (through `library.py join` to the scratchpad) and the VERIFIED Chaffee County rows for reused wording.

I edited no row and made no web or browser request.

**Result: 1 serious and 11 minor findings.** Every quote is exact and no figure is contradicted by its source. The serious finding is lease advice in the RVs and camping row that lets a tenant's household sleep in an RV two nights a month without the permit section 8-44(9) and the town's own page require (S1). Four rows rest their key points only on the hand transcription; that is minor, but a second look on Municode is asked for before they close (m10).

- **Quotes:** all exact. 160 double-quoted passages in titles and bodies, 0 missing.
- **Rows with no finding:** snow, weeds, accessory dwelling units (apart from m10), household (apart from m10), property maintenance. Every other row has a minor fix.
- **Closing:** all 15 rows can close after their fixes and a clean round 2. The RV row needs S1 first. The four rows in m10 should have their transcribed passages looked at once more on Municode; if Municode can't be reached, they can close with the notes saying the passages were transcribed from the screen.

## Integrity

- **Hashes.** `SOURCES.txt` lists 84 files: the 73 in `raw/` and the 11 in `chrome/`. All 84 match (recomputed with `sha256sum`, 0 bad). Its format is tab-separated with a header line, so `sha256sum -c` can't read it directly. `chrome-raw/` isn't hashed; it's the unaltered tool output the `chrome/` files came from.
- **Quote check (my own, `scratchpad/bv/qc/qc.py`, `python3 -I`):**
  - **Method:** every double-quoted passage in the 15 titles and bodies, paired in order by splitting on the quote mark (so a short quote such as "Dog barking" can't mispair), split at ellipses. Whitespace, case, quote marks, dashes and spacing around punctuation were normalized. Searched in `txt/`, `ocr/`, `chrome/`, the DR 1003 transcript and C.R.S. titles 29, 30, 31, 38 and 39.
  - **Result:** 160 passages, 0 missing. Single-quoted passages in the 68 citation notes: 101, 0 missing.
  - **Near-misses:** I planted 8, kept outside the corpus (48 hours for snow, 800 square feet, three nights' camping, a lien "on and against the tenant", fourteen days to abate, 55 / 45 decibels, one ADU "per lot", STR licenses "issued to the tenant"). All 8 were absent, and 3 true controls were found.
- **Passages found only in the TRANSCRIBED file:** 13-81(b), 13-81(e), 13-83(d), 13-85(a), 13-103(e)(1) (water); 7-200 and 7-201 (RVs and camping); the Household living definition (household); 3.3.4.A.2.b, 2.c and 5 (ADUs). Other transcribed passages are confirmed by a second source:
  - 7-190: Ordinance No. 01-2024, section 9.
  - The Household definition: Ordinance No. 10-2026, section 9.
  - 16.03.3.3.3.D.4 and 3.3.4.A.2.d: Ordinance No. 12-2025.
  - 13-103(c): the Water Department page.
  
  See m10.
- **`check-local.py`:** `check-local: OK`.
- **Parents and topics.** All 15 parents exist, are active and VERIFIED, and are tagged CO. Each row's topic_key matches its parent's. The rule types follow the VERIFIED precedents for each topic:
  - rent-tax: REQUIRED/CONDITIONAL in 57 rows.
  - sublet-assign: CONDITIONAL/CONSTRAINED in 9.
  - municipal-utility-lien: REQUIRED in 36, CONDITIONAL in 1 (see m3).
  - snow-removal: REQUIRED in 38.
  - fire-safety-grilling: CONSTRAINED in 17.
  - pet-policy: CONSTRAINED in 46.
  - single-family-zone-lease-limit: CONDITIONAL/PROHIBITED in 18.
  - permitted-occupants: CONSTRAINED in 48.
  - nuisance: REQUIRED in 35.
  - landlord-maintenance: REQUIRED in 66.
  - disturbance: PROHIBITED in 14.
  - landscaping-irrigation: REQUIRED in 57.
  - recycling-notice: REQUIRED in 33.
  - accessory-dwelling-unit: CONDITIONAL/CONSTRAINED in 53.
  - parking-vehicle-rules: CONSTRAINED in 7 (PROHIBITED in 27; either is supported).
- **Research notes in bodyText.** I searched for "LEAD", "OCR", "transcri", "scan", "silent", "doesn't say", "not stated", "drafting", "checker", "research", "Chrome", "not read" and similar. There were no true hits. The Municode footers follow the established pattern. "It sets no number and no relationship test" (household) describes the definition's content, as many VERIFIED rows do ("sets no penalty of its own"); it's acceptable.
- **DOR workbook (confirmed):** sheet 1 row 48 and sheet 2 row 264 read BUENA VISTA, 310008, CHAFFEE, Self Collected blank, City Exemptions blank, County Exemptions E, total 8.15: State 2.9, County 2.75, City 2.5. DR 1003 line 23: "Chaffee County | Chaffee County limits | 1.90% | -".
- **Later ordinances.** The Recent Ordinances page lists Ordinance No. 18-2026 as the only one after the supplement's Ordinance No. 17. No ordinance after No. 20-2023 amends Chapter 18, Article XV (No. 7 and No. 15 of 2026 add and amend Article XIX, the wildfire code; No. 11-2026 wasn't adopted). So the property maintenance row's reliance on No. 20-2023 is sound, unlike Eagle's S3 case.

## Answers to the drafter's questions

### Drafting session

1. **Row 1, county lodging tax:** overtaken. Chapter 4 is now read whole: Articles I to VI, with the sales tax and the marijuana special tax only. So stating the county tax for stays under 30 days, with 30-11-107.5(1)'s exception and a check for later ordinances, is right. See m1 for the rate-change caution.
2. **Row 2:** yes to both.
   - **The tenant sentence:** "a tenant can't license the home" is fair from 6-125(c) ("only be applied for and issued to the owner") with 6-125(m) ("personal to the owner") and 6-130(b).
   - **Ordinance No. 16-2026:** codified in Supplement 33 (history "Ord. 16 §4, 2026"), and the STR page gives its adoption as September 22, 2026. No need to wait.
3. **Row 3:** see Chrome question 3 (REQUIRED, m3). Following the 2026 notice over the page's older tip is right.
4. **Row 4:** settled. 7-14 is the codified rule, and 7-56 is now commercial waste. The row names the plan as quoting the earlier number; good.
5. **Rows 5 and 9:** yes. 7-3(b) now puts the town's own notice rule beside the statute, so the statutory-status question no longer matters for this point.
6. **Row 6:** no, it shouldn't wait. See Chrome question 6.
7. **Row 8:** overtaken. Table 3.1 now gives the districts, and I checked the transcription against the row: S in R-1, R-1 OT, R-1.5; P in R-2, R-3, MU-1, MU-2, MU-MS, HC; blank in R-2 OT. See m10 for the transcription.

### Chrome session

1. **Taxes, the county lodging tax from Chapter 4:** yes. Chapter 4 is in the file whole ("Not cut"), and its Article V levies only the 2.5 percent sales tax and 4-73.5's marijuana tax. A town sales tax on rooms isn't a "lodging tax" under 30-11-107.5(1). Add the rate caution in m1.
2. **Taxes, the business license "for the courts":** yes. 6-22(a)'s "any activity engaged in with the object of financial or other gain" could reach leasing, and 6-21's express exception for licensed short-term rentals points the same way. The course (a license or the Town Clerk's written answer) is the cautious one.
3. **Water, CONDITIONAL or REQUIRED:** REQUIRED. Several rules now bind the owner whether or not anyone signs the Renter Agreement:
   - 13-81(b) (the service availability fee on any connected property);
   - 13-83(d) (the first and perpetual lien on the property);
   - 13-85 (owner-only suspension);
   - 13-42(c), (g) (the owner's service line and 72-hour leak repairs);
   - 13-103(e)(1) (delinquency notice to the owner).
   
   That matches the 36 VERIFIED utility-lien rows. See m3.
4. **RVs, who signs the permit:** the advice to ask the Town Clerk and sign if asked is right as far as it goes. But the surrounding sentence gives an RV allowance the code doesn't give (S1).
5. **RVs, "two RVs used on the same day use two user days":** yes. It's the same arithmetic as 8-44(9)a's three-RV example.
6. **Dogs, both texts:** yes.
   - **The codified article:** 7-93(a) requires a permit, and 7-95(3) requires an enclosure on complaint; this stays in force until Ordinance No. 18-2026 takes effect.
   - **Ordinance No. 18:** I read it whole. 7-93(c)(3) drops "Upon complaint", and the ordinance has no permit section. Its effective date is 30 days from publication, which wasn't read.
   - Stating both, with the "ask the Town Clerk" course, is the cautious way. See m5 for a small addition.
7. **Noise between units:** yes. 7-162 makes the property line include the line separating "multiple dwelling units from adjoining units", and the limits are measured along the property line.
8. **ADUs and the state law:** yes. 3.3.4.A as transcribed states no owner-occupancy or occupant rule, and the row says nothing about one. Stating 29-35-402(21)(a)'s reach (read; quoted correctly) with the Planning Department course matches Woodland Park's VERIFIED row.
9. **Keeping both the statute and 7-3(b):** keep both. The statute is the state rule a landlord can rely on. 7-3(b) shows the town has written it into its own procedure, and it is narrower ("If a nuisance is committed by an occupant who is not the owner, and the Town intends to impose liability or a fine on the owner").
10. **Transcribed sections:** yes. See m10 for which passages carry a row's key point alone.

## Findings

### Serious

**S1. RVs and camping: the lease advice lets a tenant's household sleep in an RV two nights a month without a permit, which section 8-44(9) and the town's page don't allow** (`edu-rv-camping-buena-vista`).

- **What the row says:**
  - The lease paragraph: "Your tenant and their guests may camp on the lot, in an RV or a tent, for up to two nights a month; anything longer needs the town's permit before it starts".
  - The title: "Residents and Guests Two Nights a Month, 21 Days a Quarter With the Town's Permit".
- **What the sources say:**
  - 7-201(2) (transcribed) lets residents and invitees camp on private property two nights a month without a permit.
  - 8-44(9) (machine-extracted) is a separate rule for RVs: "Except as provided in this subsection, recreational/camping vehicles shall not be used for dwelling or residential purposes unless within an approved recreational vehicle park". The one exception, (9)a, is 21 user days a quarter, and "A permit from the Town must be obtained after completing an application on a form provided by the Town Clerk." (9)a.1.
  - (9)b deems an RV used for dwelling as soon as pop-outs are out, it is plugged in, or its lights are on.
  - The town's RVs and Camping page: "Anyone can use an RV on their property for 21 user days per calendar quarter, so long as they obtain a free permit from the Town."
  
  The two-night allowance in 7-201(2) therefore covers a tent. For an RV, both 8-44(9) and the town's page call for the permit first.
- **Why it's serious:** the row's own advice would lead a landlord to tell a tenant that two nights in an RV need no permit. That is a citable violation (8-44 is on the 2-99 penalty assessment list), and the row drops 8-44(9)a.1's condition. The two-night text also rests only on the transcription (m10).
- **Fix:**
  1. **Title:** replace "Residents and Guests Two Nights a Month, 21 Days a Quarter With the Town's Permit, Never in the Street" with "Tents Two Nights a Month, RVs and Longer Stays Only With the Town's Permit and Up to 21 Days a Quarter, Never in the Street".
  2. **Lease paragraph:** replace "Your tenant and their guests may camp on the lot, in an RV or a tent, for up to two nights a month; anything longer needs the town's permit before it starts" with "Your tenant and their guests may camp in a tent on the lot for up to two nights a month (section 7-201(2)); anything longer, and any night in an RV or camper, needs the town's permit before it starts (sections 7-201(3), 8-44(9)a)". Keep the rest of the sentence: the parenthesis on who signs, and the 21 user days with each RV counted separately.
  3. **Notes:** add the drafting call "check round 1, S1: 7-201(2)'s two nights are stated for tents; 8-44(9) makes any dwelling use of an RV outside an RV park need the permit, as the town's RVs and Camping page says, so RVs are advised to the permit from the first night."

### Minor

**m1. Taxes: the 704(3) list of places, the county rate in force, and a source for the county's description** (`edu-sales-tax-buena-vista`).

- **The list of places:** the ordinary-lease bullet says the state exemption covers "a natural person who is a permanent resident with a written agreement..." and drops the places the statute names. Chaffee County's VERIFIED row keeps them. Replace "exempts a natural person who is a permanent resident with a written agreement" with "exempts a natural person who is a permanent resident of a hotel, apartment hotel, lodging house, motor hotel, guesthouse, guest ranch, trailer coach, mobile home, auto camp, or trailer court or park with a written agreement".
- **The rate:** Chaffee County's VERIFIED lodging row records the November 2025 ballot question to raise the county lodging tax and tells landlords to "check the rate in force when you file". After "(DR 1003, July 2026)" add "; the county asked voters in November 2025 to raise it, so check the rate in force when you file".
- **The citation:** "the county describes its tax as county-wide, on lodging rented for less than 30 consecutive days" has no Buena Vista citation line. Add one for Chaffee County's Lodging Tax page as saved for the Chaffee County unit (`~/local-corpus-build/CO/chaffee-county/`), READ, with that unit's quote.

**m2. Short-term rentals: where 30 days falls, and "when read"** (`edu-short-term-rental-buena-vista`).

- **What the sources show:**
  - The row speaks of "paid stays of under 30 days".
  - The UDC's own short-term rental definition (16.07.7.2) wasn't read.
  - 3.2.3.I.2 (transcribed) reads "Occupancy of a short-term rental shall not exceed thirty (30) days".
  - Ordinance No. 16-2026's new hotel definition covers stays "for periods of thirty (30) consecutive days or less".
  
  So a stay of exactly 30 days may be a short-term rental under the town's code.
- **Fix:**
  1. In "What it means for a rental", after "would be operating without a license." add "The development code caps a short-term rental's occupancy at thirty days (section 16.03.3.2.3.I.2), so make every long-term lease longer than 30 days."
  2. Replace "The Short-Term Rental page showed most districts with no licenses available when read." with "In December 2026 the Short-Term Rental page showed licenses available only in MU-1 and MU-2."
  3. Add a citation LEAD line: "Buena Vista Municipal Code, Chapter 16, section 16.07.7.2 ('Short-term rental' definition), https://library.municode.com/co/buena_vista/codes/municipal_code?nodeId=CH16UNDECO", with the note "Not read in the 2026-12-18 Chrome session; 3.2.3.I.2 (transcribed) caps occupancy at thirty days."

**m3. Town water: REQUIRED, and the discount's wording** (`edu-town-water-buena-vista`).

- **Rule type:** change CONDITIONAL to REQUIRED (Chrome question 3). Notes: drafting call (1) of the Chrome addendum becomes "REQUIRED (check round 1, m3): 13-81(b), 13-83(d), 13-85, 13-42(c), (g) and 13-103(e)(1) bind the owner whether or not the Renter Agreement is signed".
- **The discount:** 13-81(e) gives the discount to "Residential water service customers sixty (60) years of age and older" with household income at or below 130 percent. Replace "A household 60 or older with income at or below 130 percent of the federal poverty level may apply" with "A customer 60 or older whose household income is at or below 130 percent of the federal poverty level may apply, with the Town Administrator's approval,".

**m4. Outdoor fires: the call before any open fire** (`edu-open-fires-buena-vista`).

- **What the source says:** 7-189 applies to all "open fires within the Town", and 7-182(a) defines those to include campfires and charcoal grills. 7-189(f): "Persons responsible for the open fire have the duty to contact the fire department immediately prior to the fire to determine whether a particular day is a "no burn" day".
- **What the row says:** it ties the call to small and large fires only ("Bigger fires").
- **Fix:**
  1. Move the call out of the "Bigger fires" bullet. Add to the fire pits bullet: "and whoever lights it must call the fire department right before to check whether it's a no-burn day (section 7-189(f))".
  2. In "Bigger fires", drop "and a call to the fire department right before to check for a no-burn day".
  3. **Notes:** fires' Chrome addendum says 7-182 to 7-189 were "seen on screen to match" the ordinance, with no saved text. That's acceptable, since 7-190's history shows only Ordinance No. 01-2024 and the ordinance list shows no later amendment. Say so in the notes.

**m5. Dogs: the fee schedule's section, and peafowl** (`edu-dogs-animals-buena-vista`).

- **The section:** the fee schedule cites 7-97 for farm animal permits, but the codified 7-97 is the free 24-hour special permit; the annual fee is under 7-94. Replace "(... fowl or rabbits $5 each, $30 at most; section 7-97)" with "(... fowl or rabbits $5 each, $30 at most; the schedule cites section 7-97, and section 7-94 sets the permit fee)".
- **Peafowl:** Ordinance No. 18-2026's new definition reads "Rooster means male domestic fowl of the gallinaceous kind, to include peacock and peafowl." After "reenacts the animals and livestock article with the same ban" add "(its definition of roosters includes peacocks and peafowl)".

**m6. Code enforcement: the title's notice clause, and the penalty assessment list** (`edu-code-enforcement-buena-vista`).

- **Title:** 7-3(b) and (d) let notice go to the owner alone, to the occupant with a certified copy to the owner, or by mail and posting. Both owner and tenant must be notified only when the town means to hold the owner liable for an occupant's nuisance. Replace "Notices Go to the Owner and the Tenant With Up to 7 Days to Fix" with "Notices Go to the Owner or Occupant, Both When the Owner Answers for a Tenant's Nuisance, With Up to 7 Days to Fix".
- **The list:** 2-99(a) also lists "(11) Article III of Chapter 7 — Garbage and wildlife protection." Replace "The same list of sections is eligible for penalty assessment notices" with "These sections and Article III of Chapter 7 (garbage and wildlife) are eligible for penalty assessment notices".

**m7. Trash and wildlife: the penalty assessment** (`edu-trash-wildlife-buena-vista`). The row says only 1-72, but 2-99(a)(11) puts Article III on the penalty assessment list. Before "A violation is punishable under the code's general penalty" add "Violations of this article may be handled by a penalty assessment notice, paid within 20 days or else a summons to Municipal Court (section 2-99); otherwise ". Change the notes' drafting call (2) to say so, and add 2-99 to the 1-72 citation line.

**m8. Noise: the penalty rests on a screen view nothing records** (`edu-noise-buena-vista`).

- **What the sources show:** the noise row states 1-72 because Article VII has "no penalty section". That rests on 7-166(b) to 7-168 being "seen on screen", with no text saved. 1-72 applies "Except in cases where a different punishment or penalty is prescribed by specific ordinance".
- **Fix:**
  1. Replace "A violation is punishable under the code's general penalty" with "Where no other penalty is set, a violation is punishable under the code's general penalty".
  2. In the notes, record which sections were seen and not saved.
  3. **Optional:** 7-162's residential district definition names R-1, R-1.5, R-2, R-3 and residential PUDs but not R-1 OT or R-2 OT. The row is faithful to the definition; no change needed.

**m9. Parking: the title narrows the ten-vehicle rule** (`edu-parking-vehicles-buena-vista`). 8-42(b)(4) reaches "any properties in any zone district where a residential use is authorized with a single-family detached home", not only single-family homes. In the title, replace "No More Than Ten Outside at a Single-Family Home" with "No More Than Ten Outside in Residential Districts".

**m10. Four rows' key points rest only on the hand transcription** (`edu-town-water-buena-vista`, `edu-rv-camping-buena-vista`, `edu-household-room-rental-buena-vista`, `edu-accessory-dwelling-buena-vista`).

- **What rests on it alone:**
  - **Water:** the lien in the title (13-83(d)), the empty-home charges (13-81(b), 13-85) and the 30-day delinquency notice to the owner (13-103(e)(1)).
  - **RVs and camping:** 7-200 and 7-201 (the two nights, the resident's application, 21 days a quarter).
  - **Household:** the Household living definition ("Tenancy is arranged on a month-to-month or longer basis").
  - **ADUs:** nearly the whole row (850 square feet, one per principal building, design, site, never sold separately, inference). Only 3.3.4.A.2.d is confirmed by Ordinance No. 12-2025, and 6-125(l) by the machine-extracted STR file.
- **Assessment:** the file's own header says to treat these as read on screen and to "re-read it on Municode before relying on punctuation". I found nothing in them that conflicts with any other source. Table 3.1's rows, 7-190, 7-202, 13-102 and 13-103(c) agree with what other files show.
- **Fix:** at the next Chrome session, look once more at 13-83(d), 13-103(e)(1), 7-201 and 3.3.4.A.2 to 5 on Municode, and record in the decision log that they matched (or correct them). If Municode can't be reached, the rows can still close with the citation lines' "transcribed" marking. Don't hold them open; the text was read on the primary source.

**m11. Notes: drafting calls the Chrome read overtook still read as current.** Several rows' notes keep first-session drafting calls that the Chrome addendum contradicts:
- STR (3): "section 1-72's penalty amounts are on Municode (LEAD) and the row states none";
- water (2): "no lien ... is stated beyond the two statutes";
- snow (1), (2): "the code itself is on Municode (LEAD)"; "the general penalty (1-72) isn't stated";
- dogs (1): "the 20-foot leash is the Dogs page's statement of the code (Municode, LEAD)";
- RVs (1): "sections 7-201, 8-42 to 8-44 on Municode, LEAD";
- code enforcement (1) and (3): the "chapters are on Municode (LEAD)" and "no noise row was drafted";
- fires: "Checker: should the 31-15-401(1)(c) sentence be framed as applying (statutory)".

Add "(overtaken by the Chrome read, below)" after each, so a later reader doesn't take them as the row's basis.

## Notes (no change needed)

- **Property maintenance:** resting on Ordinance No. 20-2023 with the Chapter 18 line as a LEAD is sound. No later ordinance on the town's list amends Article XV. The quotes, effective date and gas amendments (406.6.4, 406.6.5; G2445 and IFGC 621) check against the OCR. The footer differs from the others on purpose.
- **Household:** the SRO definition and standards are quoted from Ordinance No. 07-2022 and cited to it. The codified SRO definition and 3.2.1.L weren't re-read, and the row says so in its notes. No later ordinance on the list amends them (No. 17-2022 amended Table 3.1, now read as codified).
- **Dogs:** 7-122's seven-day "dog owner" definition can literally reach a landlord whose tenant keeps a dog. The row states the definition and gives no advice resting on either reading; fine. Adding "so act on complaints about a tenant's dog" would be optional.
- **STR fire inspection by the Chaffee County Fire Protection District:** the 2027 application packet supports it ("the in-person inspection conducted by the Chaffee County Fire Protection District").
- **Snow:** 7-14(b) is quoted correctly as codified, stopping before "in accordance with the assessment provisions hereinafter set forth". The Street Department page's curb and full-width requests are stated as the page's.
- **Weeds, trash, parking, noise, fires:** each 31-15-401(1)(c) paragraph is the same wording, with 7-3(b) quoted exactly. Each subject is a declared nuisance or nuisance-related: 7-72, 7-1, 8-42(b), 7-163(a), 7-190.
- **No "Exception due to local rule" flag is warranted** for any row (none touches a state silence sentence). I agree with the drafter's "none".
