# Colorado local rows: close-out ledger (2026-12-03)

A read-only ledger of the 117 rows in `local-clauses-CO.csv` (all NEEDS_REVIEW, is_active FALSE), built from the decision log, the `check-*.md` reports, both spot-checks (log 2026-11-25; `spot-check-2026-12-02.md`), the pilot report and reconciliation, `denver-open-sources-2026-12-02.md`, `needs-taylor.md`, the row notes and `citations-local-CO.csv`. No row or citation was edited and nothing was fetched.

## Summary

| Bucket | Rows | Places |
|---|---|---|
| **Ready to mark VERIFIED** | **27** | Denver 19, Boulder County 8 |
| **Needs one more step** (no source blocks it) | **8** | Denver 8 |
| **Needs more than one step** (Phase 4 places, not finished) | **4** | Jefferson 1, Douglas 1, Mesa 2 |
| **Blocked by a source** | **78** | Boulder 41, Frederick 22, Weld County 15 |
| Total | 117 | |

**The one source blocking 78 rows is the same read in three places: the ordinances adopted after each code download.** Boulder's corpus ends at Ord. 8767; Frederick's at Ord. 1410 (Feb. 4, 2026); Weld's at Ord. 2026-04, with 2026-08, -09, -19 (repeals and reenacts ch. 12, Licenses and Permits, and ch. 5), -20, -21 and Emergency Ord. 264 known by title only. Each log entry and each row's notes say "ordinances after the download not checked". `docs/local-law.md` says a download is never enough by itself. A later ordinance could amend a section a row states, so every row's truth depends on this read. The sources can be reached (none is logged as blocked; weld.gov answered normally on 2026-12-02). Denver did this read (council bills to Dec. 2, 2026, in `denver-open-sources-2026-12-02.md`), and Boulder County's sources are the county's live web copies (LUC edition of Aug. 6, 2026). So neither place is blocked.

Once the currency read comes back clean, these rows still need a step:
- **Ready:** 67 of the 78 (Boulder 36, Frederick 18, Weld 13).
- **Still need a step:** 11.
  - Citations to attach: 8.
  - Round 3: 2 (`city-rental-disclosures-boulder`, `edu-graffiti-frederick`).
  - Targeted fix: the two Boulder disclosure rows, for the (G) item. `city-rental-disclosures-boulder` is counted in both lists.

**The steps in "needs one more step":**
- **Rule 80 read against the page images:** 5 Denver rows. Their Residential Health Rules text was read from OCR, and the page images weren't compared (procedure item 2).
- **Citation rows:** 2 Denver rows. They have no citation line under their own `clause_id`; their sources sit on unattached lines (Denver round 2 NOTE).
- **Round 3:** 1 Denver row (`edu-weeds-landscaping-denver`). Its round 2 had FIXes, it got no round 3, and it wasn't spot-checked.

**Flags (the task's checks):**
- **No row has no check at all.** Five rows don't appear in any `check-*.md` file because their 2026-11-25 rounds were logged but not saved as files: `edu-written-lease-boulder`, `edu-solid-fuel-heat-boulder`, `edu-solid-fuel-heat-jefferson-county`, `edu-sidewalk-snow-douglas-county`, `edu-infestation-rodent-harborage-mesa-county`.
- **No row's last round left a SERIOUS finding unresolved.** Five rows had a SERIOUS finding in their last round, or a serious fix after it. Each was applied after Claude Code read the source (rule 80, logged), and no independent reader saw the fix:
  - `edu-rubbish-weeds-unsafe-structures-boulder-county` and `edu-accessory-dwelling-boulder-county` (Boulder County r3).
  - `edu-pesticide-outdoor-spills-boulder` (Boulder batch 2 r3).
  - `edu-towing-private-lots-denver` (serious fix from the open-sources read after its r3).
  - `edu-lodgers-tax-denver` (serious findings in r1 and r2; r3 minor).

  The process allows this. A light confirming read is optional.

**Counting conventions (my calls; override if you disagree):**
1. **A spot-check counts as the closing round** where it read a row whole after its last check round and found nothing, or only a minor point that a later check confirmed. This closes four rows whose series stopped after a non-clean round 2:
   - `edu-public-nuisance-denver` and `edu-short-term-rental-denver` (Denver r2 FIX, then a clean 12-02 spot-check).
   - `edu-medical-marijuana-lease-frederick` (11-25 r2, then 12-02 spot-check OK).
   - `edu-tenant-rights-notice-denver` (spot-check minor, confirmed by `check-boulder-batch2-2026-12-02-r2.md`).

   Without this convention, those rows need a round 3.
2. **An administrative rule that a row points to but doesn't state** is class (iii). Examples: Denver's snow, weed, forester and recycling rules; Boulder's city-manager rules for the 6-3-9 dates, the 6-3-11 bear standards and the tow symbol. Each such row tells the landlord to check the current rules, so its statements hold without them. The Denver 2026-12-01 log said those rows stay open until the rules are read. That predates the 2026-12-02 scale rule, and I don't count them as blockers. Reading them is still worthwhile.
3. **Effective dates.** Final publication dates of signed Denver bills (CB26-0328, CB26-0561, CB26-0565, Ord. 1567-25) are class (iii). The open-sources report says no row's text depends on the exact date.

**Classes of open items:**
- **(i)** Blocks VERIFIED: an unread or unreachable primary source the row's truth depends on.
- **(ii)** A clerk or agency question, dropped 2026-12-02.
- **(iii)** A later recheck or an unread source the row doesn't rely on; it doesn't block.

**Column key:**
- **Last clean?**
  - "yes" means the last round that covered the row found nothing in it.
  - "no, minor" or "no, serious" means the findings were applied.
- **Rule 80?** "yes" means the log says Claude Code read the source before each change made after the last check.
- **Spot-check?**
  - "row 11-25" or "row 12-02": the row itself was read.
  - "place": the place was spot-checked but not this row.
  - "none": no spot-check.
- **Citations missing:** the row has no line in `citations-local-CO.csv` under its own `clause_id`.

---

## Boulder city (0807850): 41 rows

Place spot-checked 2026-11-25 (5 rules) and 2026-12-02 (5 rows). Place-wide (i): ordinances after 8767 not read.

| id | Check series and rounds | Last clean? | Rule 80? | Spot-check? | Open items | Bucket |
|---|---|---|---|---|---|---|
| edu-deposit-interest-boulder | First five 11-25, r1-r3; ADDS change and last sentence 12-02 confirmed by batch 2 r2 | yes (batch 2 r2 OK) | yes | row 11-25, row 12-02 | (i) currency. (iii) "last month's rent exclusion (city page only)": code 12-2-2 governs, spot-check OK. Citations missing. | Blocked: currency; then attach citations |
| edu-written-lease-boulder | First five 11-25, r1-r3 | no, omissions added in r3 | yes ("Edited after the last check ... rule 80") | row 11-25 (12-2-3) | (i) currency. Citations missing. | Blocked: currency; then attach citations |
| edu-solid-fuel-heat-boulder | First five 11-25, r1-r3 | no, r3 omissions | yes | place (6-9-6 read 11-25) | (i) currency. Citations missing. | Blocked: currency; then attach citations |
| edu-required-disclosures-boulder | Batch of four 11-25, r1, r2; r3 = model-code check 12-02 | no, minor | yes (§13) | row 12-02 | (i) currency. **Unapplied finding:** batch 2 r1 says the disclosure rows' reading of 10-2.5-5 and -6 "may be wider than the text"; 12-2-4(a)(1)(G) covers 10-2.5-6 notices only. "left for a targeted fix". Point for the check, not decided: cannabis line and the 5-11-4 solvent-extraction ban. | Blocked: currency; then the (G) fix with a rule 80 read |
| edu-indoor-heat-boulder | Batch of four 11-25, r1, r2; r3 = model-code check 12-02 | no, minor | yes (§13) | row 11-25 (602.3) | (i) currency. (iii) the note "IPMC base text not in the corpus" is superseded (602 read 12-02). | Blocked: currency |
| city-rental-disclosures-boulder (lease clause, LEGAL_DUTY) | 11-25 r1, r2; "Round 3 not run" | no, r2 fixes | yes ("applied after reading") | place only (11-25 skipped it) | (i) currency. The same (G) targeted item. (iii) "recheck the city's current version" of form m16435. Citations missing. Sync: new variables to M.14. | Blocked: currency; then round 3, the (G) fix, attach citations |
| edu-rental-license-boulder | Batch 1, r1-r3 | yes (r3) | yes | row 12-02 (optional fix taken, rechecked in r3) | (i) currency. (iii) 10-3-9 and -19 pointer only. | Blocked: currency |
| edu-rental-license-fees-tax-boulder | Batch 1, r1-r3 | yes | yes | row 12-02 | (i) currency | Blocked: currency |
| edu-trash-hauling-contract-boulder | Batch 1, r1-r3 | yes | yes | place | (i) currency. (iii) city manager's 6-3-9 designated dates (the row says "may designate by regulation"). | Blocked: currency |
| edu-recycling-compost-tenants-boulder | Batch 1, r1-r3 | yes | yes | place | (i) currency | Blocked: currency |
| edu-water-sewer-owner-liable-boulder | Batch 1, r1-r3 | yes | yes | place | (i) currency. (iii) state rows `edu-utility-shutoff-statute-co` and `-landlord-account-co` need their wrap-up fix (state-row item W; the local row only points to them). | Blocked: currency |
| edu-fire-systems-sprinklers-boulder | Batch 1, r1-r3; model-code check 12-02 | no, minor | yes (§13) | place | (i) currency. (iii) IBC occupancy classes not read, not explained; 4-20-52 fee amounts not stated. | Blocked: currency |
| edu-smoking-common-areas-entrances-boulder | Batch 1, r1-r3 | no, r3 minor | yes | place | (i) currency. (iii) state row `edu-smoke-drift-waiver-co` fix (wrap-up). | Blocked: currency |
| edu-floodplain-sign-warning-boulder | Batch 1, r1-r3 | yes | yes | place | (i) currency. (iii) floodplain maps (the row is conditional on the property). | Blocked: currency |
| edu-weeds-brush-trees-boulder | Batch 1, r1-r3 | yes | yes | place | (i) currency | Blocked: currency |
| edu-sidewalks-snow-boulder | Batch 1, r1-r3 | no, r3 minor | yes | place | (i) currency. (iii) 8-2-17 standards not read, not stated. | Blocked: currency |
| edu-rats-pests-boulder | Batch 1, r1-r3 | yes | yes | place | (i) currency | Blocked: currency |
| edu-pesticide-notice-boulder | Batch 1, r1-r3 | yes | yes | place | (i) currency. (iii) 35-10-112.5(2)(c) "for the courts". | Blocked: currency |
| edu-towing-signs-boulder | Batch 2, r1-r3 | yes (r2 OK) | yes | place | (i) currency. (iii) city manager's tow-symbol regulation (the row says "under the city manager's regulations"). | Blocked: currency |
| edu-inoperable-vehicles-boulder | Batch 2, r1-r3 | yes | yes | place | (i) currency | Blocked: currency |
| edu-for-rent-signs-boulder | Batch 2, r1-r3 | yes | yes | place | (i) currency | Blocked: currency |
| edu-housing-discrimination-boulder | Batch 2, r1-r3 | yes (r3 OK) | yes | place | (i) currency. (iii) current housing-authority contacts. | Blocked: currency |
| edu-right-to-counsel-notice-boulder | Batch 2, r1-r3 | yes | yes | row 12-02 | (i) currency | Blocked: currency |
| edu-condo-conversion-notice-boulder | Batch 2, r1-r3 | yes | yes | place | (i) currency. (iii) "current details not checked (no fetches)". | Blocked: currency |
| edu-adu-second-kitchen-legal-units-boulder | Batch 2, r1-r3 | yes | yes | place | (i) currency | Blocked: currency |
| edu-short-term-rental-license-boulder | Batch 2, r1-r3 | yes | yes | place | (i) currency | Blocked: currency |
| edu-short-term-rental-tax-boulder | Batch 2, r1-r3 | yes | yes | place | (i) currency. (iii) the note "3-17-13(j) rate not read" is stale (read 12-02, log M9). | Blocked: currency |
| edu-permanently-affordable-units-boulder | Batch 2, r1-r3 | yes (r3 OK) | yes | place | (i) currency. (iii) recorded covenants and the city manager's rent tables. | Blocked: currency |
| edu-smoke-co-alarms-boulder | Batch 2, r1-r3; model-code check (r2), smoke and valet r3; wildland one-word fix | no, r3 minor | yes (§13) | place | (i) currency | Blocked: currency |
| edu-smartregs-breakers-boulder | Batch 2, r1-r3; wildland one-word fix | yes, before the one-word fix | yes (§13) | place | (i) currency | Blocked: currency |
| edu-open-burning-outdoor-fireplaces-boulder | Batch 2, r1-r3; smoke and valet follow-on and wildland fixes | no, minor | yes (§13) | place | (i) currency. (iii) the IFC 2024 balcony-grill rule wasn't found in ch. 3 or 6; nothing stated. | Blocked: currency |
| edu-valet-trash-boulder | Batch 2, r1-r3; model-code check (r2), smoke and valet r3; wildland fix | no, r3 minor | yes (§13) | place | (i) currency. (iii) IFC 202 valet definition not read, not stated. | Blocked: currency |
| edu-wildland-fences-junipers-boulder | Batch 2; wildland series r2 (`check-wildland`), r3 (`check-denver-adu-wildland`) | no, r3 minor | yes (§13) | place | (i) currency. (iii) WUI map and IWUIC base text. | Blocked: currency |
| edu-trash-containers-bears-boulder | Batch 2, r1-r3; B1 addition in pilot misses FBW r1-r3 | yes | yes | place | (i) currency. (iii) 6-3-11 bear-resistant standards (city manager rule). | Blocked: currency |
| edu-owner-fees-stormwater-transportation-boulder | Batch 2, r1-r3 | yes | yes | place | (i) currency | Blocked: currency |
| edu-pesticide-outdoor-spills-boulder | Batch 2, r1-r3 | **no, serious in r3** (applied) | yes | place | (i) currency | Blocked: currency |
| edu-public-chronic-nuisance-boulder | Batch 2, r1-r3 | yes | yes | place | (i) currency | Blocked: currency |
| edu-graffiti-removal-boulder | Batch 2, r1-r3 | yes | yes | place | (i) currency | Blocked: currency |
| edu-water-lines-meters-backflow-boulder | Batch 2, r1-r3 | yes | yes | place | (i) currency | Blocked: currency |
| edu-outdoor-lighting-boulder | Batch 2, r1-r3 | yes (r2 OK) | yes | place | (i) currency | Blocked: currency |
| edu-landmark-opportunity-zone-upkeep-boulder | Batch 2, r1-r3 | yes | yes | place | (i) currency. (iii) January 2027 recheck of the opportunity zone end date (the row says "while"). | Blocked: currency |

---

## Denver (0820000): 27 rows

Place spot-checked 2026-11-25 (2 rows) and 2026-12-02 (5 rows). Currency done: council bills to Dec. 2, 2026, read by title and followed up (`denver-open-sources-2026-12-02.md`). Place-wide (iii):
- Final publication dates of CB26-0328, CB26-0561, CB26-0565 and Ord. 1567-25.
- Pending bills 26-1841, 26-1451 and 26-1816.

| id | Check series and rounds | Last clean? | Rule 80? | Spot-check? | Open items | Bucket |
|---|---|---|---|---|---|---|
| edu-tenant-rights-notice-denver | Batch of four 11-25, r1, r2; Denver 12-01, r1, r2 | yes (12-01 r2 OK; spot-check minor confirmed by batch 2 r2) | yes | row 11-25, row 12-02 | Citations missing (sources on unattached lines 3, 14; r2 NOTE). (iii) city forms newer than Nov. 2025. | Step: attach citations |
| edu-recycling-denver | Batch of four 11-25, r1, r2; Denver 12-01, r1, r2 | yes (12-01 r2 OK, content checked) | yes | row 11-25 (48-130 to 48-134) | Citations missing (line 26 unattached). (iii) city recycling rules (the row says "as city rules require"); the notes' "in part" is stale. | Step: attach citations |
| edu-lease-copy-denver | Denver 12-01, r1, r2 | yes (r2 OK; spot-check minor confirmed by batch 2 r2) | yes | row 12-02 | (iii) Ord. 1567-25 publication date | **Ready** |
| edu-sidewalk-denver | Denver 12-01, r1, r2 | yes (r2 OK; spot-check optional item confirmed by batch 2 r2) | yes | row 12-02 | (iii) manager's snow rules (the row says to check them); CB26-0328 date | **Ready** |
| edu-weeds-landscaping-denver | Denver 12-01, r1, r2 | no, r2 2 FIX applied; no round 3 | yes | place | (iii) weed and forester rules; 26-1451 pending | Step: round 3 |
| edu-short-term-rental-denver | Denver 12-01, r1, r2; 12-02 spot-check read whole: OK | yes (spot-check, convention 1) | yes (r2 fix; open-sources edit, 11.8.10.1) | row 12-02 | (iii) director's rules, insurance limits, 32-110 fees (not stated) | **Ready** |
| edu-public-nuisance-denver | Denver 12-01, r1, r2; spot-check minor, confirmed by batch 2 r2 | yes (convention 1) | yes | row 12-02 | none open | **Ready** |
| city-tenant-rights-notice-denver (lease clause, now OPTIONAL) | Denver 12-01, r1 OK, r2 OK | yes | n/a (no edit after r1, apart from Taylor's tag decision) | place | App: city-level "Give the tenant" entry (backlog, not a VERIFIED step) | **Ready** |
| edu-rental-license-denver | Pilot misses Denver, r1-r3; open-sources edit after r3 | yes (r3) | yes | place | (ii) how the city reads 32-105(b)'s "and" (the row sends the landlord to the city). (iii) Ord. 1567-25 date. | **Ready** |
| edu-housing-standards-denver | Pilot misses Denver, r1-r3 | yes | yes | place | **Residential Health Rules read from OCR (`city/9.txt`), "page images not compared"** (procedure item 2). (iii) the city says the rules are being updated. | Step: rule 80 read of the page images |
| edu-indoor-heat-denver | Pilot misses Denver, r1, r3 | yes | yes | place | Rule 2-207(A)-(B) from OCR, "page image not compared" | Step: rule 80 read of the page images |
| edu-hot-water-temperature-denver | Pilot misses Denver, r1, r3 | yes | yes | place | Rule 2-207(C) from OCR, "page image not compared" | Step: rule 80 read of the page images |
| edu-required-utilities-shutoff-denver | Pilot misses Denver, r1, r3 | yes | yes | place | Rule 4-404 "read on the saved OCR copy" | Step: rule 80 read of the page images |
| edu-pests-shared-areas-denver | Pilot misses Denver, r1, r3 | yes | yes | place | Rule 2-215 "from the saved OCR copy" | Step: rule 80 read of the page images |
| edu-vacating-building-notice-denver | Pilot misses Denver, r1-r3 | yes | yes | place | none | **Ready** |
| edu-sale-preservation-notices-denver | Pilot misses Denver, r1-r3 | no, r3 minor | yes | place | (iii) CB26-0561 publication date | **Ready** |
| edu-housing-discrimination-denver | Pilot misses Denver, r1-r3 | yes | yes | place | none | **Ready** |
| edu-neglected-derelict-property-denver | Pilot misses Denver, r1-r3 | no, r3 minor | yes | place | none | **Ready** |
| edu-graffiti-fences-denver | Pilot misses Denver, r1-r3; open-sources edit | yes (r3) | yes | place | none | **Ready** |
| edu-energize-denver | Pilot misses Denver, r1-r3 | yes | yes | place | (iii) CB26-0565 publication date | **Ready** |
| edu-equipment-replacement-denver | Pilot misses Denver, r1-r3; open-sources edit | yes (r3) | yes | place | (iii) 10-20(d) electric-only rules (the row says to check the current code) | **Ready** |
| edu-city-trash-sewer-charges-denver | Pilot misses Denver, r1, r3; open-sources edit | yes (r3) | yes | place | (iii) 56-114 hearing steps and the rates (not stated) | **Ready** |
| edu-towing-private-lots-denver | Pilot misses Denver, r1-r3; **serious fix** after r3 (55-262(b)) | no, r3 minor; then the serious fix | yes | place | (ii) the county court fine schedule (none published); 54-419(d)(3) sign distances "with the city" | **Ready** (flag: the serious fix after the last check had only the rule 80 read) |
| edu-marijuana-plant-limit-denver | Pilot misses Denver, r1-r3 | no, r3 minor | yes | place | (iii) CB26-0328 publication date (signed text read) | **Ready** |
| edu-income-restricted-units-denver | Pilot misses Denver, r1-r3 | no, r3 minor | yes | place | none | **Ready** |
| edu-lodgers-tax-denver | Lodging tax, r1-r3; open-sources edit after r3 | no, r3 minor (serious in r1, r2) | yes | place | (iii) 53-61 furnished rentals; 53-8 to 53-15 and 53-21 to 53-27 (not stated). The state row `edu-rent-tax-co` fix is wrap-up (needs-taylor item 18). | **Ready** |
| edu-accessory-dwelling-denver | Denver ADU, r1-r3 | **yes (r3 clean)** | yes | place | (iii) the PUD lots point is noted, not stated | **Ready** |

---

## Frederick (0828360): 22 rows

Place spot-checked 2026-11-25 (5 rules) and 2026-12-02 (5 rows). Frederick is a statutory town (DOLA LGIS, 2026-12-02). Place-wide (i): ordinances after Ord. 1410 (Feb. 4, 2026) not read. Place-wide (iii): chapters 2, 3 and 5 were not in the download (a search gap, not a row's truth).

| id | Check series and rounds | Last clean? | Rule 80? | Spot-check? | Open items | Bucket |
|---|---|---|---|---|---|---|
| edu-water-subbilling-frederick | Frederick 11-25, r1, r2; spot-check fix (batch 2 r2 OK); pilot misses FBW r2, r3 (tag); water clause r1, r2 | yes (batch 2 r2 OK; FBW r3 confirmed the tag) | yes | row 11-25, row 12-02 | (i) currency | Blocked: currency |
| edu-furnished-heat-frederick | Frederick 11-25, r1, r2; FBW r2, r3; model-code edit after r3 | no, r3 minor | yes (§13) | row 11-25, row 12-02 | (i) currency. (iii) Ord. 1408 effective date; 10-7(e) proviso; the 602.2 lead superseded (602 read 12-02). | Blocked: currency |
| edu-medical-marijuana-lease-frederick | Frederick 11-25, r1, r2; 12-02 spot-check read whole: OK | yes (convention 1) | yes | row 12-02 | (i) currency. Citations missing. | Blocked: currency; then attach citations |
| edu-sidewalk-snow-frederick | Frederick 11-25, r1, r2; F1 addition in FBW r1-r3 | yes (FBW r3) | yes | row 11-25 | (i) currency | Blocked: currency |
| edu-town-utility-lien-frederick | Frederick 11-25, r1, r2; F8 addition in FBW r1-r3 | no, r3 minor (R3-1) | yes | row 12-02 | (i) currency | Blocked: currency |
| edu-weeds-rubbish-frederick | Frederick 11-25, r1, r2; spot-check serious fix; batch 2 r2 (R2-M6); batch 2 r3 OK | yes (batch 2 r3) | yes | row 12-02 | (i) currency. (iii) the town's fee resolution (cost plus 5 percent; no fee stated). Citations missing. | Blocked: currency; then attach citations |
| edu-graffiti-frederick | Frederick 11-25, r1, r2; one-sentence 31-15-401 fix from the Frederick r3 sweep | no, r2 fixes; no round 3 | yes | place | (i) currency. Citations missing. | Blocked: currency; then round 3, attach citations |
| edu-water-leaks-frederick | Frederick 11-25, r1, r2; Frederick 12-02 r3 sweep fix; water clause r1 (S4, serious, the tag), r2 | yes (water clause r2 OK for this row) | yes | place | (i) currency. (iii) water plan and ch. 1 notice procedure (not stated). Citations missing. | Blocked: currency; then attach citations |
| edu-water-service-line-freeze-frederick | Frederick 12-02, r1-r3; F7 addition in FBW r1-r3 | yes (FBW r3) | yes | place | (i) currency | Blocked: currency |
| edu-backflow-testing-frederick | Frederick 12-02, r1, r2 (clean); Reg. 11 series: septic and backflow (r2), model-code check (r3) | no, r3 minor | yes (§13) | place | (i) currency | Blocked: currency |
| edu-right-of-way-landscaping-frederick | Frederick 12-02, r1-r3 | no, r3 minor | yes | place | (i) currency | Blocked: currency |
| edu-dangerous-places-frederick | Frederick 12-02, r1, r2 (clean); F9 addition in FBW r1-r3 | yes (FBW r3) | yes | place | (i) currency | Blocked: currency |
| edu-business-license-frederick | Frederick 12-02, r1-r3 | no, r3 minor | yes | place | (i) currency. (ii) Town Clerk question (dropped; the row gives the cautious course). | Blocked: currency |
| edu-junked-commercial-vehicles-frederick | FBW r1-r3 | no, r3 minor | yes | place | (i) currency | Blocked: currency |
| edu-rodent-pests-frederick | FBW r1-r3 | yes | yes | place | (i) currency | Blocked: currency |
| edu-solid-fuel-heat-frederick | FBW r1-r3 | no, r3 minor | yes | place | (i) currency. (iii) how the state now declares high pollution days; the ordinance's effective date. | Blocked: currency |
| edu-historic-landmark-upkeep-frederick | FBW r1-r3 | yes | yes | place | (i) currency. (iii) the town register (which properties) isn't in the corpus. | Blocked: currency |
| edu-contractor-license-frederick | FBW r1-r3 | yes | yes | place | (i) currency. (iii) IBC and IRC 105.2 exempt-work lists (not stated); effective date. | Blocked: currency |
| edu-boarding-rooming-house-frederick | FBW r1-r3 | no, r3 minor | yes | place | (i) currency. (iii) the note "16-4-130 not read" is stale (read in FBW r1). | Blocked: currency |
| edu-outdoor-lighting-frederick | FBW r1-r3 | yes | yes | place | (i) currency (LUC effective June 1, 2026; ordinances after 1410) | Blocked: currency |
| edu-lodging-tax-frederick | Lodging tax, r1-r3 | no, r3 minor | yes | place | (i) currency. (iii) DR 1003 omits Frederick; the row rests on the town code. | Blocked: currency |
| water-subbilling-disclosure-frederick (lease clause, CONDITIONAL/CONSTRAINED) | Water clause, r1-r3 | **yes (r3 clean)** | yes | place | (i) currency. Sync work (applicability rule, landlord holds the town account, hide the state clause) is app work, not a VERIFIED step. | Blocked: currency |

---

## Weld County (08123): 15 rows

Place spot-checked 2026-11-25 (both early rows) and 2026-12-02 (5 rows). Place-wide (i): ordinances after Ord. 2026-04 not read: 2026-08, -09, -19 (ch. 12 licenses; could hold a lodging or STR license), -20, -21 and Emergency Ord. 264. Ord. 2026-19 also bears on the log's "no short-term rental rule" absence.

| id | Check series and rounds | Last clean? | Rule 80? | Spot-check? | Open items | Bucket |
|---|---|---|---|---|---|---|
| edu-sewage-system-weld | First five 11-25, r1-r3 | no, r3 omissions | yes | row 11-25, row 12-02 | (i) currency. (iii) Ord. 2026-07 adoption date; city sewer rules (other places' rows). Citations missing. | Blocked: currency; then attach citations |
| edu-septic-maintenance-weld | First five 11-25, r1-r3 | no, r3 omissions | yes | row 11-25, row 12-02 | (i) currency. Citations missing. | Blocked: currency; then attach citations |
| edu-oil-gas-notices-weld | Weld 12-02, r1, r2 (r2 OK) | yes | yes | row 12-02 (minor, confirmed by batch 2 r2) | (i) currency | Blocked: currency |
| edu-home-business-permit-weld | Weld 12-02, r1, r2 | yes | yes | place | (i) currency | Blocked: currency |
| edu-homes-allowed-on-a-lot-weld | Weld 12-02, r1, r2; W1 addition in FBW r1-r3 | yes | yes | row 12-02 | (i) currency | Blocked: currency |
| edu-permit-manufactured-homes-rvs-weld | Weld 12-02, r1-r3 | yes (r3 OK for this row) | yes | place | (i) currency. (iii) IBC ch. 1 (no building-code penalty stated). | Blocked: currency |
| edu-pet-livestock-limits-weld | Weld 12-02, r1-r3 | no, r3 minor | yes | place | (i) currency | Blocked: currency |
| edu-heavy-junk-vehicles-weld | Weld 12-02, r1, r2 | yes | yes | place | (i) currency. (iii) Appendix 6-A traffic fines. | Blocked: currency |
| edu-meth-lab-report-weld | Weld 12-02, r1, r2 | yes | yes | row 12-02 | (i) currency. (iii) whether the article reaches towns (the row says the code doesn't state it). | Blocked: currency |
| edu-cistern-drinking-water-weld | Weld 12-02, r1, r2 | yes | yes | place | (i) currency | Blocked: currency |
| edu-noxious-weeds-weld | Weld 12-02, r1, r2 | yes | yes | place | (i) currency. (iii) C.R.S. 35-5.5 remedies (not stated). | Blocked: currency |
| edu-stormwater-watercourses-weld | Weld 12-02, r1-r3 | no, r3 minor | yes | place | (i) currency. (iii) MS4 area map (the row is conditional on the area). | Blocked: currency |
| edu-county-road-right-of-way-weld | Weld 12-02, r1, r2 | yes | yes | place | (i) currency. (iii) C.R.S. 18-9-107, 43-5-301 (not described). | Blocked: currency |
| edu-unpermitted-septic-vaults-weld | Weld 12-02, r1, r2 | yes | yes | place | (i) currency | Blocked: currency |
| edu-outdoor-lighting-weld | Weld 12-02, r1, r2 | yes | yes | place | (i) currency. (iii) C and I zone lighting not read (A, R, E stated). | Blocked: currency |

---

## Boulder County, unincorporated (08013): 8 rows

Spot-checked 2026-12-02 (5 rows). Sources are the county's live web copies (LUC edition of Aug. 6, 2026; OWTS Regulations effective Sept. 24, 2026). (iii) No later LUC amendment is recorded either way, so confirm at the next pass.

| id | Check series and rounds | Last clean? | Rule 80? | Spot-check? | Open items | Bucket |
|---|---|---|---|---|---|---|
| edu-rubbish-weeds-unsafe-structures-boulder-county | Boulder County r1-r3 | **no, serious in r3** (applied) | yes | place | none | **Ready** (flag: serious r3 fix had only the rule 80 read) |
| edu-meth-affected-property-boulder-county | Boulder County r1, r2 | yes (r2 OK) | yes | row 12-02 | (iii) which towns have no health agency (the row states the territory rule); signed scan not seen (the county's accessible copy read) | **Ready** |
| edu-septic-permit-maintenance-boulder-county | Boulder County r1-r3; Reg. 43 edits; septic and backflow r3 (last) | no, minor | yes (§13) | row 12-02 (optional item, confirmed by batch 2 r2) | (iii) 43.6.A.2.j ADU sizing (not stated); towns | **Ready** |
| edu-short-term-rental-boulder-county | Boulder County r1, r2 | yes (r2 OK) | yes | row 12-02 | (iii) which cities consented (the row sends those to the city's rules); fee schedule and guidelines (not stated) | **Ready** |
| edu-accessory-dwelling-boulder-county | Boulder County r1-r3 | **no, serious in r3** (applied) | yes | row 12-02 | Proposed flag on `edu-no-single-family-zone-lease-limit-rule-co` (not a VERIFIED step) | **Ready** (same flag as rubbish) |
| edu-household-pet-limit-boulder-county | Boulder County r1, r2 | yes | yes | place | none | **Ready** |
| edu-home-marijuana-grow-boulder-county | Boulder County r1, r2 | yes | yes | place | (iii) 25-1.5-106(8.5) not read (not relied on) | **Ready** |
| edu-household-definition-boulder-county | Boulder County r1, r2 | yes | yes | row 12-02 | none | **Ready** |

---

## Phase 4 places (started 2026-11-25, paused for the pilot): 4 rows

None of these places has been spot-checked or reconciled, and none has its whole corpus read.

| id | Check series and rounds | Last clean? | Rule 80? | Spot-check? | Open items | Bucket |
|---|---|---|---|---|---|---|
| edu-solid-fuel-heat-jefferson-county (08059) | 11-25 r1, r2 (log only) | no ("round 2 edits are unchecked by a third reader") | yes (applied after reading) | none | Place not finished: zoning hits, Jefferson County Public Health rules. Citations exist. | More steps: round 3, spot-check, finish the place |
| edu-sidewalk-snow-douglas-county (08035) | 11-25 r1, r2 (log only) | no | yes | none | Place not finished: OCR of 17 scanned ordinances; zoning resolution unsaved (needs-taylor item 21); O-23-001 403 logged | More steps: round 3, spot-check, finish the place |
| edu-infestation-rodent-harborage-mesa-county (08077) | 11-25 r1 (log only) | no ("unchecked by a second reader") | yes | none | Place not finished: was the LDC update adopted | More steps: rounds 2 (and 3), spot-check |
| edu-rubbish-mesa-county (08077) | 11-25 r1 (log only) | no | yes | none | **Health department's Rubbish, Refuse and Garbage Code "not yet read"** (same subject; may add owner duties) | More steps: read the health code, rounds 2 (and 3), spot-check |

---

## Next steps, by place

**Denver: 8 rows to close, then 27 of 27 ready**
1. Read the five Residential Health Rules passages on the page images of the saved city copy (`city/9.txt` source PDF), and log the reads as rule 80 reads:
   - 2-207(A)-(C) for indoor heat and hot water;
   - 2-215 for pests;
   - 4-404 for utilities;
   - the rules the housing-standards row summarizes.
2. Attach citation rows under their own `clause_id` for `edu-tenant-rights-notice-denver` (27-240, 27-195(d), 27-200, 27-203, 2-283, 2-293) and `edu-recycling-denver` (48-130, 48-133 to 48-137).
3. Run round 3 on `edu-weeds-landscaping-denver`.
4. Optional, not blocking: find and read the city's snow, weed, forester and recycling rules; recheck the pending bills and the four publication dates at the next pass.

**Boulder County: ready now (8 of 8).**
- Optional: a confirming read of the two serious r3 fixes (rubbish, ADU), and a check for LUC amendments after Aug. 6, 2026.

**Boulder city: blocked on one read (41 rows)**
1. List and read the city ordinances adopted after Ord. 8767. Note every section any row cites that changed, then rule 80 read and fix those rows. If none changed, 36 rows are ready.
2. Make the (G) targeted fix to `edu-required-disclosures-boulder` and `city-rental-disclosures-boulder`. Item (G) is 10-2.5-6 chronic nuisance notices only (batch 2 r1, M2). Decide the cannabis and 5-11-4 solvent-extraction point at the same time.
3. Run round 3 on `city-rental-disclosures-boulder` after that fix.
4. Attach citation rows for `edu-deposit-interest-boulder`, `edu-written-lease-boulder`, `edu-solid-fuel-heat-boulder` and `city-rental-disclosures-boulder`. Their sources are now only on unattached lines 59-61, 71 and 90.

**Frederick: blocked on one read (22 rows)**
1. List and read the town ordinances after Ord. 1410 (Feb. 4, 2026). frederick.municipal.codes shows a bot check, so use the town's own agenda and ordinance pages, or Taylor's download. Rule 80 read and fix any row a changed section reaches. If none changed, 18 rows are ready.
2. Run round 3 on `edu-graffiti-frederick`.
3. Attach citation rows for `edu-medical-marijuana-lease-frederick`, `edu-weeds-rubbish-frederick`, `edu-graffiti-frederick` and `edu-water-leaks-frederick`. Their sources are now only on unattached lines 36, 39, 42, 57 and 98.

**Weld County: blocked on one read (15 rows)**
1. Read Ords. 2026-08, -09, -19, -20, -21 and Emergency Ord. 264, with 2026-19 first. If 2026-19 adds a short-term rental or lodging license, draft a row and revisit the "no STR rule" absence in the log. Rule 80 read and fix any row a changed section reaches. If none changed, 13 rows are ready.
2. Attach citation rows for `edu-sewage-system-weld` and `edu-septic-maintenance-weld`. Their sources are now only on unattached lines 85 and 93.

**Phase 4 (Jefferson, Douglas, Mesa): not close-out candidates yet.**
- Finish each place first: corpus, search and reconciliation.
- Then run the remaining check rounds and a spot-check.
- For Mesa, read the health department's rubbish code before the rubbish row's round 2.

**These don't block VERIFIED, but are needed before a place goes live:**
- **Flags:** the proposed "Exception due to local rule" flags. Boulder has five plus one candidate, and three on deposit interest; Boulder County has one; Denver has five candidates. Place reviews were dropped 2026-12-02, so these are now drafting calls.
- **State-row wrap-up fixes:**
  - `edu-utility-shutoff-statute-co` and `edu-utility-landlord-account-co`;
  - `edu-smoke-drift-waiver-co`;
  - `edu-rent-tax-co`.
- **App:**
  - in-limits confirmation;
  - a code watch per place;
  - Denver's city-level "Give the tenant" entry;
  - the Frederick clause's applicability rule.
