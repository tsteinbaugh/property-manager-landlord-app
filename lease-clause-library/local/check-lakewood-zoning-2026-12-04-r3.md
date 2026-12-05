# Independent check, round 3 (SOP rule 80, the last): 9 Lakewood rows (Zoning Ordinance), 2026-12-04

Checker: a fresh agent that drafted none of the rows and didn't run rounds 1 or 2. Read only: no CSV edits, nothing fetched, no backend tests. Sources, all from disk:
- Lakewood Zoning Ordinance as saved 2026-12-04, `~/local-corpus-build/CO/lakewood/zoning-2026-12-04/derived/` (reading-order and layout copies). Read whole for this round: **Article 12 whole** (17.12.1.1-17.12.7); **17.2.8 whole** (17.2.8.1-17.2.8.4, with 17.2.8.3(A)-(E)); 17.2.12.1, 17.2.12.2(A), (B); 17.2.13.1, 17.2.13.2(A)-(C); 17.2.14.1-17.2.14.3(A)-(C); 17.1.6, 17.1.11; Table 17.4.1 (header, single-family, ADU, duplex, attached, multifamily, small animals, apiaries rows, layout text with column counts); 17.4.3.1 intro and (A)(1)-(11); **17.4.3.1(D)(1)-(3) and (E)(1)-(14) whole**; 17.6.1.2; 17.6.6.1(A)-(I); 17.6.6.4(A)-(H); 17.8.1.2; 17.8.6.1(A)-(H); 17.9.4.2(A) (Table 17.9.6 and its supplemental standards); Table 17.9.18 (Residential Transition row); 17.14.1, 17.14.2 headings and Household (items 1-6, immediate family, housekeeping unit, three-person floor).
- Municipal Code (Municode publication, Supp. No. 15), `code-2026-12-03/derived/reading-order-joined.txt`: 1.16.010 (Person), 1.16.020(A), (A)(1); **6.01.010 (Harboring; Household Pet A, B) whole**; **6.04.010(A)-(C)**, 6.04.015(A)-(I), 6.04.016, 6.04.017, 6.04.020; 6.05.010; **6.05.015(A), (B)**; 6.08.020(A)-(D), 6.08.025 (lead-in); 9.52.080; 5.55.010 (Primary Residence; Short-Term Rental), 5.55.090(A), (B).
- 2026 C.R.S. (`crs2026-title-29.txt`): 29-20-111 (whole, with its source note: HB 24-1007, effective July 1); 29-35-403 (whole). 29-35-402 as cited by round 2 (not re-read beyond the subject-jurisdiction point, which the row hedges with "appears to be"). C.R.S. 31-23-303 doesn't bear on these rows (home rule; no row relies on statutory zoning power), as round 2 found. No Colorado statute on registrants' housing limits local rules or landlords (round 2's search of Titles 16 and 18 relied on; `edu-no-sex-offender-occupancy-rule-co` says the same).
- Rounds 1 and 2 (both applied), the findings file, the decision log's Lakewood Zoning Ordinance sections (drafting, Claude Code's currency note: the older posted code is in force, a closed point; rounds 1 and 2), the Fort Collins Land Use Code rounds; Lakewood's 13 VERIFIED rows (titles, and `edu-vacant-property-registration-lakewood`'s body for the 30-day pointer); the parent rows `edu-no-sex-offender-occupancy-rule-co`, `edu-sex-offender-screening-co`, `edu-tenant-screening-co`; the 33 citation rows for the 9 rows (lines 535-538, 550-552, 1226-1256).
- An automated pass of every double-quoted passage (8 characters or more) in the 9 bodies against the zoning articles and the Municipal Code (whitespace, quote marks, hyphens and dashes ignored): **24 of 24 match.** A machine search of the 9 titles and bodies for process words (round, check, row, finding, corpus, research, Claude, SOP, rule numbers, row ids, notes, status words) found only "on finding any violation" (17.4.3.1's own wording). No title names the jurisdiction.

**Result: 0 serious and 4 minor findings in 4 rows (5 text replacements, 5 notes replacements, 1 citation-note replacement, 1 citation row added). OK in text: `edu-household-definition-lakewood`, `edu-registered-offenders-lakewood`, `edu-accessory-dwelling-lakewood`, `edu-fence-repair-lakewood`, `edu-for-rent-signs-lakewood`.**

- **Rounds 1 and 2 hold, and none added an error.**
  - Nonconforming use, against Article 12 and 17.2.8.3 read whole: 17.12.3(A)'s "through any development activities" and the R-1-6 design and development standards; 17.12.2.1(C)(1) and 17.12.2.2(C)(1)'s "in accordance with Section 17.12.1.3", "to the extent that existed before the time of damage, and within the pre-existing structure boundaries", no increase in nonconformity and 18 months, all as printed, and both begin "A nonconforming principal building or structure", so "That rule is about the building" stands, with the 180-day doubt for the courts and the cautious course of asking for the 17.12.3(B) extension. 17.12.3(B)'s four criteria are joined by "and", so "only where" is right. 17.2.8.3(C): the hearing only "If the violation has not been abated within the 14-day period", "at least 14 days' written notice", the two grounds, and (D)'s appeal to the Planning Commission all match. Finding 1 adds two smaller points from (A) and (C).
  - Backyard animals: (D)(2)(a)(v) and (b)(v) ("not be located in a front yard or closer to any property lines than the accessory structure setbacks"), (E)(3) (R districts, side or rear yard, accessory structure setbacks) and (E)(4) (M districts, no required front yard) match the row. Table 17.4.1 by column count (17 district columns): Animals, Small is A in R-1-43 to R-1-9, L in R-1-6, R-2 and M-N to M-R, blank in R-MF, R-MH and C-R to LI-RD; Apiaries is P in R-1-43, blank in R-MH, L in the other 15. The per-species caps: 6.05.015(A) "the total cannot exceed three animals of the same species", 6.01.010 Household Pet A names "a dog, cat, rabbit, duck, pot belly pig ... and ferret", so "no more than three ducks" and the rabbit sentence follow from counting. Finding 2 extends the rabbit sentence to ducks kept as poultry in the same districts.
  - Animal row's "harbors" point: 6.01.010 "Harboring means the act of keeping or caring for an animal or providing premises to which an animal returns for food, shelter, care or providing refuge to an animal in order to evade the impoundment", and 6.04.016 "It is unlawful for any person to harbor any dog that must be licensed per Section 6.04.015, which is not displaying a current dog license tag"; the license duty in 6.04.015(A) is the owner's. The row's split (license on the tenant; tag reach for the courts; lease requires both) is right. Finding 3: the same "harbor" wording sits in 6.04.010(A), (B), which the notes still say binds only owners.
  - The other round 1 and 2 fixes hold: household ("those limits aren't a reason"); ADU notes ("or their designee" settled); fence (17.12.4 quoted correctly; 17.6.6.1(A)'s "these structures" measured whole); vehicles ("On a single-family or duplex lot", 17.8.6.1's lead-in "all single-family and duplex residential lots", with only (A) limited to R-zoned lots); for-rent signs (Table 17.9.18, "Residential Transition None"); the registrant row's duplex and apartment doubt; the closed referendum point in every row's notes.
- **Each rule against its section:** gaps are findings 1-4. The rest match: Household items 1-6, the immediate family list, the three-person floor, Habitable Space; 17.1.6; 17.1.11; 17.4.3.1(A)(1), (3)-(10), Table 17.4.1 ADU row (L in 15 columns, blank in R-MH and C-L); 17.2.12.2(A)(1); 17.2.13.2(A)(1); 17.2.14.3(A)(1); 17.6.6.1(A), (G); 17.6.6.4(D)-(F); 17.12.4; 17.9.4.2(A) (Table 17.9.6, standards a-c); 17.8.6.1(C), (H); 5.55.010 (Primary Residence; STR "not more than 29 consecutive days"), 5.55.090(B); 6.04.015(A), (C), (D), (H); 6.05.015(A), (B); 9.52.080.
- **Penalties** come from the code's own sections: 17.1.11 with 1.16.020(A) for the zoning rows; 1.16.020(A) for 9.52.080; 6.08.020(A) for Title 6. The household row rightly states none. Finding 3 adds 6.08.020(C), (D)'s $50 minimum fines, since the row now tells a landlord the harboring rules may reach them.
- **State law against each city rule:** 29-20-111(3), (4) for the Household caps (state rule controls; the row keeps to "those limits") and the registrant limit (for the courts, follow it); 29-35-403(1), (2)(a)-(c), (3)(g), (4) for the ADU row, with 403(2)(b)(I)'s new-primary-dwelling exception and (II)'s short-term rental showing kept, and the exempt parcels by pointer. No statute on nonconforming uses, animals, fences, signs or driveways was found in the texts read. No row says local law overrides state law, or that a city rule is void.
- **Doubts** all read "is for the courts" with a cautious course (nonconforming vacancy and damage; ADU fit with 403; registrant reach to 29-20-111(3) and to duplex and apartment units; ducks and rabbits in the pet count; fence reach to existing homes and the size measure; assistance animals in the pet count; harboring).
- **Citation rows** point at the right sections. One row is added (finding 3) and one note widened (finding 2). The "election whose result wasn't read" and "result not on the pages read" wording in the citation notes stays accurate as to what was read (rounds 1 and 2 agreed).
- **Notes:** every row's notes record the rounds that changed it, except the backyard animals row, which doesn't record round 1's fenced-area change or round 2's setback change (finding 2 adds both). The nonconforming row's "the check rounds should decide both alike" is settled in finding 1.

## FINDINGS

### edu-nonconforming-use-lakewood: MINOR (17.2.8.3 reaches Municipal Code standards too, and the Director "shall order" on the finding)

Source, 17.2.8.3(A): "If at any time the standards for a nonconforming use stated in this Zoning Ordinance or the Lakewood Municipal Code are not met, the nonconforming use shall be in violation." The row's "these standards" points back only to the Article 12 limits listed above it. (C): "The Director shall order the nonconforming use to terminate and/or may initiate legal action to terminate the nonconforming use if the Director determines that the continuation of the use without correction of the violation creates an increased risk to public health or safety or creates increased adverse impacts to adjacent properties." The row's "may order the use to end, or take legal action" makes the order optional once the Director makes that finding. The notes also leave "the check rounds should decide both alike" open. The decision: this row stands, because the 180-day rule can end an owner's rental use. Fort Collins' similar rule is a targeted addition for that city, not part of this check.

Replace:
> If a nonconforming use stops meeting these standards,
with:
> If a nonconforming use stops meeting the standards the zoning ordinance or the Municipal Code sets for it,

Replace:
> and may order the use to end, or take legal action to end it, if continuing it without the correction
with:
> and must order the use to end, take legal action to end it, or both, if the Director finds that continuing it without the correction

Replace:
> Fort Collins' similar 24-month rule (LUC 6.16.3) wasn't drafted; the check rounds should decide both alike.
with:
> Fort Collins' similar 24-month rule (LUC 6.16.3) wasn't drafted; round 3 check: this row stands (the rule can end an owner's rental use), so Fort Collins' rule is a candidate targeted addition there, decided alike.

Replace:
> 'in accordance with Section 17.12.1.3' added.
with:
> 'in accordance with Section 17.12.1.3' added. Round 3 check: 17.2.8.3(A)'s standards 'stated in this Zoning Ordinance or the Lakewood Municipal Code', and (C)'s 'shall order ... and/or may initiate legal action' once the Director so determines, stated.

### edu-backyard-animals-permit-lakewood: MINOR (ducks kept as poultry in the large-lot districts carry the same counting doubt; notes miss rounds 1 and 2's district changes)

Source: 17.4.3.1(D)(1)(b) lets poultry be kept as an accessory use in R-1-43 to R-1-9, with no number limit beyond space per bird. Article 14's "Animal, Small" lists "ducks" with chickens, geese and turkeys. 6.01.010, Household Pet A, names the "duck", and 6.05.015(A) caps "three animals of the same species". The row raises the counting doubt for permitted ducks (first bullet) and for rabbits in the large-lot districts (second bullet), but not for ducks kept there as poultry. The notes also don't record round 1's fenced-area change to the large-lot bullet or round 2's setback changes (the round 2 report gave no notes edit for them).

Replace:
> The city's pet limit names the rabbit too, so whether rabbits kept there count toward it is for the courts, and the cautious course is to count them (no more than three).
with:
> The city's pet limit names the rabbit and the duck too, so whether rabbits or ducks kept there count toward it is for the courts, and the cautious course is to count them (no more than three of each).

Replace:
> so the same doubt and course are stated for rabbits kept as small animals under 17.4.3.1(D)(1)(a).
with:
> so the same doubt and course are stated for rabbits kept as small animals under 17.4.3.1(D)(1)(a). Round 1 check also added (D)(1)'s fenced area in the large-lot districts; round 2 check also added (D)(2)(a)(v), (b)(v)'s accessory-structure setbacks for enclosures and fenced areas, and (E)(3), (4)'s setbacks for hives in R districts and the required-front-yard bar in M districts. Round 3 check: ducks are poultry under (D)(1)(b) in the large-lot districts, so the counting doubt and course name them there too.

In `citations-local-CO.csv`, in `notes`, replace:
> or rabbits kept as small animals, count is for the courts
with:
> or rabbits or ducks kept as small animals in the large-lot districts, count is for the courts

### edu-animal-noise-dog-license-lakewood: MINOR (6.04.010's rabies and identification-tag rules also bind whoever "harbors" the animal; the $50 minimum fines aren't stated)

Source, 6.04.010(A): "It is unlawful for any person to harbor any dog, cat, or ferret which has not been vaccinated for rabies as provided for in this subsection." (B): "It is unlawful for any person to harbor any dog which is not wearing a current rabies tag ... and an identification tag or collar which clearly sets forth the owner's name and telephone number ... When the dog is displaying a current dog license ... it is not necessary to display a current rabies tag." That is the same "harbor" wording round 2 found in 6.04.016, under the same 6.01.010 definition. But the notes still say "6.04.010 inoculation ... bind animal owners, not landlords". 6.08.020(C): "The minimum penalty upon a first conviction for violation of Section 6.04.010 shall be $50.00"; (D): "The minimum penalty upon a first conviction for the provisions of Chapter 6.04 pertaining to dog licenses shall be $50.00." The row gives no penalty for the dog paragraph, which now tells a landlord the rules may reach them.

Replace:
> and the cautious course is to have the lease require your tenant's dog to be licensed and to wear its tag.
with:
> and the cautious course is to have the lease require your tenant's dog to be licensed and to wear its tag. The same harboring wording makes it unlawful to harbor a dog, cat or ferret that hasn't been vaccinated against rabies as the code requires, or a dog not wearing an identification tag or collar with the owner's name and telephone number and either its current rabies tag or its license tag (section 6.04.010(A), (B)), so have the lease require those as well. A first conviction under the rabies or dog license rules carries a fine of at least $50 (section 6.08.020(C), (D)).

Replace:
> Other animal rules in the code (6.04.010 inoculation, 6.04.020 rabies confinement) bind animal owners, not landlords; not stated.
with:
> 6.04.010(A), (B) (rabies vaccination of dogs, cats and ferrets; a dog's identification tag with its rabies or license tag) also bind whoever harbors the animal: round 3 check stated them with the same cautious course, with 6.08.020(C), (D)'s $50 minimum fines on a first conviction; citation row added. 6.04.020 (rabies confinement) binds animal owners; not stated.

In `citations-local-CO.csv`, add:
> edu-animal-noise-dog-license-lakewood,LANDLORD_EDUCATION,0843000,"Lakewood Municipal Code §§ 6.04.010(A), (B), 6.08.020(C), (D)",READ,NEEDS_REVIEW,,2026-12-04,,"Read 2026-12-04 (Municode publication PDF of the Municipal Code, Supp. No. 15, through Ord. No. O-2026-16; reading-order text). Unlawful to harbor a dog, cat or ferret not vaccinated for rabies, or a dog without an identification tag and a rabies or license tag; minimum fine $50 on a first conviction for 6.04.010 and for the dog license provisions. Added 2026-12-04 (round 3 check)."

### edu-vehicles-parking-lakewood: MINOR (17.8.6.1(G)'s list of banned surfaces is open)

Source, 17.8.6.1(G): "All weather surfaces shall not include materials including but not limited to carpet, shingles, wood or cardboard." The row's "carpet, shingles, wood and cardboard don't count as all-weather surfaces" reads as a closed list.

Replace:
> carpet, shingles, wood and cardboard don't count as all-weather surfaces
with:
> materials such as carpet, shingles, wood and cardboard don't count as all-weather surfaces

Replace:
> (F)'s approved surfaces match the row's 9.80.020(B)(2) sentence.
with:
> (F)'s approved surfaces match the row's 9.80.020(B)(2) sentence. Round 3 check: (G)'s banned materials are 'including but not limited to', so the row says 'materials such as'.

## Noted, no fix
- **Beehive (E)(6)** (the hive's front faces away from the nearest neighboring home) isn't stated. It's a placement detail like the flyway barrier, which the row summarizes, so no change.
- **17.12.4 and "an older fence that today's standards wouldn't allow":** a nonconforming fence is one that "came into being lawfully" (17.12.1.1). A fence built unlawfully must meet today's standards anyway, so the plain wording errs on the cautious side. No change.
- **The fence and vehicles rows read their articles' applicability differently** (17.6.1.2 against 17.6.6.1's "all residential development" left to the courts; 17.8.1.2 against 17.8.6.1's "all single-family and duplex residential lots" read as reaching existing lots). The texts differ ("development" against "lots"), so the difference is sound.
- **Hens and the pet count:** 6.01.010's examples don't include chickens, and "commonly kept as a pet within households" doesn't plainly reach backyard hens. The row raises the doubt only for the named species (ducks, rabbits), which keeps to the text.
- **The sign row's "the owner"** for 17.2.13.2(A)(1)(a)'s "All owners of all real property" is a fair short form. The tenant's written-consent point, which is what matters to a landlord, is exact.
- **The registrant limit where one registrant lives with immediate family and another doesn't** isn't addressed by the text. The row's plain example (unrelated roommates) keeps to what the definition clearly covers.

## Spot-check: five high-stakes rules
1. **A nonconforming rental use ends after 180 days of discontinuance** (`edu-nonconforming-use-lakewood`): Zoning Ordinance 17.12.3(A)-(D), 17.12.1.2-17.12.1.5, 17.12.2.1(C)(1), 17.12.2.2(C)(1), 17.2.8.3(A)-(D); Table 17.4.1 (Duplex row).
2. **The household caps on unrelated people and state law** (`edu-household-definition-lakewood`): Article 14 (17.14.2) Household items 1-5, the housekeeping-unit paragraph and three-person floor, Single Family Dwelling Unit; 17.1.6; C.R.S. 29-20-111(3), (4) with its source note (effective July 1, 2024).
3. **One registrant per household unless living with immediate family** (`edu-registered-offenders-lakewood`): Article 14 Household item 6 and its immediate family definition; Single Family Dwelling Unit; 17.1.6, 17.1.11; C.R.S. 29-20-111(3), (4); Municipal Code 1.16.020(A).
4. **ADU permit to an owner occupant, and the state's owner-occupancy bar** (`edu-accessory-dwelling-lakewood`): Zoning Ordinance 17.4.3.1(A)(1)-(10), Table 17.4.1 (ADU and single-family rows), 17.2.12.2(A)(1); C.R.S. 29-35-402(21)(a), 29-35-403(1), (2)(a)-(c), (3)(g), (4); Municipal Code 5.55.010 (Primary Residence; Short-Term Rental), 5.55.090(B).
5. **Tenant animal permits need the owner's written consent, and the pet count and harboring rules** (`edu-backyard-animals-permit-lakewood`, `edu-animal-noise-dog-license-lakewood`): Zoning Ordinance 17.2.12.1, 17.2.12.2(A)(1), 17.4.3.1(D)(1), (D)(2)(a)(ii), (v), (vi), (viii), (b)(ii), (v)-(vii), (E)(2)-(4), (12), (14), Table 17.4.1 (Animals, Small; Apiaries); Municipal Code 6.01.010 (Harboring; Household Pet A, B), 6.05.015(A), (B), 6.04.010(A), (B), 6.04.015(A), 6.04.016, 6.08.020(A), (C), (D).
