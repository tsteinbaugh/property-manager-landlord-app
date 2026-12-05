# Independent check, round 1 (SOP rule 80): 16 Loveland rows, 2026-12-05

Checker: a fresh agent that drafted none of the rows. Read only: no CSV edits, nothing fetched, no git. Sources, all from disk:
- `~/local-corpus-build/CO/loveland/chrome-2026-12-05/loveland-municode-2026-12-05.txt` (Supp. 14, through Ord. No. 6832) and `../SOURCES.txt`. Read whole: 1.01.010, 1.04.040, 1.08.010, 1.12.010, 1.32.030, 1.32.040; 6.04.010, 6.08.010 to 6.08.060, 6.12.010, 6.20.010 to 6.20.050, 6.28.010 to 6.28.050, 6.32.050; 7.16.020, 7.16.030, 7.16.220 to 7.16.260, 7.28.040, 7.32.010 to 7.32.070, 7.36.010, 7.40.010 to 7.40.060; 9.28.010, 9.41.010, 9.41.020; 12.24.030 to 12.24.037; 13.02.010 to 13.02.140; 15.04.020, 15.04.060 to 15.04.110, 15.04.190, 15.04.200, 15.04.210, 15.04.215, 15.04.220, 15.04.230; 15.12.010, 15.12.020; Title 16 whole (16.04.030 to 16.44.060); 17.03.01.03, 17.03.01.04, 17.04.030 to 17.04.080, 17.05.010.
- 2026 C.R.S. (`~/local-corpus-build/CO/_state/statutes/`), read whole: 12-115-116; 12-155-118(1) to (6); 13-10-113; 25-14-203 (definitions), 25-14-204(1)(p), (ff), 25-14-207(1), (2)(a); 31-15-401(1)(a) to (d); 38-12-301; 38-12-402(1); 38-12-506.
- Parent rows in `lease-clause-library/lease-clauses.csv` (VERIFIED): `edu-maintenance-duty-shift-co`, `edu-municipal-utility-lien-co`, `edu-nuisance-co`, `edu-no-recycling-notice-rule-co`, `edu-rent-control-co`, `edu-no-utility-transfer-cutoff-rule-co`; the CO clauses the rows name: `snow-removal`, `landscaping-irrigation`, `guest-policy`, `no-disturbance`, `governmental-fines-co`, `residential-use-only`, `parking-vehicle-rules`, `pet-policy`, `smoking-policy`.
- **Quote check:** my own script (`python3 -I`, scratchpad, paths as arguments, whitespace and curly quotes normalized) extracted all 41 double-quoted passages from the 16 titles and bodies and found 41 of 41 in the capture. Eight planted negatives ("to a height of more than six inches", "up to three additional unlawful vehicles", "within five days from the time such person knows", "greater than fourteen days within a six-month period", "It is lawful for a person who owns, manages", "Every tenant remains liable for violations", "shall be severally responsible to provide for collection service", "The unit may be owner-occupied") were all reported missing. After applying every replacement below to a copy: each old text occurs exactly once in its row's bodyText (and in no other field), and all 41 quotes still match.

**Result: 0 serious, 12 minor, 4 OK, plus one changed and one new citation line.**

- **Form:** all 16 rows are jurisdiction 0846465, ADDS, inactive, NEEDS_REVIEW, LANDLORD_EDUCATION, states CO. A script scan of titles and bodies for process words (Chrome, capture, Municode, saved, row, research, lead, unread, Claude, Taylor, citation, SOP, rule numbers, checker, drafter, statuses, corpus, search, "this entry") found one: the living-in-vehicles row's "which this entry doesn't cover" (fixed below). No title names the place. No row sends the landlord to the city with questions. No row says a local rule makes a state row untrue.
- **General penalty:** 1.12.010(A) and (C) are stated correctly in every row (fine "consistent with C.R.S. § 13-10-113", 364 days, both, costs, $15 surcharge, each day a separate offense); 13-10-113(1)(a), (b) read: $2,650 adjusted each January 1. Every row's route to it is right: Title 16 by 16.04.080 and 16.44.040(B); Title 15 by 15.04.230(B) (which supersedes the IPMC's own penalties); Title 6 by 6.32.050; 13.02.130(D) adds the $500 minimum; 7.40.060(C) has its own $200/$300/$500 and (D) sends 7.40.045 to 1.12.010. No borrowed penalty.
- **Who is responsible:** 16.04.040 "Owner" (assessor's owner, agent, "any person leasing, occupying or having control or possession") and 16.04.100 are carried correctly; the city-abatement steps of 16.44.050 run against "the owner or agent" and the lien against the owner, as the rows say. 7.16.020's "Owner" also includes the occupant, but 7.16.250(B) mails the certified lien notice to "the owner of the property" and the lien attaches to the lot, as the trash-fee row says.

## Answers to the drafter's questions

1. **Property maintenance row:** the A to Q list is fairly summarized (D, F and I, which delete the department, liability and stop-work sections, are inside the cited "(D) to (J)" range and need no mention). Not stating heat or occupancy rules is right with the base text unread; the row says plainly that the model code's text isn't printed in the city code. 15.04.220(A)'s 30/60 days and 16.44.020's table are two enforcement tracks the code keeps side by side (16.44.010(A) reaches Title 15 too); stating both, each with its own section, is right.
2. **Abatement sequence (16.44.050):** owner or agent, whole cost plus ten percent, 30 days after the bill, then a certified notice that failure to pay within ten days of the letter makes it a lien, then 3.50's lien and collection: the rows state it correctly. The ten percent should not be flagged in a body: C.R.S. 31-15-401(1)(d)(I) is a grant of power, the rows never say the figure is lawful or binding beyond the code's own words, and stating the city's figure only adds. Keep the point in notes.
3. **Trash fee lien (7.16.250):** (C) ("prior assessments", recording) and (D) ("prior special assessments", certification to the treasurer with a ten percent penalty) are two routes; "ahead of all other liens except general taxes and prior assessments, which the city may record, or certify" covers both safely. The 7.16.230(B) vacant-unit exemption is stated with all its conditions (unoccupied, prior application and approval, processing charge, showing no service of any kind will be used, notice before resuming). OK.
4. **Noise:** no "for the courts" sentence is needed. 7.32.010(C) reaches premises "owned or possessed by such person or under such person's control" in so many words; "knowingly" is the element, and the row already gives the course (act in writing once you know). OK.
5. **Contractor:** the reading of 15.04.200(C)(4)(b) for a whole rental is right (primary residence and personal use are both required). A rented part of the owner's own home is a real gap: whether "intended for the owner's personal use" reaches it is for the courts; fix below adds that sentence with the cautious course.
6. **Utility accounts:** 13.02.020(B) is right. 13.02.070 is right as to the termination notice (posted at the premises, or mailed to the billing address and to the service address if different), but the row's last paragraph says a landlord account holder gets the notices and also has them at the rental; the termination notice may be posted only. Fix below.
7. **Living in vehicles:** the 1.04.040 "for the courts" sentence and its cautious course are right. "Except where expressly permitted" should not be assigned to Title 18 when Title 18 wasn't read (and the sentence carried a scope note); fix below.
8. **Smoking:** not safe as written. 25-14-207(2)(a)(II)(B) keeps valid a local entryway radius under 25 feet adopted before January 1, 2019, and 25-14-203(7) refers to it; Loveland's 15-foot "Entryway" in 7.40.020 dates from Ord. 5839 (2013) with no later amendment in its history. So in Loveland the 15-foot radius is the measure, and "at least 25 feet unless a local exception the law allows applies" leaves the landlord guessing. Vaping stays covered by the state act (25-14-203(16); 207(2)(a)(I) bars a less stringent local rule except the entryway radius). Fix below, with a new citation line.
9. **Animals:** dwarf goats (exactly two, female or neutered, plus offspring under 12 weeks; Humane Society permit after a site inspection; shelter and 300-square-foot enclosure 15 feet from abutting lot lines unless the neighbor and the Humane Society consent; rear half of the lot; rabies at 12 weeks) and pot-bellied pigs (veterinary inspection certificate, spay or neuter unless a veterinarian excuses it, no breeding) are fairly summarized. The "owner" sentence is right. Two wording fixes below (the 6.08.010(A) defenses; the 6.08.050(B) fee waiver's condition).
10. **May/must and exceptions:** fixes below for dropped conditions in 16.32.020(B)(3), 16.28.030, 7.28.040, 16.40.010(D)(2)(g), 16.20.020(C)(b), 12.24.035 and 6.08.050(B).

## Rows

### edu-property-maintenance-code-loveland: OK
15.12.010 and 15.12.020(B), (K), (M), (O), (P), (Q) checked word by word; 304.14 as amended "in full" has no season, so "keep screens in place all year" follows from the text; the owner-occupied exception is kept. 15.04.060/070 (Fire Marshal for IPMC chapter 7), 15.04.080 with 1.08.010 (24 hours' notice unless emergency or consent; warrant on refusal or no response), 15.04.110, 15.04.210(A)(c), (d), (h) and (B) (15 calendar days, in writing), 15.04.220(A) and 16.44.010 (service, posting with a copy mailed to a non-resident owner, deemed receipt) all faithful. The 15.12.020(H) dangling pointer to 15.12.030 is correctly kept out of the body.

### edu-owner-stays-liable-loveland: MINOR (a lease can't shift the trash duty)
16.04.100 quoted exactly; 16.04.040 "Owner" faithful. But "a lease may make the tenant responsible for yard work, trash service or other upkeep ... as Colorado law allows" reads as if trash service can be put on the tenant by lease; the parent row and C.R.S. 38-12-505(1)(b)(IX), 38-12-506 say the receptacles and their service stay the landlord's duty except by the separate single-family agreement.

Replace (edu-owner-stays-liable-loveland, bodyText):
> So a lease may make the tenant responsible for yard work, trash service or other upkeep, and between you and the tenant that agreement can be enforced as Colorado law allows, but the city can still hold you to the duty if the tenant doesn't do it.

with:
> So a lease may make the tenant responsible for yard work or other upkeep that Colorado law lets you shift, and between you and the tenant that agreement can be enforced, but the city can still hold you to the duty if the tenant doesn't do it. Enough trash receptacles, serviced often enough, stay your duty under Colorado's habitability law unless shifted by the separate written agreement state law allows for a single-family home; the lease can still say who puts the containers out and brings them back.

### edu-contractor-license-loveland: MINOR (rented part of the owner's home; state cites)
15.04.200(B)(2), (C)(1) to (4), (D) to (G) faithful; 15.04.190(B), (E), 15.04.090, 15.04.230(A) faithful. Drafter's question 5: add the rented-part-of-own-home case. State paragraph: the electrical maintenance-and-repair exemption is in 12-115-116(4) and (6), and the routine plumbing repairs in 12-155-118(6)(a)(II) as well as (2); cite them.

Replace (edu-contractor-license-loveland, bodyText):
> or a city license of your own: the licenses require

with:
> or a city license of your own. Whether the exemption reaches part of your own home that you rent out, such as a room, a basement unit or the other half of a duplex you live in, is for the courts; the cautious course is a licensed contractor for permitted work there too. City licenses require

Replace (edu-contractor-license-loveland, bodyText):
> (C.R.S. 12-115-116(2), (4), 12-155-118(2))

with:
> (C.R.S. 12-115-116(2), (4), (6), 12-155-118(2), (6))

Replace (citations-local-CO.csv, `edu-contractor-license-loveland` C.R.S. §§ 12-115-116(2), (4), 12-155-118(2) line, citation):
> C.R.S. §§ 12-115-116(2), (4), 12-155-118(2) (owner exemptions from electrical and plumbing licensing don't cover rental property)

with:
> C.R.S. §§ 12-115-116(2), (4), (6), 12-155-118(2), (6) (owner exemptions from electrical and plumbing licensing don't cover rental property; maintenance, repair and routine plumbing exemptions)

### edu-trash-refuse-loveland: MINOR (burning exception)
16.12.020(A), (B), 16.12.070(A) to (C), 16.04.040 "Refuse container", 7.16.030(B)(3), 16.44.020(A), (C), 16.12.050 and 16.44.050 faithful; the state paragraph matches 38-12-506 and the parent row. "No burning of trash" drops 16.12.040's and 7.36.010's exceptions.

Replace (edu-trash-refuse-loveland, bodyText):
> No burning of trash, and no hazardous waste in the trash

with:
> No burning of trash except in an incinerator the state has approved (clean, dry, untreated wood may be burned in a stove or fireplace), and no hazardous waste in the trash

### edu-trash-fee-lien-loveland: OK
7.16.220 quoted exactly; 7.16.020 "Utility services", 7.16.230(B), 7.16.240(A), 7.16.250(A) to (D), 7.16.260 faithful (question 3 above). Adds to the parent row without contradicting it.

### edu-utility-accounts-loveland: MINOR (who gets the termination notice; presumption wording; state pointer)
13.02.010, .020 to .050, .080, .130, .135 faithful otherwise. 13.02.130(C)(1) presumes the person "caused or permitted" it where "responsible or partially responsible for payment, either directly or indirectly". 13.02.070: see question 6. The row also never points to the parent row, whose point (don't let landlord-name service be cut off) is the one a landlord holding the account needs; 15.12.020(B) (IPMC 102.2) adds the same duty locally.

Replace (edu-utility-accounts-loveland, bodyText):
> and paid, directly or indirectly, for the service is presumed to have caused it, until shown otherwise

with:
> and was responsible, directly or indirectly, for paying for the service is presumed to have caused or permitted it, until shown otherwise

Replace (edu-utility-accounts-loveland, bodyText):
> If the tenant holds the account, the shut-off notices go to the tenant at the rental; if you hold it, they come to you and are also posted or mailed at the rental.

with:
> The notice of intent is mailed to the account holder's billing address, and the notice of termination is either posted at the rental or mailed to that address and to the rental. If the tenant holds the account, both reach the tenant; if you hold it, the termination notice may only be posted at the rental, so watch for the notice of intent in your mail.

Replace (edu-utility-accounts-loveland, bodyText):
> tell your tenant about any locked gate or pet that blocks it.

with:
> tell your tenant about any locked gate or pet that blocks it. If an account in your name falls behind while a tenant lives there, pay it: Colorado's entry on utility transfers explains why letting service be cut off is treated as removing the tenant, and the city's property maintenance code bars an owner from causing a required utility to be shut off for an occupied home (see the entry on that code).

### edu-weeds-trees-loveland: MINOR (natural-area condition; "Property"; dangerous trees)
16.32.020(A) to (D), 16.04.040 "Weed", 16.44.020(D), (H), (I), 16.44.050, 16.44.060 faithful. Three dropped or shifted conditions: 16.32.020(B)(3) requires natural-area grasses to be kept healthy and not a threat to public health or safety; 16.04.040 "Property" says "all easements of record" and "parking areas", not "parking strip"; in 16.28.030 "which are dangerous to life or property" follows the whole list.

Replace (edu-weeds-trees-loveland, bodyText):
> or growing in a natural area (section 16.32.020(A) to (C))

with:
> or growing in a natural area in a way that keeps them healthy and poses no threat to public health or safety (section 16.32.020(A) to (C))

Replace (edu-weeds-trees-loveland, bodyText):
> and the sidewalk, curb, gutter and parking strip of an abutting street

with:
> recorded easements, and the sidewalk, curb, gutter and parking areas of an abutting street

Replace (edu-weeds-trees-loveland, bodyText):
> the owner must remove dead trees and dangerous dead or hanging limbs on the property

with:
> the owner must remove dead trees and dead or hanging limbs on the property that are dangerous to life or property

### edu-nuisances-outdoor-storage-graffiti-loveland: MINOR ("residential"; airtight containers)
16.04.050, 16.04.040 "Public nuisance", 16.16.020(C) (quoted exactly), 16.08.030/040, 16.04.090, 16.44.010 to 16.44.060, 16.04.060, 16.04.080 faithful; the 31-15-401(1)(c) "for the courts" paragraph matches the statute and the parent row. 16.36.020 applies to "residential premises", and 16.04.040 defines "Residential" as one-family or duplex homes on land zoned residential, so an apartment building isn't plainly covered; say so. 7.28.040 also excepts a dealer's stock (not any "for sale") and a container too small to trap a child.

Replace (edu-nuisances-outdoor-storage-graffiti-loveland, bodyText):
> On a residential lot, no owner or occupant may allow outdoor storage

with:
> On a residential lot (for this title, one-family or duplex homes on land zoned residential), no owner or occupant may allow outdoor storage

Replace (edu-nuisances-outdoor-storage-graffiti-loveland, bodyText):
> unless it is in use or for sale (section 7.28.040)

with:
> unless it is in use, kept for sale by a dealer, or too small for a child to be locked in (section 7.28.040)

### edu-chronic-nuisance-loveland: MINOR (summons condition; clause names)
16.04.040 definitions quoted exactly; 16.40.010(A) quoted exactly; (B), (C)(2), (C)(3), (D)(1), (E), (F) with 1.32.040 (20 days) faithful. 16.40.010(D)(2)(g)'s acknowledgment is conditional ("if the owner does not comply with the abatement plan"). The library has no clause on "compliance with law"; the matching CO clauses are `governmental-fines-co`, `no-disturbance` and `residential-use-only`.

Replace (edu-chronic-nuisance-loveland, bodyText):
> and an acknowledgment that a summons into municipal court may follow at once

with:
> and an acknowledgment that, if the owner doesn't comply with the plan, a summons into municipal court may follow at once

Replace (edu-chronic-nuisance-loveland, bodyText):
> The library's clauses on nuisances, disturbances and compliance with law make the tenant answerable to you

with:
> The library's clauses on nuisance abatement costs and fines, on disturbances and on residential use only make the tenant answerable to you

### edu-unlawful-vehicles-loveland: MINOR (cover conditions)
16.20.020 and its (A) to (C) and 16.04.040 "Unlawful vehicle" faithful; 16.44.020(G) right. In 16.20.020(C)(b) the repair exception attaches to "continuously covered", not to "good condition", and the cover must be made for outdoor use.

Replace (edu-unlawful-vehicles-loveland, bodyText):
> each is continuously covered by a commercial vehicle cover or well-secured tarp in one low-intensity or neutral color, in good condition (except while being actively repaired)

with:
> each is continuously covered (except while being actively repaired) by a commercial vehicle cover or well-secured tarp made for outdoor use, in one low-intensity or neutral color and in good condition

### edu-living-in-vehicles-tents-loveland: MINOR (unread Title 18; scope note)
16.24.010, 16.24.020 (quoted exactly), 16.04.040 definitions, 1.04.040 and 16.44.020(J) faithful; the "for the courts" sentence and course are right (question 7). The last sentence names Title 18 as the home of any permission without its having been read, and "which this entry doesn't cover" is a scope note in landlord-facing text.

Replace (edu-living-in-vehicles-tents-loveland, bodyText):
> The parts of the code that expressly permit such living, if any, are in the zoning code (Title 18), which this entry doesn't cover.

with:
> The rule yields only where another part of the city code expressly permits such living; the cautious course is to assume none applies to your rental.

### edu-noise-loveland: OK
7.32.010(A) to (C) (quoted exactly), 7.32.020 "Unreasonable noise" (quoted exactly), 7.32.040 table and the no-measurement proviso, 7.32.060(A), (F), 7.32.070, 9.28.010 and 6.20.020 faithful; question 4 above.

### edu-animals-loveland: MINOR (defenses; fee waiver condition)
6.28.010 quoted exactly; 6.04.010 "Owner" quoted exactly; 6.08.020, 6.08.030, 6.12.010(A), (C), (D), 6.20.010(A), (B), (G), 6.20.020(A), (C), 6.20.040, 6.20.050, 6.28.020, 6.28.040 faithful. 6.08.010(A)'s two exceptions are defenses to a charge, not exclusions; 6.08.050(B)(2) waives the fee only for an owner who is blind, deaf or otherwise physically disabled.

Replace (edu-animals-loveland, bodyText):
> it isn't a violation if the owner hasn't yet lived in the city 30 days or the animal is four months old or younger

with:
> it is a defense that the owner hadn't yet lived in the city 30 days or the animal was four months old or younger

Replace (edu-animals-loveland, bodyText):
> and the license fee is waived for a guide or service dog (section 6.08.050(B))

with:
> and the license fee is waived for the guide or service dog of an owner who is blind, deaf or otherwise physically disabled (section 6.08.050(B))

### edu-smoking-common-areas-loveland: MINOR (state entryway radius in Loveland)
7.40.030(A)(16) quoted exactly; 7.40.020 "Entryway" and "Smoking", 7.40.040(A)(1), 7.40.045, 7.40.050(A), 7.40.060(A) (quoted exactly), (C), (D), 9.41.010 "Public place", 9.41.020(D) faithful; 7.40.010's last sentence quoted exactly. See question 8.

Replace (edu-smoking-common-areas-loveland, bodyText):
> Colorado's Clean Indoor Air Act also bans smoking in the common areas of multiple-unit residential buildings, and its rules are wider than the city's: they cover vaping, and their entryway reaches at least 25 feet unless a local exception the law allows applies (C.R.S. 25-14-203(7), (16), 25-14-204(1)(p), (ff)).

with:
> Colorado's Clean Indoor Air Act also bans smoking in the common areas of multiple-unit residential buildings and at their entryways, and its smoking includes vaping, so treat vaping there as smoking (C.R.S. 25-14-203(16), 25-14-204(1)(p), (ff)). The state's entryway reaches at least 25 feet, but a local rule adopted before January 1, 2019 that sets a smaller radius stays valid (C.R.S. 25-14-203(7), 25-14-207(2)(a)(II)(B)); Loveland's 15-foot entryway dates from 2013 (Ord. No. 5839), so it is the measure here.

New citation row (10 columns):
```
edu-smoking-common-areas-loveland,LANDLORD_EDUCATION,0846465,"C.R.S. § 25-14-207(1), (2)(a) (local smoking rules; no less stringent local rule, except an entryway radius under 25 feet adopted before January 1, 2019, which stays valid)",READ,NEEDS_REVIEW,,2026-12-05,,Read whole 2026-12-05 from the 2026 C.R.S. title 25 text (round 1 checker); Loveland's 15-foot Entryway definition is 7.40.020 (Ord. 5839 § 2, 2013).
```

### edu-sidewalk-snow-loveland: MINOR (posting condition; civil liability)
12.24.030(A) and (C) quoted exactly; (B), 12.24.035 (five percent, 30 days, 3.50, general-tax laws) and 12.24.037 faithful; the description of the library's snow clause matches `snow-removal`. 12.24.035 allows posting only where no one is on the property or at the residence. "Either can be liable to someone hurt" restates 12.24.030(C) as settled; how a city ordinance's civil liability works beside Colorado's own law on injury claims against landowners is for the courts, with a course safe under any reading.

Replace (edu-sidewalk-snow-loveland, bodyText):
> in person, by leaving it with a family member over 15 who lives with them, or by posting it on the property

with:
> in person, by leaving it with a family member over 15 who lives with them, or, if no one can be found there, by posting it on the property

Replace (edu-sidewalk-snow-loveland, bodyText):
> The duty is yours as owner and the tenant's as occupant, and either can be liable to someone hurt.

with:
> The duty is yours as owner and the tenant's as occupant, and the code makes either liable to someone hurt; how that rule works alongside Colorado's own law on injury claims is for the courts, and the safe course under any reading is to see that the walk is cleared within 24 hours.

### edu-affordable-housing-deed-restriction-loveland: OK
17.04.040(A)(3)(b) and (B)(2)(a) quoted exactly; (A)(4)(b), (B)(3)(b) (five to 50 years by fee waived), 17.03.01.04(B), 17.04.030, 17.04.060, 17.04.080 ("and has not been rented" quoted exactly) and 17.05.010 "Affordable" faithful; 38-12-301(2)(a), (b) read and stated correctly. "Keep the rent within the published limit" is a cautious course, and the row says the recorded restriction may add to the rules. The 17.05.010 pointer to 17.02.030 is correctly kept out of the body.

## CITATIONS

All 39 lines checked against the rows and the capture: every section cited exists under that number, ranges cover the sections the bodies cite (for example 16.04.060 and 16.04.080 inside 16.04.010 to 16.04.120; 6.08.050 inside 6.08.010 to 6.08.060; 16.12.050 inside 16.12.010 to 16.12.080), Ord. No. 6818 (June 2, 2026) matches 15.12.010 and 15.12.020's histories, and every line is READ / NEEDS_REVIEW, last checked 2026-12-05. Two changes, both given above: the contractor row's C.R.S. line (replace) and one new line for the smoking row (25-14-207).
