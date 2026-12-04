# Independent check, round 1 (SOP rule 80): 5 Mesa County rows, 2026-12-03

Checker: fresh agent, did not draft the rows. Read only; no CSV edits. Sources, all from disk: `~/local-corpus-build/CO/mesa-county/pdf/` (Public Health Rule 2018-01-01 infestation, read whole; Public Health Rule 2018-01-02 rubbish, read whole, byte-identical to the `2026-12-03/` copy; Ordinance 15, read whole; LDC 2020 amended 04-23-24, sections listed per row; Table 6-1 p. 6-4 read on the page image); `2026-12-03/SOURCES.txt`; state corpus `crs2026-title-25/-29/-30/-38.txt`; parent rows in `lease-clauses.csv`.

**Result: 1 serious, 9 minor.** Every row keeps to its territory (LDC and Ordinance 15 rows say unincorporated; the two health rules are countywide by 25-1-506(2)(a)(I), read: "all unincorporated areas and ... all municipal corporations within the territorial limits of the county ... but not over the territory of any municipal corporation that maintains its own public health agency"). No row says local law overrides state law; no research or team notes in bodyText or titles. All three LDC rows treat the 2020 code (amended 04-23-24) as current, which matches SOURCES.txt and the county's LDC page ("Land Development Code - 2020 (Amended 04-23-24, PDF)"), and keep the PRO2026-0092 caveat in notes only.

State-law interplay checked:
- 38-12-505(1)(b)(VII), (VIII) (extermination) and (IX) (receptacles) read; both rows state them correctly and put the duty on the landlord. 503(9), 503(10), 504(1), 506(1)-(3), 1004(4) match the infestation row.
- 29-20-111 read whole: (4) "'local government' means a home rule or statutory city, home rule or statutory county, town, territorial charter city, or city and county". Mesa County is covered; the household row's conflict statement is right.
- 29-35-402(21)(b) and 403 read whole: the bar binds only a "subject jurisdiction"; for a county, "the portion of a county that is both within a census designated place with a population of forty thousand or more, as reported in the most recent decennial census, and within a metropolitan planning organization". The row's conclusion that it doesn't reach Mesa County is right (the households inference is in notes).
- 30-15-402(1), (2)(a) and 30-28-124(1)(a), (d) read.

## FINDINGS

### edu-accessory-dwelling-mesa-county: SERIOUS (representative rule narrowed to "owner lives in neither")

Source, LDC 6.04(E)(2)(d): "If the principal dwelling or the accessory dwelling is not occupied by the owner of the parcel or lot on which the accessory dwelling is located, a local property manager or representative shall be required."

The text says "the principal dwelling or the accessory dwelling is not occupied by the owner". Read literally, that is met whenever either dwelling isn't the owner's, so an owner living in the main home and renting the ADU needs a representative. The row states only the narrower reading (owner lives in neither) as fact, and its title and later sentence repeat it, so an owner living on the lot is told no representative is needed. State the text, name the two readings, and give the cautious course.

In `title`, replace:
> Accessory Dwellings: One per Lot, and a Local Representative When You Don't Live There
with:
> Accessory Dwellings: One per Lot, and a Local Representative

Replace:
> - **A local representative when you don't live there.** If the owner of the lot doesn't live in either the main home or the accessory dwelling, a local property manager or representative is required.
with:
> - **A local representative.** If the main home or the accessory dwelling isn't occupied by the owner of the lot, a local property manager or representative is required.

Replace:
> The code doesn't say whether "the home" means the accessory dwelling, the main home or both; the cautious course is to keep a representative in place whenever either is rented.
with:
> The code doesn't say whether a representative is needed only when the owner lives in neither dwelling, or whenever either one isn't the owner's home, even while the owner lives in the other; nor does it say whether "the home" means the accessory dwelling, the main home or both. The cautious course is to keep a representative in place whenever either dwelling is rented, even if you live in the other.

Replace:
> The county doesn't require you to live on the lot; it requires the representative when you don't.
with:
> The county doesn't require you to live on the lot; it requires the representative.

In `notes`, replace:
> 6.04(E)(2)(d) speaks of 'the home' being rented and says 'the property shall not be rented'; which dwelling is meant is not stated, so the cautious course is given.
with:
> 6.04(E)(2)(d) applies 'If the principal dwelling or the accessory dwelling is not occupied by the owner'; read literally that is met whenever either dwelling isn't the owner's, and the narrower reading (owner lives in neither) is not stated, so the row gives both and the cautious course. It also speaks of 'the home' being rented and says 'the property shall not be rented'; which dwelling is meant is not stated.

In `citations-local-CO.csv` (the LDC citation row for this id), in `notes`, replace:
> county-resident representative when the owner lives in neither dwelling.
with:
> county-resident representative when the main home or the accessory dwelling isn't occupied by the owner.

### edu-accessory-dwelling-mesa-county: MINOR (size tier assigns the exact half-acre lot)

Source, 6.04(E)(2)(b): "(1) On parcels or lots less than one half (1/2) acre in size: A maximum of nine hundred (900) square feet is allowed. (2) On parcels or lots greater than one half (1/2) acre but less than one (1) acre in size: A maximum of one thousand two hundred (1,200) square feet is allowed."

The code puts a lot of exactly half an acre in neither tier; the row puts it in the 1,200 tier.

Replace:
> up to 1,200 on a lot from half an acre to under one acre;
with:
> up to 1,200 on a lot of more than half an acre but under one acre;

### edu-accessory-dwelling-mesa-county: MINOR (daily penalty stated narrower than the statute)

Source, C.R.S. 30-28-124(1)(a): "Each day that a violation occurs is deemed a separate offense and the civil penalty continues to accrue until the violation is remedied." LDC 11.03: "Each day that a violation remains uncorrected after receiving notice of the violation from the County shall constitute a separate violation of this LDC."

The row gives only the code's after-notice version, though it cites the statute for the penalty, which counts every day. That understates the exposure.

Replace:
> it may ask a court for a civil penalty of $100 to $2,650 for each violation; each day a violation continues after the county's notice counts separately
with:
> it may ask a court for a civil penalty of $100 to $2,650 for each violation. Under state law each day a violation occurs is a separate offense and the penalty keeps accruing until it's fixed; the code counts each day after the county's notice as a separate violation

### edu-short-term-rental-mesa-county: MINOR (daily penalty stated narrower than the statute)

Same sources as above (30-28-124(1)(a); LDC 11.03).

Replace:
> it may ask a court for a civil penalty of $100 to $2,650 for each violation; each day a violation continues after the county's notice counts separately.
with:
> it may ask a court for a civil penalty of $100 to $2,650 for each violation. Under state law each day a violation occurs is a separate offense and the penalty keeps accruing until it's fixed; the code counts each day after the county's notice as a separate violation.

### edu-infestation-rodent-harborage-mesa-county: MINOR (25-1-516 narrowed: control and act-of-God exception dropped)

Source, C.R.S. 25-1-516(1)(d): "Willfully fail to remove from private property under his or her control at his or her own expense, within forty-eight hours after being ordered to do so by the county or district public health agency, any nuisance, source of filth, or cause of sickness within the jurisdiction and control of the agency whether the person, association, or corporation is the owner, tenant, or occupant of the private property; except that, when the condition is due to an act of God, it shall be removed at public expense". (3): "liable for any expense incurred by health authorities in removing any nuisance".

Replace:
> Willfully breaking a county board of health rule, or willfully not removing a nuisance within 48 hours of the health agency's order, whether you're the owner, tenant or occupant, is a class 2 misdemeanor, and the violator is also liable for the cost of removal (C.R.S. 25-1-516).
with:
> Willfully breaking a county board of health rule, or willfully not removing at your own expense a nuisance from private property under your control within 48 hours of the health agency's order, whether you're the owner, tenant or occupant, is a class 2 misdemeanor, and the violator is also liable for the health authorities' cost of removal. A condition caused by an act of God is removed at public expense (C.R.S. 25-1-516).

### edu-infestation-rodent-harborage-mesa-county: MINOR (statutes cited in the body have no citation rows)

The body cites C.R.S. 25-1-506(2)(a)(I), 25-1-516, 25-1-518(3), 38-12-505(1)(b)(VII) and (VIII), 38-12-503(9) and (10), 38-12-504(1), 38-12-506, 38-12-1001 to 38-12-1007 and 38-12-1004(4); the only citation row is the health rule.

In `citations-local-CO.csv`, add:
> edu-infestation-rodent-harborage-mesa-county,LANDLORD_EDUCATION,08077,C.R.S. 25-1-506(2)(a)(I); 25-1-516; 25-1-518(3); 38-12-503(9) and (10); 38-12-504(1); 38-12-505(1)(b)(VII) and (VIII); 38-12-506; 38-12-1001 to 38-12-1007,READ,NEEDS_REVIEW,,2026-12-03,,"Read 2026-12-03 (2026 C.R.S.). Area of a county health rule; class 2 misdemeanor; cost recovery; landlord's extermination duty; waiver void; single-family exception; tenant misconduct; tenant duties; bed bug part."

### edu-rubbish-mesa-county: MINOR (25-1-516 narrowed: control and act-of-God exception dropped)

Same source as the infestation finding.

Replace:
> Willfully breaking a county board of health rule, or willfully not removing a nuisance within 48 hours of the health agency's order, whether you're the owner, tenant or occupant, is a class 2 misdemeanor, and the violator is also liable for the cost of removal (C.R.S. 25-1-516).
with:
> Willfully breaking a county board of health rule, or willfully not removing at your own expense a nuisance from private property under your control within 48 hours of the health agency's order, whether you're the owner, tenant or occupant, is a class 2 misdemeanor, and the violator is also liable for the health authorities' cost of removal. A condition caused by an act of God is removed at public expense (C.R.S. 25-1-516).

### edu-rubbish-mesa-county: MINOR (disposal "only" drops the incinerator exception; notice wording wider than 4.1/4.2.3)

Source, Ord. 15 § 3.4: "Rubbish must be disposed of only by depositing the same in or at an approved disposal site. Papers, and other combustibles, but excluding wet rubbish, may be burned in incinerators in conformity with the regulations of the State Department of Health and Mesa County."

Replace:
> - Dispose of it only at an approved disposal site; county trash cans on streets, in parks and at public buildings may not be used (section 3.4).
with:
> - Dispose of it only at an approved disposal site, except that papers and other dry combustibles may be burned in an incinerator that meets state and county health rules; county trash cans on streets, in parks and at public buildings may not be used (section 3.4).

Source, § 4.1: the notice to cure goes "to the violator"; § 4.2.3: "A notice of violation may be personally served by the Code Compliance Officer or sent via first class mail to the owner's mailing address as listed in the records of the Mesa County Assessor's Office and to the mailing address of the property in question". "Mails its notices to you" is wider: the notice to cure goes to the violator (who may be the tenant), and the notice of violation may be served in person and also goes to the property.

Replace:
> But the county mails its notices to you, and any cleanup bill becomes a lien on your land.
with:
> But a notice of violation may be mailed to you at your address in the assessor's records, and any cleanup bill becomes a lien on your land.

### edu-rubbish-mesa-county: MINOR (C.R.S. 30-15-402 cited in the body has no citation row)

The body's last Ordinance 15 paragraph cites C.R.S. 30-15-402 (civil infraction, up to $1,000, $10 surcharge); the citation rows for this id don't list it.

In `citations-local-CO.csv`, add:
> edu-rubbish-mesa-county,LANDLORD_EDUCATION,08077,C.R.S. 30-15-402(1) and (2)(a),READ,NEEDS_REVIEW,,2026-12-03,,"Read 2026-12-03 (2026 C.R.S.; (1) amended by HB 26-1239, effective Aug. 12, 2026). Violation of a county ordinance adopted under part 4 is a civil infraction, fine up to $1,000 per violation, plus a $10 surcharge."

### edu-household-definition-mesa-county: MINOR (LDC 11.02(A) cited in the body has no citation row)

The body cites "section 11.02(A)"; the LDC citation row lists 1.03, 12.01, 12.03 and Table 6-1 only.

In `citations-local-CO.csv`, in `citation` (the LDC row for this id), replace:
> Mesa County Land Development Code (2020, amended Apr. 23, 2024) 1.03, 12.01 (Dwelling Unit, Duplex, Household, Multi Family), 12.03, Table 6-1
with:
> Mesa County Land Development Code (2020, amended Apr. 23, 2024) 1.03, 11.02(A), 12.01 (Dwelling Unit, Duplex, Household, Multi Family), 12.03, Table 6-1

## OK

- No row is fully clean; every row has at least one finding above. What checked out, by row:
- `edu-infestation-rodent-harborage-mesa-county`: 4.01-4.06 and 3.02 quotes and paraphrases match; area from 25-1-506(2)(a)(I) right; 38-12-505(1)(b)(VII), (VIII), 503(9) (with the domestic violence exception), 503(10), 504(1), 506(1)-(3), 1004(4) right; 2.04 correctly described as drawn from 25-1-518(3); sections V and VI right; tells the landlord to follow the state duty and doesn't say the county rule is void.
- `edu-rubbish-mesa-county`: Ord. 15 1.6, 2.7-2.10, 3.1-3.3, 3.6, 4.1-4.3, 5, 6.1-6.3 match (5 percent, 30 days, 10 percent, lien priority, tax sale); health rule 2018-01-02 4.01-4.06 match the page text; container duty from 38-12-505(1)(b)(IX) right; 30-15-402 fine and surcharge right.
- `edu-short-term-rental-mesa-county`: 6.02(BB)(1)-(11) match; Table 6-1 checked on the page image (A in AFT/AF35, RSFR, URR, RSFE, RSF-1 to RSF-4, RMF-5 to RMF-24 and R-O; blank elsewhere); 4.16(B) owner or authorized agent; 11.02(A), 11.04, 11.06(A) right; under-30-days scope consistent with 12.03(B)(1) and 12.05(E)(1).
- `edu-accessory-dwelling-mesa-county`: 6.04(E)(1), (2)(a), (c), (e)-(h), 2.03(A)(2) right; 29-35 conclusion right.
- `edu-household-definition-mesa-county`: Dwelling Unit and Household definitions quoted correctly; 29-20-111(3) and (4) reach a statutory county; the row says the state rule controls without calling the local rule void beyond the statute's words.
