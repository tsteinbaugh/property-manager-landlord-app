# Check round 2: Prowers County (GEOID 08099), 2026-12-10

Independent checker, round 2 of at most 3 (SOP rule 80). Rows: `edu-lodging-tax-prowers-county` and `edu-septic-prowers-county` (both NEEDS_REVIEW, inactive, ADDS), as they stand after round 1's fixes, and their 16 citation lines (4216 to 4231).

Sources read fresh, with my own tools:
- **The corpus** `~/local-corpus-build/CO/prowers-county/` (`sha256sum -c MANIFEST.sha256` passes; the as-fetched SHA-256 in `SOURCES.txt` matches the 10 PDFs the rows rest on).
- **Page images**, read and deleted:
  - the May 26, 2026 minutes, page 1;
  - the June 2026 minutes, page 1, with its handwritten date zoomed at 400 dpi;
  - the July 28, 2026 minutes' header and item 1;
  - both pages of the OWTS application.
- **The state's lodging sources:** the DR 1003 transcript and the July-December 2026 rate workbook (`~/local-corpus-build/CO/county-lodging-2026-12-02/`, both SHA-256 matching its `SOURCES.txt`; the workbook read from its XML, sheets 1 and 2).
- **Regulation 43 as saved:** 43.4.A to D, K, L, O, Q and 43.14 read whole.
- **The 2026 C.R.S., read as whole sections:**
  - 30-11-107.5;
  - 39-26-102(11) and 39-26-704;
  - 25-10-103(12), 25-10-104, 25-10-105, 25-10-107 and 25-10-113;
  - 38-12-506;
  - 29-2-116 and 29-2-201 to -203, for the lodging tax's collection.

**Result: 3 findings, all minor, none serious.** All are in the septic row; the lodging row has none.
- **Clean by the test asked:** yes. No finding changes what a row tells a landlord; the three fixes make wording match the source exactly.
- **The fixes:** `pw3/tools/apply-prowers-county-r2.py` makes 3 body edits and adds 1 notes sentence, all in the septic row. No citation line changes.

## 1. Round 1's changes, against their sources
Each passage round 1 changed was read against its source.

**Lodging:**
- **Body:** the Tourism Panel sentence is gone. The first paragraph now rests only on DR 1003 (July 2026) and 30-11-107.5(1).
- **Notes:**
  - The funding application's metadata dates match `pdfinfo`: CreationDate February 23, 2026 and ModDate April 30, 2026. The form prints no date.
  - The DR 1003 remark is right. Prowers' boundary reads "Prowers County limits", with no town omitted. Logan's reads "(Sterling omitted)". The transcript's city lodging table lists only Boulder- and Weld-area rows.

**Septic intro:**
- **The hearing:** the May 26 page image reads "2. Public Hearing re Reg 43 adoption, opened 8:23, no comments offered, closed 8:27, approved", with Commissioners Cook, Harmon and Stagner attending. The May scan is one page; the OCR of the other months has two pages each.
- **The June 23 date holds:**
  - On the June scan, "May 26" is struck, and the handwritten date is "June 2?": the last digit reads as 3 or 4 even at 400 dpi.
  - The July 28 page image reads "1. Approval of June 23, 2026 meeting minutes".
  - May 26, June 23 and July 28, 2026 are all Tuesdays; June 24 would be a Wednesday.
- **43.4.A.1.a, A.2.a, K.1, 14.C and C.R.S. 25-10-105(1):** "governs ... may add to it" is supported. 25-10-105(1) makes local rules "govern all aspects of the location, design, construction, performance, alteration, installation, and use". 43.4.K.1 and 43.14.C are "may adopt" powers, and the body gives them as examples.
- **43.4.A.3.d and e:** subsection d is right. Subsection e is slightly off (finding M1).

**Septic, the rest of round 1's changes:**
- **Upkeep:** the 43.4.O.2.a sentence matches the source, including "failed" and "public health and/or safety concern".
- **Permits and repairs:**
  - **The emergency use permit:** the cautious course holds. 43.4.B.7.b says the agency "may issue" one. The extension wording just before it drops a "may" (finding M2).
  - **43.4.B.8's second sentence** matches the source.
  - **43.4.O.4** matches the source.
- **Access:** the 43.4.D.1 purposes match the source. They are inspecting and enforcing the regulations and permit terms, investigating and responding to complaints, determining whether an operating system complies, and inspecting and testing in evaluating an application.
- **The application:** "(if certified)" matches page 2's image: "This permit allows the Landowner (if certified) or Licensed OWTS Contractor to begin construction on the system."
- **Fees:**
  - **Correct:** each agenda's restructure item. August 25 has "Discuss OWTS fee restructure". October 20 and November 24 have "Fee restructure further discussion". Only November has "Request approval to move this forward January 1."
  - **Too wide:** the $23 to $37 line is still credited to all three agendas (finding M3).
- **Penalty paragraph:** the 25-10-113(3) appeal clause matches: "filed within thirty days after the penalty assessment is issued".
- **Notes and citation lines:** round 1's additions match their sources. These are the Regulation 43 section list, the one-page May scan, June 23 with its source, page 2's quote, the permitting guide passage (found in `derived/permitting-guide.raw.txt`) and 25-10-105(1).

**The stricter case** (a county regulation stricter than Regulation 43):
- **Every cautious course holds.** The intro tells the landlord to get the county's regulation before relying on the minimums, and the county can't relax them (43.4.A.2.a).
- **The access course** already gives the occupant the full 43.4.D.1 duty.
- **The emergency-permit course** assumes no permit.
- **38-12-506** is stricter than 43.14.A's "contractually assigned to a tenant", and the body applies it.

## 2. Last full pass over the lodging row
Every sentence was checked against DR 1003 (July 2026), the rate workbook and statutes read whole.

- **"Prowers County levies a county lodging tax of 2 percent", and the boundary:** DR 1003, CLD table, transcript line 48: "Prowers County | Prowers County limits | 2% | -".
- **The carve-out:** 30-11-107.5(1): "except that the tax does not apply within any municipality levying a lodging tax". The body matches it word for word.
- **Who pays it in:**
  - 30-11-107.5(2)(c): "Any person or entity providing rooms or accommodations ... is liable and responsible ... and shall quarterly, unless otherwise provided by law, make a return to the executive director of the department of revenue".
  - (2)(a): collected under part 2 of article 2 of title 29.
  - DR 1003: "CLD tax is remitted quarterly on the DR 1485, 'County Lodging Tax Return.'"
- **Rates:** workbook sheets 1 and 2 agree. "UNINCORPORATED | 170206 | PROWERS | 3.9 | State 2.9 | County 1".
- **Ordinary leases:**
  - 39-26-102(11)'s list of places matches the body word for word, ending "trailer court and park".
  - 39-26-704(3)(a): a natural person who is a permanent resident with a written agreement for "a period of at least thirty consecutive days during the calendar year or preceding year".
  - 704(3)(b): from January 1, 2021, the local exemption applies to any occupant, for a local sales or use tax "based on the sales or use tax levied by the state". The exception is "unless the local government ... expressly subjects such sale ... at the time of adoption of its initial sales or use tax ordinance or resolution or subsequent amendment". The body keeps "if a natural person" on the state tax only, as (a) and (b) do.
  - **The 30-day exemption and its definition:** "permanent resident" has no definition in titles 29, 30 or 39 (searched). The exemption's own test is the written agreement of at least thirty consecutive days, and the body states that test.
  - **The open question:** "Whether a lodging tax under C.R.S. 30-11-107.5 carries the same exemption isn't settled by the statutes' text" holds. 29-2-201(8)(a) counts the county lodging tax as a "sales or use tax", but only "As used in this part 2" (collection and administration). 30-11-107.5 itself has no 30-day rule. The cautious course stands in either reading. (This is VERIFIED wording shared with Logan, Alamosa and others; noted only, no finding.)
- **Short stays:** the sales tax license and the state and county taxes plus the county lodging tax, remitted through the Department of Revenue, fit 30-11-107.5(2) and DR 1003. The platform confirmation fits 29-2-116(2)(c)'s "confirmation that the marketplace facilitator is responsible for remitting tax". Logan's pointer to a county short-term rental entry is rightly dropped, since none exists.
- **Quotes:** the body's one quote, "Prowers County limits", and all six single-quoted note passages are found in their sources (`pw3/tools/quotecheck.py`, letters and digits only). The two septic "misses" are artifacts of the script's quote matching, not real misses: the apostrophes around 'May 26', and a note citing the body's own wording.
- **Planted near-misses:** all 18 are absent from the corpus, statutes, Regulation 43 and DR 1003. They include:
  - "Prowers County limits (Lamar omitted)" and "Prowers County | Prowers County limits | 3%";
  - "except that the tax applies within any municipality";
  - "at least thirty days during";
  - "The owner may be responsible", "... OWTS may permit" and "take samples, and repair";
  - "a knowing or material variation" and "Falsifies and maintains";
  - "within three business days" and "within sixty days after the penalty assessment";
  - "up to one hundred dollars", "Landowner (if licensed)", "within ten feet" and "$150.00";
  - "Approval of June 24, 2026" and "from $23 to $73".
- **Nothing rests on an undated page:**
  - The body cites only DR 1003 (July 2026), the July-December 2026 workbook and the C.R.S.
  - The undated funding application and sales tax sheet appear only in the notes, and their citation lines (4219, 4220) say they aren't stated in the body.
  - The two LEAD lines (4221, 4222) carry nothing into the body.
- **Title and group:** the same as Logan's VERIFIED row. "Sales Tax on Stays Under 30 Days" is within 39-26-704(3).

**The lodging row can be VERIFIED after this round: yes.**
- Round 2 has no finding on it, every rule rests on dated state publications and statutes read whole, and its last-edited passages are read above.
- What remains is Claude Code's rule 80 read of the two passages round 1 edited, and the 5-rule spot-check at close.
- If it closes on or after January 1, 2027, read the January 2027 DR 1003 and rate workbook first (both are updated January 1 and July 1).

## 3. Spot-check, five high-stakes rules (quoted against their sources)
1. **Lodging rate and boundary:** DR 1003, July 2026, line 48: "Prowers County | Prowers County limits | 2% | -". Matches.
2. **Municipal carve-out:** C.R.S. 30-11-107.5(1): "except that the tax does not apply within any municipality levying a lodging tax". Matches.
3. **The 30-day written agreement exemption:** C.R.S. 39-26-704(3)(a): "a written agreement for occupancy of a room or accommodations for a period of at least thirty consecutive days during the calendar year or preceding year". (3)(b) has the same test for local taxes from January 1, 2021. Matches.
4. **Septic upkeep:** Regulation 43, 43.14.A: "The owner must be responsible for maintenance of an OWTS unless the responsibility has been contractually assigned to a tenant or a third party or a public, quasi-public, or political subdivision." This is quoted exactly, and the body keeps 38-12-506's limits (single-family, no subsidy, a signed writing separate from the lease, adequate consideration, the tenant's skills, never endangering health or safety). Matches.
5. **Repair permit deadline and penalty:**
   - 43.4.B.7.a: "within two business days after receiving notice from the local public health agency".
   - C.R.S. 25-10-113(2): "a penalty of up to fifty dollars for each day of violation".
   - 25-10-113(3): "within thirty days after the penalty assessment is issued".

   All match.

## Findings (all minor)
- **M1. Septic intro, 43.4.A.3.e** (a round 1 passage).
  - **The body says:** the regulation "takes effect 45 days after final adoption unless the ... Division tells the board ... that it, or part of it, isn't as stringent as the ... Act and Regulation 43".
  - **The source says:** "not as stringent as the OWTS Act or with this regulation", so it is "or", not "and". Only "portions ... determined by the Division not to be in compliance" don't take effect, and "Until the Division makes this determination, this regulation controls the unapproved portions".
  - So the body is wider: a Division objection to one part reads as stopping the whole regulation. It also joins the two tests with "and".
  - **Fix:** "takes effect 45 days after final adoption, except any part of it that the state's Water Quality Control Division tells the board before then isn't as stringent as the state's On-site Wastewater Treatment System Act or Regulation 43; Regulation 43 controls such a part until the Division finds the board's revision complies".
- **M2. Septic, Permits and repairs, 43.4.B.7.b.**
  - **The body says:** "for no longer than the repair permit's period, extended for good cause if ...". That reads as an automatic extension.
  - **The source says:** "Such an emergency use permit may be extended, for good cause shown".
  - **Fix:** "which may be extended for good cause shown if ...". The cautious course after it is unchanged.
- **M3. Septic, Fees** (a round 1 passage).
  - **The body says:** the "agendas" (all three) say the state raised its fee from $23 to $37.
  - **The source says:** the line "State increased their fee (what we pay them) from $23 to $37 effective January 1, 2027 for OWTS" is in the October 20 and November 24 agendas only. August 25 has only "Discuss OWTS fee restructure".
  - **Fix:** "and the October and November agendas say the state raised ...".

The septic notes get one sentence recording these three fixes. Its two single-quoted passages are from 43.4.B.7.b and the August agenda.

## 4. What the septic row waits on (confirmed)
It can't close. I searched the whole corpus for "Reg 43", "Regulation 43" and Appendix A. The only hits are the March, April and May 2026 minutes, and nothing on pcphe.org or prowersco.gov as saved posts more. Round 1's four conditions stand:
1. **The adopted regulation:** the Board of Health's adopted OWTS regulation, with its Appendix A choices and effective date. 43.4.A.1.a and C.R.S. 25-10-105(1) make it govern, and local changes after the hearing (43.4.A.3.d) can't be ruled out.
2. **A record of final adoption:** a signed or approved record of final adoption, beyond the hearing line "approved". Final adoption starts the 45 days under 43.4.A.3.e and 25-10-104(2).
3. **The 2027 fees:** the adopted OWTS fee schedule from January 1, 2027. The November 24 agenda asks to move the restructure forward January 1, and the next meeting is December 15, 2026.
4. **A dated application form:** the application's form IEQ-04-002-2b-C prints no date, and the application and fee bullets rest on it.

## Observations (no change asked)
- **Overlap:** the septic row covers only the county unit. Whether the Board of Health's regulation reaches Lamar and the towns is still unstated in anything posted (drafting judgment call 4). 43.4.B.11 bars a permit where public sewer is provided.
- **The 2,000-gallon line:** 43.4.A.1.a limits local-board coverage to systems of 2,000 gallons a day or less. C.R.S. 25-10-103(12) and 105(1) define and govern systems "of any size or flow". A rental home is far below 2,000 gallons a day, so the body's "governs septic systems in its jurisdiction" stands.
- **Unit status:** HAS_RULES, as round 1 recommended, with the Zoning Regulations' 404 recorded in `next_step`.

## Passages for Claude Code's rule 80 read
- **Lodging** (no round 2 edits; round 1's edits, read clean above):
  - the body's first paragraph;
  - the notes' funding-application metadata parenthesis and the sentence beginning "Check round 1 took the panel's purpose out of the body".
- **Septic, after this round's script:**
  - the intro's sentence from "The minutes don't say what local choices" to "(Regulation 43, section 43.4.A.3.d, e)" (M1), against 43.4.A.3.e;
  - Permits and repairs, from "with it the agency may issue an emergency use permit" to "(section 43.4.B.7)" (M2), against 43.4.B.7.b;
  - the Fees bullet's second sentence (M3), against the August 25, October 20 and November 24, 2026 agendas;
  - the notes' new "Check round 2 (2026-12-10)" sentence.

## Apply script
`/tmp/claude-1000/s/073765674145/scratchpad/pw3/tools/apply-prowers-county-r2.py`

Usage: `python3 -I apply-prowers-county-r2.py [--dry-run] [--root REPO_ROOT]`. The default root is the live repo.

What it edits:
- Only `edu-septic-prowers-county`, by id: 3 `bodyText` edits and 1 `notes` edit.
- No citation line; with no citation edits it doesn't write `citations-local-CO.csv`.

What it refuses:
- old text not found exactly once in the named field;
- a change to any other field or row;
- a changed row count or CR count;
- an unrecognized argument.

What it never touches: `verification_status`, `last_checked` and `places-CO.csv`. It keeps LF in `local-clauses-CO.csv`.

It re-reads the file just before writing, and starts over if another session changed it.

How it was tested, on a scratch copy (live local-clauses, citations, places, topics, subjects and `check-local.py`):
- `check-local: OK` before and after;
- the dry run listed 4 edits, and the real run applied them;
- a field-by-field comparison with the live file shows only the septic row's `bodyText` and `notes` changed, with 908 rows, 8,803 lines and 0 CRs both ways;
- the citations file is byte-identical;
- a second run refused ("old text found 0 times");
- `--bogus` was refused;
- a dry run against the live files passes.
