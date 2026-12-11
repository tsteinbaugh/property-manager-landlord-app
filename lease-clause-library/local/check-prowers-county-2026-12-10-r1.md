# Check round 1: Prowers County (GEOID 08099), 2026-12-10

Independent checker, round 1 of at most 3 (SOP rule 80). Rows: `edu-lodging-tax-prowers-county`, `edu-septic-prowers-county` (both NEEDS_REVIEW, inactive, ADDS) and their 16 citation lines. Sources: the corpus `~/local-corpus-build/CO/prowers-county/` (txt, ocr, raw; page images read for the May 26 and June 23, 2026 Board of Health minutes, both pages of the OWTS application and page 2 of the 2011 permitting guide), the DR 1003 transcript and the July-December 2026 rate workbook (`~/local-corpus-build/CO/county-lodging-2026-12-02/`), Regulation 43 (`_state/ccr-2026-12-02/5CCR1002-43_eff2025-06-15.txt`) and the 2026 C.R.S. (30-11-107.5, 39-26-102(11), 39-26-704, 25-10-103 to -107, 25-10-113 read whole; 38-12-503 and -506 for the reused sentence).

**Result: 12 findings, 2 serious and 10 minor.** All are fixed by `pw2/tools/apply-prowers-county-r1.py` (18 field edits, 6 citation-line edits). `places-CO.csv` is not changed.

## Checks that passed
- **Hashes.** `sha256sum -c MANIFEST.sha256` passes for every file. The as-fetched SHA-256 in `SOURCES.txt` matches for the 9 PDFs the rows rest on and for the gunzipped Environmental Health page.
- **Relation and parents.** Both rows are ADDS, jurisdiction 08099, with parents `edu-rent-tax-co` and `edu-habitability-operational-duties-co`. No flags.
- **DR 1003, July 2026** (transcript line 48): "Prowers County | Prowers County limits | 2% | -". No town is omitted. The county lodging page says the tax is remitted on the DR 1485.
- **Rate workbook** (sheets 1 and 2 agree): Unincorporated 170206 is 3.9 (State 2.9, County 1). Lamar is 6.9 (self-collected), Granada 5.9, Hartman 3.9, Holly 7.9 and Wiley 5.9, as the notes say.
- **Statutes, read whole:**
  - 30-11-107.5(1), (2)(a) and (2)(c) as the body states. The carve-out reads "within any municipality levying a lodging tax".
  - 39-26-102(11) and 39-26-704(3)(a), (b) match the reused Logan wording (VERIFIED).
  - 25-10-113(1) to (3): every element is listed, and the (1)(b) and (1)(f) quotes match as printed. The $50 a day, the factors and who is liable ("permits the use") are right.
- **Regulation 43:** the 43.14.A and 43.4.D.1 quotes are exact. 43.4.B.2, B.7.a, b and B.11 are summarized with their conditions kept, apart from the points under Findings.
- **Board of Health minutes, May 26, 2026** (page image): "2. Public Hearing re Reg 43 adoption, opened 8:23, no comments offered, closed 8:27, approved". The attendees are Commissioners Cook, Harmon and Stagner; the commissioners page lists exactly these three, for Districts 1 to 3. Nothing in the minutes says whether Regulation 43 was adopted with or without local changes, or names an Appendix A.
- **OWTS application** (both pages on images): $100 / NC / NC / $250; the four engineer-design cases; "within eight feet"; uncovered final inspection with 48 hours' notice. All as printed.
- **Quote check** (my own, letters and digits only, against txt, ocr, the guide's raw text, Regulation 43, the DR 1003 transcript and C.R.S. titles 25, 30, 38 and 39):
  - all 6 double-quoted body passages were found;
  - 10 planted near-misses were all absent ("must not be responsible", "take samples, and repair", "(Lamar omitted)", "knowing or material", "Falsifies and maintains", "live, work, or gather", "three business days", "may be used for any advertising", "within six feet", "Lodging Tax is 3%").
- **Titles:** both are within their sources. The septic title matches the VERIFIED Logan, Grand and San Miguel pattern.

## Findings

### Serious
1. **Septic: Regulation 43's text was presented as the rules, while the county's regulation governs.**
   - Under 43.4.A.1.a and C.R.S. 25-10-105(1), the local board's regulations "govern all aspects of OWTS permits, performance, location, construction, alteration, installation, and use". They must be at least as stringent as Regulation 43 (43.4.A.2.a) and may add to it, for example licensing (43.4.K.1), maintenance schedules and proof (43.14.C) and transfer inspections (43.4.L).
   - The minutes don't show final adoption or an effective date. A board may revise after the hearing (43.4.A.3.d), and a local regulation takes effect 45 days after final adoption unless the Division objects (43.4.A.3.e).
   - The body also carried research wording ("isn't posted").
   - **Fix:** the intro says the county's regulation governs and may be stricter, gives the 43.4.A.3.d, e adoption rule, and tells the landlord to ask PCPHE for the county's regulation. "Isn't posted" is gone from the body.
2. **Septic: a condition was dropped from the application.** Page 2 of the application reads "This permit allows the Landowner (if certified) or Licensed OWTS Contractor to begin construction". The body said a landowner can install a standard system, with no condition. **Fix:** the certification condition is added, and the notes quote page 2.

### Minor
3. **Lodging: the Tourism Panel sentence rests on an undated form** (the funding application) and isn't a rule a landlord needs. **Fix:** removed from the body and kept in the notes. The notes' metadata remark is corrected: the file was created February 23, 2026 and modified April 30, 2026, and neither is a printed date.
4. **Lodging, notes:** DR 1003 names no omitted Prowers town, and the saved transcript's municipal lodging table covers only Boulder- and Weld-area cities. So whether a Prowers town levies its own lodging tax wasn't read. The body rightly states only the statutory carve-out. **Fix:** the notes now say so.
5. **Septic: the 2011 permitting guide sentence** came from a brochure summarizing earlier regulations it doesn't print, older than the May 2026 adoption. **Fix:** replaced in the body by Regulation 43, section 43.4.O.2.a (no dwelling without adequate sewage facilities; a failed system isn't adequate). That is the Logan VERIFIED wording, with "the agency" in place of "the department". The guide's sentence is kept in the notes.
6. **Septic: the June meeting date.** The July 28, 2026 minutes record "Approval of June 23, 2026 meeting minutes", which settles the struck and handwritten date. The May 26 scan is one page, with no signature page posted; the other months' scans have a signed second page. **Fix:** the body and citation say June 23, 2026, and the notes record the one-page scan.
7. **Septic: 43.4.D.1's entry purposes were dropped.** These are inspecting and enforcing, complaints, checking compliance, and evaluating applications. **Fix:** added.
8. **Septic: 43.4.B.8's second sentence was dropped.** It says the system must be replaced or modified for the added load unless it is found adequate. **Fix:** added.
9. **Septic: the emergency use permit.** Under 43.4.B.7.b the permit is the agency's discretion ("may"), and the county's choices are unknown, so the stricter case is no permit. **Fix:** a cautious course (as at Logan): don't count on one, and finish within the repair permit's period.
10. **Septic: 43.4.O.4 (one system per dwelling unless permitted for more) was missing.** It bears on a second rental unit. **Fix:** added.
11. **Septic: the fee sentence.**
    - The request to "move this forward January 1" is only in the November agenda, but the sentence gave it to both agendas.
    - "These fees" assumed the restructure is of the application's fees; the agendas say only "OWTS fee restructure" and "Fee restructure".
    - The August 25 agenda was omitted.
    - **Fix:** reworded with each point attributed to its own agenda.
12. **Septic: 25-10-113(3)'s starting point was dropped.** The thirty days run "after the penalty assessment is issued", on a request for a hearing. **Fix:** added.

The citation lines are updated to match: the 43.4 sections added, June 23 with its source, the May page note, the guide and Tourism Panel lines marked "not stated in the body", and 25-10-105(1) added.

## The drafter's questions
1. **Regulation 43's text while the county's version is unposted.** It is right only as the state's minimums, with the county's regulation named as governing and possibly stricter (finding 1).
   - The access and reporting course holds in the stricter case. 43.4.D.1 already puts the full access duty on the occupant, and a county can't relax it.
   - A county that took Appendix A choices could add maintenance schedules or proof (43.14.C), licensing (43.4.K) or transfer inspections (43.4.L). None of these changes what the lease should let in or require the tenant to report.
   - The fixed intro names the first two as examples. The penalty paragraph already covers a willful failure to submit proof.
2. **Item 3, "or that the soils do meet the criteria in the design regulation 4".** The body's "soil conditions the form describes by reference to the design regulation" holds. It doesn't guess "do not", and the condition isn't dropped. No change.
3. **The fee sentence and 25-10-107, read whole.**
   - Subsections (1) and (2) cap local permit and soil-evaluation fees at cost and give a fee statement on request. Subsections (3) and (4) are repealed; (4) set the repeal for July 1, 2026 (editor's note).
   - 43.4.B.5.b still points to the 25-10-107(3) surcharge "until replaced by a fee(s) becoming effective in Regulation 102". Regulation 102 isn't in the corpus.
   - So the $23 to $37 figure stays attributed to the agendas, not stated as law (finding 11).
4. **The Tourism Panel sentence on an undated application.** Removed from the body (finding 3). Nothing in "Lodging Tax is 2% of this" is worth stating: Lamar's combined rate in the form (8.9%) differs from the workbook (6.9%), and Lamar is its own unit.
5. **Place status: keep HAS_RULES.**
   - In `places-CO.csv`, COULD_NOT_CHECK is used only where no text could be saved: Castle Rock, Morgan, Windsor, Fountain, Otero, Las Animas, Rio Grande, Johnstown, Moffat and Edgewater.
   - Units with rules found but a main document unread are HAS_RULES with "PARTIAL" in `searched`: Douglas County (zoning resolution not saved) and Parker (Municode refused).
   - Rule 2 of `docs/local-law.md` ("A link that 404s is recorded the same way") is met. Prowers' `searched` names the 404 under "Not read", and `next_step` records COULD_NOT_CHECK for the zoning subjects (household, ADUs, short-term rentals, manufactured homes, RVs, right to farm).

## Closing test (after this round's fixes)
- **`edu-lodging-tax-prowers-county`: can close in round 2 if that round is clean.**
  - Every rule now rests on DR 1003 (July 2026), the dated rate workbook and statutes read whole.
  - Later amendments are ruled out until the next editions; both are updated January 1 and July 1.
  - It waits only on a clean round 2 and the rule 80 read. Recheck the January 2027 DR 1003 and workbook on the next pass. If the row closes on or after January 1, 2027, read the January editions first.
- **`edu-septic-prowers-county`: can't close.** It waits on four things:
  - the Board of Health's adopted regulation with its Appendix A choices and its effective date (local changes can't be ruled out, and 43.4.A.1.a makes that regulation govern);
  - the adopted OWTS fee schedule from January 1, 2027 (the December 15, 2026 meeting is next);
  - a dated application form, since the application bullet and fee figures rest on an undated scan;
  - a signed or approved record of final adoption beyond the hearing line.

  Even with the application and fee bullets cut, the Regulation 43 minimums alone don't meet the test while the governing county regulation is unread.

## Last-edited passages (for the rule 80 read)
- **Lodging body:** the first paragraph, now without the Tourism Panel sentence.
- **Lodging notes:**
  - the funding-application metadata parenthesis;
  - the sentence beginning "Check round 1 took the panel's purpose out of the body", with the DR 1003 boundary remark.
- **Septic body:**
  - the intro from "and the minutes record it as approved" to "before you rely on them";
  - the Upkeep bullet's 43.4.O.2.a sentence;
  - in Permits and repairs, the emergency-use cautious course, the 43.4.B.8 sentence and the 43.4.O.4 sentence;
  - in Access, the purposes after "reasonable notice";
  - in The county's application, "(if certified)";
  - the Fees bullet's second sentence;
  - the penalty paragraph's appeal clause.
- **Septic notes:**
  - "check round 1 added 43.4.A.1.a ...";
  - the one-page May scan;
  - the June 23 date;
  - the application's page 2 quote;
  - the permitting guide passage;
  - "as minimums that the county's regulation governs over".
- **Citation lines:**
  - `edu-lodging-tax-prowers-county` (Tourism Panel line notes);
  - `edu-septic-prowers-county`: the Regulation 43 line's section list, the minutes line's citation and notes, the permitting guide line's notes, and the C.R.S. line (25-10-105(1)).

## Apply script
`/tmp/claude-1000/s/073765674145/scratchpad/pw2/tools/apply-prowers-county-r1.py`. Usage: `python3 -I apply-prowers-county-r1.py [--dry-run] [--root REPO_ROOT]` (default root: the live repo).

What it edits and refuses:
- It edits only the two rows' `bodyText` and `notes` by id, and 6 Prowers citation lines.
- It refuses old text not found exactly once in the named field or line, changes to any other field or row, a changed row or line count, a changed CR count and unrecognized arguments.
- It never touches `verification_status`, `last_checked` or `places-CO.csv`.
- It keeps LF in `local-clauses-CO.csv` and CRLF in `citations-local-CO.csv`.
- It re-reads both files just before writing and starts over if another session changed them.

How it was tested, on a scratch copy (live local-clauses, citations, places, topics and subjects, plus `check-local.py`):
- the dry run listed 24 edits;
- the real run applied them, and `check-local: OK` passed;
- a second run refused ("old text found 0 times");
- other rows were identical field for field, non-Prowers citation lines were identical byte for byte, and CR counts were unchanged;
- `--bogus` was refused;
- a dry run against the live files passes.
