# Check round 3: Adams County (unincorporated, GEOID 08001), 2026-12-10

[Local law] Independent checker, round 3 of at most 3 (the last, SOP rule 80). I worked only from the saved corpus and the repo. Nothing was fetched, and no repo file was edited apart from this report. I checked the whole unit again with fresh eyes, not only round 2's edits.

## Counts
- **Rows:** 10, all `-adams-county`: LANDLORD_EDUCATION, ADDS, jurisdiction 08001, NEEDS_REVIEW and inactive, last_checked 2026-12-09.
  - Every parent row exists in the joined library (`library.py join`), is VERIFIED and is tagged CO: `no-sublet-assign`, `edu-accessory-dwelling-unit-co`, `permitted-occupants`, `edu-habitability-operational-duties-co`, `edu-heating-duty-co`, `edu-nuisance-co`, `edu-fire-code-standard-co`, `landlord-maintenance`, `parking-vehicle-rules`, `pet-policy`.
  - The library's `fire-safety-grilling` clause (LEASE_CLAUSE, VERIFIED, tagged CO) reads "Tenant will not cook or use a barbecue, grill, or other open-flame device on a porch, balcony, or within 15 feet of any building." The grill row's round 2 sentence restates it correctly.
- **Citation lines:** 36, of which 29 are READ and 7 LEAD. Each LEAD names something not saved or not read (DSR enforcement and Chapter 2, 4-22, the Good Neighbor Guidelines; the rest of the DSR; household definitions; IPMC chapter 1; C.R.S. 12-28-101(8); the county's parking district pages; DSR 4-20 and the 2016 pet regulations).
  - `local-clauses-CO.csv` is LF only. `citations-local-CO.csv` is CRLF only (2,213 line ends now, one more than at round 2 because another unit added a line; no bare LF).
- **Hashes:** `sha256sum -c MANIFEST.sha256` is OK for all seven files in `chrome-2026-12-09/`. Each matches SOURCES.txt. The prefixes the rows' notes cite (4dac5ee7, db58ed17, 8c35a011, ba570d48, df72a9f5, 68c2f99f, d0713855) all match.
- **Round 2's edits:** all 7 fields in 2 rows, and the citation line, are in place word for word as the round 2 report gives them. None of the old wordings is left in a title or body.
- **Quotes:** all 12 double-quoted body passages were found in the saved text. Amended sections were checked against the marked copies with `[--...--]` removed and the marks dropped (the weeds quote matches once the space left by the struck words is closed up).
- **Planted near-miss negatives:** 16 planted, all absent as they should be. The true strings were found. Examples: "within 20 feet (3 m) of any structure", "Four extra 1 pound", "not greater than 31/2 pounds", "minimum fine of $1,000 per day", "fifteen percent for inspection", "removed within 21 days", "1,200 square feet", "850 square feet", "more than six (6) dogs", "fifteen (15) minutes during the day", "a fine of $15 and a surcharge of $10", "seventy-two hours or longer", "four (4) visitor permits" and "within 60 days of such acquisition".
- **Figures:** I re-read every body figure against its source and found none wrong. The sources were:
  - the DSR sections and use table;
  - Ordinance Nos. 3, 4, 6, 11, 12, 16 and 17;
  - the Animal Control Code (5-1 to 5-12, the 6-3 table);
  - IPMC 301.2, 304.14, 404, 601.2 and 602;
  - C.R.S. 29-20-111(3) and (4), 29-35-402(21), 30-15-402(1) and (2), 30-28-124(1) to (3), 30-28-209(1) to (3), and 38-12-503(2), (3)(e) and (4)(a).
- **Plain language:** I scanned every title and body for process words, research notes, row ids, source-host names, "saved", "Chrome", "search" and disclaimers. There are none.
- **Findings:** 0 serious, 4 minor. All four are fixed by the apply script: 10 fields in 5 rows, and 4 edits on 2 citation lines.

## Findings (old text → new text)

**R3-1, minor. `edu-grills-fireworks-adams-county`: two IFC 4104.2 exceptions are stated a little wider than the text.**
- Exception 4 reads "Listed natural gas appliances shall be permitted **on balconies** when installed in accordance with the International Fuel Gas Code and supplied by the building's natural gas system." The body drops "on balconies", so it reads as allowing such appliances anywhere, including within 10 feet of a structure. The rule is to keep a source's conditions.
- Exception 3's extra containers "may be **stored** on the balcony". The body said "allowed on the balcony".
- bodyText: "with two extra 1-pound cylinders allowed on the balcony; listed natural gas appliances installed under the International Fuel Gas Code" → "with two extra 1-pound cylinders allowed to be stored on the balcony; listed natural gas appliances on balconies, installed under the International Fuel Gas Code"
- notes: a round-3 sentence is appended after "... the clause 'any building' within 15 feet."

**R3-2, minor. `edu-stormwater-watercourses-adams-county`: section 8's access duty dropped its condition and its second half.** Section 8 reads: "Any temporary or permanent obstruction to safe and easy access to the premises shall be promptly removed by the operator, owner, lessee, or tenant at the request of the Director and shall not be replaced." The body made it an unconditional duty and left out "shall not be replaced".
- bodyText: "the owner, operator, lessee or tenant must promptly remove anything blocking safe and easy access, at their own cost," → "the owner, operator, lessee or tenant must promptly remove anything blocking safe and easy access when the county asks, and not put it back, at their own cost,"
- notes: a round-3 sentence is appended after "... names no one."

**R3-3, minor. `edu-short-term-rental-adams-county` and `edu-accessory-dwelling-adams-county`: the state penalty paragraph leaves out C.R.S. 30-28-124(3), which is in the saved corpus.**
- Both rows' notes say "30-28-124(3) not read and not stated." But the saved 2026 title 30 has it. Subsection (3)(a) reads: "commits a civil infraction and, upon conviction thereof, shall be punished by a fine of up to three thousand dollars for each separate violation, according to the fine schedule adopted by the board of county commissioners". Subsection (4) makes the remedies in (1) to (3) cumulative.
- The VERIFIED Larimer, Garfield, El Paso, Pueblo, La Plata and Eagle County zoning rows all state it.
- The Adams property maintenance row already states the parallel 30-28-209(3) route for building codes, so leaving (3) out here understates the zoning penalties and is out of step with the rest of the unit.
- Each row's bodyText: "are a lien until paid (C.R.S. 30-28-124(1), (2))." → "are a lien until paid. State law also lets a county charge a violation as a civil infraction, with a fine of up to $3,000 for each violation under a fine schedule the county adopts (C.R.S. 30-28-124(1), (2), (3))." This is the VERIFIED rows' sentence word for word. "under a fine schedule the county adopts" keeps the statute's condition, since no Adams schedule was seen.
- Each row's notes: "30-28-124(3) not read and not stated." → "30-28-124(3) is in the saved 2026 title 30 and was read in check round 3 (2026-12-10): (3)(a) makes a violation a civil infraction, 'a fine of up to three thousand dollars for each separate violation, according to the fine schedule adopted by the board of county commissioners'; the body states it in the words of the VERIFIED Larimer, Garfield, El Paso and Pueblo County rows; whether the board has adopted such a schedule wasn't seen in the text read (not stated)."
- Citation lines:
  - "C.R.S. 30-28-124(1), (2) (as amended ...)" (short-term rental) → "C.R.S. 30-28-124(1), (2), (3) (as amended ...)".
  - "C.R.S. 30-28-111(1); 30-28-124(1), (2) (as amended ...)" (ADU) → "... 30-28-124(1), (2), (3) (as amended ...)".
  - Each line's notes: "Read 2026-12-09 in the 2026 C.R.S. title 30." → "Read 2026-12-09 in the 2026 C.R.S. title 30; (3) read in check round 3 (2026-12-10)."

**R3-4, minor. `edu-residential-parking-districts-adams-county`: the title says more than the ordinance.** Resident permits apply only "If the parking restriction limits parking to residents of a District" (3.3(h)). Visitor permits apply only "within a designated permit parking District" (3.3(j)). A district may instead only limit how long nonresidents park, or set no-parking areas (3.3(f)). The body's bullets were already scoped this way; the title wasn't.
- title: "Residential Parking Districts: Tenants Need Resident Permits, and Each Household Gets Two Visitor Permits" → "Residential Parking Districts: Where Parking Is for Residents, Tenants Need Permits, and Each Household Gets Two Visitor Permits"
- notes: a round-3 sentence is appended after "Drafted 2026-12-09 ... for the check rounds."

## Considered and left as drafted
- **Round 2's grill sentence**, "the county's rule also reaches other structures within 10 feet". It is accurate. The county's balcony and overhang reach falls inside the clause's porch, balcony and 15-foot reach. The clause is broader where the county's exceptions apply (IRC homes, sprinklered buildings, electric grills), which is allowed for a lease.
- **Round 2's ADU design sentence.** "unless that is more restrictive than what a single-family home must currently meet" fairly restates "unless these design standards are more restrictive than those currently required for single-family dwelling units". The features listed match the Design Standards. "existing legal lot" and "under that section" match Applicability and the searched scope.
- **The fireworks summary.** `o4-5601-1-3-marked.txt` shows the whole section inside an underlined span, with nothing struck. Exceptions 1 to 4 are the model's and 5 and 6 are doubly underlined. Exception 3 (displays "as allowed in Section 5608") supports "displays the code allows", and "among others" covers 1, 2 and 4.
- **The stormwater penalty paragraph.** Section 13's minimum repeat fines ($500 and $750 a day) sit within 30-15-402(1)'s $1,000 for each separate violation, with each day a separate violation. Ordinance No. 4 rests on 30-15-401.5 and Ordinance No. 11 on part 4, so 30-15-402 applies to both.
- **The dogs row.** Each of these checks against the text:
  - the either-or confinement sentence, including exactly 35 agricultural acres, which no penning rule reaches;
  - 5-1's 30-day vaccination rule ("whichever occurs later");
  - 5-10's warning and witness rules;
  - the 6-3 fines;
  - Ordinance No. 6's 4-1, 5-1 and 5-3, with 4-1(c)'s habitual offense.
- **The property maintenance row.** 301.2's owner-occupant sentence (round 1's rewording) and the occupants' duty match the base text. The 30-28-209(1)(a) and (3)(a) grandfathering sentence, and its "for the courts" course (act on any county order), stand.
- **Points only the courts could settle.** All three are stated with a cautious course:
  - Exception 2 month by month (keep 68°F);
  - a home leased room by room (one lease for the whole home);
  - 30-28-209's grandfathering against the IPMC (act on any county order).
- **The proposed flag on `edu-heating-duty-co`** is unchanged and still accurate. No other parent sentence that states silence is contradicted.

## For the rule 80 read
- **Edited in round 2:**
  - grill row bodyText: "The library's fire safety and grilling clause already bars the tenant ... the county's rule also reaches other structures within 10 feet.";
  - grill row notes: the 5601.1.3 sentence and the round-2 sentence;
  - grill citation line (Ordinance No. 4): notes;
  - ADU bodyText: "One ADU on an existing legal lot is allowed by right", "so under that section either home may be rented", and "designed consistent with the main home's color, façade, roof pitch, siding, lighting and windows, unless that is more restrictive than what a single-family home must currently meet";
  - ADU notes: the round-2 sentence.
- **Edited by this round's script:**
  - the grill bodyText exceptions sentence (R3-1);
  - the stormwater "Inspections" bullet (R3-2);
  - the short-term rental and ADU penalty sentences, and their notes and two citation lines (R3-3);
  - the parking title (R3-4);
  - the round-3 notes sentences in the grill, stormwater and parking rows.
- **Sources for the read:**
  - `o4-4104-2-marked.txt`: Exceptions 3 and 4;
  - `ordinances-all.txt`, Ordinance No. 11 section 8;
  - `crs2026-title-30.txt`: 30-28-124(3)(a) and (4);
  - `ordinances-all.txt`, Ordinance No. 16: 3.3(f), (h) and (j).

## Leads (no change)
- C.R.S. 12-28-101(8), the definition of permissible fireworks. It is still a LEAD line.
- Whether the Board has adopted a 30-28-124(3) zoning fine schedule. It would be in the DSR's enforcement chapter, which wasn't saved.
- Already logged:
  - the 2020 decennial populations of the census designated places;
  - the rest of the DSR (household and dwelling-unit definitions, owner occupancy elsewhere, enforcement and Chapter 2 appeals, 4-20 and 4-22, 4-03-03-02-12, 4-15-03);
  - IPMC chapter 1;
  - which parking districts are in force;
  - C.R.S. 30-15-401(2)(a)(I) for Ordinance No. 6's territory.

## Apply script
`python3 -I /tmp/claude-1000/s/073765674145/scratchpad/ad3/tools/apply-adams-county-r3.py <repo>/lease-clause-library/local [--dry-run]`
- **What it edits:** 10 named fields in 5 rows, found by id (LF file), and 4 edits on 2 citation lines, found by clause_id plus a citation prefix (CRLF file).
- **Safeguards:** it is round 2's script with new edit lists.
  - It refuses any edit whose old text isn't found exactly once in its field and in the raw row or line.
  - It re-parses each edited row and checks that only the named field changed, and that each citation line's field count is unchanged.
  - It finds rows by id in the live files, so other rows can change in the meantime.
  - It doesn't touch status or last_checked, and it writes nothing unless every edit passes.
- **Test:** I ran it on a scratch copy (`/tmp/claude-1000/s/073765674145/scratchpad/ad3/scratchrepo/`).
  - The dry run and the real run were both clean, and `check-local: OK`.
  - `git diff` there touched only the 5 rows and 2 citation lines (10 insertions, 10 deletions).
  - The local-clauses file is still LF only, and the citations file still has 2,213 CRLF line ends and no bare LF.
  - A second run is refused, because the old text is gone.
  - The live repo files were not changed.
