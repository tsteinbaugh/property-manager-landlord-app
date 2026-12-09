# Independent check, round 3 (the last; SOP rule 80): 5 Eagle County rows, 2026-12-09

Checker: a fresh agent that drafted and checked none of these rows before. Read only from disk: nothing fetched, no Chrome, no git writes, no repo CSV edited. Rows (all NEEDS_REVIEW, inactive, LANDLORD_EDUCATION, ADDS, jurisdiction 08037): `edu-accessory-dwelling-eagle-county`, `edu-household-definition-eagle-county`, `edu-deed-restricted-rentals-eagle-county`, `edu-septic-eagle-county` (rounds 1 and 2 applied) and `edu-floodplain-permit-lease-notice-eagle-county` (round 2 applied). Their 34 citation lines (`citations-local-CO.csv`, the lines for these ids). Eagle's 3 VERIFIED rows were not touched.

Sources:
- `~/local-corpus-build/CO/eagle-county/chrome-2026-12-08/`: all 16 extracts and the search CSV re-hashed against `SOURCES.txt`: all 17 match. Read whole: 3-350 floodplain, new-LUR floodplain search, ch. 1, 5-240, Article 7, new-LUR other sections, 2-110, 3-300, 3-310, new 2.1.6.1 and 2.1.7.3, Guidelines, Administrative Procedures, OWTS 1, 2, 4 and 14.
- 2026 C.R.S. (`_state/statutes/`, `MANIFEST.sha256` checked, all OK): 30-28-124 whole ((1)(a)-(g), (2), (3)(a)-(c)); 29-20-111 whole; 29-35-402(21); 38-12-301 whole; 29-20-104(1)(e.5), (e.7); 25-10-113(1)-(3); 38-12-506 whole.
- Parent rows via the joined library (`scratchpad/eagle-r3/lib.csv`); each Eagle row only adds, none says a state row is untrue.
- **Quote check:** my own script (`/tmp/claude-1000/s/247620952700/scratchpad/eagle-r3/tools/qc.py`, `python3 -I`, CSV, negatives file and sources as arguments; case, punctuation, ligatures (NFKC), dashes and spacing normalized; nested quotes allowed): every double-quoted passage in the 5 titles and bodies found, 12 of 12, before and after the edits below. Single-quoted notes phrases: every unfound one is the rows' own words ('where requested', 'No paid stays', 'read it before setting rent or choosing a tenant', 'exceptions the regulation lists', 'among other events', 'for the courts', 'home rule cities included', 'When it applies', 'before these regulations', 'before this section (dated January 4, 2005)', 'plain, accurate', 'Exception due to local rule') or an elision ('use ... in violation of', 7-100.B.1). 18 planted near-miss negatives, none found: "the terms of the permit may require notice ...", "disclosed to the tenant in the purchase contract, deed or lease", FIS "dated January 9, 2025", "(less than 30 days)" in 3-310.A.3, "leased separately", five persons, 350 square feet, a six-month single lease, "mandatory parking and deposits", "unless prohibited by state law", OWTS jurisdiction "but not over municipal corporations", "The tenant must be responsible for maintenance", "$500 ... two thousand dollars", $100 a day for 25-10-113, "ten (10) business days", "not less than 24 hours after written notice", ADU occupancy "by the owner of said property", and the control.
- **Team-notes scan** of titles and bodies (Chrome, PDF, research, lead, read, saved, SOP, rule numbers, checker, drafter, statuses, row, corpus, OCR, fetch, search, enCodePlus, secid, Claude, Taylor, extract, unread, could not): only the two landlord-directed "read" ("read it before setting rent", "read its terms"). ASCII throughout.
- **Parse check:** `local-clauses-CO.csv` 529 records when run (another agent added one meanwhile), 20 fields each, LF, round-trips through Python's csv writer byte for byte before and after the edits; `citations-local-CO.csv` CRLF throughout, every line 10 fields (2,103 lines when run; no citation edit).

**Result: 0 serious, 1 minor finding (3 rows: ADU, household, floodplain; 3 body edits, 3 notes edits), no citation edits. The deed-restricted and septic rows are clean. Rounds 1 and 2's edits all read correctly and clearly.**

## The one finding: penalties after June 1, 2027 (minor; ADU, household, floodplain)

The three LUR rows each say the new Land Use Regulations "take effect June 1, 2027 and repeal the current ones" (new 1.3.2.4), and each says what the current regulations require "until May 31, 2027". But their penalty paragraph, which rests wholly on current LUR 1.14.01, 7-100.B.1, 7-120, 7-130 and 7-140, opens without a date. After June 1, 2027 those sections are repealed, and the new regulations' enforcement article (6.3) wasn't read (`newlur-other-extracts.txt`, "Not read"), so the paragraph would state repealed penalties as current. The C.R.S. 30-28-124 sentences apply to any county zoning resolution and stay as they are. Fix: date the paragraph's opening.

Replace, in each row's bodyText (the old text includes the end of the paragraph before, so it occurs once across the 5 rows):

- `edu-accessory-dwelling-eagle-county`:
  > (see Colorado's entry on accessory dwelling units).
  >
  > Penalties. Using land or a building in unincorporated Eagle County in violation of the Land Use Regulations is a civil infraction,

- `edu-household-definition-eagle-county`:
  > don't include a family, a household or a housekeeping unit.
  >
  > Penalties. Using land or a building in unincorporated Eagle County in violation of the Land Use Regulations is a civil infraction,

- `edu-floodplain-permit-lease-notice-eagle-county`:
  > the cautious course is to keep giving the notice in the lease.
  >
  > Penalties. Using land or a building in unincorporated Eagle County in violation of the Land Use Regulations is a civil infraction,

with the same text, except that "Penalties. Using land" becomes:

> Penalties. Under the current regulations, in force until May 31, 2027, using land

**Notes** (each of the 3 rows), after the row's own anchor ("Parent edu-accessory-dwelling-unit-co; no flag."; "Parent permitted-occupants; no flag (prohibition rows aren't flagged)."; "Possible future local lease clause (log only)."), add:

> Check round 3 (check-eagle-county-2026-12-09-r3.md): the penalty paragraph rests on current LUR 1.14.01 and Article 7, which new 1.3.2.4 repeals on June 1, 2027, and the new regulations' enforcement article wasn't read, so the paragraph now opens 'Under the current regulations, in force until May 31, 2027'; its C.R.S. 30-28-124 sentences are unchanged.

## Rows

### edu-floodplain-permit-lease-notice-eagle-county: MINOR (the penalty finding), notes

Round 2's four edits read correctly and clearly against the saved 3-350:
- "When it applies" follows N.6's "a permit issued under these Floodplain Regulations" ("such as a floodplain development permit"), and "the regulations say the permit's terms shall require the notice" is N.6's "shall require".
- The points for the courts are a later owner, a permit before the section (heading "orig. 01/04/05"), and a permit that leaves the notice out. They are rightly unresolved.
- The cautious course, "a plain, accurate statement ... that the home, or the part of the property that is in the district, is located in a floodplain", follows 3-350.A (a parcel partly in the district) and F.7.c (a site study can take a site out of the district's provisions; "accurate" covers it). It is a voluntary truthful disclosure: it invites no void term (38-12-801), and it matches the parent row's advice.
- "Whether leaving a required notice out of a lease is itself a violation these penalties reach is for the courts; either way, give the notice" is right against 7-100.B.1 and 1.14.01(2) (a duty carried by permit terms).

Checked and right:
- A, B ("Floods of greater magnitude may occur"; outside areas not implied "free from flooding"), D (SFHA, "formerly referred to as the "100 year floodplain"", FIS dated January 9, 2026, am 01/09/26; further studies approved by the Board, with the Colorado Water Conservation Board's concurrence in D.1.c, summarized as "the county approves"), D.3, N, N.2.g-h, N.3, N.6 (quoted exactly), N.7.
- New 1.3.2.4 and the Chapter 7 Floodplain definition pointing to the separate regulations, and the June 1, 2027 cautious course.
- REQUIRED/CONDITIONAL with "in the lease itself": for a lessee, of "purchase contract, deed or lease" only the lease applies.
- The territory sentences (1.11, 5-240.H.1) and the penalty paragraph against Article 7, 1.14.01 and 30-28-124(1)(a), (d), (f), (3)(a).

Notes agree with the body. Drafting call (4)'s "not stated beyond the general paragraph" is superseded by round 2's note in the same field. Observation, no edit. Citations: lines for 3-350, 1.11/5-240.H.1, 1.3.2.4 and the definition, Article 7 and 30-28-124 are READ. The separate floodplain regulations are LEAD (heading only): right.

### edu-accessory-dwelling-eagle-county: MINOR (the penalty finding), notes

Round 1's edits read correctly. "where requested" follows 3-310.A.1's "may also be allowed". The main home's under-14-day doubt is for the courts, and the cautious course (neither home under 14 days) invites no void term.

Checked and right:
- 3-310.A.1-3: R by right; L in RL, AR, AL, RR, RSL; special review on nonconforming lots and, under note 3, for cluster developments; one per parcel; 600 to 1,800 sq ft. Also A.6 (one or two spaces), A.7 (quoted exactly) and A.3 (quoted exactly).
- 2-110: the ADU occupancy words, quoted exactly with "and" kept, for the courts with the cautious course; Caretaker.
- New 2.1.6.1.A (supportive jurisdiction intent; the three exclusions), B.1 (one per lot), E (floor area by type and district), the new definition, and 2.1.7.3 "[Reserved]".
- AP 4.0.6 and 29-35-402(21)(b) (re-read: "population of forty thousand or more, as reported in the most recent decennial census, and within a metropolitan planning organization"), with the hedged "doesn't appear to reach".

Citations complete, all READ. Nothing else.

### edu-household-definition-eagle-county: MINOR (the penalty finding), notes

Round 1's title and "applies whether or not the people are related" read correctly.

Checked and right:
- 2-110: Family (both quotes exact), Dwelling Unit, Housekeeping Unit (the "single lease -- with a minimum duration of one year" quote exact; "usually are, but need not be" related; the garbled tail rightly left out), Multi-Housekeeping-Unit Dwelling Unit (five bedrooms; adults no more than bedrooms).
- Table 3-300 (Multi-Housekeeping Dwelling: FH N; RMF, RSM, RSL L; others N) and 3-310.Z.1-2.
- 29-20-111(3), (4), re-read: "home rule or statutory county"; (3)(a), (b). Both limits are rightly left for the courts with a cautious course that invites no void term.
- The new definitions sentence (F and H pages show no Family, Household or Housekeeping entry).

Observation, no edit: the notes' "Septic design-flow occupancy limits ... LEAD" has no citation line on this row. The OWTS LEAD line sits on the septic row, which is enough as a pointer.

### edu-deed-restricted-rentals-eagle-county: OK

Round 2's rebuilt sentence reads clearly and makes the same claim ("recorded ... and may add to these rules, so read it ...; a rental unit's restriction is in favor of ECHDA or another agency such as the Colorado Housing and Finance Authority"; 4.02, 4.04, 6.01).

Checked and right:
- Guidelines 1.03, 1.04, the ch. 2 definitions, 4.02 and 4.04; AP 3.2.1 (quote exact) and 3.2.2; Table 8.2 ($2,601 and $3,122 at 100%; "CHFA release date updated 5/1/26").
- 4.04 (rents not limited); 5.0 (quote exact; documenting eligibility); 4.0.1.1 a, c, d with "for example"; 4.0.1.2.b; 4.0.5.
- Short Term Rental ("a non-owner providing compensation"; under 30 days; advertising) and 4.1.5.
- 5.1 ("to the best of ... knowledge and belief"; the three items; records open to ECHDA).
- 4.1.1, and 4.1.4 ("sole discretion", "clear and convincing", written and before leaving, one year plus at most one, the lesser-of cap, application approval, lease copy); the listed-for-sale rental, no "only".
- The rent-control paragraph against 38-12-301(1)-(3), (5) and 29-20-104(1)(e.5), (e.7), with "for the courts" and the cautious course.

Observation, no edit: AP 3.2.2.1 and 3.2.3.1 list "Eligible Households or Qualified Employers only" as a material term, and 4.0.1.1.h counts a Qualified Employer renting to an Eligible Household. The row's "Eligible tenants only" bullet quotes 5.0's narrower "Only Eligible Households may rent". Narrower here is the cautious reading, and the row tells the landlord to read the recorded restriction, which states its own term.

### edu-septic-eagle-county: OK

Round 1's three edits read correctly (14.D.2's "unless its approval or operating permit provides otherwise", attached only to the inspection schedule; 4.O.3.a's second condition; "among other events").

Checked and right:
- 1.B, 2.D.1 (quote exact; towns included), 4.A.1.
- 14.A (quote exact) with 38-12-506(1)(a), (b), (3), re-read; "A clause in the lease isn't enough" keeps it from inviting a lease-term assignment.
- 14.B, 14.D.2.b(3) ("most frequent of", so "at least"), 14.D.5.b-c, 4.M.1-2.
- 4.O.3.a, 4.O.5, 4.O.6, 4.O.8 and 4.P (48 hours, thirty days, ten days).
- 4.L (January 1, 2027; 2.a with "exceptions the regulation lists"; 2.b(1)-(4)) and 4.L.12.b.
- 4.Q, which matches 25-10-113(1)(a), (c), (g), (2), (3), re-read: $50 a day, appeal within thirty days.

Citations complete. The OWTS §§ 3, 5-13, 15-16 line is LEAD: right.

## Apply

`/tmp/claude-1000/s/247620952700/scratchpad/eagle-r3/tools/apply_r3.py IN_DIR OUT_DIR [--dry-run]` (`python3 -I`; IN_DIR = OUT_DIR edits in place through a temp file and rename).

What it checks:
- It reads `local-clauses-CO.csv` and `citations-local-CO.csv` as they are when run, so rows another agent appends meanwhile are kept.
- It refuses unless each old text occurs exactly once in its own field and exactly once across all fields of the 5 rows.
- It checks 20 fields on every record and the byte-for-byte csv round trip (LF, no CR) before and after.
- It checks that only the 3 rows' bodyText and notes change.
- It checks that the citations file is CRLF with 10 fields on every line, and writes that file unchanged.

Run on a fresh copy of the repo files (530 records, 2,103 citation lines when run): 6 edits on 3 rows OK. Only those 6 fields differ, the citations file is byte-identical, and the quote check on the output still finds 12 of 12. A second run on its own output refuses, so the script can't apply twice.

## For rule 80 reads (passages edited this round)

- ADU, household, floodplain bodyText: the penalty paragraph's opening, "Penalties. Under the current regulations, in force until May 31, 2027, using land or a building in unincorporated Eagle County in violation of the Land Use Regulations is a civil infraction". Read against new LUR 1.3.2.4 (repealer) and current 1.14.01(2)(a) and 7-100.B.1.
- The same 3 rows' notes: the round 3 sentence.
