# [Local law] Colorado pilot: final reconciliation, 2026-12-02

The plan (`docs/local-law.md`, Phase 3 and "Verification") requires zero unexplained misses before going past the pilot. This file checks that for the five pilot places: Denver (0820000), Boulder city (0807850), Frederick (0828360), Weld County (08123) and Boulder County (08013). No CSV or other file was edited; nothing was fetched; nothing committed.

## Method
- **Rules found:** every YES and UNSURE row in the five `blind-pass-*.csv` files; every YES and UNSURE item in `boulder-whole-code-findings-2026-12-02.md`, `weld-county-whole-code-findings-2026-12-02.md` and `frederick-open-items-2026-12-02.md` (part 2); every rule named in `lease-clause-decision-log-local-CO.md` (Denver and Boulder County have no whole-code findings file, so their lists come from the log, the blind passes and the `citations-local-CO.csv` rows with no `clause_id`).
- **Matched to rows:** by section number against each row's title, bodyText and notes and its own citation rows (script in the scratchpad, then each match and non-match checked by hand). 85 rows hold these five GEOIDs: Denver 8, Boulder 41, Frederick 13, Weld 15, Boulder County 8.
- **Statuses:**
  - **Drafted:** a row states the rule (row id given).
  - **Not drafted, reason recorded:** the log, a findings file or a citation note gives a reason (quoted or summarized).
  - **MISS:** no row and no recorded reason. "Not drafted tonight", "outside tonight's brief" and a READ citation row with no decision count as no reason. For each one the section was read (this session unless marked otherwise) and a verdict given:
    - **Row:** needs its own row.
    - **Add to:** belongs in an existing row (row named).
    - **No row:** doesn't need one; record the reason in the log.
- **Read this session:**
  - Denver (export, `denver-fixed.txt`; 2-283 on pages 724-727 with `tools/cols.py`): 2-281 to 2-286; 27-19 to 27-24, 27-26, 27-28, 27-30; 27-191 to 27-203; 10-176 to 10-180, 10-182; 10-20(a); 38-178; 4-28; 42-104; 49-55; 24-38 to 24-40; 27-114 (part).
  - Frederick: 11-57, 11-74, 11-75, 8-24, 8-25, 8-41, 8-42, 7-120, 7-127, 7-142, 7-145, 7-149, 10-152, 10-247, 10-248, 10-255, 10-282, 13-3-305, 13-3-309, 13-3-311, 13-3-322(a) to (c), 6-37-20, 6-37-30, 18-2-20. Land Use Code: 16-2-30(F)(11), 16-4-90(E)(1)-(3), 16-4-140(A)-(B), 16-11-160.
  - Boulder: 5-4-13, 5-4-14.
  - Weld: 23-4-90(A)-(B), 23-4-1100.
  - Boulder County: OWTS Regs 10.2, 12.1(H); a search of the corpus for lease-content and tenant-notice wording.
  - State: C.R.S. 18-7-204(1).
- **Not re-read; the earlier read is the citation row's note (2026-11-25):** Denver ch. 28 art. IV, 27-46 to 27-51 (CB26-0561), 10-138 to 10-143, 10-400 to 10-408, 40-42 to 40-45, 48-*, 56-*, 54-419, the Residential Health Rules, 27-217 to 27-230.

---

## 1. Denver (0820000)

Sources: the blind pass (134 YES), the 2026-11-24/25 whole-code word search and reads (log), the 2026-12-01 "remaining rows" reads, and 26 READ citation rows with no `clause_id`. The pilot report's open list named only five Denver rules (short-term rentals, nuisance, sidewalk, vegetation, the 27-240(a) lease copy). Those were drafted on 2026-12-01. The rest of what the 2026-11-25 reads found was never drafted or decided.

### Drafted
| Rule | Row |
|---|---|
| 27-240(b) city tenant-rights notice at signing, with rent demands and subsidy terminations; 27-211 to 27-215 context | `edu-tenant-rights-notice-denver`; `city-tenant-rights-notice-denver` (LEASE_CLAUSE) |
| 27-240(a) copy of the executed written lease before move-in; 27-195(d), 27-203 penalty; 2-283 citations | `edu-lease-copy-denver` |
| 48-130 to 48-137 recycling access and new-tenant notice (8+ units, from Sept. 1, 2026) | `edu-recycling-denver` |
| 49-551 to 49-558 snow and sidewalks; 49-145 to 49-155 sidewalk fee | `edu-sidewalk-denver` |
| 57-17 to 57-28, 57-41 to 57-46 trees, plantings, weeds | `edu-weeds-landscaping-denver` |
| 33-46 to 33-55 short-term rental license (with the lodger's tax account) | `edu-short-term-rental-denver` |
| 37-50 to 37-85 public nuisance (owner and tenant liability, closure, receivership) | `edu-public-nuisance-denver` |

### Not drafted, reason recorded
| Rule | Reason (source) |
|---|---|
| 2-283(c) (daily citations; 10-day hold) | General citation procedure, not a rental rule; used in `edu-lease-copy-denver` (log, "Denver: remaining rows"). Re-read tonight: see section 3. |
| 24-302, 24-309 smoking | Concern places open to the public; indoor ban excludes private residences (log, "whole-section reads", 2026-11-25) |
| 37-8 damp basements; ch. 37 art. I health nuisances | Not a mold disclosure; housing duties carried by the Residential Health Rules and ch. 27 art. II (log 2026-11-25 and 2026-12-01). **But those two aren't drafted either (misses D2 to D4), so this reason holds only once they are.** |
| 24-153 owner name to a health inspector | Not a tenant disclosure (log 2026-11-25) |
| 37-53(c) suspended-sentence conditions (screening, eviction, addendum) | Overstated by the blind pass; folded into the nuisance row (log) |
| 28-98 as a general retaliation rule | Covers discrimination-article rights only (log) |
| 27-211 to 27-215 tenant legal services | City program; the landlord's duty is 27-240(b) (log) |
| 27-217 to 27-230 mandatory affordable housing | Binds developers of 10+ new units; no general landlord duty (citation note) |
| Zoning Code 11.8.2 (ADU owner occupancy), 11.8.10 (short-term rental use limits) | Zoning code not obtained; only a draft attachment read (log, open item) |
| 10-16 to 10-18 Denver Building and Fire Code | Amendments (City Clerk files 20250180, 20250181) and model text not obtained (log) |
| ch. 35 trailer parks; 35-25 | Park lot rentals out of scope |
| 27-26 city inspections | No landlord entry rule (blind pass; log) |

### MISSES (no row, no recorded reason)
| # | Rule | What it requires (read) | Verdict |
|---|---|---|---|
| D1 | **27-191 to 27-203 residential rental property license** (and the ch. 32 license fee) | No one may offer, provide or operate a rental without a license: 2+ units on a parcel from Jan. 1, 2023; a single unit from Jan. 1, 2024 (27-193). Certified home-inspector inspection within 90 days before applying and renewing, 10 percent of units at random, at least one (27-196). The licensee keeps the premises to art. II, keeps owner-supplied appliances working, and has a smoke detector, CO detector **and fire extinguisher** in every unit (27-195(a)-(c)); complies with 27-240 (d); and shows the license number on every ad (e). Not transferable; four years, or until ownership changes (27-198, -199). Suspension leaves leases in force but bars new leases and renewals (27-200(c)). Up to $5,000 per violation per day, with a lien (27-203). | **Row.** The largest gap in the pilot: Denver's counterpart of `edu-rental-license-boulder`. Parent `edu-no-landlord-registration-rule-co`. Same flag question as Boulder's `edu-rental-inspection-co` sentence. |
| D2 | **27-19 to 27-22, 27-20.5, 27-24 housing code standards**, with the Board of Environmental Health's Residential Health Rules (2016) | No owner or operator may let anyone occupy a dwelling below the board's standards for equipment, light, ventilation, heat, pests, safety, sanitation and space (27-19 to 27-22). Supplied facilities must work safely (27-20.5). The rules (citation note): heat able to hold 70 F, hot water 120 F, screens May 1 to Sept. 30, locks, no dampness or mold tied to it, hall light, basement exits, GFCI outlets. | **Row**, or two: a habitability-standards row and a heat row like `edu-indoor-heat-boulder`. Likely an "Exception due to local rule" flag on the state heating row's "no minimum temperature" sentence, as with Boulder. Check the city page's note that the rules are being updated (citation note). |
| D3 | **27-21.5 required utilities may not be shut off** | Unlawful for an owner, operator, manager or other person in charge of a required service, facility, equipment or utility "to take any action or fail to take any action" that removes, shuts off or disconnects it from an occupied dwelling. | **Row** (or a paragraph in D2): self-help and utility-shutoff topics. A failure to pay a utility you hold the account for is covered. |
| D4 | **27-23 owner and occupant duties**; 40-42 to 40-45 rat-proofing | Owners of 2+ unit buildings keep shared areas clean (1). Occupants keep their part clean and handle rubbish, garbage and plumbing (2)-(5). Pests (6): the occupant exterminates in a single dwelling, and in a multi-unit building when their unit is the one primarily infested; the owner when two or more units or shared areas are infested; the owner keeps screens and the structure pest-tight; the city may order any of them. No letting a unit zoning doesn't allow (7). Owner rat-proofs within 30+ days of notice (40-42 ff.). | **Row** (pests and shared areas), like `edu-rats-pests-boulder`, with the same note that the occupant duty sits beside the state habitability duty (C.R.S. 38-12-505(1)(b)(VIII)) and doesn't replace it. |
| D5 | **27-28 unfit dwellings** | Imminent hazard: placard without notice or hearing; occupants vacate in the time stated; no reoccupancy without written approval; recorded notice; relocation help and costs may be ordered (27-28(3)-(4)). | **Add to** D2. |
| D6 | **27-30 notice of vacating a building** | Owner of a building with 4+ units (or 4+ rooms let separately) who intends to vacate it for remodeling, demolition, change of use "or for any other purpose" gives every tenant 30 days' written notice, posts it at each entrance and files it with the clerk; not where an agency orders it vacated. | **Row.** A written notice to tenants (see section 2). |
| D7 | **27-46 to 27-51, new 27-50.5 (CB26-0561, May 2026) preservation and sale notices** | Restricted projects (5+ restricted units): notice to HOST and each tenant 2 years and 6 months before a restriction ends, and 90 days before pursuing a sale; no no-cause eviction in the 90 days. 27-50.5: market-rate buildings of 15+ units, 30+ years old, unsubsidized: 21 days' notice to HOST before listing for sale, written notice to tenants at the same time, no no-cause eviction in that period (citation note; signed bill read on the image 2026-11-25). | **Row** (CONDITIONAL). 27-50.5 reaches ordinary large buildings. Compare C.R.S. 29-4-1202 (log, state step) in the row. |
| D8 | **Ch. 28 art. IV housing discrimination** (28-92, -95, -98, -99, -104, -105) | Wider classes (citizenship, immigration status, source of income, military status, protective hairstyle, gender expression, marital status including parenthood). No lease clause the article prohibits (28-95(a)(2)). All income considered like wages, vouchers included ((a)(8)). Exceptions: owner-occupied two-unit buildings; a person renting a single unit (source of income only); religious, older-adult and disability housing. Retaliation (28-98). Posting the agency's notice except private residences and complexes under five units (28-104). Records once a charge is filed (28-105). (Citation notes.) | **Row**, like `edu-housing-discrimination-boulder`, saying that state and federal law still control where the city's exceptions are wider. 28-95(a)(2) matters to the builder. |
| D9 | **10-138 to 10-143 neglected or derelict property; nonresident owner's local agent** | Owner may not permit a neglected or derelict property; civil penalty; receivership; nonresident owner names a local agent within 30 days of a violation notice (blind pass; citation note "read in part"). **Ord. 2025-0854 rewrote ch. 10 art. IX, effective Aug. 1, 2026 (CB26-0007), and isn't in the export.** | **Row**, after the saved ordinance text is read whole. |
| D10 | **10-176 to 10-178 graffiti; 10-180 fences** | Every responsible party who permits graffiti nuisance property violates; "irrespective of any arrangement to the contrary," each owner is always a responsible party (10-175(h)). Notice to abate in 72 hours on residential property; city abates, bills, liens; $25 appeal (10-177, -178). Fences and walls kept sound, plumb within 6 or 12 inches, free of exposed nails (10-180). | **Row**, like `edu-graffiti-removal-boulder`. Confirm Ord. 2025-0854 didn't reach art. X. |
| D11 | **10-400 to 10-408 Energize Denver (CB26-0565)** | Covered buildings exclude detached one- and two-family homes and townhouses of three stories or less. 25,000+ sq ft: yearly benchmarking by June 1, performance targets. 5,000 to 24,999 sq ft: LED lighting by Dec. 31, 2026 to 2029 by size. Disclosure to buyers. No tenant notice. (Citation note; signed bill read.) | **Row** (CONDITIONAL; apartment buildings 5,000 sq ft and up). |
| D12 | **10-20 electrification on replacement** | Applies to existing buildings regulated by the IBC or IEBC (10-20(a), read); rules for replacing gas furnaces, water heaters and air conditioners (blind pass; log "read in part"). | **Read whole, then Row** (CONDITIONAL) if it binds an owner replacing equipment in a rental. |
| D13 | **48-16 to 48-19, 48-42, 48-42.5 trash containers and fees; 56-96, 56-118 sewer and storm charges** | Containers at the owner's, tenant's or keeper's expense; city service only for buildings under 8 units; volume-based fee billed to owner or occupant; unpaid trash, sewer and storm charges become liens on the property (log; citation notes). The log's "no landlord-to-tenant rule" says the rules aren't between landlord and tenant. It doesn't decide against a row: Boulder's equivalents got rows. | **Row** (municipal-utility-lien; parent `edu-municipal-utility-lien-co`), like `edu-water-sewer-owner-liable-boulder`. |
| D14 | **54-419(d)-(e), 54-811 private-lot towing and booting** | Non-consensual tow or boot from a private lot only with required signs (one per 15 spaces, lit entrance signs) and a licensed operator (blind pass; log read 54-419 in part). | **Row** (towing; parent `edu-towing-co`), like `edu-towing-signs-boulder`, after 54-419 is read whole. |
| D15 | **38-177, 38-178(c) marijuana extraction and the 36-plant zone-lot limit** | "Any person who owns, manages, operates or otherwise controls the use of any zone lot" may not allow more than 36 plants on it (38-178(c), read); extraction limits (38-177). | **Row** (cannabis). Say that state law's lower residential limit (C.R.S. 18-18-406(3)) still controls, as the Boulder County grow row does. |
| D16 | **27-114 legacy rental MPDUs; 27-244 placement priority** | 27-114: developer MPDU rental plans before Jan. 1, 2017; recorded rent limits and covenants for a control period (blind pass; read in part). 27-244: 30 percent of affordable units in covered projects go to displaced households. | **Row**, low priority: one CONDITIONAL income-restricted-units row with 27-217 ff., like `edu-permanently-affordable-units-boulder`. |
| D17 | 42-104 alarm user permit | Anyone who owns, uses, leases, operates or maintains an alarm system needs a permit; building- or fire-code-mandated alarms exempt (42-103). | **No row**: binds whoever operates a monitored alarm, not landlords as such. Record it. |
| D18 | 49-55, 49-66 building numbers | The city engineer assigns numbers; owner or occupant posts within 30 days of notice (blind pass). | **No row**, the same call as Weld 2-13-100. Record it. |
| D19 | 38-101 noise; ch. 8 animal rules (8-5, -31, -46, -55, -67) | Bind whoever makes the noise or keeps the animal. | **No row** (Boulder County and Weld precedent). Record it. |
| D20 | 24-38 to 24-40 private water supply; 4-28 asbestos spill; 10-182 pool-barrier fences; 57-100 turf covenants; 27-240(c) association foreclosure notice; 38-115 trespass; 38-127 firearm storage; 53-491 ff. tenant tax rebate | These are department powers, spill response, a construction standard, rules binding associations or owners as owners, general criminal law, or a city benefit. None is a landlord duty. | **No row.** Record it. |

---

## 2. Boulder city (0807850)

Sources: blind pass (108 YES), the 2026-11-25 code reads, and the whole-code search (findings items 1 to 55 plus the earlier read list). 41 rows.

### Drafted
| Rule (findings item or earlier read) | Row |
|---|---|
| 12-2-2, -5 to -8 deposit interest | `edu-deposit-interest-boulder` |
| 12-2-3 written lease and copies | `edu-written-lease-boulder` |
| 12-2-4 disclosures (A)-(I), (c) occupant list; noise ch. 5-9, 5-3-11, 5-6-6, 5-4-12, 5-4-16, 7-6-13 notices | `edu-required-disclosures-boulder`; `city-rental-disclosures-boulder` (LEASE_CLAUSE) |
| 6-9-6 solid fuel as sole heat | `edu-solid-fuel-heat-boulder` |
| IPMC 602.3 as amended, 68 F | `edu-indoor-heat-boulder` |
| 7: ch. 10-3 rental license (10-3-2, -6, -7, -11, -13, -14, -15, -16) | `edu-rental-license-boulder` |
| 5, 6: 3-20, 4-20-18 license tax and fees | `edu-rental-license-fees-tax-boulder` |
| 2, 30: 6-3-3, 6-3-9 hauling contract, peak-week service | `edu-trash-hauling-contract-boulder` |
| 3: 6-3-13, -16 to -18 recycling and compost, tenant information | `edu-recycling-compost-tenants-boulder` |
| 30: 6-3-4, -5, -7, -8, -12 containers, set-out, bears | `edu-trash-containers-bears-boulder` |
| 40, 41: 11-1-45, -47, -60, 11-2-32 | `edu-water-sewer-owner-liable-boulder` |
| 13: 10-8-2 113.1, 401.9, 901.6, 903.8 | `edu-fire-systems-sprinklers-boulder` |
| 13: 10-8-2 307 | `edu-open-burning-outdoor-fireplaces-boulder` |
| 13: valet trash, App. O | `edu-valet-trash-boulder` |
| 48: 10-8.5-2 | `edu-wildland-fences-junipers-boulder` |
| 16, 28: 6-4-2, -3, -6, -7, -9 | `edu-smoking-common-areas-entrances-boulder` |
| 9, 10: 9-3-3(a)(9), (10), IPMC 312.1 | `edu-floodplain-sign-warning-boulder` |
| 29, 34: 6-2-2 to -8, 6-6-2, 8-2-25 | `edu-weeds-brush-trees-boulder` |
| 31, 32: 8-2-5, -6, -8, -13 | `edu-sidewalks-snow-boulder` |
| 35, 12: ch. 6-5, IPMC 309 | `edu-rats-pests-boulder` |
| 4, 12: 6-10-7, IPMC 309.6 | `edu-pesticide-notice-boulder` |
| 36: 6-10-4, -5, -6, -11, -12, -13 | `edu-pesticide-outdoor-spills-boulder` |
| 14, 52: 7-7-5, 7-6-14 | `edu-towing-signs-boulder` |
| 39: 7-7-4 | `edu-inoperable-vehicles-boulder` |
| 15: 9-9-21(c)(1)(G) | `edu-for-rent-signs-boulder` |
| 17: 12-1-1, -2, -5, -13 | `edu-housing-discrimination-boulder` |
| 18: 12-2-9(a)(2) | `edu-right-to-counsel-notice-boulder` |
| 19: 10-4-2, -3 | `edu-condo-conversion-notice-boulder` |
| 8, 23, 26: 9-6-3(e)(1), (n)(1)(A)(iii)-(iv), 9-15-8 | `edu-adu-second-kitchen-legal-units-boulder` |
| 10-3-19; 25: 5-6-4 | `edu-short-term-rental-license-boulder` |
| 22: 3-15 | `edu-short-term-rental-tax-boulder` |
| 20, 21: 9-13-12(h), 9-13-13(a) | `edu-permanently-affordable-units-boulder` |
| 11: IPMC 704, 705 | `edu-smoke-co-alarms-boulder` |
| 12: IPMC 605.5, App. C (SmartRegs) | `edu-smartregs-breakers-boulder` |
| 33, 42: 8-2-26, 11-5-12, -13, -15 | `edu-owner-fees-stormwater-transportation-boulder` |
| 37: ch. 10-2.5 | `edu-public-chronic-nuisance-boulder` |
| 38: 5-4-14(d) | `edu-graffiti-removal-boulder` |
| 43 to 46, 51: 11-1-13, -21, -25, -25.5, -36, -49, -51, 11-2-8, 10-10-3 | `edu-water-lines-meters-backflow-boulder` |
| 47: 9-9-16 | `edu-outdoor-lighting-boulder` |
| 49, 50: 9-11-20, 9-3-12 | `edu-landmark-opportunity-zone-upkeep-boulder` |
| 24: 9-15-3 license revocation | Penalty sentence in the rows citing 9-15 |

### Not drafted, reason recorded
| Rule | Reason (source) |
|---|---|
| 1: 9-8-5 occupancy limits | Waits on IPMC 2024 section 404 base text (batch 1, "Waiting") |
| 27: 9-6-3(l)(1)(A)(iii) group homes | Binds group-home operators; fair-housing rows cover disability (batch 2) |
| 53: 9-9-22 transportation demand | Only developments approved with a plan (batch 2) |
| 54: 5-11-4 cannabis cultivation | Binds the cultivator; hemp phases (batch 2) |
| 55: 10-5-3 dangerous buildings code | Repealed (batch 2) |
| 11-1-13 connection duty; 11-1-21(e); 9-9-16 nonresidential rules | Batch 2, "No row, other reasons" |
| ch. 10-12, 4-14 mobile home parks (blind pass: translation, rent receipts, entry, organizing, mediation, park trees, sale rules, park notices) | Park lot rentals out of scope (findings; log) |
| 6-1-16 dogs at large; 9-6-3(o) home occupations; 5-4-3 trespass; 7-6-30 EV spaces | Read as NO: bind the keeper, the business operator, anyone, or no owner duty (findings, "Blind-pass YES items that read as NO") |
| 4-23-2(h) parking permits; 4-4-8 inspector conflicts | NO as a landlord duty (findings) |
| 6-3-6 compost, 6-5-5 feed, 9-9-18, 6-12, 10-5.5 radon, 10-9-2, 10-10-2, 3-12-2, 4-33-4 etc. | NO (findings) |

### MISSES
| # | Rule | What it requires (read) | Verdict |
|---|---|---|---|
| B1 | **5-4-13(c) trash blowing onto others' land** | No owner of private property, resident manager, local agent named under 10-3-14, or private tenant may fail to prevent trash, refuse, garbage or rubble left outdoors on the property from being moved by wind, water, animals or any other cause onto another's property. Defense: trash placed by people without permission, and no reasonable time to clean it up. The log read 5-4-13 whole (2026-11-25). The findings set it aside as "covered", but no row states it. | **Add to** `edu-trash-containers-bears-boulder` (one sentence; penalty 5-2-4). |

**Leads from city pages, not code (no row; record the outcome):**
- The handbook's "the lease must include the landlord's name and address; changes within one business day." No city section says this (findings). Check it against the state rows (`edu-no-nonresident-owner-agent-rule-co` speaks of naming yourself in the lease) before anyone relies on it.
- Copy of a management agreement to Utility Billing: billing practice. Already in `edu-water-sewer-owner-liable-boulder`'s notes.
- The SmartRegs page's "$150 - $500" first-violation penalty for renting without a license: not traced to a section. The rental license row states the code's own penalties.

---

## 3. Frederick (0828360)

Sources: blind pass (59 YES), the 2026-11-25 code read, `frederick-open-items-2026-12-02.md` part 2 (whole-code search). 13 rows.

### Drafted
| Rule | Row |
|---|---|
| 13-3-319 water sub-billing | `edu-water-subbilling-frederick` |
| 18-14-20(f), IPMC 602.3 amended, 68 F where heat is furnished | `edu-furnished-heat-frederick` |
| 10-303(a)(11) and art. medical marijuana; 10-120, 10-305 plant counts | `edu-medical-marijuana-lease-frederick` |
| 11-76 sidewalk snow | `edu-sidewalk-snow-frederick` |
| 13-3-320, -321, -323, 13-200, 13-205, 1-76 town billing and liens | `edu-town-utility-lien-frederick` |
| 7-31 to 7-39 weeds, rubbish, noxious weeds | `edu-weeds-rubbish-frederick` |
| 10-76 graffiti | `edu-graffiti-frederick` |
| 13-3-325 to -328 leaks, waste, irrigation | `edu-water-leaks-frederick` |
| 13-3-302 service line, plumbing tight against waste and freezing | `edu-water-service-line-freeze-frederick` |
| 13-4-400 to -411, LUC 16-4-80(G) backflow | `edu-backflow-testing-frederick` |
| LUC 16-4-80(F), 11-54, 11-55, 11-58 right-of-way landscaping and obstructions | `edu-right-of-way-landscaping-frederick` |
| 11-44 dangerous places | `edu-dangerous-places-frederick` |
| 6-1 to 6-14, 6-31 business license | `edu-business-license-frederick` |

### Not drafted, reason recorded
| Rule | Reason (source) |
|---|---|
| 18-14-20(e) insect screens | Who supplies them is in the IPMC 2024 base text (301.2, 102, 304.14, 202), not on file (log; open items part 4) |
| 10-253 smoking in common areas | Matches C.R.S. 25-14-204(1)(p); adds no duty (log, "Frederick: second rows") |
| 7-101 to 7-123 pet licensing and limits | Bind the pet's owner, not the landlord (log; open items) |
| LUC art. 13 'Family' (three unrelated) | Conflicts with the HOME Act; no operative rule uses it (log) |
| 4-301 to 4-304 lodging tax; 10-67 trespass; 10-224 firearms; 6-47 child care; "prohibited acts" | Not landlord-tenant rules (log, "check against blind pass"). **Consistency note:** Boulder (`edu-short-term-rental-tax-boulder`) and Denver drafted their lodging taxes. Decide one way for all places. |
| 6-46, LUC 16-10 park rules | Out of scope |
| 18-5, 18-13 fire and pool codes; LUC 16-4-110 EV | Model text not on file; new construction only (open items; blind pass) |
| 13-3-308(b), 13-3-306, 10-249, 10-74, 7-161 to -164, 4-201 | NO (open items part 2) |

### MISSES ("not drafted tonight" and "outside tonight's brief, still open", log 2026-12-02)
| # | Rule | What it requires (read) | Verdict |
|---|---|---|---|
| F1 | **11-74, 11-75 sidewalk, curb and gutter repair** | Kept even and in good repair, repaired with concrete; 30 days after written notice to the owner or agent in charge, the town repairs; the cost is a lien and assessment, certified with 10 percent. Listed "not drafted yet" on 2026-11-25; 11-75 is only in the snow row's notes. | **Add to** `edu-sidewalk-snow-frederick` (as Boulder's and Denver's sidewalk rows do). |
| F2 | **8-24, 8-25 junked vehicles; 8-41, 8-42 commercial vehicles, RVs, trailers** | No owner or tenant in possession may cause or permit a junked vehicle on the property, except in an enclosed structure, one tarped vehicle in the rear yard or driveway, or one under repair or awaiting an insurance claim for 90 days; stored vehicles must belong to the occupant or immediate family. No semi or commercial vehicle, or any vehicle over 25 ft, on residential property except while loading or working within 200 ft. An owner or occupant may keep one RV and one utility trailer they own, screened in the backyard or one in the driveway; no living in or storing in them. | **Row** (parking-vehicle-rules), like `edu-inoperable-vehicles-boulder` and `edu-heavy-junk-vehicles-weld`. 10-248 (a tenant needs the owner's permission to ride an off-road vehicle on the lot) can be one sentence there. |
| F3 | **7-120(b), (c), 7-127 rodent pests** | An owner, lessee, agent or occupant in control of a lot within 100 ft of developed land must keep prairie dogs, ground squirrels, gophers and similar from moving onto others' land. A public nuisance; removal or extermination is "the responsibility of the owner"; written notice with at least 30 days before a summons. | **Row** (landlord-maintenance), like `edu-rats-pests-boulder`. |
| F4 | **7-142, 7-145, 7-149 solid-fuel heating** | No burning on a declared high-pollution day without an exemption; no coal; every solid-fuel device registered (new ones at mechanical permit); unlawful to install, burn, use, operate or maintain an unregistered one. | **Row** (heating), short, like `edu-solid-fuel-heat-boulder`. |
| F5 | **LUC 16-11-160 historic landmark maintenance** (the findings cite it as 16-11-150) | No owner, lessee or occupant of a landmark or contributing property may fail to prevent significant deterioration of the exterior, or fail to follow the property maintenance ordinances. | **Row** (CONDITIONAL, landmarks only), like Boulder's landmark row. |
| F6 | **6-37-20, 6-37-30 contractor licensing**; 18-2-20(f) | A contractor (anyone who builds, alters or repairs "for himself or herself, or with or for another ... for ... compensation") needs a license; no permit issues for unlicensed work; the homeowner exemption covers only the owner's own residence; buildings with 4+ units need a Class A or B contractor. Work begun before a permit carries an investigation fee equal to the permit fee (IBC 109.4 as amended). | **Row** (CONDITIONAL: permitted work on a rental). Whether a landlord doing permitted work on a 1-4 unit rental is a "contractor" isn't settled by the text; say so, with the cautious course. Fold 18-2-20(f) in. |
| F7 | **13-3-305 fire lines; 13-3-309 curb boxes and meter lids; 13-3-311 meter and hydrant access** | Owner owns and maintains sprinkler systems and fire lines from the tap. Owners keep curb boxes and meter-pit lids unbroken, unobstructed and visible. Owner or lessee keeps 3 ft clear around meters, pits, vaults and hydrants and doesn't paint them; 72 hours after notice the town abates and assesses the owner or lessee. | **Add to** `edu-water-service-line-freeze-frederick` (Boulder's water row has meter access). |
| F8 | **13-3-322 on and off charges; abandonment** | Only an owner not delinquent may get a voluntary shutoff (permit, fee, minimum charge still due). A connection is abandoned on 10 days' notice after a nonpayment shutoff not cured in 3 months, or 12 months of unpaid minimum charges. | **Add to** `edu-town-utility-lien-frederick` (it matters for a vacant rental). |
| F9 | **10-247 barbed wire; LUC 16-4-90(E)(2)(c) fence upkeep** | No one may build or keep a fence, cellar or window guard with barbs or sharpened points. "Upkeep and appearance of all fencing and walls shall be the responsibility of the property owner or designated association." | **Add to** `edu-dangerous-places-frederick`. First check whether 16-4-90 is limited to new development the way 16-4-80(B) is. |
| F10 | **LUC 16-2-30(F)(11) boarding and rooming houses** | Conditional use; no more than eight rooms without approval; one common entrance; no cooking in sleeping rooms; no more than eight roomers. The definition (16-13-30) starts at eight. | **Row**, low priority (CONDITIONAL). Or record no row, since renting rooms to fewer than eight isn't the use. |
| F11 | 11-57(3)(b) address posting | "The developer, owner or tenant" posts the assigned number, visible from the street. | **No row.** One call for all places (Denver 49-55, Weld 2-13-100). Record it. |
| F12 | 10-152(e) keeping a place of prostitution | Repeats C.R.S. 18-7-204(1) word for word in substance (read). | **No row**: state criminal law. Record it. |
| F13 | 10-282 gang nuisance | Declares the building a nuisance; no owner duty, notice or procedure. | **No row.** Record it. |
| F14 | 10-198 noise; 10-270 fireworks; 10-255 open burning; LUC 16-2-40(D)(7) home occupations | Bind whoever acts or runs the business; 10-255 and 10-270 are noncriminal. | **No row** (Boulder County and Weld precedent). Record it. **Consistency note:** Boulder drafted `edu-open-burning-outdoor-fireplaces-boulder` for a rule that also binds "any person". |
| F15 | LUC 16-4-140 outdoor lighting | Applies to building-permit applications needing planning review, development applications and changes of use (16-4-140(B)). | **No row** for an existing rental, unlike Boulder's and Weld's lighting rules, which reach existing lighting. Record it. |

---

## 4. Weld County (08123)

Sources: blind pass (40 YES), the 2026-11-25 reads, and the whole-code search (findings items 1 to 35). 15 rows.

### Drafted
| Rule (findings item) | Row |
|---|---|
| 30-1-20, -30, 30-4-10, -30, -60, -140, -160, -170 | `edu-sewage-system-weld` |
| 30-13-10 septic upkeep | `edu-septic-maintenance-weld` |
| 1, 8: 21-5-350(B), (C), 21-5-438(B) | `edu-oil-gas-notices-weld` |
| 2, 9: 23-4-990, -1000, -1010 | `edu-home-business-permit-weld` |
| 22 (habitation), 28, 29: zone lists, 23-4-600, -180, -1100(A), 23-7 | `edu-homes-allowed-on-a-lot-weld` |
| 3, 4, 5, 24, 25: 23-4-130 to -220, 29-2-20(E), (F), RV and derelict-home definitions | `edu-permit-manufactured-homes-rvs-weld` |
| 10, 11, 12: household pets, KENNEL, animal units, 14-4 dogs | `edu-pet-livestock-limits-weld` |
| 13, 14, 25: 23-4-55, 6-1-30, junkyards | `edu-heavy-junk-vehicles-weld` |
| 15: 14-8 meth | `edu-meth-lab-report-weld` |
| 16: 14-3 cisterns | `edu-cistern-drinking-water-weld` |
| 17: ch. 15 weeds | `edu-noxious-weeds-weld` |
| 18: 8-9 MS4 | `edu-stormwater-watercourses-weld` |
| 19, 32: 8-6-130, -170, 8-3-30 | `edu-county-road-right-of-way-weld` |
| 20, 21: 30-4-20, 30-12-20 | `edu-unpermitted-septic-vaults-weld` |
| 23: lighting | `edu-outdoor-lighting-weld` |

### Not drafted, reason recorded
| Rule | Reason (source) |
|---|---|
| 6: short-term rental (23-1-90 definitions) | The code has no STR rule; a row would state a classification the code doesn't make (log) |
| 7: Ord. 2026-19 (ch. 12 licenses) | Text not in the corpus (open) |
| 26: 14-9 noise | No landlord duty (log) |
| 27: 14-1-20 litter | Owner or tenant in possession has a defense; no upkeep duty (log) |
| 30: 7-1 Wildfire Resiliency Code | Text not in the corpus (open) |
| 31: 29-2-95 ISPSC | Base text not in the corpus (open) |
| 33: 2-13-100(C) addresses | No duty-holder, standard or penalty (log) |
| 34: 23-5-520(6) I-25 overlay landscaping | Overlay development standard (log) |
| 35: 24-5-90(B) plat notes | Varies by plat (log) |
| 29-2-80 IPMC (chs. 3-7 deleted), Uniform Housing Code repealed, no county fire code, no rental license, etc. | Absences recorded in the log |
| 29-2-20(S) accessibility, 23-3-160(J), 24-1-40, 23-11-380, 15-3-40, 23-10-20, 12-7, 6-2-10, 23-11 floodplain | NO or out of scope (findings) |
| IPMC ch. 1 transfer of noticed property (blind UNSURE) | Base text not in the corpus (findings) |

### MISSES
| # | Rule | What it requires (read) | Verdict |
|---|---|---|---|
| W1 | **23-4-1100(B)-(D) cargo containers** | A container may not fall into disrepair (fire, wind, decay, vermin); restore it or remove it. No stacking outside I-2 and I-3 unless built into a permitted structure. No signs on it. The row took only (A) ("habitation part"); no reason for the rest. | **Add to** `edu-homes-allowed-on-a-lot-weld` (one sentence on (B)). |
| W2 | 23-4-40 off-street parking spaces (blind UNSURE) | Appendix 23-B space counts, two per dwelling unit. | **No row**: a development standard. Record it. |
| W3 | 23-4-90 sign limits (blind UNSURE) | Size and number of signs by zone. No for-rent or tenant rule in (A)-(B). | **No row.** Record it. |

---

## 5. Boulder County, unincorporated (08013)

Sources: the 2026-11-24/25 check, the blind pass (6 YES, 21 UNSURE), the round 1 check. 8 rows.

### Drafted
| Rule | Row |
|---|---|
| LUC Art. 14, 4-516(K), 17-300 (also covers landscaping and parking UNSUREs) | `edu-rubbish-weeds-unsafe-structures-boulder-county` |
| Ord. 2019-2 meth (covers condemned-premises UNSURE) | `edu-meth-affected-property-boulder-county` |
| OWTS Regs 2 to 10, 12.1; LUC 18-138(B)(1) | `edu-septic-permit-maintenance-boulder-county` |
| Ord. 2023-02, LUC 4-507(E), 4-516(Y) (covers seasonal, rent-tax, sublet UNSUREs) | `edu-short-term-rental-boulder-county` |
| LUC 4-516(H), 19-500(F)(2) | `edu-accessory-dwelling-boulder-county` |
| LUC 4-516(T), 4-503(F) | `edu-household-pet-limit-boulder-county` |
| LUC 4-516(S) | `edu-home-marijuana-grow-boulder-county` |
| LUC 4-511, 18-138 (the one miss, found by the round 1 check and fixed 2026-12-01), 18-170A | `edu-household-definition-boulder-county` |

### Not drafted, reason recorded (log, "The 21 UNSURE rows, decided")
alarm-duties, disturbance, fire-code-standard, fire-safety-grilling, fire-sprinkler-duty, heating, radon, home-business, pool-safety (ISPSC text missing), rent-control (BOCC standards missing), smoking-policy and smoke-drift-waiver; EV-ready spaces (new construction only). Ord. 2024-1 parking is folded into the nuisance row; the other ordinances (haulers, mosquito, animal control, minimum wage, firearms) aren't landlord rules (blind-pass notes).

### MISSES
None. Searched again tonight for lease-content or tenant-notice wording: no hit binds a landlord. OWTS 10.2(C), a new tenant at a non-single-unit property, is a sale-transfer rule.

---

## 6. Rules requiring text in the lease or in a document given to the tenant

| Place | Rule | Lease text or separate document? | LEASE_CLAUSE row? | Gap |
|---|---|---|---|---|
| Denver | 27-240(b)(1) city tenant-rights notice at signing | Separate city form | `city-tenant-rights-notice-denver` (LEGAL_DUTY) | **Taylor's 2026-12-02 answer isn't applied yet:** a "Give the tenant" entry plus the acknowledgment clause as **Optional**. The row is still LEGAL_DUTY, and no local entry exists (`tenantDocumentsData.js` is state-level). |
| Denver | 27-240(a) copy of the executed lease before move-in | The lease itself | None needed (`edu-lease-copy-denver`) | None |
| Denver | 27-240(b)(2), (3) notice with a rent demand or subsidy termination | Mid-tenancy | None needed (education row) | None |
| Denver | 48-130 recycling notice copy to every new tenant (8+ units, from Sept. 1, 2026) | Separate notice at move-in | None | Candidate "Give the tenant" entry (CONDITIONAL on unit count), not a clause |
| Denver | 27-30 vacating notice (4+ units); 27-49, 27-50.5 sale and expiry notices; 28-104 posting | Mid-tenancy notices or posting | None | No row at all (misses D6, D7, D8) |
| Denver | 28-95(a)(2) no lease clause the discrimination article prohibits | A prohibited term, not required text | None | Goes with miss D8 |
| Boulder | 12-2-4(a)(1)(A)-(I), (b), (c) | Lease or any signed written instrument | `city-rental-disclosures-boulder` (LEGAL_DUTY) | None |
| Boulder | 12-2-3 written lease within 30 days, copies | The lease itself | None needed (`edu-written-lease-boulder`) | None |
| Boulder | 6-3-13(c) recycling and compost information to new tenants within 30 days | Separate, or with the lease | None | Candidate "Give the tenant" entry or optional clause (findings' own conclusion); not Required |
| Boulder | 10-8-2 App. O104.6 emergency guide to each resident (R-2 with valet trash) | Separate | None | Candidate CONDITIONAL "Give the tenant" entry |
| Boulder | 12-2-9(a)(2) counsel notice with notices to quit; 6-10-7 pesticide notice; 10-3-6/-7 inspection notice and form; 10-4-3 conversion notice | Mid-tenancy | None needed (education rows) | None |
| Frederick | 13-3-319(b)(1)-(2) written sub-billing explanation before sub-billing (formula, common-area share, admin fee, deposit) | Lease, addendum or separate paper | None local. The state clause `utility-submetering-disclosure-co` (CONDITIONAL/RECOMMENDED) prints only the formula and the fee. | **Gap:** decide on a CONDITIONAL Legal duty local addendum clause covering the common-area share and the deposit, with the state limits still controlling (the town allows fees C.R.S. 6-1-737 forbids). Or record that the education row is enough. |
| Weld | 21-5-350(B) pass the operator's oil and gas notices to the lessee | Mid-tenancy, when received | None | Possible "Only if" "Give the tenant" entry; no clause |
| Boulder County | None found | | | None |

No place has a rule requiring text in the lease itself (a Required local clause). The only lease-time duties are Denver's city form and Boulder's 12-2-4 instrument, and both have rows.

---

## 7. "Pilot places still open" (pilot report, 2026-11-25), item by item

| Item | Status |
|---|---|
| Boulder County: blind full pass not run | **Done:** `blind-pass-boulder-county.csv`, 2026-12-01, compared in the log; one miss (LUC 18-138) found by the round 1 check, fixed, and its search terms added and rerun on every corpus. |
| Boulder County: septic regulations read in part | **Done** for the county regulations (read for the septic row; three check rounds). **Still open:** state Regulation 43 (5 CCR 1002-43), incorporated by OWTS 2.7 and cited for 8.1, isn't in the corpus. |
| Denver: STR, nuisance, sidewalk, vegetation, 27-240(a) lease copy found but not drafted | **Done:** five rows plus the clause, 2026-12-01; two check rounds; spot-checked. |
| Denver: 2-283(c) unread | **Done (read again tonight, page 725-726 in column order).** Article XII administrative citations: each day a violation exists is a separate violation, and a separate citation may issue. Once one is issued, no further citation for the same violation for 10 days, or, after an appeal, until the responsible party hasn't followed the hearing officer's order within 10 days or the time set. The exception is where the manager finds immediate peril to life or property, or the offense needs immediate compliance; then a citation may issue every day. 2-283(b): no citation before a notice of violation and the time to comply. **No row needed:** a general enforcement procedure, already stated where it matters (`edu-lease-copy-denver`, citation row "§§ 2-283, 2-293"). The rows for misses D1 to D16 should use it in their penalty sentences where the rule is enforced by citation. |
| Boulder city: whole code not searched | **Done:** `boulder-whole-code-findings-2026-12-02.md`. |
| Boulder city: other rules not drafted | **Done**, except 9-8-5 (waits on IPMC 404) and miss B1 (5-4-13(c)): 35 rows in two batches, three check rounds each, spot-checked. |
| Weld County: search partial, not every hit read | **Done:** `weld-county-whole-code-findings-2026-12-02.md`; 13 rows, three rounds. Miss W1 is small. |
| Frederick: insect screens wait on the IPMC base text | **Still open:** IPMC 2024 301.2, 102, 304.14 and 202 needed (open items part 4). |
| Frederick: home rule unsettled | **Done:** statutory town, DOLA LGIS (LGID 62016), read in Taylor's Chrome 2026-12-02. The three rows resting on C.R.S. 31-15-401 stand. |
| All five: recheck the earlier rows for other required local lease clauses | **Done** for all five (Boulder findings; Frederick part 3; Weld findings; Denver log 2026-12-01; Boulder County tonight). Section 6 lists the two gaps: the Denver retag and entry, and the Frederick sub-billing decision. |
| All five: confirm zero unexplained misses | **Not met:** see the statement at the end. |

Other open items carried from the report and the log (not misses):
- **Denver:**
  - Zoning Code 11.8.2 and 11.8.10.
  - The transportation manager's snow rules, community planning's weed rules and the forester's rules.
  - Ch. 32 license procedure and fees.
  - Signed CB26-0328 and Ord. 1567-25's effective date.
  - Council bills after Nov. 24, 2026.
  - The 2025 Building and Fire Code amendment files.
- **Weld:** ordinances after the download (Ord. 2026-19 first); the MS4 map; Appendix 6-A; whether the meth article reaches towns.
- **Boulder:**
  - Ordinances after 8767.
  - The 6-3-9 designated dates, the 6-3-11 bear rule and the tow-symbol regulation (city manager rules).
  - The 4-20-52 alarm fees.
  - The opportunity zone recheck in January 2027.
- **Frederick:**
  - Chapters 2, 3 and 5.
  - Ordinances after 1410.
  - Whether 13-3-319 reaches buildings under three units.
  - Whether `edu-water-leaks-frederick` should say its rule sits in the town water chapter.
- **Boulder County:**
  - Fire district codes, the ISPSC and the BOCC affordable-housing standards.
  - Which towns the OWTS and meth rules reach.
  - Which cities consented to Ord. 2023-02.
- **For Taylor's place reviews:**
  - The proposed flags: Boulder five plus one, the three deposit-interest flags, the one Boulder County flag.
  - Whether a flag may cover a state row's title (recommendation: yes).
- **Wrap-up targeted fixes to state rows:** `edu-utility-shutoff-statute-co`, `edu-utility-landlord-account-co` and `edu-smoke-drift-waiver-co`.
- **App, before any row goes live:** knowing that a property is inside a place's limits, and watching local codes for changes.

---

## 8. Rows citing model codes or other texts not in the corpus

| Row | Cites | Missing text | Waits on |
|---|---|---|---|
| `edu-indoor-heat-boulder` | IPMC 602.3 as amended | IPMC 2024 602.1, 602.5 (and the base exceptions) | IPMC 2024 base text (ICC) |
| `edu-furnished-heat-frederick` | IPMC 602.3 as amended | IPMC 2024 602.1 to 602.3 exceptions; 602.2 (heat even when the tenant pays: a lead) | IPMC 2024 base text |
| `edu-smoke-co-alarms-boulder` | IPMC 704, 705 as amended; 704.10 sends fire alarm systems to the fire code | Smoke-alarm installation rules adopted without change | IPMC 2024 and IFC 2024 base text |
| `edu-required-disclosures-boulder`, `city-rental-disclosures-boulder` | "Maximum occupancy levels" (12-2-4(a)(1)(A)); limits are ch. 10-2's (9-8-5) | IPMC 404, adopted "No changes" | IPMC 2024 404, to tell landlords the number (also unblocks the undrafted 9-8-5 row) |
| `edu-fire-systems-sprinklers-boulder` | IFC 113.1, 401.9, 901.6, 903.8 as amended | IFC 2024 base duties; IBC occupancy classes R-1, R-2, R-4 | IFC 2024 and IBC 2024 base text |
| `edu-open-burning-outdoor-fireplaces-boulder` | IFC 307, 308.1.7 as amended | IFC 308 open-flame and grill rules for balconies | IFC 2024 base text |
| `edu-valet-trash-boulder` | IFC 304.1.1, 304.1.1.1, App. O as amended | Base 304.1.1 scope, the valet trash definition, the rest of App. O | IFC 2024 base text |
| `edu-wildland-fences-junipers-boulder` | IWUIC 508.1, 603.2.x, 102.4.1, 109.3.6 as amended | How the wildland-urban interface area is designated and mapped; base text | IWUIC 2024 base text and the city's WUI map |
| `edu-permit-manufactured-homes-rvs-weld` | IBC 105.1 amendments (29-2-20) | IBC ch. 1 enforcement, so no building-code penalty is stated | IBC 2024 ch. 1 |
| `edu-septic-permit-maintenance-boulder-county` | OWTS Regs 2.7, 8.1 | State Regulation 43 (5 CCR 1002-43) | Regulation 43 from the state's official site |
| `edu-backflow-testing-frederick` | C.R.S. 25-1-114 | 5 CCR 1002-11 cross-connection rules | The state drinking water regulations |

Rows that cite IPMC sections whose amended text is printed in the city code and was read, with no base-text gap stated: `edu-rats-pests-boulder` (309), `edu-pesticide-notice-boulder` (309.6), `edu-floodplain-sign-warning-boulder` (312.1; it waits only on floodplain maps), `edu-smartregs-breakers-boulder` (605.5, App. C), `edu-solid-fuel-heat-boulder` (a pointer only) and `edu-weeds-rubbish-frederick` (302.4 as amended; its cross-reference to deleted 107.3 is noted in the open items).

Not model codes, but also waiting on text outside the corpus:
- `edu-towing-signs-boulder`: the city manager's tow-symbol regulation.
- `edu-trash-containers-bears-boulder`: the 6-3-11 bear rule.
- `edu-permanently-affordable-units-boulder`: covenants and rent tables.
- `edu-stormwater-watercourses-weld`: the MS4 map.

Undrafted rules waiting on model codes:
- Boulder 9-8-5 (IPMC 404).
- Frederick insect screens (IPMC 301.2, 102, 304.14, 202).
- Boulder County and Weld pool codes (ISPSC 2021 and 2024).
- Weld's 2025 Colorado Wildfire Resiliency Code.
- Weld's IPMC chs. 1-2 transfer rule.
- Boulder County's IRC and IEBC.
- Denver's 2025 Building and Fire Code amendments.

---

## Statement

**Not zero.** The pilot has unexplained misses: rules found by the blind passes, whole-code searches or earlier reads that have no row and no recorded reason.

**Misses that need a row or text (rows to draft, or sentences to add):**
- **Denver (16):**
  - D1 rental license (27-191 to 27-203).
  - D2 housing code standards and the Residential Health Rules (heat 70 F and the rest).
  - D3 required-utility shutoff ban (27-21.5).
  - D4 owner and occupant duties and pests (27-23, 40-42 ff.).
  - D5 unfit dwellings (27-28): add to D2.
  - D6 notice of vacating a 4+ unit building (27-30).
  - D7 preservation and market-rate sale notices (27-46 to 27-51, 27-50.5).
  - D8 housing discrimination (ch. 28 art. IV).
  - D9 neglected property and nonresident agent: read Ord. 2025-0854 first.
  - D10 graffiti and fences (10-176 to 10-180).
  - D11 Energize Denver (10-400 to 10-408).
  - D12 electrification on replacement (10-20): read whole first.
  - D13 trash, sewer and storm charges and liens.
  - D14 private-lot towing (54-419): read whole first.
  - D15 the 36-plant zone-lot limit (38-177, 38-178).
  - D16 legacy and other income-restricted units (27-114, 27-244), low priority.
- **Frederick (10):**
  - New rows:
    - F2 vehicles (8-24, 8-25, 8-41, 8-42).
    - F3 rodent pests (7-120, 7-127).
    - F4 solid-fuel heating (7-142 ff.).
    - F5 landmark maintenance (LUC 16-11-160).
    - F6 contractor licensing for work on a rental (6-37).
    - F10 boarding houses (low priority).
  - Add to existing rows:
    - F1 sidewalk repair (11-74, 11-75).
    - F7 fire lines, curb boxes and meter access (13-3-305, -309, -311).
    - F8 on and off charges (13-3-322).
    - F9 barbed wire and fence upkeep (10-247, LUC 16-4-90(E)).
- **Boulder city (1):** B1 5-4-13(c) trash blowing onto others' land; add to `edu-trash-containers-bears-boulder`.
- **Weld County (1):** W1 23-4-1100(B)-(D) cargo container upkeep; add to `edu-homes-allowed-on-a-lot-weld`.
- **Boulder County:** none (its one miss, LUC 18-138, was found and fixed on 2026-12-01).

**Misses that need only a recorded no-row reason in the log:**
- **Denver:** D17 to D20 (alarm permits, building numbers, noise and animals, and the eight minor rules in D20).
- **Frederick:** F11 to F15 (addresses, prostitution, gang nuisance, conduct rules, LUC lighting).
- **Weld:** W2, W3 (parking-space counts, sign limits).

**Lease-text gaps (section 6):**
- **Denver:** apply Taylor's answer: `city-tenant-rights-notice-denver` to Optional, plus a "Give the tenant" entry, which the app's state-level documents list can't yet hold for a city.
- **Frederick:** decide whether 13-3-319(b) gets a CONDITIONAL Legal duty addendum clause.
- **Optional "Give the tenant" candidates:** Denver 48-130, Boulder 6-3-13(c), Boulder App. O, Weld 21-5-350(B).

**Why these were missed:** the cause isn't the search terms. Almost every miss was found and read on 2026-11-24/25 (blind passes, log reads, READ citation rows), then left off the drafting list. Denver's pilot list named five rules and never carried the rest forward. Frederick's 2026-12-02 brief drafted only the four search misses and the license question, leaving part 2's other YES items "not drafted tonight". **Lesson for Phase 4:** a place's drafting list should be every YES and UNSURE item from its search and blind pass, each closed as drafted, folded in or no-row with a reason. A pilot list of open items is not a substitute.

**Consistency calls to make once, for every place:**
- Lodging and short-term rental taxes: Boulder and Denver drafted theirs, Frederick didn't.
- Conduct rules that bind "any person" (open burning, fireworks, noise): Boulder drafted open burning, the counties didn't.
- Address-posting rules.
