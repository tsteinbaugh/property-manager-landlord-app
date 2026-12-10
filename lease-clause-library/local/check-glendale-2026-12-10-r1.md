# [Local law] Glendale city (GEOID 0830340): independent check, round 1 of at most 3 (SOP rule 80)

*Checked 2026-12-10 by Claude Code, a fresh agent that didn't draft the rows. Read-only on the repo apart from this report. The fixes are in an apply script in the checker's scratchpad (see the end); nothing has been applied.*

## What was checked

- **Rows:** all 12 rows ending `-glendale` in `local-clauses-CO.csv` (20 fields each, LF file), and their 71 lines in `citations-local-CO.csv` (49 READ, 22 LEAD; 10 fields each; CRLF; all NEEDS_REVIEW, last_checked 2026-12-10, jurisdiction 0830340).
- **Decision log:** the "Glendale city: drafting (2026-12-10)" section, with its 5 questions and its leads.
- **Corpus:** `~/local-corpus-build/CO/glendale/`.
  - `MANIFEST.sha256` passes in full.
  - All 270 saved files listed in `SOURCES.txt` match their SHA-256.
  - `fetch-log.tsv` has 274 lines: 271 HTTP 200, two 403 (eCode360 at 16:01:56Z; the CivicPlus form 53226) and one 404 (DocumentCenter/View/1423), as the log says.
- **City sources read whole:**
  - Pages: Snow Removal, Your Rights, Sales Tax, Utilities, Water, Sewer, Electric & Natural Gas, Trash Collection, Recycling, Backflow Prevention, Cross Connection, Building & Permits, Fire Inspections, Fire, Fire Prevention, Contractor Licenses, and Municipal and Juvenile Offenses.
  - The FAQ: every answer a row uses, plus a scan for rental, landlord, tenant, smoke-detector and licensing answers.
  - The Denver Water Update news post.
  - Documents: the permit application and guide (dc-1023), the 2026 business registration form (dc-1545) with its page, Ordinance 20 of 2007 (OCR), Ordinance 19 of 2007 (OCR) and the posted Sales/Use Tax Return (dc-75, OCR).
  - Council records: the agendas for May 5, June 2, October 6, November 10 and December 1, 2026, and the June 2, 2026 minutes (OCR).
- **Page images:** Ordinance 19 of 2007, pages 3 and 5, read on the page image for strikeouts and underlines; the images were deleted afterwards.
  - 3.20.130(A)(11): "where the rental period is for a term of less than thirty (30) days." is struck, and "regardless of the duration of the rental period" is underlined.
  - Top of page 5: the special-accounting paragraph for extended room rentals is struck.
  - 3.20.140(B)(3) is unmarked, so it stays.
  - 3.20.140(D) reads "The list of exemptions shall not be increased by implication or similarity."
  - In the 17.60.030 hotel definition, the 30-day "short term" sentence is struck.
  - The drafter's notes are right on all of these.
- **Saved 2026 C.R.S., whole sections:**
  - 13-10-103, 13-10-113, 13-10-116
  - 12-115-116, 12-155-118
  - 24-33.5-2001(11) and 24-33.5-2007
  - 31-15-401(1)
  - 38-12-103(1), 38-12-503(1) to (4)(b), 38-12-505(1) to (5)
- **Parents and topic keys:** read in a scratch join of the library (`library.py join`).
  - Parents: `snow-removal`, `edu-rent-tax-co`, `edu-municipal-utility-lien-co`, `landscaping-irrigation`, `edu-no-recycling-notice-rule-co`, `landlord-maintenance`, `edu-habitability-operational-duties-co`, `edu-fire-code-standard-co`, `pet-policy`, `parking-vehicle-rules`, `edu-towing-co`.
  - Topics compared with the VERIFIED municipal units: Montrose, Lone Tree, Parker, Centennial, Arvada, Broomfield, Denver, Boulder, Brighton, Adams County and the trash rows.
- **Quote check:** my own (`python3 -I`, lowercase alphanumerics, over the Glendale `txt/` and `ocr/` files and the saved C.R.S.).
  - All 34 double-quoted passages in the bodies and titles were found (35 after the fixes, all found).
  - 18 planted near-misses were all absent from the Glendale corpus. Among them: 48 hours; 10% or $20.00; a $50.00 reinstatement charge; Mondays and Thursdays; every two years; a $25.00 registration; a 5% lodging tax; sixty days; "whether or not secured by a written agreement"; "Some fireworks"; "Dog at large"; $150 for 4 to 10 floors; one year in a "Glendale City Jail"; appeal within 30 days; five years of backflow records; "commercial, institutional and residential properties"; service line repairs as "the responsibility of the city".
  - One near-miss, "at the request of the property owner", is in C.R.S. title 42, not in any Glendale file. The towing row quotes "the vehicle owner", which is right.
- **Guard:** `check-local.py` passes on the live files, and on a scratch copy after the apply script.
- **Background work:** none was started.

## Result

- **Serious findings: 0.**
- **Minor findings: 8**, all fixed by the apply script. Two citation lines are new evidence for added text, and 9 lines carry home rule to the rows that now state it.
- **No research or process wording** in any body or title. A scan for LEAD, eCode360, 403, unread, corpus, fetched, shell, OCR, row, rule 80, SOP, Claude, drafted, saved and research found nothing. All 12 rows are ADDS.
- **No flag is needed.**
- **Status:** every row stays NEEDS_REVIEW (see "Which rows can be VERIFIED").

## What holds (row by row)

- **Snow:**
  - All four quotes match the Snow Removal page.
  - "May land on sidewalks and driveways" fairly renders "may impact sidewalks, driveways, and other boulevard features". "Secondary" is the page's word.
  - The snow-clause paragraph matches `snow-removal`'s text.
  - The 31-15-401(1)(c) sentence is right: notice to both owner and tenant "before a fine or other liability is imposed". "For the courts" on a home rule city follows the VERIFIED Montrose wording.
  - The title says no more than the page.
- **Lodging tax:**
  - Sales tax figures: 3.75, 2.90, .10, .25, 1.00 and 8.00% match the Sales Tax page.
  - The 3.20.130(A)(11) quote matches page 3 word for word. "Regardless of the duration" matches the underline.
  - The 3.20.140(B)(3) quote is exact, including its "in compliance with Title 17" condition.
  - Ordinance 20 of 2007: 6.5% from January 1, 2008; the vendor definition (quote exact); "the vendor shall collect the tax and remit it to the City Manager"; the voters' approval in November 2007 (recital).
  - Business registration: "REQUIRED by ALL" $10.00; $15.00 "if yes" to retail sales or remitting tax; one application per location; January 1 to December 31; Financial/Leasing and Hotel/Motel among the business types.
  - The closing sentence on the state's 30-day exemption matches `edu-rent-tax-co`.
- **Utility billing:**
  - The Utilities page quote is exact, and so is the final-bill quote.
  - "Most of the buildings in Glendale and a few in Denver" matches the Water page.
  - The service line quote is exact.
  - Ordinances 9 and 10 are on the December 1, 2026 agenda for public hearing.
  - 38-12-505(1)(b)(IV) is right.
  - 38-12-103(1)(b)(II): (b) was read whole. "Listed in the lease" qualifies (III) only. The row's sentence states (II) without that condition and is word for word the VERIFIED Montrose sentence, which Montrose rounds 1 to 3 upheld.
- **Watering:**
  - The quote is the post's own words; only run-together words ("wateronly", "multifamilyproperties") were normalized.
  - The April 8, 2026 adoption, May 2026 through April 2027 "or until further action by the board", and the 5% increase all match the post.
  - The landscaping clause sentence matches `landscaping-irrigation`.
- **Trash:**
  - All three quotes are exact: "needs to be" and "should be" are kept as the page words them.
  - Recycling and the three complexes match the page.
  - 38-12-505(1)(b)(IX) is right, and "Colorado's entry on trash receptacles" is the form used in 6 VERIFIED rows.
- **Backflow:**
  - The opening quote and the "tested annually ... at the property owner's expense" quote are exact.
  - The report to 601 South Elm Street, the three-year records and "notified immediately at 303-639-4500" are right.
  - The device-type examples are right (the page also names medical and dental facilities; leaving them out changes nothing for a landlord).
- **Property maintenance code:**
  - The June 2 minutes record the public hearing and a unanimous approval.
  - "Adopting By Reference And Amending" is quoted from the title.
  - "Effective June 23, 2026" matches the Building & Permits page.
  - Ordinance 5's title and November 10 hearing match the agendas.
  - The 38-12-503(2)(b), (3)(e)(I) sentence is right.
- **Contractor licensing:**
  - The permit guide quotes are exact ("regardless of size"; "unless specifically exempted by ordinance"; "All contractors must possess a current license before a permit will be issued"; the investigation fee).
  - Both FAQ answers are exact. The electrical permit sentence matches the application.
  - The state electrical and plumbing paragraph is Englewood's VERIFIED wording and matches 12-115-116(2), (4) and 12-155-118(2).
- **Fire inspections:**
  - Group R at $100, $200 and $300 by floors; the invoice 30 days ahead; the certificate after payment; $75 per hour with a one-hour minimum; "filing an appeal does not delay enforcement"; the checklist; the Denver Fire Department with alarm and sprinkler permitting at the Building Department. All match the pages.
  - The page's "Ordinance No. 19" is rightly kept apart from the 2007 tax ordinance.
- **Fireworks:**
  - The FAQ quote is exact.
  - 24-33.5-2007(1) is right ("further regulations and prohibitions upon the sale, use, and possession of fireworks, including permissible fireworks").
  - Sparklers and fountains are in 24-33.5-2001(11)(a)(I), (II) and (VI), as the notes say.
  - Topic `fire-safety-grilling` with parent `edu-fire-code-standard-co` matches VERIFIED Adams County.
- **Animals:**
  - The three offense names match the page exactly.
  - The court's page has them "for a plea by mail" ("you may be able to proceed with a plea by mail"), which the row words with "may qualify".
  - The FAQ's Denver contract and phone number are right, and so is the pet clause sentence (`pet-policy`: "damage, waste removal, odor, and disturbance").
- **Towing:**
  - The FAQ quote and its exception for a tow at the vehicle owner's request are kept.
  - The parking clause sentence matches `parking-vehicle-rules`.
- **Penalty paragraph (10 rows):**
  - The figures match the Your Rights page: up to $1,000, one year in the Arapahoe County Jail, or both, and an appeal to the Arapahoe County District Court after conviction at trial.
  - 13-10-116(2) names the district court for appeals from a qualified municipal court of record. The paragraph doesn't call Glendale's court one, and no saved page does.
  - 13-10-113(1)(a) and (b) are right ($2,650, adjusted each January 1; 364 days).
  - 13-10-103 lets a home rule city supersede article 10 except listed provisions, among them "the sentencing limitation in section 13-10-113 (1.5)" and "appellate procedure"; (1) isn't excepted.
- **Citation lines:**
  - All 71 have 10 fields, CRLF, and no bare LF.
  - Each READ note matches its source. The 13-10 lines state (1.5) and both appeal routes correctly.
  - Each LEAD line names the eCode360 403 at 16:01:56Z or the unposted packets.

## Minor findings (all fixed by the apply script)

**m1. The penalty paragraph doesn't say Glendale is home rule (9 rows: watering, trash, backflow, property maintenance code, contractor, fire inspections, fireworks, animals, towing).**
- The sentence ends "but a home rule city's charter or ordinances may supersede that limit (C.R.S. 13-10-103)". Only the snow and lodging rows say Glendale is a home rule city.
- In the other nine, a reader can't square the page's "one year" with the state's 364 days.
- Fix: "but Glendale is a home rule city (City of Glendale, Sales Tax page), and a home rule city's charter or ordinances may supersede that limit (C.R.S. 13-10-103)."
- One Sales Tax page citation line is added to each of the nine rows (copied from the snow row's line).

**m2. Lodging tax: the text answers the exemption half of what the row leaves open (drafter's question 2).**
- 3.20.140(B) gives its exemptions "from the tax under this chapter" (chapter 3.20, the sales tax). (A) likewise says "from taxation under the provisions of this chapter", and (D) bars adding exemptions "by implication or similarity".
- Chapter 3.27 lists its own exempt transactions (3.27.030: "The following transactions shall be exempt from the lodging tax imposed under Section 3.27.020"). Its 3.27.040 ("This Chapter shall be administered in accordance with Chapter 3.20") brings in administration, not 3.20.140's exemptions. Compare 3.27.010(D), which imports other chapters' definitions of "return" in words, showing the chapter says so when it borrows.
- So 3.27.040 doesn't bring in 3.20.140(B)(3), and the written residential lease exemption doesn't reach the lodging tax.
- What stays for the courts is narrower: whether the vendor definition's "any other place, which provides sleeping rooms or facilities" reaches an ordinary residential landlord at all. The ordinance's recital names only hotel-type places, and the city's posted return (2013 PDF) describes the lodger's tax as applying to "HOTEL, MOTEL, APARTMENT HOTEL, EXTENDED STAY HOTEL, MOTOR HOTEL, BED-AND-BREAKFAST, ETC."
- The row's cautious course (get the city's written answer before treating a lease as outside the lodging tax) holds for the stricter reading, so this is minor.
- Also, "Its only listed exemptions are sales to charitable organizations and to governments" drops each exemption's conditions (direct sales; regular charitable functions; governmental capacity; payment by the buyer's own draft or warrant). Restating them risks attaching the proviso to the wrong item: in 3.27.030(B) the payment proviso names "funds of the City of Glendale", so it sits with the sales to the City. The fix says "certain sales" instead.
- Fix:
  - The paragraph now says the written lease exemption is the sales tax's alone, citing 3.20.140(B) with its quote, 3.27.030 and 3.27.040.
  - It adds "So don't count on a written lease to keep a rental outside the lodging tax."
  - It leaves only the reach to an ordinary lease "for the courts".
  - Notes record the return form (not stated in the body: a form, not the code).
- **2007 rates as current:** the body gives 6.5% "from January 1, 2008" and the room-tax change "Since January 1, 2008 ... as amended by Ordinance No. 19, Series of 2007". Both are dated and attributed, not stated as today's code. The 2013 return form still shows 6.5%. The current rate waits on chapter 3.27 on eCode360; no change.

**m3. Towing row: topic and parent differ from every VERIFIED towing row.**
- Arvada, Broomfield, Boulder and Denver use topic `towing` and parent `edu-towing-co`. Glendale used `parking-vehicle-rules` and `parking-vehicle-rules`, though the body points to Colorado's towing entry.
- `towing` is in `topics-CO.csv`.
- Fix: topic_key `towing`, parent_row `edu-towing-co`. The notes' parent sentence is updated.

**m4. Fire inspections: the course says more than the page (drafter's question 3).**
- The page's own statement of the rule is "annual inspection of commercial and institutional properties". The fee table lists Group R ("Residential apartments, condos, single/multi-family"). The page never says which residential buildings are inspected.
- The row states both facts correctly and narrows its course to apartment and condominium buildings, without saying a single-family rental is inspected. But "expect the yearly inspection and invoice" states as a fact what the page only implies.
- Also, the Scheduling bullet dropped that "you will receive a notice of your annual inspection". Without that, "inspectors arrive unannounced" reads harsher than the page.
- Fix:
  - Add "The page doesn't say which residential buildings are inspected each year."
  - "Expect" becomes "be ready for".
  - The Scheduling bullet keeps the notice: "You receive a notice of the annual inspection, which is about 12 months after the last one; unless you ask ... for a specific time, inspectors arrive unannounced."
- The title ("With a Fee Listed for Residential Buildings") says no more than the page; no change.

**m5. Backflow: the Cross-Connection page's shutoff is left out though the page was read.**
- The page says that if an uncontrolled cross-connection "is discovered and deemed hazardous, the water service in question will be shut off", and stays off until the city, Denver Water and the state health department deem the problem rectified. That is what a landlord most needs to know: a shutoff leaves the tenant without running water.
- The notes said "no shutoff ... specific to backflow is stated".
- Fix:
  - Add a **Shutoff** bullet attributed to the Cross Connection page.
  - Add a READ citation line for it.
  - The notes sentence becomes "no code shutoff ... beyond the page's".

**m6. Property maintenance code row: four small accuracy points.**
- (a) **The list.** The body credits the Building & Permits page with the "International Residential, Building, ... Codes, 2024 Editions". But the page's IBC line reads only "International Code Council. Abbreviated hereinafter as 'IBC.'", with no edition. The 2024 IBC is in Ordinance 1's title (minutes), which the first sentence already covers. Fix: drop "Building," from the page's list.
- (b) **The title.** "The City Adopted ... From June 23, 2026" mixes the June 2 adoption with the June 23 effective date. Fix: "The City's 2024 Property Maintenance Code and Other Building Codes, in Effect From June 23, 2026".
- (c) **The model code's blanks.** "Including the parts the model code leaves for the adopting government to fill in" describes the unread ordinance and the model code, which isn't in the sources. Fix: dropped.
- (d) **The hotel-room duty.** The 24-hour comparable unit or hotel room duty in 38-12-503(4)(a)(II) has a second trigger, "a condition described in section 38-12-505 (4)(l)": an inoperable elevator the tenant needs. Glendale has apartment towers (its fee table runs to 11 or more floors).
  - Fix: "or is an inoperable elevator in the cases C.R.S. 38-12-505(4)(l) describes", named by reference so (l)'s conditions aren't restated with the wrong attachment.
  - A READ line for 505(4)(l) is added.
  - The sentence came from VERIFIED Alamosa County, where elevators matter less. Whether to carry this to Alamosa is the lead session's call; it is a targeted fix, not a re-audit.

**m7. Watering: a general ordinance penalty is attached to a rule shown only in a news post.**
- The body says the post gives no fines, then prints the city ordinance penalties as if the watering days were an ordinance. The notes say whether the post is enforced by penalty "isn't stated".
- Fix: the penalty paragraph opens "The post doesn't say whether the watering days are set by ordinance."

**m8. Utility row: "with Denver Water's temporary drought surcharge" loses the post's reason.**
- The post says the 5% increase is "Due to Colorado's continued severe drought conditions and Denver Water's temporary drought surcharge".
- Fix: "because of Colorado's continued severe drought and Denver Water's temporary drought surcharge".

## The drafter's questions

1. **Penalty paragraph.** Right as worded.
   - Stating the page's figures and the appeal route with 13-10-116(2), without calling the court one of record, says no more than the sources.
   - Don't mention (1.5). It applies only to a court not of record, and the page's one-year figure and its district court appeal point the other way. Adding a branch a landlord can't place would confuse more than help, and the page's higher maximum is the cautious figure.
   - The one gap is m1.
   - When the code is read, its municipal court chapter will settle "of record". If it is, the paragraph can say so, as Lone Tree's and Montrose's do.
2. **Lodging tax.** Partly answered by the text; see m2.
   - 3.27.040 imports administration only. The 3.20.140(B)(3) exemption is from the chapter 3.20 tax, and chapter 3.27 has its own closed list, so a written lease doesn't keep a rental outside the lodging tax.
   - What stays "for the courts" is only whether a residential landlord is a "vendor" at all.
3. **Fire inspections.** Slightly, in the course ("expect"); see m4. The facts themselves are stated as the page states them.
4. **FAQ- and news-only rows** (fireworks, animals, towing, watering). Keep all four as NEEDS_REVIEW drafts; drop none now.
   - Each says only what the city page says, attributed in the body, with a cautious course that holds for the stricter case. This follows the Parker and Montrose precedent (round 2 at Parker: a row resting on a town FAQ, attributed, "is acceptable while NEEDS_REVIEW").
   - Narrowing done this round: watering (m7).
   - At the code read:
     - **Fireworks:** VERIFIED if the code's fireworks section bans all fireworks. Narrow it if the ban covers only use, or only some places.
     - **Animals:** VERIFIED once the at-large and excrement sections are read and stated with their terms (who is the owner or keeper, what "at large" means). Otherwise keep it as is.
     - **Towing:** VERIFIED once the towing license chapter is read, including whether it reaches a nonconsensual tow from private property.
     - **Watering:** VERIFIED only if a code section or a later city order sets the watering days. If the code has none and no newer city notice is posted, drop the row: a news post alone isn't a rule, and Denver Water's pricing runs only through April 2027.
5. **May/must, and/or, exceptions.**
   - Checked in every row: "needs to be" and "should be" (trash), "or both" (penalty), "20% or $20.00", "except for providing a tow at the request of the vehicle owner" (towing), "unless specifically exempted by ordinance" (permits), "at the property owner's expense" (backflow).
   - No flips. The only dropped conditions are the lodging tax exemptions' conditions, now signaled by "certain" (m2).

## Which rows can be VERIFIED

None yet: the drafter's log agrees. Every row carries a rule a city page states from code that wasn't read, and ten rows carry the penalty paragraph, whose own code section (the general penalty and the municipal court chapter) wasn't read. Each row can close once the Glendale Municipal Code on eCode360 (ecode360.com/GL4460) is read in Taylor's Chrome (the needs-taylor item), one page at a time:

| Row | Sections to read |
|---|---|
| Every row with a penalty paragraph | General penalty section and municipal court chapter (court of record) |
| Snow | Sidewalk snow and ice section: who it names, the 24 hours, abatement and cost |
| Lodging tax | Chapters 3.20 and 3.27 as current, with the lodging tax rate and any later exemption; Title 17's dwelling, dwelling unit and residential use definitions |
| Utility billing | Title 13 water and sewer billing, deposits and liens (chapter 13.06), and Ordinances 9 to 11 of 2026 if posted |
| Watering | Any water conservation or watering section |
| Trash | Solid waste and container sections |
| Backflow | Cross-connection and backflow sections |
| Property maintenance code | Chapter 15.04 with Ordinance 1 of 2026's amendments, and Ordinance 5's adoption |
| Contractor licensing | Contractor licensing chapter (any owner exemption) and building permits |
| Fire inspections | Fire code chapter with section 103.3.1.1.2 ("Ordinance No. 19"): who is inspected |
| Fireworks, animals, towing | Their sections (see question 4) |

The property maintenance code row is closest. Its facts come from minutes and the Building page, and it summarizes no model-code text. It still waits on the penalty section and on chapter 15.04 for any local amendment.

## Rule 80: passages edited this round (read against their sources at the next round)

- **9 rows** (watering, trash, backflow, property maintenance code, contractor, fire inspections, fireworks, animals, towing): the penalty paragraph's "but Glendale is a home rule city (City of Glendale, Sales Tax page), and a home rule city's charter ...".
- **`edu-lodging-tax-glendale`:** from "Its only listed exemptions are certain sales ..." through "... get the city's written answer." (the lodging tax bullet's last three sentences); notes.
- **`edu-utility-billing-glendale`:** "because of Colorado's continued severe drought and Denver Water's temporary drought surcharge".
- **`edu-watering-days-glendale`:** "The post doesn't say whether the watering days are set by ordinance."
- **`edu-backflow-testing-glendale`:** the Shutoff bullet.
- **`edu-property-maintenance-code-glendale`:**
  - the title;
  - the page's code list without "Building";
  - "The city's changes to the property maintenance code are in Ordinance No. 1; ask ...";
  - "or is an inoperable elevator in the cases C.R.S. 38-12-505(4)(l) describes".
- **`edu-fire-inspections-glendale`:** the Scheduling bullet; "The page doesn't say which residential buildings are inspected each year. ... be ready for a yearly inspection and invoice".
- **`edu-towing-glendale`:** topic_key `towing`, parent_row `edu-towing-co`, and its notes.
- **Notes in 11 rows:** "Drafted ...; independent check pending ..." becomes "Drafted ... Check round 1 (2026-12-10) applied: <what>. Check rounds 2 and 3 (at most) pending, then rule 80 reads and the place spot-check."
- **New citation lines (11):**
  - The Sales Tax page line, for 9 rows.
  - `edu-backflow-testing-glendale`: City of Glendale, Cross Connection page (READ).
  - `edu-property-maintenance-code-glendale`: C.R.S. 38-12-505(4)(l) (READ).
- **Not changed:** status and last_checked, in every row and line.

## Apply script

- **Location:** `/tmp/claude-1000/s/073765674145/scratchpad/gl1/tools/apply-glendale-r1.py`.
- **What it does:** edits named fields by row id against the live files and inserts the citation lines.
- **Safeguards:**
  - Byte-exact, keeping LF in `local-clauses-CO.csv` and CRLF in `citations-local-CO.csv`.
  - Refuses any edit whose old text isn't found exactly once (in the record and in the field), any anchor line not found exactly once, and any new line already present.
  - Writes nothing unless everything applies, and refuses unrecognized arguments.
- **Tested on a scratch copy:**
  - 34 field edits and 11 lines applied.
  - Only the 11 named Glendale records changed (730 rows, every other row identical); 11 lines inserted, none removed.
  - `check-local.py` passes.
  - Quote check: 35 quotes, 35 found.
  - A second run refuses.

Usage (from any folder):

```
python3 -I /tmp/claude-1000/s/073765674145/scratchpad/gl1/tools/apply-glendale-r1.py --dry-run
python3 -I /tmp/claude-1000/s/073765674145/scratchpad/gl1/tools/apply-glendale-r1.py
```

(`--root DIR` points it at another copy of the repo; it defaults to /home/tsteinbaugh/property-manager-landlord-app.)
