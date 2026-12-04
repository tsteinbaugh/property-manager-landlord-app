# Independent check, round 2 (SOP rule 80): 15 Pueblo rows, 2026-12-04

Checker: a fresh agent that drafted none of the rows and didn't run round 1. Read only: no CSV edits, nothing fetched. Sources, all from disk:
- `~/local-corpus-build/CO/pueblo/code-2026-12-03/derived/columns.txt` (printed section by section with `tools/sc.py`), and `derived/ocr-joined.txt` for scanned page 813 (12-3-13 to 12-3-23). Sections read whole: 1-2-1; 1-2-4; 1-2-7; 1-1-5(18); 4-1-2(m); 4-1-9; 4-1-11; 4-1-20; 4-1-21; 4-1-26 (and the 4-1 headings); 4-7-1; 4-7-2; 4-8-1 to 4-8-9; 4-9-1 to 4-9-11; 4-13-1; 4-13-2 (searched in full for the 203, 401.3, 403 and 404.2 amendments); 4-13-3; 4-13-4; 4-13-5(h); 7-1-1 to 7-1-3; 7-3-1; 7-3-5; 7-3-16; 7-3-39 to 7-3-44; 7-4-1 to 7-4-5; 7-6-3; 7-6-5; 7-6-7 to 7-6-12; 9-1-2; 9-5-1 to 9-5-9; 9-13-3; 9-13-6; 9-13-12; 11-1-103; 11-1-201; 11-1-405; 11-1-607(a) to (c); 11-4-1(1), (7); 11-4-9; 11-4-20; 11-4-31 to 11-4-33; 11-4-43; 11-9-1; 11-9-2; 11-9-7 to 11-9-9; 12-3-14 to 12-3-16, 12-3-21 to 12-3-23, 12-3-28 to 12-3-30 (OCR); 12-11-9; 14-4-21(16); 14-4-61; 14-4-76(15); 14-4-85(g); 14-9-1; 14-9-3 to 14-9-9; 14-9-11; 14-9-13; 16-6-21; 16-12-11; 17-2-2(20); 17-4-10; 17-4-27; 17-4-28; 17-7-3; 17-15-1 to 17-15-5; 17-15-20; 17-15-30 to 17-15-34. The whole column copy was searched for any residential plant count (none).
- State corpus (2026 C.R.S., `~/local-corpus-build/CO/_state/statutes/`): 6-1-737(4), (4.5); 18-18-406(3)(a); 25-1.5-106(8.5)(a.5)(I), (8.6)(a)(I.5); 25-14-203(4.5), (7), (16); 25-14-204(1)(p), (u), (ff); 25-14-205(1); 25-14-207(2)(a); 30-11-107.5(1); 31-15-401(1)(c), (d); 31-15-402; 38-12-503(10); 38-12-505(1)(b)(IX); 38-12-506.
- Library rows: `edu-nuisance-co`, `edu-no-recycling-notice-rule-co`, `edu-maintenance-duty-shift-co`, `edu-cannabis-co`, `edu-rent-tax-co`, `edu-municipal-utility-lien-co`, `edu-no-landlord-registration-rule-co`, `edu-security-devices-co`.
- Round 1's report (`check-pueblo-2026-12-04-r1.md`); the decision log's "Pueblo: rows drafted", "Pueblo rows: round 1" and "Pattern check pending: trash service and the lease"; the 57 Pueblo citation rows in `citations-local-CO.csv`.

**Result: 1 serious and 2 minor findings in 3 rows (5 text replacements, 3 citation rows added); 12 rows OK.**

- **Round 1's fixes** are all in the rows as written, and each one matches its section. One of them caused a new error: the smoking row now says apartment and condominium meeting rooms are exempt during private functions. The city does exempt them, but the state Clean Indoor Air Act doesn't (serious, below).
- **The trash targeted fix** (6-1-737(4)(f), "for the courts" on billing collection as a utility) matches 6-1-737(4)(a) and (f) as printed. "Utilities" isn't defined there, so leaving it to the courts is right. Its sentence on 38-12-506 drops most of that section's conditions, and the row has no citation for 6-1-737 (minor, below).
- **Quotes** match the column copy, and the OCR for 12-3-14, in every row.
- **No row says local law overrides state law**, apart from the smoking point below. No title or bodyText has research or team notes, process words, rule numbers or row ids. A search for "row", "round", "corpus", "research", "citation", "verified", row ids and brackets found none.
- **Penalties:** I checked each one against its chapter's own penalty section again: 1-2-1(b), (e); 11-1-103(b), (c); 4-8-8 (Class 1, $25 per count); 4-9-9 (Class 1, strict liability); 7-3-16 ($1,000, $50); 7-4-5 ($50 to $1,000, $25); 7-6-12 (Class 2, each day); 9-13-12; 11-1-201(b); 11-1-405(c); 11-4-20; 11-9-8(a) (Class 2); 14-9-13; 17-7-3(b), (c), (f); 17-15-20(5), (13); 17-15-32. All of them hold. 11-1-103's D.A.R.E. surcharge ($5, 11-1-201) and Keep Pueblo Beautiful surcharge ($25, 11-1-607) aren't stated. The noise row states neither as a fine, so nothing it says is wrong.
- **Snow:** the 12-3-21(b) "agent" definition says it applies to "Sections 12-3-1 through 12-3-15". 12-3-14 doesn't use the word "agent", so it doesn't change who clears the sidewalk. The drafter's reading stands.
- **Home grow:** the code sets no residential plant count. 17-15-20(2)(b)'s "ten (10) square feet per doctor recommended marijuana plant" only caps a caregiver's variance, so "appears to be available" is the right hedge on the 24-plant exception.

## FINDINGS

### edu-smoking-common-areas-pueblo: SERIOUS (round 1's meeting-room exemption is one the state Act doesn't allow; the state's wider smoking definition and the owner's 7-6-10(e) duty missing)

Source, P.M.C. 7-6-8(a): "the following areas shall be exempt from the provisions of this Chapter: ... (4) Restaurants; attached bars; freestanding bars; apartment, condominium, hotel and motel conference or meeting rooms; and public and private assembly rooms, when these places are being used for private functions".

Source, C.R.S. 25-14-204(1): "Except as provided in section 25-14-205, smoking is not permitted and a person shall not smoke in any indoor area, including: ... (p) Restrooms, lobbies, hallways, and other common areas in public and private buildings, condominiums, and other multiple-unit residential facilities; ... (ff) The entryways of all buildings and facilities listed in subsections (1)(a) to (1)(ee) of this section."

Source, C.R.S. 25-14-205(1): its exceptions are private homes and residences, limousines, retail tobacco businesses, cigar-tobacco bars, outdoor areas of businesses, certain farm buildings and licensed marijuana hospitality premises. None covers a private function in a residential building's common rooms.

Source, C.R.S. 25-14-207(2)(a)(I): "a local authority may not adopt a local regulation of smoking that is less stringent than the provisions of this part 2."

Source, C.R.S. 25-14-203(16): "'Smoking' means inhaling, exhaling, burning, or carrying any lighted or heated cigar, cigarette, or pipe or any other lighted or heated tobacco or plant product intended for inhalation, including marijuana, whether natural or synthetic, in any manner or in any form. 'Smoking' also includes the use of an ESD." (ESD, an electronic smoking device, is defined in (4.5).) The city's 7-6-3(17) covers only "any lighted cigar, cigarette, pipe, weed, plant or other combustible substance".

Source, C.R.S. 25-14-203(7) and 207(2)(a)(II)(B): an entryway's radius must be at least 25 feet, but "A local regulation that was adopted by a local authority before January 1, 2019, and that specifies a radius of less than twenty-five feet for the area included within an entryway remains valid and must be given effect after July 1, 2019." Pueblo's 7-6-7 dates from Ord. No. 6921 (2002), so the row's 20 feet stands.

As round 1 worded it, the row tells a landlord that smoking at a private party in the building's meeting room is allowed. Where the state forbids what the city allows, the row has to say the state rule controls. Its closing sentence also leaves vaping looking unregulated in common areas, because it quotes the city's narrower definition and doesn't say the state's is wider.

Replace:
> An apartment or condominium building's conference or meeting rooms are also exempt while used for private functions (section 7-6-8(a)(4)).
with:
> The city's chapter also exempts an apartment or condominium building's conference or meeting rooms while used for private functions (section 7-6-8(a)(4)), but Colorado's Clean Indoor Air Act has no such exception for the common areas of a multiple-unit residential building, so the state ban still applies there (C.R.S. 25-14-204(1)(p), 25-14-205(1)).

Replace:
> Colorado's Clean Indoor Air Act also bans smoking in the common areas of multiple-unit residential buildings (C.R.S. 25-14-204(1)(p)).
with:
> Colorado's Clean Indoor Air Act also bans smoking in the common areas of multiple-unit residential buildings and at their entryways, and it defines smoking more widely than the city does: heated as well as lighted tobacco or plant products, marijuana included, and the use of an electronic smoking device (vaping) (C.R.S. 25-14-203(4.5), (16), 25-14-204(1)(p), (ff)). So vaping is banned in those common areas too. The city's 20 feet, adopted before 2019, stays the entryway distance in Pueblo (C.R.S. 25-14-207(2)(a)(II)(B)).

Source, P.M.C. 7-6-10(e): "An owner, manager, operator or employee of an establishment regulated by this Chapter shall inform persons violating this Chapter of the appropriate provisions thereof and request their compliance." A landlord controlling common areas the chapter covers has this duty, and 7-6-12(a) makes failing to comply with any provision a Class 2 offense.

Replace:
> and ashtrays must be removed from those areas (section 7-6-9).
with:
> and ashtrays must be removed from those areas (section 7-6-9). The owner or manager must also tell anyone smoking where it is banned about the rule and ask them to comply (section 7-6-10(e)).

In `citations-local-CO.csv`, add:
> edu-smoking-common-areas-pueblo,LANDLORD_EDUCATION,0862000,"C.R.S. 25-14-203(4.5), (7), (16), 25-14-204(1)(p), (ff), 25-14-205(1), 25-14-207(2)(a) (Clean Indoor Air Act: definitions; common areas and entryways; exceptions; local regulation)",READ,NEEDS_REVIEW,,2026-12-04,,"Read 2026-12-04 in the 2026 C.R.S. title 25 (state corpus). Smoking includes heated products, marijuana and ESD use (203(16)); ESD defined (203(4.5)); entryway radius at least 25 feet unless a local rule adopted before January 1, 2019 set less, which stays valid (203(7), 207(2)(a)(II)(B)); common areas of multiple-unit residential facilities and their entryways (204(1)(p), (ff)); the exceptions have none for private functions in residential common areas (205(1)); local rules may not be less stringent (207(2)(a)(I))."

In `citations-local-CO.csv`, add:
> edu-smoking-common-areas-pueblo,LANDLORD_EDUCATION,0862000,Pueblo Municipal Code § 7-6-10 (enforcement),READ,NEEDS_REVIEW,,2026-12-04,,"Read whole 2026-12-04. Enforced by the Health Department; an owner, manager, operator or employee of a regulated establishment shall inform persons violating the chapter and request their compliance (e)."

### edu-trash-collection-pueblo: MINOR (38-12-506's conditions shortened to two; no citation row for C.R.S. 6-1-737)

Source, C.R.S. 38-12-506: "(1) For a single-family residence premises for which a landlord does not receive a subsidy from any governmental source, a landlord and tenant may agree in writing that the tenant is to perform specific repairs, maintenance tasks, alterations, and remodeling necessary to comply with section 38-12-503, subject to the following requirements: (a) The agreement of the landlord and tenant is entered into in good faith and is set forth in a writing that is separate from the rental agreement, signed by the parties, and supported by adequate consideration; and (b) The tenant has the requisite skills to perform the work required ... (3) ... a landlord and tenant shall not enter into an agreement ... that would endanger the health or safety of the tenant."

The row keeps only "separate signed agreement" and "single-family home that receives no government subsidy". It drops good faith, adequate consideration, the tenant's skills and the health-or-safety bar. The subsidy test is also about the landlord receiving one, not the home. The state row it points to (`edu-maintenance-duty-shift-co`) lists all of these conditions.

Replace:
> and a lease term shifting that duty to the tenant is void, except under a separate signed agreement for a single-family home that receives no government subsidy
with:
> and a lease term shifting that duty to the tenant is void, except under a separate written agreement, signed by you both in good faith and supported by adequate consideration, for a single-family home for which you receive no government subsidy, with a tenant who has the skills for the work, and never one that would endanger the tenant's health or safety

Source, C.R.S. 6-1-737(4): "A landlord or the landlord's agent shall not require a tenant to pay a fee, charge, or amount: (a) Related to the provision of utilities that is above the amount charged by the utility provider for service to the tenant's dwelling unit, except for fees, charges, or amounts related to the provision of utilities that are charged to a tenant in accordance with: (I) Section 38-12-801 (3)(a)(VI); or (II) Subsection (4.5) of this section. ... (f) For a good, service, or property necessary to comply with the responsibilities or obligations of a landlord or the landlord's agent, including the landlord's responsibility to provide a habitable living environment in accordance with section 38-12-503".

The targeted fix cites 6-1-737(4)(f) in the row, but the citation file has no Pueblo line for it.

In `citations-local-CO.csv`, add:
> edu-trash-collection-pueblo,LANDLORD_EDUCATION,0862000,"C.R.S. 6-1-737(4)(a), (f) (no charge for a good or service needed to meet the landlord's obligations; utility charges at the provider's price)",READ,NEEDS_REVIEW,,2026-12-04,,"Read 2026-12-04 in the 2026 C.R.S. title 6 (state corpus). A landlord may not require a tenant to pay for a good, service or property necessary to meet the landlord's obligations, habitability under 38-12-503 included ((4)(f)), or a utility charge above the provider's charge for the unit except under 38-12-801(3)(a)(VI) or (4.5) ((4)(a)). Utilities isn't defined, so whether trash collection billed at cost is a utility charge is for the courts (targeted fix, 2026-12-04)."

### edu-property-maintenance-code-pueblo: MINOR (the posted-building entry exception dropped)

Source, U.D.B.C. 404.2 as amended (P.M.C. 4-13-2(m)): "No person shall remain in or enter any building which has been so posted, except that entry may be made to repair, demolish or remove such building under permit."

A landlord whose building is posted needs to know they can still go in to repair it under a permit.

Replace:
> no one may remain in or enter a building posted as dangerous;
with:
> no one may remain in or enter a building posted as dangerous, except to repair, demolish or remove it under permit;

## OK

- edu-owner-liable-tenant-nuisance-pueblo
- edu-home-marijuana-grow-pueblo
- edu-lodging-tax-pueblo
- edu-short-term-rental-pueblo
- edu-sidewalk-snow-pueblo
- edu-weeds-pueblo
- edu-utility-liens-pueblo
- edu-noise-disorderly-premises-pueblo
- edu-vacant-property-registration-pueblo
- edu-vehicles-rvs-pueblo
- edu-pet-limits-pueblo
- edu-alarm-permits-pueblo
