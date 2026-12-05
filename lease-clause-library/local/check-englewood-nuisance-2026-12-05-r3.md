# Independent check, round 3 (SOP rule 80, final round): Englewood chronic nuisance (Ord. No. 28-2026), trash and household rows, 2026-12-05

Checker: a fresh agent. It drafted none of these rows and did neither round 1 nor round 2. It worked read-only: no CSV edits, nothing fetched, no backend tests, no git. The fixes from rounds 1 and 2 (`check-englewood-nuisance-2026-12-05-r1.md`, `-r2.md`) are applied in the rows read. Sources, all from disk:
- `~/local-corpus-build/CO/englewood/municode-chrome-2026-12-05/`: `O-28-2026-transcript.txt`, read whole; `README.txt`, read whole (Ord. Nos. 30-2026 and 35-2026, and the list of adopted ordinances not yet codified).
- The Supp. No. 66 corpus, `code-2026-12-03/derived/columns-joined.txt`, through `tools/sec.py`:
  - 15-3-2 to 15-3-5, 15-3-7, 15-4-1;
  - 15-7-1 to 15-7-3, and 5-26-1;
  - 1-4-1, 1-4-3, 16-1-9;
  - 8-2F-1 and 8-2F-2 (no amendment to IPMC 404);
  - 16-13-1 (household living, group living, Boarding House—General) and 16-13-2 (Household, Dwelling Unit).
- 2024 IPMC 404.4.1 and 404.5 (`_model-codes-2026-12-02/chrome/ipmc2024-ch4-401-404.txt`).
- The 2026 C.R.S., with annotations cut:
  - 13-40-104 whole: (1)(a)-(j), (4)(a)-(e), (5);
  - 13-40-107.5(1)-(4);
  - 38-12-402 whole;
  - 38-12-1301, 38-12-1302 and 38-12-1303(1)-(2);
  - 31-15-401(1)(c);
  - 29-20-111 whole;
  - 38-12-503(10), 38-12-505(1)(b)(IX) and 38-12-506;
  - 6-1-737(4)(a)-(g);
  - 18-4-511, 18-1.3-501(1)(a.5) and 18-1.3-503 (for 1-4-1(E)).
- **Definitions checked before any "identical" point (1-4-1(E)).** The trash row states a 1-4-1 penalty for conduct that includes sweeping trash into the street (15-7-1(E)). Its nearest state counterpart is littering (18-4-511). Littering is a civil infraction ((4)(a)), so it is outside both caps 1-4-1(E) names (18-1.3-501(1)(a.5) for misdemeanors, 18-1.3-503(1.5) for petty offenses). It also has its own defenses ((2)(a)-(c)) and its own "litter" definition ((3)). No cap applies, and the rows' printed general penalty stands. The chronic nuisance misdemeanor (15-3-10(A), knowingly disobeying a Municipal Court abatement order) has no state offense with the same elements as far as read.
- **Quotes, machine-checked.** Whitespace, quote marks, ligatures and C.R.S. page headers were normalized, and quotes were split at "...". Sources: the transcript, README, the column and reading-order copies, and C.R.S. titles 6, 13, 29, 31 and 38.
  - **Bodies:** every quoted passage in the three bodies matched.
  - **Notes:** of the single-quoted passages in the three notes fields, 67 pieces in all, 2 did not match:
    - one is a regex artifact (the apostrophe in "findings'");
    - one is the household notes' `'the definition of "Household," as set forth in Exhibit D'`, which differs from README.txt only in its inner quote marks (README: `'Household,'`). That is a transcription of a screenshot, not a misquote. No fix.
  - **17 planted near misses, all caught:**
    - 13-40-104(1)(j): "the same or an adjacent property" (without "immediately"); "others who live in"; "cessation of the conduct or delivery of possession"; "five days' notice is required pursuant to this subsection (1)(j)";
    - 38-12-1303(2)(m): "other tenants on the property";
    - 13-40-104(4)(a): "caused or contributed to"; "at least two of the following";
    - 38-12-402: "A police report from the prior ninety days"; "evict a tenant because" (without "solely");
    - 31-15-401(1)(c): "owner or tenant";
    - Emergency Assistance: "calls to 911";
    - 15-3-5: "seven (7) business days";
    - 38-12-1302(1)(e): "at least six months";
    - Responsible Party: "actual possession and is the legal title holder";
    - 15-7-3(E): "within the public street";
    - 29-20-111(3): "number of persons";
    - Household: "or up to 4 adults" (without the printed "up to up to").
  - **Controls:** all 15 true texts were found.
- **Pointer ids:**
  - The parents `edu-nuisance-co` (nuisance), `edu-no-recycling-notice-rule-co` (recycling-notice) and `permitted-occupants` exist, each with the row's topic key.
  - These pointers exist:
    - the trash row's "entry on chronic nuisance properties" (`edu-chronic-nuisance-property-englewood`);
    - "Colorado's entries on trash receptacles and on shifting repair duties" (`edu-no-recycling-notice-rule-co`, `edu-maintenance-duty-shift-co`);
    - the notes' `edu-chronic-nuisance-property-wheat-ridge`, `edu-chronic-nuisance-greeley`, `edu-nuisance-occupant-crimes-westminster` and `edu-no-single-family-zone-lease-limit-rule-co`.

**Result: 0 serious and 6 minor findings in 2 rows (5 bodyText replacements, 1 notes replacement), plus 3 citation edits. The household row is OK.**

## Round 2's three new statements, read against 13-40-104 and 38-12-1303
- **The (1)(j) sentence is exact.** "conduct that disturbs others or causes a nuisance and interferes with the quiet enjoyment of other tenants or occupants of the property, of people living on an immediately adjacent property, or of you if you live in the same or an immediately adjacent property" matches (j)(I): "conduct that is disturbing others or causing a nuisance, which conduct interferes with the quiet enjoyment of the landlord, if the landlord lives in the same or an immediately adjacent property, or of others who reside in an immediately adjacent property, or of other tenants or occupants of the same property".
  - The notice terms match: in writing, "a description of the specific conduct", "requiring in the alternative cessation of the conduct ... or possession of the premises so held", 10 days, 3 for employer-provided housing, 5 for an exempt residential agreement.
  - The negligent-damage limb and (j)(II) are left out, which is fine because the sentence describes one ground.
  - One plain-words gap: "exempt residential agreement" is a statutory term the landlord can't apply without its definition (13-40-104(5)(d)). The state rows define it (finding 3).
- **The 38-12-1303(2)(m) statement is exact.** "interferes with the quiet enjoyment of the landlord or other tenants at the property". Leaving adjacent residents to the courts where part 13 applies is right.
  - But the cautious course, "rely on it there only for conduct that affects you or other tenants at the property", drops (j)'s condition that the landlord live in the same or an immediately adjacent property. Part 13 allows cause only "as described in" 13-40-104(1)(j) (38-12-1303(2)), so that condition still applies. A landlord who lives elsewhere could read "you" as enough (finding 4).
- **The 104(4) exception is accurate.** "Like those for unpaid rent and lease violations" fairly covers (1)(d), (d.5), (e) and (e.5); (d.5) is a breach of the implied lease term in 13-40-107.5(2). The documentation examples, a police report and a protection order, are (4)(a)(I) and (II), which reach every listed ground. Two points in (4) are not carried, and in a chronic nuisance row both matter for safety:
  - (4)(a)(III) (self-attestation) and (IV)(A) (a qualified third party's letter) each name only "subsection (1)(d), (1)(d.5), (1)(e), or (1)(e.5)", though (4)(a)'s opening reaches (j). Whether those two forms document a (j) claim is open. The cautious course, treating them as enough, belongs in a paragraph headed "safe under every reading" (finding 5).
  - (4)(d): "This subsection (4) does not prevent the landlord from seeking judgment for possession against the tenant or lessee of the premises who is responsible for" the abuse. Without it, the row states the bar wider than the text, and in a nuisance setting the person responsible is often the tenant whose conduct drives the count (finding 5).

## FINDINGS

### edu-chronic-nuisance-property-englewood: MINOR (protected incident (a) stated literally without its open reach; "exempt residential agreement" unexplained; the 1303(2)(m) course drops the landlord-residence condition; 104(4)(a)(III)-(IV) and (4)(d) missing)

**1. Protected Incident (a) is stated literally, and read literally it reaches almost every listed offense.**
- (K)(a): "involves a person who is a Victim of Crime at that incident". (R): a Victim of Crime is "A person against whom a criminal offense has been committed, whether or not an arrest is made, charges are filed, or a conviction results".
- Read literally, an assault, harassment or theft by the tenant against anyone is protected and so isn't a nuisance activity, which would leave little of (H)(6), (11) and (13)-(16). (K)'s last sentence ("Incidents in which the owner, property manager, tenant, occupant, or their guest is the Victim of Crime shall not be counted") suggests the narrower reading.
- The row states (a) without a qualifier, so a landlord may conclude that a tenant's assault on a passer-by can't count. How far (a) reaches is for the courts, and the cautious course belongs with it.

Replace:
> or domestic violence against a tenant or occupant or their guest.
with:
> or domestic violence against a tenant or occupant or their guest. Read literally, the first of these covers almost any crime that has a victim, which would leave little of the list of offenses; how far it reaches is for the courts, so the cautious course is to treat a listed offense on the property as counting unless one of the other two applies or the victim was you, your property manager, a tenant, an occupant or a guest, and to raise any protected incident in your written response.

**2. Notes: record the readings behind findings 1 and 5.**

In `notes`, replace:
> (j)(II) (a tenant's lawful exercise of rights is not interference) not stated.
with:
> (j)(II) (a tenant's lawful exercise of rights is not interference) not stated. 13-40-104(4)(a)(III) (self-attestation affidavit) and (IV)(A) (qualified third party's letter) name only (1)(d), (d.5), (e) and (e.5), though (4)(a)'s opening reaches (j); whether they document a (j) claim is stated as for the courts, cautious course: treat them as enough. (4)(d) (possession may still be sought against the tenant responsible) stated. Protected Incident (K)(a) read literally reaches any incident involving a Victim of Crime ((R): any person against whom a criminal offense has been committed), which would take in most of (H)'s offenses against persons and property; (K)'s last sentence suggests the narrower reading; stated as for the courts, cautious course: count a listed offense unless (b) or (c) applies or the victim was the owner, property manager, a tenant, an occupant or a guest.

**3. Plain words: "exempt residential agreement" is a statutory term with no explanation.** 13-40-104(5)(d): "a residential agreement leasing a single family home by a landlord who owns five or fewer single family rental homes and who provides notice in the agreement that a ten-day notice period required pursuant to this section does not apply". The state rows spell this out.

Replace:
> (10 days, or 5 under an exempt residential agreement and 3 for employer-provided housing)
with:
> (10 days; 3 for employer-provided housing; 5 for a single-family home leased by a landlord who owns five or fewer single-family rentals, where the lease says the 10-day period doesn't apply)

**4. The cautious course under part 13 drops (j)'s condition that the landlord live there.** Under part 13, cause exists only "as described in" 13-40-104(1)(j) (38-12-1303(2)). (j) counts the landlord's quiet enjoyment only "if the landlord lives in the same or an immediately adjacent property". As written, a landlord who lives elsewhere could read "conduct that affects you" as enough.

Replace:
> so the cautious course is to rely on it there only for conduct that affects you or other tenants at the property.
with:
> so the cautious course is to rely on it there only for conduct that affects other tenants at the property, or you if you live in the same or an immediately adjacent property.

**5. The 104(4) exception: the documentation forms that don't name (j), and (4)(d).** Sources: 13-40-104(4)(a)(III) and (IV)(A), each "described in subsection (1)(d), (1)(d.5), (1)(e), or (1)(e.5) of this section"; (4)(d): "This subsection (4) does not prevent the landlord from seeking judgment for possession against the tenant or lessee of the premises who is responsible for the unlawful sexual behavior, stalking, domestic violence, or domestic abuse ...". The current sentence is correct as far as it goes. But it is wider than (4) where the tenant responsible is the one the landlord would remove, and it leaves the open forms question without a course. The paragraph is headed "safe under every reading".

Replace:
> documented as the law describes, such as by a police report or a protection order (C.R.S. 13-40-104(4)).
with:
> documented as the law describes, such as by a police report or a protection order (C.R.S. 13-40-104(4)(a)). The law also accepts a signed statement by the tenant or a letter from someone the tenant sought help from, such as a victim services worker, attorney, social worker or medical professional, but ties those two to the other grounds only; whether they are enough for this one is for the courts, so the cautious course is to treat them as enough. The exception doesn't stop you from seeking possession against a tenant who is responsible for that abuse or violence (C.R.S. 13-40-104(4)(d)); that still needs a lawful ground and notice.

Everything else in the row matches its text:
- **Responsible Party (M) and the duty quote.** "So you, your property manager and your tenant": owner by legal title, agent or anyone obliged to manage, occupant or person in possession.
- **The (H) list.** The row says it "includes" these, and every item named is in (H). Public indecency (8, 21), harboring a minor and contributing to delinquency (18, 19), iceboxes (29) and tobacco (31) are not named. That is fine under "includes".
- **The counts (B)(1)-(6), and "whichever count it meets first".** Safe under both readings, as round 2 found.
- **Emergency Assistance (C) and 15-3-9(B), (C).**
- **15-3-8(A)(1)-(5).** The warning one activity short; service "on any Responsible Party"; 10 days; the voluntary agreement quote; the appeal under 15-3-5 (seven calendar days after receipt; "sole issue", left to the courts); $500, up to $1,000, stayed and withdrawn.
- **15-3-8(B)-(D).** The 10 days extendable "at the City's discretion"; the lien "enforceable in the same manner as real property taxes"; the safe harbor quotes; the conveyance presumptions.
- **15-3-10(A) and 1-4-1(A).** $2,650; 360 days. 1-4-1(E) is not reached, as above.
- **15-3-12.** The three conditions, quoted whole, and the listed means.
- **State law.** 38-12-402(1), (3), (5); 31-15-401(1)(c), with home rule left to the courts; 38-12-1303(1), (2); 38-12-1302(1)(b), (e) ("a residential tenant who has not been a tenant of a residential premises for at least twelve months").
- **The forwarding lease term.** Lawful: 38-12-402(1) bars only terms penalizing calls and waivers of the right to call.

### edu-trash-service-englewood: MINOR (right-of-way stated as "the street")

**6. 15-7-3(E) covers the whole public right-of-way, not only the street.** 15-7-3(E): "All persons shall place trash containers within the public right-of-way only on regularly scheduled pick-up or collection days ... and shall remove said trash containers from the public right-of-way not later than twenty-four (24) hours after the pick-up or collection." Englewood haulers collect from alleys (Ord. No. 35-2026's 5-26-4(D): "from alleyways ... on any weekday"). "In the street" is narrower than the text and reads as leaving alley placement open.

Replace:
> Put containers in the street only on pickup days
with:
> Put containers in the street, alley or other public right-of-way only on pickup days

Everything else in the row matches its text:
- **The 15-7-3 quote**, with "kept for that purpose" displaced in the column copy, as the notes say.
- **(A), (C), (D) and (G).** Paper or plastic bags, from 15-1-2(Q).
- **15-7-1(E), (I) and 15-7-2(A), (B).**
- **15-7-4 as amended (A)-(C), and Storage (O).** The 72-hour/48-hour question is left to the courts with the shorter limit, which is safe.
- **Discarded furniture.** It is trash under 5-26-1 ("household wastes, furniture, ..."), through 15-1-2(P). The container and front-yard course is safe.
- **Responsible Party (M).**
- **15-3-2 to 15-3-4, 15-3-7, 15-4-1(C), 1-4-1(A) and 1-4-3(A).** Each matches the Supp. No. 66 text read above.
- **The habitability paragraph.** Matches 38-12-505(1)(b)(IX), 503(10), 506(1), (3) and 6-1-737(4)(f), with the utility question left to the courts and a safe course.
- **31-15-401(1)(c).**
- **Ord. No. 35-2026.** Its only amendment, 5-26-4(D), is a hauler license condition. The row states no hauler days, so nothing else changes.

### edu-household-definition-englewood: OK
- **The Household quote** matches 16-13-2 as published, "up to up to" included. The definitions of Dwelling Unit (exclusive use of a single household), household living ("tenancy arranged on a monthly or longer basis") and group living ("a group of people that do not meet the definition of a household") match 16-13-1(A). The Boarding House—General quote matches.
- **Ord. No. 30-2026** is stated only as README.txt supports it. "Whatever the revised definition says, the state rule controls", together with its colon clause, claims nothing about Exhibit D beyond what 29-20-111(3) settles. It is safe under every reading.
- **29-20-111(3), (4)** are stated exactly ("based on familial relationship"; "based only on"; the three examples; affordable housing program guidelines; home rule included; July 1, 2024).
- **2024 IPMC 404.4.1** ("Every habitable room shall contain not less than 70 square feet ... every bedroom occupied by more than one person shall contain not less than 50 square feet ... for each occupant") and **404.5** match. 8-2F-2 does not amend chapter 4.
- **The penalty.** 16-1-9(D): written notice to the owner, 10 days, then a summons, with the 1-4-1 penalty and a remediation order. 1-4-1(E) is not reached, since no state offense limits occupancy.

## Citation edits

Line 1124 (`edu-chronic-nuisance-property-englewood`, 13-40-104 and 38-12-1303), for finding 5.

Replace:
> against the tenant caused, contributed to or resulted in it.
with:
> against the tenant caused, contributed to or resulted in it; the self-attestation and third-party letter forms ((4)(a)(III), (IV)) name only (1)(d) to (1)(e.5), so whether they document a (j) claim is for the courts; (4)(d) leaves possession against the tenant responsible.

Line 1066 (`edu-trash-service-englewood`, 15-1-1, 15-1-2, 15-2-1): the body cites 5-26-1 for discarded furniture, and no citation line names it.

Replace:
> Englewood Municipal Code §§ 15-1-1, 15-1-2, 15-2-1 (nuisance duties and definitions); § 15-1-2 as amended by Ord. No. 28-2026 (May 4, 2026)
with:
> Englewood Municipal Code §§ 15-1-1, 15-1-2, 15-2-1 (nuisance duties and definitions); § 15-1-2 as amended by Ord. No. 28-2026 (May 4, 2026); § 5-26-1 (Trash defined)

Replace:
> Trash now 5-26-1's definition plus garbage, refuse and the like
with:
> Trash now 5-26-1's definition (discarded materials including household wastes and furniture; read whole 2026-12-05) plus garbage, refuse and the like

## Spot-check
Five high-stakes rules, read against the official text on disk:
1. **13-40-104(1)(j)(I)**, from the 2026 C.R.S. title 13: who must be disturbed (the landlord only if living in the same or an immediately adjacent property; residents of an immediately adjacent property; other tenants or occupants); the notice describing the specific conduct, requiring in the alternative cessation or possession; 10 days, 3 for nonresidential or employer-provided housing, 5 for an exempt residential agreement. **Matches the row**, apart from findings 3 and 4.
2. **13-40-104(4)(a), (d)**: the bar on (1)(d), (d.5), (e), (e.5) and (j) for a documented victim-survivor whose abuse caused, contributed to or resulted in the claim; four forms of documentation, two of them tied only to (1)(d)-(e.5); possession against the tenant responsible preserved. **The row matches (4)(a)'s opening; findings 5 and 2 add the rest.**
3. **38-12-1303(1), (2)(m) and 38-12-1302(1)(b), (e)**: no notice or action without cause; cause only as listed; (m) names "the landlord or other tenants at the property"; tenants of less than twelve months and certain owner-occupied or owner-adjacent homes of up to three units are exempt. **Matches.**
4. **Ord. No. 28-2026, 15-3-8(A)(2), (A)(4), (A)(5) and (B)**, from the transcript, with **15-3-5** from Supp. No. 66: service "on any Responsible Party"; a 10-day written plan; an appeal under 15-3-5 within seven calendar days after receipt, "sole issue" whether the conditions constitute a nuisance; $500.00 for a first notice and up to $1,000 for later ones, stayed on a timely appeal; costs a lien "enforceable in the same manner as real property taxes". **Matches.**
5. **C.R.S. 29-20-111(3), (4)**: "A local government shall not limit the number of people who may live together in a single dwelling based on familial relationship"; limits "based only on" health and safety standards or affordable housing program guidelines; home rule cities included. **Matches the household row.**
