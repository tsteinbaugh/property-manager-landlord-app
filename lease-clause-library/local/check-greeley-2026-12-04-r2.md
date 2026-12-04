# Independent check, round 2 (SOP rule 80): 19 Greeley rows, 2026-12-04

Checker: a fresh agent that did not draft the rows or apply round 1. Read only: no CSV edits, nothing fetched. Sources, all from disk:
- `~/local-corpus-build/CO/greeley/code-2026-12-03/derived/columns.txt` (column-split copy of the publication PDF). Sections read whole: 1-5; 1-229, 1-230, 1-261, 1-262; 1-291 to 1-297; 2-1029, 2-1036, 2-1045 to 2-1048, 2-1050; 6-90(4), 6-112, 6-277 to 6-281, 6-285, 6-287, 6-290, 6-292, 6-295; 12-2(a), 12-3, 12-6 to 12-8, 12-10 to 12-12; 12-152 to 12-156; 12-240 to 12-243, 12-245; 12-269 to 12-271, 12-273; 12-325, 12-329; 12-409 to 12-414; 12-502, 12-503, 12-564, 12-568; 12-606 to 12-608; 14-1, 14-2 (opening); 14-283, 14-285; 14-382 to 14-386; 14-490 to 14-492; 16-610; 18-194 to 18-196; 20-152, 20-155, 20-157, 20-158; 20-193; 20-223; 20-226; 20-330, 20-331; 20-973, 20-974 (furniture); 22-192 to 22-196, 22-198 to 22-202, 22-204, 22-205; 24-104; 24-402 (Dwelling, single-family; Boarding house); 24-403.c; 24-706; 24-1104.f to h; 24-1301 (Family; Dwelling unit).
- State corpus (2026 C.R.S.): 13-10-103, 13-10-113 (whole); 18-18-406(3)(a); 25-1.5-106(8.5)(a.5), (8.6)(a); 25-14-204(1)(p); 25-18.5-103, 25-18.5-104 (whole); 29-20-111 (whole); 30-11-107.5(1); 40-10.1-405(3)(a), (b).

**Result: 0 serious and 6 minor findings in 6 rows (8 text replacements, 1 notes replacement, 1 citation replacement, 1 citation row added); 13 rows OK.**

**Round 1's fixes:**
- **13-10-103 wording (registered offenders, lodging tax, camping):** accurate both ways. 13-10-103 lets a home rule city's charter or ordinance supersede article 10 except listed provisions, which name 13-10-113(1.5) but not (1)(a). The rows say the 364-day cap "is one a home rule city's charter or ordinances may supersede" and print Greeley's one year, without saying that Greeley's ordinance has in fact superseded it. Grammatical; the citation rows match. No other Greeley row states 364 days.
- **IPMC 307/308:** the row now quotes the facts correctly (22-193 lists 308; 22-204's heading names 308, its text deletes 307; 1-5(a) says a catchline is no part of the section; 1-5(b) agrees) and gives a cautious course covering both. One gap: the row never says what section 307 is, so the handrail advice has no visible link to it (below).
- **Drug lab, lodging definition, chronic nuisance (38-12-402(1)), camping title, lead-line title and testing notice:** accurate against the sections; no exception dropped. The vehicles fix is accurate as far as it goes, but the row omits 16-610(e)'s form-before-towing rule, and the round-1 sentence's "the towing carrier's permission" reads backward (below).

**Every row:**
- Quotes match the column copy.
- No row says local law overrides state law; the household row says the state rule controls.
- No research or team notes in any title or bodyText; no field is wrapped in literal quotation marks.
- Penalties match each chapter: chapter 9 of title 1 for 6-295, 14-386, 14-491(c), 14-285 (through 1-229(b)) and 12-156/12-329 (misdemeanor infraction, 1-229(c)); chapter 10 for title 12's chapter 1, refuse, graffiti and weeds, 18-195, 20-193(g)(3), 22-194/22-196, 24-104.c and 24-1104.g; and 20-223(d) and 20-226(e) for their own fines.

## FINDINGS

### edu-property-maintenance-code-greeley: MINOR (the row never says what section 307 covers, so the handrail advice is unexplained)

Source, 22-204: "Sec. 22-204. Section 308 deleted; rubbish and garbage. Sec. 307 of the property maintenance code is deleted in its entirety."

The cautious course tells the landlord to "keep handrails and guardrails in good repair", but nothing in the row says that section 307 of the 2021 model code covers handrails and guardrails. The row's own notes give that numbering.

Replace:
> but the text of section 22-204 deletes section 307, and the code says
with:
> but the text of section 22-204 deletes section 307, the model code's handrails and guardrails section, and the code says

### edu-chronic-nuisance-greeley: MINOR (service drops its condition and its completion rule; 2-1050 drops the "manage" alternative)

Source, 2-1029(h): "In all code violation cases, personal service upon respondent is preferred. ... In the event that personal service cannot be made at the location of the violation, the notice of violation may be served upon a respondent by posting a copy of the same in some prominent place on the real property location of the violation, and sending a copy to the owner, tenant, agent, and/or all other persons known to have an interest in the real property by first class mail ... Service shall be deemed completed seven calendar days after the copy of the notice of violation is mailed, whether or not the notice is actually received."

Posting and mailing are a fallback, not an equal option. The row's advice to act on any notice at once also depends on the rule that service is complete whether or not the notice arrives.

Replace:
> Greeley's notices are served in person, or by posting on the property and mailing to the owner, tenant, agent and others known to have an interest (section 2-1029(h)).
with:
> Greeley serves notices in person where it can; if that can't be done at the property, it posts the notice there and mails a copy to the owner, tenant, agent and others known to have an interest, and service is complete seven days after mailing, whether or not the notice is received (section 2-1029(h)).

Source, 2-1050(2): "At the time the activity or activities occurred, the party, owner or lessee of the property, had reasonably effective means in place to prevent such activity or activities from occurring on the property or to manage them if prevention is not reasonably practicable."

Replace:
> and you had reasonably effective prevention in place, such as security cameras, security services, fencing or on-site staff (section 2-1050).
with:
> and you had reasonably effective means in place to prevent it, or to manage it where prevention isn't reasonably practicable, such as security cameras, security services, fencing or on-site staff (section 2-1050).

### edu-smoking-common-areas-greeley: MINOR (says the ban doesn't reach homes, though its 25 feet run "in any direction" from hallways and lobbies)

Source, 12-153: "Smoking is prohibited in public places or common areas, as defined by this article, and within 25 feet in any direction of a public place or common area, with the exception of private smoking clubs as defined in section 24-1301."

Source, 12-152: "Common areas means lobbies, hallways, elevators, restrooms or other enclosed indoor areas where people are likely to gather in close proximity."

The code has no exception for private homes. The row already applies the 25 feet to balconies and patios, but then says that inside the home only the lease sets the rules. For an apartment that opens onto a shared hallway, whether the ban reaches inside the home isn't settled by the text.

Replace:
> - **Inside the home.** The city's ban covers public places and common areas; it doesn't list private homes. Inside the home, the library's no-smoking clause and the property's Smoking card set the rules.
with:
> - **Inside the home.** The city's ban names public places and common areas, not private homes, but its 25 feet run in any direction, and the code doesn't say whether they reach inside a home that opens onto a shared hallway or lobby; that is for the courts. The cautious course in an apartment building is a smoke-free lease for those homes. Inside the home, the library's no-smoking clause and the property's Smoking card set your own rules.

### edu-watering-rules-greeley: MINOR (drops "excessive" from the runoff rule)

Source, 20-223(c): "It is unlawful for any person or entity to cause or knowingly allow the excessive runoff or pooling of city water from, upon, or adjacent to property under such person's or entity's ownership or control."

Replace:
> or to run off or pool, on property you own or control (section 20-223(a) to (c)).
with:
> or to run off or pool excessively, on property you own or control (section 20-223(a) to (c)).

### edu-vehicles-rvs-greeley: MINOR (omits 16-610(e)'s notice form needed before any private tow; two unclear phrases)

Source, 16-610(e): "The city shall provide notification stickers to private property owners, upon request and free of charge, for placement on apparently abandoned vehicles. ... the private property notice shall include an affidavit for signature by the person placing the notice. No vehicle shall be towed from private property unless the notification form has been completed in full by the person placing the notice at least 24 hours prior to removal."

Source, 14-283(a): "Abandon means to leave a thing with the intention not to retain possession of or assert ownership over it."

Source, C.R.S. 40-10.1-405(3)(a)(IV): "The towing carrier has received documented permission, which must not be automated or preapproved, for each individual tow of the vehicle, within the twenty-four hours immediately preceding the tow, from the following person ..."

A landlord who tows without the completed form breaks the city's rule. "Meaning to give up possession of it" reads as a definition rather than as intent. "The towing carrier's permission" reads as permission the carrier gives, when it is permission the carrier receives.

Replace:
> **Abandoned vehicles.** Leaving a vehicle on private property, meaning to give up possession of it, without the express consent
with:
> **Abandoned vehicles.** Leaving a vehicle on private property with no intention of keeping possession of it or claiming it, without the express consent

Replace:
> The owner or lessee of the property, or an authorized agent, may have an abandoned vehicle towed and stored by a towing operator under the city's towing rules (section 16-610(b)). State law's rules for towing from private property, such as posted signs and the towing carrier's permission for each tow, apply too (see Colorado's entry on towing).
with:
> The owner or lessee of the property, or an authorized agent, may have an abandoned vehicle towed and stored by a towing operator under the city's towing rules (section 16-610(b)). No vehicle may be towed from private property unless the person who put the notice on it has completed the city's notification form, which includes a signed affidavit, at least 24 hours before removal; the city supplies the notices free on request (section 16-610(e)). State law's rules for towing from private property, such as posted signs and the documented permission the towing carrier must receive for each tow, apply too (see Colorado's entry on towing).

In `notes`, replace:
> Towing: the row cites only the city's sections (14-283(b), 16-610(b)); C.R.S. title 42 rules on private tows, which 16-606 and 16-607 incorporate, were not read and aren't stated.
with:
> Towing: the row cites the city's sections (14-283, 16-610(b), (e)) and points to Colorado's entry on towing for the state's private-tow rules (C.R.S. 40-10.1-405(3), read in round 1); C.R.S. title 42 rules on private tows, which 16-606 and 16-607 incorporate, were not read and aren't stated.

In `citations-local-CO.csv`, in `citation`, replace:
> Greeley Municipal Code §§ 14-283, 16-610(b) (abandoned vehicles on private property; private tow)
with:
> Greeley Municipal Code §§ 14-283, 16-610(b), (e) (abandoned vehicles on private property; private tow; notice form)

In `citations-local-CO.csv`, in `notes`, replace:
> owner, lessee or agent may have an abandoned vehicle towed and stored (16-610(b)).
with:
> owner, lessee or agent may have an abandoned vehicle towed and stored (16-610(b)); no tow from private property unless the city's notification form, with the placer's affidavit, was completed at least 24 hours before removal (16-610(e)).

### edu-household-definition-greeley: MINOR (cites 1-261 in bodyText with no citation row)

Source, 1-261(a): "In addition to fees and costs assessed by the administrative hearing officer, a respondent found liable for each violation of this Code shall pay a fine of not more than $1,000.00, pursuant to the fine schedule below."

The bodyText ends "(sections 24-104, 1-261)". The row's citation rows cover 24-104 but not 1-261.

In `citations-local-CO.csv`, add:
> edu-household-definition-greeley,LANDLORD_EDUCATION,0832155,"Greeley Municipal Code §§ 1-261, 1-262 (administrative code violation sanctions)",READ,NEEDS_REVIEW,,2026-12-04,,"Read whole 2026-12-04 (Ord. No. 32, 2022). Fine up to $1,000 per violation; at least $100, $250 and $500 for a first, second and third or later violation within 24 months; abatement costs under 2-1035; each day a separate violation (1-262)."

## OK

- edu-registered-offenders-greeley
- edu-self-referral-lease-greeley
- edu-indoor-heat-greeley
- edu-water-sewer-owner-liable-greeley
- edu-drug-lab-cleanup-greeley
- edu-lead-service-lines-greeley
- edu-home-marijuana-grow-greeley
- edu-lodging-tax-greeley
- edu-home-occupation-greeley
- edu-sidewalk-snow-greeley
- edu-weeds-greeley
- edu-refuse-graffiti-greeley
- edu-camping-greeley
