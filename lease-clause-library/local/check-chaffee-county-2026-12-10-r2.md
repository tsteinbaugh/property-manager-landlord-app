# [Local law] Independent check, round 2: Chaffee County (unincorporated), GEOID 08015

*Checker: Claude Code, 2026-12-10. SOP rule 80, round 2 of at most 3. Read-only apart from this report and the apply script.*

## Scope and method
- **Rows:** the 11 rows ending `-chaffee-county` in `local-clauses-CO.csv` and their 38 lines in `citations-local-CO.csv`, as they stand after round 1's commit (f81da10, the last commit touching them; read with `git show --word-diff`).
- **Log:** "### Chaffee County: drafting (2026-12-10)" and "### Chaffee County: round 1 applied (2026-12-10)"; round 1's report.
- **Read whole, against the rows:**
  - Ordinance 2025-03 (OCR, all 10 pages); the Sheriff's Fire Restrictions page and Quick Guide.
  - Resolution 2024-79 (OCR, all 7 pages); Resolution 2001-04 (OCR, all 6 pages); Resolution 2017-61 with the plan (OCR, Articles I to IV; page 13 rendered to confirm "V. Failure to Pay Assessment" is numbered, image deleted).
  - Board of Health Resolution 2025-03, sections 1.7 to 1.9 and Appendix A (OCR).
  - Ordinance 2023-02: sections 1 to 26, Exhibit B pages 22 and 23 (R1004.4, G2406.2, G2445), Exhibit D pages 30 to 32 (303.3, 406.6.4, 406.6.5, 621), Exhibit E page 33 (903.3), Exhibit I (pages 39, 40).
  - Land Use Code: 1.1.4.2; 2.3.3.1 to 2.3.3.8; 2.3.4.1 to 2.3.4.3; 2.3.5.1 (whole, A to H); 2.3.7.1, 2.3.7.2; 2.6.1.3; 3.5.5.1; 5.1.3.1; 5.2.3.1; 5.2.9.4; Chapter 5.3 (5.3.1.2 to 5.3.3.6); the definitions of Bed and Breakfast, Campground or RV Park, WPRC, WRRC; Table 2.1.3.4's campground line; Appendix B's short-term rental fees.
  - The Lodging Tax page, the Ballot Measure 1A news item (dated Oct 18, 2025 in the news list's data), the DR 1003 transcript, the Land Use Code and Community Planning pages.
  - Statutes, whole sections: C.R.S. 30-15-101(1), 30-15-102, 30-15-201, 30-15-402, 30-11-107.5(1) to (2)(c), 30-28-124 (1) to (3)(b), 30-28-124.5 and 30-28-210 (repeal notes), 30-28-209 (1) to (3)(a), 35-5.5-104, 35-5.5-109(1) to (4), 35-5.5-118.5 (whole, with its HB 26-1239 source note), 18-1.3-501(1)(a.5), 18-1.3-503(1.5); 38-12-503(2), (3)(e), (4)(a) for the property maintenance row's passages.
- **Hashes:** all 52 `SOURCES.txt` entries match the files in `raw/`; all 126 `MANIFEST.sha256` entries pass `sha256sum -c`.
- **Quote check** (`ch2/tools/qc.py`, alphanumerics only, against the county text, OCR, Regulation 43 and the DR 1003 transcript): all 18 double-quoted passages in the 11 bodies and titles found. Fifteen planted near-miss negatives all absent, as they should be, among them "a permitted fire" on no-burn days, charcoal grills "at private residences and campgrounds", a lease term "90 days or longer", "three hundred (300)" licenses, "must be WPRCs and WRRCs", screened "at all times", unvented heaters "permitted", ten days to cure, "up to 10%", "a 6% increase", an eight-foot leash, inspections at three-month intervals, "1,200 sf", "thirty-one (31)" days. One real passage ("within thirty (30) days of signing") was found, as a positive control.
- **Format:** the 38 citation lines have 10 fields, CRLF, READ (36) or LEAD (2), NEEDS_REVIEW, jurisdiction 08015. The 11 rows have 20 fields, LF, NEEDS_REVIEW, inactive, ADDS. `check-local.py` passes on the live files.
- **Parents:** all 10 exist in the joined library (`library.py join`), VERIFIED and tagged CO; each row's topic matches its parent's, except the fire row's `fire-safety-grilling` under `edu-fire-code-standard-co` (as round 1 noted, following every VERIFIED fire row).
- **No research or process wording** in any body or title (searched for search, found, site, OCR, scan, row, checker, corpus, fetched, drafted, verified, lead; the hits are "site plan", "septic", "weeds found" and "found free from leakage").

## Round 1's edits, each read against its source
1. **Fire, 30-15-402 sentence:** right. 30-15-402(1) as amended by HB 26-1239 (source note: "(1) amended, (HB 26-1239) ... effective August 12") makes a violation a civil infraction, fine up to $1,000; (2)(a) adds the $10 surcharge.
2. **Fire, 30-15-201 sentence:** the classification is right ((1)(b)(I) petty offense; (1)(b)(II) class 2 misdemeanor in a forested or grassland area), but the offense is narrower than the row says: see m1.
3. **Fire, "for the courts" sentence:** right; the ordinance's "class 2 petty offense", $50 and "six months imprisonment or a $750.00 fine" don't match 30-15-402(1) or 18-1.3-501(1)(a.5)'s 120 days.
4. **Fire, call-in sentence (8.D, 7.J):** right. 8.D: "All open burning including ... all permitted burns require notification to the Chaffee County Dispatch Center before ignition"; 7.J defines "Open Burning, Open Burn, or Open Fire" as "the burning of materials wherein combustion products are emitted directly into the ambient air".
5. **Fire, "grinding metal":** right (14.C.1.d, and the Sheriff's page and guide).
6. **Fire, title "Permanent Fire Rings":** right (14.B.1.a).
7. **Short-term rentals, section 2 sentence:** the use-standards clause is right; the list's regrouping still attaches "prohibit" to covenants as well as restrictions: see m3.
8. **Short-term rentals, cap sentence and title:** right (section 3: 310 "within unincorporated Chaffee County per year"; revision "by resolution approved no later than November 1st", effective January 1 of the next year).
9. **Camping, commercial camping sentence:** "only" is rightly gone; the sentence now reads as the whole rule while 2.3.5.1 has more standards: see m6.
10. **Camping, permit conditions:** all eight 5.2.9.4.C items are now there. "Only if" against the code's "may be issued if it is demonstrated that" is kept: the subsection is headed "Requirements" (note n2).
11. **Dogs, "bi-annually":** right; the row quotes the word and says the resolution doesn't say which. The drafting sentence in notes still says the body reads it as every two years: see m8.
12. **Dogs, harboring sentence:** right (1.2: "The act of keeping and caring for a dog or of providing a premises to which the animal returns for food or shelter or care").
13. **Lodging tax, 1A sentence:** right; "a 4% increase to the county-wide lodging tax" is the news item's wording; the Lodging Tax page says "The current 1.9% Lodging Tax".
14. **Heaters, deletions bullet:** right. Exhibit E, page 33: "903.3 Unvented gas log heaters. [Delete this subsection in its entirety.]"
15. **Citation edits:** the fire line's `30-15-201(1)(b)` (changes to `(1)` with m1) and the heater line's `Exhibit E (IMC § 903.3)` are right.

## Findings

### Serious
None.

### Minor

**m1. Fire row: the state campfire offense is stated without its elements.** The row says "Leaving a campfire unattended is also a state offense". 30-15-201(1)(a) defines the offense: a person who starts or maintains a campfire commits it if they "knowingly or recklessly" fail "to reasonably attend the campfire at all times" or "to thoroughly extinguish the campfire before leaving the site". Without that, the row says more than the statute: it makes no mention of the mental state, and "unattended" alone doesn't cover failing to put the fire out.
- **Fix (script):** the sentence gives (1)(a)'s elements and cites 30-15-201(1); the citation line's `30-15-201(1)(b)` becomes `30-15-201(1)`.

**m2. Fire row: 12.B's snow-cover exception is dropped, along with the daylight rule.** 12.B: "Burns allowed only during daylight hours"; "No ignition before sunrise"; and "When the ground is continuously covered by at least six (6) inches of snow, open burning may be permitted outside the standard time restrictions, subject to approval by the Fire Chief or Fire Warden." The row gave only the noon and 2 p.m. deadlines.
- **Fix (script):** the sentence gives daylight only, no lighting before sunrise, the two deadlines, and the snow exception with its approval.

**m3. Short-term rental row: section 2's list is still regrouped.** The resolution lists three things the section doesn't supersede: "Planned Development (or Planned Unit Development) approvals or agreements contemplating short-term rentals, private covenants, or restrictions prohibiting short-term rental units". The row reads "or private covenants or restrictions that prohibit them". That limits private covenants to ones that prohibit short-term rentals, when the resolution lists private covenants on their own. In the same bullet, the historic sites "must meet the operating standards", where section 2 says "the use standards as set forth in Section 7"; the row's next clause says "use standards".
- **Fix (script):** the list is given as printed, three items with "prohibit" on restrictions only, and "operating standards" becomes "use standards".

**m4. Camping title: "Uninstalled Tiny Homes".** 2.3.7.2.A's camping equipment includes "tiny homes that are not installed according to Colorado Division of Housing requirements". A tiny home installed some other way is still camping equipment, and "uninstalled" doesn't say so.
- **Fix (script):** "Tiny Homes Not Installed to State Requirements".

**m5. Camping row: a paid stay in camping gear is called a short-term rental.** The closing paragraph says "a stay of under 30 days for pay is a short-term rental that needs a county license". Resolution 2024-79 section 1 defines a short-term rental as the rental of "all or a portion of a residential structure". The Community Planning page says the county licenses the short-term rental "of residential structures", and the code's camp cabin definition says a camp cabin "does not meet building code requirements for a residential dwelling unit". Paid camping is what 2.3.7.2.A sends to commercial camping (2.3.5) and to campgrounds (Table 2.1.3.4). As written, the row could send a landowner to a capped license that doesn't cover tents or RVs.
- **Fix (script):** "and camping for pay isn't personal camping: the code sends it to the commercial camping and campground rules above (section 2.3.7.2.A)."

**m6. Camping row: the commercial camping sentence reads as the whole rule.** 2.3.5.1 also sets supervision (C), campsite density, size and setbacks (D), sanitation, fire protection and refuse (E), seasonal limits (F), quiet hours (G) and signage (H).
- **Fix (script):** "..., with a major accessory use license, and subject to the section's standards on supervision, campsite density, size and setbacks, sanitation, fire protection, seasonal limits, quiet hours and signage (section 2.3.5.1)."

**m7. ADU row: a closed list given as examples, one item dropped; a body citation with no citation line.**
- 2.3.3.1.B lists every use an ADU may serve: single-unit detached dwellings, campgrounds / RV parks, outfitter, indoor and outdoor kennels, large and small animal veterinarians, wildlife rehabilitation, places of assembly, salvage yards and self-storage facilities. The row's "some other uses such as" makes the list open, and wildlife rehabilitation is missing.
- The body cites "Resolution 2024-79 section 5", which none of the row's citation lines covers.
- **Fix (script):** the whole list, and a new READ line for Resolution 2024-79 § 5 on the ADU row (inserted after its census line).

**m8. Dog row notes: a stale drafting sentence.** The notes still say "the body reads 'bi-annually' as every two years and quotes the word (question for the checkers)". After round 1 the body no longer does, so the notes contradict the body.
- **Fix (script):** the sentence now says the draft read it that way and round 1 left the word open. Notes only.

### Notes only (no edit)
- **n1. Trash row:** the shared-dumpster sentence gives 2.6.1.3.A's 200 feet and enclosure types but not the rest of A:
  - the access the hauler requires (A.2);
  - the pedestrian gate or opening that screens the containers (A.3.b);
  - a side or rear yard (A.4);
  - a front-yard enclosure compatible with the main building (A.5).
  A is a "may be provided ... if it is demonstrated that" standard for development review, and the sentence lists necessary conditions without claiming they are all, so no change.
- **n2. Camping row:** 5.2.9.4.C says "may be issued if it is demonstrated that", under the heading "Requirements"; the row's "only if" follows the heading and is the cautious reading. Recorded in the row's notes by the script.
- **n3. Lodging tax row:** "read in December 2026" dates the page's statement for the landlord; it isn't research wording, but "as of December 2026" would read more plainly if the row is touched again.
- **n4. Heater citation line:** its notes say "Exhibits B and D read whole"; Exhibit E's page 33 was read in round 1, as the row's notes say. No change needed.
- **n5. Fire row:** "it said none were as of September 21, 2026": the page, fetched December 10, 2026, says "NONE CURRENTLY IN EFFECT" and that restrictions were lifted "as of September 21, 2026 at noon", including the municipalities. The row's dated statement is accurate.
- **n6. Short-term rental currency:** the Community Planning page (fetched December 10, 2026) links Resolution 2024-79 as "The County's STR regulations", and LUC 5.2.3.1.B.3 cites it "as amended". The first supports currency for the text; neither settles whether the 310 cap was revised. Recorded in the row's notes by the script.
- **n7. Every Land Use Code row** says the towns "have their own rules". That follows from 1.1.4.2 and 30-28-111(1) (county zoning is unincorporated only). It doesn't claim any particular town rule.

### Checked and sound (no finding)
- **Short-term rentals:** sections 1, 3 to 8, 10 to 15 as given. Definitions whole; section 6 quoted exactly, both passages; fees $650, $400, $350 (Appendix B; the license fee is in addition to the review fee); the bed and breakfast definition. The penalty paragraph matches LUC 5.3.2.1, 5.3.2.2.B, 5.3.3.2, 5.3.3.3, 5.3.3.5 and 30-28-124(1), (2)(c), (3)(a) as amended; 30-28-124.5 is repealed (source note, HB 26-1239, August 12).
- **Lodging tax:** the 1.9 percent, "less than 30 consecutive days", 1990 and 2022 history, the DR 1003 line and DR 1485, 30-11-107.5(1)'s municipal exception and (2)(c), 5.65 percent.
- **ADU:** 2.3.3.2 to 2.3.3.8 and 2.3.4.1.B, 2.3.4.3 as given. "One ADU may be allowed"; a second "may be allowed if" both conditions are met, and both are given. The census sentence is the VERIFIED wording.
- **Camping:** 2.3.7.2.A quoted exactly; B's occupant definition exact; C's 90 days; 5.2.9.4's term, renewals and all eight conditions; the campground definition and the C (conditional) cells in Table 2.1.3.4.
- **Dogs:** sections 1.1, 1.2, 1.4, 1.5, 2.1, 3.1, 3.3, 3.5, 3.6, 4.1 to 4.4, 5.1 to 5.5, 6.2 to 6.4, 7.1. Penalties against 30-15-102(1), (2), 18-1.3-503(1.5) (up to $300, ten days) and 18-1.3-501(1)(a.5) (class 2: 120 days, $750). The vicious-dog cautious course uses 5.5's three means and D's muzzle, so it holds for the stricter case. "For the courts" is kept on shared yards and the landlord as owner.
- **Fire:** 6, 7.G, 7.J, 7.M, 8, 9, 10.A, 11.A, 11.B, 12.C, 14.A to D and 15.B as given. Stage II's exemptions are the only three, so no charcoal grills or fire pits. No-burn days quoted exactly ("even if such would otherwise constitute an exempt fire"), and the cautious course (call before any open fire; subject any fire pit or grill to restrictions) holds for Stage II and no-burn days. Dispatch (719) 539-2596 is in the Quick Guide.
- **Septic:** 1.8.C quoted exactly; two inspections at six-month intervals then yearly; the contract copy within 30 days; 1.4 permits and the repair period; 1.6 licensing; 1.7 Board of Health variances after a public hearing; Appendix A's bedroom sizing, unfinished space and no transfer inspections; 43.14.A and 43.4.O.2.a quoted or given correctly; 25-10-113 and 38-12-506 as in the VERIFIED rows.
- **Trash:** 2.6.1.3.B quoted exactly; the WPRC and WRRC definitions whole; 5.1.3.1.B.2.
- **Weeds:** Article I section I.A; the plan's weed names; Article II sections I to V (V numbered on the page image); 35-5.5-104, 109(3), (4)(a); 35-5.5-118.5(1) to (4) as amended (R&RE by HB 26-1239, effective August 12, 2026); LUC 3.5.5.1.
- **Property maintenance code:** sections 9, 18, 22, 26; Exhibit I (101.1, 103.1, 107.1, 107.3, 108.1); 30-28-209 (1)(a), (2)(c), (3)(a); 30-28-210 repealed; 38-12-503's notice and 24-hour passages.
- **Heaters:** sections 2, 4, 5 (IRC, IFGC, IMC) and 26; G2445 and IFGC 621 "Unvented room heaters are prohibited."; R1004.4, G2406.2 exceptions 3 and 4, IFGC 303.3 exceptions 3 and 4, IMC 903.3 deleted; 406.6.4 and 406.6.5 as given.
- **Local never overrides state:** every row adds. The septic and trash rows keep 38-12-506's limits, and the ADU row leaves the state ADU law's reach to its own sentence. No flags are needed.

## Code currency, row by row (for the next pass to close)
- **Can be VERIFIED once this round's fixes are applied and read (rule 80):** lodging tax, dogs, open burning, septic, weeds, property maintenance code, heaters.
  - Each rests on an instrument the county posts as current: the 1.9 percent rate on the county page and in DR 1003, July 2026; Resolution 2001-04 on the Public Notices page; Ordinance 2025-03 of February 17, 2026, linked from the Sheriff's page; Board of Health Resolution 2025-03, effective January 1, 2026; Resolution 2017-61 as "the current Weed Management Plan"; Ordinance 2023-02 with 2026-01 and 2026-02 on the Adopted Codes page.
  - The weeds row's one Land Use Code bullet (3.5.5.1) is a development-review step and doesn't hold the row.
  - Five of these rows are clean this round and untouched: lodging tax, septic, weeds, property maintenance code and heaters. The dog row's change is to its notes only. The fire row's body changes (m1, m2).
- **Wait for one currency read:** the short-term rental, ADU, camping and trash rows.
  - **What a later pass must establish, in words:** that the Board of County Commissioners adopted no Land Use Code text amendment after September 16, 2025 touching Appendix L (Resolution 2024-79), Division 2.3.3, Division 2.3.4, Section 2.3.5.1, Section 2.3.7.2, Section 5.2.9.4, Section 2.6.1.3, Section 5.1.3.1 or Chapter 5.3. For the short-term rental row, also that no resolution under Resolution 2024-79 section 3 changed the 310 cap: one approved by November 1, 2025 would take effect for 2026, one approved by November 1, 2026 for 2027. A resolution under section 4 setting a per-owner license limit would also be added to the row.
  - **Where:** the Board's agendas and minutes on the CivicClerk portal (`chaffeecoco.portal.civicclerk.com`), read in Taylor's Chrome, from September 16, 2025 to the latest posted meeting. The portal isn't blocked; a plain request returns only its JavaScript shell. The Clerk's own site refused the shell (HTTP 403).
  - **How each closes:** if nothing on those points is found, each row closes on the September 16, 2025 text, recorded in its notes. If Chrome can't render the portal either, the rows close on the county's posted code under the routine's published-record rule. The record is the Land Use Code page, fetched December 10, 2026 ("amended on September 16, 2025"), and the Community Planning page linking Resolution 2024-79 as "The County's STR regulations". The notes record that the minutes couldn't be read, and the cap sentence already tells the landlord to check the current cap.

## Rule 80: passages edited after this check (read against the source at sync)
1. Fire row: the 30-15-201 sentence (m1: 30-15-201(1)(a), (b)); the burn-times sentence (m2: Ordinance 2025-03 section 12.B, including the snow cover exception).
2. Fire row's 30-15-402 citation line: `30-15-201(1)` and its notes.
3. Short-term rental row: the section 2 "doesn't override" list and the historic sites' "use standards" (m3: Resolution 2024-79 section 2).
4. Camping row: the title (m4: LUC 2.3.7.2.A); the closing paragraph's paid-camping clause (m5: 2.3.7.2.A, Resolution 2024-79 section 1); the commercial camping sentence (m6: 2.3.5.1.C to H).
5. ADU row: the 2.3.3.1.B list (m7), and the new Resolution 2024-79 § 5 citation line.
6. Dog row: notes only (m8).
7. Round 1's passages were all read in this round (above); none needs another read except as changed here.

## Apply script
- **Path:** `/tmp/claude-1000/s/073765674145/scratchpad/ch2/tools/apply-chaffee-county-r2.py`
- **Usage:**
  - Dry run first: `python3 -I /tmp/claude-1000/s/073765674145/scratchpad/ch2/tools/apply-chaffee-county-r2.py --dry-run`.
  - Then the same command without `--dry-run`.
  - `--root DIR` points it at a copy of the repo (default: the live repo); any other argument is refused.
- **What it does:**
  - **Edits:** 14 field edits in 5 rows (7 body edits, 1 title, 6 notes edits or appends), 2 field edits in 1 citation line (citation and notes), and 1 inserted citation line.
  - **Matching:** rows are found by id, and citation lines by clause id plus their citation text. Edits replace inside the named field only, with the field's quoting kept.
  - **Refusals:** it refuses if any old text isn't found exactly once, if an append anchor isn't the end of its field, or if a match isn't unique. It also refuses if the insert is already present, or if record counts, field counts or line endings would change other than by the one insert.
  - **Never touched:** status and last_checked.
- **Tested:**
  - Dry run against the live files: all 17 operations ok, nothing written.
  - Applied to a scratch copy of the five files `check-local.py` reads: `check-local.py` OK before and after.
  - A field-by-field diff shows only the named fields changed (10 row fields, 1 citation line changed, 1 added after the ADU census line).
  - Line endings are kept: clauses 6,996 LF and 0 CRLF before and after; citations all CRLF, 2,975 lines, then 2,976. Records: 731 and 731; 2,975, then 2,976.
  - A second run on the applied copy refuses ("old text found 0 times").
  - The scratch copy has been deleted.

## Verdict
0 serious, 8 minor, 7 notes-only. Round 1's 20 field edits and 3 citation edits were read against their sources:
- Sound as made: the 30-15-402, "for the courts", call-in, grinding metal, fire title, cap, permit-list, "bi-annually", harboring, 1A, IMC 903.3 and both citation edits.
- Not finished: the section 2 regrouping (m3), the commercial camping sentence (m6), the 30-15-201 sentence's missing elements (m1), and the dog notes (m8).

This round isn't clean, so a third round (or the rule 80 reads of the passages above, if round 3 is skipped) follows the script. After that:
- Seven rows can be VERIFIED: lodging tax, dogs, open burning, septic, weeds, property maintenance code, heaters.
- Four rows wait only on the currency read above: short-term rentals, ADUs, camping, trash.
