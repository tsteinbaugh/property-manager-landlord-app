# Independent check, round 1 (SOP rule 80): 16 Englewood rows, 2026-12-04

Checker: a fresh agent that did not draft the rows. Read only: no CSV edits, nothing fetched. Sources, all from disk:
- `~/local-corpus-build/CO/englewood/code-2026-12-03/derived/columns-joined.txt` (the drafter's joined column copy, read through `tools/sec.py` with `python3 -I`), with the layout text `code-of-ordinances.txt` for page 833 (15-7-1 to 15-7-4), 6-1-11(B)(1)'s opening words and 7-3-3's "walk-to-school" line break, and the page image of page 911 (table 4-2, rendered for this check) for the boarding house row. Sections read whole: 1-4-1, 1-4-2, 1-4-3; 4-4-2 (S, PP), 4-4-4-1, 4-4-4-2, 4-4-4-3(A) (all items) and (B); 5-7-1 to 5-7-4, 5-7-8, 5-7-12, 5-7-13; 5-31-1 to 5-31-9; 5-3D-19; 6-1-11, 6-1-12; 7-1A-1 ("Dog or Cat Owner"), 7-1A-6, 7-1A-10, 7-1A-14, and the article's section list (no penalty section; 1-4-1 applies); 7-3-1 to 7-3-6; 7-6D-12; 8-1-10; 8-2F-1, 8-2F-2; 11-3-2; 11-6-2; 12-1-1 (N, S, W, X); 12-1B-5; 12-1D-2, 12-1D-4; 12-2-3(D), (E); 12-2-4; 12-5-6; 12-8-10; 15-1-1; 15-1-2 (Weed, Graffiti, Trash, Trash Container, Inoperable Motor Vehicle, ORV, Responsible Party); 15-2-1; 15-3-2, 15-3-3, 15-3-4, 15-3-7; 15-4-1; 15-6-1; 15-7-1 to 15-7-4; 15-9-1, 15-9-2; 15-10-1; 15-13-1; 15-15-1; 16-1-9; 16-4-4.E; 16-4-2 table 4-2 (residential and group living rows); 16-13-1(A)(1), (2) (household living; group living; Boarding House—General); 16-13-2 (Household; Dwelling Unit).
- 2024 IPMC base texts on disk (`~/local-corpus-build/CO/_model-codes-2026-12-02/chrome/`): 301.2, 304.14, 404.4.1, 404.5, 601.2, 602.2, 602.3, 602.5.
- State corpus (2026 C.R.S.): 18-18-406(3)(a) to (c); 25-1.5-106(8.5)(a) to (a.5), (8.6)(a)(I), (I.5); 29-20-111 (whole); 31-15-401(1)(c).
- Library rows: `no-sublet-assign`, `snow-removal`, `edu-no-sex-offender-occupancy-rule-co`, `edu-heating-duty-co`, `edu-municipal-utility-lien-co`, `edu-cannabis-co` (opening), and the existence and topic of every other parent row.
- An automated pass of every double-quoted passage in the 16 bodies against the joined copy, the layout text and the IPMC chapter 6 text: all match except one altered quote (contractor row, below); the two other misses are line-break artifacts in the column copy that the layout text confirms.

**Result: 0 serious and 12 minor findings in 10 rows (14 text replacements, no citation rows to add); 6 rows OK.**

- **Quotes** match the code in every row but one (the contractor row's "engaged", below).
- **No row says local law overrides state law.** The household row says the state rule controls and never calls the city rule void; the marijuana row applies the state plant limits (but see below on the city's caregiver figure). No research or team notes, process words, rule numbers or row ids in any title or bodyText; no field wrapped in literal quotation marks.
- **Penalties:** 1-4-1(A) ($2,650, 360 days, each day separate) is stated as printed in every row that relies on it, with no 364-day cap applied (right for a home rule city under C.R.S. 13-10-103). Each chapter's own penalty provision is matched: 5-31-9(D)-(E) (STR minimum fines, certificate of occupancy suspension), 5-7-13 and 8-1-10 and 6-1-11(F) (all point back to 1-4-1), 11-3-2(C)(5) ($50 to $500, no jail; rightly the section's own penalty under 1-4-1(A)'s "Except as otherwise specifically provided"), 12-1B-5(F) (Fee Schedule fine), 16-1-9(D) (notice, 10 days, then 1-4-1). Article 7-1A has no penalty section (section list read), so 1-4-1 is right for the pet row. 1-4-1(E) is stated only in the marijuana row, where a state offense (18-18-406(3)) is in play; right.
- **Drafter's open points checked:** 8-2F-1's pointer to 8-2C-2 (the amendments are in 8-2F-2; cited right); the heat amendment printed with no verb, season or exceptions (confirmed in the joined copy; "is for the courts" with a cautious course; right); 5-31's stale cross-references (5-31-6(B), 5-31-7(B)(1) cite (A)(9) for the contact person, which is (A)(8); stated by content; right); the boarding house four-or-five-room mismatch (definition "four or more tenant rooms", table "(5+ rooms)", confirmed on the page image; left to the courts with a cautious course; right); C.R.S. 29-20-111(4) names home rule cities, so 16-1-2's supersession language doesn't change the result (right).
- **31-15-401(1)(c):** "for the courts" on its reach over a home rule city is consistent with earlier places; the wording keeps "on the property" and "tenant in lawful possession" in all three rows.

## FINDINGS

### edu-short-term-rental-englewood: MINOR (three details of 5-31-1(B), 5-31-4(A) and 5-31-3(A)(5) stated narrower or looser than the code)

Source, 5-31-1(B): "Primary Residence: An Owner's usual place of return for housing, actually occupied by that Owner for not less than 185 days each year and designated as that Owner's Home Address on their U.S. Individual Income Tax Return (unless the Post Office does not deliver to that address). An Owner can only have one (1) Primary Residence."

Source, 5-31-4(A): "The Board of Adjustment and Appeals may waive or modify the Primary Residence requirement in EMC § 5-31-3(A)(2) if the Owner establishes in a quasi-judicial hearing under EMC Title 1 Chapter 10: 1. Conditions peculiar to the property or Owner that do not apply generally to all STR, such as property located in commercial or medical/wellness districts, owned and managed by a medical facility, or adjacent to a medical facility for predominant rental in support of patient care; 2. Alternate effective means of assuring Owner oversight and regulatory compliance, and that the STR will not alter the essential character of the area ..."

Source, 5-31-3(A)(5): "Homeowners Association. If the STR is subject to a homeowners association (HOA), an Affidavit establishing the HOA has been notified of the STR license application and the proposed use complies with HOA regulations."

The waiver example is "adjacent to" a medical facility, not "nearby"; both waiver conditions must be shown, including that the rental won't alter the area's character; the HOA affidavit must also establish compliance with HOA rules.

Replace:
> the home the person actually occupies at least 185 days a year and gives as the home address on their federal income tax return.
with:
> the home the person actually occupies at least 185 days a year and gives as the home address on their federal income tax return (unless the Post Office doesn't deliver there); a person has only one primary residence.

Replace:
> such as a property rented mainly to support patient care at a nearby medical facility, with other means of owner oversight (section 5-31-4).
with:
> such as a property adjacent to a medical facility and rented mainly to support patient care, together with other effective means of owner oversight and compliance and a showing that the rental won't alter the essential character of the area (section 5-31-4).

Replace:
> an affidavit of notice to any homeowners association,
with:
> an affidavit that any homeowners association has been notified and that the use complies with its rules,

### edu-registered-offenders-englewood: MINOR (7-3-3(A)(d)'s date is stated as the 2017 amendment's, which the code doesn't say)

Source, 7-3-3(A)(d): "Persons otherwise subject to this Act who had established a residence which would be in violation of the distance requirements set forth in subsection (c) above on or before the effective date of the Ordinance from which this Section derives, are hereby exempted from the provisions set forth herein in relation to such residence." History note: "(Ord. 06-34, § 1, 9-18-06; Ord. 10-17, § 1)"; editor's note: Ord. 10-17 "amending subsection c. and adding subsection d."

The section derives from both ordinances. The 2017 reading is plausible (the amendment added (d)), but the row states it as settled, and it is the reading that exempts more people, so it is the less cautious one for a landlord.

Replace:
> A person who had established, by the effective date of the 2017 amendment, a residence the distance rules would bar is exempt as to that residence (section 7-3-3(A)).
with:
> A person who had established a residence the distance rules would bar on or before the effective date of "the Ordinance from which this Section derives" is exempt as to that residence (section 7-3-3(A)). The code doesn't say whether that means the 2006 ordinance that enacted the chapter or the 2017 amendment that added this exemption; that is for the courts, so the cautious course is not to rely on it for a residence established after the chapter took effect in 2006.

### edu-lodging-tax-englewood: MINOR (4-4-2(S)'s list shortened without saying so)

Source, 4-4-2(S): "Lodging Services means the furnishing of rooms or accommodations by any Person or combination of Persons to a person who for a consideration uses, possesses, or has the right to use or possess any room in a hotel, inn, bed and breakfast residence, apartment hotel, lodging house, motor hotel, guesthouse, guest ranch, trailer coach, mobile home, auto camp, or trailer court and park, short term rental, or similar establishment, under any concession, permit, right of access, license to use, or other agreement, or otherwise."

The row drops motor hotel, guest ranch, trailer coach, mobile home, auto camp and trailer court and park; a mobile home is the item most likely to matter to a landlord.

Replace:
> any room in a hotel, inn, bed and breakfast residence, apartment hotel, lodging house, guesthouse, short-term rental "or similar establishment,
with:
> any room in a hotel, inn, bed and breakfast residence, apartment hotel, lodging house, motor hotel, guesthouse, guest ranch, trailer coach, mobile home, auto camp, trailer court and park, short-term rental "or similar establishment,

### edu-lodging-tax-englewood: MINOR (a 30-day stay isn't a short-term rental)

Source, 16-4-4.E.1: "A short term rental (STR) is a residential dwelling unit that provides nightly or weekly rental ... for less than 30 days". Source, 4-4-4-3(A)(12): "Sales of Lodging Services provided to any natural person for a period of more than thirty (30) consecutive days."

A stay of exactly 30 days is taxed but isn't a short-term rental, so it doesn't need the license; the row's parenthesis says every stay of 30 days or less does.

Replace:
> If you rent for 30 days or less (which needs a short-term rental license; see that entry), add the tax
with:
> If you rent for 30 days or less (a stay of less than 30 days is also a short-term rental, which needs a license; see that entry), add the tax

### edu-property-maintenance-code-englewood: MINOR ("or" where 301.2 says "and")

Source, 2024 IPMC 301.2: "A person shall not occupy as owner-occupant or permit another person to occupy premises that are not in a sanitary and safe condition and that do not comply with the requirements of this chapter." (8-2F-2(B)(1)'s added 301.2.1 uses the same "and which do not comply".)

Replace:
> premises that aren't in a sanitary and safe condition or don't comply with the code's general requirements
with:
> premises that aren't in a sanitary and safe condition and don't comply with the code's general requirements

### edu-contractor-license-englewood: MINOR (altered quote)

Source, 5-7-12: "It shall be unlawful for any person to engage in business as a contractor within the City without having first obtained an appropriate license or certificate of registration."

The row's second quote reads "engaged in business as a contractor"; the code says "engage".

Replace:
> The code doesn't say whether an owner doing unpaid work on their own rental is "engaged in business as a contractor";
with:
> The code doesn't say whether an owner doing unpaid work on their own rental would "engage in business as a contractor";

### edu-lead-service-lines-englewood: MINOR (12-1B-5(D) is about lines the program installs, and its warranty exception is different)

Source, 12-1B-5(D): "Except for any construction warranty period agreed in writing regarding the abandonment and replacement of the Customer Service Line, the Property Owner shall be responsible for the maintenance of any newly installed Customer-Side Service Line constructed under the Lead Reduction Program. The new Customer Service Line will be installed under a workmanship warranty of at minimum one year."

The row's sentence follows the owner's own-expense replacement, so it reads as if it covered that line too, and it ties the owner's duty to the one-year workmanship warranty rather than to a written construction warranty.

Replace:
> and you maintain a newly installed line after its workmanship warranty of at least one year (section 12-1B-5(D)).
with:
> and once the program has replaced your side, you maintain the new line, apart from any construction warranty agreed in writing; the program installs new lines under a workmanship warranty of at least one year (section 12-1B-5(D)).

### edu-lead-service-lines-englewood: MINOR ("a rental can't get one" is wider than "owner-occupied")

Source, 12-2-4(B): "The Water and Sewer Board may grant a variance to this requirement for owner-occupied property if City Utilities staff determines existing pipe is in sound condition."

An owner who lives in one side of a duplex and rents the other has owner-occupied property; the code doesn't bar that rental from the variance.

Replace:
> The Water and Sewer Board may grant a variance only for owner-occupied property whose existing pipe is sound, so a rental can't get one (section 12-2-4(B)).
with:
> The Water and Sewer Board may grant a variance for owner-occupied property if city utilities staff find the existing pipe sound, so a home you rent out and don't live in can't get one (section 12-2-4(B)).

### edu-home-marijuana-grow-englewood: MINOR (the city's 30-plant caregiver figure is set beside the state's 24 without saying the state limit controls; the 24-plant doubt has no cautious course)

Source, C.R.S. 25-1.5-106(8.6)(a)(I.5): "Unless otherwise expressly authorized by local law, it is unlawful for a primary caregiver to possess at or cultivate on a residential property more than twelve marijuana plants ...; except that it is unlawful for a primary caregiver to possess at or cultivate on or in a residential property more than twenty-four marijuana plants ... if a primary caregiver: (A) Lives in a county, municipality, or city and county that does not limit the number of marijuana plants that may be grown on or in a residential property". (8.5)(a.5)(I) is the same for patients.

Source, 5-3D-19(A)(4)(c): "In no event shall the maximum number of Medical Marijuana plants within a Primary Care-Giver's premises exceed thirty (30) Medical Marijuana plants regardless of size or stage or growth."

A landlord could read the city's 30 as allowed at a caregiver's home; on a residential property the state's 12 (or 24) still controls. And the row's "appears to be allowed up to 24 plants" leaves a doubt only courts could settle (whether 5-3D-19 is a city limit on plants grown on a residential property, which would end the 24-plant exception) without "is for the courts" or a cautious course; the state crime reaches a landlord who knowingly allows more than the limit.

Replace:
> but the city separately limits medical marijuana primary caregivers who are subject to its sales tax to 30 plants on their premises, in a secure area of 150 square feet, with distance limits (section 5-3D-19(A)).
with:
> but the city separately limits medical marijuana primary caregivers who are subject to its sales tax to 30 plants on their premises, in a secure area of 150 square feet, with distance limits (section 5-3D-19(A)). That city figure doesn't lift the state limits: on a residential property the state's 12 plants, or 24 where the exception applies, still control. Whether the city's caregiver limit counts as a limit on the plants that may be grown on or in a residential property, which would end the 24-plant exception for patients and caregivers alike, is for the courts, so the cautious course is not to knowingly allow more than 12 plants in a rental.

### edu-trash-service-englewood: MINOR (the hearing request window for graffiti is 3 days)

Source, 15-3-3 (notice form, Ord. 25-2026): "you have the right to appeal this notice and to request a hearing under EMC § 1-10-2-4(B) by requesting a hearing within seven (7) days of the posting or receipt of this notice or three (3) days in the case of Graffiti."

Replace:
> with 7 days to ask for a hearing;
with:
> with 7 days (3 for graffiti) to ask for a hearing;

### edu-weeds-englewood: MINOR (the same, in a row that covers graffiti)

Source: as above (15-3-3).

Replace:
> with 7 days to ask for a hearing;
with:
> with 7 days (3 for graffiti) to ask for a hearing;

### edu-vehicles-englewood: MINOR (15-9-1(A)(2)'s temporary exception is for the front yard only)

Source, 15-9-1(A)(2): "No person shall store or work on any inoperable motor vehicle on a grass surface within the front yard or in or on any public property or right-of way, except that such vehicles may be temporarily maintained in the front yard, for the purposes of transport, loading, unloading, or other temporary activities. Such transport, loading, unloading, or other temporary activities shall not exceed eight (8) hours per day."

The row attaches the eight-hour exception to public property and the right-of-way as well.

Replace:
> none stored or worked on on a grass surface in the front yard or on public property or the right-of-way, except for loading, unloading or other temporary activity of no more than eight hours a day.
with:
> none stored or worked on on a grass surface in the front yard or on public property or the right-of-way; one may be kept in the front yard only temporarily, for transport, loading, unloading or other temporary activity, for no more than eight hours a day.

## Rows OK (no change)

- **edu-utility-owner-liable-englewood:** 12-1D-2(A), 12-1D-4, 12-2-3(D)(4)-(5), (E), 12-5-6, 12-8-10 stated as written; the "whomsoever" quote is 12-5-6(B)'s wording (12-8-10(B) says "any person other than"), same meaning. Consistent with `edu-municipal-utility-lien-co`.
- **edu-indoor-heat-englewood:** the amendment quoted exactly; base 602.3 quoted exactly with its [DATE] placeholders; 602.2 (with its 65°F exception), 602.5 and 601.2 stated right; "is for the courts" with a cautious course. The proposed flag marks a silence sentence of `edu-heating-duty-co` (text confirmed).
- **edu-sidewalk-snow-englewood:** 11-3-2 stated whole and right, including the once-a-season notice, owner-of-record notice, abatement on later violations, and the section's own penalty; the snow clause paraphrase matches `snow-removal`.
- **edu-pet-limits-englewood:** 7-1A-6, 7-1A-10(A), (B), (E), 7-1A-14 and the owner definition stated right; 1-4-1 is the right penalty.
- **edu-household-definition-englewood:** 16-13-2 quoted exactly (with "up to up to"); C.R.S. 29-20-111(3), (4) stated right; the state rule controls and the city rule is never called void; table 4-2 matches the page image; 16-1-9(D) stated right; IPMC 404.4.1 and 404.5 right.
- **edu-solid-fuel-high-pollution-days-englewood:** 6-1-11(A)-(D), (F) and 6-1-12(B), (C), (E) stated right; the quoted opening confirmed in the layout text.
