# Check round 3: Erie town (GEOID 0824950), 2026-12-10

[Local law] Independent check, round 3 of at most 3 (SOP rule 80), the last round, on the 9 `-erie` rows in `local-clauses-CO.csv` (all NEEDS_REVIEW, inactive) after round 2's fixes. The repo was read-only apart from this report, and nothing was fetched from the web.

**Result: not clean, but close.** 0 serious and 1 minor finding, plus observations. The minor finding changes where one sentence of the utility row gets its support, not what the sentence tells a landlord. The apply script carries the fix. Since this is the last round, the edited passage goes to Claude Code's rule 80 read.

## What was read

- **Rows and citations:** the 9 Erie rows (titles, bodies, notes) and their 86 lines in `citations-local-CO.csv`; the decision log sections "Erie town: drafting", "round 1 applied" and "round 2 applied"; `check-erie-2026-12-10-r1.md` and `-r2.md`; needs-taylor item 67; `docs/local-law.md`.
- **Parents** (read in a temporary join, deleted after): `no-sublet-assign`, `snow-removal`, `landscaping-irrigation`, `parking-vehicle-rules`, `pet-policy`, `landlord-maintenance`, `edu-municipal-utility-lien-co`, `edu-rent-tax-co`. Also `county-lodging-taxes-2026-12-02.md` (neither Boulder nor Weld County levies a county lodging tax, so nothing is missing from the lodging row).
- **Corpus** (`~/local-corpus-build/CO/erie/txt/`), read in place:
  - Short-Term Rentals, Standard STR Permits and Special Event STR Permits pages, whole; the three Affidavits of Understanding (dc-25150 to 25152), whole;
  - the December and November 2026 newsletters (the STR, lodging, council and snow pieces);
  - the Draft Ballot Language (dc-24744), the 2026 Election Results page, the 2026 Election page, the Lodging Tax Ballot Item page, the Sales & Use Taxes page;
  - the Landlord & Tenant Accounts page; the Utility Billing page (late payment, shut-off, bill example); the Water, Wastewater and Storm Drainage charges tables; the PAYT page; **the Utility Providers page, whole**; the Waste, Recycling & Composting page (the hauler lines);
  - the Building Codes & Design Criteria page; the Health, Safety, Vehicle Code Services (Code Enforcement) page, whole; the Code Inspection page;
  - the Snow Removal Procedures and Homeowner Snow Removal Responsibility pages;
  - the Animal Services, Chicken License and Fee Schedules pages;
  - the Contractor Licensing page (all tabs, Fees & Insurance, Homeowner Permits), the Apply for Building Permits page (Homeowner as Contractor), the Business Licenses, Radon Information and Radon Mitigation System Installation pages;
  - the Home Rule Charter page; the charter (dc-18769) 6.08, 9.02 and 16.01; Administrative Order 01-2026 (dc-24205), whole.
- **Statutes, whole sections** (`~/local-corpus-build/CO/_state/statutes/`): C.R.S. 12-115-116; 12-155-118; 13-10-103; 13-10-113; 31-15-401(1)(c), (d)(I); 38-12-103(1), (3.5); 38-12-503(1) to (4)(c).

**Mechanical checks (own tool, `er4/tools/qc3.py`, link markers stripped, text normalized, over `txt/`, `ocr/` and C.R.S. titles 12, 13, 31, 38, 39):**
- **Quotes:** 49 double-quoted passages in the titles and bodies, 0 missing; each was attributed to the page the row names. After the fix on a scratch copy: 50, 0 missing.
- **Planted near-miss negatives:** 41, all absent, none used by rounds 1 or 2. Among them "less than thirty-one (31) consecutive days", "week-to-week leases", "plus one additional", "valid for three calendar years", "a 60-day grace period", "within 300 feet", "Jan. 12 to Feb. 9, 2027", "WITH A STAY OF THIRTY DAYS OR MORE", "ofiicial as of Nov. 24,2026", "within 2 to 3 business days", "7:30 a.m. to 4 p.m.", "in excess of 10 inches", "owned by the premises owner or the owner's immediate family", "except while parking or unloading", "licensed within 60 days", "Backyard chicken license $35.00", "Effective January 1, 2024", "must own and rent the home", "Updated February 26, 2026", "Seventy-two hours, where the condition materially interferes" and "only if the municipality notifies the property owner or tenant". Three positive controls were found (the door hanger example, the Boneyard sentence, the Utility Providers sentence).
- **Figures** re-read in their sources: $22.21 (2026 column, 3/4 inch), $10.30, $13.72 (2026 column), 1%, $40, 7:30 a.m. to 3 p.m., 11,570 / 8,536, 3.5%, 7.40% and 8.835%, $200, 250 feet, 30-day grace, $25.00, $175 / $125 / $100 / $75 / $100 / $100 / free, 364 days, $2,650.
- **Titles:** none names a jurisdiction or says "(Optional)"; each fits its body and source.
- **Wording:** no research or team words in titles or bodies.

## Round 2's edits, re-read against their sources

- **Contractor quote:** "If the property is not your primary residence, you will not be permitted to obtain a homeowner's permit, and a general contractor will need to be listed on the permit" (Apply for Building Permits page, Homeowner as Contractor). The row quotes the last clause exactly and keeps "plan to list a contractor licensed by the town". Correct. The Contractor Licensing page's own Homeowner Permits note ("Homeowners doing work on their personal property in which they occupy are not considered contractors") agrees.
- **Vehicles course:** "allowed on private property if stored at a lawfully zoned vehicle repair business or in a completely enclosed structure. The stored vehicle must be owned by the premises occupant or the occupant's immediate family." The course ("outside a completely enclosed structure, or kept there but not owned by the occupant or the occupant's immediate family") keeps both conditions. Correct.
- **Short-term rental affidavit sentence:** dc-25152: "if new private restrictions are imposed upon me (us) that restrict me (us) from operating an STR, then I (we) will notify the Town accordingly". The row now says "if new private restrictions are imposed that restrict them from operating a short-term rental". Correct.
- **The new 31-15-401(1)(c) line** (vehicles): a READ line in the same form as the snow and weeds rows, CRLF, 10 fields. 31-15-401(1)(c) read whole: "only if the municipality notifies the property owner and tenant of the nuisance before a fine or other liability is imposed". Correct.
- **Round 2 notes** (STR, vehicles, contractor): each describes its edit accurately and ends "The edited passages wait on the rule 80 read."

## Findings

### Minor

**m1. Utility row: "Trash isn't on the town's bill" rests on a page that doesn't say it.**
- **The row:** "Trash isn't on the town's bill: the town's pay-as-you-throw page says the town hasn't awarded a communitywide hauling contract, and its 2020 ordinance sets licensing terms for the haulers who serve residents."
- **The PAYT page** says the 2022 request ended with "no contract was awarded" and that Ordinance 15-2020 sets hauler licensing terms. It never says trash isn't on the town's utility bill; that is an inference. The town does run a recycling center, and the older Waste, Recycling & Composting page still says "Contact your HOA about opting into the Town's hauler contract", so the inference isn't safe on the PAYT page alone.
- **The page that says it:** the Utility Providers page (https://www.erieco.gov/1284/Utility-Providers, in the corpus, read whole): "Consult with your homeowner's association before contracting a trash or recycling service. The Town of Erie does not manage any residential waste collection services." It then lists the trash haulers.
- **Fix:** "Trash isn't on the town's bill: the town's Utility Providers page says "The Town of Erie does not manage any residential waste collection services" and lists trash haulers, and its pay-as-you-throw page says the town hasn't awarded a communitywide hauling contract and that its 2020 ordinance sets licensing terms for the haulers who serve residents." Add a READ citation line for the Utility Providers page after the PAYT line, and a round-3 note. The course after it ("Check who serves the property and who pays") is unchanged.

### Observations (no change)

- **o1. The order's "no comparable state offense".** Administrative Order 01-2026's part B applies "where there is no comparable state misdemeanor or petty offense"; the penalty paragraph says "where there is no comparable state offense". Part A (the comparable state misdemeanor, petty offense or noncivil traffic offense cap) is given just before, and it caps any traffic-comparable case anyway, so a landlord isn't misled. No change.
- **o2. The old "Town's hauler contract" line.** The Waste, Recycling & Composting page's "Contact your HOA about opting into the Town's hauler contract" sits with the 2021 waste policy recommendations. The PAYT page (the 2022 request: "no contract was awarded") and the Utility Providers page (the town doesn't manage residential waste collection) are the current statements, and the row follows them. No change.
- **o3. More dated proof the charter is in operation.** The 2026 Election page cites "Per the Home Rule Charter: Article 2.01(5)" for candidate petitions. It supports round 1's m2 and question 1. Claude Code may add it to the notes; no body change.
- **o4. Item 67 still needs two touches at wrap-up.** It doesn't yet list section 8-1-18 (round 1 m8, round 2 o6), and it asks for "the 2027 fee resolution", while the pets row waits on the fee resolution in force (whatever its year) for the $25.00 chicken license.
- **o5. The plumbing exemption sentence** (contractor, copied VERIFIED Evans wording) says "the appliances and systems it lists"; 12-155-118(6)(a)(I) opens its list with "domestic appliances equipped with backflow preventers, including ...". The row's examples (water heating appliances, building heating appliances and systems, air conditioning installations) are all on that list, and the sentence ends that these are exemptions "from the state's plumbing law only, not from the town's permit rules". No change.

### Checked and fine (last pass, all 9 rows)

- **Every sentence against its source.** STR: the definition, the standard and special event requirements, the term and grace period, Old Town, the application list, the three affidavits, the Sundance period, revocation on the first conviction, the tenant route. Lodging: the vote, the draft ballot, the newsletter, the rate table, the "statutory Town" line. Utility: the accounts quote, the 1 to 2 business days, arrears and no proration, the payment-arrangement quote, the grace period, 1%, the shut-off example, $40, the hours, the 2026 charges (m1 aside). Property maintenance: the codes list, Ordinance No. 12-2026, the Code Enforcement scope, the repair-notice paragraph against 38-12-503. Snow, weeds, vehicles, pets and contractor: each quote and each figure in place.
- **Page advice stated as advice:** "advised" permit types, the HOA check before a chicken license, snow placed back on the property ("Snow should not be shoveled into the streets"), "Ask the Building Division in writing".
- **Cautious courses hold for the stricter case:** the 30-day lodging stay (ballot "THIRTY DAYS OR LESS"); written leases of more than 30 days (fits both the ballot and 39-26-704(3)); the snow course whoever 6-10-7 names, with ice and 24 hours; the weeds heights to the alley middle and sidewalk edge whoever mows; the vehicles course with both conditions; the pets course with every license and leash condition and hens only; the contractor course (a general contractor listed; licensed contractors); the 31-15-401(1)(c) "for the courts" sentence with act-at-once course in three rows.
- **Who a rule names:** the weeds rule ("every person owning any lot or parcel"), the snow pages (property owners, homeowners), the notice of violation ("the owner and/or occupant"), abatement billed to the owner with a lien, the utility account in the owner's name. None is shifted to the tenant without a lease term.
- **Notes:** each row's notes give its sources, its LEAD lines and the round edits correctly.

## Five high-stakes rules, spot-checked against the source (different from rounds 1 and 2)

1. **Rental property and the owner's plumbing exemption** (contractor): C.R.S. 12-155-118(2): "except that, if such property or residence ... is rental property that is occupied or is to be occupied by tenants for lodging, either transient or permanent, ... the owner is responsible for and the property is subject to the provisions of this article 155 pertaining to licensing, unless specifically exempted therein." Matches the row.
2. **The 7- and 14-day presumption** (property maintenance): C.R.S. 38-12-503(3)(a)(II): the condition continues to exist "(A) Fourteen calendar days after the landlord received notice of the condition, where the residential premises are uninhabitable ... or otherwise; or (B) Seven calendar days after the landlord received notice of the condition, where the condition materially interferes with the tenant's life, health, or safety." Rebuttal in (3)(b)(I)(A) to (C). Matches.
3. **A town notice is notice** (property maintenance): C.R.S. 38-12-503(3)(e)(I): "Written notice from a governmental entity regarding the condition"; with (2)(b)(I): "(A) Twenty-four hours, where the condition materially interferes with the tenant's life, health, or safety; or (B) Seventy-two hours, where the residential premises are uninhabitable ... or otherwise". Matches.
4. **Utility charges from the deposit** (utility): C.R.S. 38-12-103(1)(b): "a landlord has actual cause to retain reasonable amounts from the security deposit only for: ... (II) Nonpayment of utility charges". Matches ("reasonable amounts"; the (3.5)(a)(IV) carve-out only narrows retention made for an unlawful purpose).
5. **The sidewalk snow rule** (snow): Snow Removal Procedures page: "By Town Ordinance, property owners are responsible for clearing their sidewalks of snow within 24 hours following each snowstorm. A citation and/or fine may be issued if the property owner fails to comply." Homeowner Snow Removal Responsibility page: "Snow and ice must be removed from sidewalks/shared spaces within 24-hours of snowfall cessation" and "Homeowners must remove ice from sidewalks and shared paths as well as snow." Matches the title, the body and the course.

## What each row waits on (needs-taylor item 67), and its closing sentence

No row can close: every rule rests on undated town pages, a draft ballot or a newsletter, and the code (Municode) and ordinances (Laserfiche) are unread. Rounds 1 and 2's table holds. The penalty paragraph (7 rows) also waits on section 1-4-6. The 2023 election certification isn't needed: round 1's dated proof of operation stands (o3 adds one more). The IPMC text isn't needed: the property maintenance row says only that the town lists it.

The closing sentence each row's notes should carry (Claude Code adds these; the apply script doesn't):

| Row | Closing sentence |
|---|---|
| `edu-short-term-rental-erie` | This row stays NEEDS_REVIEW and inactive until Ordinance No. 035-2026 (or the Title 10 sections that codify it: the permit, the renter route, penalties and effective date) and Erie Municipal Code section 1-4-6 are read (needs-taylor item 67). |
| `edu-lodging-tax-erie` | This row stays NEEDS_REVIEW and inactive until the town's lodging tax ordinance (its rate, the stay it reaches, exemptions, filing and penalties) or its published remittance procedure is read (needs-taylor item 67). |
| `edu-utility-billing-erie` | This row stays NEEDS_REVIEW and inactive until the Erie Municipal Code's utility chapter, including section 8-1-18 (late fee, shut-off, lien), is read (needs-taylor item 67). |
| `edu-property-maintenance-code-erie` | This row stays NEEDS_REVIEW and inactive until Title 9, chapter 1 of the Erie Municipal Code (the property maintenance code's adoption and amendments), Ordinance No. 12-2026 and section 1-4-6 are read (needs-taylor item 67). |
| `edu-sidewalk-snow-erie` | This row stays NEEDS_REVIEW and inactive until Erie Municipal Code sections 6-10-7 and 1-4-6 are read (needs-taylor item 67). |
| `edu-weeds-waste-erie` | This row stays NEEDS_REVIEW and inactive until Erie Municipal Code sections 6-13-3, 6-12-1, 6-12-7, 5-1-4 and 1-4-6 are read (needs-taylor item 67). |
| `edu-inoperable-vehicles-erie` | This row stays NEEDS_REVIEW and inactive until Erie Municipal Code sections 6-11-17, 6-11-1 and 1-4-6 are read (needs-taylor item 67). |
| `edu-pets-erie` | This row stays NEEDS_REVIEW and inactive until Erie Municipal Code chapter 6-7, the Unified Development Code's backyard chicken provision, the fee schedule resolution in force and section 1-4-6 are read (needs-taylor item 67). |
| `edu-contractor-license-erie` | This row stays NEEDS_REVIEW and inactive until Erie Municipal Code chapter 4-5 and section 1-4-6 are read (needs-taylor item 67). |

## Passages for Claude Code's rule 80 read (after applying)

- **Utility row, the trash sentence:** "the town's Utility Providers page says "The Town of Erie does not manage any residential waste collection services" and lists trash haulers". Read it against `txt/1284__Utility-Providers.txt`, the "Trash, Recycling, Composting, Yard Waste, and Hard-to-Recycle Curbside & Drop-off" section.
- **The new citation line** and the round-3 note in the utility row.

## Apply script

`/tmp/claude-1000/s/073765674145/scratchpad/er4/tools/apply-erie-r3.py`

```
python3 -I /tmp/claude-1000/s/073765674145/scratchpad/er4/tools/apply-erie-r3.py --dry-run
python3 -I /tmp/claude-1000/s/073765674145/scratchpad/er4/tools/apply-erie-r3.py
```

- **What it changes:** `local-clauses-CO.csv` (LF): 2 field edits in `edu-utility-billing-erie`, found by id (the trash sentence in bodyText, and a round-3 note appended to notes). `citations-local-CO.csv` (CRLF): 1 READ line inserted after the row's Pay-as-You-Throw line.
- **Byte-exact:** every other byte of both files is kept, with each file's own line endings. Status and last_checked are never touched, and the closing sentences aren't added.
- **Options:** `--dry-run`, and `--root REPO` (a folder holding `lease-clause-library/local/`). Any other argument is refused.
- **It refuses, writing nothing, if:** the row or the anchor line isn't found exactly once; the old text isn't found exactly once; the round-3 note or the new line is already there; any other field or row would change; any citation line other than the insertion would change; a bare LF would enter the citations file or a CR the clauses file; a file changed during the run.
- **Tested** on a scratch copy of the two CSVs plus `places-`, `topics-` and `subjects-CO.csv`, with `check-local.py` copied beside them: OK before and after; an unknown argument refused; the dry run left both files byte-identical; the real run changed only the utility row's bodyText and notes and inserted the 1 line; a second run refused; the clauses file has no CR and the citations file no bare LF; the quote check finds all 50 quotes. A dry run against the live files succeeds (6534162 -> 6534689 bytes; 1686395 -> 1686741 bytes).
