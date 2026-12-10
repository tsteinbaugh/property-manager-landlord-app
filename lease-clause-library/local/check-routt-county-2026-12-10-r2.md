# [Local law] Routt County (08107, unincorporated): independent check, round 2 (2026-12-10)

Checker: a fresh Claude Code agent with no part in the drafting or in round 1. Read-only on the repo apart from this report; nothing applied. Status and last_checked are left alone.

## Counts
- Rows checked: **14** (every row ending `-routt-county`, found by id; all LANDLORD_EDUCATION, ADDS, inactive, NEEDS_REVIEW, jurisdiction 08107).
- Citation lines checked: **50** (48 READ, 2 LEAD), including the line round 1 added for the 584 Permitting Process page. Every line has 10 fields, CRLF, jurisdiction 08107 and NEEDS_REVIEW.
- Round 1's edits: all 23 edits and the new citation line are in the live files (commit b001d74), and each was read in its own sentence against its source.
- Findings: **0 serious, 3 minor**.
- Apply script: `/tmp/claude-1000/s/073765674145/scratchpad/rt2/tools/apply-routt-r2.py` (3 field edits in 3 rows, 2 citation line edits).

## What was read
- `docs/local-law.md`; round 1's report; the decision log sections "Routt County: drafting" and "Routt County: round 1 applied"; `git show b001d74`.
- **Hashes:** `sha256sum -c MANIFEST.sha256` passes; all 80 `raw/` files match `SOURCES.txt`.
- **Page images, read again:** UDC p. 39 (Bed and Breakfast: AF C, MRE S, C R hatched, SOR C hatched, SMR C, HT C; Dwelling Unit, Secondary: R in AF, HDR, LDR, MR, MRE, SOR, SMR, HT, blank in MHR, C, I, M); UDC p. 40 (Camping, commercial: AF S, C R hatched; extended private: AF M only; private: AF R only); Resolution 2024-120 p. 13 (section 1.D purpose clause reads "occupants"; deletions "Chapters 3, 4, 5, 6, 7, 8, and Chapter Appendix A"). Images deleted.
- **County text:** UDC 2.22.G.2 (whole key, a to g), 2.32, 2.33 to 2.35, 2.43, 2.44.A, 2.80, 3.12; Ordinance 2024-001 paragraph 5; Resolution 07-026 sections 1, 2(i), 2(bb), 6, 7 (whole); Ordinance 2026-001 Exhibit A (Stage One and Two restrictions and exemptions, Red Flag ban); Ordinance 2024-002 II.3 to V.1; Resolution 2024-120 OCR (R1001.1.2, IMC 902.2.1, 903.1.1).
- **State text (2026 C.R.S., whole sections):** 29-20-111; 30-15-102; 18-1.3-503(1), (1.5); 18-1.3-501(1)(a), (a.5); 30-11-107.5(1) to (2); 30-15-401(1)(n.7); Regulation 43 sections 43.4.O.2, 43.6.A.2.b to g, 43.14.A.
- **Quote check:** every double-quoted passage in the 14 titles and bodies (25) matched, alphanumerics only, against the Routt corpus, the OCR, the Department of Revenue files, the statutes and Regulation 43: all found (the 43.14.A quote is in Regulation 43; the purpose clause confirmed on the page image). Planted near-misses ("secure top", "plus three", "in any dwelling units", "Chapters 3, 4, 5, 6, 7, and", "immediately", "is Permitted") all fail, as they should.
- **Parents** (joined copy, deleted): all 13 exist, are tagged CO, active and VERIFIED, and share each row's topic_key; the fire row's `fire-safety-grilling` under `edu-fire-code-standard-co` is the accepted Alamosa pairing.
- **Wording scan:** no research or process words in any title or body.

## Round 1's edits, each read against its source
- **Bed and breakfast bullet** ("allowed by right, with a site plan review, in the Commercial (C) zone and needing a conditional or special use permit in the other zones that allow it"): matches p. 39 and 2.22.G.2.a, d, e, g. Correct. (Its citation lacks 2.32.A, where "a use within a single-family dwelling" comes from: M3.)
- **Household, 29-20-111(3) sentence and cautious course:** matches (3) whole: the relationship bar and "based only on" (a) health and safety standards or (b) affordable housing guidelines; 3.12 states no basis; following the limit is the cautious course and covers the stricter reading. Correct.
- **Household, septic sentence** ("for any number of bedrooms"): 43.6.A.2.d, e give 2n for up to three bedrooms and n+3 above; zoning gives 2n+2. Lower at every size. Correct.
- **Dangerous and vicious dog bullet:** 7(a)(i) leash control off the premises, 7(b)(i) "secure sides and a secure base", 7(b)(ii)'s trained guard or police dog exception attached to the enclosure duty only, 7(a)(ii) chase or attack, 7(a)(iii) provocation with its "dog of normal temperament" limit. Correct.
- **Dog cautious course** (enclosure on the premises, leash off them): answers the stricter case. Correct.
- **Dog title:** "Rabies Shots" without "Yearly". Correct.
- **Fire title and Stage Two lists:** Stage Two items 1 to 6 all in the banned list (chainsaws added); the permit sentence matches Stage Two exemption 1 and note 9; Stage One exemption 3 isn't repeated at Stage Two. Correct.
- **Weed title, appeal sentence and II.5 clause:** match IV.2 ("hand delivered ... or sent to that office by Certified Mail, within ten (10) days following the mailing, hand-delivery, or posting") and II.5 ("all notices of inspection and eradication efforts as soon as practicable"). Correct.
- **Camping title and AF-only bullet:** match 2.33.A, B.2, B.7, 2.34.A, B.2, p. 40 and 2.22.G.2.f ("A blank cell means the Use is Not Permitted"). Correct.
- **Secondary unit title:** matches 2.43.B.4, C, D and 2.44.A. Correct.
- **Property maintenance code and heater sentences on the purpose clause:** the resolution states the one purpose (page image) and deletes every standards chapter, so "adopts what remains only for the purpose it states" is a fair reading of the text; the heater row's cross-reference says the same. Correct.
- **New citation line** (584 Permitting Process page): READ, 10 fields, CRLF. Correct.

## Minor findings (applied by the script)

**M1. Dog row: the "under control" definition drops its last item.**
- 2(i) lists four kinds of control; (iv) is "A dog whose owner prevents the dog from nuisance barking." The body gives (i) to (iii) with their exceptions and stops, so the definition reads as closed without (iv).
- New text: `... must keep it leashed or under electronic control; the definition also counts as under control a dog whose owner keeps it from nuisance barking (section 2(i)).`

**M2. Camping row: commercial camping in the C zone leaves out the site plan review.**
- The use table hatches the C column, and 2.22.G.2.g says all development in C, I, M and SOR requires a site plan review. The bed and breakfast bullet now says so; the camping row says only "allowed by right in the Commercial (C) zone".
- New text: `and is allowed by right, with a site plan review, in the Commercial (C) zone, ... (sections 2.22.G.2.g, 2.35; use table).`

**M3. Section numbers missing from two citations.**
- The short-term rental body cites 2.22.G.2.g and draws on 2.32.A, and the camping body cites 2.22.G.2.f (and now g). The UDC citation lines list neither.
- Short-term rental body citation: `(sections 2.22.G.2.g, 2.32.A, 2.32.C.1 to C.5; use table)`.
- Citation lines: `§§ 2.22.G.2.g, 2.32, 2.80; use table (Bed and Breakfast)` and `§§ 2.22.G.2.f, g, 2.33, 2.34, 2.35, 2.90, 9.3 (definitions 46, 126); use table (camping)`.

## Confirmed without change (beyond round 1's list)
- **Penalties against the right state law:** dogs: 30-15-102(1), (2), 18-1.3-503(1.5) ($300, ten days) and 18-1.3-501(1)(a.5) (class 2: 120 days, $750), with the resolution's figures "for the courts"; fireworks: 30-15-401(1)(n.7) (May 31 to July 5 needs a high fire danger resolution) with a cautious course that covers the stricter case.
- **Lodging tax:** 30-11-107.5(1) (up to six percent; "does not apply within any municipality levying a lodging tax").
- **Fire:** Stage One list matches items 1 to 5 (item 6 is a catch-all); the Stage One "Allowed" quotes match exemptions 3 and 4.
- **Short-term rental:** the ordinance's "have been issued" (paragraph 5) and 2.80's "has been issued" are each quoted from their own source.
- **Registered offenders:** the relationship prong is the right one for a rule that turns on relationship; the cautious course covers any home with more than one adult registrant.

## For the log (not applied)
- Fire row: the Stage One "Allowed" list gives exemptions 1, 3, 4 and 7, not 2, 5, 6 or 8 (officers, irrigation ditch burning, hot air balloons and recreational vehicles that follow safety rules, religious fires). None is a tenant's ordinary use, and the list doesn't claim to be whole. No change.
- Camping 2.34.B.1 points to "the standards in Section 2.32.B" (the bed and breakfast section), apparently meaning 2.33.B; the row doesn't rely on it. Lead for the next pass.
- Round 1's leads stand (Housing Guidelines adoption, Resolution 91-032, Milner and Phippsburg rules, the Wildfire Resiliency Code, minutes after August 25, 2026, the wood burning policy).

## Rule 80 reads (passages this round's script edits)
- Dogs: the closing clause of the "No dogs at large" bullet (the 2(i)(iv) clause).
- Camping: the "Paying campers" bullet (site plan review; citation).
- Short-term rental: the bed and breakfast bullet's citation.
- Citations: the short-term rental and camping UDC lines.

## Code currency
No change from round 1: the UDC rows rest on V5 (July 28, 2026), checked through the December 8, 2026 agenda; the resolutions, ordinances and OWTS Regulations are the versions the county posts. No row must wait.

## Apply script
`/tmp/claude-1000/s/073765674145/scratchpad/rt2/tools/apply-routt-r2.py`
- Edits the named fields of named rows by id in `local-clauses-CO.csv` (LF) and two lines in `citations-local-CO.csv` (CRLF), against the live files, byte-exact.
- Refuses an edit whose old text isn't found exactly once (in the file and in the named row's field, or in one citation line starting with the id), any change to another row or field or to the field count, a citation line that isn't 10 fields after the edit, and unrecognized arguments. Writes nothing unless every edit applies.
- Tested on a scratch copy: all apply, `check-local: OK`, only the 3 named bodyText fields and the 2 citation lines changed, clauses still LF and citations still CRLF; a second run refuses (old text no longer found); `--bogus` is refused.
- Usage:
  - `python3 -I /tmp/claude-1000/s/073765674145/scratchpad/rt2/tools/apply-routt-r2.py --dry-run`
  - `python3 -I /tmp/claude-1000/s/073765674145/scratchpad/rt2/tools/apply-routt-r2.py`
  - `--root DIR` points it at a copy holding `lease-clause-library/local/`; the default is the project folder.
