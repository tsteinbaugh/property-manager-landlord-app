# Firestone town (GEOID 0826600): independent check, round 2 (2026-12-14)

Scope: the 11 Firestone rows in `local-clauses-CO.csv` (ids ending `-firestone`, including the new `edu-sidewalk-snow-firestone`; all LANDLORD_EDUCATION, NEEDS_REVIEW, inactive, ADDS) and their 58 lines in `citations-local-CO.csv`, as left by the round 1 apply (commit 80cf9a7). I did not draft, edit or run round 1 on these rows. I read every passage round 1 changed against its source, the new snow row in full as a round 1 check for that row, and then made a lighter pass over all rows. Sources: `~/local-corpus-build/CO/firestone/` (`raw/`, `txt/`, `derived/`), the DR 1003 transcript, the saved 2026 C.R.S. (last match of each heading) and the parent rows (joined through `library.py`). I edited no row and made no web request.

**Result: 0 serious and 6 minor findings.** Every round 1 finding is resolved, including the five places where the applier departed from the checker's text. Ten rows can close after the fixes below; the business license row waits on Municode chapter 5.04. The fixes are exact text, so a round 3 isn't needed if they are applied as written; any departure gets the rule 80 read at sync.

## Integrity

- **Hashes.** `raw/190_Snow-Removal.html` matches `SOURCES.txt` line 21 (74f2c362...).
- **The snow passage isn't in a comment.** The `txt/` file shows a `-->` after the passage. In the raw HTML, the last `<!--` before "Shoveling Sidewalks" (offset 47901) closes at 47911. The next comment opens at 61106, after the passage (54748). The stray `-->` comes from a script block. The passage is live page text in the tab panel, as the log says.
- **Page images, read on the image (rendered in the scratchpad):**
  - Table 4-1, PDF page 72. R-A, R-B and R-C share "SFD: 4,500 / SFD-Alley: 3,000 / SFA: 2,000 / SFA-Alley: 1,500 / SF-Motor Court: 2,500"; RR 43,560. The interior and rear accessory setbacks (5) don't exceed what 402(18)(c), (d) allow.
  - Table 3-1, PDF page 44. "Dwelling, Single-Family Detached" is P in RR, R-A, R-B, R-C, OTR **and AG** (used in m2).
  - Table 3-2, PDF page 61. Accessory dwelling unit: S in RR, P in R-A, R-B, R-C, OTR, and **blank (not permitted) in AG**.
  - Table 3-1, PDF page 50 (`derived/img/fdc-050.png`). Bed and Breakfast and Hotel or Motel are the only Visitor Accommodation rows.
  - OTR's SFD minimum lot (Table 4-1, text layer, page 73) is 5,000 square feet, so the 4,500 ADU minimum isn't stricter there.
- **Special review isn't administrative.** For a Special Review Use, the Board of Trustees is the final decision-maker (16.7.11). A unit in RR therefore doesn't get the "administrative approval process" of 402(5) and 403(1). The row's "a unit in RR needs special review" is a fair "may not hold" item.
- **Statutes read:**
  - 29-35-402 whole and 403 whole (title 29, lines 37311 to 37600, the last match of each heading)
  - 39-26-704(3)(a), (b)
  - 31-20-105 whole
- **Parent rows:** `edu-municipal-utility-lien-co` (read in full), `snow-removal` (the library's clause text) and `edu-accessory-dwelling-unit-co`.
- **Research words in titles and bodies:** none (searched for unread, LEAD, round, checker, corpus, drafting, rule numbers, statuses, transcript, fetched, shell).
- **check-local.py:** OK.

## Round 1 findings: resolved?

- **S1 (state ADU law): resolved.** The checker's text had three changes, each checked against the statute:
  - **The owner-occupancy exception.** Keeping it is right, but it is stated a little narrower and softer than 403(2)(b) (m1).
  - **The exempt-parcel sentence.** Right: 403(4) and 402(9). "such as one in a floodway or a 100-year floodplain" gives one of three kinds as an example. That's fair with "such as" (FEMA's identification, 402(9)(c), is dropped; optional to add).
  - **"a unit in RR needs special review".** Right (see Integrity).

  The paragraph's list of the statute's bars, and of town standards that may not hold, is incomplete (m2).
- **m1 (lodging: the 30-day line, title, "register"): resolved.** "30+Day Residents" is on the report image, and DR 1003 lists 30 days with "If the length of stay is longer than the number of days listed, it is not subject to the tax". "the two differ for a stay of exactly 30 days" is right.
- **m2 (39-26-704(3)): resolved.** The paraphrase of (3)(a) keeps "natural person", the listed places and "during the calendar year or preceding year". (3)(b)'s "unless the local government ... expressly subjects such sale to its sales or use tax" is rendered fairly as "unless the town expressly taxed such stays". Dropping (3)(b)'s "on or after January 1, 2021" is harmless now.
- **m3, m4 (business license): resolved.** Both quotes are on `txt/485_Business-Related-Licenses.txt` lines 26 and 28.
- **m5 (household): resolved.** "Not Closely Related" in the title is a fair short form for "not within the second degree of kinship", and the body states the full words.
- **m6 (short stays): resolved, with the applier's wording.** Table 3-1's lodging uses are the two Visitor Accommodation rows (image, page 50), so "its lodging uses are listed under Visitor Accommodation" is accurate and better than "nearest".
- **m7 (page name): resolved.**
- **m8 (pets): resolved.** 16.3.3(G)(6) names "potbelly pigs" among household pets and lists "pigs" among farm animals. The row states both. The lease course follows the code's wider count.
- **m9 (landscaping applicability): resolved, with the applier's wording.**
  - "on separate lots" is in (B)(4)(b)(i).
  - The cautious course, with its reason, is a fair reading (question 4).
  - (b)(i)'s "where such residential use is the primary use on the lot" is dropped. That condition is always met for a rental home, so it's not a finding.
- **m10 (nuisance premise): resolved.** The /710 page (saved as `662_Code-Enforcement.html` after the 302, `fetch-log.tsv` lines 10 and 11) says the codes "are designed to address nuisances". The paragraph is now conditional ("Where the town treats a condition as a nuisance").
- **m11 (lien sentence): resolved, with the applier's wording.** The parent row says that where service is from "a special district ... every unpaid fee, rate, toll, penalty or charge is a perpetual lien", and that "Nothing in any of those statutes cares who used the water". So "unpaid charges of a special district, such as a sanitation district, become a lien on the property whoever ran them up" matches the parent, and is better than the checker's "sewer charges". The 31-20-105 clause matches the statute ("if by ordinance it so elects ... collected ... in the same manner as taxes").
- **m12 (owner's exposure): resolved.**
  - 16.10.1(B) is quoted fairly.
  - 16.10.4(A)(6)(a) sends the final warning "to the owner of record".
  - (A)(6)(d) puts the abatement charges "solely upon the owners" as a lien, which the penalties paragraph states.
- **m13 (check the current code): resolved** in all four FDC rows and the maintenance code row.
- **m14 (Erie rows called VERIFIED): resolved.** The row notes and the citation line now say NEEDS_REVIEW.
- **m15 (snow): resolved by the new row.** For the row itself, see m3 to m5 below.

## Findings

### Serious

None.

### Minor

**m1. ADU: the owner-occupancy exception is softened ("ask") and loses its short-term rental branch** (`edu-accessory-dwelling-firestone`).

- 403(2)(b) lets a subject jurisdiction "require a property owner to demonstrate that the property owner resides on the parcel when an application is submitted". It covers (I) an application to construct or convert a unit (not one built with a new primary dwelling) and (II) an application "For a license or permit for a short-term rental on the parcel".
- The row says the town "may ask an owner ... to show", which reads as a request rather than a requirement. It also leaves out (II), so the prohibition reads wider than the statute.
- **Fix:** replace "(though it may ask an owner applying to build or convert a unit, other than one built along with a new home, to show that they live on the parcel)" with "(though it may require an owner to show that they live on the parcel when they apply to build or convert a unit, other than one built along with a new home, or apply for a short-term rental license or permit)".

**m2. ADU: the state-law paragraph names two of the six restrictive standards, and its "may not hold" list leaves out three town rules the statute reaches** (`edu-accessory-dwelling-firestone`).

- 403(2)(c) bars every "restrictive design or dimension standard" in 402(18)(a) to (f). The row lists only (e) (minimum lot size) and (b) (500 to 750 square feet), in a list that reads as complete. Of the others, (a) bears on this town: an "architectural style, building material, or landscaping that is more restrictive for an accessory dwelling unit than for a single-unit detached dwelling in the same zoning district". 16.3.3(G)(1)(d)(vi) requires the unit to match the main home's siding, roofing, trim, roof style and windows. Whether a match-the-house rule is "more restrictive" in that sense isn't settled by anything read, so it belongs on the "may" list. Setbacks ((c), (d)) don't conflict on Table 4-1, and (f) isn't in the town text.
- **AG district.** 403(1) requires a unit "in any part of the subject jurisdiction where the jurisdiction allows single-unit detached dwellings". Table 3-1 (PDF page 44, image) allows single-family detached homes by right in AG, but Table 3-2 (PDF page 61, image) doesn't permit an ADU there. The row's list names RR but not AG. Many AG parcels may be exempt parcels (no domestic water and sewage system, 402(9)(a)); the row's exempt-parcel sentence covers that.
- **Parking.** The built-with-house parking space ((d)(v)(B)(2)) fits none of 403(3)(a), (b). The row's own notes list it among the standards that may not hold, but the body doesn't.
- **Fix:**
  1. Replace "apply a minimum lot size for the unit stricter than for a single-unit detached home in the same district, or apply a standard that doesn't allow units between 500 and 750 square feet (C.R.S. 29-35-402(18), 403(1), (2), (3))" with "or apply certain design and dimension standards to the unit, among them a minimum lot size, or an architectural style or building material, more restrictive than for a single-unit detached home in the same district, and any standard that doesn't allow units between 500 and 750 square feet (C.R.S. 29-35-402(18), 403(1), (2), (3))".
  2. Replace "Some of the town's standards above may then not hold: the code allows single-family detached lots of 3,000 square feet on an alley in R-A, R-B and R-C (Table 4-1), a unit in RR needs special review, and the 33 percent cap can keep a unit under 750 square feet." with "Some of the town's standards above may then not hold: the code allows single-family detached lots of 3,000 square feet on an alley in R-A, R-B and R-C (Table 4-1); it allows single-family detached homes in the AG district but no accessory dwelling unit there (Tables 3-1, 3-2); a unit in RR needs special review; the 33 percent cap can keep a unit under 750 square feet; a unit built with the house needs a new parking space; and the rule that the unit match the main home's materials and style may count as a more restrictive architectural style or building material."
  3. Citations:
     - Change the 29-35-402/403 line's note to "Subject jurisdiction; administrative approval by right; no owner occupancy (application and short-term rental permit exceptions), new parking (with exceptions) or restrictive design or dimension standard (402(18)(a) to (f)); exempt parcels (round 1, round 2)."
     - Add a READ line: "Firestone Development Code (Title 16, Firestone Municipal Code), Table 3-1 (PDF page 44, page image), https://www.firestoneco.gov/DocumentCenter/View/6548 (cover September 2025), read 2026-12-14" (note: "Dwelling, Single-Family Detached: P in RR, R-A, R-B, R-C, OTR and AG; Table 3-2 has no ADU in AG (round 2).").
  4. In the notes, extend drafting call (1): "; also no unit in AG though Table 3-1 allows single-family detached homes there, and the design-matching rule (16.3.3(G)(1)(d)(vi)) against 402(18)(a) (check round 2, m2)".

**m3. Snow: the lease course lets a lease set a time longer than the town's 24 hours, and doesn't say the library's snow clause leaves out the public sidewalk** (`edu-sidewalk-snow-firestone`).

- "Say in the lease whether you or the tenant clears the sidewalks and how soon after a snowfall" invites any period, and a lease that gives the tenant 48 hours would fall short of the page's 24.
- The library's `snow-removal` clause covers "the areas of the property Tenant uses for walking, parking and access" and says nothing of the public sidewalk. The Frederick and Erie rows say so. A landlord relying on that clause here would leave the sidewalk unassigned.
- **Fix:** replace "Say in the lease whether you or the tenant clears the sidewalks and how soon after a snowfall, and if it's the tenant, check that it gets done within 24 hours after the storm ends." with "The library's snow clause, which applies unless you provide snow removal, covers the areas of the property the tenant uses for walking, parking and access; it doesn't mention the public sidewalk, which often isn't part of the lot. Say in the lease whether you or the tenant clears the sidewalks, and if it's the tenant, add your own clause naming the sidewalk and requiring it to be cleared within 24 hours after a storm ends, and check that it gets done."

**m4. Snow: the landscaping pointer drops its "unless" condition** (`edu-sidewalk-snow-firestone`).

- 16.6.4(F)(8)(d) includes the adjacent right-of-way and sidewalks "unless such area is expressly maintained by a designated governmental authority, metropolitan district, or HOA". The row says the code "counts the adjoining sidewalk in the landscaping its owners and tenants must maintain" with no exception.
- **Fix:** replace "The town's Development Code also counts the adjoining sidewalk in the landscaping its owners and tenants must maintain (see the town's entry on landscaping)." with "The town's Development Code also counts the adjoining sidewalk in the landscaping owners and tenants must maintain, unless a governmental authority, metropolitan district or HOA expressly maintains it (see the town's entry on landscaping)."

**m5. Snow: the page's name** (`edu-sidewalk-snow-firestone`).

- The page at /190/Snow-Removal is headed and titled "Snow Operations" (`<title>Snow Operations | Firestone, CO - Official Website</title>`; headline "Snow Operations"). The row's notes say so, but the body and the citation call it the "Snow Removal page", which a landlord won't find by that name. (Round 1, m7 corrected a page name the same way.)
- **Fix:**
  - Body: "The town's Snow Removal page says:" → "The town's Snow Operations page says:".
  - Citation: "Town of Firestone, Snow Removal page, https://www.firestoneco.gov/190/Snow-Removal, read 2026-12-14" → "Town of Firestone, Snow Operations page, https://www.firestoneco.gov/190/Snow-Removal, read 2026-12-14".

**m6. Short stays: the last sentence states the lodging tax and business license as applying, where their own rows leave the reach open** (`edu-short-term-rental-firestone`; found in the lighter pass).

- "If the town does approve short stays, its lodging tax applies (see the town's entry on taxes on rent), and so does its business license." The lodging tax row says whether a whole home let for short stays is a "lodging establishment" "isn't settled by the town's pages", and gives a cautious course. The business license row says the pages don't settle whether leasing a rental home is covered.
- **Fix:** replace that sentence with "If the town does approve short stays, plan on its lodging tax and its business license (see the town's entries on taxes on rent and on the business license)."

### Optional (not findings)

- Snow: "It asks residents to help by shoveling" could be "It says residents can also help by shoveling", closer to the page's words. The current wording is fair.
- ADU: the exempt-parcel example could add "as FEMA identifies it" after "a 100-year floodplain" (402(9)(c)).

## Questions for round 2

1. **S1's paragraph against 402(9), (18), (21) and 403; the title.**
   - (21)(a) is stated verbatim and conditionally. The applier's added sentences are right.
   - **Narrower than the statute:** the owner-occupancy exception (softened, and (II) dropped: m1), and the restrictive standards and the "may not hold" list (m2).
   - **Wider:** nothing.
   - **Parking exceptions.** "except in limited cases" is a fair short form of 403(3)(a), (b).
   - **Exempt parcels.** Fair with "such as".
   - **Subject jurisdiction.** Nothing read settles whether Firestone is within a metropolitan planning organization. A search of `txt/`, `ocr/` and `derived/` finds no DRCOG, "metropolitan planning", "North Front Range", 29-35 or 1152, and no Firestone row or log entry states it. The town's population as the state demography office reports it isn't in the corpus either. Conditional is the only supportable form, as in the Avon (VERIFIED), Louisville and Superior rows.
   - **The title.** Keeping the code's 4,500 square feet and 500 to 900 square feet in the title is acceptable: the body says "Under that section" and qualifies them. The VERIFIED Avon and Lafayette titles do the same.
2. **The 33 percent cap.** Yes, a fair short form. 402(18)(b) bars a standard that "Does not allow" sizes between 500 and 750. Beside any main home under about 2,273 square feet, the cap does that. 403(3)(c) allows a cap only at the main home's size, which is far above a third of it.
3. **New snow row.**
   - The page is stated as the town's summary, and who is responsible is rightly left to 12.28.140 (LEAD).
   - No nuisance paragraph is right: nothing read calls an uncleared sidewalk a nuisance (as for Delta, VERIFIED).
   - "It asks residents to help by shoveling" fairly renders "Residents can also help" (optional tweak above).
   - The passage is live page text, not a comment.
   - The lease course needs m3, the pointer m4, and the page name m5.
4. **m9's cautious course.** Fair. (B)(4)(b) is framed as an exception to (B)(1) to (3), so its reach to a home that isn't being built, expanded or changed in use isn't clear. Meanwhile (F)(8) itself says "Every property owner and any tenants shall maintain". Treating the rule as applying is the safe reading, and the row says why.
5. **m11's lien sentence.** Yes, it now matches the parent (a special district's charges are a perpetual lien whoever used the service) and 31-20-105 ("if by ordinance it so elects"). The sentence no longer implies that the town's own water charges are a lien.
6. **May/must, and/or, dropped conditions in the edited passages.**
   - **One soft "may require" → "may ask"** (m1).
   - **Dropped conditions:** 403(2)(b)(II) (m1), 402(18)(a) (m2), F(8)(d)'s "unless" in the snow row's pointer (m4).
   - **No and/or change.**
   - **The quotes are exact:** "30+Day Residents", the Business Related Licenses sentence, "Public Accommodation", the Snow Operations sentence, 16.3.3(G)(6), 16.6.4(F)(8), 16.10.1(B), and the code enforcement page's "designed to address nuisances".
7. **Closing.** Yes, the business license row still waits on chapter 5.04 (Municode): its point rests on two summary pages whose "property" is ambiguous. The other nine rows and the new row can close after this round's fixes (list below). The snow row closes as a town page stated as a summary, as Delta's did.

## Closing list (per row)

- **VERIFIED now (no fix):**
  - `edu-lodging-tax-firestone`
  - `edu-household-definition-firestone`
  - `edu-pets-firestone`
  - `edu-landscape-maintenance-firestone`
  - `edu-town-water-billing-firestone`
  - `edu-sex-offender-residency-firestone`
  - `edu-property-maintenance-code-firestone`
- **VERIFIED after a stated fix:**
  - `edu-short-term-rental-firestone`: m6.
  - `edu-accessory-dwelling-firestone`: m1, m2 (with the citation lines and note in m2).
  - `edu-sidewalk-snow-firestone`: m3, m4, m5 (with the citation in m5).
- **Stays NEEDS_REVIEW:**
  - `edu-business-license-firestone`: waits on Firestone Municipal Code chapter 5.04 (Business Licenses Generally) on Municode, for whether leasing a rental home needs the license, any exemption, and the penalty.
