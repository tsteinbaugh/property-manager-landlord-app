# Independent check, round 1 (SOP rule 80): 11 Colorado Springs rows, 2026-12-05

Checker: a fresh agent that drafted none of the rows. Read only: no CSV edits, nothing fetched, no git. Sources, all from disk:
- Colorado Springs Chrome capture (`~/local-corpus-build/CO/colorado-springs/amlegal-chrome-2026-12-05/`, README.txt and the three text files), read from the raw files (a deduplicated copy drops the repeated "It shall be unlawful ... to lease" lead-ins of 6.12.302 and 6.12.305, which the raw file has; the drafter is right that 6.12.301, 6.12.302 and 6.12.305 carry it, and 6.12.303 and 6.12.304 have their own). Read whole: 6.1.102; 6.2.101 to 6.2.104; 6.5.101 to 6.5.107; 6.7.101 to 6.7.106; 6.8.101 to 6.8.108; 6.12.101 to 6.12.107, 6.12.301 to 6.12.306, 6.12.401 to 6.12.405, 6.12.501 to 6.12.506, 6.12.601 to 6.12.610, 6.12.701 to 6.12.706; 6.13.101, 6.13.102; UDC 7.3.301(C), 7.3.303(A)(3)(a)(2)(a), 7.3.304(A), (E), (I) opening, (J); 7.6.301 (Accessory dwelling unit; Dwelling; Dwelling, accessory; Dwelling, single-family detached; Dwelling unit; Family; Hotel or motel; Owner of the property; Property, owner-occupied; Rooming or boarding house; Short term rental); Ord. 26-51 whole; 26-52 and 26-53 searched for short-term, lodging and rental (no hits).
- 2026 C.R.S. (`~/local-corpus-build/CO/_state/statutes/`), read whole: 29-20-111; 29-35-402; 29-35-403; 38-12-503; 38-12-504; 38-12-505; 38-12-506; 38-33.3-106.5(4); 18-18-406(3)(a).
- Parent rows in `lease-clause-library/lease-clauses.csv`: `edu-heating-duty-co`, `edu-cannabis-co`, `edu-municipal-utility-lien-co` read (all VERIFIED).
- **Quote check:** my own script (`python3 -I`, paths as arguments, whitespace and curly quotes normalized) extracted all 31 double-quoted passages from the 11 titles and bodies and found 31 of 31 in the capture files. Nine planted negatives ("It shall be lawful for any person to occupy as owner-occupant", "shall not exceed five (5) each", the heat passage with "sixty-eight", "nine hundred fifty (950)", "Space heaters may be used as a permanent", "and remove tenants", "chargeable against the tenant", "Short Term Rental License does not run", "to the owner of the property and the user") were all reported missing. After applying every replacement below to a copy: every old text occurs exactly once in its row and field (and in no other field of that row), the bodies' remaining 29 double-quoted passages all match, and the single-quoted passages in the proposed notes were found in the capture or statute text ("authorized to assess a fee of not less than", "Any shelter provided for rabbits or fowl", "A building that contains one (1) or two (2) dwelling units", "in accord with the provisions of section 6.12.608", both 26-51 lien sentences, "may terminate a rental agreement, if permitted"; "damaged as a result of" read across a line break), while four planted negatives ("not more than", "Every shelter provided for rabbits", "Until paid, the charge shall constitute a lien on", "void as a matter of private policy") were missing.

**Result: 0 serious, 9 minor, 2 OK, plus two new citation lines.**

- **Form:** all 11 rows are jurisdiction 0816000, ADDS, inactive, NEEDS_REVIEW, LANDLORD_EDUCATION. A script scan of titles and bodies for process words (Chrome, capture, American Legal, row, research, lead, PDF, unread, not saved, Claude, Taylor, citation, SOP, rule numbers, checker, drafter, statuses, row ids) found only ordinary words ("in a row", "lead-based paint", "state demography office", "county clerk and recorder" as the place a lien is filed). No title names the place. No row sends the landlord to an office with questions ("check the zoning", "check the account" are the landlord's own checks; the ADU row's "unless the city approves otherwise in writing" is a cautious course, not a question). No row says a local rule makes a state row untrue.
- **Penalties, each section's own (drafter's question 2):** right to state no fine. 6.12.107 and 6.5.106(A) make violations unlawful and set no amount; Chapter 1 and 6.5.109 aren't saved; 6.7.101 sends Article 7 convictions to Chapter 1 and the 11.4.104 schedule, quoted without amounts; Article 8 has no penalty section; 6.12.606(C)(5)/6.12.608 carry their own $500 civil penalty and 6.12.609(B) its $500 reinspections; 6.12.610 and 6.12.706(B) their own liens; 26-51 its own 10 percent. No borrowed general penalty anywhere.
- **Repeat offenders (question 1):** 6.5.106(D)(1)'s two tests ("at least two (2) or more times during any successive six (6) month period", or five or more "on separate days within a consecutive twelve (12) month period regardless of whether the owner ... has abated"), "previous violations may have occurred at one or more properties owned by the owner", chronic after 12 successive months, and the removals ((D)(4), (5)) are faithful. Two fixes in all six rows with the paragraph: (D)(2) only "authorized to assess a fee of not less than" $250/$500, so "charged at least" becomes "may be charged at least" (the $100 sentence already says "may"); and (D)(4), (5) re-designate an owner "immediately" on a later violation, now stated. 6.5.104 service, contents and the ten-day Referee appeal, 6.5.106(B), 6.5.107 (25 percent surcharge on the cost of private abatement, perpetual lien ahead of all but general and special taxes, collected like ad valorem taxes, ten-day appeal) and 6.5.106(D)(3) (20 days) are right.
- **Housing Code row:** every bullet checked against 6.12.301 to 6.12.306, 6.12.401 to 6.12.405, 6.1.102, 6.2.101(B), 6.2.103(A). 6.5.102(A) is "reasonable cause to believe that there may exist ... a condition"; the body's "exists" becomes "may exist". The state paragraph matches 38-12-503(3)(e)(I), (10), 505(1)(b)(V), (VII), (VIII), 506(1) to (3): the owner/occupant split on single-family extermination is stated with the state rule controlling, which is the permitted direction. "Possible flag: none" agreed.
- **Heat (question 4):** 6.12.302(E) has no "supplied" or furnished-heat condition and is a "capable of" standard, so "applies whoever pays for the fuel" holds; but the row should say plainly that it isn't a temperature the home must be kept at, since 6.12.302(E) sets none. The season comparison is right: 505(4)(d) presumes "from October through April", 503(2)(b)(I)(A) gives 24 hours; the city's winter months are September 1 through May 31 (6.12.106). **Proposed flag on `edu-heating-duty-co`:** allowed. It marks only "Colorado sets no minimum indoor temperature, so if you want a temperature floor you have to put one in the lease", a sentence stating silence, not a duty; its wording names the place and 6.12.302(E) and points to the local entry, and says nothing about the state row being untrue. Because the state sentence remains true in Colorado Springs (the city requires capable heating, not an indoor floor), the flag now says the city's rule is a capability standard.
- **Occupancy (question 3):** OK. Table, habitable-room basis, 70/40 square feet, seven-foot dimension, ceilings, basements and "over two (2) years of age" match 6.12.303 and 6.12.106. Family definitions compared on both sides: the Housing Code's ("not more than five (5) persons, who need not be related, living together as a single housekeeping unit in one dwelling unit") and the UDC's (IBC/IFC numbers, "A familial relationship between occupants is not necessary"). Arithmetic right (12 need 820, 13 need 860). 29-20-111(3) ("shall not limit the number of people who may live together in a single dwelling based on familial relationship"; limits "based only on" demonstrated health and safety standards or affordable housing guidelines) and (4) (home rule cities included) are stated correctly; "for the courts" is fair, and meeting the table's full figure for a larger unrelated group is safe under every reading. Rooming house definition (6.12.106) and 6.12.501 to 6.12.506 are summarized faithfully (ten or fewer residents per set of facilities, counting the owner's family who share them; linen weekly and before a new occupant; whole premises where the entire building is leased or occupied by the owner or operator). UDC rooming or boarding house definition right.
- **Unfit dwellings (question 5):** 6.12.601 to 6.12.605, 6.12.607, 6.12.609, 6.12.610 and Part 7 are right. 6.12.606(B)(3) has no vacancy condition (unlike (1), (2), (4) to (6)), so reaching occupied buildings is right, and the body keeps (3)'s "in violation of" condition. 6.12.607(D) is what "Such actions may request", including that the court authorize the receiver's powers; "whom the court may authorize" is fair. **6.12.608:** the drafter's reading may be right, but 6.12.606(C)(5) has the notice and order itself "Impose a civil penalty of not more than five hundred dollars ($500.00), in accord with" 6.12.608, while 6.12.608's condition looks 30 days past that notice; the timing is for the courts, now stated with a cautious course (a compliance plan is due in 30 days anyway, 6.12.607(A)). **38-12-503(11):** the statute says the landlord "may terminate a rental agreement, if permitted by the rental agreement and without further liability ... if the residential premises is damaged as a result of ... an action taken by a governmental authority that renders continued occupancy ... impossible or unlawful" and (a) to (f) are met. The body's "you may end the lease only if" turns a permission into the only route and drops "damaged as a result of"; restated. Conditions (a) to (f) are otherwise right, as are 503(2), (3)(e)(I) and (4)(a)(II).
- **Trash and pests (state rule controls):** both rows that leave a duty to the occupant (6.12.402(B) containers outside a multiple dwelling; 6.12.404 single-family extermination) say the state habitability rule controls and give the 506 route exactly. But the trash title, "Containers Are Yours in Buildings of Two or More Units", states only the city's split and reads as if a single-family landlord need not supply them; retitled. 504(1)(c) and 505(1)(b)(IX) are right.
- **Weeds:** 6.12.304, 6.12.404, 6.2.104 and 6.5.104(B) are right; "nine inches" paraphrased correctly. Only the shared enforcement fix.
- **Pets:** 6.7.102 "Owner or keeper" quoted correctly; limits, litters, hoofed pets (6.7.106(G), (H); UDC 7.3.303(A)(3)(a)(2)(a) (i) to (iv), whose location the row cites correctly against 6.7.106(G)'s stale "7.3.303A2a(2)"), $75 registration (6.8.108), rabies, licenses and tags right. 6.7.106(D) reads "Any shelter provided for rabbits or fowl", so the body's "with a shelter" implied a shelter is required; fixed. "For the courts" on the landlord as keeper, with a cautious course, is fair.
- **ADU (question 6):** subject jurisdiction (402(16), (21)(a)) stated correctly; "appears to be one" is a fair hedge while MPO membership is unread in an official source (lead). Size, height, setbacks and design pass 402(18)(a) to (f): the size rule always allows 750 square feet; the rear setback is capped at the lesser of the two figures, inside (18)(d)'s greater-of limit; 1(h) adjusts any stricter design rule; no lot-size or factory-built rule. Every "may"/"may not" in the state paragraph sits where the statute puts it, including (18)(d) under "may not". The two "for the courts" items are fair: 403(1) requires "one accessory dwelling unit" and the city allows the integrated type in the WUI-O, with 403(3)(i) keeping life safety codes; 1(b)'s additional space conflicts with 403(2)(a) only where no existing space can be designated and (3)(b) doesn't apply. Staying within the city's rules is safe under every reading. Two fixes: "Private covenants on ADUs still apply" omits C.R.S. 38-33.3-106.5(4), which voids association rules that restrict an ADU in a way 29-35-403 bars, in a subject or supportive jurisdiction, apart from reasonable restrictions; and the design bullet should note 1(h)'s adjustment.
- **Short-term rentals:** OK. 7.3.301(C)(2) to (5), 7.6.301 and 7.3.304(A)(4)(d) are stated correctly; (2)(b)'s missing "Permit" not quoted (right). 26-52 and 26-53 have no short-term, lodging or rental hits. The tenant sentence follows from (2)(c) and the UDC's "Owner of the property" (owner of record).
- **Home grow (question 7):** (J)(1) is "per all single-family and two-family dwellings", and 7.6.301 defines "Dwelling" as "A building that contains one (1) or two (2) dwelling units", so a two-family dwelling is the duplex building and one 12-plant limit may cover both units. "Per dwelling" is the right word but a landlord will read it as per unit; the duplex question is now stated for the courts with the cautious course. 18-18-406(3)(a)(II)(A), (B) right ("knowingly allow" reaches a landlord). The accommodation sentence matches the VERIFIED `edu-cannabis-co`.
- **Utility lien (question 8):** stating 26-51 is safe only for what survives any strike pattern. (A)(1) states the perpetual lien twice, at its start ("shall constitute a perpetual lien on and against the property connected to or served by ...") and at its end ("Until paid, the charge shall constitute a perpetual lien on and against the property served"), which suggests one is old struck text and the other new. Words appearing once may be struck: "including connection fees", "which may be recorded against the property at any time thereafter", "shall be chargeable against the owner of the property at the time of use of the service or the owner's successors in interest", the verified notice filed with the county clerk and recorder, and mechanic's-lien foreclosure. A struck passage could reverse the owner-at-time-of-use rule or the recording route, though not the lien on the property served. "to the owner of the property or the user or both" appears in both (A)(1) and (A)(2) and stands; (A)(2) is amended in place ("shallare"), not repealed, so certification to the treasurer with 10 percent stands. The opening paragraph now rests only on the doubled wording. The recording and foreclosure bullet stays but must be confirmed on the page image (or the codified 12.1.113) before VERIFIED; that read is required by `docs/local-law.md` ("Read amending bills on the page image"), not just a lead.
- **"May"/"may not" (question 9):** no flipped placement found. The overstatements were "only if" (503(11)) and "charged at least" (6.5.106(D)(2)), fixed above. "No basement ... may be leased ... unless" (6.12.303(D)), "may withdraw it if" (6.12.605(B)) and every ADU sentence follow their sources.
- **Citations:** 42 lines, each naming sections the row relies on; section numbers checked against the capture. Two new lines needed for the fixes: 38-33.3-106.5(4) (ADU row) and 7.6.301 Dwelling (home-grow row).

Counts by row: edu-housing-code-colorado-springs MINOR; edu-heat-70-degrees-colorado-springs MINOR; edu-occupancy-rooming-houses-colorado-springs MINOR (shared enforcement fix only); edu-unfit-dwellings-displacement-colorado-springs MINOR; edu-trash-colorado-springs MINOR; edu-weeds-rodent-harborage-colorado-springs MINOR (shared enforcement fix only); edu-pet-limits-colorado-springs MINOR; edu-accessory-dwelling-colorado-springs MINOR; edu-short-term-rental-colorado-springs OK; edu-home-marijuana-grow-colorado-springs MINOR; edu-utility-lien-colorado-springs MINOR.

Leads (no fix): Ord. 26-51 on the page image (required before the utility row is VERIFIED); PPACG's MPO status from an official source (ADU row); Chapter 1 general penalty and 6.5.109 (all Housing Code rows); the drafter's other leads stand.

## Rows

### edu-housing-code-colorado-springs: MINOR (entry standard; shared enforcement paragraph)

Replace (bodyText):
> where they have reasonable cause to believe a dangerous condition exists

with:
> where they have reasonable cause to believe a dangerous condition may exist

Replace (bodyText):
> is a repeat offender, charged at least $250 for each reinspection at any of the owner's properties; after 12 months in a row as a repeat offender, the owner becomes a chronic repeat offender, charged at least $500; the designations end after six months (repeat) or 12 months (chronic) with no further violation at any of the owner's properties (section 6.5.106(C), (D)).

with:
> is a repeat offender, who may be charged at least $250 for each reinspection at any of the owner's properties; after 12 months in a row as a repeat offender, the owner becomes a chronic repeat offender, who may be charged at least $500; the designations end after six months (repeat) or 12 months (chronic) with no further violation at any of the owner's properties, and return at once with the next violation (section 6.5.106(C), (D)).

Replace (notes):
> Drafted 2026-12-05 by Claude Code; independent check pending (at most 3 rounds), then rule 80 reads and the place spot-check.

with:
> Drafted 2026-12-05 by Claude Code; round 1 (checker, 2026-12-05): the enforcement paragraph now says the repeat and chronic offender fees 'may' be assessed (6.5.106(D)(2): 'authorized to assess a fee of not less than') and that a designation returns at once with a later violation (6.5.106(D)(4), (5)); right of entry restated as 'may exist' (6.5.102(A)); leaving out any fine confirmed, since 6.12.107 and 6.5.106(A) set none and Chapter 1 and 6.5.109 aren't saved; further check rounds (at most 3 in all) pending, then rule 80 reads and the place spot-check.

### edu-heat-70-degrees-colorado-springs: MINOR (capability, not a temperature floor; flag wording; shared enforcement paragraph)

Replace (bodyText):
> It is a standard for what the heating facilities can do; it applies whoever pays for the fuel.

with:
> It is a standard for what the heating facilities can do, not a temperature you must keep the home at; it applies whoever pays for the fuel.

Replace (bodyText):
> is a repeat offender, charged at least $250 for each reinspection at any of the owner's properties; after 12 months in a row as a repeat offender, the owner becomes a chronic repeat offender, charged at least $500; the designations end after six months (repeat) or 12 months (chronic) with no further violation at any of the owner's properties (section 6.5.106(C), (D)).

with:
> is a repeat offender, who may be charged at least $250 for each reinspection at any of the owner's properties; after 12 months in a row as a repeat offender, the owner becomes a chronic repeat offender, who may be charged at least $500; the designations end after six months (repeat) or 12 months (chronic) with no further violation at any of the owner's properties, and return at once with the next violation (section 6.5.106(C), (D)).

Replace (notes):
> (Colorado Springs City Code section 6.12.302(E)); see the local entry.'

with:
> (Colorado Springs City Code section 6.12.302(E)), a standard for what the heating can do rather than a temperature the home must be kept at; see the local entry.' Round 1 (checker, 2026-12-05): the flag marks only the parent's silence sentence ('Colorado sets no minimum indoor temperature ...'), never a duty, and doesn't say the state row is untrue; the capability point was added to the flag and the body so neither reads as a temperature floor. The enforcement paragraph now says the repeat and chronic offender fees 'may' be assessed (6.5.106(D)(2): 'authorized to assess a fee of not less than') and that a designation returns at once with a later violation (6.5.106(D)(4), (5)).

### edu-occupancy-rooming-houses-colorado-springs: MINOR (shared enforcement paragraph only; occupancy and rooming house text confirmed)

Replace (bodyText):
> is a repeat offender, charged at least $250 for each reinspection at any of the owner's properties; after 12 months in a row as a repeat offender, the owner becomes a chronic repeat offender, charged at least $500; the designations end after six months (repeat) or 12 months (chronic) with no further violation at any of the owner's properties (section 6.5.106(C), (D)).

with:
> is a repeat offender, who may be charged at least $250 for each reinspection at any of the owner's properties; after 12 months in a row as a repeat offender, the owner becomes a chronic repeat offender, who may be charged at least $500; the designations end after six months (repeat) or 12 months (chronic) with no further violation at any of the owner's properties, and return at once with the next violation (section 6.5.106(C), (D)).

Replace (notes):
> Drafted 2026-12-05 by Claude Code; independent check pending (at most 3 rounds), then rule 80 reads and the place spot-check.

with:
> Drafted 2026-12-05 by Claude Code; round 1 (checker, 2026-12-05): the enforcement paragraph now says the repeat and chronic offender fees 'may' be assessed (6.5.106(D)(2): 'authorized to assess a fee of not less than') and that a designation returns at once with a later violation (6.5.106(D)(4), (5)); the 850-square-foot ceiling, 'for the courts' and the cautious course confirmed against 29-20-111(3), (4), and the rooming house summary against 6.12.106 and 6.12.501 to 6.12.506; further check rounds (at most 3 in all) pending, then rule 80 reads and the place spot-check.

### edu-unfit-dwellings-displacement-colorado-springs: MINOR (6.12.608 timing; 38-12-503(11) "only if"; shared enforcement paragraph)

Replace (bodyText):
> The $500 civil penalty applies where the owner hasn't had a compliance plan approved or taken any abatement action within 30 days of the notice and order; the city weighs

with:
> Section 6.12.608 ties the $500 civil penalty to an owner who hasn't had a compliance plan approved or taken any abatement action within 30 days of the notice and order, though the notice and order itself is to impose it; how the two fit is for the courts, and the cautious course is to submit a compliance plan and start abatement within 30 days of the notice; the city weighs

Replace (bodyText):
> If an action by a government authority makes staying in the home impossible or unlawful, you may end the lease only if the lease allows it,

with:
> If the home is damaged as a result of an action by a government authority that makes staying in it impossible or unlawful, state law lets you end the lease without further liability to either side if the lease allows it,

Replace (bodyText):
> is a repeat offender, charged at least $250 for each reinspection at any of the owner's properties; after 12 months in a row as a repeat offender, the owner becomes a chronic repeat offender, charged at least $500; the designations end after six months (repeat) or 12 months (chronic) with no further violation at any of the owner's properties (section 6.5.106(C), (D)).

with:
> is a repeat offender, who may be charged at least $250 for each reinspection at any of the owner's properties; after 12 months in a row as a repeat offender, the owner becomes a chronic repeat offender, who may be charged at least $500; the designations end after six months (repeat) or 12 months (chronic) with no further violation at any of the owner's properties, and return at once with the next violation (section 6.5.106(C), (D)).

Replace (notes):
> Drafted 2026-12-05 by Claude Code; independent check pending (at most 3 rounds), then rule 80 reads and the place spot-check.

with:
> Drafted 2026-12-05 by Claude Code; round 1 (checker, 2026-12-05): the enforcement paragraph now says the repeat and chronic offender fees 'may' be assessed (6.5.106(D)(2): 'authorized to assess a fee of not less than') and that a designation returns at once with a later violation (6.5.106(D)(4), (5)); 6.12.606(C)(5) has the notice and order itself impose the penalty 'in accord with' 6.12.608, whose 30-day condition doesn't fit that timing, so the condition is now stated as for the courts with the cautious course; C.R.S. 38-12-503(11) restated as a right to terminate ('may terminate ... if'), not 'only if', with its 'damaged as a result of' condition; 6.12.606(B)(3) reaching occupied buildings, the receiver bullet and 6.12.706 confirmed; further check rounds (at most 3 in all) pending, then rule 80 reads and the place spot-check.

### edu-trash-colorado-springs: MINOR (title states only the city's split; shared enforcement paragraph)

Replace (title):
> Trash and Garbage: Containers Are Yours in Buildings of Two or More Units, Pickup at Least Weekly

with:
> Trash and Garbage: Lidded Containers, Pickup at Least Weekly, and Who Supplies the Containers

Replace (bodyText):
> is a repeat offender, charged at least $250 for each reinspection at any of the owner's properties; after 12 months in a row as a repeat offender, the owner becomes a chronic repeat offender, charged at least $500; the designations end after six months (repeat) or 12 months (chronic) with no further violation at any of the owner's properties (section 6.5.106(C), (D)).

with:
> is a repeat offender, who may be charged at least $250 for each reinspection at any of the owner's properties; after 12 months in a row as a repeat offender, the owner becomes a chronic repeat offender, who may be charged at least $500; the designations end after six months (repeat) or 12 months (chronic) with no further violation at any of the owner's properties, and return at once with the next violation (section 6.5.106(C), (D)).

Replace (notes):
> Drafted 2026-12-05 by Claude Code; independent check pending (at most 3 rounds), then rule 80 reads and the place spot-check.

with:
> Drafted 2026-12-05 by Claude Code; round 1 (checker, 2026-12-05): the enforcement paragraph now says the repeat and chronic offender fees 'may' be assessed (6.5.106(D)(2): 'authorized to assess a fee of not less than') and that a designation returns at once with a later violation (6.5.106(D)(4), (5)); title no longer states only the city's split of container duties, which state law overrides for a single-family home; further check rounds (at most 3 in all) pending, then rule 80 reads and the place spot-check.

### edu-weeds-rodent-harborage-colorado-springs: MINOR (shared enforcement paragraph only)

Replace (bodyText):
> is a repeat offender, charged at least $250 for each reinspection at any of the owner's properties; after 12 months in a row as a repeat offender, the owner becomes a chronic repeat offender, charged at least $500; the designations end after six months (repeat) or 12 months (chronic) with no further violation at any of the owner's properties (section 6.5.106(C), (D)).

with:
> is a repeat offender, who may be charged at least $250 for each reinspection at any of the owner's properties; after 12 months in a row as a repeat offender, the owner becomes a chronic repeat offender, who may be charged at least $500; the designations end after six months (repeat) or 12 months (chronic) with no further violation at any of the owner's properties, and return at once with the next violation (section 6.5.106(C), (D)).

Replace (notes):
> Drafted 2026-12-05 by Claude Code; independent check pending (at most 3 rounds), then rule 80 reads and the place spot-check.

with:
> Drafted 2026-12-05 by Claude Code; round 1 (checker, 2026-12-05): the enforcement paragraph now says the repeat and chronic offender fees 'may' be assessed (6.5.106(D)(2): 'authorized to assess a fee of not less than') and that a designation returns at once with a later violation (6.5.106(D)(4), (5)); further check rounds (at most 3 in all) pending, then rule 80 reads and the place spot-check.

### edu-pet-limits-colorado-springs: MINOR (rabbit and fowl shelter not required)

Replace (bodyText):
> aged four months or older, with a shelter giving at least 4 square feet for each and an adequate area outside it

with:
> aged four months or older, and any shelter for them giving at least 4 square feet for each, with an adequate area outside it

Replace (notes):
> Drafted 2026-12-05 by Claude Code; independent check pending (at most 3 rounds), then rule 80 reads and the place spot-check.

with:
> Drafted 2026-12-05 by Claude Code; round 1 (checker, 2026-12-05): 6.7.106(D) reads 'Any shelter provided for rabbits or fowl', so the body no longer implies a shelter is required; further check rounds (at most 3 in all) pending, then rule 80 reads and the place spot-check.

### edu-accessory-dwelling-colorado-springs: MINOR (association rules under C.R.S. 38-33.3-106.5(4); design adjustment)

Replace (bodyText):
> design compatible with the main home and no exterior changes signaling the unit from the front or corner side;

with:
> design compatible with the main home and no exterior changes signaling the unit from the front or corner side, though no design requirement may be stricter than for a single-family home in the same zone (section 7.3.304(E)(1)(h));

Replace (bodyText):
> Private covenants on ADUs still apply (section 7.3.304(E)(1)(g)).

with:
> The city's rules don't override private covenants on ADUs (section 7.3.304(E)(1)(g)), but where the state law below applies, an association's declaration, bylaw or rule can't restrict an ADU in a way that law bars a city from doing, apart from reasonable restrictions (C.R.S. 38-33.3-106.5(4)).

Replace (notes):
> Drafted 2026-12-05 by Claude Code; independent check pending (at most 3 rounds), then rule 80 reads and the place spot-check.

with:
> Drafted 2026-12-05 by Claude Code; round 1 (checker, 2026-12-05): C.R.S. 38-33.3-106.5(4) read (association rules restricting an ADU in a way 29-35-403 prohibits are void in a subject or supportive jurisdiction, except reasonable restrictions under (4)(c)), and the covenant sentence now says so; 1(h)'s adjustment stated with the design bullet; the WUI-O and parking 'for the courts' items confirmed (403(1) requires one ADU of some type, (3)(i) keeps life safety codes; 1(b)'s extra space against 403(2)(a), (3)(a), (b)); 'appears to be one' kept, as MPO membership isn't read in an official source; further check rounds (at most 3 in all) pending, then rule 80 reads and the place spot-check.

### edu-short-term-rental-colorado-springs: OK

No change.

### edu-home-marijuana-grow-colorado-springs: MINOR (duplex: one limit per building?)

Replace (bodyText):
> "regardless of the number of persons who reside in the unit" (section 7.3.304(J)(1)).

with:
> "regardless of the number of persons who reside in the unit" (section 7.3.304(J)(1)). The city's code defines a dwelling as a building with one or two units, so whether the two units of a duplex share one limit is for the courts; the cautious course is to keep the plants in both units within one limit (section 7.6.301).

Replace (notes):
> Drafted 2026-12-05 by Claude Code; independent check pending (at most 3 rounds), then rule 80 reads and the place spot-check.

with:
> Drafted 2026-12-05 by Claude Code; round 1 (checker, 2026-12-05): the UDC defines Dwelling as 'A building that contains one (1) or two (2) dwelling units' (7.6.301), so (J)(1)'s 'per all single-family and two-family dwellings' may set one limit per duplex building; stated as for the courts with the cautious course; further check rounds (at most 3 in all) pending, then rule 80 reads and the place spot-check.

### edu-utility-lien-colorado-springs: MINOR (rest the opening on wording 26-51 states twice; page image required before VERIFIED)

Replace (bodyText):
> Under Colorado Springs' utilities code as amended in September 2026, "Until paid, all charges imposed by Utilities for water and wastewater utility services, including connection fees, shall constitute a perpetual lien on and against the property connected to or served by" the water system and the wastewater treatment system, which may be recorded against the property and "shall be chargeable against the owner of the property at the time of use of the service or the owner's successors in interest to the property" (Colorado Springs City Code section 12.1.113(A)(1), as amended by Ordinance No. 26-51).

with:
> Under Colorado Springs' utilities code as amended in September 2026, an unpaid charge for city water or wastewater service is, until paid, a perpetual lien on and against the property served, so it attaches to your property whoever used the service or held the account (Colorado Springs City Code section 12.1.113(A)(1), as amended by Ordinance No. 26-51).

Replace (notes):
> Drafted 2026-12-05 by Claude Code; independent check pending (at most 3 rounds), then rule 80 reads and the place spot-check.

with:
> Drafted 2026-12-05 by Claude Code; round 1 (checker, 2026-12-05): (A)(1) states the perpetual lien twice, in its first sentence ('shall constitute a perpetual lien on and against the property connected to or served by') and its last ('Until paid, the charge shall constitute a perpetual lien on and against the property served'), which suggests one is struck text and the other new; the opening paragraph now rests only on what both carry, and no longer quotes 'including connection fees' or 'shall be chargeable against the owner of the property at the time of use', which appear once and may be struck. The recording-and-foreclosure bullet (one occurrence each in (A)(1)) and 'water or wastewater' in (A)(2) still rest on single occurrences: read Ord. 26-51 on the page image before VERIFIED; further check rounds (at most 3 in all) pending, then rule 80 reads and the place spot-check.

## CITATIONS

New citation row (10 columns):
```
edu-accessory-dwelling-colorado-springs,LANDLORD_EDUCATION,0816000,"C.R.S. § 38-33.3-106.5(4) (association rules may not restrict an accessory dwelling unit in a way 29-35-403 prohibits, in a subject or supportive jurisdiction; reasonable restrictions excepted)",READ,NEEDS_REVIEW,,2026-12-05,,Read whole 2026-12-05 from the 2026 C.R.S. title 38 text (round 1 checker).
```

New citation row (10 columns):
```
edu-home-marijuana-grow-colorado-springs,LANDLORD_EDUCATION,0816000,"Colorado Springs City Code § 7.6.301 (Dwelling: a building with one or two dwelling units)",READ,NEEDS_REVIEW,,2026-12-05,,"Read 2026-12-05 from the Chrome text capture of the UDC (Chapter 7, 2026 S-22) (round 1 checker)."
```
