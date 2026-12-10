# Check round 1: Sterling city (0873935), 2026-12-10

Independent check (SOP rule 80, round 1 of at most 3) of the 10 rows ending `-sterling` in `local-clauses-CO.csv` and their 78 lines in `citations-local-CO.csv`, drafted 2026-12-10 (decision log, "Sterling city: drafting (2026-12-10)").

## Summary
- **Result:** 1 serious, 5 minor. Fixes are in the apply script below (19 field edits in 6 rows, 2 citation lines edited, 1 citation line added).
- **Status:** every row stays NEEDS_REVIEW and inactive; status and last_checked are left alone.
- **Could close after this round's fixes:** only the short-term rental row (after s1). The other 9 wait on the Sterling Municipal Code on Municode (needs-taylor item 56), or on Resolution 4-2-12 for watering. Table below.

## What was read
- `docs/local-law.md`; the drafting section and its six questions; the repair-notice targeted fix section; today's Cañon City, Federal Heights, Louisville, Montrose and Alamosa reports for the recurring faults and the closing test.
- **City sources, read whole** (`~/local-corpus-build/CO/sterling/txt/`): Permits and Licenses, Code Enforcement, Sanitation, Water and Sewage, Watering Restrictions, Open Burning, Utility Billing FAQs, Planning and Zoning, Engineering, Barking Dog (police), Municipal Court, Streets and Sidewalks, About pages; the newsletter sections the rows use (April yard maintenance, May chickens and watering days, June quick guide, July contractor licenses, September sanitation, October snow and recycling), read as flowed text.
- **Council records:** the January 27, 2026 packet (items 8-C and 8-D whole, and the January 13 minutes in it); the October 13 packet (Ordinance No. 11 memo and text whole); the November 10 packet (second-reading memo; the ordinance text isn't in it); the November 24 packet (the November 10 minutes, item 9-A whole); the June 9, July 14 and July 28 agendas for Ordinance No. 7.
- **Saved 2026 C.R.S., read whole:** 12-115-116; 12-155-118; 13-10-103; 13-10-113; 31-15-401(1)(c), (d); 38-12-103(1); 38-12-503(1) to (6) (the rest scanned).
- **Parents** (from `library.py join`): `landlord-maintenance`, `snow-removal`, `landscaping-irrigation`, `edu-nuisance-co`, `pet-policy`, `edu-no-recycling-notice-rule-co`, `edu-fire-code-standard-co`, `edu-municipal-utility-lien-co`, `no-sublet-assign`, `edu-no-utility-transfer-cutoff-rule-co`.
- **Logan County's VERIFIED rows (08075).**

## Corpus and hashes
- **103 raw files** on disk: every SHA-256 matches both SOURCES.txt and MANIFEST.sha256.
- **56 deleted PDFs** (the council and Planning Commission files): every hash in `derived/deleted-large-files.sha256` matches its SOURCES.txt line. All 56 are marked "DELETED (disk; text kept)", none is left in raw/, and each has its text in txt/.
- MANIFEST.sha256 was written after the deletion, so it lists `derived/deleted-large-files.sha256` (its hash matches), not the deleted PDFs one by one. That's consistent; no finding.
- The January 27 minutes text is empty (an image-only scan), as the log says.

## Quote check (own tool, `tools/qc.py`, `python3 -I`)
- **Method:** lowercase alphanumerics, every double-quoted passage of 4 or more characters in the 10 titles and bodies, against txt/, ocr/ and the saved C.R.S. titles 12, 13, 31 and 38.
- **Live rows:** 72 quotes, 72 found.
- **After the fixes** (scratch copy): 75 quotes, 75 found.
- **Planted:** 15 near-miss negatives, all absent (two animals for three; four chickens; 12 hours; 10 inches; "any residence"; 10 days; 20 mph; 365 days; "are not responsible"; "and by door hanger"; $1,000; 180 days in jail; Class II "single family and duplex"; $150 with a flow restrictor; 11 dandelions). 4 planted positives, all found.
- **Paraphrases** were read against their sources row by row (below).

## Serious

### s1. Short-term rental row: the title states a council approval no read source shows
- **The title:** "Short-Term Rentals: The City Council Has Approved Them as Conditional Uses, With a Two-Year Review".
- **What the sources show:** the January 27, 2026 packet shows two applications set for public hearing, each "recommended the approval" by the Planning Commission, with motions "set forth for Council's consideration". The vote is in the January 27 minutes, an image-only scan that wasn't OCR'd, and the February 10 packet wasn't fetched. The drafter's notes say so, and the body is careful ("the proposed condition").
- **The fault:** the title asserts the outcome, and it generalizes from two applications to short-term rentals as a class.
- **Also:** the body's "If you approve one, keep to its conditions" should say the city approves it.
- **Fix:**
  - Title: "Short-Term Rentals: The City Has Treated Them as Conditional Uses, Heard by the Planning Commission and the City Council".
  - Body: "If the city approves one, keep to its conditions, including any review date."
  - Notes record both changes.

## Minor

### m1. Snow row: a city page naming who must clear was missed
- **The missed paragraph:** the Streets and Sidewalks page's Snow Removal paragraph says "The City of Sterling Snow Removal Ordinance (Sec. 17-22) requires that all snow and ice hazards must be removed from public sidewalks within a 24-hour period. This is the responsibility of the occupants, owners and managers of the adjacent property."
- **Why it matters:** the row's notes say who must clear "is unread". This page answers it, as the city states it. The page also doesn't say when the 24 hours start; the newsletter counts from "after a snowfall ends".
- **The course still holds.** Treating the clearing as the owner's duty is right, and is now stronger. But the landlord should know the city's statement names the occupant too.
- **Fix:**
  - A paragraph after the newsletter bullets quoting the page, with the start-time sentence.
  - "The city names owners and managers as well as occupants and bills its cost to the owner, so treat the clearing as your duty".
  - The notes sentence replaced, and a check-round sentence added.
  - A new READ citation line for the page (NEEDS_REVIEW, 2026-12-10).
- **Closing:** both statements are paraphrases of unread Sec. 17-22, so the row still waits on the code.

### m2. Contractor row: a cut definition, two permit items left out, a cite narrower than the claim
- **Zoning compliance permits:** the page limits these: "(required for the establishment of a new conforming use in an existing commercial structure.)". The row lists them among permits with no limit, which suggests a rental needs one. Fix: keep the page's limit.
- **Framing and drywall:** the June 2026 quick guide lists both under "Permit Required". The row takes the guide's no-permit list but not these, and drywall is a common rental repair (Louisville round 2 m2's pattern). Fix: "The June 2026 quick guide also lists framing and drywall as needing a permit, and painting, ...".
- **The plumbing cite:** "apart from the work the plumbing law exempts for everyone" covers 12-155-118(6)(a)(I) as well as (II). The cite is "(6)(a)(II)", in the body and on the citation line. Fix: "(6)(a)" in both, with a citation-line note.

### m3. Pets row: a "should" stated as a rule, a dropped condition, and Ordinance No. 7
- **Feed:** the May newsletter says "Feed should be stored in sealed containers to avoid attracting pests." The row folds it into a "must" bullet ("with feed stored in sealed containers"). Fix: quote it.
- **Sec. 4-44(e):** a second-offense citation without a warning also needs "two (2) persons from separate households [who] have signed complaints and are willing to testify". The row drops that condition. Fix: "again if two people from separate households have signed complaints and are willing to testify".
- **Ordinance No. 7, Series of 2026 (question 3):** it amends section 703 "to add a category for Shipping Containers" (June 9 and July 14 agendas).
  - Its text isn't saved: the June 9 packet wasn't fetched, and the July 14 packet was over the size cap.
  - Its adoption is in the July 14 minutes, a scan.
  - Adding a category can renumber 703's subsections, so 703.2's number and wording after it can't be confirmed.
  - The body's "as the Code Enforcement page prints it" is true, so no body change.
  - Fix: the notes and the 703.2 LEAD line record it.

### m4. Trash row: a definition cut, a request stated as a duty
- **Daycare:** the page's "Home-based and intermediate daycare uses" became "home daycare uses". Fix: restore it.
- **Returning the rollout:** the page makes placing and cleaning the rollout the owner's or occupant's responsibility, but only asks "Please return empty container to private property as soon as possible." The row puts all three in one duty sentence. Fix: "The property owner or occupant is responsible for placing the rollout at the curb and for cleaning it, and the page asks that it be returned to private property as soon as possible after it's emptied."

### m5. Watering row: an inference beyond the page
- **The phrase:** "a flow restrictor goes on the property's water line whoever is at fault". The page says only "the possibility of having a flow restrictor installed on the water line".
- **Fix:** "a flow restrictor would go on the property's water line."

## The drafter's six questions
1. **Contractor reach.** "hire a contractor licensed by the city for work on the rental, or get Public Works' written answer" is a fair cautious course.
   - The page ties the license to "work" generally. The July 2026 newsletter (dated) repeats that sentence and the primary-residence exemption, and the June guide's rental rule has no limit in its own words, though it sits under "Do You Need a Permit?".
   - The row says the pages don't list which work counts. The owner exemption is read as printed.
   - The state paragraph rightly says 12-115-116 and 12-155-118 are exemptions from state licensing only. The rental carve-outs in 12-115-116(2), (4) and 12-155-118(2) are kept, as is the (4) maintenance-or-repair exception.
   - 12-115-116(12) (no city licensing of state-licensed electrical contractors beyond no-fee registration) is the contractor's question, not the landlord's, as Louisville round 2 held. No finding.
2. **Snow and weeds.**
   - Stating a newsletter's summary is acceptable for a NEEDS_REVIEW row when attributed. It can't close a row (closing test below).
   - "So a repeat within 180 days may bring no new notice" is a fair reading of "That notice remains valid for 180 days from the issue date for repeat violations of the same nuisance conditions", hedged with "may".
   - "owner or resident" is kept as "or", so the landlord may never see the notice. The course (ask the tenant to pass it on) answers that.
   - The newsletter lists "Treat Ice" among its reminders of the snow laws. The row keeps it as the newsletter's list item, not a quoted rule. No finding.
3. **703.2 after Ordinance 7 of 2026:** can't be confirmed (m3).
4. **Open burning.**
   - The course is the right stricter reading, and not too wide. "There is no burning of any kind on Red Flag days or sustained winds over 15 mph" has no exception on its face, so gas is covered.
   - On other days only "commercial fire pits 20 feet from structures" and a city permit are named, so a backyard fire pit or chiminea waits on the Fire Department. Exempt burns are "still subject to Fire district and Municipal fire rules".
   - The row doesn't extend the ban to an ordinary-day charcoal grill, which the page doesn't settle.
   - No penalty paragraph is right: the page cites no city section.
5. **"Conditional uses" with the vote unread.**
   - The packet supports "has handled short-term rentals as conditional uses" (both were before council as conditional use applications under Section 502). It doesn't support "Approved" (s1).
   - The Planning and Zoning page's definition and its "you will need to seek approval from the Planning Commission" are quoted right; the row notes the definition names council approval too.
6. **May/must, and/or.** Checked in every row. Found: should → must (m3); please → duty (m4); a dropped condition (m3, 4-44(e)); an added inference (m5).
   - Kept right: "or more" dandelions; "include, but are not limited to"; 703.2's "generally kept within a dwelling" and "in any one (1) dwelling"; 4-44(c)'s one-witness exception and (f) as printed; the "or" in "owner or resident" and "owner or occupant"; "landowner or renter or both"; "The legal owner of the residence, or the rental company"; 714's "except as may otherwise be specifically permitted"; the use tax's one-half-of-value alternative; "Under special circumstances, a city permit can be issued".

## Other checks
- **Penalty paragraph (6 rows), against Ordinance No. 11 and the November 24 packet.**
  - The October 13 packet prints the text whole: "Notwithstanding any other provision of this Code, the maximum penalty for any violation of a municipal criminal offense shall automatically reflect and be capped by the state statutory penalty structure for comparable or identical misdemeanors and petty offenses ...". It also has the recital "the City of Sterling is a home rule municipality" and "in full force and effect ten days after its passage".
  - The November 24 packet's November 10 minutes: item 9-A, second reading, "Motion passed (7-0)". The row's wording holds.
  - 13-10-113(1)(a), (b) and (1.5), and 13-10-103 (which lists (1.5) and not (1) as beyond a home rule city's reach), are read right.
  - The court page's figures are quoted as printed. The page opens "Under Colorado law,"; leaving it out changes nothing.
  - "The city's own penalty sections set the penalty" is general but not wrong (12-23 sends chapter 12 to 2-243; the other chapters' sections are unread).
  - No row gives a city figure as if the code set it.
- **Trash row's parent.**
  - `edu-no-recycling-notice-rule-co` is the parent 30 local trash rows use. It says trash capacity is a habitability duty and that local rules are where recycling duties come from.
  - "enough exterior trash containers in good repair" matches it.
  - No recycling duty was found ("coming soon" only), so no flag. Right.
- **Utility row against 38-12-103(1)(b)(II) and the parent.**
  - (II) is "Nonpayment of utility charges", its own ground, with no lease-listing condition (that's (III)).
  - "so say in the lease which city charges the tenant pays" is advice and consistent with the parent's cautious course.
  - The lien and transfer pointers match `edu-municipal-utility-lien-co` and `edu-no-utility-transfer-cutoff-rule-co`.
  - The shut-off, promissory note and budget billing sentences match the Water and Sewer page and the FAQs.
- **Entry paragraph (contractor row):**
  - Matches 38-12-503(2)(a), (6)(a)(III), (6)(b)(I)-(III).
  - Both (2)(a) conditions are covered.
  - Both no-notice exceptions are on the notice, not the denial.
  - (6)(b)(II)'s "Except as provided in subsection (6)(a)(III)" is kept as "Except in those two cases".
  - "The landlord must then propose and the tenant may accept or propose" is kept.
  - No row states a local notice as covering only uninhabitable conditions, so the repair-notice fix doesn't reach these rows.
- **12-115-116 / 12-155-118:** read whole. Apart from the cite (m2), the state paragraph matches the VERIFIED Englewood and Greenwood Village pattern.
- **Nuisance row:** the eleven list items and the process steps match the Code Enforcement page; the refuse paragraph matches the Permits page.
- **31-15-401(1)(c) paragraph** (snow, weeds, nuisances) is the VERIFIED Montrose wording and matches the clause.
- **Parents' clause text:** the snow and landscaping clause sentences match `snow-removal` and `landscaping-irrigation`.
- **Titles:** none names a jurisdiction or says "(Optional)". Apart from s1, none is wider than its source.
- **Research wording:** none in a title or body. The notes carry it.
- **Logan County overlap:**
  - The county's dog and open-fire ordinances reach only a town that elects them. No Sterling adoption (or fire restriction) appears in the saved records.
  - The septic row is true inside the city.
  - The lodging row says "Sterling omitted".
  - The drafter's overlap note holds.
- **Rules the drafter might have missed** (rental registration, occupancy, offenders, recycling, property maintenance): searched over txt/. Nothing besides m1.
  - The sex offender page is registry access only.
  - "household" hits are the trash and barking pages.
  - Smoke and CO pages are advice.
  - No occupancy cap or rental license appears.
  - The curb, gutter and sidewalk program (owner contracts, 60 days) is a voluntary program, not a rental rule.
- **Citation lines:**
  - All 78 have 10 fields, CRLF, jurisdiction 0873935, NEEDS_REVIEW, 2026-12-10.
  - Each READ note matches its source.
  - Each LEAD names Municode or the unposted item.
  - No line claims VERIFIED.

## Can a row close? (the Montrose round 3 / Cañon City round 2 test)
**The test:** a row can be VERIFIED with its code unread only if every rule it states rests on one of these, with the gap stated as residual risk:
- code printed whole in a dated city document;
- the city's own dated instrument (an ordinance, form, fee resolution, minutes).

A newsletter's or an undated page's summary of an unread section doesn't close a row.

| Row | Could close? | What it waits on |
|---|---|---|
| `edu-short-term-rental-sterling` | **Yes, after s1** (rule 80 read and the spot-check) | It states no zoning rule of its own. The process (Section 502, Planning Commission then Council, published notice) comes from the dated January 27, 2026 packet. The course is advice. The 2026 ordinance list (1 to 16) has none on short-term rentals. Residual risk to state in the notes: Appendix A 402 and 502 unread; the January 27 vote unread; no lodging tax found. |
| `edu-contractor-license-sterling` | No | The license rule and owner exemption are a page and newsletter statement of unread code. The application and checklist were pulled. Waits on the contractor licensing chapter and the building code adoption (item 56). |
| `edu-sidewalk-snow-sterling` | No | Newsletter and Streets page paraphrases of Sec. 17-22 and 21-26 (item 56). |
| `edu-weeds-yards-sterling` | No | The newsletter's paraphrase of Sec. 11-20; the abatement steps from an undated page (chapter 11, item 56). |
| `edu-nuisances-sterling` | No | The undated page's list of chapter 11 (item 56). |
| `edu-pets-chickens-sterling` | No | 703.2 and 4-44 are printed whole, but on undated pages, and 703 was amended by Ordinance 7 of 2026 (unread). Chickens rest on the newsletter. Waits on Appendix A 703 and 714 as codified, chapter 4 and the chicken sections (item 56). |
| `edu-trash-service-sterling` | No | The undated Sanitation page's description of chapter 16 (item 56). |
| `edu-watering-days-sterling` | No | The undated page's statement of Resolution 4-2-12. The dated May newsletter confirms only the days. Waits on the resolution (not posted) or the code section behind it. |
| `edu-open-burning-sterling` | No | The undated Fire Department page cites no section. Waits on the fire code adoption and any open burning section (item 56). |
| `edu-utility-billing-sterling` | No | The undated Water and Sewer page and FAQs. Waits on chapter 21 (Sec. 21-26, shut-off, lien) (item 56). The state-law sentences hold. |

**For item 56:** add Ordinance No. 7, Series of 2026 (text and adoption), or section 703 as codified. Off Municode, the July 14 minutes (scan) or the July 28 packet would show adoption.

## Rule 80: passages the apply script edits (read against their sources next round)
- **`edu-short-term-rental-sterling`:**
  - the title;
  - the sentence "If the city approves one, ...";
  - the notes' check-round sentence.
- **`edu-sidewalk-snow-sterling`:**
  - the new Streets and Sidewalks paragraph (against `txt/departments__public_works__streets_and_sidewalks.php.txt`, line 115);
  - "The city names owners and managers as well as occupants and bills its cost to the owner";
  - the replaced notes sentence on Sec. 17-22;
  - the notes' check-round sentence.
- **`edu-contractor-license-sterling`:**
  - the permits sentence from "excavations in the city right-of-way and mechanical work ..." through "... existing commercial structure;";
  - "The June 2026 quick guide also lists framing and drywall as needing a permit";
  - "12-155-118(2), (6)(a))";
  - the notes' check-round sentence.
- **`edu-pets-chickens-sterling`:**
  - the coop and feed bullet;
  - the 4-44(e) clause "again if two people ...";
  - the notes' check-round sentence (Ordinance No. 7).
- **`edu-trash-service-sterling`:**
  - "home occupation, home-based and intermediate daycare uses of them";
  - the rollout sentence;
  - the notes' check-round sentence.
- **`edu-watering-days-sterling`:**
  - "a flow restrictor would go on the property's water line.";
  - the notes' check-round sentence.
- **Citation lines:**
  - the C.R.S. 12-115-116 / 12-155-118 line (citation and notes);
  - the Appendix A 703.2 and 714 LEAD line (notes);
  - the new Streets and Sidewalks READ line.
- **Not changed:**
  - status, last_checked, is_active, ids, topic keys and parents;
  - the nuisance, weeds, open burning and utility rows;
  - the other 75 citation lines.

## Apply script
- **Location:** `/tmp/claude-1000/s/073765674145/scratchpad/st1/tools/apply-sterling-r1.py`. The quote check is `tools/qc.py` in the same folder.
- **Usage:** `python3 -I /tmp/claude-1000/s/073765674145/scratchpad/st1/tools/apply-sterling-r1.py [--dry-run] [--root DIR]`.
  - The default root is the repository.
  - Any other argument is refused.
- **What it does:**
  - 19 field edits by row id in `local-clauses-CO.csv` (LF);
  - 2 whole-line edits and 1 inserted line in `citations-local-CO.csv` (CRLF).
- **Safeguards:**
  - Each old text must occur exactly once in its field (or once as a whole line), or nothing is written.
  - It checks the row widths (20 and 10).
  - It refuses to write if a file changed while it ran.
- **Tested on a scratch copy:**
  - dry run, then apply;
  - a second run refused (old text not found);
  - `check-local.py` OK;
  - only the 6 named rows and 3 citation lines differ;
  - status and last_checked unchanged;
  - no CR in local-clauses, no bare LF in citations.
- **Live:** a dry run against the live files passes.
