# Colorado pilot report (2026-11-25)

| Place | Code got how | Check | Blind pass | Found only by the blind pass |
|---|---|---|---|---|
| Denver | Taylor's download; scans and garbled pages had to be decoded | words + read sections | 134 YES, 21 UNSURE, 244 NO | several owner duties; 11 YES rows named as overstated in the log |
| Frederick | Taylor, chapter by chapter | 17 leads | 59 YES, 32 UNSURE, 303 NO (with NEW rows) | prostitution control, graffiti, park fee, permits, fire lines |
| Boulder | Taylor, 4 PDFs | main landlord sections | 108 YES, 19 UNSURE, 282 NO (with NEW rows) | graffiti, flood sign, nuisance duty, odor, stove heat |
| Weld County | Taylor, 4 PDFs | whole-code word search | 40 YES, 21 UNSURE, 343 NO (404 rows) | owner's sewage duty, septic upkeep, oil and gas notice to lessees, farm-home rental limit, home-business permit; some contain the searched words, so hits weren't all read |
| Boulder County | its website | pages, ordinances, land use code; septic unread | not run | - |

YES/NO counts are the agents' and not comparable between places (NEW rows; stretched topics).

## What we learned
1. The full pass found owner duties the word search missed (search-term test in the log, with its limits). Denver's agent took about 42 minutes by its notification; Frederick's and Boulder's times weren't confirmed (an earlier draft gave figures that can't be traced).
2. It overstates: broad topics stretched to narrow rules, park-only rules, repeats. A second read is needed before any row.
3. A code download isn't current. Denver's was out of date (CB26-0565); Weld Ord. 2026-04 repealed and reenacted chs. 2, 21 and 23 with amendments, and is in the download's citations; Frederick's Land Use Code is a separate 2026 document.
4. Adopted model codes (IPMC, IFC) aren't in any download. Weld deletes the IPMC's maintenance chapters; Frederick and Boulder keep them.
5. Downloads by Taylor work for Municode and frederick.municipal.codes, which block the tools. This is the slow step for the rest of Colorado.

## Not done under Phase 3 (the report is a draft until these are)
Denver's ordinances since the export beyond those read; conflict-with-state-law check on each rule; Boulder County blind pass and septic rules; model-code text.

## Recommendation (for Taylor)
Use the full pass first wherever a code can be got, words as a cross-check; draft rows only after the second read. Projection of length: not yet possible (needs the usage figure and the download time per place).

## Phase 3 results (2026-11-25, evening): report done, pilot NOT finished
- **Rows drafted (all inactive, NEEDS_REVIEW):**
  - Boulder: 5 education rows and 1 lease clause (city disclosures, Legal duty)
  - Frederick: 8 education rows
  - Denver: 2 education rows
  - Weld County: 2 education rows
  - Boulder County: none
- **Independent check:** every row had at least 2 rounds by fresh agents; the first five rows had 3. Each round found real errors: wrong subsections, overstated penalties or eviction grounds, missing deadlines, renumbered sections. No row was right after one round.
- **Spot-check:** 14 rules read against the code and, where one existed, a city or county page. One unsupported phrase was removed and no misstatements were found (decision log).
- **Misses the process caught:**
  - Boulder's lease clause under 12-2-4 (Taylor caught it, not the passes).
  - Section numbers cited by an old ordinance (Boulder 12-2-4 points to repealed and renumbered sections).
  - A town permitting what state law forbids (Frederick water sub-billing).
  - Model-code text not in any download (IPMC base text).
- **Usage:** weekly usage was 53% at the start (Nov 24 evening) and 56% mid-afternoon Nov 25; the end figure is Taylor's to read. A check round cost about 85,000 to 130,000 tokens per agent.
- **Time per place:** the commit times can't show it, because commits were made in batches. Denver's blind pass took about 42 minutes; the others weren't timed.
- **Projection:** not reliable yet. The pilot covered 5 places, 18 rows, in about one local day, and Colorado has about 270 municipalities and 64 counties. Most small places will have few or no rental rules, but each still needs its code downloaded and read. At the pilot's pace, Colorado alone would take many local days. The slow steps are Taylor's manual downloads and the 2 to 3 check rounds per row.
- **Still open before any row goes live:**
  - How city and state rows show (needs-taylor item 10).
  - The app knowing whether a property is inside city limits.
  - Whether Frederick is home rule.
  - Boulder County's blind pass and septic rules.
  - The model-code base text.

## Pilot places still open (2026-11-25, 10 PM; Taylor: finish the pilot first next local day)
Phase 4 was started early, before these were finished. The plan requires zero unexplained misses before Phase 4.
- **Boulder County:** blind full pass not run; septic regulations read in part.
- **Denver:** found but not drafted: short-term rentals, nuisance, sidewalk, vegetation, the 27-240(a) lease copy. 2-283(c) unread.
- **Boulder (city):** whole code not searched (main landlord sections only); other rules not drafted.
- **Weld County:** search partial; not every word hit read.
- **Frederick:** insect screens wait on the IPMC base text; home rule unsettled.
- **All five:** recheck the earlier rows for other required local lease clauses (e.g. Denver's tenant rights notice, Boulder's written lease); confirm zero unexplained misses in the comparison.

## Pilot close-out (2026-12-02): every miss closed; rows await Taylor's place reviews
The final reconciliation (`pilot-reconciliation-2026-12-02.md`) found unexplained misses in four of the five places. Every one is now closed.
- **Denver (D1 to D20):** 17 new rows (D1 to D16), including the rental license, housing standards, indoor heat, hot water, the required-utility shutoff ban, sale and preservation notices, housing discrimination, private-lot towing and the plant limit. D17 to D20 have no-row reasons in the log.
- **Frederick (F1 to F15):** 7 new rows: vehicles, rodents, solid fuel, historic landmarks, contractor licensing, boarding houses and outdoor lighting. There are 4 additions to existing rows (F1, F7, F8, F9), and F11 to F14 have no-row reasons.
- **Boulder city (B1) and Weld County (W1):** each became an addition to an existing row. W2 and W3 have no-row reasons.
- **Boulder County:** none (LUC 18-138 was fixed on 2026-12-01).
- **Checks:** every new row and addition had three independent rounds (`check-pilot-misses-*-2026-12-02-r1` to `-r3`). Claude Code read the round 3 fixes against the source (rule 80).
- **Lease text:** `city-tenant-rights-notice-denver` is now Optional (Taylor's answer). For Boulder deposit interest, `city-rental-disclosures-boulder` item 3 already gives the lease notice. The state entry gets an "Exception due to local rule" note, shown only for properties inside city limits (Taylor, 2026-12-02).

**Rows now:** 109 in the five places (Boulder city 41, Denver 25, Frederick 20, Weld County 15, Boulder County 8). All are inactive and NEEDS_REVIEW, as the plan requires, until Taylor's place review of each.

**Statement:** zero unexplained misses. Every rule found by the blind passes, the whole-code searches and the earlier reads has a row, an addition or a recorded reason.

**Still open (not misses):**
- **For Taylor's place reviews:**
  - **Flags proposed:** five plus one for Boulder, three for deposit interest, one for Boulder County. The flag on the state row's title is recommended.
  - **Candidate flags once Denver's rows are reviewed:** `edu-rental-inspection-co`, `edu-heating-duty-co`, `edu-confirmed-absences-habitability-co`, `edu-no-water-heater-temperature-rule-co`, `edu-security-devices-co`.
- **Sources not yet read:**
  - **Denver:** CB26-0328's signed text and publication date; the effective dates of CB26-0561, CB26-0565 and Ord. 1567-25; CB26-1435 (ch. 54 art. VII); Zoning Code 11.8.2 and 11.8.10; ch. 32; the 2025 Building and Fire Code amendment files.
  - **Other places:** see the reconciliation, section 7.
- **Model codes not in any download:**
  - IPMC, IFC, IBC and IWUIC 2024 base text; state Regulation 43 and 5 CCR 1002-11.
  - Eleven rows cite them, and two rules wait on them: Boulder 9-8-5 and Frederick's insect screens. See the reconciliation, section 8.
- **Decisions:**
  - Whether Frederick 13-3-319(b) gets a CONDITIONAL Legal duty addendum.
  - Consistency calls for every place: lodging taxes; rules that bind "any person"; address posting.
  - The `edu-water-leaks-frederick` tag.
- **For the app (at wrap-up, to the backlog):**
  - A city-level "Give the tenant" entry for Denver's notice (`tenantDocumentsData.js` is per state).
  - Knowing that a property is inside a place's limits.
  - Watching local codes for changes.
- **Usage:** the end reading for this research day is Taylor's to give at wrap-up.
- **Lesson:** almost every miss was found and read on 2026-11-24/25, then left off the drafting list. The search terms weren't the cause. From Phase 4 on, each place's drafting list is built from every YES and UNSURE item and every READ citation row, and a reconciliation like this one runs before the place is called done.
