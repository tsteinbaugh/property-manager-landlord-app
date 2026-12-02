# Boulder (city, GEOID 0807850): whole-code search, 2026-12-02

Closes the pilot report's open item "Boulder (city): whole code not searched (main landlord sections only); other rules not drafted." No rows drafted; no CSV or log edited.

## Method
- **Corpus:** `~/local-corpus-build/CO/boulder/` : `code/p1.txt`-`p4.txt` (Taylor's four PDFs; latest ordinance cited 8767, 2026), `code/b.txt` (byte-for-byte the four parts joined: 7,910,907 characters both ways, so its counts double the p-files' and it was not read separately), `code/s10-2-2.txt` (10-2-2 cut out earlier; duplicate), `code/Boulder, CO Municipal Code.txt` (contents list), and the 18 city pages and PDFs' `.txt` files. `blind-pass.csv` (agent output) not searched.
- **Searches:** every topic's `search_terms` from `topics-CO.csv` (372 topics, 16 distinct patterns), case-insensitive, over every file. Counts per topic and file: `boulder-whole-code-search-2026-12-02.csv` (8,602 rows).
- **Control:** `zzqqxx` = 0 in every file.
- **Known positive in Boulder's own text:** `rental license` = 98 hits in the code (18 in p2, 80 in p3), e.g. 10-3-2 and 9-6-3(n)(1)(A)(iii). Every topic's own `known_positive` string also matches its pattern (pattern test; no failures).
- **Hits to sections:** the code was split at its section headings (2,299 section numbers, including charter sections and contents-list stubs). Per pattern, the sections with hits: 1,234 section-pattern pairs. Sections already covered were set aside: chs. 12-2, 12-5, 10-3, 5-9; 12-1-1, -2, -5, -8, -10, -14, -15; 10-2-2; 10-2.5-2, -3, -5, -6, -7, -9, -15, -17; 10-4-2, -3; 10-12-3, -25, -27, -28, -30 to -35; 10-7.7-1, -2, -6; 5-4-12, -13, -14, -16; 5-3-11; 5-6-6; 5-11-3; 6-2-3; 6-3-3; 6-3-12; 6-4-3; 6-5-3; 6-9-1 to -7; 7-6-13; 8-2-13; 1-2-1 (the log's read list and the existing rows' citations).
- **Reading:** each remaining section's heading and hit lines were read to sort out non-rental hits (city leases, liquor and marijuana business licensing, traffic, firearms, franchise, city boards). Every section that could bind a residential landlord or owner of a rental was then read whole (or, for the long land-use and adopted-code sections, the whole subsection holding the hit; noted where so).
- **Decisions:** YES = binds a residential landlord or the owner of a rental; marked "rental" where the rule is aimed at rentals, "owner" where it binds every owner (or person in control) of property and so a rental owner too. UNSURE = may bind, needs a decision. NO = doesn't.
- **Mobile home park sections (ch. 10-12, 4-14):** park lot rentals are permanently out of scope; hits there are NO for this reason, not read further.
- **Limits:** ordinances after the download (after 8767) not checked (no web fetches tonight); adopted model-code base text (IPMC, IFC, IBC, IRC, IWUIC, IPC, IMC) not in the corpus, so a "No changes" section's text isn't known; city pages are leads only.

## General penalty and enforcement (read for every YES)
- **5-2-4 General Penalties** (read whole): for a violation of any code provision or ordinance, a fine up to $2,650 per violation, or up to 90 days in jail, or both, unless the code provides otherwise; no jail where culpability is vicarious; for a non-traffic violation, jail only if the court finds the defendant acted intentionally, knowingly or recklessly; (c) violating a rule or regulation under the code is a fine up to $2,650; (e) the fine cap is adjusted for inflation each January 1 (so $2,650 is the download's figure, not necessarily today's).
- **5-2-2** (read whole): a person is liable for a violation through another's conduct for whom they are legally accountable; for an omission to perform a duty, where the violator is is immaterial (an out-of-state owner can violate).
- **Chapter-specific schedules found tonight:** 6-3-18 (trash chapter civil penalties $500/$1,000/$2,000 after a hearing, plus 5-2-4); 6-3-9(f) ($100/$250/$500 for the special trash service rule, plus 5-2-4); 6-9-7; 10-2-2 107.1 (and its copies in 10-5-2, 10-8-2, 10-8.5-2: civil penalties and rental-license revocation for a violation concerning a residential building under a rental license); 9-15-1/9-15-3 (land use code); 10-2.5-10 to -14 (nuisance). City abatement and cost recovery with certification to the county treasurer (2-2-12) appears in 6-2-6, 6-3-8, 6-5-4, 6-6-2, 8-2-5, 8-2-6, 8-2-8, 8-2-26.

## Topic groups

### Trash, weeds, snow, yard (G11 pattern; topics common-area-use, landscaping-irrigation, recycling-notice, snow-removal, storage-space, and others)
Hits in 242 sections, 219 not covered. Non-rental hits set aside: tax and court chapters, 6-12 (hauler duties), 6-14/6-16 (marijuana businesses), 6-15 (bag fee), 9-2/9-7/9-14 (development standards), 11-3 (industrial pretreatment), public-right-of-way permits.
Read whole:
- **6-3-9** Special trash service on certain residential rental properties: **YES (rental), new.** Inside the special trash service zone (Ninth St/Baseline/Broadway/Arapahoe and Fifteenth/Folsom/Arapahoe/Canyon) during periods the city manager designates (up to 16 days in Q2, up to 35 in Q3), the owner of property required to have a rental license must keep a commercial hauling contract with daily checks (except Sundays and holidays), emptying as specified, pickup of trash on the ground, and recycling checks twice weekly. Defense if not commercially available (not if refused for the owner's arrears or refusal of a reasonable contract). Civil penalty $100/$250/$500 after notice and hearing, plus 5-2-4. Not in the blind pass.
- **6-3-13** Property owner requirements for recyclables and compostables: **YES (rental), not drafted.** Owner or property manager must set up recycling and compost collection as convenient as trash; janitorial contracts must include it; at least yearly training and information to all tenants, and **to new tenants within 30 days of move-in** (and within 30 days of a substantive change); keep three years of reports, contracts, invoices for the city. 6-3-16 (read): applies to all property owners (from one year after Ord. 8045, 2015). 6-3-17 (read): one-year exemptions on application (hardship, space, shared service, self-haul, on-site compost). Penalty 6-3-18.
- **6-3-4** Containers required: **YES (owner).** Owner or occupant of a detached dwelling, owner or manager of a multi-unit dwelling must provide trash containers big enough at all times.
- **6-3-5** Storage, disposal, screening: **YES (owner; binds "person", defined in 6-3-2 to include owners and managers of dwellings).** Closed, non-overflowing containers; no bags in alleys; set-out times (5 a.m. collection day; bear-resistant and recycling-only from 8 p.m. the day before; removed by 9 p.m.); appliances with doors secured; large items, soil and rock piles; RM/RH zones screen containers from the street. Defenses in 6-3-7 (read).
- **6-3-8** City may require the owner or occupant to remove trash and charge the owner (plus up to $100), certifiable to the county treasurer: **YES (owner; enforcement).**
- **6-3-6** Compost piles (read): **NO** for a landlord as such (anyone composting).
- **6-2-4, 6-2-5** Brush; weeds or brush that collect trash, create a fire hazard, harbor pests, or are listed noxious weeds: **YES (owner).** Bind the owner, lessee, agent, occupant or person in control. 6-2-6 (read): seven-day notice to the owner and occupant, city cuts and charges both (+$25), certifiable to the treasurer. 6-2-7, 6-2-8 (read): defenses and exempt land. (6-2-3, the 12-inch weed rule, is named in the disclosure rows but has no row of its own.)
- **6-6-2** Dead, diseased or dangerous trees: **YES (owner).** Owner, lessee, agent, occupant or person in control must remedy within 15 days of notice; city may correct and charge (+$25), certifiable.
- **8-2-6** Adjacent owners' duty to maintain sidewalks: **YES (owner).** Good repair, safe, unobstructed; 30 days to start and 60 to finish after notice; city shares 50 percent by agreement; city may do it and charge plus up to 15 percent.
- **8-2-5** Dangerous places to be fenced: **YES (owner).** Holes and excavations below an adjacent right-of-way; 30 days after notice.
- **8-2-8** Discharging water onto sidewalks or streets: **YES (owner; also lessee and occupant).**
- **8-2-25** Street trees: **YES (owner)**, only for trees required by 6-6-7, 9-2-14(h)(2)(C) or 9-9-12: irrigate and mulch.
- **8-2-26** Transportation maintenance fee (Ord. 8719, 2025): **YES (owner).** Each owner of a detached or attached dwelling unit pays the fee (4-20-78), due ten days after the bill; a lien prior to all but general taxes. (The log had read (a)-(c).)
- **11-5-15** Flood channel maintenance: **YES (owner)**, property in a flood channel kept free of garbage and rubble; 11-5-16 notice and correction.
- **11-1-49** Drought response measures: hit only on the word "watering"; **UNSURE**, binds water customers (often the tenant), not read whole tonight.
- **9-9-18** Trash storage and recycling areas: **NO** (development standard for new projects).
- **6-12-4, 6-12-5** Hauler requirements: **NO** (haulers).

### Pests, pesticides, lead, radon (G07 pattern; topics bed-bug-*, lead-*, asbestos-hazards, health-district-rental-rules, meth-disclosure, and others)
Hits in 43 sections, 39 not covered. Set aside: 4-28 (tree contractors), 6-1 (animals, prairie dogs), 6-14/6-16/4-33 (business pesticide rules), 9-6-6 (industrial), 9-3-9.
- **6-10-7** Notification to tenants of indoor pesticide application: **YES (rental), not drafted.** Unless all affected tenants agree in writing that an emergency exists, the property owner (or contracting party) must give tenants written notice 48 hours to 7 days before applying a pesticide to rental residential property or its common areas: date and time, unit number, pesticide, names and phone numbers of the owner or manager and the applicator; every tenant of each unit treated; posting at the entry suffices for common areas; by mail, hand, doorknob hanger or under the door. Indoor only (c). 10-2-2 309.6 ties this into the property maintenance code. No penalty in ch. 6-10, so 5-2-4. 6-10-8 (read): city may enter, warrant if refused.
- **6-10-12, 6-10-13** Outdoor application signs: **YES (owner, when the owner applies or hires it applied).** One warning sign for 24 hours (or the label's period) after each outdoor application, worded as set out; not for spot treatment under 100 sq ft or weed spraying under three feet.
- **6-10-5** Reports of spills or improper application: **YES (owner who uses or hires pesticide use):** report to the city at once and attempt to notify affected owners and tenants.
- **6-10-6** Storage, disposal and use: **YES (owner; "no person").** Read in part ((a)).
- **6-5-4** Rodent enforcement (with 6-5-1, 6-5-2 read): **YES (owner).** On notice the owner or occupant has 15 days to rat-proof or 5 days to eradicate; city may correct and charge (+$25), certify, close, condemn, seek injunctions, summarily abate in an emergency. 6-5-3 (the duty itself) was already read; the row for it isn't drafted.
- **6-5-5** Rodent-proofing food storage and animal feed: **NO** for a landlord as such (food businesses; anyone keeping feed).
- **10-5.5-2(hh)** IRC Appendix BE radon control as amended: **NO** for an existing rental (new construction standard); read the hit lines only.
- **9-3-12** Opportunity Zone Overlay (unsanitary conditions, vermin): already read in part; **YES (owner)** only in that overlay; see the not-drafted list.

(Corrections to the two groups above: 6-10-6 was read whole; 11-1-49 read in part, the hit lines and (b): it applies to all users of city water, so it reaches whoever holds the account.)

### Occupancy, ADUs, rooming houses (G03 pattern; topics accessory-dwelling-unit, children-occupancy, permitted-occupants, residential-use-only, single-family-zone-lease-limit, and others)
Hits in 33 sections, 24 not covered. Set aside: 2-3-12, 3-1-1, 6-16-7, 7-3-9, 8-2-18, 8-8-9, 8-9-3, 9-2-3, 9-6-1, 9-6-4/9-6-5 (non-residential uses), 9-9-6, 10-2-1 (intent).
- **9-8-5** Occupancy of dwelling units (read whole): **YES (owner and occupant), not drafted.** (a) No person shall occupy a dwelling unit beyond the occupancy limits of ch. 10-2 (the property maintenance code); a violation is a Title 10 violation, so 10-2-2's 107.1 joint liability of owner, tenant and occupant and its penalties and rental-license revocation apply. (b) Any requirement in an earlier city land-use approval that limits occupancy by familial relationship (number of unrelated persons) or beyond ch. 10-2 is void, except limits under ch. 9-13 or affordable-housing program guidelines. 10-2-2 adopts IPMC ch. 4 section 404 (occupancy limitations) with "404.1-404.7 No changes", so the actual limits are the IPMC 2024 base text, **not in the corpus**. The old three/four-unrelated-persons cap is gone from the code (Ords. 8571, 8585, 8599 cited). The disclosure row's "maximum occupancy levels permitted" depends on this.
- **9-8-6** Density equivalencies (read whole): **NO** (zoning density for rooming houses and group homes, not a landlord duty).
- **9-6-3** Residential use standards (read: (e)(1), (l)(1), (n)(1), (o) whole; the rest by heading): **YES (rental) / UNSURE:**
  - (n)(1)(A)(iii): no owner may let anyone occupy an ADU or the principal unit for valuable consideration unless that unit has a rental license; (iv) short-term rental of an ADU, or of the principal unit on a lot with an ADU, is prohibited except as 10-3-19 allows. **YES (rental), not drafted** (blind pass had (iii)). No owner-occupancy requirement for ADUs remains in (n).
  - (e)(1)(A)(ii)-(iii): a house approved for a second kitchen by conditional use or use review must be occupied by an owner of record (life estate or 50 percent fee) as a principal residence, and the recorded agreement binds the owner's lessees. **UNSURE** (narrow; whether renting the whole house is barred is in the recorded agreement).
  - (l)(1)(A)(iii): a group home facility may not be made available to someone whose tenancy would be a direct threat, judged only on that person's acts, not assumptions about disabled persons. **UNSURE** (binds group home operators).
  - (o): home occupations; **NO** for a landlord.
- **4-23-2(h)** (read whole): the city won't issue neighborhood parking permits for a residence it has probable cause to think is over the 9-8-5(a) limits. **NO** as a landlord duty; a consequence tenants feel (education candidate). (c) cites cooperative housing licenses under 10-11-3, which the download doesn't contain (already logged).
- **5-6-4** Hotel and motel registration (read whole): **UNSURE.** A person who manages or keeps a boarding, rooming or lodging house must keep a three-year register of transient guests (name, address, vehicle), number rooms, and open it to peace officers. Reaches a landlord only for transient guests (short stays).
- **9-3-3(a)(9)** Flood warning system (read): owner of a rooming house, dormitory, hostel, group home or similar in the Boulder Creek 100-year floodplain must provide and maintain an approved flood warning system with 24-hour monitoring. **YES (rental, rooming houses and group homes only), new.** (a)(10), the flood sign for licensed rentals in the 100-year floodplain, was already read; not drafted. 9-3-2(i) (lodging facilities in the 500-year floodplain, emergency plans, posted routes) read in part: **NO** for ordinary rentals ("lodging facility" = hotel, motel, dormitory, B&B, hostel, shelter, 9-16-1).
- **9-13-12(h)** Rental restrictions for for-sale permanently affordable units (read whole): **YES (rental, affordable for-sale units only), not drafted.** The owner must live in the unit five years before renting all of it, give the city 30 days' notice, rent it no more than one year in seven, give the city housing division a written lease, and never rent it for under 30 days; one bedroom may be rented any time; a developer may rent an unsold unit once for up to 18 months under a written lease given to the city.
- **9-13-13(a)** (read whole): rent levels for required affordable rental units. **YES (rental, affordable units only)**; blind pass had it; not drafted.
- **9-15-8(d)** (read whole): to legalize a pre-1963 unauthorized building or use, rental housing must also meet all current ch. 10-2 requirements. **YES (rental, narrow).**
- **9-16-1, 10-1-1** definitions: read the hit definitions (family, dwelling unit, lodging facility, boarding house, rooming house, operator, rental property, short-term rental). Definitions only.

### Short-term rentals and lodging tax (G14 pattern; topics guest-policy, rent-tax, seasonal-tenancy, sublet-assign)
Hits in 21 sections, 17 not covered.
- **3-15-1 to 3-15-5** Short-term rental tax (read whole): **YES (rental, short-term only), not drafted.** 7.5 percent of the price of short-term rental lodging; the person furnishing it must collect and remit (3-15-3); exemptions don't excuse collecting (3-15-5). Long-term rentals of 30 days or more aren't short-term rentals (10-1-1 definition, read).
- **8-11-4, 8-11-5, 8-11-16, 8-11-19** Lodging business assessment areas and hosting platforms (hit lines read): **NO** for a long-term landlord (platform and lodging business duties).
- **9-6-3(n)(1)(A)(iv)**: see above.
- **3-2-6(k), 3-1-1, 4-17-2, 7-7-2**: **NO** (sales tax exemption, definitions, unrelated leases).

### Rent levels (G16 pattern; topics rent-control, rent-escalation, rent-increase-notice, shutdown-rent-protection)
Hits in 4 sections, 3 not covered: 3-20-5 (below), 9-13-13 (above), 9-16-1 (definition). No general rent limit; state law (C.R.S. 38-12-301) still bars local rent control except as it allows.

### Rental licensing, fees and taxes (G10 and G06 patterns; topics landlord-registration, rental-inspection, lease-registration, application-fees, utilities, and others)
G10 hits in 46 sections, 24 not covered; G06 hits in 57, 56 not covered. Set aside: sales, use, development, marijuana, sugar, oil, climate taxes; franchise; 4-30 (Chautauqua).
- **3-20-1 to 3-20-8** Rental license excise tax (read whole): **YES (rental), not drafted.** $80.71 a year for each dwelling unit required to have a rental license (Ords. 8656, 8727, 2026), paid by the rental license holder; exempt if the unit is exempt from licensing (10-3-2), from the license fee (10-3-12(d)), or certified affordable; council may raise it by inflation; funds eviction representation and rental assistance.
- **4-20-18** Rental license fee (read whole): **YES (rental), not drafted.** $190 per building for dwelling and rooming units; $190 per ADU; festival lodging $190 per building or $75 per unit for a tenant licensee; $250 per investigative inspection; $20 for the yearly principal-residence certification (short-term rentals); SmartRegs energy offset fee $4.51 per compliance point waived per license year.
- **4-4-2, 4-4-4, 4-4-5, 4-4-8** (read 4-4-8 whole): the rental housing inspector (class D-9 contractor) may not inspect rental housing in which the inspector or a relative has an interest. **NO** as a landlord duty; education candidate (who may inspect for the license).
- **9-15-3** Land use remedies (read whole): civil penalties $150/$300/$1,000; **for a violation concerning a residential building under a rental license, revocation of the license**; $250 investigative inspection fee. **YES (rental; penalty for every land-use YES above).**
- **6-3-9**: see the trash group.
- **9-3-3(a)(10)**: see above.
- **10-2.5-23, 10-5-2, 10-8-2, 10-8.5-2**: their rental-license revocation clauses match 10-2-2 107.1 (see the building group).
- **11-1-47** Water charges a lien and owner liable (read whole): **YES (owner), not drafted.** The owner of every premises or dwelling unit is liable for all water and sewer charges furnished to it; the charges, interest and collection costs are a lien ahead of everything but general taxes; the city may sue the owner or enforce the lien and need not look to anyone but the owner; payment by the person in possession relieves the owner; a change of ownership or occupant doesn't change this (e). **11-2-32** (read whole): sewer charges are paid with the water bill and are liens the same way; no one may use city water while sewer charges are unpaid. **YES (owner).**
- **11-1-45** Water shut off for failure to pay (read whole; blind UNSURE): **YES (owner), not drafted.** After a chance for a hearing, the utility may shut off water until all charges are paid; (d) where more than one unit is on a common meter, one bill issues and the city may shut off all service through that meter if it isn't paid or anyone on it breaks the rules, and that is a joint act of everyone served (a multi-unit rental on one meter).
- **11-5-12, 11-5-13** Stormwater and flood management fee (read whole): billed to the utility user, due in ten days; unpaid charges certifiable to the county treasurer against the property. **YES (owner).**
- **11-1-13, 11-2-8** (read whole): when the city requires connection to water mains (property open to the public or commercial, not detached dwellings) or sewer mains (any structure needing waste disposal, or a failing septic system), the owner, the owner's agent, a person receiving the rent, or a tenant must pay the fees; an owner of an unsatisfactory septic system next to a sewer main must connect rather than repair. **YES (owner)**, rarely relevant to an existing rental.
- **3-12-2** Climate Action Plan tax (read whole): paid by electricity consumers; by its own (b) it expired March 31, 2023. **NO.**

### Smoking and cannabis (G09 pattern; topics cannabis, smoke-drift-waiver, smoking-policy)
Hits in 111 sections, 103 not covered; almost all are marijuana and tobacco business licensing (6-14, 6-16, 4-32, 4-33, 3-14, 3-19), set aside.
- **6-4-3** (already read; blind YES; not drafted): no smoking in a lobby, common elevator, hallway or other common area of a building with attached dwelling units; smoking inside a dwelling is allowed; (c) an owner, lessee or person in control may ban smoking entirely, and everyone must obey that private ban.
- **6-4-9(a)** (read whole): **YES (rental, multi-unit), not drafted.** No smoking within 25 feet of the common entrance to a multi-unit dwelling (not a detached dwelling unit).
- **6-4-6** Signs (read whole): **UNSURE.** The owner or person in control of a building must post "No Smoking" signs, and "No Smoking within twenty-five feet of the entryway" on all entryways, except an "exempt dwelling" (undefined). Whether a multi-unit residential building's common areas and entrances need the signs turns on that word.
- **6-4-7(a)** (read whole): **UNSURE.** The owner or person in control of a building must ask smokers to refrain in smoke-free areas (would reach common areas of an apartment building if "building" includes them).
- **5-11-4** Unlawful to cultivate cannabis (hit lines): the plant limit row cites 6-16-13; **UNSURE**, not read whole tonight; 5-11-3 (odor) already in the disclosure row.
- No penalty in ch. 6-4: 5-2-4.

### Parking and vehicles (G08 pattern; topics assigned-parking-space, ev-charging*, parking, parking-rules-notice, parking-vehicle-rules, towing)
Hits in 90 sections, 86 not covered; set aside traffic rules (7-3 to 7-5), city parking, 9-9-6/9-9-14 development parking standards.
- **7-7-5** Private towing (read whole): **YES (rental, other than a detached dwelling), not drafted.** Before towing from a parking area, the owner, lessee or occupant must post signs meeting 7-6-14(b)(3) (one-inch letters, in or near the area) saying unauthorized vehicles will be towed at the owner's expense, with each authorized towing company's name and phone number; a tow-truck symbol is also required on residential property only after more than five tows in a year or an external remodel, change of ownership or new construction; the owner may not take any payment from a towing company. Disputes go to civil court.
- **7-6-14** Unauthorized parking (read whole): **UNSURE** (education): implied consent to park in parking areas except at a detached dwelling, revoked by signs meeting (b)(3) or direct notice; only the owner or lessee of the whole property (or agent) can sign the complaint.
- **7-7-4** Inoperable vehicle on private property (read whole): **YES (owner).** An inoperable vehicle on private property more than 30 days is a nuisance (exceptions: enclosed building, antique, lacks only plates); certified notice to the owner and the lessee or occupant; seven days to remove or ask for a hearing; costs joint and several against owner and lessee or occupant.
- **7-6-30** EV charging spaces (read whole): **NO** as a duty; a private owner's EV-space designation is enforceable by police (education candidate, blind UNSURE).
- **7-7-3, 7-7-11** (hit lines): **NO** (city and towing carriers).

### Nuisance (G13 pattern; topics criminal-activity, disturbance, governmental-fines, nuisance, and others)
Hits in 106 sections, 84 not covered; set aside events, animals (6-1-19, -21, -22: the animal's owner), 9-6-7 (agriculture and oil and gas uses), public right-of-way.
- **10-2.5-8, -10, -11, -21, -22** (read whole) and **-1, -4, -12 to -14, -18 to -20** (hit lines): the chronic nuisance chapter's remedies for the duties in 10-2.5-3, -5, -6 (already read; blind YES; no nuisance row drafted). Criminal: failing to abate within the notice, disobeying a chronic nuisance notice or a court abatement order, or interfering; each day a separate offense; 5-2-4 penalties (-10). Administrative: $250, $500, $1,000, then $2,000 per infraction at a property within a year, each day after the abatement deadline a separate infraction; factors include the owner's mitigation and cooperation (-11). A conveyance to avoid a declaration is presumed if below market, to a controlled entity or occupant, or to a relative (-21). Attorney fees only after a chronic nuisance finding where no abatement agreement was offered (-22). **YES (owner); penalty sentences for a nuisance row.**
- **10-5-3** Uniform Code for the Abatement of Dangerous Buildings (hit lines): adopted; base text not in corpus. **UNSURE.**
- **9-3-8** (hit lines): development violating the floodplain chapter is a nuisance. **NO** for an ordinary landlord.
- **5-6-1** Unreasonable noise (read): repealed. **NO.**

### Building, fire, wildland and utility codes (G04 and G12 patterns; topics alarm-duties, fire-code-standard, fire-safety-grilling, fire-sprinkler-duty, heating, landlord-maintenance, window-guards, flood-disclosure, conversion-notice, and others)
G04 hits in 74 sections, 55 not covered; G12 hits in 99, 85 not covered. Set aside: model-code construction standards (9-7, 9-14 form and bulk, 10-5.5 IRC, 10-7 energy code for new buildings), firearms (5-8: binds the gun owner; NO), mobile home parks (4-14, 9-7-13, 10-12: out of scope), development review.
- **10-2-2** (already read whole by the log; rows exist for heat only): not-drafted items found in its text tonight are listed below (704.9 rental smoke alarms on change of tenant, 309 pests, 312.1 flood sign, 605.5 breakers, 404 occupancy, 107.1 penalties).
- **10-8-2** Fire code with modifications (read: 113.1 violations, (11)-(16), (21), (48), (60) Appendix O, and every hit line; the log had read "parts"): **YES (rental), not drafted:**
  - 113.1(a)(3): owner, tenant, occupant and their agents jointly and severally liable; each day a separate offense; city may abate and charge the owner plus 15 percent; civil penalties $100, $300, $1,000; **revocation of the rental license** for a violation concerning a residential building under a rental license (113.1(b)).
  - (21) 901.6: where a building has a fire detection, alarm or extinguishing system, no one may shut it off (except a water shutoff under 11-1-45), and **no owner, manager or tenant may fail to prevent its being shut off or disabled**; defense for maintenance with workers present; **minimum fine $1,000, none suspended.**
  - (48) 903.8: existing R-1 and R-2 buildings over 55 feet high, R-4 congregate residences and some basements over 2,000 sq ft (not basements below R occupancies) must be sprinklered.
  - (16) 401.9: after two nuisance fire alarms at a property in a calendar year, the city may charge the record owner for each further response; waivable if not in the owner's control; certifiable to the treasurer.
  - (13) 307: no open burning; mobile or portable outdoor fireplaces prohibited in the city (blind pass fire-safety-grilling). Binds "any person" (tenants as well); **YES (owner and occupant).**
  - (11), (12), (60): valet trash in Group R-2 needs an operational permit issued to the owner; Appendix O adds self-closing container lids and unit doors and **an emergency guide (fire equipment, evacuation and fire safety plans) distributed to each resident**. **YES (rental, R-2 complexes using valet trash only).**
- **10-8.5-2** Wildland-urban interface code (read: 104, 113 equivalents, (cc)-(gg)): **YES (owner, inside the mapped WUI area, on replacement or planting):** fences and gates within 8 feet of a structure, when installed or replaced, must be noncombustible (508.1); no junipers may be planted (603.2.6); for new buildings, existing junipers removed and trees limbed (603.2.5, new construction only). Joint liability and rental-license revocation as in 10-8-2.
- **10-5-2** Building code (hit lines): joint liability and rental-license revocation for violations; construction standards. **NO** for an existing rental unless work is done.
- **10-5-3** Dangerous buildings abatement code: see nuisance group.
- **10-9-2** Mechanical code (hit line): duct smoke detectors, construction. **NO.**
- **10-10-3** Graywater (read whole; Ord. 8720, 2026): **YES (owner and anyone on city water), not drafted.** No one served by the city water utility may install graywater treatment works or use graywater; 5-2-4 penalties; expires December 31, 2027 unless extended.
- **10-10-2** Plumbing code (hit lines): signage for public toilets. **NO.**
- **Ch. 10-11** (cooperative housing): **repealed by Ord. 8651 (2025)** per the editor's note under 10-10-3. This settles the log's note that 4-23-2(c)'s cite to 10-11-3 was missing from the download: the cite is stale.
- **9-11-20** Landmark property maintenance (read whole): **YES (owner of a landmarked building or designated feature).** Owner, lessee or occupant must make repairs to prevent significant exterior deterioration and comply with the weed, trash and housing codes; 30 days' notice before a complaint.
- **9-3-12(c), (f)** Opportunity Zone Overlay, census tract 122.03 (read (a)-(f) hit lines; log read (a)-(e)): **YES (owner, that tract while it is a qualified opportunity zone).** No demolition of the attached dwellings it covers except unsafe buildings; owner, lessee or occupant must comply with the property maintenance code.
- **9-9-16** Outdoor lighting (read (a)-(c) and hit lines): **YES (owner), not drafted.** All existing outdoor lighting had to comply by November 16, 2018; no one may install or maintain a nonconforming fixture; replacements must conform; residential limits on light at the property line and shielding. 10-3 ties compliance to the license (multi-unit lighting certification).
- **9-9-21(c)(1)(G)** Real estate signs (read (G) whole; the rest by heading): **YES (rental), not drafted.** While a property is offered for rent, one temporary non-illuminated sign per property or per dwelling-unit street frontage, at least 18 inches back from the sidewalk, no more than 6 sq ft a face, 12 sq ft total, 4 feet high in residential zones (larger elsewhere), removed within seven days after it is rented.
- **11-1-25.5** Duty to avoid waste and maintain service lines (read whole; log read part): **YES (owner), not drafted.** Owner must keep pipes, fixtures and appliances tight and in good working order, and maintain the service line from the meter pit to the building at the owner's expense; no waste, runoff, hose without shut-off nozzle, or washing paved surfaces; exceeding the water budget is presumptive waste.
- **11-1-36(b)-(f)** Meter access (read whole): **YES (owner or person in possession):** three feet of clear access and five feet of vertical clearance to the meter pit; no fence or hedge blocking it; 15 days after notice, then the city does it and charges (+$25).
- **11-1-25(c)** Backflow prevention (hit lines and (c)): **YES (owner, where an assembly is required):** no cross-connection without an approved assembly; annual test report; report a failed test and repair.
- **11-1-21(d), (e)** Water service lines (read whole): **YES (owner):** a disintegrated service line of unapproved material between the main and the meter pit is replaced at the owner's expense.
- **9-3-3** Floodplain: see occupancy group ((a)(9), (a)(10)).

### Landlord and tenant words (G01 pattern; 206 topics)
Hits in 202 sections, 155 not covered. Set aside: city property leases (charter 111, 113; 4-11, 4-27, 8-6, 8-10, 11-4), licensing fees for other businesses (4-20), tax chapters (3-1 to 3-17; 3-17-18's lessor exemption is about tax liens on leased business property), event permits, small cells, cable franchise (11-6), development review (9-2, 9-9-11, 9-12), city boards (2-3).
- New YES/UNSURE from this pattern are reported under their own groups: 3-20, 4-20-18, 6-2-4 to -6, 6-3-13, 6-6-2, 6-10-5, 6-10-7, 7-6-14, 7-7-4, 7-7-5, 8-2-8, 9-6-3, 9-9-21, 9-11-20, 9-13-12, 10-2.5 remedies, 10-8-2, 10-8.5-2, 11-1-13, 11-2-8, 11-5-15.
- **4-33-4, 6-14-4(g), 6-16-4(g)** "Landlord duty" (read the subsections): an owner may not lease space to a hemp, medical marijuana or recreational marijuana business unless it holds a valid license. **NO** for residential rentals (commercial space).
- **9-9-22** Trip generation and transportation demand management, MU-4, RH-6, RH-7 (hit lines): costs and monitoring of an approved program fall on the owner, occupants or tenants of the development. **UNSURE** (only developments approved under it).
- **9-6-3(a)(2)(G)** (read): recorded declaration of residential use in IG/IM industrial zones, as notice to buyers and tenants. **NO** as a landlord duty (recording is the notice).
- **3-17-18, 3-4-3, 3-2-2** (hit lines): sales and lodging tax on leases of goods and accommodations. **NO** as read from the hit lines (not read whole; 3-1-1's lodging definition is for stays under 30 days).
- **6-1-18** (read): removing a dog's waste from another's property. **NO.**
- **10-12-26, 10-12-29** (and 10-12-2): mobile home parks, out of scope.

### Discrimination (G02 pattern; 17 topics)
Hits in 31 sections, 23 not covered. 12-1-3 (employment) and 12-1-4 (public accommodations), boards, cable franchise, 4-31/4-34 (bike and scooter operators), 9-16-1/10-5-2 (accessibility design): **NO.** **12-1-13** Elements of proof (read whole): proof of discriminatory intent and its link to the act is required; a victim's characteristics are admissible but not themselves an element. **YES (rental) as part of ch. 12-1**, which the log read but no row covers (blind YES: fair-housing, source-of-income, immigration-status, retaliation, protected-class-inquiry-ban).

### Animals (G05 pattern; 8 topics)
Hits in 13 sections, none covered. 4-7 (dog licenses: the dog's owner), 6-1-7, 6-1-16 (dogs at large; read whole; the blind pass called it a pet-policy YES, but it binds the dog's keeper), 6-5-5, 6-13-4, 6-17-1, 3-1-1, 3-2-6: **NO.** No city limit on the number of pets a landlord must enforce was found.

### Energy (G15 pattern; topic portable-solar)
Hits in 62 sections, 58 not covered. 9-9-17 solar access (permits; NO), 10-7 energy code (new work; NO), 10-7.7 commercial and industrial building performance (NO, commercial only, as the log said), 9-14 facade standards (NO). SmartRegs is in 10-2-2 Appendix C and 10-3 (already read; not drafted) and its fee in 4-20-18 (above).

### City pages (all patterns)
Every sentence with "must", "shall", "required", "requires", "prohibit" or "ordinance" in the 18 city files was read. Nothing found that isn't traced to a code section above or already in the rows, except:
- The handbook says "The lease must include the landlord's name and address. Any changes to this information must be provided to the tenant within one business day." No city code section says this (12-2-3 and 12-2-4 don't; "one business day" has no hit in the code). Likely a paraphrase of state law; check against the state rows before using.
- The handbook says a landlord using a property management company must give the Utility Billing Office a copy of the management agreement; no code section found (likely utility billing practice).
- The SmartRegs page's civil penalty for renting without a license ("$150 - $500" for a first violation) wasn't traced tonight; 10-3's penalty section was read by the log.
- The healthy-buildings page's Building Performance Ordinance covers commercial and industrial buildings (10-7.7), not rentals.

## Required local lease clauses or written-lease content (item 4)
Searched the whole code for "written lease", "rental agreement", lease content wording ("shall contain/include/state", "in the lease", "in writing"), and read ch. 12-2 whole again, ch. 10-3's tenant- and lease-related lines, and every rental hit above.
- **12-2-4(a)(1)(A)-(I):** all nine items (not only (F)) must be in "a written lease, rental agreement, set of site rules or other written instrument" executed and given before occupancy. Because any signed writing satisfies it, none of the nine must be in the lease itself (Legal duty, as the existing clause has it). (I) must use the language of the city's form (mandatory). (b): the city's form is optional. (c): an accurate list of authorized occupants (a record, not lease text). Already covered by `city-rental-disclosures-boulder`.
- **12-2-3:** a written lease within 30 days for any residential rental of 30 days or more, and copies to each lessee (a requirement to have a written lease, not a content rule). Covered by `edu-written-lease-boulder`.
- **12-2-8:** any lease term waiving ch. 12-2 is void (a prohibited term, not required content).
- **12-2-9(a)(2):** the right-to-counsel notice goes with a notice to quit or demand, in the 12-2-4(a)(1)(I) form (not lease content).
- **9-13-12(h)(1), (3)(D):** a written lease is required to rent a for-sale permanently affordable unit, and must be given to the city's housing division (no content prescribed).
- **Ch. 10-3 (rental licensing):** no lease-content requirement found. Its tenant-facing duties are outside the lease: license number in every advertisement (10-3-2(a)); notify tenants before a licensing inspection and give tenants of inspected units a copy of the inspection form within 14 days of a request (10-3-6(a)(1), (c); 10-3-7(a)(1), (c)); make the license available within 72 hours of a request (10-3-13); the city collects an affordable-ADU overcharge with 12 percent interest and pays it to the tenant (10-3-16(b); 10-3-16(a) is the chapter's penalty: civil penalties up to $1,000 for a third violation and license revocation).
- **Separate written notices to tenants (not lease content):** 6-3-13(c) recycling and compost information to new tenants within 30 days of move-in and yearly; 6-10-7 pesticide notice 48 hours to 7 days before indoor application; 10-8-2 Appendix O104.6 emergency guide to each resident (valet-trash R-2 complexes).
- **Mobile home park leases (10-12):** out of scope.
- **Conclusion:** no other local Required lease clause. Beyond the existing disclosure clause, the only lease-adjacent candidates are optional: a clause or addendum delivering the 6-3-13(c) recycling information at signing (it can be given in or with the lease, which would meet the 30-day deadline).

## YES and UNSURE items not yet drafted
Existing Boulder rows cover only: deposit interest (12-2-2, -4(a)(1)(F), -5 to -8), written lease and copies (12-2-3), the 12-2-4 disclosures (education row and the Legal duty clause), solid-fuel sole heat (6-9-6), and 68-degree heat (10-2-2, 602.3). Everything below is undrafted. "New" = found tonight, in neither the blind pass nor the log's read list.

### A. Rental-specific (aimed at landlords or rentals)
1. **9-8-5(a), (b)** with 10-2-2 IPMC 404 (YES, new): occupancy limits are the property maintenance code's (IPMC 404, base text not in corpus); a violation is a Title 10 violation (owner jointly liable, license revocation); older land-use approvals limiting unrelated occupants are void except affordable-housing limits.
2. **6-3-9** (YES, new): special trash service zone (University Hill area): licensed-rental owners must keep a daily-check hauling contract during the city's designated Q2 and Q3 periods; $100/$250/$500.
3. **6-3-13** with 6-3-16 to -18 (YES): recycling and compost collection as convenient as trash; information and training to all tenants yearly and to new tenants within 30 days of move-in; three years of records; $500/$1,000/$2,000.
4. **6-10-7** (YES): written notice to tenants 48 hours to 7 days before an indoor pesticide application, with set contents; posting for common areas.
5. **3-20-1 to -8** (YES): rental license excise tax, $80.71 a year per licensed unit, paid by the license holder.
6. **4-20-18** (YES, new): rental license fees ($190 per building or ADU, $250 investigative inspection, SmartRegs offset fee).
7. **Ch. 10-3** (YES, read by the log): license before occupancy or advertising, license number in ads (10-3-2); inspection, tenant notice of it and inspection form to tenants on request (10-3-6, -7); transfer or agent change notice in 30 days (10-3-11); license shown within 72 hours (10-3-13); local agent for owners outside Boulder County (10-3-14); vacate orders (10-3-15); penalties and revocation, affordable-ADU overcharge refund (10-3-16); short-term rentals (10-3-19).
8. **9-6-3(n)(1)(A)(iii), (iv)** (YES): ADU and principal unit need a rental license to be rented; no short-term rental of either except under 10-3-19.
9. **9-3-3(a)(10)** and 10-2-2 IPMC 312.1 (YES): flood-hazard sign at the entrance of a licensed rental in the 100-year floodplain.
10. **9-3-3(a)(9)** (YES, new): flood warning system with 24-hour monitoring for rooming houses, dormitories, group homes and similar in the Boulder Creek 100-year floodplain.
11. **10-2-2 IPMC 704.9** (YES, read by the log): smoke alarms in licensed rentals; existing rentals on change of tenant after July 1, 2009.
12. **10-2-2 IPMC 309.3-309.6, 605.5, Appendix C (SmartRegs), 107.1** (YES, read by the log): pest eradication split by single or multiple occupancy; each occupant's access to their breakers; SmartRegs energy standard for licensed rentals; joint liability, $150/$300/$1,000, $250 inspection, license revocation.
13. **10-8-2** (YES): 901.6 owner, manager and tenant must prevent shutting off fire systems ($1,000 minimum fine); 903.8 sprinkler retrofit for R-1/R-2 over 55 feet and R-4; 401.9 nuisance-alarm charges after two a year; 307 no open burning or portable outdoor fireplaces; valet trash permit and Appendix O emergency guide to each resident (R-2 with valet trash); 113.1 penalties and license revocation.
14. **7-7-5** (YES): towing from a rental's parking area (not a detached dwelling) needs signs with each towing company's name and number; tow-truck symbol after more than five tows a year; no payments from towing companies.
15. **9-9-21(c)(1)(G)** (YES): one "for rent" sign per property or frontage, size limits, removed within seven days after renting.
16. **6-4-3(a)(1), (c)** (YES, read by the log) and **6-4-9(a)** (YES, new): no smoking in common areas of buildings with attached dwellings or within 25 feet of a multi-unit dwelling's common entrance; an owner's smoking ban binds everyone.
17. **12-1-1, -2, -5, -13** (YES, read by the log; -13 tonight): housing discrimination (including source of income and immigration status), retaliation, elements of proof.
18. **12-2-9(a)(2)** (YES, read by the log): the right-to-counsel notice must go with every notice to quit, demand for compliance or possession, or Section 8 termination notice (the disclosure clause covers only the lease-time copy).
19. **10-4-2, -3** (YES, read by the log): notice to tenants before converting to condominiums.
20. **9-13-12(h)** (YES): renting a for-sale permanently affordable unit: five years' owner occupancy first, 30 days' notice to the city, one year in seven, written lease to the city, no stays under 30 days.
21. **9-13-13(a)** (YES): rent levels for required affordable rental units.
22. **3-15-1 to -5** (YES): 7.5 percent short-term rental tax, collected by the person furnishing it.
23. **9-15-8(d)** (YES, new, narrow): legalizing a pre-1963 unauthorized unit used as rental housing requires full ch. 10-2 compliance.
24. **9-15-3(a)(2)** (YES, new as a penalty): land use violations concerning a residential building under a rental license can cost the license.
25. **5-6-4** (UNSURE, new): register of transient guests for boarding, rooming and lodging houses.
26. **9-6-3(e)(1)(A)(ii)-(iii)** (UNSURE, new): a house approved for a second kitchen must be owner-occupied; recorded agreement binds lessees.
27. **9-6-3(l)(1)(A)(iii)** (UNSURE): group home tenancy refused only on an individual's own direct threat.
28. **6-4-6, 6-4-7(a)** (UNSURE, new): no-smoking signs and asking smokers to stop, if "building" reaches apartment common areas ("exempt dwelling" undefined).

### B. Every owner, so also a rental's owner (often with the tenant jointly)
29. **6-2-3 to -6** (YES; 6-2-4 to -6 new): weeds over 12 inches, brush, noxious weeds; seven-day notice to owner and occupant; city cuts and charges both.
30. **6-3-3, 6-3-4, 6-3-5, 6-3-8, 6-3-12** (YES; 6-3-4, -5, -8 new): trash accumulation and hauler contract, containers, storage and set-out times, bear-resistant containers; city removal charged to the owner. (Named only inside the disclosure row now.)
31. **8-2-13** (YES, read by the log): sidewalk snow removal. (Named only inside the disclosure row now.)
32. **8-2-5, 8-2-6, 8-2-8, 8-2-25** (YES, new): fence dangerous holes by the right-of-way; sidewalk repair (city shares 50 percent); no water onto sidewalks or streets; water and mulch required street trees.
33. **8-2-26** (YES): transportation maintenance fee on each dwelling unit's owner; lien.
34. **6-6-2** (YES): dead, diseased or dangerous trees, 15 days after notice.
35. **6-5-3, 6-5-4** (YES; -4 new): rat-proofing and eradication, 15 and 5 days after notice.
36. **6-10-5, 6-10-6, 6-10-12, 6-10-13** (YES, new): pesticide spill reporting, storage and use, outdoor application signs for 24 hours.
37. **10-2.5-3, -5, -6** duties (read by the log) with **10-2.5-8, -10, -11, -21, -22** remedies (YES; remedies new): public and chronic nuisance; $250 to $2,000 per infraction, daily offenses, 5-2-4, conveyance presumption, attorney fees.
38. **5-4-14(d)** (YES, read by the log): graffiti removal.
39. **7-7-4** (YES): inoperable vehicle over 30 days; costs joint against owner and lessee or occupant.
40. **11-1-47, 11-2-32** (YES; -32 new): owner liable for water and sewer charges even if the tenant has the account; lien.
41. **11-1-45** (YES): water shutoff after a hearing; common-meter buildings shut off together.
42. **11-5-12, 11-5-13, 11-5-15** (YES, new): stormwater fee billing and lien; flood channel property kept clear.
43. **11-1-25.5, 11-1-36** (YES): fixtures tight, owner maintains the service line; meter pit access.
44. **11-1-25(c), 11-1-21(d)** (YES, new): backflow assembly tests where required; owner replaces a failed service line.
45. **11-1-13, 11-2-8** (YES, new, rare): connection to mains when required; owner, agent, rent receiver or tenant pays.
46. **10-10-3** (YES): no graywater systems or use (until December 31, 2027).
47. **9-9-16** (YES): outdoor lighting standards for all existing lighting since 2018.
48. **10-8.5-2** (YES, WUI area): noncombustible fences within 8 feet when installed or replaced; no junipers planted.
49. **9-11-20** (YES, new): landmarked buildings kept from exterior deterioration.
50. **9-3-12(c), (f)** (YES): census tract 122.03 while an opportunity zone: no demolition of covered attached dwellings; maintenance.
51. **11-1-49** (UNSURE): drought surcharges and restrictions on water users.
52. **7-6-14** (UNSURE): how an owner revokes implied consent to park (signs, direct notice).
53. **9-9-22** (UNSURE): transportation demand management costs in MU-4, RH-6, RH-7 developments.
54. **5-11-4** (UNSURE): cannabis cultivation limits (the disclosure row cites 6-16-13); not read whole tonight.
55. **10-5-3** (UNSURE): dangerous buildings abatement code adopted; base text not in corpus.

### Blind-pass YES items that read as NO tonight
- **6-1-16** (pet-policy): dogs at large; binds the dog's keeper.
- **9-6-3(o)** (home-business): binds the person running it.
- **5-4-3** (trespass, blind UNSURE): general trespass.
- **7-6-30** (ev-charging, blind UNSURE): an owner's EV-space designation is enforceable; no owner duty.

### Not done tonight
- Ordinances adopted after the download (after 8767) and the city's model-code base texts (IPMC 404 occupancy limits, IFC, IWUIC).
- 5-11-4 whole; 11-1-49 whole; 9-9-21 and 9-9-16 outside the subsections named; 3-2/3-4 lodging tax sections whole.
