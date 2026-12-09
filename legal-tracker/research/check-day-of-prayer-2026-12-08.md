# Independent check: the National Day of Prayer targeted fix (statewide, Colorado)

Checked 2026-12-08, from disk only (no fetches, no Chrome). Proposal: `day-of-prayer-2026-12-08.md` (24 rows, 39 edits). File: `court-rules-CO.csv` (922 rows, all VERIFIED). No repo CSV was edited.

**Result: 1 serious, 8 minor. 0 stated dates change. The fix is ready to apply from the checker's copy** (`/tmp/claude-1000/s/247620952700/scratchpad/day-of-prayer-check/court-rules-CO.csv`). That copy has the proposal's 39 edits with the fixes below, the filled 36 U.S.C. 119 quote, and 35 more edits on 34 rows the proposal missed. In all: 74 edits on 58 rows, with a notes line and `last_checked` 2026-12-08 on each. The rule 80 line is added at apply.

## Sources read

- **C.R.S. 24-11-101(1)-(3), 24-11-110** (`crs2026-title-24.txt`) and **2-4-108** (`crs2026-title-02.txt`). The proposal reads them correctly:
  - (1) lists "any day appointed or recommended by the governor of this state or the president of the United States as a day of fasting or prayer or thanksgiving" and treats these days "for the holding of courts" as Sunday.
  - (2) continues a return or adjourned day to "the next succeeding day at the same time and place". It also doesn't prevent serving process on these days.
  - 24-11-110 is the closed-office rule. 2-4-108(2) extends a last day that is a "legal holiday", a term it doesn't define.
- **C.R.C.P. 306(a)(1)-(2) and 6(a)(1)-(2)** (`rules/lexis/crcp-306.txt`, `crcp-6.txt`). Each says "Legal holiday" *includes* a fixed list plus "any other day except Saturday or Sunday when the court is closed", and neither has an appointed-days clause. Rule 306's list names Columbus Day and leaves out Juneteenth and Cabrini Day; Rule 6's list is the reverse. Both count backward when a period is measured before an event. All as the proposal says.
- **The Judicial Branch's Holidays page** (`courts/ouray/txt/holidays.txt`): "The following are the legal holidays for the 2027 calendar year." No day in early May is listed.
- **36 U.S.C. 119** (`~/court-corpus-build/US/uscode-36-119/govinfo-sec119.htm`, SHA-256 `cc548e70…fed51`, matching SOURCES.txt; United States Code, 2023 Edition): "The President shall issue each year a proclamation designating the first Thursday in May as a National Day of Prayer …". **The gate is met:** the statute designates the first Thursday in May.
- **Quote pieces:** `tools/qcheck.py` (`python3 -I`, paths as arguments) found all 15 pieces, each matched only within its own section (24-11-101 and 24-11-110 sliced out of title 24). All 9 planted near-misses were rejected, among them "fasting, prayer or thanksgiving" (the statute says "fasting or prayer or thanksgiving"), "first Monday in May", "2028 calendar year", "next succeeding business day" in (2), and "National Day of Prayer" on the Holidays page.

## Calendar model (own; `tools/cal.py`)

**Days modelled:** the 24-11-101(1) days with (2)'s Sunday rule, plus Rule 306's Columbus Day. The days of prayer are Thursday, May 6, 2027, May 4, 2028, May 3, 2029 and May 2, 2030. Counts of 2, 3, 7, 10, 14, 15, 21 and 28 days back were run from every open weekday, April to June, under four week shapes: five-day; Friday closed (Ouray); Wednesday and Friday closed (Custer, Dolores, San Juan); Monday and Friday closed (Rangely).

**What moves:**
- **Five-day courts:** Thursday events at 7, 14, 21 or 28 days, and Friday events at 15 (small claims).
- **Friday-closed courts:** also Monday trials at 15.
- **Wednesday-and-Friday-closed courts:** the moved day is the Tuesday.
- **Rangely:** also Tuesday trials at 15.
- **"7 business days" (CJD 11-01):** returns from the Friday after the day of prayer through the second Monday after it (May 7-17, 2027 and the same span in later years).

This matches the proposal's model and the Ouray round 3 lead (Monday trials May 24, 2027, May 22, 2028, May 21, 2029, May 20, 2030; service due a day earlier).

**Stated dates:** I searched every `rule` and `notes` for May and early June dates in 2027-2030. There are 27 hits. All are filing windows or tallies tied to other holidays, on dockets the day of prayer can't touch, or notes tallies (Huerfano, Pitkin). No stated date changes.

## Is the cautious course safe on every reading?

The course: count the day as a legal holiday when counting back and when waiting out a notice period; never rely on it to extend your own deadline; don't pick it as a return date; attend if something is set on it, and if it isn't heard, come back the next open day at the same time.

1. **The day isn't a legal holiday** (the Branch's view): each step is only earlier service, a later filing after a waiting period, or one extra trip. None is late.
2. **It is one under 24-11-101(1) and Rule 306:** the counts are exact. A return set on it stands continued, and the landlord is there the next day at the same time.
3. **24-11-101 reaches it but Rule 306 doesn't:** the extra day counted back is harmless.

Process may still be served on the day (24-11-101(2)); the course only stops treating that day as the deadline. Nothing added says the courts are closed that day. A scan of every added sentence found no closure claim.

**Not safe as proposed:** Tier 2's added text (finding S1 below).

## Findings

### Serious

**S1. Tier 2's insertion names the day next to the unit's own continuance sentence, without "attend if set".**

The A/A2 rows (Park, Huerfano, Pitkin, Rio Blanco, Yuma, Ouray, Custer, Dolores) each go on to say "a return that falls on a legal holiday ... stands continued to the next [full business] day". The proposed insertion names the first Thursday in May as a day that "may" be such a holiday and limits only the *count* ("count it as one when counting back").

A landlord with a Thursday return on that day could read the two together and skip it, while the court sits. Thursday is the regular docket day in Park, Huerfano, Pitkin and Ouray; in San Juan it is the *first* Thursday of each month.

Fix (in the copy, every A/A2 insertion):

> , which may include the first Thursday in May, the National Day of Prayer that 36 U.S.C. 119 has the President proclaim each year (count it as one when counting back, but if a return or hearing is set on it, be there at the set time, and if it isn't heard that day, also at the same time on the next day the court is open at that time; co-rule-306-a-time-computation)

### Minor

**m1. Claims wider than read.** "The President proclaims a National Day of Prayer each year" states a fact. The source read is the statute ("shall issue each year a proclamation"), not a proclamation. In `co-rule-306-a-time-computation`, replace:

> and the President proclaims a National Day of Prayer each year for the first Thursday in May (36 U.S.C. 119);

with:

> and 36 U.S.C. 119 has the President issue a proclamation each year 'designating the first Thursday in May as a National Day of Prayer';

The quote piece was checked. The Tier 2 insertion is reworded the same way (S1 text).

**m2. Statewide continuance step.** In `co-rule-306-a-time-computation`, "also at the same time on the next day the court is open." becomes "... on the next day the court is open at that time." San Juan opens Monday at noon only, and Rangely opens mornings only.

**m3. Closures insertion (Ouray, Custer, Dolores).** "though the court is open that day" isn't read for 2028 on. It becomes "though no closure is posted for it". The full new text:

> if it falls on a legal holiday (for this count treat the first Thursday in May, the National Day of Prayer, as one, though no closure is posted for it, co-rule-306-a-time-computation; Rule 306(a)(2) also names Columbus Day

**m4. The three sheriff-guide rows.** "counting Columbus Day … and the first Thursday in May … as one" can read as a single day. Each "as one," becomes "each as one,".

**m5. Rows missed: Thursday or any-weekday dockets with their own count (M1; 4 rows, 4 edits).** The proposal's own test (a unit that sits on Thursdays and states its own count) reaches these:
- `crt-co-las-animas-returns`: "Monday thru Friday at 10:30 a.m."; A insertion.
- `crt-co-grand-returns`: returns "anytime ... Monday through Friday"; A insertion.
- `crt-co-fremont-sheriff-civil-service`: FED returns are Thursdays at 9:00 (`crt-co-fremont-fed-returns`).
- `crt-co-pueblo-sheriff-faq-procedure`: FED returns are Monday and Thursday at 8:30 (`crt-co-pueblo-fed-dockets`).

The two sheriff rows get, after "and any other weekday the court is closed,":

> and, as the cautious course, the first Thursday in May, the National Day of Prayer (co-rule-306-a-time-computation),

The proposal's "Metro Thursday dockets state no count of their own" holds for the court rows. It doesn't hold for these two sheriff rows.

**m6. Rows missed: the day isn't published, so a Friday trial or a Thursday return is as likely as any (M2; 30 rows, 31 edits).** These have the same exposure as Yuma's and Saguache's small claims rows, which the proposal includes.

- **15 small claims rows on Rule 306's list** get the Ouray small claims insertion ("legal holiday (for this count also the first Thursday in May, the National Day of Prayer: co-rule-306-a-time-computation), which under Rule 306(a)(2) includes Columbus Day"): eagle, teller, lake, routt (`-sc-returns-mediation`), summit, chaffee, park, gunnison, huerfano, pitkin, elbert, lincoln, bent, rio-blanco, crowley (`-sc-not-published`).
- **6 small claims rows** get the A2 insertion: rio-grande, prowers, baca, conejos, costilla, washington. Washington's row itself gives Friday trial examples.
- **2 small claims rows** get the A insertion: archuleta, gilpin.
- **4 returns rows with no published return day** get the A insertion: clear-creek, archuleta, gilpin, baca (`-returns-not-published`).
- **`crt-co-la-plata-sheriff-eviction-service`** (La Plata publishes no return day) gets the m5 sheriff wording, without the pointer, since the sentence already ends with one.
- **`crt-co-10jd-ao-13-06-notice-to-set`** (a Pueblo setting date's weekday isn't given). Inside its closing parenthesis, it adds:

  > ; as the cautious course, count the first Thursday in May, the National Day of Prayer, as one too: co-rule-306-a-time-computation

- **`crt-co-teller-fed-cmo-exhibits`** ("two business days before trial", counted like the e-file row). It gets ", no first Thursday in May (the National Day of Prayer, which may be a legal holiday under C.R.S. 24-11-101(1); co-rule-306-a-time-computation)" before " and no other day the court is closed", and its citation gets "C.R.S. 24-11-101(1); ".

**Left out on purpose** (each points to `co-rule-306-a-time-computation`):
- The 13 other A/A2 rows have a published non-Thursday docket whose 7- and 14-day counts never reach a Thursday: Chaffee, Costilla and Crowley (Monday); Gunnison, Prowers, Conejos and Elbert (Tuesday); Lincoln, Bent, Washington, and Grand's two small claims rows (Wednesday); Saguache returns (Friday).
- Moffat small claims (Tuesday trials).
- The generic closures rows: 18th and 8th JD, Denver, Kit Carson.
- Montezuma's sheriff "10 business days" (a sheriff's office, not a court count).

**m7. Notes, citation and source.**
- **Notes:** each changed row gets one line: "Targeted fix 2026-12-08 (day-of-prayer-2026-12-08.md; check-day-of-prayer-2026-12-08.md): the National Day of Prayer, the first Thursday in May, named for counting (…read in …; no stated date changes)."
- **The govinfo URL:** the line names it on every row whose text cites 36 U.S.C. 119.
- **`source_url`:** left unchanged, as with the 2026-12-05 Columbus Day fix, since the field holds the row's primary source.
- **Quote:** "36 U.S.C. 119 (United States Code, 2023 Edition): The President shall issue each year a proclamation designating the first Thursday in May as a National Day of Prayer [...]".
- **Citation:** "36 U.S.C. 119".
- **Still open:** the "rule 80 read" line is the applier's to add.

**m8. San Juan staging needs the insertion. Apply after its merge,** re-checking that each old text still occurs once. The edits are tested on a scratch copy (`day-of-prayer-check/san-juan-after-merge-preview.csv`, `.edits.json`); each old text occurs once in today's staging file.
1. `crt-co-san-juan-returns-not-published`, `rule`: after "any day the governor or the President appoints or recommends as a day of fasting, prayer or thanksgiving", insert the S1 text.
2. `crt-co-san-juan-sc-not-published`, `rule`: "legal holiday, which under Rule 306(a)(2) includes Columbus Day" → "legal holiday (for this count also the first Thursday in May, the National Day of Prayer: co-rule-306-a-time-computation), which under Rule 306(a)(2) includes Columbus Day".
3. `crt-co-san-juan-closures`, `rule`: the m3 closures text.
4. `crt-co-san-juan-returns-not-published`, `notes`: "and the row doesn't state it;" → "and the rule now names it (targeted fix 2026-12-08, day-of-prayer-2026-12-08.md: count it as a holiday when counting back; attend a return set on it);".
5. Same row, `notes`: "Of the first Thursdays from 2027 through 2030, only July 4, 2030 is a legal holiday." → "Of the first Thursdays from 2027 through 2030, only July 4, 2030 is a named legal holiday (the first Thursdays in May are the days of prayer above)."

Plus the notes line and date as in m7. San Juan's docket sits on the first Thursday, so S1 matters most there. Its checker should confirm that its own continuance step for a Thursday (Friday closed, Monday open from noon) agrees with "the next day the court is open at that time".

## Observations (no edit)

- **Tallies:** the Tier 2 and M rows' notes tallies (Ouray, Custer and Dolores small claims; Park, Huerfano and Pitkin money week-less and day-less dates; Washington's small claims examples) weren't recomputed for the day. The proposal says so for Huerfano and Pitkin. Stated with their model, this is acceptable.
- **13-40-112(4) mailing** ("next business day"): a Wednesday filing is mailed by the Thursday under the narrow reading. The statewide "file or mail by that day" covers it, and no row states a later day.
- **Rule 6(a)(2):** used only in `crt-co-18jd-cjo-26-02-closures` (generic). No edit, as the proposal says.
- **The `docs/court-research.md` line the proposal drafts:** it should also carry "if a return or hearing is set on it, attend at the set time" (S1).
- **Leads kept:** the governor's annual day-of-prayer proclamation date (a different day would join the course), and a current presidential proclamation in the Federal Register (optional).

## Checker's copy

`/tmp/claude-1000/s/247620952700/scratchpad/day-of-prayer-check/`:
- **`court-rules-CO.csv`:** 922 rows, same order, LF. Built with Python's csv module, and the base round-trips byte-exact. Only the 58 rows differ, in `rule`, `quote`, `citation`, `notes` and `last_checked`, and the changes only add words (word-level diff). The proposal's 39 old texts each occur once in the base, and all 74 of mine occur once when applied. Required fields are present and every row is VERIFIED. SHA-256: `716ba6684a8ab82ba8f64e7acecbbaecd3002d51f474be0859235bb51b0e5e1a`.
- **`edits.json`:** each edit with its group (P1 and P2 the proposal's, M1 and M2 the additions).
- **`diff-summary.txt`:** the changed rows and fields.
- **`tools/`:** `build.py` (`--only-proposal` rebuilds just the 24 rows), `cal.py`, `qcheck.py`, `verify.py`, `rt.py`, `sanjuan.py`.
