# [Local law] Denver, independent check round 3 (SOP rule 80, the last round), 2026-12-03

Checker: a fresh agent. I wrote none of the rows and did none of rounds 1 or 2. I read each row whole first, then each cited section whole from disk, and only then the earlier rounds and the decision log. No web fetches. A finding here can be wrong, so check each one against the quoted text before applying it.

**Counts: 4 checked, 2 OK, 2 MINOR (3 findings), 0 SERIOUS.**

- OK: `edu-weeds-landscaping-denver`, `edu-public-nuisance-denver`.
- MINOR: `edu-short-term-rental-denver` (R3-1, R3-2), `edu-tenant-rights-notice-denver` (R3-3).

Sources read (code export `denver-code.pdf`, current through Ord. 1634-25, printed in column order with `tools/cols.py`):
- pp. 1601-1602: 27-240, whole.
- pp. 1583-1589: 27-195, 27-200, 27-203.
- pp. 725-730: 2-293.
- pp. 1824-1830: 33-46 to 33-55, whole.
- p. 1817: 32-110 (printed page 2283), also checked in `denver-code.txt` (column layout).
- pp. 1879-1904: 37-50 to 37-54, 37-70 to 37-72, 37-75, 37-77 to 37-79, 37-81 to 37-85.
- pp. 2598-2607: 57-17 to 57-28 and 57-41 to 57-46, whole.
- Zoning: `zoning/dzc-article11-2026-12-02.pdf`, 11.8.10.1 and 11.8.10.2, whole.
- City: `city/8.txt` (the city's tenant rights notice, November 2025), lines 1-12.
- State: `_state/read/31-15-401.txt`, (1)(c) and (1)(d).
- Council: CB26-0328 as signed (`council/2026-12-02/26-0328_AMENDED_signed-192379.pdf`), §§ 1 and 2 as text. No class list in new 1-14 names ch. 33, 37 or 57. CB26-0921 (passed Aug. 5, 2026; it updates ch. 32 license fees), all three bill PDFs in `council/att/`: no change to 32-110 (its last ch. 32 fee section is 32-109). The title search of the bill lists for ch. 33, 37 and 57, short-term rentals, nuisance, weeds, forester and 27-240 found only pending CB26-1451 (ch. 57 arts. II and IV, in committee). This matches the rows' notes.
- Parents in `lease-clauses.csv`: `no-sublet-assign`, `landscaping-irrigation`, `edu-nuisance-co`, `edu-habitability-lease-statements-co`.

## Findings

### R3-1 (MINOR), `edu-short-term-rental-denver`: the row contradicts itself on an accessory dwelling unit

- **Source.** 33-49(b): "It shall be unlawful to operate a short-term rental in any location that is not the applicant's primary residence." Denver Zoning Code 11.8.10.1.C: "Shall be operated by the person or persons maintaining the Primary Dwelling Unit as their primary residence, or in an Accessory Dwelling Unit on the same Zone Lot as their primary residence." 11.8.10.1.F: "May be operated in an Accessory Dwelling Unit use permitted as accessory to a primary Single-Unit Dwelling use." 11.8.10.1.C.2 gives "primary residence" the meaning in D.R.M.C. ch. 33.
- **What the row says.** Paragraph 1: "A rental property you don't live in therefore can't be licensed for stays under 30 days". Paragraph 3: "The host must be a person ... who lives in the home as their primary residence, or who rents out an accessory dwelling unit on the same lot as their primary residence."
- **Problem.** A landlord who lives in the main house and owns an ADU reads paragraph 1 as a flat no, then reads paragraph 3 as a yes for that unit. Chapter 33 speaks only of the "primary residence". The zoning code expressly allows the ADU. Whether 33-49(b)'s "location" reaches an ADU on the host's own lot is not settled by either text. The row needs to say how the two fit, and give the cautious course. Since a license is required in any case, the license itself settles the point.
- **Replacement** (bodyText, paragraph 1; the old string occurs once):
  - old: `A rental property you don't live in therefore can't be licensed for stays under 30 days, and a license is denied, or can be suspended or revoked, when the place isn't the applicant's primary residence (sections 33-53(a) and 33-54(a)).`
  - new: `A rental property you don't live in therefore can't be licensed for stays under 30 days, and a license is denied, or can be suspended or revoked, when the place isn't the applicant's primary residence (sections 33-53(a) and 33-54(a)). The zoning code also allows a short-term rental in an accessory dwelling unit on the same lot as the host's primary residence (see below). The licensing chapter speaks only of the primary residence, so host in such a unit only after the city has licensed it.`

### R3-2 (MINOR), `edu-short-term-rental-denver`: the fee section isn't in the citations

- **Source.** 32-110 (p. 1817, printed 2283): "Short-term rentals are subject to the following fees: (1) Application fee . . . $50.00 (2) License fee, per year . . . 100.00 (Ord. No. 240-20, § 2, 3-31-20)". CB26-0921, which updated ch. 32 fees in 2026, doesn't amend 32-110.
- **What the row says.** "The city's fees are $50 to apply and $100 a year for the license (section 32-110)."
- **Problem.** The figures are right. But the row's only citation line is "D.R.M.C. §§ 33-46 to 33-55; § 1-13; Denver Zoning Code § 11.8.10", and 32-110 isn't in it (check 5). The decision log's 2026-12-02 evening entry also says 32-110 "didn't extract cleanly, and Claude Code didn't read it", although the row now states it. The log and the citations need to catch up with the row. bodyText needs no change.
- **Replacement** (a new line in `citations-local-CO.csv`, with the file's line endings):
  - `edu-short-term-rental-denver,LANDLORD_EDUCATION,0820000,D.R.M.C. § 32-110,READ,NEEDS_REVIEW,,2026-12-03,,"Code export (current through Ord. 1634-25, Nov. 24, 2025), p. 1817 (printed 2283), read in column order 2026-12-03: application fee $50, license fee $100 per year (Ord. 240-20). CB26-0921 (passed Aug. 5, 2026; ch. 32 fees) doesn't amend 32-110."`
  - Set the status to VERIFIED with the row when it closes.

### R3-3 (MINOR), `edu-tenant-rights-notice-denver`: the city form the row quotes isn't in its citations

- **Source.** `city/8.txt` lines 10-12 (the city's notice, November 2025 redline, `city/8.pdf`): "the landlord must provide the most current version of this tenant rights and resources notice, which can be found at denvergov.org/EvictionHelp."
- **What the row says.** "The city's form says to use its most current version, at denvergov.org/EvictionHelp."
- **Problem.** The sentence is right, but the row's citation line lists only code sections (27-240(b), (d); 27-195(d), 27-200, 27-203; 2-293), not the form (check 5). The sibling clause `city-tenant-rights-notice-denver` cites the form in its own line. bodyText needs no change.
- **Replacement** (a new line in `citations-local-CO.csv`, with the file's line endings):
  - `edu-tenant-rights-notice-denver,LANDLORD_EDUCATION,0820000,"City and County of Denver, Legally Required Notice - Denver Tenant Rights & Resources (November 2025 redline)",READ,NEEDS_REVIEW,,2026-12-03,,"city/8.pdf (denvergov.org housing-stability documents, final-redlines_tenant-rights-and-resource-guide-november-2025.pdf), text lines 10-12 read 2026-12-03: landlord must provide the most current version, at denvergov.org/EvictionHelp."`

## What else I checked in the two MINOR rows (no change needed)

- **Short-term rental.** These hold as stated: 33-46(5) and (6), including the ch. 26 art. I and ch. 33 art. II exclusion; 33-47; 33-48(a)(3) and (4); 33-49(a) to (f); 33-50; 33-51; 33-52(a) and (d); 33-53(a) and (b), where denial is mandatory; 33-54(a); 33-55(a); and 1-13 as the host's penalty, since 33-49(h) is for booking services only. From 11.8.10.1, these hold: C.1 (no entities), C.3 (no host whose primary residence is an ADU), E (no RVs or travel trailers), G (the 100-square-inch sign), H (employees and assistants), I (one party at a time, ADU and main house together) and J (no limit on guests). The subletting clause sentence matches `no-sublet-assign`. Nothing conflicts with a state row. No research words.
- **Tenant rights notice.** These hold as stated: 27-240(b)(1) to (3), with the trigger "posted pursuant to C.R.S. § 13-40-104" kept; 27-240(d), including "suspension, revocation, or sanctions in section 27-200"; 2-293(b), $150, $500 and $999, "Unless otherwise provided in the Code or established by the manager"; 27-195(d), in art. VIII; 27-203(a), $5,000 per violation, per day, with a lien. The row only adds to `edu-habitability-lease-statements-co`. No research words.

## OK rows

| Row | What I checked |
|---|---|
| `edu-weeds-landscaping-denver` | 57-41(a) and (b): weeding, pruning, treating and replacing plants; the strip to the curb or road edge and to the alley's center line. 57-42: "owner" includes a tenant or lessee; "responsible party" includes an agent or manager; "private property" includes both strips; the list of unattended vegetation. 57-43(a) and (b): fire hazard, vectors, sight lines, noxious weeds. 57-17 ("property owner" includes a tenant, and the responsible party), 57-18(b), 57-20(a) (planting, removal and trunk injection; permit), 57-21 (including the sight-triangle and traffic-sign limb), 57-23(a) to (c) (stump 12 inches below grade). 57-24(1) to (3): every verb kept; repair within the order's time; compensation set by appraisal, which may include replacement; up to treble damages after a denied permit. 57-27(a), (b), (d) (15 days, in writing) and (e). 57-28: 30 days after notice, or no payment agreement; lien ahead of all except "general and specific taxes". 57-44(a) to (e): the ways of service, the 5th day, 10 days, one year, entry and the warrant limits, no entry into an occupied building, the bill's costs, the 30-day bill appeal, the appeal fee, the lien. 57-46(b): unlawful; a repeat within a year is refusal of a court order; 1-13. The library sentence matches `landscaping-irrigation`, and the row only adds to it. Nothing conflicts with C.R.S. 31-15-401(1)(d) or `edu-nuisance-co`. CB26-1451 is pending and doesn't touch art. III. No research words, and no clerk questions. Every section relied on is in the citation line. |
| `edu-public-nuisance-denver` | 37-50(c): the list, given with "includes"; the marijuana exception on item 3; more than $1,000 of criminal mischief; two disturbing-the-peace offenses within 180 days. 37-51: every actor and mental state. 37-53(a) to (d): 1-13; $500, $800 and $999 within two years; the conditions of a suspended sentence; 8 by 6 foot signs for up to a year; "may contain" the names. 37-70(b)(1) and (2), with every condition. 37-70(d) and (e). 37-71(c) and (l). 37-72(f) and (p)(1), (3)a to e and (5). 37-75(a), (c), (c)(2), (c)(4)a and (c)(6)d (four or more units, receiver collects rents). 37-77(b) and (b)(5). 37-78(c). 37-79(a)(1) and (2): one to three years; the non-involved owner and abatement plan exception; costs during closure; the three release conditions. 37-79(c). 37-82(a), (b) and (d): $2,000 per defendant and the lien for the total. 37-83. 37-85: one year. C.R.S. 31-15-401(1)(c): notice to the owner and the tenant before a fine or other liability. The state paragraph only adds to `edu-nuisance-co`, says state law still controls, and its domestic-violence wording matches that row. CB26-0328's 1-14 lists no ch. 37 section. No research words, and no clerk questions. Every section relied on is in the citation line. |

## Notes (no change needed)

- `edu-public-nuisance-denver`: 37-53(b) also says none of the mandatory minimum may be suspended "except upon the stipulation of the city". 37-53(d)'s one year runs from affirmance if the conviction is appealed. 37-78(c)'s cease and desist order requires probable cause. Leaving these out narrows nothing a landlord relies on.
- `edu-weeds-landscaping-denver`: 57-26 makes it unlawful for anyone not authorized or licensed to climb a right-of-way tree or attach anything to one (wire, nails, ropes and the like). A landlord might want this, but leaving it out isn't an error.
