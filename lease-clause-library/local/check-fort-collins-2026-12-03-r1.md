# Independent check, round 1 (SOP rule 80): 24 Fort Collins rows, 2026-12-03

Checker: a fresh agent that did not draft the rows. Read only: no CSV edits, nothing fetched. Sources, all from disk:
- `~/local-corpus-build/CO/fort-collins/code-2026-12-03/derived/reading-order-joined.txt`, with the layout text `municipal-code.txt` and the OCR copies `derived/ocr/p921.txt` to `p924.txt`.
- City Code sections read whole: 1-15; 4-116, 4-117, 4-121, 4-196; 5-221, 5-237 to 5-309; 5-47 (all items); 9-2 items 57, 58 and 60; 9-4; 12-16 to 12-33; 12-56 to 12-69; 12-141 to 12-143; 12-201 to 12-208; 12-221 to 12-224; 13-16 to 13-25; 15-640 to 15-653; 17-129 to 17-133; 20-30 to 20-33; 20-41 to 20-45; 20-92 to 20-96; 20-102, 20-103; 20-105 to 20-107; 20-110 to 20-146; 24-42 to 24-45; 25-241 to 25-266; the sales tax definition of "lodging services" and 25-73(10); 26-95, 26-166, 26-257; 26-711 to 26-723; 27-57 to 27-59.
- State corpus: C.R.S. 31-15-401(1); 25-14-203(7), 25-14-204(1), 25-14-207(2); 24-34-502(1); 30-11-107.5(1).
- Parent rows in `lease-clauses.csv`.

**Result: 0 serious, 19 minor findings in 15 rows.**
- No row says local law overrides state law. No row has research or team notes in its title or bodyText.
- Quotes match the corpus, including the OCR pages. Code page 20-16 is `p924.txt` (20-106 and 20-107), as the drafting log says.

State-law interplay checked:
- **Heat (edu-heating-duty-co):** the state row's "Colorado sets no minimum indoor temperature" is a statement of silence. The city's 68°F (602.2, 602.3 as amended) only adds to it. The row handles this as the verified Boulder row does.
- **Discrimination (24-34-502):** 24-34-502(1)(a) lists more classes than F.C.C. 13-16 (creed, familial status, veteran or military status, ancestry; source of income elsewhere). The row's "Colorado's law protects more groups" is right. So is its statement that the city's sex-restriction exception (13-18(e)(1)) doesn't excuse what state or federal law forbids. Disability is covered in housing by 13-16's closing sentence, as the row says.
- **Smoking (25-14):** 25-14-204(1)(p) and (ff) are right. 25-14-207(2)(a)(II)(B) is right: the 20-foot radius in 12-61 dates from 2002 and 2013. But the "entryway" definition the row cites is **25-14-203(7)**, not 25-14-103(7); 25-14-103 is repealed (finding below).
- **Utility shutoffs:** 26-713(c)-(d) lets the city disconnect water or electric service after written notice and a hearing on request. Item W of the Boulder round-1 check settled that the state rows' sentence on municipal water shutoffs is overbroad, and these rows follow that. Every row that touches the city's utilities keeps 102.2's no-shutoff rule and the state rule against cutting off a tenant's utilities.
- **Nuisance (31-15-401(1)(c)):** quoted correctly. The two nuisance rows open with "State law still controls" and then say the statute's reach over a home rule city is for the courts. Those two sentences contradict each other (finding below).
- **Rental registration:** the state row's statements of silence are about state law, and that row already sends landlords to local rules. No flag is needed.
- **County lodging tax (30-11-107.5(1)):** a county lodging tax "does not apply within any municipality levying a lodging tax". Fort Collins levies one (25-242), so the lodging row's pointer to Larimer County's taxes is wider than the law (finding below).

## FINDINGS

### edu-rental-registration-fort-collins: MINOR (grounds for denial incomplete)

Source, 5-290(a): "(1) Registering the long-term residential rental dwelling unit would violate any applicable federal, state, or local law ... (2) The premises ... does not comply with the requirements of the Land Use Code or with any applicable provisions of Chapters 5, 9, 12 or 20 of this Code. ... (3) The applicant fails any inspection, fails to obtain necessary permits for the premises of the long-term residential rental dwelling unit or is in violation of any applicable federal, state, or local law".

The row leaves out (3). Failing an inspection is the ground a landlord is most likely to meet.

Replace:
> The city may refuse a registration if registering the unit would break a law, or if the premises don't meet the Land Use Code or chapters 5, 9, 12 or 20 of the code (section 5-290).
with:
> The city may refuse a registration if registering the unit would break a law; if the premises don't meet the Land Use Code or chapters 5, 9, 12 or 20 of the code; or if the applicant fails an inspection, hasn't obtained the permits the premises need or is breaking the law (section 5-290).

### edu-housing-standards-fort-collins: MINOR (area-well guard rule stated wider than 304.20)

Source, 5-47 item 24, 304.20: "All area wells, stair wells, light wells and any other bulkhead enclosures attached to any building shall be protected with guards conforming to this section around the entire opening, or be provided with an equivalent barrier, when such wells are located less than thirty-six (36) inches (194 mm) from the nearest intended walking surface and are deeper than thirty-six (36) inches below the surrounding ground level, with the side walls of such well having a slope steeper than two horizontal to one vertical. Exceptions: ... 2. Area wells provided for emergency escape and rescue windows may be protected with approved grates or covers that are releasable or removable from the inside".

Replace:
> Area wells, stair wells and light wells near walking surfaces need guards (section 304.20).
with:
> Area wells, stair wells and light wells within 36 inches of a walking surface that are more than 36 inches deep with steep sides need guards or an equivalent barrier; a well for an escape window may instead have a grate or cover that releases from inside (section 304.20).

### edu-short-term-rental-fort-collins: MINOR (primary rental definition widened; tenant sentence overstated)

Source, 15-641: "Short term primary rental shall mean a dwelling unit that is a primary residence of which a portion is leased to one (1) party at a time for periods of less than thirty (30) consecutive days." 15-642: "No person may lease to any person, or use, any dwelling unit as a short term primary rental or short term nonprimary rental within the City unless a license to rent such dwelling unit has been first issued". 15-644(a)(1), (b)(1): the applicant must show "that the applicant is the owner of the dwelling unit".

1. The definition says "a portion", not "part or all".

Replace:
> part or all of the owner's primary residence
with:
> a portion of the owner's primary residence

2. 15-642 asks whether the dwelling unit has a license, not who hosts the stay. Only an owner can hold a license, so a tenant can't license a home. But the code doesn't bar short stays in a home the owner has licensed.

Replace:
> A tenant therefore can't host stays under 30 days in a home rented from you.
with:
> A tenant can't hold a license, so a tenant can't lawfully host stays under 30 days in a home rented from you unless you have licensed the home yourself.

### edu-lodging-tax-fort-collins: MINOR (county lodging tax doesn't apply in the city; § 1-15 not in the citation row)

Source, C.R.S. 30-11-107.5(1): a county "may levy a county lodging tax of not more than six percent on the purchase price paid or charged to persons for rooms or accommodations ...; except that the tax does not apply within any municipality levying a lodging tax." F.C.C. 25-242 levies a 3 percent city lodging tax.

Replace:
> The short-term rental license is separate (see that entry), and Colorado's and Larimer County's own taxes on short stays, in Colorado's entry on taxes on rent, may also apply.
with:
> The short-term rental license is separate (see that entry). Colorado's own taxes on short stays, in its entry on taxes on rent, may also apply, but a county lodging tax doesn't apply inside a city that levies its own lodging tax, as Fort Collins does (C.R.S. 30-11-107.5(1)).

In `citations-local-CO.csv`, add:
> edu-lodging-tax-fort-collins,LANDLORD_EDUCATION,0827425,C.R.S. § 30-11-107.5(1),READ,NEEDS_REVIEW,,2026-12-03,,"Read 2026-12-03 (state corpus, crs2026-title-30.txt). A county lodging tax ""does not apply within any municipality levying a lodging tax""; Fort Collins levies one (F.C.C. 25-242)."

The bodyText cites "sections 25-249, 1-15", but the citation row has no § 1-15.

In `citations-local-CO.csv`, in `citation`, replace:
> Fort Collins City Code §§ 25-241 to 25-266 (lodging tax); §§ 25-73, 25-75 (sales tax on lodging services)
with:
> Fort Collins City Code §§ 25-241 to 25-266 (lodging tax); §§ 25-73, 25-75 (sales tax on lodging services); § 1-15

### edu-utility-owner-liable-fort-collins: MINOR (deposit is a set amount, and only in two cases)

Source, 26-715: "The City may at any time require a deposit if the customer has no history with the utility or has received one (1) or more turn-off notices for delinquency within the past twelve (12) consecutive billing periods. The amount of the deposit shall be two (2) times the estimated monthly bill".

Replace:
> It may require a deposit of up to twice the estimated monthly bill (section 26-715).
with:
> It may require a deposit of twice the estimated monthly bill from a customer with no history with the utility or with a turn-off notice for delinquency in the past 12 billing periods (section 26-715).

### edu-water-sewer-lines-fort-collins: MINOR (26-166(c) paraphrase: trigger, deadline and shutoff condition)

Source, 26-166(c): "If the Utilities Executive Director determines that there is a break, leak or malfunction of any indoor plumbing, fixture or equipment, or any water service line or related fixture or equipment ..., a written notice of such condition may be given by the City to the customer for such premises and the owner of the property, ordering that the break, leak or malfunction be repaired within the period of time specified in the notice and order. Such period shall be no less than twenty-four (24) hours. The order may require that water to a broken, leaking or malfunctioning water line be discontinued until repair has been completed, if necessary to prevent substantial loss of water."

The row has three problems:
- It requires waste of water as the trigger; the text reaches any break, leak or malfunction.
- "Repair it in at least 24 hours" reads as a minimum repair time.
- The shutoff condition is a substantial loss of water, not a failure to fix.

Replace:
> If water is being wasted through a leak, the city may give the customer and the owner a written order to repair it in at least 24 hours, and may shut off water to the leaking line if it isn't fixed (section 26-166).
with:
> If there is a break, leak or malfunction in the plumbing or the service line, the city may give the customer and the owner a written order to repair it within the time the order sets, which is at least 24 hours, and the order may have water to the leaking line shut off until the repair is done if that is needed to prevent a substantial loss of water (section 26-166(c)).

### edu-trash-service-fort-collins: MINOR (state habitability duty for trash receptacles not mentioned)

Source, parent row edu-no-recycling-notice-rule-co: "a home is treated as uninhabitable if it substantially lacks an adequate number of appropriate exterior receptacles for garbage, waste and rubbish, in good repair and on a service schedule frequent enough to contain and properly dispose of it all. That is a habitability characteristic, so it is your duty, it cannot be waived or shifted to the tenant by the lease".

The row tells the landlord the lease "should say which of you holds and pays the account". It never says that state law keeps adequate receptacles and service on the landlord. That is the one state-law pointer this row needs.

Replace:
> so the lease should say which of you holds and pays the account.
with:
> so the lease should say which of you holds and pays the account. Under Colorado law, though, enough exterior trash receptacles, serviced often enough, are part of your habitability duty, which a lease can't shift to the tenant (see Colorado's entry on recycling notices).

### edu-noise-gatherings-fort-collins: MINOR ("State law still controls" contradicts "is for the courts")

Source, C.R.S. 31-15-401(1)(c): "a municipal ordinance may impose liability on the owner of real property for a nuisance committed on the property by a tenant in lawful possession of the property only if the municipality notifies the property owner and tenant of the nuisance before a fine or other liability is imposed".

The paragraph opens "State law still controls", then says whether that rule limits a home rule city's code "is for the courts". Both can't stand. The second follows the drafting call.

Replace:
> State law still controls. A city may hold you liable for a nuisance committed by a tenant in lawful possession only if it notifies both you and the tenant before imposing a fine or other liability (C.R.S. 31-15-401(1)(c)).
with:
> Colorado law says a city may hold you liable for a nuisance committed by a tenant in lawful possession only if it notifies both you and the tenant before imposing a fine or other liability (C.R.S. 31-15-401(1)(c)).

### edu-public-chronic-nuisance-fort-collins: MINOR (same contradiction)

Source: as above.

Replace:
> State law still controls. A city may hold you liable for a nuisance committed by a tenant in lawful possession only if it notifies both you and the tenant before imposing a fine or other liability (C.R.S. 31-15-401(1)(c)).
with:
> Colorado law says a city may hold you liable for a nuisance committed by a tenant in lawful possession only if it notifies both you and the tenant before imposing a fine or other liability (C.R.S. 31-15-401(1)(c)).

### edu-smoking-common-areas-fort-collins: MINOR (wrong section for the "entryway" definition)

Source, C.R.S. 25-14-203(7): "'Entryway' means the outside of the front or main doorway leading into a building or facility that is not exempted from this part 2 under section 25-14-205. ... If the local authority has not acted, the specified radius is twenty-five feet." C.R.S. 25-14-103 is headed "Smoking prohibited in certain public places. (Repealed)".

Replace:
> (C.R.S. 25-14-204(1)(p), (ff), 25-14-103(7), 25-14-207(2)(a)(II)(B))
with:
> (C.R.S. 25-14-204(1)(p), (ff), 25-14-203(7), 25-14-207(2)(a)(II)(B))

In `notes`, replace:
> C.R.S. 25-14-103(7), 25-14-204(1)(p) and (ff)
with:
> C.R.S. 25-14-203(7), 25-14-204(1)(p) and (ff)

In `citations-local-CO.csv`, in `citation`, replace:
> C.R.S. §§ 25-14-103(7), 25-14-204(1)(p), (ff), 25-14-207(2)(a)(II) (Colorado Clean Indoor Air Act)
with:
> C.R.S. §§ 25-14-203(7), 25-14-204(1)(p), (ff), 25-14-207(2)(a)(II) (Colorado Clean Indoor Air Act)

### edu-energy-benchmarking-fort-collins: MINOR (§ 1-15 not in the citation row)

Source: the bodyText cites "(section 12-207, 1-15)"; 12-207 points to "§115(f)", that is, 1-15.

In `citations-local-CO.csv`, in `citation`, replace:
> Fort Collins City Code §§ 12-201 to 12-208
with:
> Fort Collins City Code §§ 12-201 to 12-208; § 1-15

### edu-poultry-goats-consent-fort-collins: MINOR (when consent is needed; § 1-15 not in the citation row)

Source, 4-117(b)(4): "If a lot has more than one (1) dwelling unit, all adult residents and the owners of the lot must consent in writing to allowing the poultry on the property"; (5): "Prior to the issuance of said permit, a site inspection shall be conducted by the Humane Society to verify compliance with the requirements of this Subsection". 4-121(b)(1) says the same for goats.

The code ties consent to the permit and its site check, not to the tenant's application.

Replace:
> your written consent, and every adult resident's, is required before the tenant applies.
with:
> your written consent, and every adult resident's, is required before the Humane Society issues the permit, after checking the site.

The bodyText cites "sections 4-196, 1-15", but the citation row has no § 1-15.

In `citations-local-CO.csv`, in `citation`, replace:
> Fort Collins City Code §§ 4-116, 4-117, 4-121, 4-196
with:
> Fort Collins City Code §§ 4-116, 4-117, 4-121, 4-196; § 1-15

### edu-sidewalk-snow-repair-fort-collins: MINOR (misdescribes the library's snow clause)

Source, library row snow-removal: "Unless Landlord provides snow removal, Tenant will promptly remove snow and ice from the areas of the property Tenant uses for walking, parking and access. This does not include areas shared with other residents."

The clause makes the tenant responsible unless the landlord provides snow removal. It doesn't reach the public sidewalk, which is what 20-102 is about. The row has the default backwards. The verified Boulder and Frederick rows describe the clause correctly.

Replace:
> If the lease doesn't make the tenant responsible, the library's snow clause says you provide snow removal.
with:
> The library's snow clause, which applies unless you provide snow removal, covers the areas of the property the tenant uses for walking, parking and access, not the public sidewalk, which often isn't part of the lot. If the tenant is to clear the sidewalk, add your own clause naming it.

### edu-weeds-refuse-fort-collins: MINOR (burning rule stated wider than 20-42(i))

Source, 20-42(i): "No person shall cause or allow the disposal of refuse or rubbish by burning except in an incinerator that is designed for such purpose and pursuant to an operating permit from the State Department of Public Health and Environment. In no event may rubbish or refuse be burned in a stove or fireplace except for clean, dry, untreated wood."

The rule governs burning refuse and rubbish, not "anything".

Replace:
> - burn anything except clean, dry, untreated wood in a stove or fireplace; and
with:
> - burn refuse or rubbish, except in an incinerator under a state permit (in a stove or fireplace, only clean, dry, untreated wood may be burned); and

### edu-front-yard-parking-fort-collins: MINOR (§ 1-15 not in the citation row)

Source: the bodyText cites "(sections 20-108, 1-15)".

In `citations-local-CO.csv`, in `citation`, replace:
> Fort Collins City Code §§ 20-104 to 20-108
with:
> Fort Collins City Code §§ 20-104 to 20-108; § 1-15

## OK

- edu-indoor-heat-fort-collins
- edu-certificate-of-occupancy-fort-collins
- edu-owner-stays-liable-fort-collins
- edu-vacancy-utilities-election-fort-collins
- edu-marijuana-hemp-grow-fort-collins
- edu-fire-extinguishers-alarms-fort-collins
- edu-housing-discrimination-fort-collins
- edu-yards-fences-trees-fort-collins
- edu-inoperable-vehicles-fort-collins
