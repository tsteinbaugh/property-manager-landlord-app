# [Local law] Aspen city (GEOID 0803620, Pitkin County, home rule): independent check, round 2 (2026-12-10)

Checker: a fresh Claude Code agent, read-only on the repo apart from this report. Nothing was fetched from the web. Status and last_checked are not touched.

## Result
- **Findings: 0 serious, 11 minor.** The round isn't clean, so round 3 runs.
- **Round 1's edits hold, with one exception (m1):** round 1's charter correction (its m10) misread the charter. The City Clerk's certificate after the convention's certificate certifies the charter "adopted at the Special Election ... held Tuesday, June 16, 1970". The drafting wording ("adopted at the city's special election of June 16, 1970") was right and is restored.
- **Can be VERIFIED after this round's fixes and their rule 80 reads (round 3 still runs, as round 2 isn't clean):** `edu-short-term-rental-aspen` and `edu-deed-restricted-homes-aspen`.
- **The other seven wait on needs-taylor item 62,** as round 1 said (list below, with three changes item 62 needs).
- **Fixes:** 41 field edits in 9 rows (one title), 5 citation-line edits. Script: `/tmp/claude-1000/s/073765674145/scratchpad/as2/tools/apply-aspen-r2.py`.

## What was read
- The 9 `-aspen` rows (all LANDLORD_EDUCATION, NEEDS_REVIEW, inactive, ADDS, jurisdiction 0803620; LF file) and their 66 citation lines (CRLF, 10 fields).
- `docs/local-law.md` (the routine); the decision log's "Aspen city: drafting" and "Aspen city: round 1 applied"; round 1's report; needs-taylor item 62.
- Pitkin County's `edu-deed-restricted-rentals-pitkin-county` (VERIFIED) and `edu-short-term-rental-pitkin-county`.
- The Glenwood Springs round 2 and 3 and Fort Morgan round 2 reports, for the recurring faults: dropped conditions, a rule attached to the wrong chapter or person, research wording in bodies, page wording turned into rules, titles wider than the text.
- **The corpus (`~/local-corpus-build/CO/aspen/`):**
  - Ordinance No. 9, Series of 2022, whole (sections 1 to 4, 26.530.010 to .080, signatures);
  - the STR Program Guidelines (11/06/26): governing law, permit types, STR-T, cap table, permittee, non-transferability and its exceptions, waitlists, tax filing, abandonment, enforcement, revocation, penalties, business license;
  - the posted Title 12 (dc-618 = dc-671, same SHA-256), chapters 12.04, 12.06, 12.08 and 12.10, whole;
  - the RETT Exemption Application (dc-15255), exemption J and the application text;
  - the Real Estate Transfer Taxes page;
  - APCHA's 2026 Regulations: Part I sections 2 and 3, III.1.D, VII definitions 1 and 67, and Table III 2026 and 2027 with its notes;
  - the Home Rule Charter: cover, 7.2(a), certificates, last page;
  - the court's fine order and advisement;
  - the Organic Waste page and FAQ; the Recycling and Bears pages;
  - the Snow Maintenance, Drought Watch and Mandatory Irrigation Schedule pages;
  - the Stage 3 sheet, page 1 read as an image at 90 dpi (both fine tables match the transcription and the body), then deleted;
  - the non-discrimination page;
  - the Contractor Licensing and Homeowner/Builder pages, the Affidavit of Owner-Builder and the permit-exempt list;
  - the Building IQ page and the 2026 Covered Building List;
  - the lodging, sales tax and business license pages.
- **Statutes (2026 C.R.S. in `_state/statutes/`):**
  - read whole: 38-12-301; 13-10-103; 13-10-113;
  - read in place: 29-20-104(1)(e.5) and (e.7) with (e.7)(I) to (III); 31-15-401(1)(c); 38-12-505(1)(b)(IX).
  - Each row states them correctly.
- **Library clauses read:** `no-sublet-assign`, `snow-removal` and `landscaping-irrigation`. The rows describe them correctly.

## Quotes and near-misses
- **Tool:** `as2/tools/qcheck.py` compares lowercase alphanumerics, split at ellipses, against `txt/` and `ocr/`.
- **Before the fixes:** all 43 double-quoted passages in titles and bodies were found.
- **After the fixes (scratch copy):** all 43 were found. Six new positives were found too:
  - the clerk's certificate;
  - "most restrictive document will prevail";
  - "single family residential pools, hot tubs";
  - "No person shall knowingly leave or store";
  - "violations of the requirements of this section";
  - "may be extended at the direction of the Community Development Director".
- **Planted near-miss negatives, all absent (12):**
  - "within two hours of when snow stops";
  - "capitalization at four (4) percent";
  - "R-15B 21";
  - "no more than one building permit for new home construction in any two year period";
  - "rated bear resistant for 60 minutes" (wildlife-proof containers are rated at 60, the row's 90 is the wildlife-resistant figure, correctly placed);
  - "6:00 AM and 7:00 PM on the day of scheduled";
  - "$637 for a Category 2";
  - "fine of $2,500.00, one year in jail";
  - "can only irrigate on Mondays";
  - "within 72 hours after oral notice";
  - "held Monday, June 16, 1970";
  - "least restrictive document will prevail".

## Round 1's edits, checked fresh
- **Transfer tax bullet (S1): holds.**
  - Exemption J reads: "shall be based upon the capitalization at five (5) percent of the average annual rental over the entire term of the lease, including any renewal term, plus the actual consideration, other than rent, paid or to be paid. When the average annual rental cannot be determined, or at the election of the Director of Finance, the tax shall be based upon the assessed value of the property covered by the lease"; then the lease copy and the notarized statement.
  - "The buyer ... pays" matches the page's "Transfer taxes are the responsibility of the purchasing party".
  - The $100,000 exclusion is the page's 1.0 percent RETT text.
  - Not added, as it doesn't touch a lease: the page also exempts "all existing affordable deed restricted housing units" from the 1.0 percent tax.
- **12.06.050(A) bullet and the rebased flag (S2): hold, with one misplaced sentence (m6).**
  - 12.06.050(A), 12.06.040(B), 12.06.030(B), (E), (L) and 12.06.070(C) are quoted and cited correctly.
  - **Is the posted Title 12 dated, and is it current?**
    - The PDF prints no date. Its metadata gives May 31, 2013, and its history notes end at Ord. No. 13-2013. Chapter 12.05 (organics, 2023) is absent.
    - The city's Recycling page still links it as "the City's Recycling Ordinance (PDF)".
    - Ordinance No. 9, Series of 2022 makes short-term rental hosts post an indoor-storage notice that the printing doesn't have.
    - So it is a 2013 printing that is posted as current. Whether 12.06 or 12.08 changed after 2013 can't be told.
    - The row says "as the city's posted copy of Title 12 prints them (current through Ordinance No. 13-2013)" and waits on the current Title 12. That is right.
    - The proposed flag stays a proposal until the current 12.06.050(A) is read. Its notes already say it rests on the 2013 printing.
- **Deed-restricted body (m4): holds, with one dropped qualifier (m5 below).**
  - Part I 2.A and 3.B, III.1.D.1(a) to (c), VII definitions 1 ("City of Aspen Land Use Code, Chapter 26.520.070") and 67, and the 2027 Table III ($637 to $3,797) match.
  - The 38-12-301 paragraph matches 38-12-301(2), (5) and 29-20-104(1)(e.5), (e.7) read whole. It is the Pitkin row's VERIFIED wording, with "the county" made general.
  - The pointer list matches what the Pitkin row covers.
- **STR conditions and revocation (m1):** each restored item was checked against the ordinance and the Guidelines:
  - brand model and affidavit (26.530.030(B)(3)(b), (c));
  - lodge-unit owners (Guidelines: "As an alternative to the STR-LE permit ... may choose to apply for a STR-C or STR-OO permit ... Only one STR permit is allowed per unit");
  - the waitlist conditions (040(D)(6));
  - the 10 percent interest (Guidelines: "at least 10% ownership interest");
  - (D)(2) "nonrefundable";
  - the $150/unit/year license;
  - 050(A) advertising;
  - (D)(10).
  - All hold. Two conditions were still short (m3).
- **Charter dates (m10 of round 1): wrong; see m1.**
- **Round 1's other minor fixes hold:**
  - lodging "include" and the filing conflict;
  - trash title and indoor storage;
  - "non-edible" and 12.06.030(B);
  - snow "Should Keep";
  - watering "can only irrigate" and "should be scheduled";
  - discrimination nexus and the $300/90 days conflict;
  - contractor inspections clause, plumbing footnotes, cautious course and Maintenance license;
  - benchmarking "each year".

## Findings (all minor)

**m1. Penalty paragraph (4 rows), notes (8 rows) and 4 charter citation lines: the charter's adoption.**
- The charter's last page, after the convention's May 14, 1970 certificate and its notary, has the City Clerk's certificate: "I hereby certify that the above and foregoing document is the Charter adopted at the Special Election for the City of Aspen, Colorado, held Tuesday, June 16, 1970, and duly filed by me with the Secretary of State."
- Round 1 read only the convention's certificate and changed "adopted at the city's special election of June 16, 1970" to "submitted to the voters at a special election on June 16, 1970, the date it carries". Its notes added "not the election's result".
- The drafting log already had it right ("adopted at the special election of June 16, 1970 (the clerk's certificate)").
- **Fix:**
  - the body sentence restored in STR, trash, discrimination and contractor;
  - the notes' home-rule sentence says "adopted ... as the City Clerk's certificate ... says" (8 rows; the deed row has no charter note);
  - round 1's "not the election's result" corrected in the 4 rows that carry it;
  - the 4 charter citation lines read "adopted at the special election of June 16, 1970", naming the clerk's certificate.
- The decision log's round 1 entry ("the charter was submitted to the voters June 16, 1970") should be corrected at sync; this script doesn't touch the log.

**m2. STR row: "adopted under section 26.530.050(D)" is wider than the sources.**
- 26.530.050(D) adopts "the Short-term Rental Program Guidelines" (the 2022 version) and says they "may be updated, amended, and expanded from time to time by City Council Resolution".
- No resolution adopting the November 6, 2026 version was read.
- The Guidelines' own Governing Law paragraph says the code controls where they conflict.
- **Fix:** "(dated November 6, 2026; section 26.530.050(D) adopts the Guidelines and lets the Council update them by resolution, and the Guidelines say the code controls where they conflict)".

**m3. STR row: two conditions dropped.**
- **26.530.040(D)(5):** the 21 working days "may be extended at the direction of the Community Development Director". Added.
- **26.530.040(D)(10):** the last revocation ground, "or violations of the requirements of this section", was missing. Added.

**m4. STR row: the smoke, carbon monoxide and fire escape items are the checklist's, not the Guidelines'.**
- The Guidelines name the "Self-Inspection Checklist and Affidavit" and the fire escape plan, but not smoke or carbon monoxide alarms.
- Those are in the form's life safety checklist (DocumentCenter/View/14603, undated).
- **Fix:** attributed to the form. Its citation line's note says so.
- No rule in the row depends on it.

**m5. Deed-restricted row: the rent caps lost Table III's own conflict rule, and a stale drafting call.**
- The opening gives Part I 3.B's general rule: where the regulations and a deed restriction conflict, "the deed restriction prevails".
- Table III's notes say the opposite for rents: "If there is a conflict between the Regulations and the deed restriction on the rental property, the most restrictive document will prevail."
- The Pitkin row keeps both. The Aspen row, with a rent caps bullet of its own, read as if the deed restriction always wins.
- **Fix:** the rent caps bullet adds "For the rent caps, where the regulations and the deed restriction conflict, the most restrictive governs (Part VIII, Table III and its notes)."
- Notes drafting call (2) described Part IV wording the body no longer has. It is replaced.

**m6. Trash row: 12.04.100 and 12.04.110 were attached to 12.06 violations.**
- The tagging, $25 removal and lien sentence sat in the "Recycling and yard waste" bullet, after 12.06.070(C).
- 12.04.100 and 12.04.110 reach violations of "this Chapter" (12.04). Chapter 12.06's own penalty is 12.06.070(C) with 1.04.080.
- **Fix:** the sentence moves to the "Trash service" bullet as "A violation of chapter 12.04 is tagged ...". Its wording is otherwise unchanged and was checked against both sections.

**m7. Trash row: "knowingly", and the organics ban stated without attribution.**
- **12.08.060(A):** "No person shall knowingly leave or store any refuse ...". The body had "No one may leave or store". "Knowingly" is restored.
- **Organics ban:** the first sentence of the organics bullet stated the ban as the ordinance's ("Under the city's organic waste ordinance (Ordinance No. 04, Series of 2023 ...)").
  - The ordinance is unread.
  - The page says "In February 2023 Aspen City Council adopted an ordinance that prohibits organic material, such as food, from disposal as landfill trash".
  - The FAQ names "Ordinance No. 04".
  - **Fix:** "The city's Organic Waste page says the City Council adopted an ordinance in February 2023 (Ordinance No. 04, the FAQ says) that prohibits organic material ...".
  - The notes record that "Series of 2023" is inferred from the page's date. The LEAD line and item 62 keep "Ordinance No. 04, Series of 2023" as the thing to find.

**m8. Research wording in three bodies.**
- **Snow:** "the code itself isn't on the city's pages". Removed; the page's naming no section stays.
- **Benchmarking:** "The program's code (chapter 8.60) isn't on the city's pages, so its penalties and exemptions aren't stated here." It becomes "The program's penalties and exemptions are in its code, chapter 8.60." The Building IQ page links chapter 8.60 for the ordinance.
- **Trash:** "The ordinance's definition of a multifamily property isn't on the city's pages;". Removed from the body and recorded in the notes. The cautious course that followed stays.

**m9. Watering title: "No Refilling Pools or Hot Tubs" is wider than the restriction.**
- The page: "no filling or refilling of single-family residential swimming pools or hot tubs with water furnished by the City".
- The sheet: "No filling or refilling Single Family Residential pools, hot tubs".
- **Fix:** "No Refilling Single-Family Pools or Hot Tubs".
- The body already said single-family. The closing lease advice (no refilling of hot tubs and pools) is the landlord's choice, not stated as a rule, and stays.

**m10. Discrimination row: "These may be considered only in:" is wider than the page.**
- The page lists the pregnancy, parenthood and custody cases among the things the ordinance "does not apply to prohibit".
- The general housing exceptions before them (an owner or lessee limiting occupancy of their own home; the two-household owner-occupied building) aren't limited by ground, so "only" could wrongly exclude them.
- **Fix:** "The page also lists, as not prohibited, discrimination on these grounds in:".

**m11. Contractor row: "A rental home isn't one you build or remodel 'for his or her own use'" states a reading no city text gives.**
- The definition says "for his or her own use".
- Only the electrical and plumbing certifications expressly exclude rental property. The Homeowner/Builder page doesn't address rentals.
- **Fix:** "A rental home may not count as built or remodeled 'for his or her own use'". The cautious course after it is unchanged.

## Observations, no change
- **Lodge-unit owners.**
  - Ordinance No. 9's 26.530.030(B)(1) issues Classic permits "only to residential units ... the approved use of which is not a Lodge use. (Condo-hotel properties must apply for a Lodging-Exempt STR permit.)"
  - The dated Guidelines and the page let an owner of a lodge or condo-hotel unit apply for a Classic or Owner-Occupied permit instead.
  - The parenthetical reads naturally as about the property's own permit, and the Guidelines are the city's 2026 application of it. The row attributes the sentence to the Guidelines and the page and says the code controls where they conflict.
  - Re-read when the current 26.530 is.
- **Owner-Occupied nights.** The Guidelines say 120 nights "per calendar year"; 26.530.050(B) says "per year from the date of permit issuance". The row follows the code, which controls.
- **Guidelines review time.** The Guidelines' "reviewed by City staff within 15 business days of the submission date" is a staff review before notice, not a conflict with (D)(5)'s 21 working days after the notice period.
- **Currency of 26.530.** The dated Guidelines repeat the 2022 ordinance's caps (same 14 zones and figures), fees, occupancy, representative area, 48-hour inspections, two- and 24-hour response times, $500 first offense and revocation grounds. So the STR row's figures don't rest on the 2022 ordinance alone.
- **Title 12 currency:** see S2 above.

## The two rows that can close

**`edu-short-term-rental-aspen`: can be VERIFIED once m1 to m4 are applied and read.**
- Every sentence was read against Ordinance No. 9, Series of 2022 (signed, adopted June 28, 2022) and the STR Program Guidelines dated November 6, 2026.
- The subletting paragraph was read against `no-sublet-assign`.
- The penalty paragraph was read against the charter, the court's advisement (undated; the dated Guidelines give the same $2,650 and one year: "not to exceed two thousand six hundred fifty dollars ($2,650), imprisonment for up to one (1) year, or both") and 13-10-103 and 13-10-113 read whole.
- **Statements resting only on undated material, each attributed and none carrying a rule the row depends on:**
  - the proof of residence "MUST be issued to the STR permittee at the STR address" (page);
  - this cycle's renewal window (page, in parentheses);
  - the checklist's alarm items (form, after m4).
- **The current 26.530 (Municode) is a recheck item, not a blocker.**

**`edu-deed-restricted-homes-aspen`: can be VERIFIED once m5 is applied and read.**
- Every sentence rests on APCHA's 2026 Regulations (effective April 16, 2026), the dated STR Guidelines and statutes read whole.
- Nothing rests on an undated page.
- 26.470 and 26.520 stay leads.

## The other seven: what each waits on (needs-taylor item 62)

| Row | Waits on |
|---|---|
| `edu-lodging-tax-aspen` | 23.50 and 23.54 (which stays are taxed), 14.08.040 (whether long-term leasing needs the business license). The rates rest on undated pages. |
| `edu-wildlife-trash-aspen` | The current Title 12: 12.05 (Ordinance No. 04, Series of 2023) for organics, and 12.04, 12.06 and 12.08 to confirm the 2013 printing (12.06.050(A) carries the proposed flag). |
| `edu-sidewalk-snow-aspen` | The code section behind the Snow Maintenance page. |
| `edu-watering-schedule-aspen` | Chapter 25.28 or the council's May 12, 2026 action (Resolution #061, Series of 2026, for rates). |
| `edu-housing-discrimination-aspen` | The 2024 ordinance or codified chapter 15.04. |
| `edu-contractor-license-aspen` | Chapter 8.12 or Ordinance No. 1, Series of 2023 whole. |
| `edu-energy-benchmarking-aspen` | Ordinance No. 05, Series of 2022 or chapter 8.60. |

**Item 62 needs three changes (for the caller; the file is read-only here):**
1. Add **14.08 (14.08.040)** to the Municode list. Round 1 added the LEAD line, and the decision log says "14.08 is added to its list at wrap-up".
2. Widen "Title 12 (12.05, 12.08)" to **Title 12 (12.04, 12.05, 12.06, 12.08)**.
3. Make "the short-term rental temporary permit ordinance" read **"whatever ordinance or resolution added the STR Temporary permit"** (round 1's m2), and "Depends on it: closing every Aspen row but the APCHA one" read **"but the short-term rental and APCHA ones"**.

## Rule 80: passages for Claude Code to read after applying
- **Charter (m1):** the City Clerk's certificate on the charter's last page (`txt/dc-245-charter.txt`, after the notary block). Read it against the restored penalty sentence in the four rows, the notes' home-rule sentence and the four citation lines.
- **STR:**
  - the Guidelines parenthesis against 26.530.050(D) and the Guidelines' Governing Law paragraph;
  - "a time the Director may extend" against 26.530.040(D)(5);
  - the (D)(10) sentence;
  - the checklist sentence against `txt/dc-14603-str-self-inspection.txt` lines 14 to 24.
- **Deed-restricted:** the new rent caps sentence against Table III's notes ("the most restrictive document will prevail").
- **Trash:**
  - the moved 12.04.100 and 12.04.110 sentence against both sections;
  - "knowingly" against 12.08.060(A);
  - the organics sentence against the Organic Waste page ("In February 2023 Aspen City Council adopted an ordinance that prohibits organic material, such as food, from disposal as landfill trash") and the FAQ ("Ordinance No. 04").
- **Watering title** against the Drought Watch page's pool sentence.
- **Discrimination** "as not prohibited" sentence against the page's "This ordinance does not apply to prohibit the following".
- **Contractor** "may not count" sentence against the affidavit's 8.12.060(b).
- **Snow and benchmarking:** the two shortened sentences, for wording only.

## Apply script
`/tmp/claude-1000/s/073765674145/scratchpad/as2/tools/apply-aspen-r2.py` (SHA-256 fbfa365ea76f2291070e902d00950089a823b0403c49aad10cc627834dd20e75)
- **Usage:** `python3 -I /tmp/claude-1000/s/073765674145/scratchpad/as2/tools/apply-aspen-r2.py [--dry-run] [--root REPO_ROOT]`.
  - The default root is the live repo; `--root` is only for testing on a copy.
  - Any other argument is refused.
- **What it edits:**
  - the title, bodyText and notes fields of the 9 named rows, by id, with jurisdiction 0803620 checked: 41 field edits, one of them the watering title;
  - the citation and notes fields of 5 named citation lines: the 4 charter lines and the STR self-inspection line.
- **Safeguards:**
  - It refuses any old text not found exactly once in its field and record, or in its line.
  - It refuses any edit that changes another field.
  - It keeps LF in the clauses file and CRLF in the citations file.
  - Nothing is written unless every edit applies.
  - It never touches status or last_checked.
- **Tested:**
  - `--dry-run` against the live files: 41 field edits and 5 line edits would apply.
  - On a scratch tree (the two CSVs plus `places-CO.csv`, `topics-CO.csv`, `subjects-CO.csv` and `check-local.py`): `check-local.py` OK before and after.
  - Only the 9 Aspen records (title, bodyText and notes fields only) and 5 Aspen citation lines changed. The line count (4,006 CRLF) and LF-only clauses file were kept.
  - The quote check after the fixes found 43 of 43.
  - A second run refuses, and an unknown argument is refused.
  - The scratch tree has been deleted; `as2/tools/` is kept.
