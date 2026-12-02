# [Local law] Independent check, round 2: Denver pilot-miss rows (2026-12-02)

Reviewer: a fresh Claude Code agent. It read the sources itself and did not rely on the rows, the round 1 file or the fix record.
Scope: the 17 rows listed in `drafts/denver-misses-2026-12-02.csv`, as they now stand in `local-clauses-CO.csv` (after the round 1 fixes).

## Sources read

- **C.R.S. (2026):** 24-34-502(1)(l) to (r), (1.5), (1.7), (1.8) (`crs2026-title-24.txt`); 18-18-406(3)(a)(I), (II) and 18-18-406.6 (`crs2026-title-18.txt`); 29-4-1201(6), 1202(1), (2), 1203(1), (2), 1205, 1207 (`crs2026-title-29.txt`); 38-33-112 (`crs2026-title-38.txt`).
- **Code export** (`denver-fixed.txt`): 28-95 (whole, including (b)(1) to (5)), 28-115.5(d) wording, 27-28, 27-30, 27-243, 27-244 (whole), 27-245, 27-246, 54-419 (whole).
- **CB26-0561** filed bill: text layer whole, and page images 3 to 6 for what is struck and underlined (27-46(17) to (20), 27-47(a), (b), (h), 27-48, 27-49(a) to (d), 27-50, 27-50.5(a)).
- **CB26-0328** amended 6/29/2026: text layer of sections 1 and 2 whole, page images 1 to 5 (1-13(b), 1-14(a) to (e)).
- **Ord. 2025-0854**: page images 4 and 5 (10-139 definitions, 10-140(a) to (e) and the factor list).
- **2025 Denver Energy Code** master redline (text layer): C202 (emergency equipment replacement, Group R, residential building), C503.3.2, C503.3.3, C503.4.1.
- **State parents** in `lease-clauses.csv`: edu-fair-housing-co, edu-identity-change-notice-co, edu-cannabis-co, edu-towing-co, edu-substandard-property-receivership-co, edu-rent-control-co.
- **Citations** in `citations-local-CO.csv` for all 17 clause ids.

## Round 1's serious findings, re-read

**Finding 1, `edu-housing-discrimination-denver` (source of income compared with state law): fixed correctly.**
- 24-34-502(1.5)(a): "Subsections (1)(l) to (1)(p) of this section do not apply to a landlord with three or fewer units of housing for rent or lease." Those subsections are the source-of-income practices.
- 28-95(b)(5): the source-of-income rule "shall not apply where a person owns and makes available for renting, subrenting, leasing, or subleasing only a single unit or where the use of a particular type of assistance is prohibited by any applicable federal, state or city law or regulation or pre-existing program requirement."
- The row now says the city's exception is the narrower one, and that a landlord with two or three units is outside the state rule but bound by the city's. Both are right.
- New voucher sentence. 24-34-502(1.7): "if a landlord owns five or fewer single family rental homes and no more than five total rental units including any single family homes, the landlord is not required to accept federal housing choice vouchers for any of those five single family homes." The row matches it, including the five-units-in-all condition. 28-95 has no matching exception; only the single-unit exception overlaps, for an owner of one home. The sentence is accurate and keeps the state's condition.
- The owner-occupied two-unit comparison matches 28-95(b)(2). The citation row for C.R.S. 24-34-502 is present.

**Findings 2 and 3, `edu-sale-preservation-notices-denver` (two notices; coverage): fixed correctly.**
- **Two notices.** On the page 3 image, 27-47(a)(1) and (2) read "~~One (1) year's~~ Two (2) years'" and "~~One (1) year's~~ Six (6) months'". Each covers the contract's expiration, the restrictions' expiration and the intent to opt out. 27-49(a)(1) and (2) (page 5, all underlined) say the same for local projects, without the opt-out. The row now gives two notices, at two years and at six months, plus the 90-day sale notice (27-47(a)(3), 27-49(a)(3)).
- **Coverage.** 27-46(12) defines federal financial assistance and includes project-based Section 8 and IRC section 42. 27-46(16) defines local financial assistance: city subsidies, DURA, the State of Colorado, CHFA, city or CHFA bonds, and LIHTC administered by CHFA.
- **The fix agent's change on coverage is right.** On the page 3 image, the sentence "Mobile home parks and accessory dwelling units are excluded" is underlined in 27-46(17), the local preservation project definition only. 27-46(13), the federal definition, has no such exclusion. Scoping the exclusion to state or local assistance follows the text.
- **Exemptions.** The long-term affordability exemptions in 27-47(h) and 27-49(d), and the definition in 27-46(l), are all struck (page 3, 5 and 6 images). The row rightly states no such exemption.
- **Sale bar.** The 90-day bar on selling in 27-49(b) is not struck, and the bar on no-cause eviction in 27-49(c) now reads "shall not". Both match the row.
- **Fine.** 27-48 is headed "Federal preservation projects—Civil fines". The fine is measured "up to full replacement costs of each project-based section 8 housing unit lost". The row matches.
- **Market-rate rule.** 27-50.5 (all underlined) gives the 21 days, the notice contents, the tenant notice, the bar on no-cause eviction and the 10/10/14/14/90/120-day timetable, all as in the row.
- **State paragraph.** It matches 29-4-1202(1), 1203(1), 1205(2)(c) (certificate of occupancy within 30 years) and 1207 (December 31, 2029).

Two minor points in this row remain; see findings 2 and 3 below.

## The five fixes the fix agent changed from round 1's wording

1. **Sale coverage** (mobile home and ADU exclusion scoped to state or local assistance): correct, as above.
2. **Towing signs** ("every sign under this rule, at the spaces or the entrance"): correct reading of 54-419(d)(3). The text says "any sign shall ... be displayed not less than six (6) feet above grade and not more than three (3) feet from any entrance". The sentence is now accurate, but the "ask the city" pointer covers only one of the tensions it creates; see finding 5 (minor).
3. **Marijuana penalty caps:** the plant-limit half is correct. The extraction half isn't: it overlooks CB26-0328's new class 4 catch-all for chapter 38 offenses. See finding 1 (serious).
4. **Neglected-property factor list** (historic property left out): correct. On the page 5 image of Ord. 2025-0854, factor (6), "Historic property that is not being preserved in accordance with chapter 30 of the Code", is struck. Factors (1) to (5), (7) and (8) are underlined and match the row, including vacant land and "other relevant factors". One minor point in another bullet; see finding 4.
5. **Income-restricted units** ("having a direct family member displaced"): correct. 27-243(h) says "have a direct family member that was displaced from Denver between 1939—2000", and 27-244(b)(1)(iii) says "a direct family member was displaced". "Descended from" would have been narrower. One minor point in the same sentence; see finding 6.

The other round 1 fixes were spot-read and match their sources:
- 27-28(3), "if entry for repair has been granted";
- 28-115.5(d), "actual, verifiable damages";
- the C503.3.2, C503.3.3 and C503.4.1 exception split: only C503.3.3 and C503.4.1 except emergency equipment replacement;
- the equipment title, since Group R-2 isn't a "residential building" under C202.

## Findings

### 1. `edu-marijuana-plant-limit-denver`: serious (the extraction penalty is likely wrong)

**What's wrong.**
- The row says the extraction rule (38-177) falls under the general penalty in 1-13, because 1-14 doesn't list it. It also opens with "Violations are criminal offenses with a fine of up to $999, jail of up to 300 days, or both", which covers both rules.
- CB26-0328 adds a new class 4 offense (underlined on the page 5 image). It has a catch-all, 1-14(d)(2)(mm), for "any other municipal offense listed in Chapter 38 of this Code for which there is no state offense that prohibits the same or identical conduct". Its maximum is $300 and 10 days.
- Section 38-177 is in chapter 38. The general penalty in 1-13(b) applies only "if no definite fine or penalty is provided ... and except as otherwise provided in section 1-14".
- The state's extraction crime (C.R.S. 18-18-406.6) is narrower than 38-177. It reaches only knowing manufacture, or knowingly allowing manufacture, "using an inherently hazardous substance", and it excludes alcohol and ethanol. So much of what 38-177 bans has no matching state offense, which would make it class 4.
- The row therefore states a penalty up to about three times the class 4 fine and 30 times its jail term, and it cites the wrong provision. For conduct that is also the state crime, such as butane extraction, the 1-13(b) general penalty with its same-conduct cap may still apply. Which class governs that overlap isn't settled by the text.

**Source.**
- CB26-0328 (amended 6/29/2026), 1-14(d)(1): "Any person convicted of a class 4 offense may, for each offense, be fined in a sum not more than three hundred dollars ($300.00) or jailed not to exceed ten (10) days, or both so fined and jailed. However, if the maximum sentence allowed under state law for a petty offense ... is lower ..., then the maximum sentence for a class 4 offense is the maximum sentence allowed under state law for a petty offense ..."
- 1-14(d)(2)(mm): "Any other municipal offense listed in Chapter 38 of this Code for which there is no state offense that prohibits the same or identical conduct, unless designated as a different level offense in this Code."
- 1-13(b): "If no definite fine or penalty is provided for a violation and except as otherwise provided in section 1-14, ..."
- C.R.S. 18-18-406.6(2), (4): "... knowingly allow marijuana concentrate to be manufactured on the premises using an inherently hazardous substance"; "'inherently hazardous substance' means any liquid chemical, compressed gas, or commercial product that has a flash point at or lower than thirty-eight degrees celsius ..., including butane, propane, and diethyl ether and excluding all forms of alcohol and ethanol."

**Fix (bodyText).**
- Old: `Violations are criminal offenses with a fine of up to $999, jail of up to 300 days, or both. Under 2026 amendments, breaking the plant limit is a class 2 offense, whose maximum drops to the state's maximum for a class 1 misdemeanor if that is lower (section 1-14(b)); the extraction rule falls under the city's general penalty, which can't exceed what state law allows for the same conduct (section 1-13(b)).`
- New: `Violations are criminal offenses. Under 2026 amendments, breaking the plant limit is a class 2 offense: a fine of up to $999, jail of up to 300 days, or both, dropping to the state's maximum for a class 1 misdemeanor if that is lower (section 1-14(b)). Breaking the extraction rule is a class 4 offense where no state crime covers the same conduct: a fine of up to $300, jail of up to 10 days, or both, dropping to the state's maximum for a petty offense if that is lower (section 1-14(d)). Where the same conduct is also a state crime, such as extraction with butane or another flammable solvent, the city's general penalty applies instead: a fine of up to $999, jail of up to 300 days, or both, never more than state law allows for that conduct (section 1-13(b)).`

**Fix (citations).** In the CB26-0328 citation row for this clause:
- Old: `§§ 1, 2 amending D.R.M.C. §§ 1-13(b), 1-14(b)`
- New: `§§ 1, 2 amending D.R.M.C. §§ 1-13(b), 1-14(b), (d)`

Also add C.R.S. § 18-18-406.6 as a citation row, READ, for this clause.

**For the notes, not the row:** CB26-0328's signed text and effective date are still unseen, as the fix record says. Confirm them before this row goes VERIFIED.

### 2. `edu-sale-preservation-notices-denver`: minor (the market-rate test is in the present tense)

**What's wrong.** The row says the market-rate rule covers a property that "receives no federal or local financial assistance". The ordinance says "has not received". A building that received assistance in the past but no longer does is outside the city rule, and the row would wrongly bring it in.

**Source.** 27-46(18) (underlined, page 3 image): "A multifamily residential or mixed-use property consisting of fifteen (15) or more units that has not received federal or local financial assistance, does not have existing affordability restrictions on the property, and is at least 30 years old."

**Fix.**
- Old: `This covers a property with 15 or more units that receives no federal or local financial assistance, has no affordability restrictions and is at least 30 years old;`
- New: `This covers an apartment or mixed-use property with 15 or more units that has never received federal or local financial assistance, has no affordability restrictions and is at least 30 years old;`

### 3. `edu-sale-preservation-notices-denver`: minor (the notice-standards sentence is too wide)

**What's wrong.** "The notices must meet the city's notice standards" follows both kinds of project. The city's standards rule is in 27-49(b), for local projects only. For federal projects, 27-47(b) instead lists what the notices must say.

**Source.**
- 27-49(b): "The notices required by subsection (a) shall meet standards developed by HOST."
- 27-47(b) as amended (page 4 image): "Notices required by subsection (a) above shall specify: (1) Whether the owner or intended buyer is involved in negotiations with HUD regarding an extension of affordability restrictions; (2) For a sale, the intended date of sale or transfer; and (3) The expiration date of affordability restrictions."

**Fix.**
- Old: `The notices must meet the city's notice standards.`
- New: `For a federally assisted project, the notices must say whether the owner or intended buyer is negotiating with HUD to extend the restrictions, when the restrictions expire and, for a sale, the intended date of sale; for a state or locally assisted project, they must meet the city's notice standards.`

### 4. `edu-neglected-derelict-property-denver`: minor (the boarded-up test belongs to a building)

**What's wrong.** The second bullet reads as if the property itself must be unoccupied and boarded up. Under the amended 10-140(b), it is a building on the property that is not lawfully occupied and is boarded up. Construction activity is shown on the property.

**Source.** Ord. 2025-0854, 10-140(b) (page 4 image, underlined): "A building on the property is not lawfully occupied for any three (3) consecutive months, is wholly or partially boarded up, and the property does not show evidence of substantial and ongoing construction activity".

**Fix.**
- Old: `- it hasn't been lawfully occupied for any three months in a row, is wholly or partly boarded up, and shows no substantial, ongoing construction;`
- New: `- a building on it hasn't been lawfully occupied for any three months in a row and is wholly or partly boarded up, and the property shows no substantial, ongoing construction;`

### 5. `edu-towing-private-lots-denver`: minor (the "ask the city" pointer is too narrow)

**What's wrong.** The fixed sentence now follows the 2006 text: every sign under the rule must be six feet above grade and within three feet of an entrance. Read literally, that also clashes with:
- the signs "at the head of the parking spaces";
- the entrance sign's "eye level";
- the entrance sign's "not less than ten (10) feet from each entrance".

The row sends only the ten-foot clash to the city, so a landlord could take the three-foot rule as settled for the signs at the spaces.

**Source.** 54-419(d)(3): signs "posted at the head of the parking spaces"; the entrance signs "at eye level and not less than ten (10) feet from each entrance"; and "On and after July 1, 2006, ... any sign shall ... be displayed not less than six (6) feet above grade and not more than three (3) feet from any entrance to the private parking area".

**Fix.**
- Old: `Since 2006, every sign under this rule, at the spaces or the entrance, must also be at least six feet above the ground and "not more than three feet" from any entrance, while the entrance sign is also placed "not less than ten feet" from each entrance, so ask the city how it applies these together.`
- New: `Since 2006, every sign under this rule, at the spaces or the entrance, must also be at least six feet above the ground and "not more than three feet" from any entrance. Read literally, that is hard to square with signs at the head of the spaces, with "eye level", and with the entrance sign's placement "not less than ten feet" from each entrance, so ask the city how it applies these together.`

### 6. `edu-income-restricted-units-denver`: minor (the "displaced" category has a date)

**What's wrong.** The first category of eligible household is people displaced from a Denver residence "any time after the year 2000". The row says only "displaced".

**Source.**
- 27-243(h): "(i) were displaced from their residence in Denver any time after the year 2000, are vulnerable to displacement from their residence in Denver, or have a direct family member that was displaced from Denver between 1939—2000".
- 27-244(b)(1) says the same.

**Fix.**
- Old: `households the city has certified as displaced, as vulnerable to displacement or as having a direct family member displaced from Denver between 1939 and 2000,`
- New: `households the city has certified as displaced from a Denver home after 2000, as vulnerable to displacement from Denver or as having a direct family member displaced from Denver between 1939 and 2000,`

## Checked and found sound

- **`edu-housing-discrimination-denver`:** apart from the re-read above, 28-95(a)(1) to (8) and (b)(1) to (5) match the bullets and the exceptions. The ad bullet's "family status" is in 28-95(a)(5)'s list.
- **`edu-equipment-replacement-denver`:**
  - the title and the commercial or residential split (C202);
  - the furnace rule and its one exception (C503.3.2);
  - the emergency, boiler, PTAC/VTAC and heat pump exceptions (C503.3.3, C503.4.1);
  - the closing sentence on the emergency exception.
- **`edu-housing-standards-denver`:** the 27-28 placard, relocation and lien text, including the restored entry-for-repair condition.
- **`edu-vacating-building-notice-denver`:** 27-30(1) to (3). The "separate 90-day notice" for condominium conversion still exists in state law (C.R.S. 38-33-112(3)).
- **State parents:** no row contradicts its parent.
  - The fair-housing row adds to edu-fair-housing-co. The parent says a city "may add classes of its own".
  - The sale row's state paragraph matches C.R.S. part 12 of article 4 of title 29 and edu-identity-change-notice-co.
  - The towing row's summary of the state signs follows edu-towing-co.
  - The marijuana row's 12-plant rule matches 18-18-406(3)(a)(II)(A), (B). Its "for the courts" question is real: the state test is whether local law "expressly permits" more than 12, and 38-178(c) is written as a cap.
  - The income-restricted row's closing paragraph matches edu-rent-control-co and C.R.S. 29-20-104(1)(e.5).
- **Repealed text:** nothing struck in CB26-0561, CB26-0328 or Ord. 2025-0854 is stated as current. That includes 27-47(h), 27-49(d), 27-46(l), the old class 2 offense with no fine, and factor (6).
- **Format:** no research words, row ids or rule numbers of ours appear in any bodyText or title, and no title names the city.
- **Citations:** every section the rows rely on has a citation row with its clause_id, except the two added under finding 1 (1-14(d) and C.R.S. 18-18-406.6).
  - Passing cross-references aren't separately cited, which is minor: 27-240 in the rental-license row; 27-195(a) and 27-203 in the housing-standards row; 10-140 in the utilities row.
  - Each of those sections is cited under its own row.

## Result

One serious error:
- `edu-marijuana-plant-limit-denver`: the extraction rule's penalty overlooks the new class 4 catch-all in 1-14(d)(2)(mm) for chapter 38 offenses (finding 1).

Five minor findings (2 to 6).

Round 1's three serious errors are fixed correctly. So are the fix agent's changes on sale coverage, the neglected-property factors and income-restricted units, and the towing change as far as it goes. A round 3 should re-read finding 1 against CB26-0328 pages 1 to 5.
