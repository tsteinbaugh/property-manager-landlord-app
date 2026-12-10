# Check round 2: the repair-notice fix as applied (2026-12-10)

[Local law] Independent check, round 2 of at most 3, of the repair-notice fix applied in commit 72f551c to 11 Colorado local rows (8 VERIFIED). I made no edits to the repo apart from this report, and I used only scratch copies.

## Result

- **Serious findings: 0.**
- **Minor findings: 0.**
- **This round is clean.** No apply script is needed, so none was written. Round 3 isn't needed for these 11 rows.
- Federal Heights' row (skipped by the fix) still needs the same edit. The edit is written out below in words that can be applied later.
- Observations o1 to o5 below need no change in this fix. o5 is a lead for a separate targeted fix to a state row.

## What was read

- The decision log section "### Targeted fix: the repair-notice sentence (2026-12-10)" in `lease-clause-decision-log-local-CO.md`.
- `fix-repair-notice-2026-12-10.md`, including its Revision.
- `check-repair-notice-2026-12-10-r1.md`.
- C.R.S. 38-12-503 (all of (1) to (14)) and 38-12-505 (all of (1) to (7)), read whole in `~/local-corpus-build/CO/_state/statutes/crs2026-title-38.txt`.
- The 11 rows and their citation lines, diffed against commit 332fb3b, the commit before "repair-notice sentence fixed". The live files had no uncommitted changes and matched HEAD when read: 767 rows and 3,290 citation records.
- `edu-rental-housing-standards-federal-heights` and its citation lines.
- The state rows `edu-habitability-operational-duties-co`, `edu-habitability-presumption-co` and `edu-alt-housing-co`, read only for o2 and o5.

## Checks

### Only the habitability paragraph and the notes changed

I compared the parsed CSVs before and after the commit:
- Exactly the 11 rows changed. No row was added or removed, and the row order is the same.
- In each row only `bodyText` and `notes` changed.
- In `bodyText`, only the paragraph beginning "This adds to your repair duties" changed. Every other paragraph is the same, including the notice periods, appeals and penalties, and El Paso's own "cautious course is to correct a violation within the time the county's notice gives".
- Each new notes field starts with the old notes, unchanged. Status and last_checked are unchanged in every row.
- `local-clauses-CO.csv` is LF only, with the same line count (7,372).
- `citations-local-CO.csv` is CRLF on every line, 3,289 → 3,290 records: 10 lines changed (citation and notes only) and El Paso's line added.
- `check-local.py` on the live files prints `check-local: OK`.

### The 11 paragraphs match each other

I normalized each paragraph: "county" or "city" became one placeholder, Glendale's and Louisville's 505(4)(l) words were removed, and El Paso's "any notice posted on the property" was mapped to the other rows' wording. After that, all 11 paragraphs are one identical text. So one reading of the statute covers them all.

### Against the statute

**The notice sentence.**
- **(2)(a), both conditions.** (2)(a) reads "(I) Uninhabitable as described in section 38-12-505; or (II) In a condition that materially interferes with the tenant's life, health, or safety". The row names both.
- **(2)(b)(I), the 24 and 72 hours.** (A) is "Twenty-four hours, where the condition materially interferes with the tenant's life, health, or safety". (B) is "Seventy-two hours, where the residential premises are uninhabitable as described in section 38-12-505 or otherwise". The row says "24 hours where the condition materially interferes ..., and 72 hours otherwise". The right condition gets the right time. A condition that is both gets 24 hours, as (A) gives.
- **(3)(e)(I), a government notice counts.** (3)(e) says a landlord "has notice of a condition described in subsection (2)(a) ... if there is any writing that provides a basis for the landlord to substantially know that the condition exists or may exist, including: (I) Written notice from a governmental entity regarding the condition". The row's "counts as notice to you under that law and starts its time to begin repairs" matches. The clock runs "after having notice" under (2)(b)(I).

**The (4)(a)(II) clause.** (4)(a)(II): "If the condition materially interferes with the tenant's life, health, or safety or is a condition described in section 38-12-505 (4)(l), remedial action must include a landlord providing the tenant, at the request of the tenant and within twenty-four hours after the tenant's request: (A) A comparable dwelling unit ...; or (B) A hotel room ..., at no cost to the tenant". The row says "at the tenant's request and within 24 hours, a comparable unit or a hotel room at no cost to the tenant". The words are exact. The 505(4)(l) words appear only in Glendale and Louisville, as before (see o3).

**The course.**
- **Begin:** "begin repairs within the state's time (24 or 72 hours)". Matches (2)(b)(I), and (4)(a)(I): "shall commence remedial action within the time period described in subsection (2)(b)".
- **Continue:** "keep at them as needed until the condition is fixed". Matches (2)(b)(II): "continue performing the remedial action as needed until the condition was remedied or repaired".
- **Finish:** "finish within a reasonable time after you begin". Matches (2)(b)(III): "completely remedy or repair the condition within a reasonable time after commencing remedial action".
- **The notice's deadline:** "and by the time the notice gives". This is the local deadline, an extra outside limit on finishing. It neither widens nor narrows the state's terms.
- **The excuse is left out.** (4)(a)(I)'s excuse ("unless the circumstances described in subsection (3)(b)(I) ... prevented ...") and (3)(d)'s tolling when the tenant denies entry are not stated. Leaving them out makes the course stricter, which is the cautious course.

**The presumption sentence.**
- **(3)(a)(II), which condition gets which.** (A) is "Fourteen calendar days after the landlord received notice of the condition, where the residential premises are uninhabitable as described in section 38-12-505 or otherwise". (B) is "Seven calendar days after the landlord received notice of the condition, where the condition materially interferes with the tenant's life, health, or safety". The row gives 7 days to life, health or safety and 14 days "otherwise". That is the right way round, and it counts from "received notice", as the statute does.
- **What is presumed.** The statute presumes the landlord "has failed to commence remedial action, continue performing remedial action, or completely remedy or repair a condition ... within a reasonable time". The row's "the law presumes you didn't act within a reasonable time" covers all three without adding anything. The presumption's starting points (the tenant shows the condition and the notice) are implied by "If the condition is still there ... after you received notice". That isn't wider than the statute.
- **(3)(b)(I), the rebuttal.** The landlord may rebut "by establishing, by a preponderance of the evidence" one of (A) to (C). "Unless you show one of the reasons it allows" neither lists nor widens them.
- **What is left out.** (3)(a)(I), the presumption for failing to contact within (6), is left to the state rows, as the notes say.

**Reading as a landlord.** "Where it is about one of those conditions" points back to the two conditions named in the notice sentence. "Act on any other notice within the time it gives" is its own sentence, so "otherwise" in the presumption sentence can't attach to it. No sentence can be read as the opposite. A landlord holding a 30-day county notice is told:
- begin within 24 or 72 hours;
- the law presumes too long at 7 or 14 days;
- finish by the 30 days at the latest.

That is the statute's order.

**Nothing makes a state row untrue.** Each paragraph still opens "This adds to your repair duties under Colorado's habitability law". The local deadline is only an added limit. No row says a local rule displaces a state row.

### "County" or "city"

- "county" is right in the 8 county rows: El Paso, Pueblo, Larimer, Montrose, Adams, Alamosa County, Routt and Chaffee.
- "city" is right in Glendale, Alamosa city and Louisville.
- No row uses the other word in this paragraph.

### El Paso's row and its added citation line

- **The notice sentence fits the row.** The ordinance's notice is mailed to the owner and "shall be posted on the property alleged to be in violation". It gives "30 calendar days ..., or less if the county finds an immediate risk" (sections 7.1 to 7.3, as the row states them). This is the case where a longer local time meets the state's 24 or 72 hours and 7 or 14 days.
- **The posted-notice wording is right.** The row keeps "any notice posted on the property" because the ordinance mails to the owner and posts on the property.
- **(4)(a)(II), added at round 1, is right here.** Section 4.9(1) reaches a building whose condition "presents a substantial danger or hazard to public health, safety or welfare".
- **The added citation line is well formed.** It has 10 fields, ends in CRLF and sits right after the row's other four lines:
  `C.R.S. § 38-12-503(2)(a), (b)(I)-(III), (3)(a)(II), (b)(I), (e)(I), (4)(a)(II)`, READ, VERIFIED, last_checked 2026-12-10.
  - "§" matches El Paso's other two C.R.S. lines, which both use it.
  - Every pinpoint is one the paragraph cites.
  - Its notes say what was added and when.

### The citation strings

- **The eight lines.** Pueblo, Larimer, Montrose, Adams, Alamosa County, Routt, Chaffee and Glendale now read `38-12-503(2)(a), (b), (3)(a)(II), (b)(I), (e)(I), (4)(a)(II)`. In Alamosa County and Routt the 30-28-209 cites follow, unchanged. In Chaffee the 38-12-503 cite sits after the 30-28 cites, also unchanged.
- **Alamosa city** reads the same as the eight lines.
- **Louisville** reads `38-12-503(2), (3)(a)(II), (b)(I), (e), (4)(a)`.
- **The paragraphs' cites are all covered.** The paragraphs cite (2)(a), (b), (3)(e)(I); (4)(a)(II); (2)(b)(I) to (III); and (3)(a)(II), (b)(I). Every line covers each of these.
- **Nothing else changed.** Each line's status and last_checked are unchanged, and each line's notes keep their old text as a prefix.

### The notes

Every quotation in the 11 appended notes sentences matches the statute text:
- "of a condition described in subsection (2)(a)"
- "or otherwise"
- "as needed until the condition was remedied or repaired"
- "within a reasonable time after commencing"
- "continues to exist"
- "Seven calendar days"
- "Fourteen calendar days"
- "uninhabitable ... or otherwise" (an ellipsis for "as described in section 38-12-505")
- "received notice"

The notes state the subsections correctly:
- (2)(b)(I)(A) is 24 hours and (B) is 72 hours.
- "(3)(a)(I), the (6) contact time" is correct.

They point to the right sources:
- Alamosa city's note describes its own change (the course only). Its notice sentence was fixed at round 2.
- El Paso's note correctly says the ordinance's notice gives 30 days.

### The decision log section

- The counts are right: 42 edits = 31 row field edits + 10 citation lines changed + 1 added.
- 31 field edits = 9 rows × 3, plus 2 for Alamosa city, plus 2 for El Paso.
- The rule 80 passages listed are the ones the paragraph rests on.

## Federal Heights (`edu-rental-housing-standards-federal-heights`, NEEDS_REVIEW, inactive)

The row already has the fixed notice sentence and the (4)(a)(II) clause. It still has Alamosa city's round 2 course. It needs the same edit Alamosa city got, done by its own round or after it.

1. **bodyText.** Replace this text, found exactly once:
   > city notice posted on or mailed to the property, and act on it within the time it gives or the state's time to begin repairs, whichever ends first.

   with:
   > city notice posted on or mailed to the property. Where it is about one of those conditions, begin repairs within the state's time (24 or 72 hours), keep at them as needed until the condition is fixed, and finish within a reasonable time after you begin and by the time the notice gives (C.R.S. 38-12-503(2)(b)(I) to (III)). If the condition is still there 7 calendar days after you received notice where it materially interferes with the tenant's life, health or safety, or 14 calendar days otherwise, the law presumes you didn't act within a reasonable time, unless you show one of the reasons it allows (C.R.S. 38-12-503(3)(a)(II), (b)(I)). Act on any other notice within the time it gives.

   The whole paragraph will then be word for word the same as Alamosa city's.
2. **notes.**
   - Add the sentence Alamosa city's row got, starting "Targeted fix (2026-12-10, repair-notice sentence): ...". Federal Heights never had the old course, so say "the course drafted from Alamosa city's round 2 wording" instead of "round 2's course".
   - Correct "The habitability paragraph is edu-property-maintenance-code-alamosa's, VERIFIED wording". Alamosa city's row is NEEDS_REVIEW. Write "the wording of Alamosa city's row (edu-property-maintenance-code-alamosa) after the repair-notice fix".
3. **Citation line.** The line now reads `C.R.S. 38-12-503(2)(a), (b), (3)(e)(I), (4)(a)(II)` (READ, NEEDS_REVIEW, 2026-12-10).
   - Change it to `C.R.S. 38-12-503(2)(a), (b), (3)(a)(II), (b)(I), (e)(I), (4)(a)(II)`.
   - Append to its notes: " Targeted fix (2026-12-10, repair-notice sentence): (3)(a)(II), (b)(I) (the 7- and 14-day presumption) added with the row's course; 38-12-503 read whole 2026-12-10 in the saved 2026 C.R.S. title 38."
4. **Rule 80 read.** Read the same passages as listed for the 11 rows below.

Federal Heights' own check round may edit this paragraph first. If it does, compare the result with the text above. After the edit, all 12 rows should carry one paragraph (with "city").

## Observations (no change in this fix)

- **o1. Word order in the notice sentence.** It reads "... or that materially interferes with the tenant's life, health or safety, under that law is written notice ...". The trailing "under that law" is a little heavy, but it reads correctly and is the model's wording in all 11 rows. Leave it unless a later wording pass covers every row.
- **o2. 505(4)'s presumed conditions.** 505(4) presumes many common code-notice subjects "materially interfere with a tenant's life, health, or safety pursuant to section 38-12-503 (2)(a)(II)". Examples: heat from October through April, gas or electrical hazards, locks, infestations, sewage. For these the 24 hours and 7 days usually apply, not 72 hours and 14 days. The paragraph doesn't say so, but it points to "Colorado's entries on habitability", and `edu-habitability-presumption-co` covers the presumptions. No change.
- **o3. 505(4)(l) in the (4)(a)(II) clause.** The 8 county rows and Alamosa city leave out the statute's "or is a condition described in section 38-12-505 (4)(l)" (the inoperable elevator). Glendale and Louisville keep it. This was already so before the fix. El Paso took the county rows' wording. Because 505(4)(l) is itself presumed a (2)(a)(II) condition, the gap matters only where that presumption is rebutted. Elevators are rare in these rows' housing. Leave it unless a row's area has elevator buildings.
- **o4. Louisville's notes are out of date.** `edu-property-maintenance-code-louisville` and six other Louisville rows still say "Check rounds 2 and 3 (at most) pending, then rule 80 reads and the place spot-check". Commit 332fb3b closed Louisville's rounds. Round 1 raised this as o3. It belongs to Louisville's lead, for all seven rows at once, not to this fix.
- **o5. Lead for a targeted fix to a state row.** `edu-habitability-operational-duties-co` (VERIFIED) opens "Repair clock (C.R.S. 38-12-503(6)(a)): begin remedial action within 24 hours ... and within 72 hours for a condition that makes the property uninhabitable or otherwise requires repair."
  - The pinpoint is wrong. (6)(a)(I) is the 24-hour duty to contact the tenant. The clock to begin is in (2)(b)(I) and (4)(a)(I).
  - "Or otherwise requires repair" reads more into (2)(b)(I)(B)'s "or otherwise" than its words say.
  - Proposed: cite "C.R.S. 38-12-503(2)(b)(I), (4)(a)(I)" and end the sentence "and within 72 hours otherwise".
  - Read the statute before any change, under the state-row rules. This is outside the local rows.

## For Claude Code's rule 80 read

Read these against `crs2026-title-38.txt`. They are the same passages as round 1, now on the applied text.
1. **The notice sentence:** 38-12-503(2)(a)(I), (II); (2)(b)(I)(A), (B); (3)(e)(I).
2. **The (4)(a)(II) clause:** (4)(a)(II)(A), (B), and in Glendale and Louisville 38-12-505(4)(l).
3. **The course:** (2)(b)(I), (II), (III); (4)(a)(I).
4. **The presumption sentence:** (3)(a)(II)(A), (B), checking which condition gets 7 days and which gets 14, and that both count from "received notice"; and (3)(b)(I), that the presumption can be rebutted.
5. **El Paso's added citation line**, and Federal Heights' line once it is edited.
