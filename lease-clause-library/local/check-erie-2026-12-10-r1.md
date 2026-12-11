# Check round 1: Erie town (GEOID 0824950), 2026-12-10

[Local law] Independent check, round 1 of at most 3 (SOP rule 80). The repo was read-only apart from this report, and nothing was fetched from the web.

**What was checked:**
- the 9 rows ending `-erie` in `local-clauses-CO.csv`;
- their 84 lines in `citations-local-CO.csv`;
- the decision log section "### Erie town: drafting (2026-12-10)", with its 6 questions and its leads.

Each was read against `~/local-corpus-build/CO/erie/` and the saved 2026 C.R.S. Reports read for comparison: Superior r1, and the Cortez and Trinidad rows. Copied wording was compared with its VERIFIED sources: Evans (contractor), Westminster (trash, lodging) and Montrose (utility).

**Read whole:**
- **STR pages:** the Short-Term Rentals, Standard STR Permits and Special Event STR Permits pages, and the three Affidavits of Understanding (dc-25150 to 25152).
- **Newsletters:** the December 2026 and November 2026 ErieEdition (the relevant pieces).
- **Lodging and sales tax:** the Draft Ballot Language (dc-24744), the 2026 Election Results page, the 2026 Election page, the Lodging Tax Ballot Item page, and the Sales & Use Taxes page.
- **Utility:** the Landlord & Tenant Accounts page, the Utility Billing page (with its FAQs), the Water, Wastewater and Storm Drainage charges pages, and the PAYT page.
- **Building codes and enforcement:** the Building Codes & Design Criteria page, and the Health, Safety, Vehicle Code Services (Code Enforcement) page.
- **Snow:** the Snow Removal Procedures and Homeowner Snow Removal Responsibility pages.
- **Animals:** the Animal Services, Chicken License and Fee Schedules pages.
- **Contractors and permits:** the Contractor Licensing page (all tabs, including Fees & Insurance and Homeowner Permits), the eTRAKiT Contractors, Business Licenses and Radon Information pages, the Radon Mitigation System Installation page, and the Apply for Building Permits page (Homeowner as Contractor).
- **Home rule and the court:** the Home Rule Charter page; the charter (dc-18769), including its certificate and sections 6.08, 9.01, 9.02 and 16.01; Resolution No. 23-01 (OCR, pages 1 and 2: all the corpus keeps; see m2); and Administrative Order 01-2026 (dc-24205).
- **Statutes, whole sections:**
  - 13-10-102, 13-10-103, 13-10-113;
  - 31-15-401(1)(a) to (d);
  - 38-12-503 (1) to (4)(a), 38-12-505 (opening and (4)(l)), 38-12-506, 38-12-510;
  - 39-26-102(11), 39-26-704;
  - 12-115-116, 12-155-118.
  - I read 29-35-403(1) to (3)(a) for the STR row. A jurisdiction may require residence for a short-term rental permit (403(2)(b)(II)). Erie's pages require only ownership, so nothing conflicts. 29-35-402 wasn't needed, because no Erie row is about ADU rules.

**Mechanical checks:**
- **Hashes.** Every one of the 112 `SOURCES.txt` entries with a raw file matches its SHA-256. The 64 without one are all in `derived/deleted-raw-files.sha256` with a reason. `sha256sum -c MANIFEST.sha256` passes on every line. `fetch-log.tsv` has 319 lines: 174 with HTTP 200, 41 with 301, 90 with 302, 1 with 403 (Municode), 2 with 404, and 11 off-site or sign-in links. These match the log.
- **Quotes.** My own checker (`er2/tools/qc.py`, normalized, run over `txt/`, `ocr/` and the saved C.R.S.) attributes each quote to the files that hold it. 47 quoted passages were checked, and 46 are in the cited page. The one miss is the Snow Removal Procedures sentence, which I read in place: the saved text has the Municode link inside "By [LINK] Town Ordinance". It matches word for word.
- **Figures.** Every number in the 9 titles and bodies appears in a source. Each was read in its own source:
  - STR: $200, 2 + 2 per bedroom, 250 ft, 30-day grace, one hour.
  - Votes: 11,570 / 8,536.
  - Tax rates: 3.5%, 2.90/1.335/3.50/1.00/0.10, 7.40% and 8.835%. The rates sum correctly.
  - Utility: 1%, $40, 7:30 to 3, $22.21 (the 2026 column; the $22.12 in the corpus is the bill example's older rate), $10.30 and $13.72.
  - Snow, weeds and pets: 24 hours, 12 and 6 inches, six months, 30 days, 15 feet, 5,000 sq ft, $25.
  - Contractor fees: $175, $125, $100, $75, $100, $100, free; January 1, 2025.
  - Penalties: 364 days, $2,650; Administrative Order dates of January 15 and February 25, 2026; charter dates of April 20 and November 7, 2023.
  - Building codes: Ordinance No. 12-2026, April 14 and 24, 2026.
- **Planted near-misses.** All 34 were absent. They include:
  - "plus three additional", "within two hours", three calendar years, a 45-day grace, 500 feet, a $250 fee, 3.0%, "Yes 11,750";
  - a 2% late fee, a $45 fee, 8 a.m., $10.03, $13.27, 48 hours, 18 inches, "premises owner";
  - three months, 60 days, 6 feet, 6,000 sq ft, $35, "Class A $150", "Specialty $50";
  - 365 days, $2,600, "Issued January 5", "Updated March 25", "Nov. 5, 2023", "April 21, 2023", "February 19, 2027", "Ordinance No. 13-2026", "April 25, 2026".
- **Relation and flags.** Every row is ADDS. The parents exist (`edu-habitability-operational-duties-co` and `edu-rent-tax-co` in CO.csv; the rest shared). No flags are proposed, and I agree.
- **Wording.** No research words in titles or bodies.
- **Reused paragraphs:**
  - The repair-notice paragraph is byte-identical to the one in `edu-property-maintenance-code-superior`. I read it against 38-12-503(2), (3)(a)(II), (3)(b)(I), (3)(e)(I), (4)(a)(II) and 505(4)(l), and it is correct.
  - The 38-12-103 sentence and the utility-transfer sentence are Montrose's VERIFIED wording.
- `check-local.py`: OK, both before and after the script on a scratch copy.

## Findings

**Totals:** 1 serious and 11 minor findings, plus observations. The apply script carries every fix.

### Serious

**s1. The contractor row lacks the state electrical and plumbing licensing paragraph.**
- **What the row says:** the town's homeowner permit is only for an owner-occupied primary residence.
- **What it leaves out:** state law separately takes rental property occupied or to be occupied by tenants out of the owner's electrical and plumbing licensing exemptions. Electrical work stays subject to inspection and licensing, except maintenance or repair of existing facilities (C.R.S. 12-115-116(2), (4)). Plumbing work stays subject to licensing, apart from the work 12-155-118(6) exempts for everyone (12-155-118(2), (6)). I read both sections whole.
- **Why it matters:** without the paragraph, a landlord could read "Ask the Building Division in writing before doing permitted work on the rental yourself" as leaving electrical or plumbing work open to them. It also never learns the state exemptions everyone has: faucets, toilets, water heaters and the other items 12-155-118(6)(a) lists.
- **Fix:** add the VERIFIED Evans paragraph word for word, with "town's" for "city's", before the penalty paragraph. Add a READ citation line for 12-115-116(2), (4) and 12-155-118(2), (6). The script checks that the copied text still matches the VERIFIED Evans row.

### Minor

- **m1. The penalty paragraph (7 rows) drops the order's scope and its age condition.**
  - Administrative Order 01-2026 says it is issued "regarding sentencing limits in municipal ordinance cases that have a possible jail sentence as a penalty", and that its guidelines apply "for any person 18 years of age or older".
  - The row gives "up to 364 days in the county jail and/or a fine not to exceed $2,650" without the scope. A landlord could read it as making any code violation, a snow citation for example, jailable.
  - **Fix:** "..., on sentencing limits in cases where jail is a possible penalty, says that section 1-4-6(B) ... states which violations can be punished by jail, and, for anyone 18 or older, that no sentence will exceed ...".
- **m2. The home rule record: the proposed-charter label, and Resolution No. 23-01's missing pages (notes and citation lines only).**
  - The Home Rule Charter page links dc-18769 as the "Proposed Home Rule Charter". Resolution No. 23-01 (OCR page 1) put an alternative "about the specific content of Section 2.08(1)" (compensation) to the voters, so the adopted text may differ there. Sections 6.08, 9.01, 9.02 and 16.01 are not affected.
  - The notes say Resolution No. 23-01 was "scanned, 4 pages read on the page images". The corpus keeps OCR of pages 1 and 2 only, and the raw scan was deleted for disk, so pages 3 and 4 can't be re-read.
  - There is dated proof the charter is in operation:
    - the December 2026 newsletter, on Council Members elected by district and sworn in "to the Town Council on Tuesday, Jan. 12, 2027";
    - the 2026 Election Results page's District 1 to 3 races. Districts are a charter feature (Resolution 23-01, Article 2), and a statutory town has a board of trustees.
  - **Fix:** a round-1 note in all 9 rows, and a note on the 7 charter citation lines. No body change.
- **m3. STR row: the tenant paragraph drops a condition and a consequence.**
  - The tenant needs a Special Event STR Permit of their own, not just the owner's affidavit.
  - The town's three Affidavits of Understanding are worded for "the legal owner(s)" to sign. Yet the Special Event page requires all three from every applicant, a renter included. A landlord asked for a permission affidavit may also be asked to swear to building code compliance, the CO detectors and smoke alarms, and the private-restrictions statement. The row should warn them.
  - **Fix:** "with a special event permit of their own and the owner's permission given by notarized affidavit (Short-Term Rentals page; Special Event STR Permits page). The town's three Affidavits of Understanding are written for the property's legal owner to sign, so a tenant's application may also need your sworn statements on building and fire codes, the detectors and private restrictions; read each before you sign it."
- **m4. Sales tax is stated as applying, which goes beyond the sources (the lodging title and an STR sentence).**
  - The lodging title says "on Top of Sales Tax", and the STR row says short stays "carry ... sales tax".
  - No town source says the state or town sales tax reaches a short-term rental of a house. The parent `edu-rent-tax-co` says that question "is not settled by the statute's words" (39-26-102(11) lists hotels, lodging houses, guesthouses and so on; read whole).
  - **Fix:** the lodging title becomes "... From January 1, 2027, and Sales Tax May Apply Too", and the STR sentence becomes "and may carry sales tax".
- **m5. Lodging row: the tax course leaves out one tax and one question.**
  - The Department of Revenue sentence names "state, town, RTD and county", but the page's Boulder County rate includes the Cultural District's 0.10%.
  - The page's collection statement rests on "As a statutory Town", and Erie is now home rule. The row's notes say so, but the body never turns that into a question for the town.
  - **Fix:** "... state, town, RTD, county and Cultural District taxes. The Sales & Use Taxes page gives the state's collection of the town's sales tax "As a statutory Town", and Erie has since become a home rule town, so also ask the town in writing whether its sales tax on your stays is still paid to the state."
- **m6. Utility title: "Only" goes beyond the page.** The page says accounts "are being kept in the property owner's name" and that tenants "can be added to the account as additional contacts". **Fix:** "With Tenants Added as Additional Contacts".
- **m7. Utility shut-off: "by 10 a.m. on the stated day" isn't the page's (question 4).**
  - The page never says the door hanger states a day. Its worked example has the door hanger on "the Tuesday a month later" and shut-off "on Thursday starting just after 10 a.m." if the amount isn't paid in full, or a payment plan made, by 10 a.m. Thursday.
  - **Fix:** follow the example. Every other step is kept: the one-day grace, 1% of the unpaid amount, one full month, the payment-plan alternative, $40 for disconnection and reconnection, and the hours.
- **m8. Utility LEAD line: name 8-1-18.** The Utility Billing page links section 8-1-18 for late payment penalties ("See the Town's Municipal Code for all legal details"). **Fix:** name it on the utility chapter LEAD line, and add it to needs-taylor item 67's Municode list at wrap-up.
- **m9. Property maintenance row: the Code Enforcement page's process is applied to the IPMC.**
  - The page's notice, abatement and summons steps sit under the Police Department's enforcement of Title 5 and Title 6.
  - The same page sends building and zoning to the Planning Division's Code Inspector. How the IPMC itself is enforced is unread.
  - **Fix:** "The town's Code Enforcement page, which covers the Police Department's enforcement of Titles 5 and 6 of the town's code (building and zoning matters go to the Planning Division's Code Inspector), says a notice of violation is ...".
- **m10. Vehicles: the title and the course drop the page's exceptions.**
  - The title's "Owned by the Occupant" drops "or the occupant's immediate family".
  - "No Commercial Vehicles Parked at a Home" drops "except while loading or unloading", and the course ("don't consent to ... being parked at a home") drops it too.
  - **Fix:** the title becomes "... Owned by the Occupant or Their Family, and No Commercial Vehicles Parked at a Home Except While Loading or Unloading", and the course adds "except while loading or unloading".
- **m11. Pets: the lease course cuts conditions, and an exception is missing.**
  - The course drops the license conditions: a dog "over six months of age", licensed "within 30 days after it is brought into the Town". It drops "under the control of a competent person" and the 15-foot limit from the leash rule. It also allows "chickens" where the Chicken License page permits "backyard chicken hens".
  - The page's exception that "The only public place a dog can be off-leash is the Boneyard at Reliance Park" is missing.
  - **Fix:** add the Boneyard sentence, and reword the course with every condition and "only hens".

### Observations (no change)

- **o1.** The weeds row's citation line cites 31-15-401(1)(d)(I) (weed assessments and liens), but the body states only the page's lien. That is harmless; the line records what was read.
- **o2.** 13-10-103 says "home rule city", and the rows say "home rule town". Article XX covers towns, and Superior r1's o4 settled the same point. No change.
- **o3.** The contractor row gives the insurance certificate but not the page's $1,000,000 general liability minimum or its 10-day cancellation endorsement. Those bind the contractor, so their absence doesn't mislead a landlord. The Sales & Use Taxes page's 3.5% town use tax deposit at permit (plus 1.185% in Boulder County) is also left out. A landlord pays it through the permit in any case. Either could be added after chapter 4-5 is read.
- **o4.** The contractor page's own checklist still says "ICC passing exam results (Class A only currently)", while the Exam Requirements tab and the eTRAKiT page say Class A, B and C. The body follows the latter, and the notes record the conflict. Agreed.
- **o5.** There is no penalty paragraph in the lodging and utility rows. Agreed: the lodging tax's penalties are unread, and the utility pages give fees, not penalties.
- **o6.** The utility-transfer sentence ("letting service be cut off is treated as removing the tenant") is Montrose's VERIFIED wording, and its parent row carries the willfulness test of 38-12-510(1), which I read whole. No change.
- **o7.** The process note's background OCR (against the foreground-only rule) is recorded in the log. Nothing in the rows rests on the two marijuana scans.

## The drafter's 6 questions

1. **Home rule without the certification: keep "home rule" and the court-of-record limits.**
   - The page says the charter "was approved by voters on Nov. 7, 2023", and 16.01 makes it effective on certification.
   - There is dated proof the charter is in operation (m2): the December 2026 newsletter's Council Members by district, sworn in "to the Town Council", and the 2026 district races. Districts and a Town Council are charter features; a statutory town has trustees.
   - The court's own signed order (February 25, 2026) uses 364 days in jail, which a court not of record can't impose (13-10-113(1.5), read whole).
   - The tax page's "As a statutory Town" is stale, and m5 turns it into a question for the town.
   - **How to write it:** as the paragraph does now, with no certification date.
2. **The STR pages while Ordinance No. 035-2026 is unread.**
   - Stating them is right: each rule is attributed to its page, the definition is given whole, and the row says to check the ordinance. But the row can't close on them.
   - The renter route had every page condition but one: a designated period, the owner's notarized affidavit, the shared requirements, revocation on the first conviction, and the $200 fee were all there. The tenant's own special event permit was missing, along with the owner-worded affidavits (m3).
3. **The 30-day lodging stay.** Treating exactly 30 days as taxed is the right cautious course. It holds for the stricter reading (the ballot's "thirty days or less"). It also fits the state rule: 39-26-704(3) exempts only a permanent resident with a written agreement for at least 30 consecutive days, so "written leases of more than 30 days" satisfies both.
4. **The shut-off steps.**
   - All the steps are there except the timing after the door hanger, which isn't the page's (m7).
   - "Water is a lienable asset" is given only as the page's statement, in quotes and attributed. Agreed.
5. **The undated codes list.** Keep the row. Its title and body say only that the town "lists" the code, with no adoption date, and its weight is the state repair-notice paragraph. Under the closing test it can't close until Title 9, chapter 1 or Ordinance No. 12-2026 is read. m9 limits the Code Enforcement sentence to what the page covers.
6. **May/must and and/or.**
   - No may/must or and/or flip was found. The "owner and/or occupant", "citation and/or fine" and "fine and/or jail" wording is the sources' own.
   - Page advice is stated as advice throughout: the HOA check, snow onto the yard, "advised" permits.
   - Two exceptions were dropped (m10, m11), conditions were cut (m3, m11), and the "Only" in a title goes beyond its source (m6).

## The penalty paragraph

I checked it against charter 6.08 ("Penalties for the violation of Town ordinances shall be established by ordinance"), 9.01(3) and 9.02(1) ("shall be a qualified Municipal Court of record"), Administrative Order 01-2026, and 13-10-102(3), 13-10-103 and 13-10-113, all read whole. It is correct apart from m1:
- 13-10-113(1): up to 364 days, up to $2,650, adjusted for inflation each January 1.
- 13-10-113(1.5), as amended in 2026: no jail, and at most $300, in a court not of record. The paragraph rightly leaves this out for a court of record.
- 13-10-113(2): the judge may not exceed the limits set by ordinance, which fits "the town's own penalty sections set the penalty".
- 13-10-103: home rule supersession, except (1.5).

## The contractor row

I checked it against the Contractor Licensing page (all tabs), the Apply for Building Permits page's Homeowner as Contractor tab, and 12-115-116 and 12-155-118 read whole.
- **The town part is right:** scope, classes, fees, ICC exam, certificate holder, business license, radon permit, and the homeowner permit (owner-occupied primary residence; ADUs excluded; town-licensed subcontractors).
- **What it lacked:** the state licensing paragraph (s1).

## Closing test, row by row

None of the 9 rows can close after this round. Every rule rests on undated town pages, or on a draft ballot and a newsletter, and the code (Municode) and ordinances (Laserfiche) are unread. All of that is needs-taylor item 67.

| Row | Could close after round 1 fixes? | Waits on (item 67) |
|---|---|---|
| `edu-short-term-rental-erie` | No | Ordinance No. 035-2026 or its codified Title 10 sections (permit, renter route, penalties, effective date); the affidavits carry no printed date |
| `edu-lodging-tax-erie` | No | the lodging tax ordinance or remittance procedure; the ballot is a draft, and the newsletter isn't an ordinance. The vote itself rests on a dated page (official as of November 25, 2026) |
| `edu-utility-billing-erie` | No | the utility chapter, 8-1-18 included (shut-off, late fee, lien) |
| `edu-property-maintenance-code-erie` | No | Title 9, chapter 1, and Ordinance No. 12-2026 (the IPMC adoption, amendments, enforcement) |
| `edu-sidewalk-snow-erie` | No | 6-10-7 (whom it names, exceptions, penalty) |
| `edu-weeds-waste-erie` | No | 6-13-3, 6-12-1, 6-12-7, 5-1-4 |
| `edu-inoperable-vehicles-erie` | No | 6-11-17, 6-11-1 (definitions, exceptions) |
| `edu-pets-erie` | No | chapter 6-7, the UDC chicken provision, and the fee resolution ($25) |
| `edu-contractor-license-erie` | No | chapter 4-5 (homeowner exemption, term, penalties); the state paragraph itself can close (statutes read whole) |

The penalty paragraph itself stands on dated, signed sources:
- the commission-certified charter, with the dated proof of operation in m2;
- the court's signed order of February 25, 2026;
- 13-10-103 and 13-10-113, read whole.

A charter amendment at the 2024 or 2025 elections can't be ruled out (there was no 2026 question), and 1-4-6 is unread, so it too waits on item 67.

## Last-edited passages for the rule 80 read (after applying)

- **Penalty paragraph, 7 rows (STR, property maintenance, snow, weeds, vehicles, pets, contractor):** "..., on sentencing limits in cases where jail is a possible penalty, ... and, for anyone 18 or older, that no sentence will exceed". Read against Administrative Order 01-2026: its first paragraph, and "for any person 18 years of age or older".
- **STR:**
  - the "**Your tenant.**" sentences: the own permit and the owner-worded affidavits (Short-Term Rentals page; Special Event page, Application Requirements; dc-25150 to 25152);
  - "may carry sales tax" (39-26-102(11); `edu-rent-tax-co`).
- **Lodging:**
  - the title;
  - the Department of Revenue sentence and the new sentence about the statutory-town line (Sales & Use Taxes page).
- **Utility:**
  - the title (Landlord & Tenant Accounts page);
  - the shut-off sentence (Utility Billing page, Water Shut-Off Procedures);
  - the utility chapter LEAD line (8-1-18).
- **Property maintenance:** the Code Enforcement sentence (Code Enforcement page: Report Code Violations, and Building and Zoning).
- **Vehicles:** the title, and the course's "except while loading or unloading" (Code Enforcement page, Vehicles).
- **Pets:** the Boneyard sentence and the lease course sentence (Animal Services page; Chicken License page).
- **Contractor:** the state licensing paragraph (12-115-116(2), (4); 12-155-118(2), (6), (6)(a)), and its new citation line.
- **Notes and citation notes:** the round-1 note in all 9 rows, and the 7 charter citation lines.

## Apply script

`/tmp/claude-1000/s/073765674145/scratchpad/er2/tools/apply-erie-r1.py`

```
python3 -I /tmp/claude-1000/s/073765674145/scratchpad/er2/tools/apply-erie-r1.py --dry-run
python3 -I /tmp/claude-1000/s/073765674145/scratchpad/er2/tools/apply-erie-r1.py
```

**What it changes:**
- `local-clauses-CO.csv` (LF): 28 field edits in the 9 Erie rows, found by id. These are titles, bodies, and appended notes.
- `citations-local-CO.csv` (CRLF): 8 lines replaced (7 charter lines and the utility LEAD line) and 1 line inserted (the contractor statutes, after the Radon line).

**Byte-exactness:** every other byte of both files is kept, including each file's own line endings. Status and last_checked are never touched.

**Options:** `--dry-run`, and `--root REPO` (a folder holding `lease-clause-library/local/`). Any other argument is refused.

**It refuses, writing nothing, if:**
- a row or line isn't found exactly once;
- an old text isn't found exactly once;
- the round-1 note is already present;
- the copied Evans text no longer matches the VERIFIED row;
- any other field would change;
- a file changed during the run.

**Tested on a scratch copy** of the two CSVs plus `places-`, `topics-` and `subjects-CO.csv`:
- the dry run, the real run, a refused second run and a refused unknown argument;
- `check-local.py` OK before and after;
- only the 9 Erie rows and 8 Erie citation lines differ, plus the 1 inserted line;
- CRLF and LF are kept, with no bare LF in the citations file and no CR in the clauses file;
- the quotes are still found, with the same single in-place miss (the linked snow sentence).
