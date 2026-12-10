# [Local law] Montezuma County (08083, unincorporated): independent check, round 2 (2026-12-10)

Checker: a fresh Claude Code agent, no part in the drafting or in round 1. Read-only on the repo apart from this report; nothing applied.

## Counts
- Rows checked: **7** (every row ending `-montezuma-county`, found by id), all LANDLORD_EDUCATION, ADDS, inactive, NEEDS_REVIEW, jurisdiction 08083.
- Citation lines checked: **29** (27 READ, 2 LEAD). Every line has 10 fields, CRLF (2,675 line ends in the file, all CRLF); `local-clauses-CO.csv` is LF with 20 fields in every row.
- Round 1's **21 edits**: all live, each read in its own sentence against its source. 18 hold as written; 3 dropped a word (m1, m2, m3 below).
- Findings: **0 serious, 4 minor**, plus 4 notes-only items (n1-n4). Row with a body or title finding: dogs, fire, septic. Currency recorded in notes: guest unit, household, short-term rental.
- Apply script: `/tmp/claude-1000/s/073765674145/scratchpad/mz2/tools/apply-montezuma-county-r2.py`: 9 field edits in 6 rows (2 bodies, 1 title, 6 notes appends) and 1 citation line's notes field. Status and last_checked untouched.

## What was read
- `docs/local-law.md`; the log sections "Montezuma County: drafting", "round 1 applied" and the M9 answer (special-meeting minutes); round 1's report; the 7 rows and 29 citation lines; `git show 9db9c1e` (round 1's commit: only the 6 Montezuma rows changed in `local-clauses-CO.csv`). Each of round 1's 21 new texts is found once in the live rows and each old text is gone.
- Hashes: `sha256sum -c MANIFEST.sha256` passes (238 entries, 6 more than round 1: the three special-meeting pages and their text); all 105 `raw/` files match `SOURCES.txt`; `fetch-log.tsv` has 108 lines, the last three the special-meeting fetches at 13:18 UTC, HTTP 200.
- **Special-meeting minutes (M9), read whole in the saved text:**
  - June 4, 2026: executive session (24-6-402(4)(b)) on "the June 8 contempt hearing in the Ironwood litigation"; adjourned.
  - July 6, 2026: executive session on "the commissioners acting as interim county administrators" and open meetings law; "no decisions were made".
  - August 31, 2026: the "proposed iSolved HR Software purchase"; "agreed to not move forward".
  - None hears or adopts a Land Use Code amendment, a short-term rental ordinance or any resolution. Confirmed. With them, every 2026 minute on the county's list (38 regular, 3 special, January 6 to November 24) is read.
- County sources read against the saved text: Land Use Code 1101.3.A, 1302, 2101.3-2101.4, 2201.1.A, 3102.B, 3106.1-3106.5 (whole), 3304.3, 3305.3, 3306.3, 3307.3, 3308.3, 3309.1-3309.7, 3310.1-3310.5, 3311.2, 3314.3.A (lead-in, 8, 21), 3315 (whole), 9101 (whole); Ordinance 1-2010 (OCR, whole); Ordinance 2-2015 (text, whole) and its copy attached to Resolution 2-2026; Resolution 11-2026; the Fire Restriction page; the OWTS Regulations (whole) and Appendix A's occupancy line; Resolution 7-2026 and the TABOR notice's Ballot Issue 1B; every minutes file searched for short-term rental and Land Use Code.
- State sources, whole sections in the saved 2026 C.R.S. and CCR: 30-15-101, 30-15-102; 18-1.3-503 ((1.5)); 30-15-401(1)(n.5), (n.7); 30-15-402(1), (2)(a); 30-28-124(1)(a)-(e); 30-11-107.5(1), (1.5), (2); 25-10-113(1), (2); 38-12-506; 5 CCR 1002-43 43.4.O (whole), 43.6.A.2, 43.14.A; DR 1003 transcript line 16 (DR 1485) and line 44.
- Parents, from a joined copy (`library.py join`; deleted): all seven exist, are tagged CO, and match the rows' topic keys (the fire row's `fire-safety-grilling` under `fire-code-standard`, as in the VERIFIED fire rows). `no-sublet-assign` does bar "any short-term rental program", as the short-term rental and lodging rows say.

## Round 1's edits, each sentence against its source
- **Dogs (S1).** "Whenever it is outside the home, the yard included" now covers the yard whose status is for the courts, and a lease may lawfully require a leash or the keeper's presence outdoors, so it says no more than a lease can require. The keeper's "immediate presence and under command" fits 2(b)(II) ("in the immediate presence of said dog's custodian who is enforcing said dog's obedience to said custodian's commands"). But "physically restrained" drops 2(b)(I)'s "to prevent freedom of action": **m1**.
- **Guest unit (M1, M2, M3).**
  - Farm zones: "In the zones that allow agricultural uses by right (all of those but R-3), the accessory uses normally incident to primary agricultural uses may include 'Housing for ranch and farm operation family members and employees'". Matches: 3304.3.A, 3305.3.A, 3306.3.A, 3307.3.A and 3308.3.A list "Agricultural, Agricultural Accessory"; 3309.3 lists none and 3309.6.A prohibits "All Agricultural"; 3106.1.B reads "Normally incident to primary agricultural uses, may include, but not limited to". Holds.
  - Cautious course: "not to lease one on its own to someone who is neither a guest nor a caretaker unless the Planning Department confirms in writing that the property's zoning allows it, and to keep its answer". Conditional, says what to do without a yes, and holds under every reading (it is stricter than 3106.1.B's farm employee housing, which is only cautious). Holds.
  - Septic: "unless that was specified in the application and the permit for the system" keeps 43.4.O.4's "specified in the application submitted and in the permit issued for the system" (both, "and"). Holds.
- **Septic (M3, M4, M5).**
  - Scope: "The Board of County Commissioners adopted them acting as the Board of Health, effective March 5, 2026" (1.1 and the heading) and "they apply in the unincorporated county and in the cities and towns in the county, except any that maintains its own public health agency" (1.2.C) hold. "2,000 gallons a day" matches 1.2.B's "less than or equal to 2,000 gallons per day". But "They set the standards" drops 1.2.B's "minimum": **m3**.
  - Change of use: "may require a new permit application, the Planning Department deciding whether the use has changed" matches 1.4.A.7 ("may require a new application for a permit. The change in use will be determined by the Planning Department"). Holds.
  - Connections: as for the guest unit. Holds.
- **Short-term rental (M4, M6).**
  - Title "a County Ordinance May Be Coming": supported (May 19 grant application, September 15 Granicus agreement, October 13 and 20 "proposed short term rental ordinance"; nothing adopted). Holds.
  - Bullet: "In 2026 the county began work on a short-term rental ordinance and an annual permit program, and it had not adopted them as of November 24, 2026". The "annual permit program" is the May 19 "Short-Term Rentals annual permit fee program"; "not adopted" now rests on every posted 2026 minute, special meetings included. Holds.
  - Septic bullet: as for the septic row. Holds.
- **Fire (M7).**
  - "(section 3(b)), and during a suspension anyone burning must notify Dispatch at 970-565-8441 of the burn location on the same day, before the burn (section 3(c))": 3(c) opens "During a suspension of the fire ban, any person burning shall notify Dispatch ... on the same day of but prior to the proposed burn". Holds.
  - Fireworks: "treat fireworks as banned whenever the county's ban is in force and on Red Flag and high wind days" answers the (n.7) question under either reading (3(b) bans fireworks on those days even during a suspension). Holds.
  - Title: "Charcoal and Gas Grills Aren't Open Fires" narrows "Grills" as round 1 meant, but drops 2(b)'s "Residential": **m2**.
- **Lodging tax (M8).** "Montezuma County's county lodging tax was 2 percent in 2026" and the title "2 Percent in 2026, a Vote on 5 Percent From 2027" match DR 1003 (July 2026, "2%"), Resolution 7-2026 ("its current rate of two percent (2%)") and Ballot Issue 1B ("FROM 2% TO 5% EFFECTIVE JANUARY 1, 2027"). Holds while the result is unread.

## Quotes, figures, lists, penalties
- **Quotes:** all 14 double-quoted title and body passages found in the corpus, normalized to alphanumerics (`mz2/tools/qc.py`). 18 planted near-miss negatives, all correctly absent: "2,000 sq. ft. minimum"; "family members and guests"; "charcoal and wood barbeque grills"; "away from or off the premises"; "restrained to prevent freedom of movement"; "persons or animals"; "2,500 gallons per day"; "determined by the Public Health Department"; "application submitted or in the permit"; "assigned to a tenant or a landlord"; "FROM 2% TO 6%"; "(Mancos omitted)"; "970-565-8411"; "35-39 mph"; "and we have a building department"; "3 or more dwellings units"; "group home for up to six persons"; "three month intervals". Their true counterparts were each found (positive controls).
- **Figures:** 2,000 sq. ft.; eight persons; 3 or more units; July 20, 1998; $1,000, 90 days, $50/$100 (1-2010 §6); $300 and ten days (18-1.3-503(1.5)); $1,000 plus the $10 surcharge (2-2015 §4, 30-15-402); 30-39 and over 40 mph; 970-565-8441; 6:00 a.m. October 7, 2026; 20-foot, 2.5 gallon, 5 pound, 1/4 inch; two inspections six months apart, then yearly; 30 days; $50 a day; 2/1 persons per bedroom (Appendix A, 43.6.A.2.d, e); 2%, 5%, 2.9, 0.4, 3.3, 0.54, 3.84; $100-$2,650, $500/$1,000/$2,650, ten days. All match.
- **Closed lists and definitions:** 2-2015 §2 (a-e, with (d)'s "either ... or"), 3106.5.A, and 1-2010 §§ 3-5 are given whole.
- **Penalties against the right law:** zoning rows 30-28-124 as amended (30-28-124.5 repealed); dogs 30-15-102 with 18-1.3-503(1.5) and 501(1)(a.5), the ordinance's higher figures left to the courts; fire 30-15-402; septic 25-10-113. Correct.
- **ADDS only:** no row says a state row is untrue or switches off a state duty; the septic row puts 38-12-506 ahead of 43.14.A's contractual assignment. No flags, and none needed.
- **Court-only points:** guest unit leasing, room-by-room leasing, whole-home short stays, the dog premises question, the dog penalty fit and fireworks under (n.7): each has a cautious course that holds under every reading (the dog one once m1 is applied).
- **Research or process wording in titles and bodies:** none. "Board of County Commissioners minutes, May 19 to November 24, 2026" is a citation of a public record, not process wording.
- **Citation lines:** every section a body cites is covered by a READ line. The code currency reads (minutes) sit in notes, as in every VERIFIED unit; the short-term rental row's "not adopted as of November 24, 2026" is the one body sentence resting on the minutes, and its READ line names only the six meetings with short-term rental items (m4).

## Findings

### Minor
**m1. Dogs: the cautious course's "physically restrained" drops "to prevent freedom of action".**
- **What's wrong.** 2(b)(I) is "physically restrained to prevent freedom of action". The course exists for the reading where the rented yard is not the tenant's premises; under that reading a dog loose in a fenced yard is off the premises, and a fence that confines it to the yard arguably doesn't "prevent freedom of action". "Physically restrained" alone reads as including a fence, so the course may not hold under the reading it is for. Round 1 called the words 2(b)(I)'s but cut the end.
- **Fix.** "require each dog to be physically restrained to prevent its freedom of action, or in its keeper's immediate presence and under command," (the bullet above already quotes 2(b)(I) whole). Notes appended.

**m2. Fire: the title drops "Residential".**
- **What's wrong.** 2(b)'s closed-list item is "Residential charcoal and gas barbeque grills"; the body says "a residential charcoal or gas grill isn't". The title's "Charcoal and Gas Grills Aren't Open Fires" reaches a commercial grill the list doesn't.
- **Fix.** "...; Residential Charcoal and Gas Grills Aren't Open Fires". Notes appended.

**m3. Septic: "They set the standards" drops "minimum".**
- **What's wrong.** 1.2.B: "to establish the minimum standards for the location, design, construction, performance, installation, alteration and use of OWTS with a design capacity less than or equal to 2,000 gallons per day". "The standards" reads as the whole of what applies; Regulation 43 and Appendix A add more.
- **Fix.** "They set minimum standards for septic systems with a design capacity of up to 2,000 gallons a day,". Notes appended.

**m4. Currency: the special-meeting reads aren't in the rows' notes or the minutes citation line.**
- **What's wrong.** The guest unit, household and short-term rental notes still say "38 meetings" and "neither adopted in the minutes read"; the M9 answer is only in the log. The short-term rental row's minutes READ line lists six meetings, though its "not adopted" rests on all of them.
- **Fix.** Append to the three rows' notes a "Check round 2" sentence recording the June 4, July 6 and August 31 special minutes and what they hold (every posted 2026 minute, 38 regular and 3 special, read), and to the minutes line's notes: "Every other posted 2026 minute, regular and special (June 4, July 6, August 31), read too; none adopts a short-term rental ordinance." No new citation line: currency reads stay in notes, as elsewhere.

### Notes-only
- **n1.** The June 4 special minutes say "held on Monday, June 4, 2026"; June 4, 2026 is a Thursday. The page title and list both say June 4; immaterial to the rows.
- **n2.** The posted 2026 list skips some weeks (for example no regular minutes between August 11 and September 1). The rows' wording ("posted", "as of November 24, 2026") is right; the December recheck lead stays.
- **n3.** The guest unit's Septic bullet says a change of use "may require a new septic permit" where 1.4.A.7 says "a new application for a permit". Round 1 left it on purpose; the meaning is the same, so no change. (Regulation 43's 43.6.A.2.j, which sizes a new or expanded system for an accessory dwelling unit's bedrooms, is a possible addition for the drafter, not a defect.)
- **n4.** The drafting log and round 1 speak of "the four Land Use Code rows"; three rows rest on the code (guest unit, household, short-term rental). Wording in the log only.

## Rule 80: passages edited after this check
After applying, read against the source:
- `edu-dogs-montezuma-county`, bodyText: the cautious-course clause "physically restrained to prevent its freedom of action, or in its keeper's immediate presence and under command, whenever it is outside the home, the yard included" (1-2010 §§ 2(b), 5).
- `edu-fire-ban-montezuma-county`, title: "Residential Charcoal and Gas Grills Aren't Open Fires" (2-2015 §2(b)).
- `edu-septic-montezuma-county`, bodyText: the opening paragraph's third sentence, "They set minimum standards ... 2,000 gallons a day, ..." (OWTS 1.2.B, 1.2.C).
- The notes appends in all six rows, and the notes field of the short-term rental row's minutes citation line.

## Apply script
`python3 -I /tmp/claude-1000/s/073765674145/scratchpad/mz2/tools/apply-montezuma-county-r2.py [--dry-run] [--root DIR]`

- **What it does.** 9 field edits by id in `local-clauses-CO.csv` (LF): the dog body and notes, the fire title and notes, the septic body and notes, and notes appends on the guest unit, household and short-term rental rows; and 1 edit to the notes field of the short-term rental row's minutes line in `citations-local-CO.csv` (CRLF), found by clause id and citation text. `--root` defaults to the live `lease-clause-library/local`.
- **What it refuses.** An unrecognized argument; an old text not found exactly once in its field and in the raw row or line; a notes append whose anchor isn't once at the field's end; an edit to verification_status or last_checked (or a citation line's status or last_checked); a re-parse that changes another field; a wrong field count; wrong line endings. It writes only after every edit passes.
- **Tested on a scratch copy** (`mz2/repo/`): `--bogus` refused; the dry run reports 9 + 1 and leaves the files unchanged; the real run applies 9 + 1; a second run refuses (old text gone). Only the 6 named rows differ, each only in the fields named; the citations file differs in one line, still 10 fields and CRLF throughout (2,675 of 2,675); `local-clauses-CO.csv` stays LF, 20 fields; `check-local.py` on the copy reports "check-local: OK"; every body quote is still found in the corpus.

## Verdict
No serious finding. With m1-m4 applied and the rule 80 reads done, round 3 (if run) has only these four edits to confirm. Code currency is closed: the special-meeting minutes show no Land Use Code amendment, so the guest unit, household and short-term rental rows rest on the November 18, 2025 code text. The lodging tax row's two LEAD items (the Ballot Issue 1B result and the 2% adopting resolution) remain, as worded.
