# Targeted fix: the repair-notice sentence (2026-12-10)

[Local law] Drafted by a Claude Code agent, 2026-12-10. Not applied: the lead applies it with the script below.

## Why

Alamosa city's round 2 check (`check-alamosa-2026-12-10-r2.md`, finding p1 and lead l2) found that a shared sentence says a local notice about "a condition that makes the home uninhabitable" counts as notice under Colorado's habitability law, then tells the landlord to "act on it within the time it gives". Two faults:

- C.R.S. 38-12-503(3)(e) makes a writing notice "of a condition described in subsection (2)(a)", and (2)(a) has two conditions: (I) uninhabitable under 38-12-505, and (II) a condition that materially interferes with the tenant's life, health, or safety. The sentence names only (I).
- (2)(b)(I) gives 24 hours to begin remedial action for a life, health or safety condition and 72 hours otherwise. A local notice may give 10 or 30 days, so "within the time it gives" can be looser than the state's clock.

The model is Alamosa city's fixed sentence (`edu-property-maintenance-code-alamosa`, decision log "### Alamosa city: round 2 applied (2026-12-10)").

## Statute read

Read whole on 2026-12-10 in `~/local-corpus-build/CO/_state/statutes/crs2026-title-38.txt`:

- **38-12-503** (lines 17914 to 18318), all of (1) to (14). The passages the fix rests on:
  - (2) "A landlord breaches the warranty of habitability ... if: (a) A residential premises is: (I) Uninhabitable as described in section 38-12-505; or (II) In a condition that materially interferes with the tenant's life, health, or safety; and (b) The landlord has notice, as described in subsection (3)(e) of this section, of the condition described in subsection (2)(a) of this section and: (I) Has failed to commence remedial action in accordance with subsection (4) of this section within the following period after having notice: (A) Twenty-four hours, where the condition materially interferes with the tenant's life, health, or safety; or (B) Seventy-two hours, where the residential premises are uninhabitable as described in section 38-12-505 or otherwise;"
  - (3)(e) "A landlord has notice of a condition described in subsection (2)(a) of this section if there is any writing that provides a basis for the landlord to substantially know that the condition exists or may exist, including: (I) Written notice from a governmental entity regarding the condition;"
  - (4)(a)(I) the landlord "shall commence remedial action within the time period described in subsection (2)(b)"; (4)(a)(II) the comparable unit or hotel room within 24 hours of the tenant's request where the condition "materially interferes with the tenant's life, health, or safety or is a condition described in section 38-12-505 (4)(l)". Unchanged by this fix.
- **38-12-505** (lines 18412 to 18634), all of (1) to (7): (1) the uninhabitable list; (4) conditions presumed to materially interfere with life, health or safety "pursuant to section 38-12-503 (2)(a)(II)", including (4)(l), the inoperable elevator. Nothing in it changes the 24 or 72 hours.

Not part of the sentence, left as each row has it: the 24-hour contact duty in (6)(a)(I), the (9) misconduct exception, and 38-12-506.

## Inventory

Searched every row of `local-clauses-CO.csv` (761 rows, by parsed field) for "governmental entity", "starts its time", "starts its deadlines", "time it gives", "time the notice gives", and any sentence pairing "notice" with "uninhabitable", "habitability" or 38-12-503/505.

**The narrow sentence (both faults), nine rows, all edited below.** Every one carries the same two sentences word for word, with "county" or "city":

| Row id | Status | last_checked | Note |
|---|---|---|---|
| `edu-housing-dangerous-buildings-pueblo-county` | VERIFIED (inactive) | 2026-12-05 | |
| `edu-property-maintenance-code-larimer-county` | VERIFIED (inactive) | 2026-12-05 | |
| `edu-property-maintenance-code-montrose-county` | VERIFIED (inactive) | 2026-12-10 | |
| `edu-property-maintenance-code-adams-county` | VERIFIED (inactive) | 2026-12-10 | |
| `edu-property-maintenance-code-alamosa-county` | VERIFIED (inactive) | 2026-12-10 | |
| `edu-property-maintenance-code-routt-county` | VERIFIED (inactive) | 2026-12-10 | |
| `edu-property-maintenance-code-chaffee-county` | VERIFIED (inactive) | 2026-12-10 | |
| `edu-property-maintenance-code-glendale` | NEEDS_REVIEW (inactive) | 2026-12-10 | its (4)(a)(II) clause also names the 505(4)(l) elevator; untouched |
| `edu-property-maintenance-code-louisville` | NEEDS_REVIEW (inactive) | 2026-12-10 | included: no `check-louisville-2026-12-10-r3.md` exists yet (round 2 is applied); its (4)(a)(II) clause names 505(4)(l); untouched |

Already fixed: `edu-property-maintenance-code-alamosa` (the model).

**Near-miss, the course fault only (not in the script; question 1):**

- `edu-unsafe-buildings-el-paso-county` (VERIFIED): "This adds to your repair duties under Colorado's habitability law (see Colorado's entries on habitability). Ask your tenant to tell you at once about any notice posted on the property, and act on it within the time it gives." It doesn't claim the notice is (3)(e) notice, but in an unsafe-buildings row the course can run past the state's 24 or 72 hours in the same way.

**Checked, no change needed:**

- `edu-housing-code-colorado-springs`: "a condition that makes the home uninhabitable or endangers the tenant counts as notice ... which starts its deadlines (C.R.S. 38-12-503(3)(e)(I))". Names both conditions (in plain words), gives no looser course.
- `edu-unfit-dwellings-displacement-colorado-springs`: names both conditions; "the warranty of habitability's deadlines run". No looser course.
- `edu-health-housing-code-aurora`, `edu-unsafe-dwellings-aurora`: "a written notice from the city about a condition counts as notice to you"; not narrowed to (I), no looser course.
- `edu-weeds-brush-el-paso-county`, `edu-rubbish-el-paso-county`: "act on it within the time it gives", but about county weed and rubbish nuisance notices, not tied to the habitability law's notice; the state clock isn't claimed.
- `edu-contractor-license-alamosa`, `-louisville`, `-greenwood-village`, `edu-rental-inspections-westminster`: the 38-12-503(6) entry notice, a different rule (already fixed to both conditions where the checks found it).
- `edu-heat-70-degrees-colorado-springs`, `-aurora`: give the 24 hours for heat correctly.

## The edits

Each of the nine rows gets three field edits, and eight citation lines get one. Nothing else changes: the row's own notice periods, appeals, penalties and every other sentence stay as they are; `verification_status` and `last_checked` are untouched. No edit says a local rule makes a state row untrue (the fix tightens the course to the stricter deadline).

`{w}` below is "county" in the seven county rows and "city" in Glendale and Louisville.

### Edit 1, bodyText: the notice sentence

Old (exactly once in each row):

> A {w} notice about a condition that makes the home uninhabitable under that law is written notice from a governmental entity, which counts as notice to you under that law and starts its time to begin repairs (C.R.S. 38-12-503(2)(b), (3)(e)(I));

New:

> A {w} notice about a condition that makes the home uninhabitable, or that materially interferes with the tenant's life, health or safety, under that law is written notice from a governmental entity, which counts as notice to you under that law and starts its time to begin repairs: 24 hours where the condition materially interferes with the tenant's life, health or safety, and 72 hours otherwise (C.R.S. 38-12-503(2)(a), (b), (3)(e)(I));

The rest of the sentence (the comparable unit or hotel room under (4)(a)(II), and in Glendale and Louisville the 505(4)(l) case) follows unchanged.

### Edit 2, bodyText: the course

Old (exactly once in each row):

> {w} notice posted on or mailed to the property, and act on it within the time it gives.

New:

> {w} notice posted on or mailed to the property, and act on it within the time it gives or the state's time to begin repairs, whichever ends first.

### Edit 3, notes: appended (one space, then)

> Targeted fix (2026-12-10, repair-notice sentence): the notice sentence now reaches both C.R.S. 38-12-503(2)(a) conditions ((I) uninhabitable under 38-12-505, (II) a condition that materially interferes with the tenant's life, health, or safety), since (3)(e) is notice 'of a condition described in subsection (2)(a)'; it gives the state's time to begin repairs ((2)(b)(I)(A) 24 hours where the condition materially interferes with life, health, or safety; (B) 72 hours where the premises are uninhabitable 'or otherwise'); and the course is to act within the {w} notice's time or the state's, whichever ends first, since a {w} notice may give longer than 24 or 72 hours. Same wording as Alamosa city's row (check-alamosa-2026-12-10-r2.md, p1 and lead l2); 38-12-503 and 38-12-505 read whole 2026-12-10 in the saved 2026 C.R.S. title 38 (fix-repair-notice-2026-12-10.md). Nothing else in the row changed; status and last_checked as before.

The script refuses a row whose notes already carry "Targeted fix (2026-12-10, repair-notice sentence):".

### Edit 4, citations-local-CO.csv (eight lines; as Alamosa city's p1 fix did)

In the one line per row whose citation contains `38-12-503(2)(b), (3)(e)(I)`: that text becomes `38-12-503(2)(a), (b), (3)(e)(I)` (Chaffee's line has it mid-string, after its 30-28 cites), and the line's notes get " Targeted fix (2026-12-10, repair-notice sentence): (2)(a) added (both conditions) with the row's notice sentence; 38-12-503 read whole 2026-12-10 in the saved 2026 C.R.S. title 38." The line's status and last_checked are untouched.

| Row | Citation before |
|---|---|
| Pueblo County | `C.R.S. 38-12-503(2)(b), (3)(e)(I), (4)(a)(II)` |
| Larimer, Montrose, Adams County | same |
| Alamosa, Routt County | `C.R.S. 38-12-503(2)(b), (3)(e)(I), (4)(a)(II); 30-28-209(1), (2), (3)` |
| Chaffee County | `C.R.S. 30-28-201(1); 30-28-209(1), (2), (3) (...); 30-28-210 (repealed); 38-12-503(2)(b), (3)(e)(I), (4)(a)(II)` |
| Glendale | `C.R.S. 38-12-503(2)(b), (3)(e)(I), (4)(a)(II)` |

Louisville's line already cites `C.R.S. 38-12-503(2), (3)(e), (4)(a)` (all of (2)), so it isn't changed.

## The apply script

`/tmp/claude-1000/s/073765674145/scratchpad/nt0/tools/apply-repair-notice.py`

```
python3 /tmp/claude-1000/s/073765674145/scratchpad/nt0/tools/apply-repair-notice.py --dry-run
python3 /tmp/claude-1000/s/073765674145/scratchpad/nt0/tools/apply-repair-notice.py
```

Options: `--dry-run` (write nothing); `--skip-louisville` (leave Louisville's row alone, if its round 3 has fixed it by then); `--root DIR` (a scratch copy holding `lease-clause-library/local/`). Any other argument is refused.

- Works on the live `lease-clause-library/local/local-clauses-CO.csv` (LF) and `citations-local-CO.csv` (CRLF), by row id only. It rewrites only the edited fields of the nine rows and eight citation lines; every other byte, line endings included, stays as it was.
- Refuses everything (writes nothing) if any row id isn't found exactly once, any old text isn't found exactly once in its field, a citation line isn't found exactly once, or a notes field already carries the fix. A second run is therefore refused.
- Refuses to write if either file changed between reading and writing (others append rows while it runs).

Tests on a scratch copy (2026-12-10): unknown argument refused; dry run lists 35 edits (27 row fields, 8 citation lines) and writes nothing; the run writes them; a parsed compare shows only the nine rows' bodyText and notes and the eight lines' citation and notes changed, row counts equal, LF and CRLF counts unchanged; `check-local.py` passes; a second run is refused with nothing written; a copy with the old course duplicated in one row is refused with nothing written; `--skip-louisville` gives 32 edits. A dry run against the live files at about 11:25 MST also gave 35 edits.

## Questions for the lead

1. **El Paso County's unsafe buildings row** (`edu-unsafe-buildings-el-paso-county`, VERIFIED) has the course fault without the narrow sentence. Proposed, if you want it in this fix: replace "and act on it within the time it gives." with "and act on it within the time it gives; where it is about a condition that makes the home uninhabitable or that materially interferes with the tenant's life, health or safety, it also counts as notice under that law, which gives you 24 hours (life, health or safety) or 72 hours (otherwise) to begin repairs, so act within whichever deadline ends first (C.R.S. 38-12-503(2)(a), (b), (3)(e)(I))." Not in the script.
2. **Begin versus finish.** The state's 24 or 72 hours are to *begin* remedial action; a local notice's time is usually to *finish* the work. "Whichever ends first" (the model's wording) is correct as a course but could be read as one deadline. Kept as the model has it for consistency; a later wording pass could say "begin repairs within the state's time and finish within the notice's".
3. **Decision log.** The log entry for this fix ("Targeted fix: repair-notice sentence") is the lead's to write once applied; nine rows across seven places, so a line in each place's section or one shared section.

## Revision (2026-12-10, at the coordinator's request)

This revision replaces Edit 2, the notes text, the test record and questions 1 and 2 above. Edit 1 (the notice sentence) and Edit 4 (the eight citation lines) are unchanged. Nothing has been applied to the live files yet.

What changed:
1. **Begin and finish are separate.** "Whichever ends first" mixed the state's time to begin repairs with a local notice's time to finish, so the course now gives each one.
2. **Alamosa city's model row** (`edu-property-maintenance-code-alamosa`) gets the same course, so all eleven rows match.
3. **El Paso County's unsafe buildings row** (`edu-unsafe-buildings-el-paso-county`) is included, with the notice sentence and the course.
4. **`--skip-louisville` is kept.** Louisville's round 3 is still running, and no `check-louisville-2026-12-10-r3.md` existed when this revision was written.

### Statute check for the course (38-12-503 read whole, lines 17914 to 18318)

| Row wording | Statute |
|---|---|
| "begin repairs within the state's time (24 or 72 hours)" | (2)(b)(I) "failed to commence remedial action in accordance with subsection (4) ... within the following period after having notice: (A) Twenty-four hours ...; or (B) Seventy-two hours ..."; (4)(a)(I) "shall commence remedial action within the time period described in subsection (2)(b)" |
| "keep at them as needed until the condition is fixed" | (2)(b)(II) "failed to continue performing the remedial action as needed until the condition was remedied or repaired" |
| "finish within a reasonable time after you begin" | (2)(b)(III) "failed to completely remedy or repair the condition within a reasonable time after commencing remedial action" |
| "and by the time the notice gives" | the local notice's own deadline (the row's local text); the statute neither sets nor changes it |
| "otherwise, act on it within the time it gives" | a notice about something that is neither (2)(a) condition: the state's clock doesn't run, so the local time is the course |

Scope:
- "Begin repairs" stands for "commence remedial action", as the rows already said ("its time to begin repairs"). Remedial action can include more than repairs, such as the (4)(a)(II) comparable unit or hotel room, which the county and city rows state separately.
- "Fixed" stands for "remedied or repaired".
- The course doesn't state the (3)(b)(I) and (4)(a)(I) excuse (circumstances outside the landlord's reasonable control, or the tenant unreasonably denying entry or delaying). Leaving it out makes the course stricter, not looser, which is the cautious course. The rows never stated it.
- Nothing says a local rule makes a state row untrue: the local deadline only adds an outside limit for finishing.

### Revised Edit 2 (the nine rows; `{w}` = county or city)

Old (exactly once):

> {w} notice posted on or mailed to the property, and act on it within the time it gives.

New:

> {w} notice posted on or mailed to the property. Where it is about one of those conditions, begin repairs within the state's time (24 or 72 hours), keep at them as needed until the condition is fixed, and finish within a reasonable time after you begin and by the time the notice gives (C.R.S. 38-12-503(2)(b)(I) to (III)); otherwise, act on it within the time it gives.

"Those conditions" points back to the notice sentence just before it (Edit 1), which names both.

### Alamosa city (`edu-property-maintenance-code-alamosa`, NEEDS_REVIEW)

bodyText, old:

> city notice posted on or mailed to the property, and act on it within the time it gives or the state's time to begin repairs, whichever ends first.

New: the same as the revised Edit 2, with "city".

notes, appended:

> Targeted fix (2026-12-10, repair-notice sentence): round 2's course ('within the time it gives or the state's time to begin repairs, whichever ends first') mixed the state's time to begin with the notice's time to finish; now the course separates beginning from finishing, as 38-12-503(2)(b) does: begin within the state's 24 or 72 hours ((2)(b)(I)), continue 'as needed until the condition was remedied or repaired' ((2)(b)(II)), completely remedy 'within a reasonable time after commencing' ((2)(b)(III)), and finish by the time the city notice gives; a notice about anything else is acted on within its own time. 38-12-503 read whole 2026-12-10 in the saved 2026 C.R.S. title 38 (fix-repair-notice-2026-12-10.md). Nothing else in the row changed; status and last_checked as before.

The row's citation line already cites `38-12-503(2)(a), (b), (3)(e)(I), (4)(a)(II)`, so it isn't changed.

### El Paso County (`edu-unsafe-buildings-el-paso-county`, VERIFIED, inactive)

bodyText, old (exactly once):

> This adds to your repair duties under Colorado's habitability law (see Colorado's entries on habitability). Ask your tenant to tell you at once about any notice posted on the property, and act on it within the time it gives.

New:

> This adds to your repair duties under Colorado's habitability law (see Colorado's entries on habitability). A county notice about a condition that makes the home uninhabitable, or that materially interferes with the tenant's life, health or safety, under that law is written notice from a governmental entity, which counts as notice to you under that law and starts its time to begin repairs: 24 hours where the condition materially interferes with the tenant's life, health or safety, and 72 hours otherwise (C.R.S. 38-12-503(2)(a), (b), (3)(e)(I)). Ask your tenant to tell you at once about any notice posted on the property. Where it is about one of those conditions, begin repairs within the state's time (24 or 72 hours), keep at them as needed until the condition is fixed, and finish within a reasonable time after you begin and by the time the notice gives (C.R.S. 38-12-503(2)(b)(I) to (III)); otherwise, act on it within the time it gives.

This row doesn't get the (4)(a)(II) comparable unit or hotel room sentence that the county property maintenance code rows carry: the brief was the notice sentence and the course (question R1).

- **The rest of the row is unchanged:** the ordinance's 30-day notice, the appeal, the penalties, and its own "cautious course is to correct a violation within the time the county's notice gives" (on the 30-15-401(2)(d) civil penalty).
- **notes, appended:** "Targeted fix (2026-12-10, repair-notice sentence): the row now says a county notice about either C.R.S. 38-12-503(2)(a) condition ... is written notice from a governmental entity under (3)(e)(I) ...". This note gives the begin and finish reading as in the Alamosa note and says that before, the row said only "act on it within the time it gives", which can run past the state's time (the ordinance's notice gives 30 days). The full text is in the script, `EP_NOTE`.
- **New citation line:** the row had no 38-12-503 line, so one is added after its last citation line (CRLF, 10 fields):
  `edu-unsafe-buildings-el-paso-county,LANDLORD_EDUCATION,08041,"C.R.S. § 38-12-503(2)(a), (b)(I)-(III), (3)(e)(I)",READ,VERIFIED,,2026-12-10,,"Read whole 2026-12-10 in the saved 2026 C.R.S. title 38 (with 38-12-505). Targeted fix (2026-12-10, repair-notice sentence): added with the row's notice and repair sentences."`
  Its last_checked is the date of the read (question R2).

### Revised notes sentence (the nine rows)

> Targeted fix (2026-12-10, repair-notice sentence): the notice sentence now reaches both C.R.S. 38-12-503(2)(a) conditions ((I) uninhabitable under 38-12-505, (II) a condition that materially interferes with the tenant's life, health, or safety), since (3)(e) is notice 'of a condition described in subsection (2)(a)'; it gives the state's time to begin repairs ((2)(b)(I)(A) 24 hours where the condition materially interferes with life, health, or safety; (B) 72 hours where the premises are uninhabitable 'or otherwise'); and, since a {w} notice's time may be longer than 24 or 72 hours and is usually a time to finish, the course separates beginning from finishing, as 38-12-503(2)(b) does: begin within the state's 24 or 72 hours ((2)(b)(I)), continue 'as needed until the condition was remedied or repaired' ((2)(b)(II)), completely remedy 'within a reasonable time after commencing' ((2)(b)(III)), and finish by the time the {w} notice gives; a notice about anything else is acted on within its own time. Notice sentence as in Alamosa city's row (check-alamosa-2026-12-10-r2.md, p1 and lead l2); 38-12-503 and 38-12-505 read whole 2026-12-10 in the saved 2026 C.R.S. title 38 (fix-repair-notice-2026-12-10.md). Nothing else in the row changed; status and last_checked as before.

### Revised script and tests

Same path and options: `--dry-run`, `--skip-louisville`, `--root DIR`. Any other argument is refused. The edits now total 40:
- 31 row field edits: 9 rows × 3, plus Alamosa city × 2, plus El Paso × 2;
- 8 citation lines changed;
- 1 citation line added.

With `--skip-louisville` the total is 37. The same refusals apply. A second run is refused: the old texts are gone, the notes markers are present, and El Paso already has its 38-12-503 line.

Tests on a fresh scratch copy of the live files (2026-12-10, after the revision; the live file had 762 rows by then):
- An unknown argument is refused.
- The dry run lists 40 edits and writes nothing (both files compared byte for byte).
- `--skip-louisville --dry-run` lists 37.
- The real run writes 40.
- The parsed compare shows:
  - `local-clauses-CO.csv`: 762 rows before and after; only the 11 rows changed, in bodyText and notes; LF only, line count unchanged.
  - `citations-local-CO.csv`: 3238 → 3239 records; 8 lines changed plus El Paso's new one; CRLF only.
  - Every other row is unchanged and in the same order.
- `check-local.py` passes.
- A second run is refused, with nothing written.

### Questions (replacing 1 and 2 above)

- **R1.** Should El Paso's row also get the (4)(a)(II) comparable unit or hotel room sentence the county rows carry? It applies to any notice of a life, health or safety condition. It isn't added here, to keep the edit to what was asked.
- **R2.** El Paso's new citation line is VERIFIED with last_checked 2026-12-10 (the read), while the row's last_checked stays 2026-12-05, as the brief says. Change it if the convention for an added line differs.
- Question 3 (the decision log) stands. It now covers eleven rows across nine places.
