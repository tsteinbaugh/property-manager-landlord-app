# Check round 2: Erie town (GEOID 0824950), 2026-12-10

[Local law] Independent check, round 2 of at most 3 (SOP rule 80), on the 9 `-erie` rows in `local-clauses-CO.csv` (all NEEDS_REVIEW, inactive) after round 1's fixes. The repo was read-only apart from this report, and nothing was fetched from the web.

**Result: not clean.** 0 serious and 4 minor findings, plus observations. Three of the minor findings change what a row tells a landlord, though only slightly; the fourth is a missing citation line. The apply script carries every fix.

## What was read

- **Rows and citations:** the 9 Erie rows (titles, bodies, notes) and their 85 lines in `citations-local-CO.csv`; the decision log sections "Erie town: drafting" and "Erie town: round 1 applied"; `check-erie-2026-12-10-r1.md`; needs-taylor item 67; the Trinidad and Cortez round-2 reports for form.
- **Corpus** (`~/local-corpus-build/CO/erie/`), read in place:
  - Short-Term Rentals, Standard STR Permits and Special Event STR Permits pages; the three Affidavits of Understanding (dc-25150 to 25152);
  - the December and November 2026 newsletters (the relevant pieces);
  - the Draft Ballot Language (dc-24744), the 2026 Election Results page, the Lodging Tax Ballot Item page, the Sales & Use Taxes page;
  - the Landlord & Tenant Accounts page, the Utility Billing page (Water Shut-Off Procedures and its example), the Water, Wastewater and Storm Drainage charges pages, the PAYT page;
  - the Building Codes & Design Criteria page; the Health, Safety, Vehicle Code Services (Code Enforcement) page, whole;
  - the Snow Removal Procedures and Homeowner Snow Removal Responsibility pages;
  - the Animal Services, Chicken License and Fee Schedules pages;
  - the Contractor Licensing page (all tabs and the insurance note), the Apply for Building Permits page (Homeowner as Contractor), the Business Licenses and Radon Information pages;
  - the Home Rule Charter page; the charter (dc-18769) sections 6.08, 9.01(2) to (5), 9.02 and 16.01; Administrative Order 01-2026 (dc-24205), whole.
- **Statutes, whole sections** (`_state/statutes/`): C.R.S. 12-115-116; 12-155-118; 13-10-103; 13-10-113; 31-15-401(1)(a) to (d)(III); 38-12-503(1) to (4)(b). The parent `edu-rent-tax-co` and the VERIFIED `edu-contractor-license-evans` paragraph.
- **Quote check (own tool, `er3/tools/qc.py`):** link markers stripped and text normalized, run over `txt/`, `ocr/` and C.R.S. titles 12, 13, 31, 38 and 39. 48 quoted passages in the titles and bodies: 0 missing (the snow sentence round 1 had to read in place now matches with the link stripped). After the fixes on a scratch copy: 49 quotes, 0 missing.
- **Planted near-miss negatives:** 32, all absent. Among them "plus three additional people", "within two hours when requested", "a working carbon monoxide detector in each sleeping area", "Upon the second conviction", "THIRTY-ONE DAYS OR LESS", "AT THE RATE OF 3.0%", "a fee that is 1.5% of the unpaid", "A total fee of $50", "weekdays from 8 a.m. to 3 p.m.", "within 48 hours following each snowstorm", "grass cannot grow to a height in excess of 8 inches", "owned by the premises owner", "a leash or chain not over 10 feet long", "over four months of age", "lots greater than 6,000 square feet", "up to 365 days in the county jail", "a fine not to exceed $2,600", "for any person 21 years of age or older", "shall be a Municipal Court not of record", "Ten calendar days after the landlord", "within forty-eight hours after the tenant's request", "notifies the property owner or tenant of the nuisance", "within 1 to 3 business days" and "as of January 2019". The positive control ("a general contractor will need to be listed on the permit") was found.
- **Figures** re-read in their sources: $200; two plus two per bedroom; 250 feet; 30-day grace; one hour; 11,570 / 8,536 (6,197 + 5,373; 5,115 + 3,421); 3.5%; 7.40% and 8.835% (the components sum); 1%; $40; 7:30 a.m. to 3 p.m.; $22.21 (2026 column), $10.30, $13.72 (2026 column); 24 hours; 12 and 6 inches; six months; 30 days; 15 feet; 5,000 sq ft; $25.00; $175, $125, $100, $75, $100, $100, free; January 1, 2025; 364 days, $2,650; January 15 and February 25, 2026; April 14 and 24, 2026; November 7, 2023.

## Round 1's changes, re-read against their sources

- **The copied Evans paragraph (contractor row):** the same text as the VERIFIED `edu-contractor-license-evans` with "town's" for "city's". It fits Erie: the same two statutes, no town rule touches the state licensing exemptions, and its last clause ("not from the town's permit rules") sits right with the town's homeowner-permit rule above it. Read against 12-115-116(2), (4) and 12-155-118(2), (6)(a): correct, exemptions kept.
- **The penalty paragraph (7 rows):** matches Administrative Order 01-2026: the intro's scope ("sentencing limits in municipal ordinance cases that have a possible jail sentence as a penalty"), "Sec. 1-4-6(B) specially states which violations can be punishable by imprisonment", "for any person 18 years of age or older", A (comparable state misdemeanor, petty offense or noncivil traffic offense) and B (the quoted 364 days / $2,650). The C.R.S. sentence matches 13-10-113(1)(a), (b)(I) and 13-10-103. See o1 on the order's last paragraph.
- **STR tenant route and affidavits:** right. The FAQ ("You may only use the home as an STR during a Council-designated special event period. Permission from the property owner must be given via a notarized affidavit") and the Special Event page (the renter as applicant; "Applicants do not need to be the legal owner"; all three affidavits required) support "a special event permit of their own". All three affidavits are worded "I (we) am (are) the legal owner(s)" with "Signature of Owner", so "may also need your sworn statements" holds. One clause in the affidavit summary drops a condition (m3).
- **"May apply" for sales tax; the Cultural District:** right. No town page applies sales tax to a short-term rental; the parent says whole-house rentals are "not settled by the statute's words". The Boulder County column of the Sales & Use Taxes page has the Cultural District at 0.10%, and the "As a statutory Town" sentence is quoted exactly; turning it into a written question to the town is right.
- **The utility shut-off example:** follows the page's example: door hanger "on the Tuesday a month later"; paid in full or a payment plan "by 10 a.m. on Thursday"; shut-off "on Thursday starting just after 10 a.m." See o3.
- **Vehicle and pet conditions:** the title now keeps "or the occupant's immediate family" and the loading exception, and the course the loading exception; the pets course keeps every license and leash condition, "only hens", and the Boneyard sentence matches the page. The vehicles course still drops the ownership condition (m2).
- **Utility title, Code Enforcement scope, 8-1-18 LEAD line, home rule notes and charter citation notes:** each matches its source (the page's "can be added to the account as additional contacts"; the Police Department's Titles 5 and 6, building and zoning to the Planning Division's Code Inspector; the Utility Billing page's 8-1-18 link; the "Proposed-Home-Rule-Charter" link).

## Findings

### Minor

**m1. Contractor row: the homeowner-permit course says "a contractor" where the page says "a general contractor".**
- **The page:** "If the property is not your primary residence, you will not be permitted to obtain a homeowner's permit, and a general contractor will need to be listed on the permit" (Apply for Building Permits page).
- **The row's course:** "plan to list a contractor licensed by the town on the permit". That is wider than the page; the stricter case (a general contractor) isn't covered.
- **Fix:** keep the sentence and add the page's words: "plan to list a contractor licensed by the town on the permit (the page says "a general contractor will need to be listed on the permit"), and hire licensed contractors for the work." A rule the page states loosely (a plumbing-only permit likely lists the plumbing contractor) is left as the page's words, with the existing "Ask the Building Division in writing" course.

**m2. Vehicles row: the course drops the ownership condition.**
- **The page:** an inoperable vehicle "is allowed on private property if stored at a lawfully zoned vehicle repair business or in a completely enclosed structure. The stored vehicle must be owned by the premises occupant or the occupant's immediate family."
- **The row's course:** "act promptly on an inoperable vehicle a tenant keeps outside a garage". It misses an inoperable vehicle in the garage that isn't the household's, and "a garage" is narrower than "a completely enclosed structure".
- **Fix:** "and act promptly on an inoperable vehicle kept at the home outside a completely enclosed structure, or kept there but not owned by the occupant or the occupant's immediate family."

**m3. STR row: the CC&R affidavit's notice promise loses its condition.**
- **The affidavit (dc-25152):** "if new private restrictions are imposed upon me (us) that restrict me (us) from operating an STR, then I (we) will notify the Town accordingly."
- **The row:** "agrees to notify the town if new private restrictions are imposed". That is wider than what the owner swears to, and a landlord deciding whether to sign for a tenant reads it.
- **Fix:** "agrees to notify the town if new private restrictions are imposed that restrict them from operating a short-term rental".

**m4. Vehicles row: no citation line for C.R.S. 31-15-401(1)(c).**
- The body cites 31-15-401(1)(c) (the tenant-nuisance notice sentence), but the row's 7 citation lines don't include it. The snow and weeds rows carry it.
- **Fix:** insert a READ line after the vehicles row's 6-11-17 LEAD line, worded as the snow row's. I read 31-15-401(1)(c) whole: "only if the municipality notifies the property owner and tenant of the nuisance before a fine or other liability is imposed".

### Observations (no change)

- **o1. The order's last paragraph.** Administrative Order 01-2026 opens as an order "regarding sentencing limits in municipal ordinance cases that have a possible jail sentence as a penalty", and ends that its guidelines "shall apply to all sentencing determinations in municipal ordinance cases, whether resolved by plea, trial, or other disposition". The row follows the opening scope. Read in context, the last paragraph is about how cases end (plea, trial), within the order's subject, and the row's next sentence gives the state's court-of-record limits in any case. No change.
- **o2. "Explains when the state's sales tax reaches short stays"** (lodging row). The parent explains the accommodation list and says a whole-house rental is unsettled, with "register and collect if in doubt". The row's Department of Revenue course is the VERIFIED Superior wording. No change.
- **o3. The door hanger.** The page's rule is that service "will be disconnected" if payment isn't made in the month; the door hanger appears only in its example. The row puts the door hanger in the rule and the example after it ("in the page's example"). Both say the same thing in practice. No change.
- **o4. "The town hasn't awarded a communitywide hauling contract"** (utility row). The PAYT page says the 2022 request ended with "no contract was awarded" and that the town "is exploring" a communitywide hauler. Present tense is a fair reading of an undated page, and the course ("Check who serves the property and who pays") holds either way. No change.
- **o5. Single-family hens.** "Only hens" (pets) is a reading of "backyard chicken hens is a permitted accessory use"; the code's chicken provision is unread (item 67). The cautious course holds for the stricter reading.
- **o6. 8-1-18 isn't on item 67's Municode list yet.** Round 1 (m8) said to add it at wrap-up; the item still says only "the utility chapter". It's covered there; add the number at wrap-up as planned.

### Checked and fine

- Who a notice goes to and who is liable: the notice of violation to "the owner and/or occupant"; abatement billed to the owner with a lien; 31-15-401(1)(c) notice to both owner and tenant; the snow pages name the property owner and homeowners; the weeds rule names "every person owning any lot or parcel"; the utility account in the owner's name, tenants only with the owner's say-so for payment arrangements.
- Page advice is stated as advice: "advised" permit types, snow onto the yard, the HOA check before a chicken license, the 30-day lodging course.
- Titles: each fits its body and source; none names a jurisdiction or says "(Optional)".
- No may/must or and/or flip; "citation and/or fine", "owner and/or occupant" and "jail and/or a fine" are the sources' own.

## Five high-stakes rules, spot-checked against the source

1. **Court-of-record limits** (7 rows): C.R.S. 13-10-113(1)(a): "may be incarcerated for a period not to exceed three hundred sixty-four days or fined an amount not to exceed two thousand six hundred fifty dollars, or both"; (1)(b)(I) adjusted for inflation "on January 1 of each year thereafter". Matches.
2. **The court's own cap** (7 rows): Administrative Order 01-2026: "for any person 18 years of age or older"; "up to 364 days in the county jail and/or a fine not to exceed $2,650, as authorized by law"; "SO ORDERED February 25, 2026". Matches.
3. **Rental property and the owner's electrical exemption** (contractor): C.R.S. 12-115-116(4): rental property "occupied or is to be occupied by tenants for lodging ... is subject to all the provisions of this article 115 pertaining to inspection and licensing; except that the maintenance or repair of existing property specified in this subsection (4) is not subject to this article 115". Matches.
4. **Alternative housing on request** (property maintenance): C.R.S. 38-12-503(4)(a)(II): where the condition "materially interferes with the tenant's life, health, or safety or is a condition described in section 38-12-505 (4)(l)", remedial action must include "at the request of the tenant and within twenty-four hours after the tenant's request" a comparable unit or a hotel room "at no cost to the tenant". Matches.
5. **Tenant nuisance notice** (snow, weeds, vehicles): C.R.S. 31-15-401(1)(c): liability on the owner for a tenant's nuisance "only if the municipality notifies the property owner and tenant of the nuisance before a fine or other liability is imposed". Matches.

## What each row waits on (needs-taylor item 67)

No row can close after this round: every rule rests on undated town pages, a draft ballot or a newsletter, and the code (Municode) and ordinances (Laserfiche) are unread. Round 1's table holds:

| Row | Waits on |
|---|---|
| `edu-short-term-rental-erie` | Ordinance No. 035-2026 or its codified Title 10 sections (permit, renter route, penalties, effective date) |
| `edu-lodging-tax-erie` | the lodging tax ordinance or remittance procedure (the ballot is a draft; the vote rests on the official results page) |
| `edu-utility-billing-erie` | the utility chapter, 8-1-18 included (shut-off, late fee, lien) |
| `edu-property-maintenance-code-erie` | Title 9, chapter 1, and Ordinance No. 12-2026 |
| `edu-sidewalk-snow-erie` | 6-10-7 |
| `edu-weeds-waste-erie` | 6-13-3, 6-12-1, 6-12-7, 5-1-4 |
| `edu-inoperable-vehicles-erie` | 6-11-17, 6-11-1 |
| `edu-pets-erie` | chapter 6-7, the UDC chicken provision, the fee resolution |
| `edu-contractor-license-erie` | chapter 4-5 (the state paragraph itself rests on statutes read whole) |

The penalty paragraph in all 7 rows also waits on 1-4-6 (item 67). Item 67 lists every one of these; only the 8-1-18 number is still to be added at wrap-up (o6).

## Passages for Claude Code's rule 80 read (after applying)

- **Contractor:** the homeowner-permit course's added quote (Apply for Building Permits page, Homeowner as Contractor).
- **Vehicles:** the course's ownership and enclosed-structure wording (Code Enforcement page, Vehicles tab); the new 31-15-401(1)(c) citation line.
- **Short-term rentals:** the CC&R affidavit clause (dc-25152).
- **Notes:** the round-2 note appended to those 3 rows.

## Apply script

`/tmp/claude-1000/s/073765674145/scratchpad/er3/tools/apply-erie-r2.py`

```
python3 -I /tmp/claude-1000/s/073765674145/scratchpad/er3/tools/apply-erie-r2.py --dry-run
python3 -I /tmp/claude-1000/s/073765674145/scratchpad/er3/tools/apply-erie-r2.py
```

- **What it changes:** `local-clauses-CO.csv` (LF): 6 field edits in 3 rows found by id (one bodyText passage and an appended round-2 note in each of the short-term rental, vehicles and contractor rows). `citations-local-CO.csv` (CRLF): 1 line inserted after the vehicles row's 6-11-17 LEAD line.
- **Byte-exact:** every other byte of both files is kept, with each file's own line endings. Status and last_checked are never touched.
- **Options:** `--dry-run`, and `--root REPO` (a folder holding `lease-clause-library/local/`). Any other argument is refused.
- **It refuses, writing nothing, if:** a row or line isn't found exactly once; an old text isn't found exactly once; the round-2 note is already present; any other field would change; any citation line other than the insertion would change; a file changed during the run.
- **Tested on a scratch copy** of the two CSVs plus `places-`, `topics-` and `subjects-CO.csv` with `check-local.py`: OK before and after; a refused unknown argument; dry run; real run; a refused second run; only the 3 rows' bodyText and notes and the 1 inserted line differ; the clauses file has no CR and the citations file is all CRLF; the quote check still finds all 49 quotes. A dry run against the live files succeeds (6533044 -> 6534162 bytes; 1686075 -> 1686395 bytes).
