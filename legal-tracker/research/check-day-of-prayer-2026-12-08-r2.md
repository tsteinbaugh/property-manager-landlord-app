# Independent check, round 2: the National Day of Prayer targeted fix (statewide, Colorado)

Checked 2026-12-08, from disk only (no fetches, no Chrome). Inputs: the proposal (`day-of-prayer-2026-12-08.md`), round 1 (`check-day-of-prayer-2026-12-08.md`) and round 1's candidate copy (`/tmp/claude-1000/s/247620952700/scratchpad/day-of-prayer-check/court-rules-CO.csv`, SHA-256 `716ba668…`, 922 rows). Mid-check, San Juan was merged, so the final copy is built on the current 931-row repo file. No repo CSV was edited.

**Result: 0 serious, 5 minor. 0 stated dates change. Ready to apply from this round's copy:** `/tmp/claude-1000/s/247620952700/scratchpad/day-of-prayer-r2/court-rules-CO.csv`. It has 931 rows, LF, a csv.writer byte-exact round trip, and SHA-256 `a2efbdf5b8b2cade07fd31ec88a03e131751ce50720da4731bcc9b25e02f2d77`. It changes 66 rows: round 1's 58, 5 missed rows, and the 3 merged San Juan rows. Every other row matches the repo byte for byte. The 922 rows this check started from are a byte-identical prefix of today's file. The edits are in `court-rules-CO.csv.r2-edits.json` beside the copy, applied on top of round 1's copy, and each old text occurs exactly once. The rule 80 line is the applier's to add.

## What was checked

- **Diff against the repo.** Round 1's copy differs from the repo's 922 rows in exactly 58 rows, in `rule`, `quote`, `citation`, `notes` and `last_checked` only. Every text change is a pure insertion, and `last_checked` goes to 2026-12-08. Ids and order are unchanged, and both files round-trip byte-exact.
- **Quotes.** My own checker is `tools/qcheck2.py` and `qextract.py` (`python3 -I`, paths as arguments). It slices 24-11-101 and 24-11-110 out of `crs2026-title-24.txt`, strips the page breaks, and also reads the govinfo 36 U.S.C. 119 page (SHA-256 `cc548e70…`, matching SOURCES.txt), the Holidays page (`ouray/txt/holidays.txt`) and `crcp-306.txt`.
  - All 11 added pieces were found in their own source, and only there. These are the `quote` pieces and the in-rule quotes "designating the first Thursday in May as a National Day of Prayer", "for the holding of courts" and "the legal holidays for the 2027 calendar year".
  - All 10 planted near-misses were rejected, among them "fasting, prayer or thanksgiving", "first Thursday of May", "next succeeding business day", "2028 calendar year", "as the National Day of Prayer", and "Day of Prayer" on the Holidays page and in Rule 306.
  - The Holidays page lists no day in May except May 31 (Memorial Day).
- **Claims.** 36 U.S.C. 119 is stated as directing a proclamation, not as a proclamation having been read. Every added sentence says "may" and "is for the courts", or "as the cautious course". None says the courts close: "no closure is posted for it" is all the text says. The notes lines and `last_checked` follow the 2026-12-05 Columbus Day fix (a dated "Targeted fix" line naming the reports and what was read). `source_url` is unchanged, as in that fix.
- **Calendar model (mine; `tools/cal2.py`, `tools/cont.py`).**
  - **Days modelled:** the 24-11-101(1) days with the Sunday-to-Monday rule, Columbus Day, the 2027 Friday closures, and an assumed Friday before each later Saturday holiday. The days of prayer are May 6, 2027, May 4, 2028, May 3, 2029 and May 2, 2030.
  - **Week shapes:** five-day; Friday closed (Ouray); Wednesday and Friday closed (Custer, Dolores, San Juan); Monday and Friday closed (Rangely).
  - **Counts:** back 2, 3, 7, 10, 14, 15, 21 and 28 calendar days, and 2 and 7 business days, from every open weekday April to June 2027-2030. That is 7,570 cases.
  - **No count moves later.** The day moves deadlines only earlier: Thursday events at 7, 14, 21 and 28 days and Friday events at 15 in five-day courts; Monday at 15 in Friday-closed courts (May 24, 2027; May 22, 2028; May 21, 2029; May 20, 2030); Tuesday at 15 at Rangely; the Tuesday before in Custer and Dolores. Business-day counts move for returns May 7-17, 2027. This matches round 1 and the Ouray lead.
  - **Continuance.** I tested 88 cases: a return set on the day of prayer, morning and afternoon, under each shape with its hours, including Yuma's short Friday, San Juan's noon-only Monday and Rangely's mornings. The course was checked against 24-11-101(2) followed by 24-11-110, with a partial day read both as a full business day and as not one. **0 misses in the VERIFIED units.** San Juan has 8 afternoon misses with round 1's text, because the next day open at that time is a Monday half day (finding m4).
- **Stated dates.** I searched every `rule` and `notes` for dates from the day before each day of prayer to 29 days after it, 2027-2030. There are 24 hits, all notes tallies (Huerfano, Pitkin, Elbert, Lincoln, Bent). None is a stated deadline, and none changes. The added May dates (May 13, 6 and 5, 2027; the four days of prayer) are right.
- **Placement.** Each A insertion sits in the unit's legal-holiday list, just before that row's own "stands continued" sentence. The two agree for the five-day units and for Ouray, Custer and Dolores. The B insertions (small claims) and the closures insertions read correctly, and the closures rows' "unlike the count back, a day no posted closure covers isn't treated as closed" agrees with attending a return set on the day.
- **Exposure spot-checks.**
  - **Added rows (10, all confirmed exposed).** Las Animas returns ("Monday thru Friday at 10:30 a.m."); Grand returns ("anytime ... Monday through Friday"); the Fremont sheriff row (FED "Thursday at 9:00 a.m."); the Pueblo sheriff row ("Monday and Thursday at 8:30 a.m."); La Plata sheriff (no return day); 10th JD notice to set (counts back from a setting date on any weekday); Teller exhibits (2 business days back from a Friday or Monday trial); Washington small claims (Friday examples); Eagle small claims (no trial day published); Clear Creek returns (no return day published).
  - **Rows left out (9 confirmed not exposed).** Chaffee and Gunnison ("County Civil" read as including evictions; Monday and Tuesday); Prowers, Rio Grande, Costilla, Conejos and Saguache (the civil line read as including evictions; Tuesday, Wednesday, Monday, Tuesday and Friday; no holiday in early May to move the day); Moffat small claims (Tuesday trials); Grand Wednesday small claims.
  - **Rows left out that are exposed:** see m1.

## Findings

### Minor

**m1. Five exposed rows missed: Elbert, Lincoln, Bent, Crowley and Washington returns.** Each row says its county's published civil return day "may or may not include evictions" (Washington: the Wednesday line is read as reaching money cases, not evictions). The eviction return is whatever date the clerk puts on the summons, which may be a Thursday. That is the same exposure as Yuma and Baca, which got the A insertion. Each row also has its own legal-holiday list for the count. Round 1 left these out as "published non-Thursday docket".

Edit for `crt-co-elbert-returns`, `crt-co-lincoln-returns`, `crt-co-bent-returns`, `crt-co-crowley-returns` and `crt-co-washington-returns`, in `rule`, after "any day the governor or the President appoints or recommends as a day of fasting, prayer or thanksgiving" (once in each), insert the A text (as revised in m2):

> , which may include the first Thursday in May, the National Day of Prayer that 36 U.S.C. 119 has the President proclaim each year (count it as one when counting back and don't choose it for a return or appearance date you fill in, but if a return or hearing is set on it, be there at the set time, and if it isn't heard that day, also at the same time on the next day the court is open at that time; co-rule-306-a-time-computation)

Each row also gets the 36 U.S.C. 119 notes line and `last_checked` 2026-12-08. Their money tallies are on Tuesday, Wednesday and Monday dockets, so the day of prayer doesn't touch them.

**m2. The A insertion leaves out "don't choose it".** The cautious course in `co-rule-306-a-time-computation` says not to choose the day for a return you fill in. Several A rows tell the landlord to "choose the latest day in the 7-to-14-day window that the court is open": Ouray, Custer, Dolores, Archuleta, Gilpin and Clear Creek, plus Park's "latest Thursday" and Grand's and Las Animas's "latest weekday". The day of prayer is open, so it could be picked.

Edit in every A row (24 in round 1's copy, the 5 in m1, and San Juan): "(count it as one when counting back, but if a return" becomes "(count it as one when counting back and don't choose it for a return or appearance date you fill in, but if a return".

**m3. Yuma returns: the insertion's one-step continuance is shorter than the row's own step for a Thursday legal holiday.** The row's own step attends the Friday, open 8:00 a.m. to 1:00 p.m., and then the Monday. The statute model misses nothing, but the two texts shouldn't differ.

In `crt-co-yuma-returns-not-published` `rule`, replace "also at the same time on the next day the court is open at that time; co-rule-306-a-time-computation)" with "also at the same time on the next day the court is open at that time, and then as the continuance step below says for a legal holiday on a Thursday; co-rule-306-a-time-computation)".

**m4. San Juan (now merged and VERIFIED): the A insertion's continuance misses an afternoon return.** Friday is closed, and the next day the court is open in the afternoon is a Monday, open from noon only. Whether that Monday is a "full business day" under 24-11-110 is for the courts, so the matter may stand continued to the Tuesday. The row's own step in `crt-co-san-juan-closures` covers this (Monday, then the next Tuesday or Thursday). Round 1's text stops at the Monday, which is 8 misses in 2027-2030.

Fix: in edit 1, the end of the insertion reads "... and if it isn't heard that day, follow the continuance step in crt-co-san-juan-closures from there, as for a legal holiday on a Thursday; co-rule-306-a-time-computation)". It also carries the m2 wording. Edit 4's notes text adds "don't choose it for a return you fill in;".

New edit 6 in `notes`: "National Day of Prayer (a lead, not a rule):" becomes "National Day of Prayer:", since the rule now states it.

The returns row gets the 36 U.S.C. 119 notes line. The closures and small claims rows get the short line. `last_checked` is already 2026-12-08.

**m5. Notes lines name this report.** In all changed rows, "(day-of-prayer-2026-12-08.md; check-day-of-prayer-2026-12-08.md)" becomes "(day-of-prayer-2026-12-08.md; check-day-of-prayer-2026-12-08.md; check-day-of-prayer-2026-12-08-r2.md)".

## San Juan edits against the merged rows

All 5 of round 1's old texts occur exactly once in the merged `crt-co-san-juan-*` rows of the 931-row file. That covers the `returns-not-published` rule, the `sc-not-published` rule, the `closures` rule and the two `returns-not-published` notes edits. Edit 6's old text also occurs once. All six are applied in the copy as m4 revises them.

## Observations (no edit)

- **Statewide continuance wording.** "The next day the court is open at that time" is exact for every VERIFIED unit's week shape. San Juan's half-day Monday is the only exception, and m4 handles it in that unit.
- **Montezuma sheriff's "10 business days".** I agree with round 1 that this is a sheriff's lead time, not a court count. Delivering a day earlier would be harmless if a later round wants it.
- **Tallies.** The notes tallies in the Thursday-docket and Friday-closed units weren't recomputed. They are stated with their model. The Huerfano and Pitkin notes say so.
- **`docs/court-research.md` line.** The proposal's line should also carry "don't choose it for a return you fill in" and "attend if set on it". It is not edited here.

## Files

In `/tmp/claude-1000/s/247620952700/scratchpad/day-of-prayer-r2/`:
- `court-rules-CO.csv`: the final copy.
- `court-rules-CO.csv.r2-edits.json`: 94 edits on top of round 1's copy, plus 5 appended notes lines and `last_checked` changes, which are listed in the script.
- `tools/`: `build_r2.py`, `diff.py`, `ins.py`, `show.py`, `qcheck2.py`, `qextract.py`, `dates.py`, `cal2.py`, `cont.py`.
