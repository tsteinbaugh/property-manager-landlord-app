# Targeted look: the National Day of Prayer and Colorado court counts (statewide)

File checked: `legal-tracker/research/court-rules-CO.csv` (922 rows, all VERIFIED). Checked 2026-12-08, from disk only (no fetches, no Chrome). No CSV was edited.

Leads: Washington round 3 (`check-washington-2026-12-08-r3.md`, Leads), Crowley (decision log, drafting leads and merge observations), Ouray round 3 (`check-ouray-2026-12-08-r3.md`, Leads: 12 count-backs in 2027-2030). The staged San Juan unit (`staging/court-san-juan.csv`, not VERIFIED) already states it as a lead in its notes.

**Result: 0 VERIFIED rows state a date that changes. 24 rows would get a targeted fix (8 required, 16 recommended), 39 edits in all; 2 of those also get a notes-only line.** The fix is gated on reading 36 U.S.C. 119 (not saved locally).

## Sources read

- **C.R.S. 24-11-101(1)-(3) and 24-11-110** (`~/local-corpus-build/CO/_state/statutes/crs2026-title-24.txt`, official 2026 text; the annotation read too).
- **C.R.S. 2-4-108** (`crs2026-title-02.txt`): it extends a last day that is a "legal holiday" and doesn't define the term.
- **C.R.C.P. 6(a) and 306(a)** (`~/court-corpus-build/CO/rules/lexis/crcp-6.txt`, `crcp-306.txt`). Searched every `rules/lexis/` file for "legal holiday". Only Rules 6, 306 and 402(j) use it, and only Rules 6 and 306 define it.
- **The Judicial Branch's Holidays page** (`https://www.coloradojudicial.gov/holidays`): saved for 14 counties in two byte-variants that differ only in the banner. Read in `~/court-corpus-build/CO/courts/ouray/txt/holidays.txt`.
- **The C.R.S. 2026 Constitution annotations** (`crs2026-title-00.txt`, Art. II § 4): *Hickenlooper v. Freedom from Religion*, 2014 CO 77.
- **36 U.S.C. 119:** no saved copy under `~/court-corpus-build/` or `~/local-corpus-build/`. A search for "day of prayer", "National Day of Prayer" and "36 U.S.C" found only a 36 U.S.C. 20101 reference in title 28, the Hickenlooper annotation and the San Juan tools. **It stays a lead.**

## What the law says

1. **C.R.S. 24-11-101(1)** lists the named holidays and then adds "any day appointed or recommended by the governor of this state or the president of the United States as a day of fasting or prayer or thanksgiving". All of these "are hereby declared to be legal holidays". For negotiable instruments "and also for the holding of courts", they are "treated and considered as is the first day of the week commonly called Sunday".
2. **24-11-101(2):** a return or adjourned day that "comes on any day referred to in this section ... shall not ... abate, but the same shall stand continued to the next succeeding day at the same time and place". The subsection also says that nothing in the section prevents "the issuing or serving of process" on those days.
3. **24-11-101(3)** covers only executive-branch agencies doing business on holidays.
4. **24-11-110** continues a filing, appearance or return due on a day the public office "is closed" to the next full business day.
5. **Rule 306(a)(2)** (county court) says "Legal holiday" *includes* a fixed list plus "any other day except Saturday or Sunday when the court is closed". The list:
   - still names Columbus Day;
   - omits Juneteenth and Cabrini Day;
   - has no clause for appointed days.
6. **Rule 6(a)(2)** (district court) has the same closed-court clause. Its list has Juneteenth and Cabrini Day, no Columbus Day, and no appointed-days clause either.
7. **Both rules move a last day backward when the period is measured before an event.** In each rule's (1): "The 'next day' is determined by continuing to count forward when the period is measured after an event and backward when measured before an event".
8. **The Judicial Branch's Holidays page** gives "the legal holidays for the 2027 calendar year":
   - Jan 1, Jan 18, Feb 15, May 31;
   - Jun 18 (Juneteenth observed), Jul 5;
   - Sep 6, Oct 4 (Cabrini), Nov 11, Nov 25;
   - Dec 24 and Dec 31 (both observed).

   No day in early May is listed, so the courts aren't closed for a day of prayer in 2027. No later year is posted.
9. **The Hickenlooper annotation** (not law) shows that Colorado governors issue "annual honorary proclamations that recognize a day of prayer". It gives no date.
10. **The federal designation (36 U.S.C. 119):** the leads say the President proclaims a National Day of Prayer each year for the first Thursday in May. That isn't read from primary text here.

## What is for the courts

- Whether a presidential (or governor's) day-of-prayer proclamation is a day "appointed or recommended ... as a day of ... prayer" under 24-11-101(1). The words seem to reach it, but no Colorado decision was read, and the Judicial Branch doesn't treat it as a holiday.
- Whether "legal holiday" in Rule 306(a)(2) and Rule 6(a)(2) ("includes") takes in 24-11-101(1)'s days that the rule doesn't list. The VERIFIED rows already count Juneteenth and Cabrini Day that way, as a cautious union.
- Whether a return set on such a day "stands continued" under 24-11-101(2) even though the court sits.
- **Courts close? No.** The Branch's own list leaves the day out and no closure is posted. A return or hearing set on it is expected to go ahead.

## Calendar model

Script: `/tmp/claude-1000/s/247620952700/scratchpad/day-of-prayer/tools/ndp_model.py`; output in `.../ndp_model.out`.

**The days modelled:**
- the 24-11-101(1) days, with (2)'s Sunday rule;
- Rule 306's Columbus Day;
- December 24, 2026;
- the Branch's 2027 Friday closures;
- the assumed Friday closure before a Saturday holiday (2028-2030);
- the assumed December 24, 2029 and 2030.

**The days of prayer added:** Thursday, May 6, 2027; May 4, 2028; May 3, 2029; May 2, 2030.

**Counts tested:** 2, 3, 7, 10, 14, 15, 21 and 28 days back, from every open weekday, under four week shapes:
- Friday open;
- every Friday closed (Ouray);
- Wednesday and Friday closed (Custer, Dolores);
- Monday and Friday closed (Rangely).

**What moves:**
- **Friday-open courts:** only Thursday events at 7, 14, 21 or 28 days, and Friday events at 15 days (small claims). Examples: a Thursday, May 13, 2027 eviction return; a Thursday, May 20, 2027 money appearance; a Friday, May 21, 2027 small claims trial. Each is due Wednesday, May 5 instead of Thursday, May 6, 2027, and the same in each later year.
- **Monday, Tuesday and Wednesday events** at 7, 14 or 15 days never move.
- **Friday-closed courts:** Monday small claims trials (15 back is a Sunday, then the closed Friday, then the Thursday) also move. Ouray's examples are May 24, 2027; May 22, 2028; May 21, 2029; May 20, 2030. This matches the Ouray checker's 12 count-backs.
- **Custer and Dolores:** the moved deadline goes back to Tuesday, since their Wednesday is closed.
- **Rangely:** Tuesday trials at 15 days also move.
- **Business-day counts** (CJD 11-01's "7 business days"): any return from the Friday after the day of prayer through the second Monday after it moves a day earlier (May 7-17, 2027). The day doesn't have to be a Thursday.
- **Forward waiting periods** (a 10-day notice whose last day is the day of prayer): counted as a holiday under 2-4-108(2), the period runs to the Friday. Filing that Friday could then be early.

**Date check.** I searched every row's `rule` and `notes` for the four days of prayer, and for each day 1, 2, 3, 7, 10, 14, 15, 18, 21 and 28 days after, in "Month D, YYYY" and ISO form. **No match**: no VERIFIED row states a date that the day of prayer would change.

**Tallies.** The calendar tallies in the notes of the Thursday-sitting or Friday-closed units were computed without the day of prayer:
- Ouray, Custer and Dolores: returns, small claims and closures;
- Park, Huerfano and Pitkin: returns;
- Rio Blanco and Yuma: returns;
- Saguache: small claims.

Under the cautious reading a handful of their counts would shift (Ouray's Monday small claims trials go from 18 to 19 days on 4 more dates, for example). They are stated with their model, so I don't propose recomputing them. Only Huerfano's and Pitkin's notes *list* "The Thursday holidays in the range"; those lists get a notes line.

## How the VERIFIED rows handle it now

- **37 rows** give the legal-holiday list with the appointment clause in their own words ("any day the governor or the President appoints or recommends as a day of fasting, prayer [or] thanksgiving"). The other 27 of the 64 that contain "appointed or recommended" have it only in `quote` or `notes`, or in a December 24 sentence. As law these rows are right, but none tells the reader that one such day comes every year.
- **The statewide counting rows say nothing about appointed days:** `co-rule-306-a-time-computation`, `co-rule-304-b2-fed-papers-served`, `co-rule-312-a-civil-appearance-date`, `co-rule-504-a-small-claims-service-15-days` and `co-cjd-11-01-efile-return-date`. They define the holiday by Rule 306's list, "(Columbus Day included)", and closed days. Every unit row points to them for counting.
- **The three sheriff-guide rows** for forward notice periods name only Columbus Day and closed days.
- **Metro Thursday dockets state no count of their own.** Arapahoe Littleton, El Paso, Jefferson, Larimer, Pueblo, Fremont, Teller, Routt money and Summit leave the counting to the statewide rows, so the statewide fix reaches them.
- **No row gets an edit for courts whose returns fall on Monday, Tuesday or Wednesday with Friday open.** In the model their regular counts never land on a Thursday. This covers Costilla, Crowley, Conejos, Elbert, Lincoln, Bent, Washington, Gunnison, Grand, Chaffee, Baca, Prowers and the like. Their definitions already carry the appointment clause, and they point to `co-rule-306-a-time-computation`.

## Recommendation

**A targeted fix, gated on reading 36 U.S.C. 119.** Before applying, read 36 U.S.C. 119 on uscode.house.gov and fill in its piece where the edits say `<36 U.S.C. 119 piece, ...>`. If it doesn't designate the first Thursday in May, drop the fix and record that.

The cautious course, as rows already treat unposted closures:
- When counting back from an event, count the first Thursday in May (and any other proclaimed day of prayer) as a legal holiday.
- When waiting out a notice period before filing, count it too.
- Never rely on it to extend a deadline of your own (file or mail by that day).
- Don't pick it for a return or appearance date you fill in.
- If something is set on it, attend at the set time, and the next open day at the same time if it isn't heard.

**Tiers:**
- **Tier 1 (required, 8 rows):** the statewide course in `co-rule-306-a-time-computation`, and a short reference in:
  - the three statewide service rows;
  - the e-filing business-day row;
  - the three sheriff-guide forward-count rows.
- **Tier 2 (recommended, 16 rows):** units that sit on Thursdays or close on a weekday, with their own counting course:
  - Ouray, Custer and Dolores: returns, small claims and closures;
  - Park, Huerfano, Pitkin, Rio Blanco and Yuma: returns;
  - Yuma and Saguache: small claims.

  Each names the day and points to the statewide row. Huerfano's and Pitkin's notes also get a line.
- **No change:** every other row.

**Applying the edits:**
- Every "old" text was machine-checked to occur exactly once in its field. All 39 edits apply in order to a scratch copy (`.../day-of-prayer/fixed.csv`, made with Python's csv module; regenerate with the repo's own round-trip tool at apply time).
- The added statute and Branch quote pieces were machine-checked against the saved texts (11/11 found; `tools/qcheck.py`).
- The statute's wording is "fasting or prayer or thanksgiving". The rows' paraphrase "fasting, prayer or thanksgiving" is kept in `rule` only.
- Notes per row: add "Targeted fix 2026-12-08: National Day of Prayer (day-of-prayer-2026-12-08.md); 36 U.S.C. 119 read [date]; rule 80 read." in the usual way.

## Affected rows

| Row | Tier | Why the day of prayer matters | Stated date changes? |
|---|---|---|---|
| `co-rule-306-a-time-computation` | 1 | Statewide count rule every unit points to; no word on appointed days | No (adds the May 13, 2027 example) |
| `co-rule-304-b2-fed-papers-served` | 1 | 7 days before a return, any weekday (Thursday returns move) | No |
| `co-rule-312-a-civil-appearance-date` | 1 | 14 days before an appearance (Thursday appearances move) | No |
| `co-rule-504-a-small-claims-service-15-days` | 1 | 15 days before trial (Friday trials, Monday ones in Friday-closed courts) | No |
| `co-cjd-11-01-efile-return-date` | 1 | "7 business days" crosses the day for any return about 1-11 days after it | No |
| `crt-co-eagle-sheriff-guides-outdated` | 1 | Forward notice period: course waits past a holiday last day; names only Columbus Day | No |
| `crt-co-summit-sheriff-guides-outdated` | 1 | Same | No |
| `crt-co-clear-creek-sheriff-guides-outdated` | 1 | Same | No |
| `crt-co-ouray-closures` | 2 | Court sits Monday to Thursday, every Friday closed: Thursday and Monday count-backs | No |
| `crt-co-ouray-returns-not-published` | 2 | Thursday returns and appearances (7, 14 days) | No |
| `crt-co-ouray-sc-not-published` | 2 | Monday trials (15 back passes the closed Friday to the Thursday) | No (notes tally) |
| `crt-co-custer-closures` | 2 | Monday, Tuesday and Thursday court; Wednesday and Friday closed | No |
| `crt-co-custer-returns-not-published` | 2 | Thursday returns; moved day is the Tuesday | No |
| `crt-co-custer-sc-not-published` | 2 | Monday trials | No (notes tally) |
| `crt-co-dolores-closures` | 2 | As Custer | No |
| `crt-co-dolores-returns-not-published` | 2 | As Custer | No |
| `crt-co-dolores-sc-not-published` | 2 | As Custer | No (notes tally) |
| `crt-co-park-returns` | 2 | Every return is a Thursday; own "Thursday holiday" course | No (notes tally) |
| `crt-co-huerfano-returns` | 2 | Thursday money appearances; notes list the Thursday holidays | No (notes list, tally) |
| `crt-co-pitkin-returns` | 2 | Thursday money appearances; notes list the Thursday holidays | No (notes list, tally) |
| `crt-co-rio-blanco-returns-not-published` | 2 | Rangely open Tuesday to Thursday morning (Thursday returns; Tuesday 15-day) | No (notes tally) |
| `crt-co-yuma-returns-not-published` | 2 | Thursday returns, short Fridays | No (notes tally) |
| `crt-co-yuma-sc-not-published` | 2 | Own 15-day course | No (notes tally) |
| `crt-co-saguache-sc-not-published` | 2 | Friday return docket: a Friday trial's 15th day before is a Thursday | No (notes tally) |

## Proposed edits

Apply in the order given. Each "old" text occurs once in its field.

### `co-rule-306-a-time-computation` (tier 1)

In `rule`, replace:
> so a day a court's offices are closed counts as a legal holiday even if it isn't a state holiday.

with:
> so a day a court's offices are closed counts as a legal holiday even if it isn't a state holiday. C.R.S. 24-11-101(1) also makes 'any day appointed or recommended by the governor of this state or the president of the United States as a day of fasting or prayer or thanksgiving' a legal holiday, treated 'for the holding of courts' as a Sunday, and the President proclaims a National Day of Prayer each year for the first Thursday in May (36 U.S.C. 119); the Judicial Branch's list of 'the legal holidays for the 2027 calendar year' doesn't include it, and no closure is posted for it. Whether such a day is a legal holiday for this rule's count, and whether a return or hearing set on it stands continued to the next day under 24-11-101(2), is for the courts, so the cautious course: when counting back from an event (service or a filing due a number of days before a return, appearance or trial), count the first Thursday in May, and any other day of prayer the governor or the President proclaims, as a legal holiday (for a Thursday, May 13, 2027 eviction return, the seventh day before is Thursday, May 6, 2027, so serve by Wednesday, May 5); when waiting out a notice period before filing, count it as one too; never rely on it to extend a deadline of your own (file or mail by that day); where the date of a return or appearance is yours to fill in, don't choose it; and if a return or hearing is set on it, be there at the set time, and if the matter isn't heard that day, also at the same time on the next day the court is open.

In `quote`, replace:
> and any other day except Saturday or Sunday when the court is closed.

with:
> and any other day except Saturday or Sunday when the court is closed. [...] C.R.S. 24-11-101(1): [...] and any day appointed or recommended by the governor of this state or the president of the United States as a day of fasting or prayer or thanksgiving, are hereby declared to be legal holidays and shall, for all purposes whatsoever, [...] and also for the holding of courts, be treated and considered as is the first day of the week commonly called Sunday. (2) [...] In case the return or adjourned day in any suit, matter, or hearing before any court comes on any day referred to in this section, such suit, matter, or proceeding, commenced or adjourned as aforesaid, shall not, by reason of coming on any such day, abate, but the same shall stand continued to the next succeeding day at the same time and place [...] Colorado Judicial Branch, Holidays: The following are the legal holidays for the 2027 calendar year. [...] 36 U.S.C. 119: <36 U.S.C. 119 piece, read on uscode.house.gov at apply time>

In `citation`, replace:
> C.R.C.P. 306(a)(1)-(2); C.R.S. 24-11-110

with:
> C.R.C.P. 306(a)(1)-(2); C.R.S. 24-11-101(1)-(2), 24-11-110; 36 U.S.C. 119; Colorado Judicial Branch, Holidays (2027 Calendar Year Holiday Closure Schedule)


### `co-rule-304-b2-fed-papers-served` (tier 1)

In `rule`, replace:
> legal holiday (Columbus Day included)

with:
> legal holiday (Columbus Day included, and, as the cautious course, the first Thursday in May, the National Day of Prayer)

In `quote`, replace:
> and any other day except Saturday or Sunday when the court is closed.

with:
> and any other day except Saturday or Sunday when the court is closed. [...] C.R.S. 24-11-101(1): [...] and any day appointed or recommended by the governor of this state or the president of the United States as a day of fasting or prayer or thanksgiving, are hereby declared to be legal holidays [...] 36 U.S.C. 119: <36 U.S.C. 119 piece, read on uscode.house.gov at apply time>

In `citation`, replace:
> C.R.C.P. 306(a)(1)-(2)

with:
> C.R.C.P. 306(a)(1)-(2); C.R.S. 24-11-101(1); 36 U.S.C. 119


### `co-rule-312-a-civil-appearance-date` (tier 1)

In `rule`, replace:
> legal holiday (Columbus Day included)

with:
> legal holiday (Columbus Day included, and, as the cautious course, the first Thursday in May, the National Day of Prayer)

In `quote`, replace:
> and any other day except Saturday or Sunday when the court is closed.

with:
> and any other day except Saturday or Sunday when the court is closed. [...] C.R.S. 24-11-101(1): [...] and any day appointed or recommended by the governor of this state or the president of the United States as a day of fasting or prayer or thanksgiving, are hereby declared to be legal holidays [...] 36 U.S.C. 119: <36 U.S.C. 119 piece, read on uscode.house.gov at apply time>

In `citation`, replace:
> C.R.C.P. 306(a)(1)-(2)

with:
> C.R.C.P. 306(a)(1)-(2); C.R.S. 24-11-101(1); 36 U.S.C. 119


### `co-rule-504-a-small-claims-service-15-days` (tier 1)

In `rule`, replace:
> legal holiday (Columbus Day included)

with:
> legal holiday (Columbus Day included, and, as the cautious course, the first Thursday in May, the National Day of Prayer)

In `quote`, replace:
> and any other day except Saturday or Sunday when the court is closed.

with:
> and any other day except Saturday or Sunday when the court is closed. [...] C.R.S. 24-11-101(1): [...] and any day appointed or recommended by the governor of this state or the president of the United States as a day of fasting or prayer or thanksgiving, are hereby declared to be legal holidays [...] 36 U.S.C. 119: <36 U.S.C. 119 piece, read on uscode.house.gov at apply time>

In `citation`, replace:
> C.R.C.P. 306(a)(1)-(2)

with:
> C.R.C.P. 306(a)(1)-(2); C.R.S. 24-11-101(1); 36 U.S.C. 119


### `co-cjd-11-01-efile-return-date` (tier 1)

In `rule`, replace:
> legal holidays under C.R.S. 24-11-101(1)), and no other day the court is closed.

with:
> legal holidays under C.R.S. 24-11-101(1)), no first Thursday in May (the National Day of Prayer, which may be a legal holiday under 24-11-101(1); co-rule-306-a-time-computation), and no other day the court is closed.

In `quote`, replace:
> the first Monday in October, commonly called Frances Xavier Cabrini day;

with:
> the first Monday in October, commonly called Frances Xavier Cabrini day; [...] and any day appointed or recommended by the governor of this state or the president of the United States as a day of fasting or prayer or thanksgiving, are hereby declared to be legal holidays [...] 36 U.S.C. 119: <36 U.S.C. 119 piece, read on uscode.house.gov at apply time>

In `citation`, replace:
> C.R.S. 24-11-101(1);

with:
> C.R.S. 24-11-101(1); 36 U.S.C. 119;


### `crt-co-eagle-sheriff-guides-outdated` (tier 1)

In `rule`, replace:
> counting Columbus Day (the second Monday in October, a legal holiday under C.R.C.P. 306(a)(2)) as one,

with:
> counting Columbus Day (the second Monday in October, a legal holiday under C.R.C.P. 306(a)(2)) and the first Thursday in May (the National Day of Prayer, which may be a legal holiday under C.R.S. 24-11-101(1); co-rule-306-a-time-computation) as one,


### `crt-co-summit-sheriff-guides-outdated` (tier 1)

In `rule`, replace:
> (counting Columbus Day, the second Monday in October, a legal holiday under C.R.C.P. 306(a)(2), as one,

with:
> (counting Columbus Day, the second Monday in October, a legal holiday under C.R.C.P. 306(a)(2), and the first Thursday in May, the National Day of Prayer, which may be a legal holiday under C.R.S. 24-11-101(1) (co-rule-306-a-time-computation), as one,


### `crt-co-clear-creek-sheriff-guides-outdated` (tier 1)

In `rule`, replace:
> (counting Columbus Day, the second Monday in October, a legal holiday under C.R.C.P. 306(a)(2), as one,

with:
> (counting Columbus Day, the second Monday in October, a legal holiday under C.R.C.P. 306(a)(2), and the first Thursday in May, the National Day of Prayer, which may be a legal holiday under C.R.S. 24-11-101(1) (co-rule-306-a-time-computation), as one,


### `crt-co-eagle-sheriff-guides-outdated` (tier 1)

In `citation`, replace:
> 2-4-108(1)-(2),

with:
> 2-4-108(1)-(2), 24-11-101(1),


### `crt-co-summit-sheriff-guides-outdated` (tier 1)

In `citation`, replace:
> 2-4-108(1)-(2),

with:
> 2-4-108(1)-(2), 24-11-101(1),


### `crt-co-clear-creek-sheriff-guides-outdated` (tier 1)

In `citation`, replace:
> 2-4-108(1)-(2),

with:
> 2-4-108(1)-(2), 24-11-101(1),


### `crt-co-ouray-returns-not-published` (tier 2)

In `rule`, replace:
> any day the governor or the President appoints or recommends as a day of fasting, prayer or thanksgiving

with:
> any day the governor or the President appoints or recommends as a day of fasting, prayer or thanksgiving, which may include the National Day of Prayer the President proclaims each year for the first Thursday in May (count it as one when counting back; co-rule-306-a-time-computation)


### `crt-co-custer-returns-not-published` (tier 2)

In `rule`, replace:
> any day the governor or the President appoints or recommends as a day of fasting, prayer or thanksgiving

with:
> any day the governor or the President appoints or recommends as a day of fasting, prayer or thanksgiving, which may include the National Day of Prayer the President proclaims each year for the first Thursday in May (count it as one when counting back; co-rule-306-a-time-computation)


### `crt-co-dolores-returns-not-published` (tier 2)

In `rule`, replace:
> any day the governor or the President appoints or recommends as a day of fasting, prayer or thanksgiving

with:
> any day the governor or the President appoints or recommends as a day of fasting, prayer or thanksgiving, which may include the National Day of Prayer the President proclaims each year for the first Thursday in May (count it as one when counting back; co-rule-306-a-time-computation)


### `crt-co-park-returns` (tier 2)

In `rule`, replace:
> any day the governor or the President appoints or recommends as a day of fasting, prayer or thanksgiving

with:
> any day the governor or the President appoints or recommends as a day of fasting, prayer or thanksgiving, which may include the National Day of Prayer the President proclaims each year for the first Thursday in May (count it as one when counting back; co-rule-306-a-time-computation)


### `crt-co-huerfano-returns` (tier 2)

In `rule`, replace:
> any day the governor or the President appoints or recommends as a day of fasting, prayer or thanksgiving

with:
> any day the governor or the President appoints or recommends as a day of fasting, prayer or thanksgiving, which may include the National Day of Prayer the President proclaims each year for the first Thursday in May (count it as one when counting back; co-rule-306-a-time-computation)


### `crt-co-pitkin-returns` (tier 2)

In `rule`, replace:
> any day the governor or the President appoints or recommends as a day of fasting, prayer or thanksgiving

with:
> any day the governor or the President appoints or recommends as a day of fasting, prayer or thanksgiving, which may include the National Day of Prayer the President proclaims each year for the first Thursday in May (count it as one when counting back; co-rule-306-a-time-computation)


### `crt-co-rio-blanco-returns-not-published` (tier 2)

In `rule`, replace:
> any day the governor or the President appoints or recommends as a day of fasting, prayer or thanksgiving

with:
> any day the governor or the President appoints or recommends as a day of fasting, prayer or thanksgiving, which may include the National Day of Prayer the President proclaims each year for the first Thursday in May (count it as one when counting back; co-rule-306-a-time-computation)


### `crt-co-yuma-returns-not-published` (tier 2)

In `rule`, replace:
> any day the governor or the President appoints or recommends as a day of fasting, prayer or thanksgiving

with:
> any day the governor or the President appoints or recommends as a day of fasting, prayer or thanksgiving, which may include the National Day of Prayer the President proclaims each year for the first Thursday in May (count it as one when counting back; co-rule-306-a-time-computation)


### `crt-co-yuma-sc-not-published` (tier 2)

In `rule`, replace:
> any day the governor or the President appoints or recommends as a day of fasting or prayer or thanksgiving

with:
> any day the governor or the President appoints or recommends as a day of fasting or prayer or thanksgiving, which may include the National Day of Prayer the President proclaims each year for the first Thursday in May (count it as one when counting back; co-rule-306-a-time-computation)


### `crt-co-saguache-sc-not-published` (tier 2)

In `rule`, replace:
> any day the governor or the President appoints or recommends as a day of fasting or prayer or thanksgiving

with:
> any day the governor or the President appoints or recommends as a day of fasting or prayer or thanksgiving, which may include the National Day of Prayer the President proclaims each year for the first Thursday in May (count it as one when counting back; co-rule-306-a-time-computation)


### `crt-co-ouray-sc-not-published` (tier 2)

In `rule`, replace:
> legal holiday, which under Rule 306(a)(2) includes Columbus Day

with:
> legal holiday (for this count also the first Thursday in May, the National Day of Prayer: co-rule-306-a-time-computation), which under Rule 306(a)(2) includes Columbus Day


### `crt-co-custer-sc-not-published` (tier 2)

In `rule`, replace:
> legal holiday, which under Rule 306(a)(2) includes Columbus Day

with:
> legal holiday (for this count also the first Thursday in May, the National Day of Prayer: co-rule-306-a-time-computation), which under Rule 306(a)(2) includes Columbus Day


### `crt-co-dolores-sc-not-published` (tier 2)

In `rule`, replace:
> legal holiday, which under Rule 306(a)(2) includes Columbus Day

with:
> legal holiday (for this count also the first Thursday in May, the National Day of Prayer: co-rule-306-a-time-computation), which under Rule 306(a)(2) includes Columbus Day


### `crt-co-ouray-closures` (tier 2)

In `rule`, replace:
> if it falls on a legal holiday (for this count Rule 306(a)(2) also names Columbus Day

with:
> if it falls on a legal holiday (for this count treat the first Thursday in May, the National Day of Prayer, as one, though the court is open that day, co-rule-306-a-time-computation; Rule 306(a)(2) also names Columbus Day


### `crt-co-custer-closures` (tier 2)

In `rule`, replace:
> if it falls on a legal holiday (for this count Rule 306(a)(2) also names Columbus Day

with:
> if it falls on a legal holiday (for this count treat the first Thursday in May, the National Day of Prayer, as one, though the court is open that day, co-rule-306-a-time-computation; Rule 306(a)(2) also names Columbus Day


### `crt-co-dolores-closures` (tier 2)

In `rule`, replace:
> if it falls on a legal holiday (for this count Rule 306(a)(2) also names Columbus Day

with:
> if it falls on a legal holiday (for this count treat the first Thursday in May, the National Day of Prayer, as one, though the court is open that day, co-rule-306-a-time-computation; Rule 306(a)(2) also names Columbus Day


### `crt-co-huerfano-returns` (tier 2)

In `notes`, replace:
> The Thursday holidays in the range are November 11 and 25, 2027, November 23, 2028, November 22, 2029, July 4 and November 28, 2030

with:
> The Thursday holidays in the range are November 11 and 25, 2027, November 23, 2028, November 22, 2029, July 4 and November 28, 2030 (not counting the first Thursdays in May, May 6, 2027, May 4, 2028, May 3, 2029 and May 2, 2030, the National Day of Prayer, which the course counts as a holiday when counting back (co-rule-306-a-time-computation); the tallies weren't recomputed for it)


### `crt-co-pitkin-returns` (tier 2)

In `notes`, replace:
> The Thursday holidays in the range are November 11 and 25, 2027, November 23, 2028, November 22, 2029, July 4 and November 28, 2030

with:
> The Thursday holidays in the range are November 11 and 25, 2027, November 23, 2028, November 22, 2029, July 4 and November 28, 2030 (not counting the first Thursdays in May, May 6, 2027, May 4, 2028, May 3, 2029 and May 2, 2030, the National Day of Prayer, which the course counts as a holiday when counting back (co-rule-306-a-time-computation); the tallies weren't recomputed for it)

## Proposed line for `docs/court-research.md` (not edited)

Under "Phase 4: rest of Colorado", as a drafting rule:

> **Counting days (2026-12-08):** a count back from a return, appearance or trial treats as a legal holiday:
> - every day C.R.S. 24-11-101(1) or C.R.C.P. 306(a)(2) names;
> - every weekday the court is closed, posted or assumed;
> - the first Thursday in May (the National Day of Prayer the President proclaims; whether it is a legal holiday is for the courts).
>
> The course never relies on any of these days to extend the landlord's own deadline. A unit whose court sits on Thursdays, or closes on a weekday, names the day of prayer in its own counting course and points to `co-rule-306-a-time-computation`.

## Open leads

- **36 U.S.C. 119:** read it on uscode.house.gov before applying (this gates the fix). Optionally also read a current presidential proclamation (Federal Register) to confirm the President "appoints or recommends" the day.
- **The governor's annual day-of-prayer proclamation:** the Hickenlooper annotation shows there is one, but no saved text gives its date. If the governor proclaims a different day, it would join the cautious course the same way. Read the governor's proclamations page.
- **One-off proclamations:** a President or governor may proclaim a one-off day of prayer, for example after a disaster. The statewide sentence covers "any other day of prayer the governor or the President proclaims"; such days can't be listed ahead of time.
- **Thanksgiving:** the President's Thanksgiving proclamation falls on the fourth Thursday in November, which is already a named holiday, so nothing changes.
- **San Juan (staging):** at its merge, apply the Tier 2 insertion to its returns and small claims rows. Its notes already carry the lead.
- **No recount:** the notes tallies in the Tier 2 units weren't recomputed. If the Legal Tracker later computes deadlines in code, it should add the first Thursday in May to its count-back holidays and leave it out of its forward extensions.
- **Rule 6(a)(2) (district court):** it has the same gap, but no VERIFIED row applies Rule 6's list to a landlord deadline. `crt-co-18jd-cjo-26-02-closures` cites Rule 6 for closures only; no edit.
