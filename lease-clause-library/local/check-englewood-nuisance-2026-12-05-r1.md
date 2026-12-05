# Independent check, round 1 (SOP rule 80): Englewood chronic nuisance (Ord. No. 28-2026), trash and household rows, 2026-12-05

Checker: a fresh agent that drafted none of the rows. Read only: no CSV edits, nothing fetched, no backend tests, no git. Sources, all from disk:
- `~/local-corpus-build/CO/englewood/municode-chrome-2026-12-05/`: `O-28-2026-transcript.txt` read whole (recital; § 1, the 15-1-2 definitions (A)-(S); § 2, 15-3-1; § 3, 15-3-8 to 15-3-12; § 4, 15-7-4; § 5, 15-9-2; § 6 and the clerk's certificate); `README.txt` read whole (Ord. No. 30-2026, exhibits not in Municode's copy).
- Supp. No. 66 corpus, `code-2026-12-03/derived/columns-joined.txt`: the old 15-1-2 (Graffiti, Inoperable Motor Vehicle, Junk, Storage/Motor Vehicle, Weed, Off Road Vehicle, Trash Container, Responsible Party), 15-3-2 to 15-3-5, 15-3-7, 15-4-1, 15-7-3, the old 15-7-4, 1-4-1 (A)-(E), 1-10-1 whole, 5-26-1.
- 2026 C.R.S. (annotations skipped): 38-12-402 whole; 38-12-1301, 1302 and 1303(1)-(3)(b) read; 13-40-104(1) whole and (4); 31-15-401(1)(c), (d); 29-20-111 whole.
- Parent rows in `lease-clauses.csv`: `edu-nuisance-co`, `edu-no-recycling-notice-rule-co`, `permitted-occupants` (all exist, CO-tagged, topic keys match). Sibling rows read for wording: `edu-chronic-nuisance-property-wheat-ridge`, `edu-chronic-nuisance-greeley`, `edu-nuisance-occupant-crimes-westminster`. Citation lines 1028-1029, 1065-1072, 1075-1076, 1085-1088, 1092-1099, 1111-1124 of `citations-local-CO.csv`. The decision log's sections "Later ordinances read in Chrome: Pueblo, Arvada, Englewood" and "Englewood: chronic nuisance properties (Ord. No. 28-2026) drafted; definition fixes" with its seven open points.
- **Quotes, machine-checked** (whitespace, quote marks and ligatures normalized; "..." split): 74 quoted passages in the seven rows' bodies and new notes, 1 unmatched ('crime-free', a search term named in the notes, not a quote). Each body quote was also checked against its own source alone: the 8 in the chronic nuisance body against the transcript, the 2 in the household body against the code, the 2 in the trash body against the code and the transcript respectively. All match. **16 planted near misses, all caught**: "must ensure" for "shall ensure"; "calls to 911" for "9-1-1"; "property manager changes"; "a victim of a crime" (lower case, "a"); "reasonable means" for "reasonably effective means"; "to law enforcement" for "to the appropriate law enforcement agency"; the Protected Incident sentence without "their guest"; "business days" for "calendar days"; the hauler sentence without "licensed"; "72 hours or more"; "up to 5 adults"; "persons" for "people" in 29-20-111(3); "five or more tenant rooms"; "on the same day" for "on a separate day"; "personal property taxes"; "$1,500" for "$1,000".
- Pointer ids and checks: parents and topic keys above exist; "see the entry on chronic nuisance properties" (trash row) points to a row that exists. `check-local.py`: OK.

**Result: 0 serious and 14 minor findings in 3 rows (12 bodyText replacements, 2 notes replacements, 1 citation line). The four notes-only rows are OK.**

- **No row says local law overrides state law.** The chronic nuisance row ends "Where these state rules apply, they control"; the household row says the state rule controls "whatever the revised definition says". No research or team notes in titles or bodies, apart from one process phrase in the household row (finding 14).
- **Penalties.** The fine (15-3-8(A)(5)) is stated right: "may", $500 for a first designation notice, up to $1,000 for later ones, stayed on a timely appeal, withdrawn after a successful one. The misdemeanor (15-3-10(A)) is limited to knowing disobedience of a 15-4-1 court abatement order, and 1-4-1(A)'s figures ($2,650; 360 days) match. The lien (15-3-8(B)) matches: costs including administrative and enforcement costs, billed to any responsible party, and if unpaid "a lien against the Property enforceable in the same manner as real property taxes"; the trigger (no adequate plan submitted or carried out within 10 days, or activities persisting after the notice) is stated whole.
- **The vigilant-party defense (15-3-12)** is quoted whole, all three conditions joined by "and", with "if the city finds all three". Right.
- **The safe harbor against 38-12-402.** Stated correctly: the city's Protected Incident (any crime victim at the incident, any good-faith call by an innocent party, domestic violence against a tenant, occupant or guest) is wider than 402's four situations; the row states 402(1), (3), (5) separately and says the state rules control where they apply. One narrowing word is missing (finding 7).
- **31-15-401(1)(c)** is stated word for word in substance (owner liability for a tenant's nuisance only after notice to both owner and tenant, before a fine or other liability), and its reach over a home rule city is left to the courts, as in every sibling row. That is right. The cautious course leaves out passing the notice on, which the notes say it includes, and the designation can be served on one responsible party only (finding 8).

## The drafter's open points
1. **The counts.** The "or" structure and the literal reach of (B)(1) ("Real property, including an improved or unimproved parcel") are read right, and the doubt is rightly for the courts. But "the lowest count" isn't one number: (B)(1) needs each activity on a separate day, and (B)(2)-(3) don't. Four activities at a 2-10 unit property on two days meet (B)(2) but not (B)(1). The cautious course is to treat the property as qualifying under whichever count it meets first (finding 2). The (B)(3) count drops "under common ownership" (finding 1).
2. **Service on one responsible party.** "shall serve a notice ... by any method under EMC § 1-10-1 on any Responsible Party": "any" can mean each or one. Whether serving only the tenant meets 31-15-401(1)(c) is part of the home rule doubt the row already leaves to the courts. The practical gap is that the landlord may not learn of the 10-day plan deadline. A lease term requiring the tenant to pass on city notices at once is safe under every reading (finding 8).
3. **15-3-5's "sole issue"** ("whether the condition(s) described in the notice constitutes a nuisance") doesn't fit a designation, which turns on counts, protected incidents and 15-3-12's findings. How a hearing officer applies it is for the courts. The safe course is to raise every point in the written response and at the hearing (finding 5).
4. **Storage's 72 hours against 15-7-4(C)(3)'s 48 hours.** Stated as for the courts with the shorter limit. Right. A separate point: discarded furniture is trash, and the trash rules are tighter than the seven-day moving exception (finding 12).
5. **The 15-9-2 initiative note.** Not stated, and nothing in the vehicles row turns on it. Agreed.
6. **The illegible digit and no hash.** No row states the (H)(13) cite. Nothing on disk can settle it; it stays a recheck item.
7. **Ord. No. 30-2026's exhibits.** Unread; both rows now say only what the sections show. The short-term rental row states nothing from 16-4-4.B, so it stays true; the household row is right to state the old text in the past tense and the state rule as controlling. One process phrase moves out of the body (finding 14).

Other points read, no change:
- **Protected Incident (K)(a)** ("involves a person who is a Victim of Crime at that incident") read literally covers almost any crime against a person, including one a tenant commits against a neighbor, while its last sentence names only owners, property managers, tenants, occupants and guests as victims. The row states both as written and draws no conclusion. That's no wider than the text, and the landlord course doesn't depend on it.
- **The opening sentence of 15-1-2** puts the Model Traffic Code appendices first. The notes say Owner "now comes first from Title 1 ch. 3"; if the Model Traffic Code defines Owner (the state vehicle code does, for vehicles, C.R.S. 42-1-102(66)), that definition comes first. The body doesn't rely on "owner" for the tenant or the landlord (it uses possession and legal title from the Responsible Party definition itself), so only the notes change (finding 10).
- **The abandoned property count (B)(6)** is read as three alternatives ("including" a 60-day vacancy, signs of neglect, or boarding up without permitted construction), and "or exists" reaches maintenance conditions. The row's "Keep a rental that stands vacant between tenants visibly kept up" is the right course.
- **Cross-references** from the weeds, vehicles, pet and marijuana rows to the new row are optional; each stays true without one. No change.

## FINDINGS

### edu-chronic-nuisance-property-englewood: MINOR (the 11+ count's common ownership; the counts' cautious course; 15-3-9 narrowed; the appeal's sole issue; conveyance scope; 402(1)'s "made by the tenant"; service on one party; the for-cause statement overclaims for exempt tenancies; two notes)

**1. The 11-unit count drops "under common ownership".** Source, (B)(3): "A residential property with 11 or more Dwelling Units under common ownership".

Replace:
> A residential property with 11 or more units: five within 90 days
with:
> A residential property with 11 or more dwelling units under common ownership: five within 90 days

**2. "The lowest count" isn't one threshold.** Source, (B)(1): "with each activity occurring on a separate day"; (B)(2) and (3) have no separate-day clause. Activities on the same day count under (B)(2)-(3) but not (B)(1), so the course should be to treat whichever count is met first as applying.

Replace:
> how the counts fit together is for the courts, so the cautious course is to treat the lowest count as the one that applies.
with:
> how the counts fit together is for the courts, so the cautious course is to treat the property as qualifying under whichever count it meets first.

**3. 15-3-9(C)'s exception is dropped.** Source: "Evidence of Protected Incidents shall be inadmissible to prove that Nuisance Activities occurred for purposes of establishing a Chronic Nuisance Property, except to the extent necessary to establish that an incident is a Protected Incident under this Title."

Replace:
> Evidence of protected incidents can't be used to prove nuisance activities (section 15-3-9(C)).
with:
> Evidence of protected incidents can't be used to prove nuisance activities toward a designation, except as needed to show that an incident is protected (section 15-3-9(C)).

**4. 15-3-9(B) loses its proceeding and its guilty plea.** Source: "In any Administrative/Civil proceeding, the City shall not be required to prove that a Responsible Party was cited, held liable for, or convicted ... If, however, a Responsible Party is held liable for, enters a plea of guilty, or is convicted of the civil or criminal charge underlying the alleged Nuisance Activity and such decision is final, that decision shall be conclusive evidence the Nuisance Activity occurred". The row's version reaches any conviction of anyone and every proceeding.

Replace:
> The city need not prove anyone was cited or convicted, and a final conviction or finding of liability is conclusive evidence that the activity occurred (section 15-3-9(B)).
with:
> In a civil or administrative proceeding, the city need not prove that a responsible party was cited, held liable or convicted, and a responsible party's final conviction, guilty plea or finding of liability on the underlying charge is conclusive evidence that the activity occurred (section 15-3-9(B)).

**5. The appeal's sole issue isn't stated, and it doesn't fit a designation.** Source, 15-3-5: "The sole issue before the Hearing Officer shall be whether the condition(s) described in the notice constitutes a nuisance." A designation turns on the count, protected incidents and 15-3-12, which the city must "find". Raising every point in writing is safe under every reading.

Replace:
> which allows seven calendar days after you receive the notice to ask for a hearing (sections 15-3-8(A)(4), 15-3-5).
with:
> which allows seven calendar days after you receive the notice to ask for a hearing (sections 15-3-8(A)(4), 15-3-5). That procedure limits the hearing to whether the conditions in the notice are a nuisance; how that fits a designation is for the courts, so the cautious course is to raise every point you have, such as a protected incident, the count or your defense below, both in your written response and at the hearing.

**6. "Sold" reads as unqualified.** Source, 15-3-8(D): "When fee title to a Property is transferred or a Property is leased or subleased (collectively "conveyance") to an unrelated third party". "To an unrelated third party" follows the collective term, so it reaches a sale too.

Replace:
> Once the property is sold, or leased or subleased to an unrelated third party,
with:
> Once the property is sold, leased or subleased to an unrelated third party,

**7. 38-12-402(1) is about calls made by the tenant.** Source: "for calls made by the tenant for peace officer assistance or other emergency assistance in response to a situation involving unlawful sexual behavior, stalking, domestic violence, or domestic abuse". The row's version is wider.

Replace:
> take any adverse action against a tenant for calls for police or other emergency assistance
with:
> take any adverse action against a tenant for the tenant's calls for police or other emergency assistance

**8. Service on one responsible party; the course leaves out passing the notice on.** Source, 15-3-8(A)(2): the city "shall serve a notice of Chronic Nuisance Property designation by any method under EMC § 1-10-1 on any Responsible Party", with the 10-day plan deadline running from service ((B): "within 10 days of being served"). The notes say the row's course is "act at once, pass the notice on", but the body says only "act on any notice at once". A notice served only on the tenant may never reach the landlord. Both lease terms below are safe under every reading. (The Greeley row has "and pass it to your tenant".)

Replace:
> so the cautious course is to act on any notice at once.
with:
> so the cautious course is to act on any notice at once and pass it to your tenant. The city serves its designation notice "on any Responsible Party", which may mean a notice goes only to your tenant, so have your lease require the tenant to give you at once any city notice about the property.

**9. The for-cause sentence overclaims for tenancies part 13 doesn't reach, and it leaves out the tenant's own conduct as a ground.** Sources: 38-12-1302(1): part 13 "does not apply to" a short-term rental property; a unit where the owner or master tenant lives on the premises, or next door, as a primary residence, in a single-family home (with or without an ADU), duplex or triplex; mobile home spaces under lease-to-own; employer-provided housing; "A residential tenant who has not been a tenant of a residential premises for at least twelve months"; a tenant not known to the landlord. For those tenancies, 13-40-104(1)(c) allows holding over after the term ends as a ground with no cause. Within part 13, 38-12-1303(2)(m) includes 13-40-104(1)(j): conduct "disturbing others or causing a nuisance" that interferes with the quiet enjoyment of the landlord (if living in the same or an adjacent property), of residents of an immediately adjacent property, or of other tenants or occupants, after a written notice describing the conduct (10 days; 5 for an exempt residential agreement; 3 for employer-provided housing). "Colorado allows cause for eviction only on the grounds its statute lists" reads as a rule for every tenancy. The landlord's course is safe either way, so this is minor.

Replace:
> and Colorado allows cause for eviction only on the grounds its statute lists (C.R.S. 38-12-1303(1), (2)); the city's rule doesn't add one.
with:
> Where Colorado's for-cause eviction law applies, cause exists only on the grounds it lists, and the city's designation isn't one of them (C.R.S. 38-12-1303(1), (2)). That law doesn't reach every tenancy; for example, it doesn't reach a tenant of less than 12 months or some homes where the owner lives on the property or next door (C.R.S. 38-12-1302(1)). The tenant's own conduct can still be a ground, such as conduct that disturbs other tenants or neighbors or causes a nuisance, after a written notice describing it (C.R.S. 13-40-104(1)(j)).

**10. Notes: the Model Traffic Code comes first.** Source, amended 15-1-2's opening sentence: "To the extent these sources each define the same term, the definition in the first source listed shall apply", with the Model Traffic Code appendices listed first.

In `notes`, replace:
> Owner now comes first from Title 1 ch. 3 (1-3-4(J): includes a lessee);
with:
> Owner is now borrowed from the sources the opening sentence lists, the Model Traffic Code appendices first (not on disk; if the Model Traffic Code defines Owner, as the state vehicle code does for vehicles, C.R.S. 42-1-102(66), that definition comes first), then Title 1 ch. 3 (1-3-4(J): includes a lessee); the body doesn't rely on 'owner' for either party: the landlord is a responsible party through legal title and the tenant through 'occupant' and 'actual possession';

**11. Notes: record the part 13 reading behind finding 9.**

In `notes`, replace:
> C.R.S. 13-40-104(1) and 38-12-1303(1), (2) read 2026-12-05 (cause exists only as the listed sections describe; a city designation is not among them).
with:
> C.R.S. 13-40-104(1) and 38-12-1303(1), (2) read 2026-12-05 (cause exists only as the listed sections describe; a city designation is not among them). 38-12-1302(1) read: part 13 doesn't apply to short-term rental property, a single-family home (with or without an ADU), duplex or triplex where the owner or master tenant lives on the premises or the owner next door as a primary residence, lease-to-own mobile home spaces, employer-provided housing, a tenant of less than 12 months, or a tenant not known to the landlord; the body says the for-cause rule applies only where part 13 does. 13-40-104(1)(j) (nuisance or disturbance ground, a written notice describing the conduct: 10 days, 5 for an exempt residential agreement, 3 for employer-provided housing) read; stated as an example without the notice periods.

### edu-trash-service-englewood: MINOR (discarded furniture is trash; the Responsible Party definition drops a category)

The Storage, 15-7-4(A)-(C) and responsibility statements match the amended text: 15-7-4(A) as amended still covers only "residentially zoned property"; (B)'s examples and (C)(1)-(8)'s exceptions and periods are stated right; Storage (O) is "a Vehicle or other personal property in a certain place for a period of seventy-two (72) hours or longer"; old (B) is repealed, and the body no longer relies on it. The 72-hour and 48-hour doubt is rightly for the courts. The rest of the row (15-7-1 to 15-7-3, 15-3-2 to 15-3-4, 15-3-7, 15-4-1(C), 1-4-1(A), 1-4-3(A), the state paragraphs) is unchanged and was VERIFIED.

**12. Furniture a tenant throws away is trash, not stored goods.** Sources: amended 15-1-2(P) Trash is "Defined in EMC § 5-26-1"; 5-26-1: "Discarded materials including but not limited to household wastes, furniture, ..."; 15-7-3(A): "Any accumulation of trash on any premises ... is declared to be a nuisance"; 15-7-3(D): "No person shall store trash and garbage in the front yard for more than twenty-four (24) hours prior to a scheduled collection or pick-up." "Has to be gone within seven days" suggests a week's grace for discarded furniture, which the trash rules don't give. (The sentence predates the redraft; it is fixed here because the row is open and the amended Trash definition now points to 5-26-1.)

Replace:
> So a tenant's furniture left in the front yard or on the porch at move-out has to be gone within seven days.
with:
> So a tenant's furniture and household goods left in the front yard or on the porch while moving in or out have to be gone within seven days. Furniture the tenant throws away is trash, which may not sit in the front yard more than 24 hours before a scheduled pickup (sections 15-1-2, 5-26-1, 15-7-3(A), (D)).

**13. The Responsible Party definition drops its last category.** Source, 15-1-2(M): "... or their agent, or anyone who otherwise has a legal obligation to manage or maintain Property or personal property." The chronic nuisance row includes it; this row's "is any ..." sentence is narrower than the text.

Replace:
> or holds legal title to it, or their agent, and "Every Responsible Party
with:
> or holds legal title to it, their agent, or anyone else legally obliged to manage or maintain it, and "Every Responsible Party

### edu-household-definition-englewood: MINOR (a process phrase in the body)

The body matches 29-20-111(3), (4) (re-read whole): the bar on limits "based on familial relationship", limits "based only on" demonstrated health and safety standards (the three examples as written) or affordable housing program guidelines (the statute says "Local, state, federal, or political subdivision"; "affordable housing program guidelines" is no wider), home rule cities included, effective July 1, 2024 (source note). The Household quote matches the Supp. No. 66 text, including "up to up to". "Whatever the revised definition says, the state rule controls" is stated together with "a city limit based on family relationship", so it doesn't reach a revised health and safety limit; the IPMC paragraph covers those. Ord. No. 30-2026's dates match README.txt (second reading May 18, 2026).

**14. "Hasn't been read here" is a process note in landlord-facing text.** CLAUDE.md: research and team notes (what was searched, sourcing, process words) go in `notes`. The notes already record that Exhibit D wasn't read. What the landlord needs is that the new text isn't in the published code yet (README.txt: codified through No. 25-2026; the exhibits aren't in Municode's copy).

Replace:
> revised that definition, and the new text hasn't been read here.
with:
> revised that definition; its new text isn't yet in the published code.

### edu-weeds-englewood: OK (notes only)
Weed (S) and Graffiti (D) match the old 15-1-2 text word for word. 15-6-1, 15-1-1(A) and 15-2-1(B) aren't amended by Ord. No. 28-2026. The new Responsible Party definition reaches the same owners and occupants. The 15-3-1 change and the 15-1-2(H) link are described accurately. No cross-reference is needed.

### edu-vehicles-englewood: OK (notes only)
15-9-2(A), (B) are unchanged; (C) matches the old 15-1-2 ORV definition (apart from "mini-bike", noted). Storage was "a vehicle or motor vehicle" for 72 hours or longer and now covers "a Vehicle or other personal property", so the vehicle rules read as before. Inoperable Motor Vehicle is unchanged in substance ("motor vehicle" is now capitalized, borrowed from the listed sources). The initiative note is rightly left unstated.

### edu-property-maintenance-code-englewood: OK (notes only)
Ord. No. 28-2026 amends nothing in Title 8. The Weed, Graffiti and Inoperable Motor Vehicle definitions the body's pointer relies on are unchanged.

### edu-short-term-rental-englewood: OK (notes only)
Ord. No. 30-2026's sections as read name 16-4-4.B (Exhibit A), not 16-4-4.E. The body rests on 16-4-4.E, 5-31 and 5-31-5(A). The 29-35-403(2)(b)(II), (3)(g) open point is rightly left for when Exhibit A is read.

## Citation edits

Line 1124 (`edu-chronic-nuisance-property-englewood`, 13-40-104 and 38-12-1303), for finding 9.

Replace:
> C.R.S. 13-40-104(1), 38-12-1303(1), (2) (unlawful detention; cause for eviction required)
with:
> C.R.S. 13-40-104(1), 38-12-1302(1), 38-12-1303(1), (2) (unlawful detention; applicability; cause for eviction required)

Replace:
> A city chronic nuisance designation is not among them.
with:
> A city chronic nuisance designation is not among them. Part 13 doesn't apply to the tenancies listed in 38-12-1302(1) (short-term rental property; certain owner-occupied single-family homes, duplexes and triplexes; lease-to-own mobile home spaces; employer-provided housing; tenants of less than 12 months; tenants not known to the landlord). 13-40-104(1)(j): conduct disturbing others or causing a nuisance, after a written notice describing it.
