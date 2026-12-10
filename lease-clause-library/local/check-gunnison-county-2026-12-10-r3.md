# [Local law] Gunnison County (08051, unincorporated): independent check, round 3 (2026-12-10)

Checker: a fresh Claude Code agent, with no part in the drafting or in rounds 1 and 2. This is the last round (SOP rule 80). The checker was read-only on the repo apart from this report and did no web fetching. It wrote nothing in the corpus.

## Counts
- Rows checked: **8**, every row ending `-gunnison-county`, found by id. All are LANDLORD_EDUCATION, ADDS, inactive, NEEDS_REVIEW, jurisdiction 08051.
- Citation lines checked: **40** (37 READ, 3 LEAD). Every line has 10 fields and ends in CRLF, and `citations-local-CO.csv` has no bare LF. `local-clauses-CO.csv` is LF.
- Findings: **1 serious, 2 minor**, all in `edu-open-fires-gunnison-county`. The other seven rows are clean.
- Apply script: `/tmp/claude-1000/s/073765674145/scratchpad/gn3/tools/apply-gunnison-county-r3.py`.
  - It makes 5 field edits in one row: 4 bodyText edits and 1 notes append.
  - It changes 1 citation line: the 2026-3 line's notes.
  - It leaves status and last_checked alone.

## What was read
- **Resolution No. 2026-3**, all five pages on the image (`raw/res-2026-3.pdf`): the title, the recitals, paragraph 1 (1.a.i to vi, 1.b.i to vii, 1.c) and paragraphs 2 to 9, the signature block (adopted on the handwritten "17th" day of February 2026) and the recording stamp (February 18, 2026, reception 707094).
- **Resolution No. 2022-18**, both pages on the image.
- **Resolution No. 2025-16**, page 1 on the image (passed on the handwritten "18th" day of March 2025, recorded March 19, 2025, reception 701120; "be replaced with the attached Exhibit A") and page 2 (Exhibit A's cover).
- **Earlier text, re-read whole:**
  - Ordinances No. 8a (with Resolution 96-17 on its page 4), 14, 16 and 20, in the OCR.
  - Resolution 2018-30, Article IV.3 and Article VII whole.
  - Crested Butte South SAR 2, 3.1 and 5.2.B, C (posted copy).
  - Gunnison SAR section 7.
  - STR regulations 9-510 (grace period, 24 hours, 60 days); the FAQ's January 30, 2027.
  - OWTS figures: 4.A.7.a, 6.A.2.i, 16.I, 16.J.2 and Appendices C and D.
- **The recorded-resolutions list** (`raw/res-archive-36.html` text):
  - The same-titled fire resolutions are 2021-16, 2022-13, 2023-16, 2024-8, 2025-4 and 2026-3, which supports "each year since 2021".
  - Stage I and Stage II resolutions and their repeals go back to 2012-14 and 2012-18, which supports the 96-17 notes.
- **State law** (2026 C.R.S., whole sections): 30-15-102; 30-15-402(1), (2); 30-15-401(1)(n.5)(I); 18-1.3-503 ((1), (1.5), (1.6)); 18-1.3-501(1)(a.5) table.
- **Parents** (checked with `library.py join` to a scratch file, since deleted): all eight exist, are active and are tagged CO, and seven match their row's topic key. `edu-fire-code-standard-co` is `fire-code-standard`, while the row's topic is `fire-safety-grilling`. That is the same pairing as the 14 other fire-restriction rows in the local file (Alamosa, Montrose, Adams, Delta and others), so it isn't a finding.

## Hashes
- `SOURCES.txt`: all 101 raw files are listed and match, including the three added in round 2.
- `MANIFEST.sha256`: only `fetch-log.tsv` and `SOURCES.txt` fail. That is the known staleness: both were appended after the manifest, and it lacks the three new files. It still needs rewriting once the 2025-16 OCR finishes; that OCR was still running at this check.

## Quotes and planted negatives
- **Body quotes:** all 7 body quotes of 12 characters or more are found in the saved text (normalized; `gn3/tools/qc.py`). The open fire definition is found whole once tested on its own; the parser's one "miss" was the span between the two "red flag" quote marks.
- **Planted near-misses** (`gn3/tools/neg.py`): all are absent, as they should be:
  - the open fire definition without "enclosed"
  - the stove exclusion with "or grill" added
  - December 31, 2027
  - a 36-inch shovel
  - five feet from flammable material
  - a 12-foot cleared area
  - "within twenty feet" of the vehicle
  - "class 2 petty offense" in 2022-18
  - a $750 third dog offense
  - $800 for a repeat red flag violation
  - "Stage III Restrictions may be imposed by the Sheriff"
- **Positive controls:** all found, apart from the Stage III sentence, which OCR line breaks split; it was read on page 3's image.

## Serious finding
**S1. Open fires, Stage II: the gas device exception was moved onto portable fire pits, so the closing course doesn't hold at Stage II.** (`edu-open-fires-gunnison-county`)
- **What the resolution says** (page 2 to 3 image). Stage II item 1.b.i lists four fires:
  1. agricultural and trash burning;
  2. permanent pits and grates in developed recreation sites;
  3. "Fires fueled by gas, jellied petroleum, or pressurized liquid fuel, except that devices using pressurized liquid fuel or gas (e.g., stoves, grills or lanterns and shut-off valves are allowed when used at least three (3') or more from flammable material such as grasses or pine needles; and"
  4. "Fires burned in portable chimineas, fire pits and tiki torches."
- The exception belongs to item 3. Item 4 has no exception, and the exception's examples are stoves, grills and lanterns.
- **What the row said:** the Stage II bullet listed item 4 and then put "except that devices using pressurized liquid fuel or gas ... are allowed" after it. That reads as excepting a gas fire pit too.
- **Why serious:** the closing course, "A rule that holds at either stage ... allows outdoors ... only a gas or pressurized liquid fuel device with a shut-off valve used at least three feet from flammable material", would let a landlord allow a propane fire pit or chiminea at Stage II. On the stricter reading, item 4 bans those, at $500 a violation and $1,000 for a repeat. So the cautious course doesn't hold for the stricter case. Under item 3 a gas fire pit with a shut-off valve is a "device using gas"; under item 4 it is a fire burned in a portable fire pit. Which reading wins is for the courts.
- **Fix (script):**
  - **Stage II bullet:** the exception now sits with the gas fires, followed by "and a fire in a portable chiminea, fire pit or tiki torch, with no exception".
  - **"What counts as an open fire" bullet:** after the charcoal grill sentence, one sentence is added: a gas fire pit at Stage II is for the courts, and the cautious course at Stage II is no fire pit or chiminea of any kind, gas ones included.
  - **Closing sentence:** it now allows only "a gas or pressurized liquid fuel stove, grill or lantern with a shut-off valve ..., no fire pit, chiminea or tiki torch of any kind". (Stage I allows portable ones on private property, but the rule has to hold at both stages.)

## Minor findings
**m1. Open fires, the closing sentence: "inside a building or vehicle", and "a declaration's own terms may go further".**
- **"Enclosed" dropped:** Stage II 1.b.ii allows smoking only "within an enclosed vehicle or building". Ordinance No. 14's definition likewise says "outside of a permanent enclosed structure or motor vehicle". The closing sentence said "inside a building or vehicle", which a reader could take to include an open-top vehicle or a covered porch.
- **"May go further" isn't supported:** 1.a and 1.b say Stage I and Stage II "shall allow the Sheriff to impose the following prohibitions", and paragraph 2 has each declaration specify its "Stage level, parameters, and duration". Nothing lets a Sheriff's declaration go beyond the listed prohibitions. Stage III is the Board's (1.c).
- **Fix (same script edit as S1):** "smoking only inside an enclosed building or vehicle"; "a Stage III the Board imposes may go further, and each declaration states its stage, parameters and duration."

**m2. Open fires: after December 31, 2026 the ban bullet would still call 2026-3 "the current one".**
- Paragraph 9 says the resolution "shall expire and no longer remain in effect" at midnight Mountain Time, December 31, 2026. The Sheriff's power to declare stages, and the stage lists in the next two bullets, are 2026-3's own terms (paragraph 1).
- The row dates the expiry, but its "The current one" and the present-tense stage bullets would mislead a reader from January 1, 2027 until the yearly recheck.
- **Fix:** "Resolution No. 2026-3 (adopted February 17, 2026) is in force until midnight December 31, 2026, unless the Board rescinds it sooner; the stages below are its terms, so after that date check for the Board's next resolution, whose terms may differ." This claims nothing about the 2027 resolution.

## Round 2's edits, each against its source
- **Fire title** "Open Fires Under County Fire Restrictions or on a Red Flag Day: ...": holds. 2026-3's title is "Open Fire Bans and the Imposition of Fire Restriction Stages and Exemptions". The grills, fire pits, fireworks and smoking named in the title are all treated in the body.
- **The "Fire bans and restriction stages" bullet:**
  - Ordinance No. 8a section 1: matches its OCR word for word in substance.
  - "Each year since 2021": the list's titles support it.
  - The adoption date (February 17, the image) and the expiry (paragraph 9): right.
  - The Sheriff declares "in collaboration with" the chiefs and agencies, "whenever the danger of forest or grass fires is found to be high and without the need for further proceedings or resolution", and may rescind (paragraph 1, page 2): holds.
  - The declaration's stage, parameters, duration and the notice channels (paragraph 2): holds.
  - Stage III only by the Board, by resolution or ordinance (1.c): holds.
  - Paragraph 4: holds.
  - Paragraphs 3 and 5 (ratification within three business days; consulting the agencies) are left out, rightly: they bind the Sheriff, not the public. See m2 for the expiry wording.
- **The Stage I bullet:** holds. All three fire exceptions are there ("wholly on or within private property" kept), both smoking exceptions, fireworks (1.a.iii is "restrictions or prohibitions on" their sale, use and possession, fairly shortened), explosives with the examples, welding (10-foot cleared area, 2A extinguisher) and spark arresters. "Including" for "including but not limited to" keeps the list open.
- **The Stage II bullet:** every item and figure holds: three feet, the USDA or SAE spark arrester ("approved"), 2A kept with the operator, a 35-inch round point shovel, welding with no exception, explosives, and vehicles with the ten-foot vegetation exception ("paring areas" in the original is a typo for parking). The exception is in the wrong place; see S1.
- **The grill sentences:**
  - Stage I allows a gas grill (1.a.i.2): holds.
  - Stage II allows only a gas or pressurized liquid fuel device with a shut-off valve three feet from flammables: holds, on the stricter reading of the unclosed parenthesis.
  - A charcoal grill is outside the exceptions: holds. It is "a fire" under 1.a.i and 1.b.i, and none of the exceptions names it (1.a.i.1 is a constructed permanent grate in a developed recreation site, not a home grill).
  - Red flag day: Ordinance No. 20 section 2 replaces Ordinance No. 16's paragraph 5 to reach "an open fire, as that term is defined in Section 1 of Gunnison County Ordinance No. 14". That definition excludes only "a liquid fueled or gas fueled stove", so whether a gas grill is excluded is for the courts. The cautious course of no grilling holds.
- **The closing paragraph:** its first sentence holds (every outdoor fire made subject to restrictions and red flag days, which also covers outdoor smoking on a red flag day, since the definition includes it). Its second sentence doesn't hold at Stage II: see S1 and m1.
- **The penalty sentence:**
  - 2026-3 paragraph 7 gives "Pursuant to Ordinance No. 20" the same civil infraction, $1,000 cap, $500 penalty assessment and $1,000 repeat, and $10 surcharge as Ordinance No. 20 section 1 gives for 8a. "Applies the same penalties" holds.
  - Paragraph 6's enforcers and powers (stop order, penalty assessment notice, temporary custody): holds.
  - The red flag figures ($500, then $1,000) and the notice figures ($100, $500, then $1,000) are Ordinance No. 20's; the near-misses from Ordinance No. 16's original $50 and $250 schedule are absent.
  - 30-15-402(1), (2)(a): holds.
- **The 96-17 handling in the notes is sound:**
  - The quoted words are right: "currently" (96-17's recital), "periodically ban" (8a's title), and "permanent process to ban" (Ordinance No. 16's recital, "established a permanent process to ban open fires").
  - The recorded list does run from 2011, with stage resolutions and repeals from 2012.
  - Leaving the body silent follows the decision log's recorded call. 96-17 binds only if nothing published or unpublished lifted it, and the county's own later instruments (Ordinance No. 16's red flag ban, 2026-3's Stage I exceptions) would be pointless under a standing total ban. No finding.
- **Dogs:**
  - 2022-18 on both page images: it replaces Article VII 1.A only; the procedure "as it may be amended"; $100, $250, $500, $1,000; "imposed with regard to the violator and not the subject Dog"; "Any violation of this Resolution not involving bodily injury to any person is a petty offense"; adopted the "5th" day of April 2022; reception 683969; "Ordinance No. 5" in the recital. The row's sentence and cite hold.
  - "each dog counting as a separate violation" is 1.G, unchanged and cited.
  - The $300 state limit: 30-15-102(1) makes a non-injury violation "a petty offense" and sets no figure. 18-1.3-503(1.5) sets the petty offense penalty for offenses on or after March 1, 2022 at up to $300, ten days in a county jail, or both. The row states it right and against the right law.
  - The for-the-courts sentence ($500 and $1,000 kept beside the $300 limit) is the cautious statement; the cautious course for a landlord is unaffected.
  - Class 2 misdemeanor: 120 days and $750 (501(1)(a.5) table): right.
- **Secondary residences:** the 2025-16 cite "(Crested Butte South Special Area Regulations, as replaced by Resolution No. 2025-16 in March 2025, sections 3.1, 5.2.C)" holds on page 1's image: passed March 18, recorded March 19, "be replaced with the attached Exhibit A". The bullet's six conditions match 5.2.C.1 to C.6 and 3.1's exemption "unless otherwise specified herein, or by Gunnison County"; section 2's more-restrictive rule holds.
- **Deed-restricted housing:** the closing sentence ("the answers of the bodies that administer it") now matches the cautious course above it. Gunnison SAR 7.A.1 and B.1 to B.3 hold, including "10 percent ... and at least one", "whichever is greater", and 30 percent only "in the Urban Transition Area" at 18 or more units an acre.

## The whole unit with fresh eyes
- **Figures:** besides those above, these were re-read in the sources:
  - STR: grace period 30 days, ending January 30, 2027 per the FAQ; 24 hours; 60 days.
  - Dogs: $20, $10, $5 a month after March 1, $25, 20 minutes, ten-foot leash, tether and enclosure, five days.
  - Septic: two business days, 48 hours, 30 days, five days postmarked, $50 a day, September 15 and October 15, every third year, 60 days.
  - All match.
- **ADDS only, exceptions kept:** every row adds to its parent, and none calls a state row untrue. The stage lists keep every exception, and the dog definitions keep theirs.
- **Definitions and closed lists whole:**
  - Stage I's six items and Stage II's seven are whole.
  - Once S1's fix is applied, each exception sits with its own item.
  - The open fire definition is quoted whole.
  - Dog at Large, Leash, Owner/Caretaker and Vicious Dog are whole.
  - The Gunnison SAR section 7 thresholds are whole.
- **Nothing beyond the sources:** checked titles too, and found nothing beyond what is reported above (m1's "may go further").
- **Penalties against the right law:**
  - Zoning rows: 30-28-124 as amended by HB 26-1239.
  - Fires: Ordinance No. 20 and 30-15-402.
  - Dogs: 30-15-102 with 18-1.3-503(1.5) and 501(1)(a.5).
  - Septic: 25-10-113.
- **Cautious courses, stricter case:**
  - After the fix, the fire course holds at Stage I, Stage II and on a red flag day.
  - The landlord-as-caretaker and vicious-dog courses hold.
  - The RV tenant course holds.
  - The lodging Colorado Account Number course holds.
  - The deed-restricted course holds.
- **Research or process wording:** none in any title or body. A search found only "lead" as in a dog's lead, and the script's new body text adds none.
- **Citation lines:** 40 lines, 10 fields each, CRLF. Three LEADs remain: the Local Marketing District's formation and boundaries, the Housing Authority's guidelines, and C.R.S. 13-21-124. Each is honestly unread and not relied on.
- **Guard:** `check-local.py` is OK on the live files.

## Apply script
`/tmp/claude-1000/s/073765674145/scratchpad/gn3/tools/apply-gunnison-county-r3.py`

Usage, from the repo root: `python3 /tmp/claude-1000/s/073765674145/scratchpad/gn3/tools/apply-gunnison-county-r3.py [--dry-run] [--root REPO_ROOT]` (`--root` defaults to the current directory).

- **What it edits:**
  - `edu-open-fires-gunnison-county` bodyText: four replacements (m2's expiry sentence; S1's Stage II bullet; S1's added fire pit sentence; S1 and m1's closing sentence).
  - The same row's notes: a round 3 append.
  - In `citations-local-CO.csv`, the 2026-3 line's notes gain "all five pages on the image in check round 3".
- **How it works:**
  - It finds the row by parsing record by record, and refuses an edit whose old text isn't found exactly once in its field and in the row's bytes.
  - It checks that the edited row parses back to the expected fields.
  - It keeps LF in the clause file and CRLF in the citations file.
  - It refuses unrecognized arguments.
- **Tested on a scratch copy of the live files** (707 rows), since deleted:
  - `check-local.py` was OK before and after.
  - `--dry-run` wrote nothing.
  - Only `bodyText` and `notes` of that one row changed, and every byte before and after the row is identical.
  - Citations kept 2,867 lines, with only line 2,774 changed, CRLF and no bare LF.
  - A second run refuses ("old text found 0 times"), and `--bogus` is refused.

## Which rows can be VERIFIED
- **Clean this round, ready now:**
  - `edu-short-term-rental-gunnison-county`
  - `edu-lodging-tax-gunnison-county`
  - `edu-rv-camping-gunnison-county`
  - `edu-septic-gunnison-county`
  - `edu-dogs-gunnison-county`
  - `edu-secondary-residence-gunnison-county`
  - `edu-deed-restricted-housing-gunnison-county`
  - For the last three, round 2's edits were read against their sources here, which settles their rule 80 reads.
- **`edu-open-fires-gunnison-county`:** ready after the script and the rule 80 reads below.

## Rule 80: passages the fixes touch (read against the source after applying)
All in `edu-open-fires-gunnison-county`:
- The "Fire bans and restriction stages" bullet's expiry sentence (2026-3 paragraphs 1 and 9, page 4 image).
- The "Stage II" bullet's fire items, from "a fire fueled by gas" to "with no exception" (2026-3 1.b.i.3 and 1.b.i.4, pages 2 and 3 images).
- The new last sentence of the "What counts as an open fire" bullet (1.b.i.3, 1.b.i.4).
- The closing paragraph's second sentence (1.a.i, 1.a.ii, 1.b.i, 1.b.ii, 1.c, paragraph 2; Ordinance No. 14 paragraph 2 for "enclosed").

## Notes only
- `MANIFEST.sha256` is still to be rewritten once `ocr/res-2025-16.ocr.txt` finishes (as round 2 said).
- The 2027 fire resolution: recheck in January 2027. With m2's sentence the row no longer reads as current after December 31, 2026, but it still describes 2026-3's stages until updated.
