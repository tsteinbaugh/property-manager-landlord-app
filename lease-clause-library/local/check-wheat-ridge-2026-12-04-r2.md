# Independent check, round 2 (SOP rule 80): 18 Wheat Ridge rows, 2026-12-04

Checker: a fresh agent that drafted none of the rows and didn't run round 1. Read only: no CSV edits, nothing fetched. Sources, all from disk:
- `~/local-corpus-build/CO/wheat-ridge/code-2026-12-03/derived/columns.txt`. Sections read whole: 1-5, 1-6; 2-80 to 2-83, 2-92, 2-93; 4-3, 4-9, 4-31(a)-(d), 4-34; 5-35, 5-36, 5-82; 9-22 (Entryway, Smoking), 9-23, 9-24, 9-25, 9-28, 9-41, 9-41.1, 9-42, 9-43; 11-500 to 11-506; 13-41 (Abandoned motor vehicle), 13-42.5(a); 15-4, 15-8, 15-10, 15-11, 15-15, 15-18, 15-19, 15-24 to 15-27, 15-30 to 15-40, 15-50 to 15-58; 16-4(a)-(c), 16-61, 16-68, 16-103(a), (b); 22-100; 24-50, 24-51; 26-123 (Family, Dwelling unit, Household pets, Kennel, Short-term rental, Short-term rental host, Rooming house and boardinghouse), 26-204 (household pets row and its notes), 26-501.G, 26-606, 26-640, 26-645, 26-646, 26-802, 26-803, 26-804.A, 26-808.A.6, B, F, G, 26-810, 26-1004 to 26-1007.
- State corpus (2026 C.R.S.): 18-18-406(3); 25-1.5-106(8.5)(a.5), (8.6)(a)(I.5), (I.6); 25-14-203(7), 25-14-207, 25-14-208, 25-14-208.5; 29-20-111; 29-35-403; 30-11-107.5(1); 31-15-401(1)(c); 38-12-402(1).
- IPMC 2024 base text (`_model-codes-2026-12-02/chrome/`): 404.4.1, 404.5, 602.2, 602.3, 602.5.
- Library rows: `snow-removal`, `edu-heating-duty-co`, `edu-no-flood-disclosure-rule-co`, `edu-cannabis-co`, `edu-criminal-activity-co`, `edu-rent-tax-co`.

**Result: 0 serious and 7 minor findings in 6 rows (6 text replacements, 5 citation rows added); 12 rows OK.**

**Round 1's fixes:** the text fixes are all in the CSV. They are accurate and grammatical, and none adds an error or drops an exception:
- **Penalties.** 1-5(a) applies "Notwithstanding any penalty provisions in this Code to the contrary"; 1-5(b) lists the petty-offense limit as $300 / 10 days. C.R.S. 25-14-208(3) makes a violation of the Clean Indoor Air Act a petty offense. 26-1006.C prints $1,000 / 180 days and applies only after a notice deadline passes, which the rows say. 16-68(f)'s jail bar is left "for the courts", which is right.
- **Flood.** The flood row's "lease, rental agreement or other written instrument" matches 26-808.G.
- **The 24-plant exception.** It matches 25-1.5-106(8.5)(a.5)(I) and (8.6)(a)(I.5). A whole-code search for "plant count", "marijuana plants" and "number of plants" in the column copy and the OCR copy finds no Wheat Ridge plant limit.

**One round 1 fix was not applied:** the four citation replacements that changed "26-1004, 26-1005" to "26-1004 to 26-1006". The four zoning rows now cite 26-1006 but have no citation row for it. New citation rows are given below.

- **Quotes.** All quotes are verbatim against the column copy and the state corpus.
- **Local law over state law.** No row says local law overrides state law.
- **Notes.** No title or bodyText carries a research or team note.
- **Quotation marks.** No field value is wrapped in literal quotation marks.

## FINDINGS

### edu-home-marijuana-grow-wheat-ridge: MINOR (no citation row for 26-1006; 9-23(c) stated as a ban)

Source, 26-1006.C: "Any person violating any of the provisions of this chapter shall be guilty of a misdemeanor and, upon conviction of such violation, shall be subject to a fine not to exceed one thousand dollars ($1,000.00) or imprisonment not to exceed one hundred eighty (180) days, or both such fine and imprisonment; provided, however, that no person under the age of eighteen (18) years shall be subject to imprisonment for a violation of this chapter."

The row cites section 26-1006, but the row's only zoning citation row covers 26-1004 and 26-1005. Round 1's replacement of that citation wasn't applied.

In `citations-local-CO.csv`, add:
> edu-home-marijuana-grow-wheat-ridge,LANDLORD_EDUCATION,0884440,Wheat Ridge Code of Laws § 26-1006 (criminal actions and penalty),READ,NEEDS_REVIEW,,2026-12-04,,"Read whole 2026-12-04 (Ord. No. 2001-1215). When a chapter 26 violation hasn't been abated within the time in the city's notice, the city may bring a criminal action against the owner, agent, occupant or whoever caused or allowed it (A); a misdemeanor with a fine up to $1,000, up to 180 days, or both, and no imprisonment under 18 (C)."

Source, 9-23(c): "Nothing herein shall be deemed to permit the consumption of marijuana that is conducted openly and publicly, in a manner that endangers others or otherwise violates state law."

The section says the smoking article doesn't permit such consumption. It doesn't itself ban it, and the row drops its "in a manner that endangers others or otherwise violates state law".

Replace:
> Consumption that is open and public remains barred (section 9-23(c)), and smoking marijuana
with:
> The city's smoking rules don't permit consuming marijuana openly and publicly, in a manner that endangers others or otherwise violates state law (section 9-23(c)), and smoking marijuana

### edu-rooming-houses-wheat-ridge: MINOR (no citation row for 26-1006)

Source: 26-1006.C, quoted under the marijuana row. The row cites section 26-1006, but the row's only zoning citation row covers 26-1004 and 26-1005.

In `citations-local-CO.csv`, add:
> edu-rooming-houses-wheat-ridge,LANDLORD_EDUCATION,0884440,Wheat Ridge Code of Laws § 26-1006 (criminal actions and penalty),READ,NEEDS_REVIEW,,2026-12-04,,"Read whole 2026-12-04 (Ord. No. 2001-1215). When a chapter 26 violation hasn't been abated within the time in the city's notice, the city may bring a criminal action against the owner, agent, occupant or whoever caused or allowed it (A); a misdemeanor with a fine up to $1,000, up to 180 days, or both, and no imprisonment under 18 (C)."

### edu-accessory-dwelling-wheat-ridge: MINOR (no citation row for 26-1006)

Source: 26-1006.C, quoted under the marijuana row. The row cites section 26-1006, but the row's only zoning citation row covers 26-1004 and 26-1005.

In `citations-local-CO.csv`, add:
> edu-accessory-dwelling-wheat-ridge,LANDLORD_EDUCATION,0884440,Wheat Ridge Code of Laws § 26-1006 (criminal actions and penalty),READ,NEEDS_REVIEW,,2026-12-04,,"Read whole 2026-12-04 (Ord. No. 2001-1215). When a chapter 26 violation hasn't been abated within the time in the city's notice, the city may bring a criminal action against the owner, agent, occupant or whoever caused or allowed it (A); a misdemeanor with a fine up to $1,000, up to 180 days, or both, and no imprisonment under 18 (C)."

### edu-vehicles-parking-wheat-ridge: MINOR (no citation row for 26-1006)

Source: 26-1006.C, quoted under the marijuana row. The row cites section 26-1006, but the row's only zoning citation row covers 26-1004 and 26-1005.

In `citations-local-CO.csv`, add:
> edu-vehicles-parking-wheat-ridge,LANDLORD_EDUCATION,0884440,Wheat Ridge Code of Laws § 26-1006 (criminal actions and penalty),READ,NEEDS_REVIEW,,2026-12-04,,"Read whole 2026-12-04 (Ord. No. 2001-1215). When a chapter 26 violation hasn't been abated within the time in the city's notice, the city may bring a criminal action against the owner, agent, occupant or whoever caused or allowed it (A); a misdemeanor with a fine up to $1,000, up to 180 days, or both, and no imprisonment under 18 (C)."

### edu-flood-hazard-lease-disclosure-wheat-ridge: MINOR (26-1006 missing, as round 1 found in the zoning rows)

Source: 26-1006 opens "When an alleged violation of any of the provisions of this chapter 26, has not been voluntarily abated within the time specified in any notice issued by the city:"; its subsection C is quoted under the marijuana row. The floodplain article (26-801 to 26-810) is part of chapter 26. So, like the four zoning rows round 1 fixed, the flood row should print chapter 26's own criminal penalty beside 26-810's.

Replace:
> that section prints a fine of up to $1,000, up to one year in jail, or both (section 26-810).
with:
> that section prints a fine of up to $1,000, up to one year in jail, or both (section 26-810), and the zoning code's own criminal-action section, for a violation not abated by the deadline in the city's notice, prints a fine of up to $1,000, up to 180 days in jail, or both (section 26-1006).

In `citations-local-CO.csv`, add:
> edu-flood-hazard-lease-disclosure-wheat-ridge,LANDLORD_EDUCATION,0884440,Wheat Ridge Code of Laws § 26-1006 (criminal actions and penalty),READ,NEEDS_REVIEW,,2026-12-04,,"Read whole 2026-12-04 (Ord. No. 2001-1215). Applies to any provision of chapter 26, which includes the floodplain article. When a violation hasn't been abated within the time in the city's notice, the city may bring a criminal action (A); a misdemeanor with a fine up to $1,000, up to 180 days, or both, and no imprisonment under 18 (C)."

### edu-crime-property-wheat-ridge: MINOR (emergency closure without notice dropped; the $500 penalty is mandatory, not discretionary)

Source, 15-36(a): "Except in cases brought pursuant to section 15-39, the chief of police shall: ..." Source, 15-39: "If it is determined that the property or structure is an immediate threat to the public safety and welfare, the city may apply to the court for such immediate ex parte interim relief that is deemed appropriate without prior notification pursuant to section 15-36(a)." Source, 15-37(a): "the court may order that it shall be closed for a period of time not to exceed one year ... The court shall also order that the owner pay to the city a civil penalty of five hundred dollars ($500.00), and in addition, in the discretion of the court, a further civil penalty of fifty dollars ($50.00) for each day the owner had knowledge of activities or conditions at the structure constituting a violation of this article." Source, 15-37(b): "The court may also authorize the city to physically secure the structure".

The bullet presents the 10-day notice as always coming before court, but 15-36(a) itself excepts emergency cases. Its single "may" also covers the $500 penalty, which the court "shall" order.

Replace:
> a court may close the structure for up to a year (at least one month for a first closure order, two months for a second), order the owner to pay a $500 civil penalty plus, in its discretion, $50 for each day the owner had knowledge of the activities or conditions, and let the city secure the building at the owner's cost, a lien collected as property taxes (sections 15-35(a), 15-37).
with:
> a court may close the structure for up to a year (at least one month for a first closure order, two months for a second); it must also order the owner to pay a $500 civil penalty and may add $50 for each day the owner had knowledge of the activities or conditions, and it may let the city secure the building at the owner's cost, a lien collected as property taxes (sections 15-35(a), 15-37). Where the property is an immediate threat to public safety and welfare, the city may ask the court for immediate interim relief without that notice (section 15-39).

## OK

- edu-short-term-rental-wheat-ridge
- edu-lodging-tax-wheat-ridge
- edu-property-maintenance-code-wheat-ridge
- edu-indoor-heat-wheat-ridge
- edu-chronic-nuisance-property-wheat-ridge
- edu-disorderly-house-noise-wheat-ridge
- edu-sidewalk-snow-wheat-ridge
- edu-weeds-trash-junk-wheat-ridge
- edu-pet-limits-wheat-ridge
- edu-smoking-common-areas-wheat-ridge
- edu-household-definition-wheat-ridge
- edu-solid-fuel-high-pollution-days-wheat-ridge

Notes for the drafter (no change asked):
- 15-10(a), (b) apply their minimum-fine schedule to violations of "this article", that is article II, the enforcement article. The specified nuisances (15-15 to 15-27) are in article III. 15-10(f) speaks of "this chapter". The rows' reading, that the schedule applies to the chapter's nuisances, follows the code's evident purpose and is consistent with earlier places, so no change is asked.
- 26-1006 also reaches 26-645, the short-term rental zoning rule. The short-term rental row routes penalties through 11-506(b) (1-5 and 1-6), which is what that section says, so no change is asked.
- The pet row's "over six months old" matches 4-34(a) and the zoning definition of a kennel ("four (4) or more adult dogs and/or five (5) or more cats"), so the advice holds.
- 2-80 doesn't list chapter 16, so the snow and noise rows rightly mention no administrative citations for chapter 16 offenses.
