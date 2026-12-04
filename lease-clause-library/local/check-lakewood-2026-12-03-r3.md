# Independent check, round 3 (SOP rule 80, last round): 16 Lakewood rows, 2026-12-03

Checker: fresh agent. It drafted none of the rows and wrote neither round 1 nor round 2. Read only: no CSV edits, nothing fetched. Sources, all from disk: `~/local-corpus-build/CO/lakewood/code-2026-12-03/derived/reading-order.txt` (Supp. No. 15). Read whole: 1.16.020(A); 3.01.230 (Lodging Services); 3.01.240; 3.01.250 (intro, (A) to (C), (F), (G)); 3.01.310; 3.01.320; 3.01.410(A) to (F); 3.01.420(M); 3.01.430 intro and (I); 3.01.510(A) to (E)(1); 3.03.010 to 3.03.080; 5.55.005 to 5.55.140; 6.04.015 to 6.04.017; 8.12; 8.14; 9.26.010; 9.31; 9.38; 9.43.020, 9.43.040 and 9.43.085; 9.52.080; 9.80.010 (the definitions used), 9.80.020 to 9.80.170; 9.85; 13.04.010, 13.04.080 and 13.04.090; 14.19; 14.30; 15.03. State corpus: 18-18-406(3)(a); 25-7-142(2)(j); 25-14-203(7) and 25-14-204(1)(p), (ff); 31-15-401(1)(c). Library rows read: no-sublet-assign, snow-removal, parking-vehicle-rules, smoking-policy, pet-policy, appliances-included, landlord-maintenance.

**Result: 0 serious, 2 minor (in 2 rows).**

**Round 2's fixes** (held-in-trust rule tied to city sales tax; the "informal commercial enterprise" license exception with the tax still due; the vehicles row's 31-15-401(1)(c) sentence and citation row; the marijuana under-21 defense limited to medical grows) are accurate, grammatical and drop no exception.

**Quotes:** every quote matches the code ("A long-term renter is not an 'Owner'"; "not lawfully inhabited by human beings for a period in excess of 30 days"; "may be the Owner or any other designated natural person residing within 25 miles of the City"; "THIS PROPERTY IS MANAGED BY" and "TO REPORT PROBLEMS OR CONCERNS CALL").

**Local law over state law:** no row says local law overrides state law. The 68-degree paragraph says the state statement "is about state law" and that Colorado's rules still apply. 9.80.140(A)'s own "superseded" sentence is rightly left out.

**Notes in landlord text:** none in any title or bodyText.

**Citation rows:** every source cited in each bodyText has a citation row, except the one the marijuana finding below adds.

## FINDINGS

### edu-property-maintenance-code-lakewood: MINOR (says the city's own rules cover every deleted subject; the code doesn't say so, and grading and sidewalks have no general counterpart)

Source, 14.19.040(B)(1), (2), (4): "Subsections 302.1 through 302.5 are deleted." "Subsections 302.8 through 302.9 are deleted." "Section 308 is deleted." 14.19.040(A)(2), 102.2 as replaced: "Where, in a specific case, there is a conflict between a provision of the International Property Maintenance Code and a provision of Title 9 of the Lakewood Municipal Code, the provision of Title 9 shall control."

Chapter 14.19 gives no reason for the deletions and names no replacement. Chapters 9.80, 9.85 and 8.14 cover weeds, rodents, vehicles, junk, rubbish, graffiti and trash. Nothing in the code read covers grading and drainage (302.2) or sidewalks and driveways (302.3) in general: 9.80.170(L) reaches drainage ways and private driveways only where a rezoning, plat, site plan or other approved development document requires them. "Cover those subjects instead" is wider than the text.

Replace:
> The city's own nuisance, graffiti and trash rules cover those subjects instead, and where the property maintenance code conflicts with Title 9 of the city code, Title 9 controls (section 102.2 as amended).
with:
> The city's own nuisance, graffiti and trash rules cover many of those subjects, and where the property maintenance code conflicts with Title 9 of the city code, Title 9 controls (section 102.2 as amended).

### edu-home-marijuana-grow-lakewood: MINOR (private-property use sentence reads as unrestricted; the smoking chapter still bans marijuana smoke in a multi-unit building's common areas)

Sources:
- 9.43.040(C): "It shall not be an offense under subsection (A) of this section if the conduct is occurring on private residential property and the person displaying, consuming, or using the marijuana is: 1. An owner of the property; 2. A person who has a leasehold interest in the property; or 3. Any other person who has been granted express or implied permission ..."
- 9.38.030(A)(15): smoking is banned in "Restrooms, lobbies, hallways, and other common areas in public and private buildings, condominiums, and other multiple-unit residential facilities".
- 9.38.020: "Smoking means the burning, heating, electrical ignition or vaporizing of a lighted cigarette, cigar, pipe, electronic smoking device, or any other matter or substance that contains tobacco, nicotine, marijuana ..."
- 9.38.045: the marijuana exception covers only "private homes or private residences; except that this chapter shall apply if such home or residence is being used for child care or day care."

9.43.040(C) excuses only the open-and-public-use offense in 9.43.040(A). "Under the city's rules" reads as all of the city's rules, but smoking marijuana in an apartment building's hallways or lobby is still banned by 9.38.030(A)(15). The common areas of a multi-unit building are private residential property, so a landlord could take the sentence as allowing it there.

Replace:
> Using marijuana on private residential property isn't public use under the city's rules when done by the owner, a tenant, or someone the owner or tenant has allowed (section 9.43.040(C)); your lease can still forbid it.
with:
> Using marijuana on private residential property isn't public use under the city's public-use rule when done by the owner, a tenant, or someone the owner or tenant has allowed (section 9.43.040(C)). Smoking it in the lobbies, hallways and other common areas of an apartment building or condominium is still banned (sections 9.38.030(A)(15), 9.38.045), and your lease can forbid it anywhere.

In `notes`, replace:
> 9.43.090 (no cultivation facilities) not stated.
with:
> 9.43.090 (no cultivation facilities) not stated. 9.43.040(C) excuses only the 9.43.040(A) offense; 9.38.030(A)(15) and 9.38.045 (smoking, which includes marijuana, banned in multi-unit common areas; only private homes excepted) read 2026-12-03 and stated, as in edu-smoking-common-areas-lakewood.

In `citations-local-CO.csv`, add:
> edu-home-marijuana-grow-lakewood,LANDLORD_EDUCATION,0843000,"Lakewood Municipal Code §§ 9.38.020, 9.38.030(A)(15), 9.38.045",READ,NEEDS_REVIEW,,2026-12-03,,"Read 2026-12-03. Smoking includes marijuana (020); banned in common areas of multiple-unit residential facilities (030(A)(15)); marijuana exception only for private homes or residences not used for child care (045)."

## OK

- `edu-short-term-rental-lakewood`: 5.55 read whole. Accurate: the license (020(A)), the 29-day definition and its exclusions (010(V)), owner only and "A long-term renter is not an 'Owner'" (010(R)), primary residence and ADU (010(T), 090(B)), one contract at a time, the license number and display (090(E), (F)), the application contents (030(A), (B)), certified-mail notice to abutting occupants within ten days (110), fees by resolution (040), renewal 45 days ahead and no use after expiry (030(C)), safety minimums (050(A), (C)), transfer and change reports (100), the denial and show-cause grounds ("among other things", 060(A), 070(A)), mediation (120(E)), 080(C), 120(A), (C), (D) and the general penalty. The library's subletting clause does bar short-term rental programs.
- `edu-lodging-tax-lakewood`: accurate, including round 2's fixes. Rates (410(A)(1), 3.03.050), the natural-person written-agreement exemption in both codes, "only exemptions" and clear and convincing evidence (430), the provider's burden (3.03.080(B)), the $20 fee that may rise and the $30 late charge (320), two-year term and 30-day change report (310(C), (E), (G)), the receipt and no-absorbing rule (240, incorporated by 3.03.040(A)), filing before the 20th (250(C), 3.03.060), joint liability of third-party collectors (250(B)), disputed exemptions (3.03.080(C); 3.01.250(G) says the same for sales tax), penalties and lien (510(B), (E)).
- `edu-vacant-property-registration-lakewood`: 15.03 read whole. Accurate: the definitions, the exclusions, the open question on a single unit, the registration timing and contents, fees (030), the plan (040), the inspection (050), upkeep and sign (060), 070(A), notice and abatement (080, 085), joint and several responsibility (085(B)(2), 090(B)), strict liability (100) and 110.
- `edu-energy-benchmarking-lakewood`: 14.30 read whole. Accurate: coverage and owner, deadlines and report contents, 24-month records, the state schedule, extensions ("for example"), cure periods, the $2,000 penalty, the lien, 080(G) and the 14-day appeal. The state's 50,000 square feet matches 25-7-142(2)(j)(I).
- `edu-water-sewer-owner-liable-lakewood`: 13.04.080(A) to (F), 13.04.010(B) and 13.04.090 are accurate.
- `edu-trash-containers-removal-lakewood`: 8.14 read whole. Accurate: owner and tenant defined, containers and bags, the dumpster triggers, placement and the 48-hour curb limit, roll-offs, weekly removal by the owner, disposal, the two enforcement routes (050), the 72-hour notice, the fees ($108, $216, $352, $514, $162, $270) and the lien.
- `edu-sidewalk-snow-lakewood`: 9.31 read whole. Accurate, including the $25 to $300 fine with each day separate. The snow-clause paragraph matches the library's snow-removal text.
- `edu-weeds-rubbish-rodents-lakewood`: 9.80.020 to 9.80.170 read. Accurate: each listed condition, the rodent duty, 025, firewood and vehicle-storage limits, declared nuisances, the remedies, the fees and the lien, and the 31-15-401(1)(c) sentence.
- `edu-vehicles-parking-lakewood`: 9.80.010 and 9.80.020(B) to (D), (G), 9.80.140 read. Accurate, including round 2's 31-15-401(1)(c) sentence.
- `edu-graffiti-lakewood`: 9.85 read whole. Accurate: the owner definition, the five-day notice, immediate city removal, the hearing demand, the 30-day order, the fees and the lien, "no fine in the chapter", and 15.03.060(B).
- `edu-smoking-common-areas-lakewood`: 9.38 read whole; 25-14-203(7) and 204(1)(p), (ff) read. Accurate, and the two open questions are stated with the cautious course.
- `edu-solid-fuel-high-pollution-days-lakewood`: 8.12 read whole. Accurate: the definitions, the high pollution day ban and three-hour burndown, defenses (not exemptions), the one-year low-income exemption, the 1993 installation rule and inspections. "May also" for 25-7-106.3 is properly hedged.
- `edu-animal-noise-dog-license-lakewood`: 9.52.080 and 6.04.015 to 6.04.017 are accurate.
- `edu-discarded-appliances-lakewood`: 9.26.010 is accurate, including the seller exception.
- `edu-property-maintenance-code-lakewood`, `edu-home-marijuana-grow-lakewood`: accurate apart from the findings above (102.2, 109.2, 109.3, 304.14 and 602.3 replacement texts with both exceptions; 14.19.050; 9.43.020 and 9.43.085(A) to (C); 18-18-406(3)(a)(II)(A)).
- Titles match their rows; landlord text is plain and grammatical.
