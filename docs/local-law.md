# Local law: weekly track, Colorado pilot first

*Approved plan (Taylor, 2026-11-24). Started 2026-11-24.*

## Usage log
| Session | Weekly usage at start | at end | Done |
|---|---|---|---|
| 2026-11-24 | 53% (54% at 9:15 AM Nov 25; 56% Nov 25 afternoon, mid-session) | 56% at about 9 PM Nov 25 (last reading); the weekly reset at 10 PM came before an end reading, so Phase 4's evening work (four counties, six rows, five checks) isn't measured | Phase 1 files; state step drafted, open; Boulder and Boulder County have rules (city/county sources); Denver and Weld held on site terms; Frederick could not check |; Phase 3 report done (spot-check, pilot report), but the pilot places are still open (see the pilot report's list); Phase 4 begun early, before the pilot finished: Jefferson, Arapahoe, Douglas, Mesa Counties saved and searched (6 rows drafted, 5 checked); Taylor's download list for the next 21 places |
| 2026-12-01 (Tue 10:11 PM) | 26% | 43% at about 9:50 PM Wed 2026-12-02 (17 points for both tracks) | Started: Boulder County blind pass, Denver remaining rows, court research setup and statute layers. That run stopped at about 10:18 PM with only the court queue saved; restarted 10:56 PM (same four units, agents told to save as they go). By wrap-up, Wed 2026-12-02 about 9:45 PM: local law has 117 Colorado rows, all NEEDS_REVIEW, and every item that official sources can settle is done; court research's pilot is VERIFIED and merged (250 rows), and Phase 4 began with Arapahoe drafted and through round 1 (unit 1: 175,241 + 141,441 agent tokens). No other agent token counts were recorded. |
| 2026-12-04 (Fri) | 21% (sent by the LLT Research app) | 51% at the morning-restart wrap-up, Sat 2026-12-05 about 4 AM (30 points for both tracks, about 15 hours) | Local law: every Colorado local row is VERIFIED (334, inactive; Pueblo, Englewood, Fort Collins, Lakewood, Douglas County, Longmont, Westminster closed today). Court research: units 12 to 32 merged (Garfield through Grand; 746 rows, 93 of 151 courts RESEARCHED); targeted sweeps (Columbus Day and the backward count, counter filing for new evictions in rows and 12 contacts, firearms in vehicles, the site-search void redone, ADA copies of recordings in 16 rows). Archuleta (unit 33) was stopped at wrap-up after 6 fetches, nothing staged. |
| 2026-12-05 (Sat, after the 4 AM restart) | 51% (sent by the LLT Research app) | 74% at the wrap-up, Sat 2026-12-05 about 11:50 PM (23 points for both tracks, about 20 hours) | Court research: units 33-47 merged (Archuleta through Costilla; 876 VERIFIED rows, 123 of 151 courts RESEARCHED), plus a 13-40-112 cite fix in 19 VERIFIED rows; Custer (unit 48) stopped at wrap-up. Local law: 456 rows VERIFIED (122 new: Broomfield, Centennial, El Paso County, Colorado Springs, Pueblo County, Loveland, Larimer County, Aurora, Grand Junction; Englewood, Westminster and Longmont later ordinances); Adams County and Littleton parked (enCodePlus); Garfield County stopped at wrap-up. |
| 2026-12-08 (Tue) | 81% (sent by the LLT Research app, shortly after the start) | 95% at the wrap-up, Wed 2026-12-09 early morning (the weekly cap; 14 points for both tracks; stopped for the week) | Court research: units 48-54 merged (Custer, Dolores, Washington, Crowley, Ouray, San Juan, Hinsdale; 940 VERIFIED rows, 137 of 151 courts RESEARCHED), plus the National Day of Prayer fix in 66 VERIFIED rows; San Miguel (unit 55) through round 1 in staging; Jackson stopped at wrap-up (fetched, nothing staged). Local law: 521 rows VERIFIED (65 new: Garfield County, Littleton, La Plata County, Northglenn, Eagle County incl. its Chrome rows and the floodplain lease notice); Parker's 8 rows through round 1 (Municode refuses shell and Chrome); Castle Rock COULD_NOT_CHECK (Cloudflare). |
| 2026-12-14 (Mon) | 63% (sent by the LLT Research app, shortly after the start) | 85% at the wrap-up, early Tue 2026-12-15 (22 points, local law only; court research paused after Colorado) | Local law: about 153 rows closed VERIFIED today (inactive): Archuleta County 9, Avon 5, Delta city 7, Craig city 9, Firestone town 10, Yuma County 5, La Junta city 9, Rifle city 10, Sheridan city 6, Park County 15, Fort Lupton city 10, Carbondale town 6, Fruita city 12, Lamar city 10, Castle Rock town 13, Monument town 15, Parker's last 2. Municode opened in Taylor's local Windows Chrome (Castle Rock, Parker, Monument read there); 9 places' sites refuse the shell (items 81-83, 88 and item 48's counties). Stopped at wrap-up: the Castle Rock confirmations and Woodland Park's Chrome read; Eagle town's drafting. |

## Context
The library covers federal and state law only (SOP rule 3 flags local law without resolving it). Taylor wants cities and counties covered the same way, everything everywhere. It is low priority and token-heavy, so it runs as LLT research (local and Legal Tracker research) every day in the background, on usage Taylor's app work leaves unused (since 2026-12-03; before that, Tuesday evening through Wednesday).

## Decisions (Taylor, 2026-11-24)
- **When:** Tuesday evening, overnight, then Wednesday until the weekly limit or the 10 PM reset. Never Wednesday night after the reset, and not Thursday through Monday. Taylor opens the session and says "local day"; nothing starts by itself. First session: Tuesday 2026-11-24, about 9:30-10 PM. **Superseded 2026-12-03:** LLT research runs every day (see the routine below).
- **Coverage:** every local government in every state that can make rental rules has its whole code searched. Full research only where rules are found.
- **Start:** Colorado, piloted on Denver, Boulder, Frederick. Finish all of Colorado first, to learn from every size, type and overlap; then the rest of the country, largest first regardless of state.
- **Who:** Claude Code (Taylor had no preference). Desktop is the fallback for a place Claude Code can't handle.

## How local rows show (Taylor, 2026-11-25 night)
- **Layered, never hidden.** State and federal rows stay exactly as vetted: never reworded and never hidden, for anyone. Local rows show only for a property inside that place, in their own section headed with where they apply. Landlords elsewhere never see them.
- **Local rows only add.** "REPLACES" is dropped. A local lease clause is an extra clause, never an edit to a state clause. A local Required clause holds the PDF for properties in that place, as state Required clauses do.
- **Exception flag.** A local rule never overrides state law, and a state row is never untrue because of one. Where a local rule doesn't easily mesh with a state row (for example, the state row says state law doesn't require something and the place does require it), the app shows a fixed note on the state row, for that place's properties only. The state row stays as written; the note never changes or overrides it. It begins "Exception due to local rule" (Taylor's wording, used everywhere), then names the place, the sentence affected and the local section, and points to the local row.
  - A flag may mark only a sentence that states silence ("state law does not require X").
  - It may never mark a requirement, prohibition, deadline or penalty; a guard enforces this. So a local rule can make a state rule stricter but can never switch off a state duty.
  - Where a place allows what the state forbids, the local row says the state rule still controls.
  - Taylor accepts that the layers still read as somewhat conflicting; there's no way around it.
- **Before a place goes live:**
  - Its rows are VERIFIED the way state rows are: independent check rounds (at most 3), rows edited after a check read against the source, and a spot-check of about five high-stakes rows. **Taylor does not review every row (Taylor, 2026-12-02: "not feasible"; he didn't for the states either).** He may read any place if he has time; nothing waits on it.
  - The landlord confirms the property is inside the place's limits.
  - A way to watch that place's code for changes exists.
- **A flag may point at a state entry's title** as well as a sentence, under the same test: the title states silence (Claude Code's drafting call, 2026-12-02). The note still shows under the entry; the state entry is never changed.
- **No questions to clerks or agencies (Taylor, 2026-12-02: it has to scale nationwide).** Where only an office's unpublished practice or reading would settle a point, the row states the published rule and the cautious course, and the point is recorded in notes as not published. Records that will publish later (an ordinance's publication date, a pending bill) are rechecked on the next pass, not asked about.

## Phase 1: Set up (first local day; small)
1. `docs/local-law.md`: the procedure. It reuses the SOP's standing and source rules (official text only, quotes checked, verification statuses, three-bucket test, rule 56 tags) and adds only what differs. Rule 3 is amended to point to it: local text still never enters state rows.
2. `lease-clause-library/local/`, separate from the state library (`lease-clause-library/clauses/`, `lease-clauses.csv` until its 2026-12-08 split; see `docs/court-research.md`, the routine) so state files and guards are untouched:
   - `places-CO.csv`: the queue. Place, Census GEOID, type, counties (every one it sits in, since more than one can apply), home rule or statutory, renter-occupied homes, code source and URL, status, checked date, what was searched, next step.
   - `local-clauses-CO.csv`: the 17 library columns plus `jurisdiction` (GEOID) and parent-state row.
   - `citations-local-CO.csv`, and one decision log for the state with a section per place.
   - `topics-CO.csv`: subjects from the state step, with search terms and a known-positive for each.
3. Queue built from the Census place and county lists, ordered by renter-occupied housing units (Census ACS; order only, never whether a place is checked), and checked against Colorado's official local-government list. Statuses: `NOT_STARTED`, `CHECKING`, `NO_RULES_FOUND`, `HAS_RULES`, `RESEARCHED`, `COULD_NOT_CHECK`.
4. Corpora in `~/local-corpus-build/CO/<place>/` (resumable; one worker, pauses, back-off; never work around a block; read blocked sites through Taylor's Chrome one page at a time).

## Phase 2: Colorado state step
Use the `topic_key`s and Colorado's verified rows to sort every topic: local rules barred, limited, or allowed. Read the controlling statutes and the home-rule provision (Colo. Const. art. XX) from official text. List which kinds of body can make rental rules (cities, towns, counties, Denver and Broomfield as city-counties, health departments, others found). A subject stays in the search unless it is clearly barred.

## Phase 3: Pilot, both ways
For Denver, Boulder and Frederick, with Boulder and Weld Counties:
1. **Check:** search the whole code and recent uncodified ordinances; read hits; record the result.
2. **Blind full pass:** a fresh agent answers every topic for the place without seeing the check's findings.
3. Compare. Every rule only the full pass found is a miss: fix the search terms and rerun. Drop the check for full research if misses can't be fixed.
4. Draft rows for real rules, each adding to the state row (never replacing it; REPLACES dropped 2026-11-25). Independent check by a fresh agent (at most 3 rounds, rule 80), then a spot-check of about five high-stakes rules per place.
5. Report to Taylor: misses, usage and time per place, a projected length for Colorado and the country. **Stop for Taylor's go-ahead.**

## Phase 4: Rest of Colorado
Most renter-occupied homes first, in resumable units of one place. A place with rules moves to full research; overlapping city and county results are both kept. Every place ends in a final status.

## Phase 5: Rest of the country
After Colorado, report lessons, pace and a projection to Taylor, and update `docs/local-law.md`. Then one national queue, most renter-occupied homes first, regardless of state.
- The first place reached in a state triggers that state's step (Phase 2), reused for its later places.
- A city's counties and other overlapping bodies are checked with it, so a finished city is a complete answer for its properties.
- Search terms learned from a place are added to the topic list. When a new term could have missed something, finished places are re-searched from their saved corpora for that term only.
- The same `local/` files are created per state.

## Research-day routine (local law and court research, 2026-11-26)
**LLT research** (local and Legal Tracker research; Taylor's name for it since 2026-12-03, replacing "research day"): Taylor starts it from the LLT Research app (or types "LLT research"; "research day" and "local day" still work). It runs both tracks, this one and court research (`docs/court-research.md`), in the same session, every day: the PC, the VM, the app and Chrome stay on (Taylor, 2026-12-03). The app starts a fresh session each morning at 4 AM (it sends "wrap up: morning restart", closes the session when the wrap-up ends, and starts a new one), sends "continue" when a usage limit resets, and stops for the week at **95% weekly usage** ("wrap up only"), starting again after the weekly reset. Taylor works on the app in another terminal at the same time. Work happens on main in the project folder (no separate worktree, Taylor 2026-11-26): commits name only the track's own folders (`lease-clause-library/local/`, `legal-tracker/research/`, the corpus builds); no writes to `docs/backlog.md`, `CLAUDE.md` or `docs/history.md` during the day (notes move there at wrap-up); never run the backend tests (Taylor may be using the test database); push only with Taylor's OK. Every question or report starts with **[Local law]** or **[Court research]**, and each track keeps its own `needs-taylor.md` (the app shows both). Pilot estimate: 1-2 weeks from 2026-11-24, with a third if usage is short (low confidence). Ask Taylor for the weekly usage percentage at the start and end of each session and record it here, to measure the cost per place. If usage runs short, do Boulder's and Frederick's full passes first.

Pull; read `docs/local-law.md` and the queue; resume the first unfinished unit; save after each topic or place; agents at a time across both tracks: **2 at most while Taylor is here** (the app's "I'm here" switch on), **up to 4 while he's away** (Taylor, 2026-12-03, after the 2-core VM bogged down under 4 agents plus his app work; the VM now has 3 cores and 7 GB). A switch to "here" doesn't stop running agents; start no new one until 2 or fewer are running, each saving its results to files as it goes, and never two on one official site; commit after each finished unit. If the limit hits, unfinished work restarts from saved files next session. Bugs or product ideas go to `docs/backlog.md`, not worked that day.

### Evening and overnight
- **Taylor is present from "LLT research" until "stepping away", and again from "I'm here":** ask questions and raise blockers right away; don't skip them. Do the work most likely to need Taylor first. The overnight rules apply only after "stepping away". "wrap up" means save, commit, record usage, move the session's notes to `docs/backlog.md` and `docs/history.md`, summarize and ask about pushing; "wrap up only" means do that without finishing the current piece. A wrap-up the app sends (the morning restart or the weekly cap) puts any question in the track's `needs-taylor.md` instead of asking, and ends its last message with the line "Wrap-up done.": the app closes the session when it sees that line (or after 2 hours), so it must come only when everything is saved and committed.
- **Evening, Taylor present:** auto mode all day and night (Taylor, 2026-11-24). Try a sample of each kind of overnight action to surface blocks early. Finish the Colorado state step if possible, since place searches depend on it. Untested: whether repeated blocks pause the session; record what happens.
- **Overnight, skip whatever needs Taylor:** log it in `lease-clause-library/local/needs-taylor.md` (what is stuck, the recommendation, what depends on it) and work on something independent. Never open a question box. A blocked site, CAPTCHA or sign-in is logged, never worked around. A refused permission is logged, never retried another way. A step that fails two or three times is logged. A legal doubt marks the row NEEDS_REVIEW.
- **Never overnight:** push, delete, app or schema changes. Units that have finished their check rounds still merge while Taylor is away; nothing reaches the app until a push (Taylor, 2026-12-05).
- If everything left needs Taylor, stop. A session limit, a sleeping computer or a permission prompt can stop the work; whether it resumes by itself after a session limit is untested (record what happens the first night). Taylor turns off sleep on the VM and host.
- **Wednesday morning:** go through `needs-taylor.md` first.

## Not in this plan (decide after the pilot, with Taylor)
- **App:** how a property gets its local governments (mailing city often isn't the legal city, so this needs address lookup or a confirmation question), how local clauses layer on state ones, and showing "checked / none found / couldn't check". Likely a `jurisdictions` field beside `states` in `generate.py` and a picker filter. No schema or app change now.
- **Watching local law for changes.** LegiScan doesn't cover it; until then `checked date` shows age. Nothing local ships to landlords before this is settled.

## Files
New: `docs/local-law.md`, `lease-clause-library/local/*`, `scripts/clause-library/check-local.py`. Edited: `lease-clause-sop.md` (rule 3), `CLAUDE.md` (Current focus: the Tuesday-Wednesday track), `docs/backlog.md` (the local-law item), `docs/history.md` (decisions).

## Verification
- `check-local.py`: every queue row has a valid status; `HAS_RULES`/`RESEARCHED` rows have citations; `NO_RULES_FOUND` rows record code version, date and searches with known-positives passing; topic keys and groups are valid.
- All existing sync guards still pass, `generate.py` output is unchanged, backend tests pass.
- Pilot comparison shows zero unexplained misses before Phase 4.

## Procedure (Phase 1; applies with the SOP)
Reuses the SOP: official text only (rule 11), no summaries as VERIFIED (12), saved sources and quote checks (14), search as proof with limits stated (19), three-bucket test, rule 56 tags, independent check (80). Differences:
1. **Sources:** the place's own website first, then its publisher. Site terms of use are not looked up and don't stop the work; Taylor accepts that risk (Taylor, 2026-11-24). Where a publisher blocks Claude Code, Taylor downloads the code and it is read from the file. Rows are written in our own words with citations. A block, CAPTCHA or bot refusal is logged and not worked around (no changed user agent, no API or data endpoint, no mirror). Keep "refuses the shell" and "refuses Chrome" separate in the log.
2. **Corpus:** every file is checked for extractable text. A file under 20 words is scanned: OCR it, mark the hits as OCR, and read the page image before quoting it. A file that can't be read makes the place `COULD_NOT_CHECK`, never `NO_RULES_FOUND`. A link that 404s is recorded the same way. (Boulder County, 2026-11-24: six scanned ordinances, including short-term rental licensing, would have shown as no hits.)
3. **Search:** every subject in `subjects-CO.csv` over the whole corpus, with the nonsense control ("zzqqxx" = 0). A place also needs a known positive found in its own text, since the CSV's positive only tests the pattern. Read every hit in a rental context.
4. **Scope per place:** codes, charter, uncodified ordinances since the code's date, building and housing code adoptions (with local amendments), land use code, and health-department rules. Record the code's currency date.
5. **Rows:** `jurisdiction` is the GEOID; `relation` is ADDS (REPLACES was dropped 2026-11-25; the one REPLACES row is changed next local day); `parent_row` is the state row. A place row never edits a state row (SOP rule 3).
6. **Overlap:** county rules usually cover unincorporated land only; record each rule's territory. A city's record lists every county and district it overlaps.

- **A code download is never enough by itself (2026-11-25, Denver):** check its "current through" date, then list the council's later ordinances and the earlier ones with delayed effective dates (compare bill numbers with the code's ordinance notes). Denver's newest landlord rule (§ 27-50.5) was in neither the download nor the blind pass.
- Read amending bills on the page image: text extraction loses strikeouts. A matching quote doesn't show a reading is right; read the whole section before calling a YES row a rule.
