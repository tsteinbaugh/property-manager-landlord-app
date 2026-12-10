# [Local law] Check round 3: Sterling city (0873935), 2026-12-10

Independent check (SOP rule 80, round 3 of at most 3, the last) of the 10 rows ending `-sterling` in `local-clauses-CO.csv` and their 79 lines in `citations-local-CO.csv`, as they stand after round 2's fixes ("Sterling city: round 2 applied"). Checker: a fresh Claude Code agent, read-only on the repo apart from this report; nothing fetched from the web; status and last_checked not touched.

## Summary
- **Result:** 0 serious, 3 minor. **Not clean, narrowly:** m1 widens what the short-term rental row tells a landlord to ask (city sales tax and a sales tax license, not only a lodging tax). m2 and m3 are notes and citation lines only.
- **Round 2's edits:** all hold as applied (below).
- **Fixes:** `apply-sterling-r3.py` makes 3 field edits in 2 rows (1 body sentence, 2 notes), edits 1 citation line and inserts 3.
- **`edu-short-term-rental-sterling` can be VERIFIED** once m1 and m2 are applied and Claude Code's rule 80 read matches. The changed sentence is a course (ask in writing), not a rule.
- **The other nine stay NEEDS_REVIEW** on needs-taylor item 56 (table at the end).

## What was read
- `docs/local-law.md`; the log sections "Sterling city: drafting", "round 1 applied" and "round 2 applied"; rounds 1 and 2's reports; Cañon City's round 3 report and log section (the closing test: dated city documents or statutes read whole, the gap stated as residual risk).
- **City sources** in `~/local-corpus-build/CO/sterling/txt/`:
  - the January 27, 2026 agenda (lines 25-50) and packet items 8-C and 8-D, whole;
  - the Planning and Zoning, Engineering, Finance Sales & Use Tax, Code Enforcement, Permits and Licenses, Sanitation, Water and Sewer, Utility Billing FAQs, Watering Restrictions, Open Burning and Barking Dog pages;
  - the agendas-and-minutes listing page (the Planning Commission block);
  - the April (weeds) and June (quick guide) 2026 newsletters, as flowed text;
  - the October 13 packet (Ordinance No. 11) and the November 24 packet: the November 10 minutes (item 9-A, the roll call), and new this round, Ordinances No. 15 and 16 of 2026 (sales and use tax, first reading);
  - the December 8 agenda (Ordinances 13 and 14 on second reading; 15 and 16 are not on it).
- **Resolution No. 11-14-24**, on the page images (PDF pages 7, 8, 9 and 15, rendered at 70-80 dpi in scratch, deleted; no OCR beyond the existing pages 1-2 file):
  - page 7: "SECTION III. PUBLIC WORKS ... 5-1. et seq. Buildings and building regulations";
  - page 8: "9-59 Classes of Contractors; fees", Class I $100.00, II $75.00, III $50.00, IV $50.00, V $100.00, and the own-commercial-building sentence;
  - page 9: "Appendix A. Zoning ... 504 Conditional Use $115.00";
  - the last page (printed 16): "Adopted this 12th day of November, 2024", Mayor Pro Tem;
  - OCR of pages 1-2: effective January 1, 2025, "continue in effect until changed by subsequent resolution". No 2026 agenda shows a later general fee resolution.
- **Statutes**, read whole in the saved 2026 C.R.S.: 12-115-116; 12-155-118 ((1), (2), (6)); 13-10-103; 13-10-113; 38-12-503 ((1), (2), (6)).
- **Parents and pointers** (from `library.py join`, scratch copy deleted): `no-sublet-assign` and `edu-rent-tax-co` (VERIFIED, active).

## Corpus and quote check (own tool, `st3/tools/qc3.py`, `python3 -I`)
- **Method:** lowercase alphanumerics; every double-quoted passage of 4 or more characters in the 10 titles and bodies, against txt/, ocr/ and the saved C.R.S. titles 12, 13, 31 and 38.
- **Live rows:** 75 quotes, 75 found. **After this round's fixes** (scratch copy): 75 of 75 (the fix adds no new quote; "Lodging tax funds" is kept).
- **Planted near-misses:** 24, all absent (`st3/tools/planted.tsv`), among them:
  - "use as a short-term rental dwelling";
  - the Planning Commission "recommended the denial", and a January 17 meeting;
  - a "one (1) year review", and review "returned to the City Council";
  - "Section 504" for 502, and "may be acted upon";
  - the City Council and Planning Commission swapped in the Section 502 sentence;
  - "any zone district", and "approval of the Board of Adjustment";
  - "seek approval from the City Council", and "Lodging tax funds must be used";
  - "the Council approved the conditional use", and "503 Conditional Use $115.00";
  - Class II at $100.00, and "rental, and non-primary";
  - the rental case dropped from the contractor rule, 90-day expiry and sheds over 200 sq. ft.;
  - "capped by the municipal penalty structure", "$2,650.00" as the court's fine, and "364 days in jail" as the court's;
  - 48 hours' entry notice, and a home rule date of 1950.
- **Planted positives:** 6, all found, including Ordinance 15's "the furnishing of certain services, as specified in section 19-120" and Ordinance 16's "three-percent use tax".
- **Method limits stated:**
  - the normalizer drops hyphens, so "short term" and "short-term" can't be told apart (read by eye: the sources say "short-term");
  - "504 Conditional Use" is on a scanned page with no text layer, so it was read on the image.

## Round 2's edits, read as applied
- **Short-term rental title.** "The City Has Handled Requests as Conditional Uses, Which Go to the Planning Commission, Then the City Council" is the packet's Section 502 path. It states no event. "Requests" (two, one applicant's) is fair.
- **"the city has handled two requests ... agenda set public hearings".** This matches the agenda's items 8-D and 8-E ("Public Hearing – Application for Conditional Use at 616 Jay Drive ... for use as a short-term rental property") and the packet's "Action Requested: Public Hearing", published and mailed notice.
  - "each recommended for approval by the Planning Commission at its January 7, 2026 meeting" matches "At its January 7, 2026, meeting, the Planning Commission recommended the approval of this Application".
  - "the proposed condition that the use return to the Planning Commission for a two-year review" fits both motions ("be reviewed by the Planning Commission for a two (2) year review"; "is returned to the Planning Commission for a two (2) year review").
- **The course.** "whether a short-term rental is allowed in the property's zone and whether it needs a conditional use approval" follows the Planning and Zoning page's own advice (line 26: "whether or not the intended use is permitted or a conditional use"; line 20: "Please contact Public Works for Zoning questions").
- **The contractor duplex course** rests on the June quick guide's "Contractor Rule: Commercial, rental, or non-primary residences must use a City of Sterling licensed contractor" (no owner-occupied exception). It is stated as the cautious course, and the notes leave the exemption's reach to the code. Right.
- **9-59 and 5-1** match pages 8 and 7 of Resolution 11-14-24 (above). The notes don't put the fees in the body. Right.
- **Trash title.** "a Container Damaged by Misuse" keeps the page's "If one is damaged or destroyed, due to misuse, the landowner or renter or both are responsible for payment of the container."
- **Utility.** "only you or your rental company can sign a promissory note on the account" matches the FAQ: "The legal owner of the residence, or the rental company, are the only individuals allowed to sign a promissory note."
- **Pets.** "a current city permit for them" holds, and the newsletter doesn't say who holds the permit. The notes' "lists no chicken permit fee" agrees with the fee pages read.

## Full pass: `edu-short-term-rental-sterling`
Each sentence and what it rests on:
1. **"The city's pages don't define a short-term rental or say where one is allowed"** is a search statement. Searching the whole corpus for short-term, short term, vacation rental, airbnb, vrbo, lodging, bed and breakfast, 616 Jay and 317 Jackson finds only the January 27 items and the Engineering page.
2. **"the city has handled two requests ... as conditional uses"** rests on the dated January 27 agenda and packet.
3. **The January 27 agenda sentence, the January 7 recommendation and the two-year condition** rest on the same packet. 8-C's header "January 27, 2025" is the typo the notes record.
4. **The Section 502 quote** is exact, from the same dated packet. The planted swaps are absent.
5. **The Planning and Zoning definition and "you will need to seek approval from the Planning Commission"** come from an undated page and are attributed to it. The rule they carry rests on sentence 4. Nothing rests only on that page.
6. **The course** (ask in writing, apply, allow for the meeting, notice and hearing, keep to any conditions and the review date) is advice. "stays of less than 30 days" is the library's line (notes).
7. **"Lodging tax funds"** is the Engineering page's phrase, attributed, with no rule stated. The tax sentence is m1.

**Residual risks in the notes:**
- Appendix A 402, 502 and 504 unread;
- the January 27 vote unread;
- earlier code unsearched for a short-term rental license or lodging tax.

m1 adds sections 19-120 and 19-122. Each risk is covered by sending the landlord to the city in writing first.

**Other checks:**
- All 2026 City Council agendas from February 10 to December 8 are saved, and none lists another short-term rental conditional use.
- The agendas page lists 2026 Planning Commission meetings only from April 1 (July 1 "Meeting Canceled"). So "January 7 not saved" understates it slightly: January to March aren't posted at all. Noted in m2.

## Spot-check: five high-stakes rules, each quoted against its source
1. **Penalty paragraph (6 rows) against Ordinance No. 11 of 2026, 13-10-113 and 13-10-103.**
   - Ordinance 11 (October 13 packet), Sec. 12-23: "Notwithstanding any other provision of this Code, the maximum penalty for any violation of a municipal criminal offense shall automatically reflect and be capped by the state statutory penalty structure for comparable or identical misdemeanors and petty offenses as set forth in the Colorado Revised Statutes, as amended, which state limits shall control over any conflicting local provision." It is "in full force and effect ten days after its passage".
   - November 10 minutes (November 24 packet): the motion to approve Ordinance No. 11, "Voting Yes: Mayor Fuller, Mayor Pro Tem Knowles, Council Member Clift, Council Member Haynes, Council Member Lively, Council Member Smock, Council Member Wolf / Voting No: None".
   - 13-10-113(1)(a): "may be incarcerated for a period not to exceed three hundred sixty-four days or fined an amount not to exceed two thousand six hundred fifty dollars, or both"; (1)(b)(I): adjusted for inflation on January 1, 2014 and each January 1 after.
   - (1.5): "shall not sentence to incarceration a person convicted of violating a municipal ordinance in a municipal court that is not of record or fine the person in an amount that exceeds three hundred dollars".
   - 13-10-103 lists "the sentencing limitation in section 13-10-113 (1.5)" among the provisions a home rule charter or ordinance can't supersede.
   - **The paragraph matches.**
2. **Contractor row's entry paragraph against 38-12-503(2)(a) and (6).**
   - (2)(a): uninhabitable, or "In a condition that materially interferes with the tenant's life, health, or safety".
   - (6)(a)(III): "written notice at least twenty-four hours in advance of entry ... if entry to the dwelling unit is necessary to commence or maintain remedial action; except that the landlord is not required to provide advance notice when the condition materially and imminently threatens an individual's life, health, or safety or when the condition poses an active and ongoing threat of causing, and, without immediate remediation, would cause, substantial and material damage to the residential premises".
   - (6)(b)(I): the date and time and "a reasonable estimate of the duration the landlord, or any other party acting on behalf of the landlord, will need to be in the tenant's dwelling unit".
   - (b)(II): "Except as provided in subsection (6)(a)(III) ... a tenant may reasonably deny entry ... The landlord must then propose and the tenant may accept or propose a reasonable alternative date and time".
   - (b)(III): entry on less than 24 hours' notice with the tenant's permission.
   - **The paragraph matches.**
3. **Contractor row's state licensing paragraph against 12-115-116(2), (4) and 12-155-118(2), (6)(a).**
   - 116(2): rental property "occupied or is to be occupied by tenants for lodging, either transient or permanent ... shall be subject to, all of the provisions of this article 115 pertaining to inspection and licensing, unless specifically exempted therein".
   - 116(4): "except that the maintenance or repair of existing property specified in this subsection (4) is not subject to this article 115".
   - 118(2): the same rental exception "pertaining to licensing".
   - 118(6)(a)(II): "the repair, maintenance, and replacement of sinks, faucets, drains, showers, tubs, and toilets".
   - **The paragraph matches.**
4. **Pets row: 703.2 and Sec. 4-44 against the Code Enforcement and Barking Dog pages.**
   - 703.2 matches the page as printed: "provided not more than three (3) animals (more than four (4) months old) are kept in any one (1) dwelling".
   - 4-44(b): "three (3) days from issuance of the warning notice".
   - (c): "within one hundred eighty (180) days ... if two (2) persons from separate households have signed complaints and are willing to testify at trial", plus the one-occupied-residence exception.
   - (d): "notice to all members of that residence".
   - (e): the second offense "without issuing a warning notice".
   - (f): "two (2) persons from separate households in the immediate area have signed complaints and testified".
   - **The row matches.**
5. **Utility row: shut-off and promissory notes against the Water and Sewer page and the FAQs.**
   - "Water services are shut off for maintenance, emergency main repairs and delinquent accounts ... Delinquent accounts are notified by mail 2 weeks prior to turn off."
   - "The legal owner of the residence, or the rental company, are the only individuals allowed to sign a promissory note."
   - "If the promise is not kept, the following Tuesday your water will be turned off for the missed payment amount and will not be able to be turned back on until we have payment. We will not accept another promise to get the water turned back on."
   - Budget billing "requires ownership of the property and consecutive utility service at the current address for the preceding twelve (12) months".
   - **The row matches.**

Also re-read, matching: the Section 502 sentence (above), and the weeds row's list, notice sentence and the owner's three areas (April newsletter, flow lines 84-104).

## Minor findings

### m1. Short-term rental row: the tax course names only a lodging tax
- **The row says:** "The city's Engineering page mentions "Lodging tax funds", but no city page gives a lodging tax's rate or who collects it; ask the Finance Department before taking bookings."
- **What the sources show:**
  - The Finance Department's Sales & Use Tax page says "ALL new businesses local to Sterling must obtain zoning compliance with the Public Works Department prior to applying for a City of Sterling sales tax license". It gives the city rate as 3%, rising to 4% on January 1, 2027 after Ballot Issue 2A.
  - Ordinance No. 15, Series of 2026 (first reading, November 24 packet) restates section 19-122 as a tax on sales of tangible personal property and "the furnishing of certain services, as specified in section 19-120". No read source prints 19-120.
  - So the city's sales tax may reach short stays, and an operator may need a city sales tax license. The row's course sends the landlord to Finance only about a lodging tax.
  - The state entry `edu-rent-tax-co` already says to check with the city, and to register and collect if in doubt. The local row should not narrow that.
- **Fix (body):** "... but no city page gives a lodging tax's rate or who collects it, or says whether the city's sales tax reaches short stays; before taking bookings, ask the Finance Department in writing whether a city sales tax or lodging tax applies and whether you need a city sales tax license (see also Colorado's entry on taxes on rent)."
- **Notes:** record the Sales & Use Tax page, Ordinance 15's text and status, and the added residual risk (19-120, 19-122).
- **Why minor:** nothing the row states is wrong. The course widens, and the closing test still holds, because the new words are a question to the city, not a rule.

### m2. Short-term rental row: notes and citation lines don't carry what they rest on
- **Missing citation lines:** the notes rely on Resolution No. 11-14-24 ("504 Conditional Use $115.00"; no short-term rental license or fee), but the row has no citation line for it. m1's sources need lines too.
- **Stale notes:**
  - The notes say the Planning Commission agendas run "April to December; January 7 not saved". The agendas page posts 2026 meetings only from April 1 (July 1 canceled), so January to March aren't posted.
  - The notes don't say that the council agendas from February 10 to December 8 list no other short-term rental request.
- **Fix:** insert two READ lines (Resolution 11-14-24, page 9; the Sales & Use Tax page with Ordinance 15). Widen the lodging tax LEAD line to "chapter 19, article III, sections 19-120 and 19-122". The notes say all of the above.

### m3. Contractor row: the use tax rate (notes only)
- **The body says** "A city use tax of 4%", credited to the Permits and Licenses page. The dated June 2026 quick guide also says 4%.
- **Ordinance No. 16, Series of 2026** (first reading, November 24 packet; second reading not on the December 8 agenda):
  - It restates section 19-142 as "a three-percent use tax" on construction and building materials, plus one percent from January 1, 2027 through December 31, 2031.
  - It repeals 19-146; its recital says "the allocation of additional one percent use tax effective January 1, 1987, was eliminated in 2010".
- **What that leaves:** whether the rate before 2027 is 3% or 4% turns on 19-142 and 19-146 as codified (unread). From January 1, 2027 the restated section gives 4%.
- **No body change:** the figure is credited to the city's own pages and is right from January 1, 2027.
- **Fix:** notes, plus a LEAD line for 19-142 and 19-146 (item 56).

## Lighter pass over the other nine: no other finding
- **Contractor:**
  - the permits page's lists and shed size;
  - the June guide's lists, 180-day expiry and state permits;
  - the July classes;
  - the tree license line.
- **Snow:** the four October bullets and the Streets and Sidewalks sentence. The paragraph that adds the 24-hour start is right.
- **Weeds:** as printed; "So a repeat within 180 days may bring no new notice" is a fair reading of "remains valid for 180 days ... for repeat violations".
- **Nuisances:** the eleven Code Enforcement items, the process quotes and the Refuse paragraph match.
- **Trash:** the definitions, the chapter 16 exclusions, the Public Works Board, the Council permit, $18.50, the rollout duties, the misuse sentence, "It is unlawful ...", and service starting with water and sewer all match. "homes on alleys may share 300- or 600-gallon alley containers" is a fair reading of "for use by residences of the neighborhood".
- **Watering:** Resolution 4-2-12, the days, "*No watering days will be allowed on Mondays*", the hand watering lines, penalties "(per calendar year)" and permits match.
- **Open burning:** both rules and the exempt-burns sentence match, and the stricter course is labeled as one.
- **Utility:** as spot-checked. The lien and transfer sentences point to the VERIFIED state entries.
- **Pets:** as spot-checked.
- **Titles:** none names a jurisdiction or says "(Optional)"; none is wider than its source.
- **Research wording:** none in a title or body.
- **Citation lines:** 79, 10 fields each, CRLF. After the fixes there are 82 lines, and the file is 3,570 lines, all CRLF.

## Can a row close?
**`edu-short-term-rental-sterling`: yes, once m1 and m2 are applied and the rule 80 read matches.** Every rule it states rests on the dated January 27, 2026 agenda and packet. The undated pages are attributed and carry no rule alone. The course covers the residual risks, which the notes name:
- Appendix A 402, 502 and 504;
- the January 27 vote;
- earlier code, and now chapter 19's 19-120 and 19-122.

**The other nine: no.** Each states code sections only as a city page or newsletter paraphrases them. The Municode read (needs-taylor item 56) must confirm:

| Row | What the code read must confirm |
|---|---|
| `edu-contractor-license-sterling` | The license requirement section and what work it reaches (work needing no permit?). The homeowner exemption's words, and whether a rented unit in an owner-occupied building is covered. Sec. 9-59 (classes). Chapter 5 (5-1 et seq.: 2018 ICC adoption, permit list, sheds, 180-day expiry). Use tax 19-142 and 19-146 (rate before 2027). Sections 1-15, 2-243, 12-23 as codified. |
| `edu-sidewalk-snow-sterling` | Sec. 17-22: who clears (occupants, owners, managers); when the 24 hours start; snow into streets, alleys or gutters; ice. Sec. 21-26 (billing as a utility charge, administrative fees, any lien). Penalty sections. |
| `edu-weeds-yards-sterling` | Sec. 11-20: 12 inches; 10 dandelions a square yard; wild vegetation; the plant list. Who is liable. The one-notice rule and its 180 days. The owner's alley, frontage and corner areas. Chapter 11's abatement, billing and any lien. Penalty sections. |
| `edu-nuisances-sterling` | Chapter 11's list as codified and each item's terms (inoperable vehicle). Notice to the owner. Abatement, billing, any lien. Penalty sections. |
| `edu-pets-chickens-sterling` | Appendix A 703.2 and 714 after Ordinance No. 7 of 2026. The chicken sections (permit, who applies, owner consent, six hens, roosters, space, setbacks, feed, commercial use). Sec. 4-44 as codified. Chapter 4 at-large and licensing. Penalty sections. |
| `edu-trash-service-sterling` | Chapter 16: the residential definitions and exclusions; the Public Works Board; Council permits; owner-or-occupant placement and cleaning; landowner-or-renter payment for misuse damage; the "unlawful ... nuisance" sentence; dumping outside containers; billing with water and sewer. Penalty sections. |
| `edu-watering-days-sterling` | Resolution 4-2-12 (date, authority, days, Monday, hand watering, fines per calendar year, flow restrictor, who is cited) or the code section behind it, and any later resolution. |
| `edu-open-burning-sterling` | The fire code adoption (edition, amendments) and any open burning section: the city-limits ban, commercial fire pits 20 feet from structures, the permit, Red Flag and 15 mph, and whether grills and gas appliances are covered. Penalty, if any. |
| `edu-utility-billing-sterling` | Chapter 21: shut-off for delinquency and the two-week mailed notice; who may be the customer; promissory notes; budget billing; Sec. 21-26; certification or lien of unpaid charges; deposits and transfers. |

For item 56, also:
- Appendix A 402, 502 and 504 and its definitions;
- chapter 19, sections 19-120 and 19-122 (sales tax on services; short stays);
- Ordinance No. 7 of 2026;
- the January 27, 2026 minutes (the February 10 packet, or an OCR of the scan).

## Rule 80: passages to read after applying
- **`edu-short-term-rental-sterling`:**
  - the new body sentence "... or says whether the city's sales tax reaches short stays; before taking bookings, ask the Finance Department in writing ...", against the Sales & Use Tax page (txt line 31, "ALL new businesses ...") and the November 24 packet, Ordinance No. 15, Section 2 (txt lines 451-461);
  - the notes' check-round 3 sentence, against the agendas page (txt lines 110-130) and Resolution 11-14-24 page 9 (image);
  - the two inserted citation lines and the widened LEAD line.
- **`edu-contractor-license-sterling`:** the notes' check-round 3 sentence and the new LEAD line, against the November 24 packet, Ordinance No. 16 (txt lines 513-560).
- **Not changed:**
  - every title;
  - status, last_checked, is_active, ids, topic keys and parents;
  - the other eight rows;
  - the other 78 citation lines.

## Apply script
- **Location:** `/tmp/claude-1000/s/073765674145/scratchpad/st3/tools/apply-sterling-r3.py`. The quote check is `qc3.py` and the planted list is `planted.tsv`, both in the same folder.
- **Usage:** `python3 -I /tmp/claude-1000/s/073765674145/scratchpad/st3/tools/apply-sterling-r3.py [--dry-run] [--root DIR]`.
  - The default root is the repository.
  - Any other argument is refused.
- **What it does:** 3 field edits by row id in `local-clauses-CO.csv` (LF), 1 whole-line edit and 3 inserts after exact anchor lines in `citations-local-CO.csv` (CRLF).
- **Safeguards:**
  - Each old text or anchor must occur exactly once, or nothing is written.
  - It refuses to touch id, status or last_checked.
  - It checks the row widths (20 and 10) and that the citations file is all CRLF.
  - It refuses to write if a file changed while it ran.
- **Tested on a scratch copy** of the five files `check-local.py` reads (since deleted):
  - dry run, then apply;
  - a second run refused (old text found 0 times);
  - `--bogus` and an extra argument refused;
  - `check-local.py` OK;
  - only the 3 named fields and 4 citation lines differ;
  - no CR in local-clauses; citations 3,570 CRLF with no bare LF;
  - quote check after the fixes: 75 of 75.
- **Live:** a dry run against the live files passes.
