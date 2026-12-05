# Independent check, round 2 (SOP rule 80): Englewood chronic nuisance (Ord. No. 28-2026), trash and household rows, 2026-12-05

Checker: a fresh agent that drafted none of the rows and did not do round 1. Read only: no CSV edits, nothing fetched, no backend tests, no git. Round 1's fixes (`check-englewood-nuisance-2026-12-05-r1.md`) are applied in the rows read. Sources, all from disk:
- `~/local-corpus-build/CO/englewood/municode-chrome-2026-12-05/`: `O-28-2026-transcript.txt` read whole; `README.txt` read whole (Ord. No. 30-2026, and the list of 11 adopted ordinances not yet codified).
- Supp. No. 66 corpus, `code-2026-12-03/derived/columns-joined.txt` (through `tools/sec.py`): 15-3-2 to 15-3-5, 15-3-7, 15-4-1, 15-7-1 to 15-7-3 (15-7-3(B)'s end, "kept for that purpose", sits inside the 15-7-1 lines, as the notes say), 5-26-1, 1-4-1, 1-4-3, 16-1-9, 8-2F-1, 16-13-2 (Household; Dwelling Unit), 16-13-1(A)(1)-(2).
- 2026 C.R.S. (annotations cut): 38-12-402 whole; 31-15-401(1)(c), (d); 13-40-104 whole, including (1)(j)(I)-(II) and (4)-(5); 38-12-1301, 38-12-1302 whole, 38-12-1303(1)-(2) and the start of (3); 29-20-111 whole.
- The decision log's sections "Later ordinances read in Chrome: Pueblo, Arvada, Englewood", "Englewood: chronic nuisance properties (Ord. No. 28-2026) drafted; definition fixes" and "Englewood chronic nuisance rows: round 1 applied". Citation lines 1065-1072, 1092-1099, 1111-1112, 1114-1124.
- **Quotes, machine-checked** (whitespace, quote marks, ligatures and C.R.S. page headers normalized; "..." split): 13 quoted passages in the three bodies (9 chronic nuisance, 2 trash, 2 household), 0 unmatched, each found in its own source (the transcript, the code, or both). **16 planted near misses, all caught**: "must ensure" for "shall ensure"; "is a Victim of Crime" for "is the Victim of Crime"; "calls to 911"; "property manager changes"; "reasonable means" for "reasonably effective means"; "to law enforcement" for "to the appropriate law enforcement agency"; "the eviction of" without "or removal"; "on all Responsible Parties"; the hauler sentence without "licensed"; "up to 5 adults"; "five or more tenant rooms"; "persons" for "people" in 29-20-111(3); "forty-eight (48) hours" in 15-7-3(D); "weekly or longer basis"; "personal property taxes"; 13-40-104(1)(j) with "the neighbors" for "the landlord". Controls (the true texts) all hit, except 15-7-3(D), which a page break splits in the column copy; the row doesn't quote it.
- Pointer ids: parents `edu-nuisance-co`, `edu-no-recycling-notice-rule-co`, `permitted-occupants` exist with matching topic keys; "see the entry on chronic nuisance properties" (trash row) → `edu-chronic-nuisance-property-englewood` exists; "Colorado's entries on trash receptacles and on shifting repair duties" → `edu-no-recycling-notice-rule-co`, `edu-maintenance-duty-shift-co` exist. `check-local.py`: OK.

**Result: 2 serious and 4 minor findings in 2 rows (3 bodyText replacements, 5 notes replacements), plus 5 citation edits. The household row is OK.**

## Round 1's fixes, re-read
- **The 38-12-1302(1) exemptions** (finding 9) are stated right and not overclaimed: "for example, it doesn't reach a tenant of less than 12 months or some homes where the owner lives on the property or next door" matches (1)(e) ("has not been a tenant of a residential premises for at least twelve months") and (1)(b) (owner or master tenant living in, or the owner next door, as a primary residence, single-family home with or without an ADU, duplex or triplex, not four or more units); "some" carries (b)'s conditions. But the replacement left a comma splice, "(C.R.S. 13-40-104), Where" (finding 1), and the new 13-40-104(1)(j) sentence is wider than its text and drops what the notice must say (finding 2, serious).
- **The forwarding lease term** (finding 8) is lawful and safe: no statute read bars a lease term requiring the tenant to pass on city notices; 38-12-402(1) bars only terms penalizing calls for help (and waivers), and the course already says to keep any such term out. Passing the notice to the tenant is safe under every reading of "any Responsible Party". The quote "on any Responsible Party" matches 15-3-8(A)(2). No change.
- **"Whichever count it meets first"** (finding 2) is safe under every reading: under the literal reading (B)(1)'s lower counts reach a multi-unit rental; under the narrower one only (B)(2) or (3) does, and treating the property as qualifying earlier only costs the landlord caution. It also covers (B)(1)'s separate-day clause, which (B)(2)-(3) lack. The notes still describe the old "lowest count" course (finding 3).
- **15-3-9(B), (C)** (findings 3, 4), **15-3-5's sole issue** (finding 5), **conveyance** (6) and **38-12-402(1)'s "made by the tenant"** (7) match the text. Two notes still say those points are "not stated" (finding 3).
- **15-7-3 against the trash row's new sentence** (finding 12): the 24-hour figure matches 15-7-3(D), but by stating only that limit the sentence reads as permission to leave discarded furniture out for up to 24 hours, while 15-7-3(B) and (C) require trash to be kept in a (covered) trash container until removed (finding 5 below). The Responsible Party sentence (finding 13) matches (M).
- **Process words** (finding 14) are gone from the household body.

## FINDINGS

### edu-chronic-nuisance-property-englewood: SERIOUS (13-40-104(1)(j) stated wider than its text, without the notice's cure alternative or the victim-survivor bar; a comma splice; three stale notes)

**1. The round 1 replacement left a comma splice.** "... under Colorado's eviction law (C.R.S. 13-40-104), Where Colorado's for-cause eviction law applies, ..." (the old text ended ", and Colorado allows ...").

Replace:
> (C.R.S. 13-40-104), Where Colorado's for-cause eviction law applies
with:
> (C.R.S. 13-40-104). Where Colorado's for-cause eviction law applies

**2. SERIOUS: the (1)(j) ground is stated wider than the statute, in the paragraph headed "A course that is safe under every reading".** Sources:
- 13-40-104(1)(j)(I): "conduct that is disturbing others or causing a nuisance, which conduct interferes with the quiet enjoyment of the landlord, if the landlord lives in the same or an immediately adjacent property, or of others who reside in an immediately adjacent property, or of other tenants or occupants of the same property", with "ten days' notice in writing ... which notice contains a description of the specific conduct ... requiring in the alternative cessation of the conduct ... or possession of the premises so held" (three days for a nonresidential or employer-provided housing agreement, five for an exempt residential agreement).
- 38-12-1303(2)(m), part 13's own description of the ground: "conduct that creates a nuisance or disturbance that interferes with the quiet enjoyment of the landlord or other tenants at the property".
- 13-40-104(4)(a): "It is not an unlawful detention of real property as described in subsection (1)(d), (1)(d.5), (1)(e), (1)(e.5), or (1)(j) of this section if the tenant or lessee is a victim-survivor of unlawful sexual behavior, stalking, domestic violence, or domestic abuse, which ... was the cause of, contributed to, or resulted in the alleged unlawful detention", documented by a police report, a protection order, a self-attestation affidavit or a qualified third party's letter.

What is wrong:
- "such as conduct that disturbs other tenants or neighbors or causes a nuisance": "or causes a nuisance" stands alone, so any nuisance reads as a ground. (j) needs conduct that interferes with the quiet enjoyment of named people. In this row, a landlord can read that a tenant's city "Nuisance Activities" (which include property maintenance problems and any listed offense) are an eviction ground by themselves.
- "neighbors" is wider than "others who reside in an immediately adjacent property". Where part 13 applies, 38-12-1303(2)(m) names only the landlord and other tenants at the property; whether adjacent residents count there is for the courts.
- "after a written notice describing it" drops the notice's required alternative: the tenant may stop the conduct and stay. A notice that only demands possession doesn't meet (j), and the ground arises only if the tenant holds over after it.
- 13-40-104(4) bars this ground, and the rent and lease-violation grounds, where documented unlawful sexual behavior, stalking, domestic violence or domestic abuse against the tenant caused, contributed to or resulted in it. In a chronic nuisance row, where the incidents are often crimes, leaving it out makes the "safe under every reading" course unsafe.

Replace:
> The tenant's own conduct can still be a ground, such as conduct that disturbs other tenants or neighbors or causes a nuisance, after a written notice describing it (C.R.S. 13-40-104(1)(j)).
with:
> The tenant's own conduct can still be a ground: conduct that disturbs others or causes a nuisance and interferes with the quiet enjoyment of other tenants or occupants of the property, of people living on an immediately adjacent property, or of you if you live in the same or an immediately adjacent property. It needs a written notice (10 days, or 5 under an exempt residential agreement and 3 for employer-provided housing) that describes the specific conduct and gives the tenant the choice of stopping it or giving up possession (C.R.S. 13-40-104(1)(j)). Where the for-cause law applies, it describes this ground as interfering with the quiet enjoyment of you or other tenants at the property (C.R.S. 38-12-1303(2)(m)); whether disturbing only people next door is enough there is for the courts, so the cautious course is to rely on it there only for conduct that affects you or other tenants at the property. This ground, like those for unpaid rent and lease violations, doesn't apply where the tenant is a victim-survivor of unlawful sexual behavior, stalking, domestic violence or domestic abuse that caused, contributed to or resulted in the claim for possession, documented as the law describes, such as by a police report or a protection order (C.R.S. 13-40-104(4)).

**3. Notes: three drafting calls still describe the text before round 1.**

In `notes`, replace:
> Stated as for the courts, cautious course the lowest count.
with:
> Stated as for the courts; cautious course: treat the property as qualifying under whichever count it meets first.

In `notes`, replace:
> whether service on one responsible party (for example only the tenant) is enough is not stated, and the row's cautious course (act at once, pass the notice on) covers it.
with:
> the row says a notice may go only to the tenant; whether that is enough under 31-15-401(1)(c) is part of the home rule question left to the courts, and the row's cautious course (act at once, pass the notice on, a lease term requiring the tenant to give the landlord any city notice) covers it.

In `notes`, replace:
> how that issue fits a designation is not stated.
with:
> how that issue fits a designation is stated as for the courts, with the cautious course of raising every point in the written response and at the hearing.

**4. Notes: record the (1)(j) reading behind finding 2.**

In `notes`, replace:
> 13-40-104(1)(j) (nuisance or disturbance ground, a written notice describing the conduct: 10 days, 5 for an exempt residential agreement, 3 for employer-provided housing) read; stated as an example without the notice periods.
with:
> 13-40-104(1)(j)(I), (II) and (4) read: conduct disturbing others or causing a nuisance that interferes with the quiet enjoyment of the landlord (if living in the same or an immediately adjacent property), of residents of an immediately adjacent property, or of other tenants or occupants of the same property; a written notice describing the specific conduct and requiring in the alternative cessation or possession (10 days, 5 for an exempt residential agreement, 3 for employer-provided housing); (4) bars (1)(d), (d.5), (e), (e.5) and (j) where documented unlawful sexual behavior, stalking, domestic violence or domestic abuse against the tenant caused, contributed to or resulted in the alleged unlawful detention. 38-12-1303(2)(m) describes the (j) ground as interference with the quiet enjoyment of the landlord or other tenants at the property, so whether adjacent residents count where part 13 applies is stated as for the courts. (j)(II) (a tenant's lawful exercise of rights is not interference) not stated.

### edu-trash-service-englewood: SERIOUS (an adopted ordinance on trash pick-up days is unread; the discarded-furniture sentence reads as a 24-hour allowance)

**5. The discarded-furniture sentence states only the front-yard limit.** Sources: 15-7-3(A): "Any accumulation of trash on any premises ... is prohibited and is declared to be a nuisance"; (B): every occupant or owner, "pending the removal, shall place the same in a trash container kept for that purpose"; (C): "All persons shall store all trash in covered trash containers ..."; (D): "No person shall store trash and garbage in the front yard for more than twenty-four (24) hours prior to a scheduled collection or pick-up." "Which may not sit in the front yard more than 24 hours before a scheduled pickup" is narrower than (B)-(C) and reads as an allowance to leave a couch out for a day. The code has no rule for items too big for a container, so that question is for the courts.

Replace:
> Furniture the tenant throws away is trash, which may not sit in the front yard more than 24 hours before a scheduled pickup (sections 15-1-2, 5-26-1, 15-7-3(A), (D)).
with:
> Furniture the tenant throws away is trash, which the code requires to be kept in a covered trash container until it is removed and not stored in the front yard more than 24 hours before a scheduled pickup (sections 15-1-2, 5-26-1, 15-7-3(A)-(D)). How that applies to an item too big for a container is for the courts, so the cautious course is to have discarded furniture hauled away promptly rather than left outside.

**6. SERIOUS: Ord. No. 35-2026 is unread.** `README.txt` lists, among Englewood's adopted ordinances not yet codified, "35-2026 (5/18/26, trash hauler pick-up days)". Neither the row, the citations, the decision log (its "Later ordinances" section names 28-2026, 30-2026, 34-2026 and 60-2026 only) nor round 1 mentions it. The row states 15-7-3's pick-up-day rules (containers in the street "only on regularly scheduled pick-up or collection days", out within 24 hours, weekly removal, the 24-hour front-yard limit) and the hauler subscription, all of which an ordinance on hauler pick-up days may amend. The ordinance is reachable in the same Municode viewer through Taylor's Chrome, so under the rule that only an unreachable primary source keeps a row open, it must be read before this row is VERIFIED. No body change can be proposed without its text; the row stays NEEDS_REVIEW until it is read and any change is checked.

In `notes`, replace:
> 15-3-1 (§ 2) now reaches a nuisance 'which immediately endangers public property, health, peace or safety'; not stated.
with:
> 15-3-1 (§ 2) now reaches a nuisance 'which immediately endangers public property, health, peace or safety'; not stated. Not read: Ord. No. 35-2026 (adopted May 18, 2026; listed on Municode's 'Adopted Ordinances Not Yet Codified' page as trash hauler pick-up days, README.txt), which may amend 15-7-3 or the hauler rules the row relies on; to be read in Chrome before the row is VERIFIED.

### edu-household-definition-englewood: OK
- The Household quote matches the Supp. No. 66 text, including "up to up to"; the Dwelling Unit, household living, group living and Boarding House—General statements match 16-13-2 and 16-13-1(A); the boarding house quote matches.
- 29-20-111(3), (4) are stated no wider or narrower than the text: "based on familial relationship", "based only on" the three health and safety examples or affordable housing program guidelines, home rule cities included, effective July 1, 2024.
- Ord. No. 30-2026 is stated only as README.txt supports it (second reading May 18, 2026; the Household definition revised by Exhibit D, not yet in the published code). The sentence "Whatever the revised definition says, the state rule controls" is limited by its own colon clause to "a city limit based on family relationship", so it makes no claim about the unread text beyond what 29-20-111(3) settles. Safe under every reading of Exhibit D.
- The past tense for the limit of four, 16-1-9(D) (notice, 10 days, summons, 1-4-1 on conviction) and 8-2F-1 (2024 IPMC) match. Plain words; no process notes in the body.

## Citation edits

Line 1124 (`edu-chronic-nuisance-property-englewood`, 13-40-104 and 38-12-1303), for finding 2.

Replace:
> C.R.S. 13-40-104(1), 38-12-1302(1), 38-12-1303(1), (2) (unlawful detention; applicability; cause for eviction required)
with:
> C.R.S. 13-40-104(1), (4), 38-12-1302(1), 38-12-1303(1), (2) (unlawful detention; victim-survivor defense; applicability; cause for eviction required)

Replace:
> 13-40-104(1)(j): conduct disturbing others or causing a nuisance, after a written notice describing it.
with:
> 13-40-104(1)(j): conduct disturbing others or causing a nuisance that interferes with the quiet enjoyment of the landlord living in the same or an immediately adjacent property, residents of an immediately adjacent property, or other tenants or occupants of the same property, after a written notice describing the specific conduct and requiring cessation or possession (10 days; 5 for an exempt residential agreement; 3 for employer-provided housing); 38-12-1303(2)(m) describes it as interference with the landlord or other tenants at the property. 13-40-104(4): no unlawful detention under (1)(d), (d.5), (e), (e.5) or (j) where documented unlawful sexual behavior, stalking, domestic violence or domestic abuse against the tenant caused, contributed to or resulted in it.

Line 1116 (`edu-chronic-nuisance-property-englewood`, Ord. No. 28-2026 § 3): the summary of 15-3-9(B) is wider than the text (round 1's finding 4 fixed only the body).

Replace:
> No conviction needed; final conviction conclusive
with:
> In a civil or administrative proceeding, no citation, liability finding or conviction need be proved; a Responsible Party's final liability finding, guilty plea or conviction on the underlying charge is conclusive

Line 1123 (`edu-chronic-nuisance-property-englewood`, 38-12-402): the summary of (1) drops "made by the tenant" (round 1's finding 7 fixed only the body).

Replace:
> No lease provision authorizing termination, a penalty or adverse action for calls for peace officer
with:
> No lease provision authorizing termination, a penalty or adverse action for calls made by the tenant for peace officer

Line 1065 (`edu-trash-service-englewood`, 15-7-1 to 15-7-4), for finding 6.

Replace:
> old (B) on who is responsible repealed (responsibility now through 15-1-2's Responsible Party).
with:
> old (B) on who is responsible repealed (responsibility now through 15-1-2's Responsible Party). Not read: Ord. No. 35-2026 (adopted May 18, 2026; trash hauler pick-up days, per Municode's list of adopted ordinances not yet codified), which may amend 15-7-3; to be read before the row is VERIFIED.
