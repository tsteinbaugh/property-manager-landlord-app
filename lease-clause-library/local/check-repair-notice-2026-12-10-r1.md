# Check round 1: the repair-notice fix (2026-12-10)

[Local law] Independent check, round 1 of at most 3, of `fix-repair-notice-2026-12-10.md` (with its Revision) and its script `/tmp/claude-1000/s/073765674145/scratchpad/nt0/tools/apply-repair-notice.py`. Read-only on the repo apart from this report; scratch tests only.

## Result

- **Serious findings: 0.**
- **Minor findings: 3** (m1 to m3). All three are fixed by the revised script `/tmp/claude-1000/s/073765674145/scratchpad/nt1/tools/apply-repair-notice-r1.py`, which replaces the drafter's script.
  - m1: the course's finish limit ("finish within a reasonable time after you begin and by the time the notice gives") leaves out 38-12-503(3)(a)(II)'s 7- and 14-day presumption, so with a 30-day local notice the notice's time can still read as the outer limit.
  - m2: a twelfth row, `edu-rental-housing-standards-federal-heights` (NEEDS_REVIEW, drafted 2026-12-10 in commit 69ea6fb, after the fix's inventory), carries Alamosa city's round 2 course ("whichever ends first"), which the Revision replaces everywhere else.
  - m3 (question R1): El Paso's row now says a county notice can be notice of a life, health or safety condition, but not the (4)(a)(II) comparable unit or hotel room that every other row carrying the sentence states.
- **Not clean.** Round 2 is needed only if the lead wants the revised wording checked by a fresh reader before the rule 80 reads; the rule 80 reads cover the same passages.

## What was read

- `docs/local-law.md` (the procedure; a local row only adds, never makes a state row untrue).
- The fix report, its Revision, and the drafter's script, line by line.
- The 11 rows in `local-clauses-CO.csv` (by id; the live file had 767 rows at the check) and their citation lines in `citations-local-CO.csv`.
- C.R.S. 38-12-503 read whole (lines 17914 to 18318) and 38-12-505 read whole (lines 18412 to 18634) in `~/local-corpus-build/CO/_state/statutes/crs2026-title-38.txt`.
- `check-alamosa-2026-12-10-r2.md` (p1, l2), `-r3.md` (the "whichever ends first" reading) and `check-louisville-2026-12-10-r3.md` (m1, held for this fix; commit 332fb3b applied the rest of round 3 and closed Louisville's rounds).
- Every row of `local-clauses-CO.csv`, searched by parsed field for "time it gives", "time the notice gives", "governmental entity", "time to begin repairs", "starts its", "whichever ends first", "38-12-503(2)(b)" and "(3)(e)".

## Checks

**Old text is the live text.** The drafter's script, run on a fresh scratch copy of the live files, found every old text, row and citation line exactly once (40 edits). The revised script finds all of them too (45 edits). The live rows match the report's quoted old text word for word: nine with the narrow sentence and "act on it within the time it gives."; Alamosa city with "... whichever ends first."; El Paso with its two sentences.

**The notice sentence (Edit 1).** It holds.
- Both (2)(a) conditions are named: "(I) Uninhabitable as described in section 38-12-505; or (II) In a condition that materially interferes with the tenant's life, health, or safety".
- The times are exact. (2)(b)(I)(A) is "Twenty-four hours, where the condition materially interferes with the tenant's life, health, or safety", and (B) is "Seventy-two hours, where the residential premises are uninhabitable as described in section 38-12-505 or otherwise". The row says "24 hours where the condition materially interferes ..., and 72 hours otherwise". A condition that is both uninhabitable and life, health or safety gets 24 hours either way, which is right.
- A government notice counts. (3)(e): a landlord "has notice of a condition described in subsection (2)(a) ... if there is any writing that provides a basis for the landlord to substantially know that the condition exists or may exist, including: (I) Written notice from a governmental entity regarding the condition". A county or city notice is such a writing.
- 38-12-505(1)(b)(XII) makes a breach of "applicable building, housing, and health codes" that materially interferes with life, health or safety an uninhabitable condition, so a property maintenance code notice is often about a (2)(a) condition. The sentence's "about a condition that ..." keeps it to those cases.

**The course (Revised Edit 2), against (2)(b)(I) to (III) and (4) read whole.**
- "begin repairs within the state's time (24 or 72 hours)": (2)(b)(I) and (4)(a)(I), "shall commence remedial action within the time period described in subsection (2)(b)". Holds.
- "keep at them as needed until the condition is fixed": (2)(b)(II), "continue performing the remedial action as needed until the condition was remedied or repaired". Holds.
- "finish within a reasonable time after you begin": (2)(b)(III), "completely remedy or repair the condition within a reasonable time after commencing remedial action". Holds.
- "and by the time the notice gives": the local deadline only adds an outside limit. It doesn't narrow or widen the state's terms.
- (4)(a)(I)'s excuse ("unless the circumstances described in subsection (3)(b)(I) ... prevented the landlord from commencing") isn't stated. Leaving it out makes the course stricter, which is the cautious course.
- (4)(a)(II) is stated separately in the rows' notice sentence and is unchanged.
- No wider and no narrower than (2)(b)(I) to (III) and (4), except for m1 below, which concerns (3)(a).

**The stricter cases.**
- **A life, health or safety condition:** 24 hours to begin, plus the 24-hour comparable unit or hotel room. Holds.
- **A local notice with a shorter deadline:** "finish ... by the time the notice gives" makes the shorter time govern, since finishing by it means beginning before it. Holds. See observation o1 for a notice that sets its own time to begin.
- **A notice about something that isn't a (2)(a) condition:** the state's clock doesn't run, so the notice's own time is the course. Holds.
- **A local notice with a longer deadline (30 days):** the begin time holds. The finish limit doesn't say where the state starts to presume too long (m1).

**No local rule makes a state row untrue.** No edited row says so. The rows still begin "This adds to your repair duties under Colorado's habitability law", and the local deadline is only an extra limit.

**Each row's own local content is unchanged.** In a parsed compare on the scratch copy, only the paragraph beginning "This adds to your repair duties" changed in each of the 12 rows. Every other paragraph is unchanged, including notice periods, appeals, penalties, and El Paso's own "cautious course is to correct a violation within the time the county's notice gives". Each notes field keeps its old text as a prefix. Glendale's and Louisville's 505(4)(l) wording is untouched. Status and last_checked are unchanged.

**El Paso's row.**
- The new sentence fits the row. The ordinance's notice is "posted on the property" and gives "30 calendar days ..., or less if the county finds an immediate risk", which is exactly the case where the course matters.
- The row keeps "any notice posted on the property". It doesn't take the county rows' "posted on or mailed to", because the ordinance mails to the owner. That is right.
- The new citation line is well formed (10 fields, CRLF) and is placed after the row's last line.

**The 8 citation line edits.** Each one changes only `38-12-503(2)(b), (3)(e)(I)` and appends to the notes. Chaffee's change sits mid-string, after its 30-28 cites. Louisville's line, which cites all of (2), was rightly left out by the drafter. The revised script extends these edits for m1 (see below).

**The notes sentences.** Every quotation checks against the statute text:
- "of a condition described in subsection (2)(a)"
- "or otherwise"
- "as needed until the condition was remedied or repaired"
- "within a reasonable time after commencing"

The description of the El Paso ordinance ("the ordinance's notice gives 30 days") matches the row.

**Other rows.** No other row has the narrow sentence. Rows with a looser course:
- `edu-rental-housing-standards-federal-heights`: has the round 2 course (m2).
- `edu-weeds-brush-el-paso-county` and `edu-rubbish-el-paso-county`: "act on it within the time it gives", but about the county's weed and rubbish nuisance notices. They aren't tied to the habitability law's notice and give no state clock, so no change.
- `edu-unfit-dwellings-displacement-colorado-springs`: "vacated within the time the notice gives" is a condemnation order, a different subject.
- `edu-housing-code-colorado-springs`, `edu-health-housing-code-aurora`, `edu-unsafe-dwellings-aurora`: say a city notice "starts its deadlines" and give no looser course, as the fix report says.

## Findings

### m1 (minor). The finish limit leaves out the 7- and 14-day presumption.

- **What the row says (as revised):** "finish within a reasonable time after you begin and by the time the notice gives".
- **What the statute says:** 38-12-503(3)(a) gives "a rebuttable presumption that a landlord has failed to commence remedial action, continue performing remedial action, or completely remedy or repair a condition ... within a reasonable time if ... (II) The condition continues to exist: (A) Fourteen calendar days after the landlord received notice of the condition, where the residential premises are uninhabitable as described in section 38-12-505 or otherwise; or (B) Seven calendar days after the landlord received notice of the condition, where the condition materially interferes with the tenant's life, health, or safety". (3)(b)(I) lets the landlord rebut it on three grounds.
- **Why it matters:** this is the original fault again, on the finishing side. A county notice giving 30 days doesn't stretch the 7 or 14 days. The words as revised are true, and the state rows (`edu-habitability-presumption-co`, `edu-habitability-operational-duties-co`) state the presumption. But next to "by the time the notice gives", a landlord can take the notice's 30 days as the outer limit.
- **Fix (in the revised script):**
  - After the course sentence: "If the condition is still there 7 calendar days after you received notice where it materially interferes with the tenant's life, health or safety, or 14 calendar days otherwise, the law presumes you didn't act within a reasonable time, unless you show one of the reasons it allows (C.R.S. 38-12-503(3)(a)(II), (b)(I))."
  - The "otherwise" case becomes its own sentence, so "otherwise" can't attach to the presumption: "Act on any other notice within the time it gives."
  - The rebuttal grounds aren't listed ("one of the reasons it allows"), so nothing is stated wider than (3)(b)(I). (3)(a)(I) (no contact within the (6) time) is left to the state rows, as the fix left the (6)(a)(I) contact duty.
  - The citation lines add `(3)(a)(II), (b)(I)`:
    - the eight lines become `38-12-503(2)(a), (b), (3)(a)(II), (b)(I), (e)(I)`;
    - Alamosa city's and Federal Heights' lines (which already cite (2)(a)) become the same;
    - Louisville's becomes `38-12-503(2), (3)(a)(II), (b)(I), (e), (4)(a)`.
  - Each changed line's notes say so.

### m2 (minor). Federal Heights' housing standards row has the round 2 course.

- **What the row says:** `edu-rental-housing-standards-federal-heights` (NEEDS_REVIEW, inactive) carries the notice sentence already fixed, then "act on it within the time it gives or the state's time to begin repairs, whichever ends first." Its citation line reads `38-12-503(2)(a), (b), (3)(e)(I), (4)(a)(II)`.
- **Why it matters:** the row was drafted at 18:00Z (commit 69ea6fb), after the fix's inventory, and copies Alamosa city's round 2 wording, which the Revision replaces in Alamosa city. Without this edit it would be the only row left with that course.
- **Fix (in the revised script):** the same edit as Alamosa city (the course, a notes sentence, and its citation line). `--skip-federal-heights` leaves it out, for use if Federal Heights' own check round changes that paragraph first. No `check-federal-heights-*` report existed at this check.

### m3 (minor; answers R1). El Paso's row doesn't state the (4)(a)(II) comparable unit or hotel room.

- **What the row says (as drafted):** a county notice about a life, health or safety condition is notice under (3)(e)(I) and starts the 24 hours. It says nothing about (4)(a)(II).
- **What the statute says:** (4)(a)(II): "If the condition materially interferes with the tenant's life, health, or safety ..., remedial action must include a landlord providing the tenant, at the request of the tenant and within twenty-four hours after the tenant's request: (A) A comparable dwelling unit ...; or (B) A hotel room ..., at no cost to the tenant."
- **Why it matters:** El Paso's ordinance reaches a building whose condition "presents a substantial danger or hazard to public health, safety or welfare", which is the case where (4)(a)(II) is most likely to apply. Every other row with the sentence states it.
- **Fix (in the revised script):** the county rows' clause, word for word, follows the notice sentence: "; where the condition materially interferes with the tenant's life, health or safety, you must also provide, at the tenant's request and within 24 hours, a comparable unit or a hotel room at no cost to the tenant (C.R.S. 38-12-503(4)(a)(II))." The new citation line adds `(4)(a)(II)`, and the notes say so.

### Observations (no change)

- **o1.** A dangerous buildings notice can set its own time to begin work as well as to finish. The course gives the notice's time only as a time to finish. The state's 24 or 72 hours will in practice be the shorter time to begin, and finishing by the notice's time covers the rest, so no wording is added.
- **o2.** Mold associated with dampness has its own 72-hour mitigation tasks (38-12-503(12)(b)(I)), stricter than "a reasonable time". The rows point to Colorado's habitability entries and don't restate (12), as before. The fix doesn't change that.
- **o3.** `edu-property-maintenance-code-louisville`'s notes still end "Check rounds 2 and 3 (at most) pending, ...", though commit 332fb3b closed Louisville's rounds (round 3's m1 held for this fix). The lead can correct that tail when writing the decision log entry. It is outside this fix's notes sentence.
- **o4.** `--skip-louisville` is no longer needed: Louisville's round 3 is done and its m1 is this fix. It is kept and harmless.
- **o5.** Glendale has only a round 1 report. If its round 2 apply script edits the same paragraph first, the revised script refuses everything (an old text found 0 times). In that case, rerun after Glendale's round, or ask for a Glendale skip.

## Answers to the drafter's questions

- **R1.** Yes, add it (m3). It's the county rows' clause word for word, and the revised script adds it.
- **R2.** VERIFIED with last_checked 2026-12-10 is right for the added line. A citation line carries the date its source was read, as Glendale's line added at check round 1 does (2026-12-10, while the row's date is unchanged). The row's own status and last_checked stay as they are (2026-12-05, VERIFIED). The rule 80 read below should be done before the commit.
- **Question 3 (decision log).** This is still the lead's. It now covers 12 rows in 12 places: 8 counties (Pueblo, Larimer, Montrose, Adams, Alamosa, Routt, Chaffee, El Paso) and 4 cities (Glendale, Louisville, Alamosa, Federal Heights). One shared section with a line in each place's section would be easiest to find.

## The revised script

`/tmp/claude-1000/s/073765674145/scratchpad/nt1/tools/apply-repair-notice-r1.py` replaces the drafter's script. It has the same safeguards:
- byte-exact, with LF and CRLF kept;
- edits by row id only;
- refuses everything if any old text, row or citation line isn't found exactly once, if a notes marker is already present, or if either file changes while it runs;
- `--dry-run`;
- any unrecognized argument is refused.

```
python3 /tmp/claude-1000/s/073765674145/scratchpad/nt1/tools/apply-repair-notice-r1.py --dry-run
python3 /tmp/claude-1000/s/073765674145/scratchpad/nt1/tools/apply-repair-notice-r1.py
```

- **Options:** `--skip-louisville`, `--skip-federal-heights`, and `--root DIR` (for a scratch test).
- **Edits: 45 in all.**
  - 33 row field edits: 12 rows' bodyText (9 rows with 2 replacements each) and notes.
  - 11 citation lines changed: the eight, plus Alamosa city, Federal Heights and Louisville.
  - 1 citation line added: El Paso.
- With `--skip-louisville`: 41. With `--skip-federal-heights`: 42.

**Tests on a fresh scratch copy of the live files** (767 rows, 3288 citation records):
- an unknown argument (`--bogus`, `--dry`) is refused;
- the dry run lists 45 edits and leaves both files byte-identical;
- the real run writes 45, and `check-local.py` (run from a scratch tree with places, topics and subjects) prints `check-local: OK`;
- the parsed compare shows only the 12 rows changed, and only in bodyText and notes:
  - only the "This adds to your repair duties" paragraph changed;
  - each old notes field is kept as a prefix;
  - 767 rows before and after, in the same order, LF only and the line count unchanged;
- citations: 3288 → 3289 records; 11 lines changed (citation and notes only) plus El Paso's new line; CRLF only;
- a second run is refused, with both files unchanged (SHA-256);
- a copy with the old course duplicated in one row is refused, with nothing written.

## For Claude Code's rule 80 read

Read against `crs2026-title-38.txt`:
1. The notice sentence: 38-12-503(2)(a)(I), (II); (2)(b)(I)(A), (B); (3)(e)(I).
2. The course sentence: (2)(b)(I), (II), (III); (4)(a)(I).
3. The presumption sentence (m1): (3)(a)(II)(A), (B) ("Fourteen calendar days", "Seven calendar days", "received notice"), and (3)(b)(I) (that it is rebuttable).
4. El Paso's added clause (m3): (4)(a)(II)(A), (B).
5. The notes' quotations (listed under Checks) and the citation strings in the 11 changed lines and El Paso's new line.
