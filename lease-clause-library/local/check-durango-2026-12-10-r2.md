# [Local law] Durango (GEOID 0822035): independent check, round 2 (2026-12-10)

Checker: a fresh Claude Code agent, working read-only. I checked the whole unit, not only round 1's edits. Sources were:
- the saved corpus (`~/local-corpus-build/CO/durango/`), including the Chrome transcript of the online Article 5-4 (`derived/chrome-ludc-article-5-4-2026-12-10.txt`);
- the saved 2026 C.R.S. (titles 6, 29, 30, 31 and 38);
- the DR 1003 transcript;
- the joined library (`library.py join` to a scratch file, deleted afterward).

Nothing was fetched from the web. Status and last_checked were not touched.

## Counts
- **Rows and citations.**
  - All 13 `-durango` rows were checked: ADDS, inactive, NEEDS_REVIEW, jurisdiction 0822035, 20 fields each. The local CSV is LF.
  - All 53 citation lines were checked: 41 READ and 12 LEAD, 10 fields each, CRLF with no bare LF. READ vs LEAD is right on every line.
  - Every parent row exists and is VERIFIED.
- **Findings.** 0 serious, 5 minor.
- **Rows with no finding:** vacation rentals, lodgers' tax, ADU, wildlife trash, recycling at complexes, snow, utility, fire, chickens and noise.
- **Fixes.** The apply script makes 8 field edits on 3 rows (5 bodyText, 3 notes) and edits 4 citation lines in place. No line is added.
- **Script test.** I ran it on a scratch copy of the five files `check-local.py` reads:
  - Only the 3 named rows changed, and only bodyText and notes. The file still has 611 records × 20 fields, all LF.
  - Only citation lines 2381, 2390, 2391 and 2394 changed. The file is still CRLF with no bare LF, and every Durango line still has 10 fields.
  - `check-local.py` OK. `--dry-run` wrote nothing (`cmp` identical), and `--bogus` was refused. A second run was refused because the old text wasn't found.
  - The quote check found 47 of 47 quotes after the fixes. The scratch copy was deleted.
- **Hashes.**
  - All 159 `raw/` files match their SHA-256 in `SOURCES.txt`.
  - `MANIFEST.sha256`: 392 of 393 match. The one failure is `tools/rows.py`, as round 1 found; regenerate the manifest at sync.
  - The Chrome transcript matches its manifest hash (2a0d62a5...).
  - C.R.S. title PDFs 06, 29, 30, 31 and 38 pass their manifest.
- **Quotes.** A fresh tool (`dg2/tools/qc.py`) checked every double-quoted passage of 12 characters or more in titles and bodies. Matching ignored case and punctuation and folded typographic quotes. It searched `txt/`, `ocr/`, the Chrome transcript, the DR 1003 transcript and the five C.R.S. titles. Result: 47 of 47 found.
- **Planted near-miss negatives.** I planted 13 pairs on round 1's edits and the sources they rest on. Every true text was found and every negative was absent:
  - G.15.a.i: "allowed to continue operating" vs "not allowed".
  - 7-3: "less than 30 days" vs "31".
  - 4-6-1-2(A): "subject only to ... 4-6-4-3" vs "subject to ... 4-6-6-3".
  - Manual 4.3: 90% vs 80%, and 70% vs 60%.
  - Manual 9.3.5: "Exceptions may be made" vs "shall be made".
  - O-2026-0045: "December 3" vs "December 1".
  - The fire page: "recreational fires and open burning" vs "and fire pits".
  - 4-5-4-1(B)(1): "multifamily, nonresidential, and mixed-use" vs "multifamily and residential".
  - 403(4): "only applies to a parcel ... not an exempt parcel" vs "applies to every parcel".
  - The online 5-4-5-1: "100 percent" vs "90 percent".
  - 402(21)(a): "within" vs "outside".
  - 2-3-2-5(G)(2): "one off-street parking space" vs "two".

  One more pair ("Is/In a floodway") wasn't a real near-miss, since matching ignores case. It isn't counted.

## Round 1's edits, read against their sources
All twelve are in place word for word: the new texts, the two flag wordings in the notes and the three citation-line changes. Each is correct, apart from what m1 to m3 below add.
- **m1, the CB/MU grandfather clause.** It matches 2-2-3-4.G.15.a.i: "Vacation rentals which were lawfully permitted on the date of the adoptions of this ordinance are allowed to continue operating as long as they maintain compliance with the terms of their permit". "When this rule was adopted" is a fair plain rendering.
- **m2, the room rental.**
  - The definition matches Article 7-3: "Short-Term Room Rental means rental of a single bedroom for less than 30 days".
  - The other parts match 2-3-2-5 (effective 12/4/2024):
    - (B): RA zone, limited use review.
    - (C)(1): the affidavit by March 1 of odd-numbered years.
    - (D): homeowner on premises.
    - (E)(1), (2): one bedroom, 5 people.
    - (G)(1), (2): one vehicle, one space in addition to the principal building's.
    - (J): posted permit and the permit number on listings.
    - (L)(1): the three licenses.
- **m3, the state ADU law.** C.R.S. 29-35-402(9) defines exempt parcels: no domestic water and sewage system, or a well that can't serve another unit; a historic property outside a historic district; or a floodway or 100-year floodplain. 403(4) reads "This section only applies to a parcel in a subject jurisdiction that is not an exempt parcel". The pointer to the parent is right.
- **m4 and m6, the flags.**
  - Both mark only a sentence that states silence:
    - the single-family row's first sentence, "... or makes your right to let conditional on living on the lot yourself";
    - the recycling row's first sentence.
  - Neither marks a requirement, prohibition, deadline or penalty.
  - Both use the "Affects:" form of the Jefferson and Fremont County flags. The ADU flag's elided quote matches theirs word for word.
  - The ADU flag's local text matches 2-3-2-3(D)(1) and (1)(c), with "unless" attached to the rental sentence as in the code.
  - The recycling flag cites the page, since chapter 10 is unread.
- **m5, the set-out hours.** This was a wording change only, and it is fine.
- **m7, the utility row.** The new lease sentence sits correctly with the form's "Contractually protect your interests in a lease agreement" and "It is the owner that is liable for unpaid utility accounts" (`raw/dc-29018.pdf`).
- **m8, the watering scope.** 4-6-1-2(A)(1)-(3) supports the scope sentence, but one clause of (A)(1) is dropped (m3 below). 4-6-4-3 (Private Lots) is about trees and front-setback planting and doesn't bring in 4-6-6-3. 4-6-6-4 (maintenance) doesn't set hours. So "this isn't one of them" is right.
- **m9, the fire page.**
  - Stage 1 reads "Prohibited actions include recreational fires and open burning".
  - Stage 2 bars a "fire or campfire or stove fire ... unless the specific device uses pressurized liquid or gas, and includes a shut-off valve".
  - Stage 3 includes "fire pits".
  - The page doesn't define "recreational fires", so the wood fire pit cautious course is right.
- **m10, 4-5-4-1(B)(1).** It reads "parking areas of multifamily, nonresidential, and mixed-use developments", with three conditions joined by "and". The bullet's label still says only "Multifamily" (m4 below).
- **m11, Manual 9.3.5.** It matches.
- **m12, O-2026-0045 and the income figures.**
  - The Manual's note matches: "amendments to the Fair Share Ordinance adopted by Durango City Council in Ordinance O-2026-0045, which had an effective date of December 3, 2026. These amendments change the Deep and Moderate Affordability Standards and characteristics of Eligible Homebuyers and Renters".
  - 4.3 ("The Fair Share Ordinance requires that") gives renters 90% AMI in 4.3.1 and 70% in 4.3.2.
  - 2.2.5 names HomesFund and Housing Solutions of the Southwest.
- **The Fair Share cautious course, now that the online code still shows 100% and 80%.** It is still right. The Chrome transcript shows 5-4-5-1 unchanged and no "Effective on" date after 3/20/2026. The September PDF's Effective-on dates for Article 5-4 match that.
  - **If the Manual's statement is right**, 90% and 70% govern.
  - **If it isn't codified yet**, 100% and 80% govern, and a household within 90% and 70% also meets them.
  - **The recorded instrument** may be lower still.

  So "the lowest limit that applies", certified before signing, satisfies every reading. Two things are missing: the body doesn't tell the landlord that the published code still shows the older figures, and neither the notes nor the citation lines record the Chrome read (m2 below).

## Serious findings
None.

## Minor findings

**m1. `edu-fair-share-homes-durango`: the rent cap names the LIHTC table but not which income level's rent applies.**
- **The gap.** Manual 3.1 makes the maximum rents "the Maximum Allowable Low-Income Housing Tax Credit (LIHTC) Rents" from CHFA. That table is published by income level, and the row doesn't say which level.
- **What the sources say about the level.**
  - LUDC 5-4-4-1(G) (September text) lets applicants use "rental rates at any of the income levels shown in the pricing table", as long as the development's average meets 5-4-4-3.
  - The PDF's 5-4-4-3 capped each home at 100% AMI (Moderate) or 80% (Deep). The averages were 80% and 60%.
  - The Manual's Part 1 summary, after O-2026-0045, gives the maximum rent of any Fair Share home as affordable at 90% AMI (Moderate) or 70% (Deep), with averages of 70% and 50%.
- **Why it matters.** As written, a landlord could read the cap as whichever table column is highest.
- Old: `any non-optional fees charged to residents (section 5-4-4-1(A); Manual sections 3.1, 3.1.1).`
- New: `any non-optional fees charged to residents (section 5-4-4-1(A); Manual sections 3.1, 3.1.1). Which income level's rent applies depends on the development: developers may use rents at any income level in the pricing table so long as the average across the development's Fair Share homes meets the required level (section 5-4-4-1(G)), and the Manual's summary says the rent of any one home may be no higher than is affordable at 90 percent of area median income under the Moderate Affordability Standard or 70 percent under the Deep (Manual Part 1). Use the rent level set for the home in its Fair Share Agreement or recorded instrument.`
- **Citation line.** The Manual line's `Parts 3-5 and 9 and the note` becomes `Parts 1, 3-5 and 9 and the note`.
- **Notes.** Covered by m2's notes sentence.

**m2. `edu-fair-share-homes-durango`: the Chrome read of the online Article 5-4 isn't in the row, its notes or its citation lines.**
- **What's out of date.**
  - The notes still say only that the PDF predates O-2026-0045.
  - The LUDC citation line still ends "not compared with the enCodePlus online text (viewer frame only to the shell)", although Article 5-4 has now been compared.
  - A landlord who opens the code will see 100% and 80%, and the body doesn't say why the row gives lower figures.
- **Body.**
  - Old: `The recorded instrument for the home may set its own limits; the cautious course is to rent only to a household within the lower of the two, with its eligibility certified`
  - New: `Until the code's published text is updated it may still show the earlier limits, 100 and 80 percent, and the recorded instrument for the home may set its own; the cautious course is to rent only to a household within the lowest limit that applies, with its eligibility certified`
- **Notes.** After `so the 5-4-4-1 and 5-4-5-3 to 5-4-5-5 sentences rest on the September 2026 text.`, the script adds a sentence on the Chrome read and its result. It also adds a sentence listing round 2's additions: the code's earlier limits, the rent level from 5-4-4-1(G) and Manual Part 1, and 9.3.4's proration.
- **Citation lines.**
  - The LUDC line's sections become `§§ 5-4-4-1, 5-4-5-1, 5-4-5-3, 5-4-5-4, 5-4-5-5 (...)`. Its notes replace "not compared with the enCodePlus online text (viewer frame only to the shell)." with a sentence on the Chrome read, naming the transcript path and the result, and "5-4-5-1 line added at check round 2."
  - The O-2026-0045 LEAD line's notes gain: `The online LUDC read in Taylor's Chrome 2026-12-10 hasn't taken it in (5-4-5-1 unchanged; no 'Effective on' date after 3/20/2026).` The line stays LEAD, because the ordinance itself is unread.

**m3. `edu-watering-restrictions-durango`: one clause of 4-6-1-2(A)(1) is dropped.** The subsection reads "this Article applies to new development, redevelopment, and substantial improvements to property, and may apply to other development in accordance with Division 6-1-4, Incremental Compliance". The row stops at "substantial improvements". The omission narrows the scope, though the cautious course already covers it.
- Old: `which applies generally to new development, redevelopment and substantial improvements; an individual`
- New: `which applies generally to new development, redevelopment and substantial improvements, and to other development as the code's incremental compliance rules provide; an individual`
- Notes: a sentence quoting the clause.

**m4. `edu-vehicles-rvs-durango`: the bullet label stayed narrow after round 1, and the citation line lacks (E).**
- **The label.** Round 1 widened the bullet's text to "multifamily, nonresidential and mixed-use developments", but its label still reads "Multifamily parking areas". "Nonresidential" is left out of the label as not a rental matter. The text keeps it.
  - Old: `- **Multifamily parking areas.** Storing`
  - New: `- **Parking areas of multifamily and mixed-use developments.** Storing`
- **The citation line.** The body quotes 4-5-4-1(E) ("Sleeping in vehicles"), but the LUDC line cites only (B)(1) and (3).
  - Old: `4-5-4-1(B)(1), (3) (use of parking areas)`
  - New: `4-5-4-1(B)(1), (3), (E) (use of parking areas; sleeping in vehicles)`
- **Notes.** A sentence.

**m5. `edu-fair-share-homes-durango`: Manual 9.3.4's proration is dropped.** It reads "primary residence for 300 days a year or a pro-rated amount for a tenancy less than one year".
- Old: `as their primary residence at least 300 days a year; exceptions`
- New: `as their primary residence at least 300 days a year (prorated for a tenancy of less than a year); exceptions`

## Other checks, no finding
- **Vacation rentals.** I read 2-2-3-4.G's opening paragraph, G.2, G.3 (a, b.i, b.ii), G.4, G.6, G.15 (a, b) and 6-4-3-2(B) afresh. Every statement matches: 22 and 17; one per street segment; the second needs owner primary residence, part-time use, an audit by January 31 and more than five parcels; three per space or two plus two per bedroom; the full-time-residence alternative; the PD two-thirds consent; and three failures in six consecutive months.
- **ADU.** 2-3-2-3(D)(1)-(4), (E), (G)(1)-(2) and (L)(4) match, including "biannual", 2, 1 and 5 years, 60 days, 550 sq ft and the basement and alternative compliance exceptions, revocation, and "Effective on: 2/28/2026".
  - The state paragraph's (2)(b)(I) and (II) exceptions match.
  - "Limits parking requirements and restrictive design or dimension standards" is fair for 403(2)(a) and (c).
- **Wildlife trash.** The 665 page's 24-hour rule, $100, $4.35 for four and a half years, $100 and $200, and "Only put out garbage on the morning of pickup" all match.
- **Utility, snow, lodgers' tax, chickens, noise, recycling.** No new issue. The LUDC penalty paragraph matches 6-4-3-3(A) and (C), and 6-4-3-2(C) matches the chickens row.
- **Fire.** The title ("Recreational Fires, Open Burning and Fireworks Prohibited Year-Round, and Grills Limited in Stages 2 and 3") says no more than the page.
- **Titles and bodies.** I scanned for: unread, not read, saved, Municode, LEAD, fetch, corpus, shell, SOP, rule numbers, Claude, Taylor, "for example", e.g., checker, drafting, research, row, citation, enCodePlus, PDF, flipbook, check round, other places' names, row ids, status words and brackets.
  - The only hits are "La Plata County's own lodging tax" (the subject itself) and "revocation of the ADU approval" (the code's word).
  - Round 2's new body text adds no process words.
- **ADDS only.** No row edits a state row. Each local requirement is stated beside its state parent, and no row says a state rule is untrue.
- **For the courts.** Each "for the courts" point has a cautious course that answers it:
  - the home-rule nuisance sentence (trash, snow, vehicles, noise);
  - the trash charge;
  - the watering scope;
  - Fair Share against the rent-control ban.
- **Notes.** They carry sourcing and LEADs only. Nothing in them is landlord-facing.

## Rule 80 reads due at sync
**Round 1's passages,** listed in the round 1 report items 1-8:
- vacation rental m1 and m2;
- ADU m3 and the m4 flag;
- wildlife trash m5;
- utility m7;
- watering m8;
- fire m9;
- vehicles m10;
- Fair Share m11 and m12, and the O-2026-0045 LEAD line.

I read all of them against their sources this round, and they hold.

**This round's passages, if the script is applied:**
1. **Fair Share m1.** Read against `txt/ludc-hflip.txt` 5-4-4-1(G) ("Applicants may use sales prices and rental rates at any of the income levels shown in the pricing table") and 5-4-4-3, and against `raw/dc-37413.pdf` Part 1 ("maximum rent of any FSH affordable for households earning no more than 90% AMI" and "... 70% AMI") and 3.1. Also the Manual citation line.
2. **Fair Share m2.** Read against `derived/chrome-ludc-article-5-4-2026-12-10.txt` (5-4-5-1 at 100 and 80 percent; Effective-on dates). Also the two edited citation lines.
3. **Watering m3.** Read against LUDC 4-6-1-2(A)(1) ("and may apply to other development in accordance with Division 6-1-4, Incremental Compliance").
4. **Vehicles m4.** Read against LUDC 4-5-4-1(B)(1) and (E), and the edited citation line.
5. **Fair Share m5.** Read against Manual 9.3.4 ("or a pro-rated amount for a tenancy less than one year").

## Leads (no change this round)
- **Home-rule citation.** The trash, snow, vehicles and noise rows say "Durango is a home rule city", but only the lodgers' tax row has a citation line for the page that says so (`1524`, "As a home rule municipality"). Brighton round 3 left the same point as a lead. Optionally add a READ line for the 1524 page to those four rows.
- **ADU in a subject jurisdiction.** If Durango turns out to be within a metropolitan planning organization:
  - the city's owner-occupancy rule could not apply on non-exempt parcels (403(2)(b));
  - its 550 sq ft cap might count as a restrictive dimension standard (403(2)(c), (3)(c)).

  The row's cautious course still holds. The flag on the single-family row would then need a second look. The MPO status is still a LEAD.
- **O-2026-0045.** Read the ordinance when it is codified or the agenda pages answer. Check whether it changed 5-4-4-1, 5-4-4-3 or 5-4-5-3 to 5-4-5-5, and whether it reaches homes already restricted.
- **Stage 1 watering.** Recheck whether the April 10, 2026 declaration has ended.
- **Municode (needs-taylor item 43, folded into 38).** Unchanged from round 1.
- **Parent `edu-municipal-utility-lien-co`.** The targeted fix for 38-12-103(1)(b)(II) stands, as round 1 said.
- **Corpus manifest.** Regenerate `MANIFEST.sha256` at sync.

## Files
- **Apply script:** `/tmp/claude-1000/s/073765674145/scratchpad/dg2/tools/apply_durango_r2.py`. From the repo root:
  - Usage: `python3 -I /tmp/claude-1000/s/073765674145/scratchpad/dg2/tools/apply_durango_r2.py lease-clause-library/local [--dry-run]`
  - It works against the live files.
  - It refuses everything in any of these cases:
    - an old text isn't found exactly once (in its field and in the row's raw bytes, or once in its citation line);
    - a citation line's prefix isn't found exactly once;
    - a new line already exists, or a field count would change;
    - any unnamed field or row would change;
    - a bare LF would appear;
    - an unrecognized argument is given.
- **Quote check:** `/tmp/claude-1000/s/073765674145/scratchpad/dg2/tools/qc.py <local-clauses-CO.csv> [negatives...]`
- **Row dump:** `/tmp/claude-1000/s/073765674145/scratchpad/dg2/tools/dump.py <local-clauses-CO.csv>`
- **Scratch copies:** the test copy, the joined library and the row dump were deleted after use.
