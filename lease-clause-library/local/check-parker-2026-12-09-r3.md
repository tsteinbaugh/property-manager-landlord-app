# Independent check, round 3 (SOP rule 80; the last round): 8 Parker rows, 2026-12-09

Checker: a fresh agent that drafted none of the rows and ran neither earlier round. I read only from disk: nothing fetched, no Chrome, no git writes, no repo CSV edited. The rows (jurisdiction 0857630, all NEEDS_REVIEW, inactive, rounds 1 and 2 applied): `edu-short-term-rental-parker`, `edu-accessory-dwelling-parker`, `edu-secondary-family-space-parker`, `edu-household-definition-parker`, `edu-property-maintenance-code-parker`, `edu-weeds-parker`, `edu-sidewalk-snow-parker`, `edu-stormwater-fee-parker`. Their 37 citation lines are lines 2033-2069 of `citations-local-CO.csv`.

## Sources (all from disk)
- **Parker corpus** (`~/local-corpus-build/CO/parker/`):
  - All 59 files in `SOURCES.txt` re-hashed (SHA-256): 59 OK, 0 bad.
  - The Chrome refusal page (`chrome-2026-12-09/municode-block-2026-12-09.txt`) matches its own `SOURCES.txt`.
  - Read for this round:
    - Ord. 4.101.7 (2026 PMC), whole;
    - Ord. 4.91.9: R202 and R302.3.7 items 1-3 and a-g;
    - LDO 13.02.020 "Dwelling unit, accessory";
    - Table 13.05.A's ADU row, and its Short-Term Rental row on PDF page 156 (printed page 145);
    - LDO 13.05.050(d)(1);
    - the Stormwater Utility Background and Fees page and the stormwater FAQs (`derived/all-faqs-body.txt`);
    - the HOA Resources FAQ, Snow FAQs, Code Compliance and Services by Other Agencies pages.
- **2026 C.R.S.** (`_state/statutes/`): the PDFs of titles 29, 31 and 38 match `MANIFEST.sha256`. Read: 29-35-402(2), (9), (19), (21); 29-35-403 whole, (3)(a)-(m) included; 29-20-111 whole, with its source note (HB 24-1007, "effective July 1", 2024); 38-12-505(1).
- **Model IPMC transcripts** (`_model-codes-2026-12-02/chrome/`): all 7 hashes match. Read: 301.2, the chapter 4, 6 and 7 headings, and 602.
- **Parent rows** (joined with `library.py join` into the scratchpad): `no-sublet-assign`, `edu-accessory-dwelling-unit-co`, `permitted-occupants`, `edu-habitability-operational-duties-co`, `landscaping-irrigation`, `snow-removal` and `edu-municipal-utility-lien-co`, all VERIFIED and active. Every Parker row only adds; none says a state row is untrue.
- **VERIFIED siblings:** Thornton ADU (it states 29-35-403(3)(l); see finding 1), Lakewood ADU, Greeley household, and Eagle County's notes for the bookkeeping convention.

## Checks
- **Quote check.** My script is `/tmp/claude-1000/s/073765674145/scratchpad/parker-r3/tools/qc.py` (`python3 -I`; arguments: the CSV, a negatives file and the sources; letters and digits only, typographic quotes folded).
  - Title and body quotes: all 21 double-quoted passages found in the saved Parker text, C.R.S. titles 29, 31 and 38, and the model transcripts. On the dry-run output of this round's edits: 21 of 21 (no quote added).
  - Planted negatives: 11, all absent:
    - "within 24 hours of the end of any snow", "not exceeding four unrelated persons", "periods of time less than 28 days";
    - "Accessory dwelling units are permitted in all districts", "a fee for service, and a tax", "in excess of ten (10) inches";
    - "2026: $9.35", "Parker Residential Property Maintenance Code", "shall be served by a domestic water";
    - "(HB 24-1007) ... effective June 30", "... to be rented" for 403(2)(b)'s "to be owner-occupied";
    - `zzqqxx`.
  - Their 11 true counterparts were all found. These include 402(9)(a)'s well clause and 29-20-111's "effective July 1".
  - One negative I first planted, "effective July 1, 2025", was found elsewhere in the titles: a poorly chosen control, not a row error. I replaced it with the one above.
- **Rounds 1 and 2's edits.** All are in place and read right against the sources:
  - round 1's 24 field edits and its new citation line;
  - round 2's 23 field edits and 10 citation edits. That covers the ADU exempt parcels, the secondary family space's 403(2)(b) exception, 403(4) and the July 1, 2024 date, the PMC heat sentence, the stormwater residential collection paragraph, the stale "Chrome lead" notes and the 13.01.010(b) notes.
  - No "Chrome lead", "Municode not read" or Planning Division referral is left in the 8 rows or their citation lines.
  - Round 2's added text, read hardest:
    - 402(9)(a)-(c) is paraphrased faithfully, and so is 403(2)(b)(I)-(II).
    - 29-20-111's source note gives "effective July 1" (L. 2024).
    - 38-12-505(1)(b)(V) gives functioning heating facilities and no occupancy limit.
    - The stormwater residential section reads "you will receive a letter from the Town outlining collection procedures, which would ultimately result in a lien being filed against the property if the fee is not paid".
  - What round 2 left is findings 1-3 below.
- **Courses and tags.**
  - Every cautious course stays inside an ordinance in force, and no void lease term is invited.
  - No question goes to a clerk or agency: the written confirmations are the landlord's course, as in the VERIFIED Thornton row.
  - Rule 56 tags (rule_type), groups, topic keys and parents match round 1's reading and the siblings.
  - One subject per row.
- **Landlord-facing text.** A scan of titles and bodies for process words found none: Municode, Chrome, PDF, saved, research, lead, row, OCR, fetch, Claude, Taylor, checker, note, draft, Cloudflare, corpus, "ask the town", contact, call, "question for", round, verified, log. The text is ASCII throughout except the snow row's quoted typographic apostrophes, which are the town's own.
- **Parse check.**
  - `local-clauses-CO.csv`: 529 records, 20 fields each, LF, and a byte-for-byte csv round trip.
  - `citations-local-CO.csv`: 2,103 lines, CRLF throughout, 10 fields each.

## Result
**Not clean: 0 serious, 5 minor.**
- 7 clause field edits on 4 rows: 3 bodyText, 4 notes.
- 3 citation edits on 2 lines; no new line.

| Row | Result | Findings |
|---|---|---|
| `edu-short-term-rental-parker` | MINOR (notes and citation only) | 4 |
| `edu-accessory-dwelling-parker` | MINOR | 3 |
| `edu-secondary-family-space-parker` | MINOR | 1, 2 |
| `edu-household-definition-parker` | OK | none |
| `edu-property-maintenance-code-parker` | OK | none |
| `edu-weeds-parker` | OK | none |
| `edu-sidewalk-snow-parker` | OK; can't be VERIFIED until 10.01.020 is read | none |
| `edu-stormwater-fee-parker` | MINOR (notes only); can't be VERIFIED until the stormwater chapter is read | 5 |

## Minor

1. **`edu-secondary-family-space-parker`: the state law's other side, 29-35-403(3)(l), is missing.**
   - Reason: the row sets the town's "This is not an accessory dwelling unit" against the state's facilities definition (402(2)) and leaves the question "for the courts". But 403(3)(l) says nothing in section 403 prevents a local government from "Defining accessory dwelling unit in local law as including or excluding other dwelling unit types such as a 'motor home' ..., a 'multipurpose trailer' ..., and a 'recreational vehicle'". That is the provision the town would rely on for its exclusion.
   - The row's exceptions-kept duty (the 2026-11-21 lesson) calls for it, and the VERIFIED Thornton row states it.
   - Minor, because the cautious course (don't rent either part while a declaration stands) holds under either reading.
   - bodyText, Old: `including facilities for living, sleeping, eating, cooking and sanitation (C.R.S. 29-35-402(2)).`
   - bodyText, New: `including facilities for living, sleeping, eating, cooking and sanitation (C.R.S. 29-35-402(2)). The same law also leaves a local government free to define accessory dwelling units in its own law as including or excluding other dwelling unit types, such as motor homes, multipurpose trailers and recreational vehicles (C.R.S. 29-35-403(3)(l)).`
   - notes: see finding 2 (one combined insertion).
   - Citation line (`edu-secondary-family-space-parker`, the C.R.S. line):
     - citation, Old: `C.R.S. §§ 29-35-402(2), (9), (21)(a), 29-35-403(2)(b), (4), 29-20-111(3)`
     - citation, New: `C.R.S. §§ 29-35-402(2), (9), (21)(a), 29-35-403(2)(b), (3)(l), (4), 29-20-111(3)`
     - notes, Old: `402(9) and 403(4) (exempt parcels) read at check round 2.`
     - notes, New: `402(9) and 403(4) (exempt parcels) read at check round 2; 403(3)(l) (a local definition may include or exclude other dwelling unit types) read at check round 3.`

2. **`edu-secondary-family-space-parker`: "exempt parcel" isn't explained in this row.**
   - Reason: round 2 added "the rule doesn't apply to an exempt parcel", but this row never says what an exempt parcel is. The ADU entry, which the same sentence already points to, defines it (402(9)).
   - bodyText, Old: `the rule doesn't apply to an exempt parcel (C.R.S. 29-35-403(2)(b), (4)).`
   - bodyText, New: `the rule doesn't apply to an exempt parcel, as that entry explains (C.R.S. 29-35-403(2)(b), (4)).`
   - notes (findings 1 and 2):
     - Old: `carries its own date (July 1, 2024) instead of June 30, 2025.`
     - New: `carries its own date (July 1, 2024) instead of June 30, 2025. Check round 3 (2026-12-09): C.R.S. 29-35-403(3)(l) read in the saved 2026 C.R.S. title 29 (nothing in section 403 prevents a local government from defining accessory dwelling units as including or excluding other dwelling unit types) and stated as the other side of the for-the-courts question, as in the VERIFIED Thornton row; 'exempt parcel' now points to the ADU entry, which defines it.`

3. **`edu-accessory-dwelling-parker`: "The section" has no clear antecedent.**
   - Reason: round 2's sentence "The section doesn't apply to an exempt parcel" comes right after the 402(21)(a) definition and "appears to be one". A landlord can't tell which section is meant. 403(4) covers both rules stated, 403(1) and (2)(b).
   - bodyText, Old: `The section doesn't apply to an exempt parcel:`
   - bodyText, New: `Neither rule applies to an exempt parcel:`
   - notes:
     - Old: `the exemption is now stated, as in the VERIFIED Thornton and Lakewood rows.`
     - New: `the exemption is now stated, as in the VERIFIED Thornton and Lakewood rows. Check round 3 (2026-12-09): 'The section doesn't apply' became 'Neither rule applies' (it followed the 402(21)(a) definition, so 'the section' had no clear antecedent; 403(4) covers both 403(1) and (2)(b)).`

4. **`edu-short-term-rental-parker`: the use table's page number is wrong in the notes and the citation line.**
   - Reason: the Short-Term Rental row is on PDF page 156, whose footer reads printed page 145. I confirmed this with `pdftotext -f 156 -l 156`; PDF page 145 is printed page 134. Round 2 said so, but the notes say "page 145 of the LDO PDF" and the citation line says "(PDF page 145)".
   - notes:
     - Old: `Table 13.05.A (page 145 of the LDO PDF, read on the page image 2026-12-09:`
     - New: `Table 13.05.A (printed page 145, PDF page 156 of the LDO, read on the page image 2026-12-09:`
   - Citation line (`edu-short-term-rental-parker`, § 13.05.020 and Table 13.05.A), notes:
     - Old: `the table read on the page image (PDF page 145)`
     - New: `the table read on the page image (printed page 145, PDF page 156)`

5. **`edu-stormwater-fee-parker`: a stale "question for checkers" in the notes.**
   - Reason: rounds 1 and 2 both upheld "$9.53 a month". It rests on the residential "2026: $9.53" paid "with their monthly bill" and the FAQ's "Monthly fee = (SFR fee) x ..." formula. Round 2 cleared the same kind of stale question from the snow row.
   - notes:
     - Old: `formula (question for checkers).`
     - New: `formula and the residential section's 'monthly bill' (upheld at check rounds 1 and 2).`

## Upheld (no edit)
- **STR:**
  - the 13.02.020 definition;
  - the blank Short-Term Rental row under Lodging Facilities (seen in the text of PDF page 156: no letter in any column, no cross-reference);
  - 13.05.020(a)(3), (e)(2), and 13.05.050(d)(6)a.1;
  - the PD cautious course; the tax bullet (a town summary, attributed) with the license before the first stay; the subletting sentence.
- **ADU:**
  - 13.05.050(d)(1) ("prohibited in all districts", verified at text line 10380), and the table's "Not permitted" (printed page 143);
  - the 13.02.020 paraphrase ("smaller than the main home" for "subordinate in size"; RVs, manufactured and tiny homes; the secondary-space exclusion);
  - 403(1) quoted exactly; 403(2)(b) with both exceptions; 402(21)(a); 402(9) and 403(4) paraphrased faithfully; 401(1)(b);
  - "appears to be one"; "for the courts"; the written-approval course.
- **Secondary family space:**
  - R202 quoted exactly; items 1-3 and a-g summed up faithfully;
  - 402(2) (merges (a) and (c) fairly); 403(2)(b) with its exceptions; 29-20-111(3) "Since July 1, 2024" (source note);
  - "for the courts"; the recorded-declaration check and cautious course; 11.02.060.
- **Household:**
  - the family definition quoted whole, with its "specifically authorized ... by the provisions of state or federal law";
  - 29-20-111(3), (4) ("Local, state, federal, or political subdivision affordable housing program guidelines" fairly shortened; home rule included);
  - the written-confirmation course; the PMC chapter 4 cross-reference.
- **PMC:**
  - 11.16.020, .050 items 1-8, .060 ("In addition to any remedies"), .080; 103.1;
  - 301.2 quoted as amended; 302.9 ("shall order", 24 hours or longer in writing; "may cause the defacement to be removed" stated as "the town may remove it"; "occupant and/or owner");
  - the chapter 4, 6 and 7 subjects and heat (602, chapter 6) from the transcripts, with chapter 5 unnamed;
  - the heat sentence against 38-12-505(1)(b)(V);
  - the two readings of the "Non-Residential" label with the cautious course;
  - 31-15-401(1)(c) and the home rule "for the courts" sentence.
- **Weeds:** 302.4 quoted exactly; the definition paraphrase; 301.2 with its exception; the lease paragraph.
- **Snow:**
  - the FAQ quote, attributed;
  - the mailbox and hydrant sentences (Snow FAQs);
  - Code Compliance;
  - the snow-clause paragraph (as in Littleton and Englewood).
- **Stormwater:**
  - "a fee for service, not a tax";
  - $9.53 a month in 2026 with the CPI increase;
  - billing through the three districts;
  - the residential collection paragraph and the FAQ's steps, attributed separately;
  - "whatever the lease says", which agrees with the parent;
  - water and sewer from the districts.
- **Citations:**
  - 37 lines checked against the bodies; every section a body cites has a line, and READ and LEAD are right (5 LEAD, all Municode).
  - The only edits are findings 1 and 4. With finding 1, the SFS line carries 403(3)(l), which the body now cites.

## Snow and stormwater: do they otherwise pass?
Yes. Neither row has a finding in its title or body this round, and stormwater's only edit is in its notes (finding 5).

Each states only what the saved town pages say, attributed in the body ("The Town of Parker says", "The town's page puts the duty on the homeowner", "Stormwater Utility Background and Fees page", "Stormwater Utility FAQs"). Each says in its notes that the code wasn't read and why.

What blocks VERIFIED is only the unread code:
- **Snow:** 10.01.020. Its addressee (owner, occupant or both), any depth threshold, notice and penalty are needed to confirm the title and the REQUIRED tag.
- **Stormwater:** the stormwater utility chapter (the fee, who owes it, the lien and its steps).

Both wait on the download route in the log.

## Apply
`/tmp/claude-1000/s/073765674145/scratchpad/parker-r3/tools/apply_r3.py IN_DIR OUT_DIR` (`python3 -I`; IN_DIR = OUT_DIR edits in place). It reads both files as they are when it runs, so rows other agents append are kept.

It refuses unless:
- each Old occurs exactly once in its own field of its own row, and no untargeted title, bodyText or notes field of the 8 rows holds it. For a citation edit, the Old must be in exactly one line of that clause_id.
- the clauses file is LF, has 20 fields per record and round-trips byte for byte, and only title, bodyText and notes of the 8 rows change;
- the citations file is CRLF, has 10 fields per line and one record per line, and only the targeted lines are rewritten (csv minimal quoting), every other line byte for byte.

Dry run on copies of both files as of this check:
- OK: 7 clause field edits on 4 rows, and 3 citation edits on 2 lines.
- The other 525 records and every other citation line are unchanged.
- A second run on the output refuses, as it should (Old no longer present).
- The quote check on the output still finds 21 of 21.

## Log notes (not findings)
- **Round 2's bookkeeping isn't recorded.**
  - The 8 rows' notes end with "Round 1 (check-parker-2026-12-09-r1.md: 1 serious, 9 minor) applied 2026-12-09 by Claude Code." They have no "Round 2 (check-parker-2026-12-09-r2.md: 0 serious, 6 minor) applied ..." sentence, though round 2's edits are in place.
  - The decision log has no "Parker: round 2 applied" entry.
  - When applying this round, add both rounds' sentences (as in Eagle County's rows) and the log entries.
- **The proposed flag:** I agree with round 2. Neither the ADU flag nor its extension to secondary family spaces fits the flag rule, since the parent's 403 sentences state requirements, not silence. Drop the proposal.
- **Next:**
  - This was the last round. Apply the 5 minors, then do the rule 80 reads of the rows edited after this check: the SFS body (403(3)(l), the exempt parcel pointer) and the ADU sentence.
  - Then the place spot-check for the 6 rows on saved official text.
  - The snow and stormwater rows stay NEEDS_REVIEW until the code is read.
