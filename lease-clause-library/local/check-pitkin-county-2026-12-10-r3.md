# [Local law] Pitkin County, unincorporated (GEOID 08097): independent check, round 3 of 3 (2026-12-10)

Checker: a fresh Claude Code agent. It worked read-only from:
- the saved corpus, `~/local-corpus-build/CO/pitkin-county/`;
- the 2026 C.R.S. text in `~/local-corpus-build/CO/_state/statutes/` (titles 18, 25, 29, 30, 35, 38);
- the joined library (`library.py join`; the scratch copy is deleted).

Nothing was fetched. Status and last_checked are untouched.

## Counts
- **Rows checked:** all 11 `-pitkin-county` rows, read whole as a landlord reads them. Round 2's 17 edits were each read in their sentence against the source.
- **Citation lines:** 34 (32 READ, 2 LEAD), 10 fields each, CRLF throughout (the file has 2,510 CRLF lines and no bare LF). The clauses file is LF only (6,108 LF), 638 data records, 20 fields each.
- **Findings: 2 serious, 4 minor.**
- **Rows with no finding of their own:** deed-restricted. (Every county-code row is touched by S1, a notes sentence and a LEAD line only.)
- **Fixes:** 15 field edits on 10 rows (CO detectors bodyText; heating title; septic bodyText; notes on 10 rows), 1 citation line changed and 11 citation lines added (1 READ, 10 LEAD). They are in `/tmp/claude-1000/s/073765674145/scratchpad/pk3/tools/apply_pitkin_county_r3.py`.
- **Script test:** run on a scratch tree holding `check-local.py` and the five CO files it reads (places, local-clauses, citations-local, topics, subjects).
  - 27 edits applied. A cell diff showed only the named cells changed: notes on the STR, caretaker, CO detectors, heating, noise, trash, septic, weeds, dogs and household rows; CO detectors and septic bodyText; heating title.
  - The clauses file kept 639 records (with the header), LF only, 20 fields. The citations file went to 2,521 CRLF lines, 10 fields each; its first 2,481 lines are byte-identical; 45 Pitkin County lines.
  - `check-local.py`: OK.
  - A second run refused and wrote nothing. `--bogus` was refused.
  - A `--dry-run` against the live files passes (27 edits). The scratch tree is deleted.
- **SHA-256:** all 69 `raw/` files match `SOURCES.txt`; all 221 `MANIFEST.sha256` entries pass; the statute PDFs for titles 18, 25, 29, 30, 35 and 38 pass their manifest.
- **Quote check** (`pk3/tools/qc.py`, punctuation-folded, over every corpus text, the OCR page and the six C.R.S. titles): all 17 double-quoted passages of 12 characters or more in titles, bodies and notes were found.
- **Planted near misses:** all 18 absent:
  - "locating or retrieving tame game"
  - "in a vicious or threatening manner"
  - "Mailed notifications are required for renewal applications"
  - "Install new batteries in any required CO detector at the end of a lease"
  - "Solid fuel burning devices do not include gas log fireplaces, pellet stoves"
  - "... may be replaced" (for 6.12.030(B)'s "may be repaired")
  - "the conditional acceptance document may be renewed"
  - "Short-Term Rental Impact Study dated September 2026"
  - "Implementation of Recommended Actions, adopted by BOCC"
  - "invisible fencing system shall not"
  - "contractually assigned to a tenant only"
  - "within 72 hours after written notification"
  - "excepting industrial tracts of five (5) or more acres"
  - "rented for more than 150 nights"
  - "minimum of three (3) nights"
  - "if a solid fuel burning device is a source of heat"
  - "Unvented decorative room heaters are permitted"
  - "control provisions of this section shall apply to dogs while actually working livestock"

  The six true twins were found: "locating or retrieving wild game in season for a licensed hunter", "in a vicious or terrorizing manner", "Mailed notifications are not required for renewal applications", 6.12.030(B)'s "... may be repaired", "Implementation of Recommended Actions, to be determined by BOCC", and "excepting industrial tracts of ten (10) or more acres".
- **Parents:** all 11 exist, are VERIFIED, are tagged CO and share the row's topic_key. Every row is ADDS, inactive, NEEDS_REVIEW, jurisdiction 08097.
- **Process wording:** a scan of titles and bodies for search, corpus, check round, lead, unread, saved, fetched, row, Claude, Taylor, SOP, rule, drafting and verified found only APCHA's own "verified by APCHA". None of this round's body edits adds any.

## Round 2's edits, each read in its sentence
1. **STR, Impact Study:** matches the page ("Short-Term Rental Impact Study dated August 2026 (PDF)" under the 08.18.2026 work session; "Phase 5: Implementation of Recommended Actions, to be determined by BOCC"). Correct.
2. **STR, mailed notice:** 6.50.051's renewal exception is stated whole ("violations of any County Codes, the terms of the previous license or unresolved complaints concerning the rental activities" during the previous term). Correct.
3. **STR, LUC citation line:** 3-40-20(e)(7) ("Short-Term Rental", RR prohibited uses), 3-40-60(e)(1) and 3-40-70(g)(1) all check. Correct.
4. **Dogs, pet clause sentence:** the CO `pet-policy` text makes the tenant responsible for "damage, waste removal, odor, and disturbance" and lets the landlord "revoke approval of a pet that becomes a nuisance or safety concern"; it has no local-rules sentence. Correct.
5. **Dogs, 5.04.070(C):** "locating or retrieving", "law enforcement officers", "being trained for any of these" and the limit to 5.04.070 all match. "wild" game is dropped, which changes nothing. Correct.
6. **Dogs, 5.04.090:** "in a vicious or terrorizing manner" and "side roads, sidewalks or any public ground or place" kept. The provocation deeming that follows the definition narrows it, and "unprovokedly" carries it. Correct.
7. **Heating, bullet heading, 6.12.020 sentence, advice:** match 6.12.020 ("without limitation", the listed devices, and the gas log, decorative gas and electrical exclusions). Correct. The title still leaves out furnaces and boilers: see M4.
8. **Heating, repair allowance:** matches 6.12.030(B) ("lawfully existing and installed as of the date of enactment", "to the extent", "reasonable judgment", "will not affect the fire box"), inside the nonattainment-area sentence, where (B) puts it. Correct.
9. **Septic, L.9:** the conditional acceptance document is now its own route, and L.7 and L.8 read right. It drops the sanitation-district alternative: see M3.
10. **CO detectors, advice:** matches 11.48.040(C)(2) and (3) and the (B)(2) exception. The `alarm-duties-co` clause puts testing and battery replacement on the tenant, as 11.48.040(B)(2) and (D) allow. Correct.

## Serious findings

**S1. Code currency: every county-code row may rest on text that later ordinances changed. The unread window is wider than "020-2026 to 034-2026".**

County ordinance numbers run across all titles: Title 9 has 002-2026, Title 6 has 010-2026, Title 11 has 018-2026 and the Land Use Code has 019-2026. So Ordinances 020-2026 to 034-2026, and any later ones, may amend any title. What the saved PDFs cover:

| Source as saved | PDF created | Newest history entry | Unread window |
|---|---|---|---|
| Title 5 (dogs) | December 7, 2023 | Ord. 033-2023 | every later ordinance (Title 8's list covers only the Land Use Code) |
| Title 6 (6.12, 6.16, 6.32, 6.36, 6.44, 6.50) | April 1, 2026 | Ord. 010-2026 | Ord. 011-2026 and later. 011 to 017 are unidentified; 018 is Title 11 and 019 is the LUC |
| Title 11 (11.04, 11.20, 11.48) | July 20, 2026 | Ord. 018-2026 (it doesn't show Ord. 033-2023: see S2) | Ord. 020-2026 and later |
| LUC chapters 3 and 4, and 10-40 | June 15, 2026; February 5, 2026; December 7, 2023 | covered by the Title 8 list through Ord. 019-2026, which amends none of the cited sections | Ord. 020-2026 and later (033 and 034-2026 are known only from chapters 7 and 11) |
| LUC chapter 11 | November 9, 2026 | Ord. 033-2026 and 034-2026 | any after 034-2026 |

The county's Impact Study page also leaves the STR recommended actions "to be determined by BOCC", so a chapter 6.50 amendment is a live possibility. This is the same basis question that held Delta County's code rows, and `docs/local-law.md` says a code download is never enough by itself until the later ordinances are listed. Only the STR, caretaker and household notes mention the gap, and they name only 020 to 034-2026.

**Fix:** a round 3 notes sentence on each of the 9 county-code rows giving its source's date and unread window, and one LEAD citation line on each (the ordinances after that date, for the cited chapters). No body changes.

**S2. CO detectors: the penalty classification may be out of date.**

Title 8's ordinance list records Ordinance 033-2023 (11-15-2023) as "Amending the Pitkin County Code Titles 5, 6, 8 (LUC), 9, 10, 11 and 12 to Change County Code Violations from Class 2 Petty Offenses to Civil Infractions".
- Titles 5 (5.04.200) and 6 (6.16.060, 6.44.030) and LUC 10-40 carry Ord. 033-2023, and those penalty sections now say "Civil Infraction". Titles 9 and 12 also carry it in their history notes.
- Title 11 as posted has no 2023 history entry and no "civil infraction" anywhere. Its only Class 2 petty offense is 11.48.080(A)(1), which still prints "Class 2 Petty Offense".

So the row's "The chapter calls a violation a class 2 petty offense ..." may state text the ordinance replaced. Ordinance 033-2023 itself isn't in the corpus, so the body can only say what the list says.
- **Old:** `Penalties. The chapter calls a violation a class 2 petty offense`
- **New:** `Penalties. The chapter as the county posts it calls a violation a class 2 petty offense`
- **After `(section 11.48.080(A)).` add:** `The county's list of ordinances amending its Land Use Code describes Ordinance 033-2023 as also amending Title 11, among other titles, to change county code violations from class 2 petty offenses to civil infractions, and the posted chapter doesn't show that change, so a violation may now be a civil infraction.`
- The rest of the paragraph stands: the 30-15-402 sentence, 30-28-209, and "for the courts".
- **Citation lines:** a READ line for the list entry, and a LEAD line for Ord. 033-2023 itself.
- Notes get a round 3 sentence. The heating notes point here, since its Title 11 basis has the same gap.

## Minor findings

**M1. Heating citation line: the IBC 101.4.4 deletion is in 11.04.040, not 11.04.010.** 11.04.010 only adopts the 2021 IBC. "Section 101.4.4 Property Maintenance is hereby deleted in its entirety" sits under "11.04.040 AMENDMENTS TO THE 2021 INTERNATIONAL BUILDING CODE".
- `Title 11: § 11.04.010 (IBC 101.4.4 deleted)` becomes `Title 11: §§ 11.04.010, 11.04.040 (IBC 101.4.4 deleted)`.
- The notes' "11.04.010 (... 'Section 101.4.4 ... deleted')" is corrected by the round 3 sentence.

**M2. CO detectors: "(section 11.20, amending IRC R315.1)".** 11.20 is a chapter. The R315.1 amendment is in 11.20.040 (Amendments to the 2021 IRC). The new text is `(section 11.20.040, amending IRC R315.1)`.

**M3. Septic: the L.9 route drops its alternative.** 43.4.L.9 says the purchaser "agrees to obtain a permit and complete all necessary repairs to the system (or connect to a sanitation district, if appropriate) within the time frame established by PCPH".
- Old: `if the buyer agrees to get a permit and make the repairs within the time it sets;`
- New: `if the buyer agrees to get a permit and make the repairs (or connect to a sanitation district, if appropriate) within the time it sets;`

**M4. Heating title: still narrower than 6.12.030(G).** 6.12.020's "solid fuel burning device" also covers "combination fuel furnaces or boilers which burn solid fuel" and "any other device used for the burning of solid combustible material". The round 2 title names only a stove or fireplace. The heading, the definition sentence and the advice already say "other solid fuel device".
- `No Renting a Home Heated Only by a Wood or Other Solid-Fuel Stove or Fireplace,` becomes `No Renting a Home Heated Only by a Wood Stove, Fireplace or Other Solid-Fuel Device,`
- The rest of the title stands.

## Other checks, no finding
- **STR:** 6.50.010 to .090 read whole again:
  - 30 days; the exemptions; "provision"; the 6.50.030 override and covenant sentences; "SHALL NOT BE ACCEPTED, PROCESSED OR GRANTED"; the 6.50.054(4) covenant ground.
  - 10-day appeal; not transferable; the application items (May 11, 2017 to May 11, 2022); two per bedroom; renewal no sooner than 30 days before expiry, a new application after 30 days past it.
  - 4/2 nights and 120/180 nights; the 6.50.055 requirements and "may be augmented ... at any time"; 6.50.055(12) quoted; 48 hours; signs.
  - Penalties: up to $1,000 per occurrence; $100/$500/$1,000; 5 business days.
  - The page's .07/.06/.05% tiers. "Section 6.20" on the page is still fairly read as a slip.
- **CO detectors:** 11.48.010, .030 to .060, .080 read. The rented-home duties are quoted exactly, with the (C)(1) tenant-caused exception and the (B)(2) battery exception. 70 decibels; the hard-wiring condition; the tampering exception.
- **Heating:** IFGC 621.1 and IRC G2445 quotes; R1003.1.1 points to 6.12.030; the R402.4.2 text; 6.12.030(A) to (H). The 6.12.030(D) sentence on restaurant, skier service and lodge buildings is left out, which is fine for a residential row.
- **Trash:** 6.16.010(b); 6.16.020(a)(ii), (b), (d), (e); 6.16.050(a) to (c)(i), (e); 6.16.060(a), (b). 6.44.020 read whole: "of any size", other attractants, closed and secure, overfilling, 48 hours, 6 a.m. and 6 p.m., centralized dumpsters "when practical", reinforce or replace. 6.44.030: "Civil Infraction", $1,000 and/or 90 days "or the maximum allowable by State law", $350 (excused within 10 days) / $500 / $1,000, and the liability sentence quoted.
- **Noise:** 6.36.030(B)(5)(a) to (e), (13); 6.36.040's "or permit to be operated"; 6.36.110 ($600, ten days, and/or, each day) and .120. 6.36.110 prints no offense class, so S2 doesn't reach it.
- **Dogs:** 5.04.020(A), (B), (D), (E); .030; .040; .070(A) to (C); .080; .090; .100; .200(A), (B) as quoted. 30-15-102(1), (2) and 18-1.3-503(1.5) ($300, ten days) were read in the 2026 C.R.S.
- **Septic:** 43.4.L.1 to 11, O.2 to 5, P, Q.1 to 3 (civil infractions a, c, g; $50 a day; 30-day appeal); 43.14.A quoted.
- **Deed-restricted:**
  - Table III's $618 (Category 1 studio) and $3,686 (SF Detached, RO).
  - Stage 2 fine #3, "Failure to provide APCHA with copy of signed lease prior to occupancy by tenant(s)", $400 to $480.
  - IV.5.B.1 to 4 (30 days; within 30 days of signing; 45 days; maintenance); IV.1.A.5's sublease rules.
- **C.R.S.:** 30-15-402(1), (2)(a) (civil infraction, $1,000, $10 surcharge) was re-read.
- **Court-only points:** each still has a cautious course that answers it, or is a penalty-fit statement (noise, household, deed-restricted, CO detectors, dogs, trash, caretaker). S2's new sentence says "may now be" and leaves the rest to the existing "for the courts".
- **Flags:** the recycling flag on `edu-no-recycling-notice-rule-co` still fits, in round 1's wording. No new flag.

## VERIFIED recommendation, row by row
The deciding question is whether the row rests on county code text that the unread ordinances (S1, and S2 for Title 11) may have changed.
- **VERIFIED now (after the script and the rule 80 reads):**
  - `edu-septic-graywater-pitkin-county`: it rests on the Board of Health's OWTS Regulation (adopted April 16, 2026, effective May 25, 2026), the 2018 Graywater Regulations and the C.R.S., not on codified ordinances.
  - `edu-deed-restricted-rentals-pitkin-county`: it rests on APCHA's 2026 Regulations, a housing authority's rules, not county ordinances, and on the C.R.S. Its one county-code sentence (6.50.030, no STR licenses for covenant-restricted housing) is backed by APCHA's own definition 67. Re-read that sentence when the STR row's ordinances are read.
- **Stay NEEDS_REVIEW until the ordinances after each source's date are listed and any amendment is read (S1's LEAD lines):**
  - short-term rental (Title 6, LUC chapter 3);
  - caretaker (LUC 4-30-50(e), 10-40);
  - CO detectors (Title 11, and Ord. 033-2023);
  - heating (Title 11, Title 6 chapter 6.12);
  - noise (6.36);
  - trash (6.16, 6.44);
  - weeds (6.32);
  - dogs (Title 5);
  - household (LUC chapter 11 after 034-2026, and 10-40).

  The fix is a source read, not more check rounds: the county's BOCC records (ordinances 2024 to 2026, at least Ord. 011-2026 onward, and Ord. 033-2023), on Laserfiche, not yet fetched. Once they are listed, any row whose cited sections no ordinance touched can be VERIFIED on a rule 80 read alone.

## Spot-check (five high-stakes rules)
1. **6.12.030(G):** "No property owner shall rent a building if a solid fuel burning device is the sole source of heat. Property owners, and not tenants, shall be liable ..." Title 6, page 38, with the 6.12.020 definition.
2. **11.48.040(C)(2) and (3):** new batteries and the written notice at the beginning of a new lease or tenancy, with the (B)(2) battery exception. Title 11, page 93.
3. **6.50.030, 6.50.053(12) and 6.50.055(12):** a license for any rental under 30 days; RR "SHALL NOT BE ACCEPTED, PROCESSED OR GRANTED"; "The content of this notice shall also be contained in the lease document". Title 6, pages 116 to 121.
4. **APCHA:** II.1.D and 3.A.1.e (qualified before signing or occupancy; lease copies before occupancy, both parties responsible), and IV.1.A.5 (sublease only with APCHA's prior written approval; none under three months).
5. **OWTS 43.14.A and C.R.S. 38-12-506:** the owner maintains the system "unless the responsibility has been contractually assigned to a tenant", and the state conditions for shifting such work (single-family, no subsidy, separate signed writing, consideration, skills, no health or safety risk).

## Rule 80: passages last edited (by this round's script)
After the script runs, Claude Code reads these against the source:
- **CO detectors:** the penalty paragraph's "as the county posts it" and the Ord. 033-2023 sentence, against the Title 8 list entry (`txt/title-08-ordinance-list.txt`, near line 1307) and 11.48.080 (`txt/title-11.txt`, near line 4088). Also "11.20.040", against `title-11.txt` lines 588 to 810.
- **Heating:** the title, against 6.12.020's definition, and the changed citation line, against 11.04.040 (`title-11.txt` lines 88 to 95).
- **Septic:** the L.9 parenthesis, against 43.4.L.9 (`txt/owts-regulations-2026.txt`, near line 1314).
- **The 10 round 3 notes sentences and the 11 new citation lines:** their dates and ordinance numbers, against the PDF creation dates (`pdfinfo` on `raw/title-05.pdf`, `title-06.pdf`, `title-11.pdf`, `luc-ch03.pdf`, `luc-ch04.pdf`, `luc-ch10.pdf`, `luc-ch11.pdf`) and the history entries cited.

None of round 2's passages needs another read; each was read above.

## Leads (for the next pass)
- **The county's BOCC records:** ordinances from 2024 on (Title 5), Ord. 011-2026 on (Title 6), Ord. 020-2026 on (Title 11 and the LUC), anything after 034-2026, and Ord. 033-2023.
- **Unchanged from rounds 1 and 2:**
  - the August 2026 Impact Study PDF;
  - Title 1 (any general penalty);
  - LUC 6-30-40(c) and (d);
  - Title 6 Appendix 1;
  - the weed management plan;
  - Title 9's address-change notice;
  - 11.35 and 11.36;
  - the VERIFIED Summit deed-restricted row's missing 38-12-301(5).
- **The VERIFIED counties' CO detector rows (a scalpel check):** if any other county's Title 11-style chapter was cited "as printed" while a county-wide civil-infraction ordinance exists, it has the same gap as S2.

## Script
`python3 -I /tmp/claude-1000/s/073765674145/scratchpad/pk3/tools/apply_pitkin_county_r3.py [--dry-run] [--root REPO]` (default root: the repo).

It edits `lease-clause-library/local/local-clauses-CO.csv`, byte-exact: 15 field edits on 10 rows, by id. It also edits `lease-clause-library/local/citations-local-CO.csv`: 1 line changed, and 11 lines inserted after each row's last existing line.

It refuses everything if:
- any old text isn't found exactly once in its record, or lies outside the named field;
- the new text is already present;
- an edit would change any other field;
- a changed citation line doesn't match one whole line exactly once;
- a line to add is already present, or isn't 10 fields;
- the clauses file isn't LF only, or the citations file isn't CRLF throughout;
- it is given an unrecognized argument.

It doesn't touch status, last_checked or the log.
