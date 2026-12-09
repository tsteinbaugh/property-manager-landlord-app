# Independent check, round 2 (SOP rule 80): 5 Eagle County rows, 2026-12-09

Checker: a fresh agent that drafted and checked none of these rows before. Read only from disk: nothing fetched, no Chrome, no git writes, no repo CSV edited. Rows (all NEEDS_REVIEW, inactive, jurisdiction 08037): `edu-accessory-dwelling-eagle-county`, `edu-household-definition-eagle-county`, `edu-deed-restricted-rentals-eagle-county`, `edu-septic-eagle-county` (round 1 applied) and `edu-floodplain-permit-lease-notice-eagle-county` (first check). Their 34 citation lines (`citations-local-CO.csv` lines 2069-2102). Eagle's 3 VERIFIED rows were not touched.

Sources:
- `~/local-corpus-build/CO/eagle-county/chrome-2026-12-08/`: all 16 extracts and the search CSV re-hashed against `SOURCES.txt`, including the two added 2026-12-09 (`lur-3-350-floodplain-extracts.txt` 6946628c..., `newlur-floodplain-search.txt` 3ec5748e...): all match. Read whole. The 2019 Article 3 PDF (`raw/Article-3---Zone-Districts-Final.pdf`) checked against `MANIFEST.sha256` (OK) and its text's N.6 (line 4649) compared: same words as the current extract.
- 2026 C.R.S. (`_state/statutes/`): 29-20-111 whole, 29-35-402(21), 30-28-124 (1)(a)-(e), 38-12-506 whole, 38-12-801 (nothing in it bars a flood notice or touches it).
- Parent rows (joined library, `scratchpad/eagle-r2/lib.csv`): `edu-no-flood-disclosure-rule-co` (VERIFIED; "Colorado does not require you to tell a residential tenant anything about flood risk"; "Keep it factual and do not guarantee that the property will not flood"; "Your city or county may require more than the state does"), and the VERIFIED local flood rows of Boulder (`edu-floodplain-sign-warning-boulder`, REQUIRED/CONDITIONAL) and Wheat Ridge (`edu-flood-hazard-lease-disclosure-wheat-ridge`, CONDITIONAL/REQUIRED) for comparison.
- **Quote check:** my own script (`/tmp/claude-1000/s/247620952700/scratchpad/eagle-r2/tools/qc.py`, `python3 -I`, CSV, negatives file and sources as arguments; case, punctuation, ligatures and spacing normalized): every double-quoted passage in the 5 titles and bodies found (12 of 12), before and after the edits below; every single-quoted source phrase in the notes found, the unfound ones being the rows' own words ('where requested', 'No paid stays', 'among other events', 'exceptions the regulation lists', 'for the courts', 'counties included', 'home rule cities included', 'Exception due to local rule') and one elision ('use ... in violation of', 7-100.B.1's "develop, alter or use any building, structure, or land ... in violation of"). 16 planted near-miss negatives, all missing: "the terms of the permit may require notice ...", "... in the purchase contract or deed", "must be disclosed to the tenant in the lease", "dated January 9, 2025", "500 year floodplain", "expire three years", "will be destroyed", "(less than 30 days)" in 3-310.A.3, 200 square feet, five persons, "fourteen (14) days" in the 30-day definition, "true and complete", "three-month intervals", "within twenty days of signing", "$100" as the LUR minimum, and the control. (A first negative, "certifying that such information is true and correct", was found: it is a true prefix of 5.1, so it was a bad negative, replaced.)
- **Team-notes scan** of titles and bodies (Chrome, PDF, research, lead, read, saved, SOP, rule numbers, checker, drafter, statuses, row, corpus, OCR, fetch, searched, enCodePlus, secid, Claude, Taylor, extract, unread): only two landlord-directed "read" ("read it before setting rent", "read its terms"). ASCII throughout.
- **Parse check:** `local-clauses-CO.csv` 529 records when run, 20 fields each, LF, round-trips through Python's csv writer byte for byte before and after the edits; `citations-local-CO.csv` 2,102 lines, CRLF throughout, every line 10 fields (no citation edit).

**Result: 0 serious, 5 minor (deed-restricted 1, floodplain 4), 2 notes edits, no citation edits. The ADU, household and septic rows are clean, round 1's edits on them read correctly.**

## The floodplain row (first check)

- **3-350.N.6's exact condition.** "in the event that a permit issued under these Floodplain Regulations allows a structure to be located in a floodplain, the terms of the permit shall require notice that the structure is being located in a floodplain and must be disclosed to the purchaser or lessee in the purchase contract, deed or lease." The body quotes it exactly (with "the floodplain regulations" for "these Floodplain Regulations" outside the quotation). Two things in the "When it applies" bullet are narrower than N.6, and narrowing here can mislead: "a floodplain development permit" for N.6's "a permit issued under these Floodplain Regulations" (the floodplain development permit is the usual one, N, but N.6 isn't limited to it; O's variances weren't saved), and "and then as the permit's terms require", which tells a landlord whose permit omits the term that there is no duty, while N.6's "must be disclosed" can be read as a duty of its own. Minor findings 1 and 2.
- **REQUIRED/CONDITIONAL and "in the lease itself".** Upheld. Under rule 56 the test is whether the law requires the text in the lease itself; N.6 has the permit require disclosure "to the purchaser or lessee in the purchase contract, deed or lease", and of those three only the lease reaches a lessee, so for a tenant the lease is the natural reading and the cautious one. CONDITIONAL on a permit allowing a structure in a floodplain. Not wider than N.6: the row states the duty runs through the permit's terms. The Boulder (REQUIRED/CONDITIONAL) and Wheat Ridge (CONDITIONAL/REQUIRED) rows tag their lease or sign duties the same way, in either order (observation, no edit).
- **For the courts.** A later owner and a permit from before the section: both properly left to the courts. "before these regulations" is loose (the Land Use Regulations as a whole are older than 3-350, whose heading carries "orig. 01/04/05"); minor finding 2 makes it "before this section (dated January 4, 2005)" and adds the omitted-term case.
- **Cautious course (a plain lease statement for any rental in the FO zone district).** Sound and not overreaching: an accurate voluntary disclosure is what the VERIFIED parent row already recommends, it invites no void term (38-12-801(3) lists none like it), and it costs the landlord nothing. But as written it has the landlord state "that the home is located in a floodplain" whenever "any part of your rental" is in the district, which is untrue where only part of the lot is (3-350.A treats only "the part ... lying within the district"), or where a site study put the site outside the floodway and fringe (F.7.c). Minor finding 3.
- **"Don't promise it won't flood."** Rests fairly on 3-350.B ("Floods of greater magnitude may occur"; areas outside the district not implied to be "free from flooding") and matches the parent row's advice. Upheld.
- **New floodplain regulations from June 1, 2027.** The body says only that the new regulations point to separate Floodplain Management and Flood Damage Prevention Regulations (Chapter 7's definition of Floodplain, quoted in the search extract) and that 1.3.2.4 repeals the current regulations; it states nothing of the separate document's content (heading only, 52 characters), and its cautious course (keep the notice for a home under a permit that requires it) is sound. Citation line 2100 is LEAD, right. Upheld. "Check those regulations for whether they keep this notice" is advice to the landlord, not a research limit stated as fact.
- **Reused territory and penalty wording.** The 1.11 and 5-240.H.1 sentences match the ch. 1 and 5-240 extracts and the other Eagle rows; the PUD-approval clause of 1.3.1.2 is rightly dropped (nothing here turns on developing under a PUD). The penalty paragraph matches the ADU row word for word and is right against 1.14.01, 7-100.B.1, 7-120, 7-130, 7-140.A, C and 30-28-124(1)(a), (d), (3)(a). But on this row it is the only penalty text, and N.6's duty is carried by a permit term, so whether leaving the notice out of a lease is "use ... in violation of" the regulations (7-100.B.1; 1.14.01(2)) is open, as the notes say; the body should say so rather than leave the reader to assume it. Minor finding 4.
- **Citations.** Lines 2097-2102 cover every section the body cites; 38-12-801 is in the notes only (not cited in the body), fine. No edit.
- **Notes** agree with the body and sources (N.6 matches the 2019 PDF word for word, checked; B's three sentences are in the extract; the search record). The proposed "Exception due to local rule" flag on `edu-no-flood-disclosure-rule-co` marks a sentence stating silence ("Colorado does not require you to tell ..."), so it passes the flag test; with the edits below its wording still fits.

## Rows

### edu-floodplain-permit-lease-notice-eagle-county: MINOR (4), notes

**Minor 1 (which permit; a permit without the term).** Replace (bodyText):
> - **When it applies.** Only to a structure that a floodplain development permit issued under these regulations allows to be located in a floodplain, and then as the permit's terms require.

with:
> - **When it applies.** To a structure that a permit issued under the county's floodplain regulations, such as a floodplain development permit, allows to be located in a floodplain; the regulations say the permit's terms shall require the notice.

**Minor 2 (the points for the courts).** Replace (bodyText):
> Whether the duty reaches an owner who bought the home after the permit was issued, or a home built under a permit issued before these regulations, is for the courts.

with:
> Whether the duty reaches an owner who bought the home after the permit was issued, a home built under a permit issued before this section (dated January 4, 2005), or a home whose permit leaves the notice out, is for the courts.

**Minor 3 (the cautious statement must be true).** Replace (bodyText):
> is to put a plain statement in the lease that the home is located in a floodplain, whether or not you've found a permit.

with:
> is to put a plain, accurate statement in the lease that the home, or the part of the property that is in the district, is located in a floodplain, whether or not you've found a permit.

**Minor 4 (penalties' reach).** Replace (bodyText):
> Colorado's entry on flood disclosure explains that state law requires none;

with (a new paragraph after the penalty paragraph):
> Whether leaving a required notice out of a lease is itself a violation these penalties reach is for the courts; either way, give the notice.
>
> Colorado's entry on flood disclosure explains that state law requires none;

**Notes.** Replace:
> Drafted 2026-12-09 by Claude Code from the Chrome text; NEEDS_REVIEW, inactive, for the check rounds.

with the same sentence followed by:
> Check round 2 (check-eagle-county-2026-12-09-r2.md): N.6 says 'a permit issued under these Floodplain Regulations', not only a floodplain development permit, and its 'shall require' and 'must be disclosed' leave open whether a permit that omits the term ends the duty, so 'When it applies' no longer says 'Only' or 'and then as the permit's terms require', and a permit leaving the notice out joins the points for the courts; 'before these regulations' made 'before this section (dated January 4, 2005)' (orig. 01/04/05); the cautious course says 'plain, accurate' and covers a property only partly in the district (3-350.A; F.7 can find a site outside the floodway and fringe); the penalty paragraph's reach to a missing lease notice stated for the courts (7-100.B.1, 1.14.01(2)).

Checked and right: A (unincorporated area; part of a parcel), B, D (SFHA, "formerly referred to as the "100 year floodplain"", FIS dated January 9, 2026, am 01/09/26; D.1.c studies with CWCB concurrence summarized as "further studies the county approves"; D.3 public inspection), N (permit before construction or development), N.2.g-h, N.3, N.7, the new 1.3.2.4 and the Chapter 7 definition, the title.

### edu-deed-restricted-rentals-eagle-county: MINOR (1), notes

**Minor (round 1's insertion reads as garbled).** "is recorded with the county clerk and recorder, a rental unit's in favor of ..., and may add to these rules" has no verb for "a rental unit's", so it reads as a list. Same claim, rebuilt. Replace (bodyText):
> Every such deed restriction is recorded with the county clerk and recorder, a rental unit's in favor of the Eagle County Housing and Development Authority (ECHDA) or another agency such as the Colorado Housing and Finance Authority, and may add to these rules, so read it before setting rent or choosing a tenant (Affordable Housing Guidelines sections 1.03, 4.02, 4.04, 6.01).

with:
> Every such deed restriction is recorded with the county clerk and recorder and may add to these rules, so read it before setting rent or choosing a tenant; a rental unit's restriction is in favor of the Eagle County Housing and Development Authority (ECHDA) or another agency such as the Colorado Housing and Finance Authority (Affordable Housing Guidelines sections 1.03, 4.02, 4.04, 6.01).

**Notes.** Replace:
> 'in favor of' rests on 4.02 and 4.04 (rental housing), so it is said of a rental unit's restriction.

with:
> 'in favor of' rests on 4.02 and 4.04 (rental housing), so it is said of a rental unit's restriction; check round 2 moved it to its own clause after 'read it before setting rent or choosing a tenant' (wording only, same claim).

Checked and right (round 1's edits included): the title's "No Rentals Under 30 Days"; "No paid stays of less than 30 days" against the Short Term Rental definition; 5.1's "to the best of the Owner's knowledge and belief"; the for-sale bullet against 4.1.1 and 4.1.4 ("sole discretion", "clear and convincing evidence", written evidence "prior to the Owner leaving", one year plus at most one, the lesser-of rent cap, application approval, lease copy) and the listed-for-sale paragraph, no longer "only"; 3.2.1 quote; Table 8.2 ($2,601, $3,122 at 100%); 4.0.1 a, c, d with "for example"; 4.0.1.2.b; 4.0.5; 4.1.5; 5.0 quote; the reused rent-control paragraph.

### edu-accessory-dwelling-eagle-county: OK

Round 1's two edits read correctly: "where requested" follows 3-310.A.1's "may also be allowed" on "specific request at the time of subdivision application"; the main-home doubt is stated for the courts with a cautious course (neither home under 14 days) that invites no void term. Checked and right: 3-310.A.1-3, 6, 7 (quote), Table 3-300's row and note 3, 2-110 (quote; "and" kept), Caretaker, the occupancy call for the courts with its cautious course; the new 2.1.6.1.A, B.1, E (exceptions incl. "In a floodway or 100-year floodplain"), the definition and 2.1.7.3 "[Reserved]"; 4.0.6; 29-35-402(21)(b) ("population of forty thousand or more, as reported in the most recent decennial census, and within a metropolitan planning organization"); the household estimates hedged as "doesn't appear to reach"; the penalty paragraph.

### edu-household-definition-eagle-county: OK

Round 1's title and "whether or not the people are related" read correctly and match the body. Checked and right: the Family quotes, Dwelling Unit, Housekeeping Unit (the one-year lease quote exact; "usually are, but need not be" related; the garbled tail left out), Multi-Housekeeping-Unit Dwelling Unit (five bedrooms, adults no more than bedrooms), Table 3-300 (FH N; RMF, RSM, RSL L), 3-310.Z, 29-20-111(3), (4) (re-read: "home rule or statutory county"; (3)(a), (b)), both limits for the courts with the cautious course, the new definitions sentence, the penalty paragraph.

### edu-septic-eagle-county: OK

Round 1's three edits read correctly: 14.D.2's "Unless otherwise required as a condition of approval or set forth in an operating permit" as "unless its approval or operating permit provides otherwise"; 4.O.3.a's second condition; "among other events" before the OAR list. Checked and right: 1.B, 2.D.1 (quote; towns included), 4.A.1, 14.A (quote) with 38-12-506 (re-read: single-family, no subsidy, good faith, separate signed writing, adequate consideration, requisite skills, (3) health or safety), 14.B, 14.D.2.b(3), 14.D.5, 4.M.1-2, 4.O.5, 6, 8, 4.P, 4.L.1, 2.a-b, 12.b, 4.Q. Observation, no edit: the title's "Unless a Contract Assigns It" is the county's rule (14.A also allows a third party), and the body's 38-12-506 bullet and "A clause in the lease isn't enough" keep it from inviting a lease-term assignment.

## Citations

All 34 lines (2069-2102) checked against the bodies: every section a body cites has a line, READ where an extract or the saved C.R.S. holds it; the two LEAD lines (OWTS §§ 3, 5-13, 15-16; the separate floodplain regulations) right as LEAD. No edit.

## Apply

`/tmp/claude-1000/s/247620952700/scratchpad/eagle-r2/tools/apply_r2.py IN_DIR OUT_DIR [--dry-run]` (`python3 -I`; IN_DIR = OUT_DIR edits in place, written through a temp file and rename). It reads `local-clauses-CO.csv` and `citations-local-CO.csv` as they are when run (so rows appended meanwhile by another agent are kept), refuses unless each old text occurs exactly once in its own field of its own row and exactly once across all fields of the 5 rows, checks 20 fields on every record and the byte-for-byte csv round trip (LF, no CR) before and after, that only the deed-restricted and floodplain rows' bodyText and notes change, and that the citations file is CRLF with 10 fields on every line; it writes the citations file unchanged. Run on the files as of this check into a scratch folder: 7 edits on 2 rows OK; the quote check on the output still finds 12 of 12.

## Log notes (not findings)

- After the edits, round 3 (if run) should read the floodplain row's four new passages against N.6, 3-350.A and F.7, and 7-100.B.1.
- The floodplain row's future local lease clause (log) would need the property fact to start blank and the clause text to say "the home, or part of the property" as the cautious course now does.
