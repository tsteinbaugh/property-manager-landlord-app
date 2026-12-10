# [Local law] Louisville city (GEOID 0846355): independent check, round 2 of at most 3 (SOP rule 80)

*Checked 2026-12-10 by Claude Code, a fresh agent that didn't draft the rows or run round 1. Read-only on the repo apart from this report. The fixes are in an apply script in the checker's scratchpad (see the end); nothing has been applied.*

## What was checked

- **Rows:** all 9 rows ending `-louisville` in `local-clauses-CO.csv` (all LANDLORD_EDUCATION, NEEDS_REVIEW, inactive, ADDS, jurisdiction 0846355). The file is LF and ASCII.
- **Citation lines:** their 96 lines in `citations-local-CO.csv`.
  - 79 READ, 17 LEAD; every line has 10 fields; CRLF throughout, no bare LF.
  - The new row has 13 lines (11 READ, 2 LEAD).
- **Decision log:** the Louisville sections "drafting", "round 1 applied" and "m17 row and m18 correction".
- **Round 1's report.** Also Greenwood Village's round 2 and 3 reports, for the contractor-row faults found there.
- **Corpus:** `~/local-corpus-build/CO/louisville/`.
  - `MANIFEST.sha256` (850 lines) passes `sha256sum -c` in full, and it lists every file in the folder, including `tools/m17-2026-12-10.py`.
  - `fetch-log.tsv`: 415 lines, 413 HTTP 200, 2 HTTP 403, as the log says.
- **Statutes, read whole in the saved 2026 C.R.S.:**
  - 12-115-116 (all 16 subsections);
  - 12-155-118 (all of it), plus 12-155-121;
  - 38-12-503(1), (2) and (6);
  - 25-1-507.
- **Ordinance No. 1895, Series 2025 (contractor licensing), read whole on the page images.** That is 9 PDF pages at 100 to 110 dpi; the images were deleted. Its text layer holds only page 1 of the ordinance (321 words).
- **Parent:** `landlord-maintenance` exists (a VERIFIED lease clause) and has the row's topic key, read in a scratch `library.py join` that has since been deleted.
- **Guard:** `check-local.py` passes on the live files, and on a scratch copy after the apply script.
- **Background work:** none was started.

## Result

- **Serious findings: 1** (S1, the contractor row).
- **Minor findings: 3** (m1 to m3, the contractor row).
- **The round isn't clean.** S1 and m3 change what the contractor row tells a landlord.
- **All 16 of round 1's fixes landed as written** and say only what their sources say. No new fault was found in the eight older rows.
- **m18's log correction holds.**
- **No flag is needed.**
- **No research or process wording** appears in any body or title. A scan for LEAD, Municode, 403, unread, corpus, shell, OCR, SOP, rule 80, Claude, drafted, saved, research, Cloudflare and "not read" found none.

## Round 1's edits, as applied (rule 80 list)

Each was read against its source.

- **Short-term rentals.**
  - "30 consecutive days or more" matches 5.28.020.
  - The principal-residence sentences match 5.28.020 and 5.28.030(B)(2): "For new licenses and renewals", "under penalty of perjury", and the definition.
    - The definition drops "In determining what is a principal place of residence, the City shall consider the criteria set forth in C.R.S. § 31-10-201(3)". That changes nothing a landlord does, so there is no finding.
  - The course ("don't apply, or authorize anyone to apply, ... unless the city confirms in writing") holds for the strict reading.
  - The standards list matches 5.28.060(A)(2) and (3).
  - The enforcement sentences match 5.28.090(C)(1), (3) and (4), and (D).
- **Lodging tax.**
  - "for at least 30 consecutive days" holds under both 3.22.020 and the guide.
  - "businesses not located in Louisville that do business in the city need one too" matches the Get a sales tax license page ("Businesses that are not located in Louisville but do business in the city also need a sales/use tax license.").
  - The per-property course matches "If a business has more than one location, it must get a separate license for each one."
- **ADU.**
  - "A guest house isn't a separate rental" holds.
  - The short-term rental sentence matches 5.28.060(D)(1).
  - The notes' parking sentence matches the posted 1892 text: "one off-street parking space shall be required for an accessory dwelling unit if on street parking is prohibited on the subject block and parking is not available on the subject lot".
- **Utility.** The title ("Water Accounts Kept in the Owner's Name") is within 13.12.100 as the page quotes it.
- **Property maintenance.**
  - The most-restrictive sentence matches 15.21.010 in Ordinance 1907. Its named codes are the Colorado Model Electric Ready and Solar-Ready Code, Plumbing Code, Fuel Gas Code and Electric Code, "as adopted by the City of Louisville".
  - The copies sentence matches 15.21.030 and 15.23.030: "At least one copy ... available for public inspection", with electronic copies "without amendment" in 15.21.030 only.
- **Snow.** The new title states only the sidewalk duty the page calls "City code".
- **Fire hardening.**
  - The title has "in Some Areas".
  - "A new or replacement fence" matches 15.70.020(D) ("New construction and all replacement fences within five feet of the structure").
  - The 16 subdivisions match 15.70.050(D) in Ordinance 1916, entry for entry.
  - The WUI bullet matches 15.80.020(A), (C), (D), (E), (F) and (L) in Ordinance 1918, all read whole: the 500-square-foot footprint trigger, the 25 percent and "effectively replaces" roof and wall triggers, the Immediate Zone on wall replacement, and (L)'s exemptions given as a partial list.
  - The juniper notes sentence wasn't re-read on the 1913 image. Round 1 read it, and only the notes changed.
- **Penalty notes (6 rows) and the 6 added "Paying a fine or ticket" lines.** These match the page's "$500.00 fines will be reduced to $100.00".
- **The three edited citation lines** (the license page, Ordinance 1913 and Ordinance 1918) match their sources.

## The m18 log correction

It holds.
- `edu-meth-affected-property-boulder-county` (VERIFIED) applies in "any incorporated town or city which (i) does not maintain its own public health agency; or (ii) has entered an inter-governmental agreement with BCPH". That is Ordinance 2019-2, "Application", read in the county corpus.
- `edu-septic-permit-maintenance-boulder-county` (VERIFIED) applies everywhere except "the territory of any municipal corporation that maintains its own public health agency" (OWTS Regulations 2.3(A)).
- Both rows' bodies say the same.
- C.R.S. 25-1-507, read whole, lets a town or city "establish a municipal public health agency". No Louisville page shows one:
  - the sitemap lists 18 departments, none for health;
  - the mosquito control page says "Boulder County Public Health and City of Louisville urge residents".
- The log's 2.5 paraphrase ("where public sewer service is available and feasible") is the section's own heading.
- The 15.23.020 "health officer" point is right: it names an officer for the Uniform Housing Code only.
- No row text needs to change.

## The new row `edu-contractor-license-louisville`

**What holds:**

- **Quote check** (my own `tools/qc2.py`, `python3 -I`, lowercase alphanumerics, over the Louisville `txt/` and `ocr/` and saved C.R.S. titles 12, 13 and 38): all 4 double-quoted passages were found, and every figure matches its page:
  - the license classes and the ICC/DORA sentence;
  - the permit and no-permit entries and the Public Works and Planning calls;
  - (303) 335-4584;
  - the 65 percent plan review fee;
  - the use taxes of 3.775 and 1.185 percent on 50 percent of the valuation;
  - the $75 refund retention.
- **Planted near-misses: 16, all absent:**
  - "before they can start";
  - 50% plan review;
  - a $50 administrative fee;
  - use tax on 60%;
  - 3.5% city use tax;
  - 1.85% county use tax;
  - (303) 335-4585;
  - "All projects require a permit";
  - like-for-like window "Yes";
  - exterior painting "Yes";
  - "is now incorporated";
  - 48 hours' entry notice;
  - "personal residence" without "primary";
  - the homeowner sentence without "personal,";
  - "The City shall assess";
  - "6TH DAY OF MAY" as the passing date.
- **True forms found:** the homeowner sentence (in the text layer), the ICC/DORA sentence, the 65% and $75 lines and "water heating appliances" (C.R.S.).
- **"Not yet incorporated":** right as the page words it. The license page's line is "June 23, 2025: Click here to read the ordinance passed by City Council. It is not yet incorporated into the Louisville Municipal Code."
- **The no-permit list is complete:** exterior painting, an uncovered concrete patio, a like-for-like window and landscaping are the page's only "No" entries.
- **The 12-115-116 sentence is right:**
  - (2) and (4) put rental property occupied or to be occupied by tenants under the article's inspection and licensing rules.
  - (4) excepts "the maintenance or repair of existing property".
- **The 12-155-118(2) sentence is right**, and (6)(a)(II) is the correct cite for the sinks-to-dishwashers exemption (Greenwood Village's fault isn't repeated).
- **The entry paragraph is right against 38-12-503(2)(a) and (6), read whole:**
  - The trigger names both (2)(a) conditions (Greenwood Village's round 3 fault isn't repeated).
  - It has the 24-hour written notice and (b)(I)'s date, time and duration.
  - It has both (a)(III) exceptions word for word in substance.
  - It has (b)(II)'s reasonable denial and alternative time, and (b)(III)'s consent to less notice.
- **The penalty paragraph** matches the other six rows and round 1's reading. Its notes carry the court-of-record sentence.
- **The rule type (CONDITIONAL/REQUIRED), parent and topic** match Alamosa and the VERIFIED contractor rows.

### S1 (serious). The owner paragraph says the city is silent, but the city's posted ordinance answers it.

- **What the row says:** "The city's pages don't say whether an owner may do permitted work on their own rental without a city contractor license." The notes list Ordinance 1895 as "mostly scanned ... not OCR'd - LEAD".
- **What Ordinance 1895 says.** The license page links it, and its first ordinance page has a text layer (`txt/doc-ordinance-20251895-contractor-licensing.txt`).
  - Section 1 reprints 5.12.010(C):
    - a contractor is one who, "for a fixed fee, sum, price, percentage, bonus or compensation of any kind other than actual wages paid by a licensed contractor authorized to perform the work involved, undertakes or offers to undertake or purports to have the capacity to undertake any work requiring a building permit";
    - "Homeowners residing onsite and doing work on their personal, primary residence are not considered contractors and are not required to obtain a contractor license."
  - On the page image, "requiring a building permit" is underlined (added), and the homeowner sentence is unmarked existing code text.
  - The rest of the ordinance, read on the images, also gives:
    - the license table (5.12.070: Class D covers decks, pergolas, fences, roofing, windows, siding, insulation and more; the Mechanical class covers "water heater replacement");
    - a stop work order section: "The City may assess a fee for working without a permit in accordance with the fee schedule adopted by resolution of the City Council".
  - The ordinance was "PASSED AND ADOPTED ON SECOND AND FINAL READING, THIS 20th DAY OF MAY 2025". The posted copy is the second-reading text between the May 9 and May 23, 2025 affidavits of publication.
- **Why it matters:**
  - The row's central question has a published answer: the homeowner exemption is for an owner living onsite and working on their own primary residence. That excludes a rental the owner doesn't live in.
  - The row also leaves out the work-without-permit fee.
  - The cautious course was already safe, so no landlord was led wrong. But the row tells a landlord the city is silent when it isn't, and the notes record the source as unread when it was readable.
- **The fix:**
  - Name Ordinance No. 1895 and its May 20, 2025 passage in the license paragraph.
  - Replace the "pages don't say" sentence with 5.12.010(C)'s definition and homeowner sentence, and the plain consequence: the exemption covers work on the home you live in as your primary residence, not on a rental you don't live in.
  - Say that the code doesn't say whether an owner doing unpaid work on their own rental is a contractor, and keep the same cautious course.
  - Add the stop work order and the fee for work without a permit.
  - In the notes, the 1895 fragment records the image read.
  - In the citation lines:
    - the LEAD line becomes the code's chapter 5.12 as codified;
    - a READ line for Ordinance 1895 is added before it.
- **Cited as** "Louisville Municipal Code section 5.12.010(C), as Ordinance No. 1895 prints it" and "section 5.12.135, as Ordinance No. 1895 prints it". The ordinance's Section 9 says it adds "15.12.135" to "Chapter 15.12" under a "Sec. 5.12.135" heading, and Section 8 has the same mismatch for 5.12.115. The notes and the new citation line record this.

### m1 (minor). The title is wider than the source.

- "Most Repairs and Upgrades Need a City Permit": the page says "Most projects require a permit." Many repairs are on neither of its lists (a faucet, an outlet, patching).
- Fix: "Most Projects Need a City Permit, and a Contractor on a Permit Needs a City License".

### m2 (minor). The permit list leaves out the two repairs a landlord most often meets.

- "Among other projects" makes the list a fair selection. But it leaves out "Foundation Repair: Yes" and "Sewer & Water Repair (private property): Yes", the two repair entries in the table.
- Fix: a bullet "foundation repair, and sewer and water repair on your property".

### m3 (minor). The state plumbing sentence drops (6)(a)(I)'s exemptions.

- The row says that on a rental, "plumbing work [is subject] to its licensing rules", then names only (6)(a)(II) as an exemption.
- But 12-155-118(2) itself says "unless specifically exempted therein", and (6)(a)(I) needs no plumbing license, registration or permit for "the installation, extension, alteration, or maintenance, including the related water piping and the indirect waste piping", of the listed appliances and systems. Among them are "water heating appliances", "building heating appliances and systems" and "air conditioning installations".
- As written, the row tells a landlord state law requires a licensed plumber to replace a rental's water heater. That's stricter than the statute, though the city's own permit and license rules still apply.
- Fix: the VERIFIED Englewood and Greenwood Village pattern ("apart from the work the plumbing law exempts for everyone"), with the cite 12-155-118(2), (6). The exemptions sentence names (6)(a)(I)'s water heating, building heating and air conditioning items as well as (6)(a)(II)'s, cited to (6)(a), and ends "not from the city's permit and contractor license rules". The 12-155-118 citation line's notes add (6)(a)(I).

### Considered, no finding

- **C.R.S. 12-115-116(12):** a city may not require the "licensing, or registration" of electrical contractors the state licenses, beyond "reasonable registration requirements" with no fee. Louisville's page lists an Electrical license class and a license fee, and 12-155-121 does let a city license plumbing contractors.
  - The row reports the city's page and gives a course (a city-licensed contractor) that is lawful either way.
  - Whether the city's electrical class conforms is the contractor's question, not the landlord's. The notes record it; the body doesn't change.
- **"state master and contractor licenses, ICC mechanical certifications":** the page doesn't label the master licenses "state" or the G31/G29 tests "ICC". But the page accepts only ICC and DORA testing documents, and Ordinance 1895's table says "Colorado Masters" and "ICC Journeyman Mechanical". It holds.
- **"impact fees for some additions and basement finishes":** the page also names new builds and added habitable space, with a 2,001-square-foot threshold. As a summary of a fee's parts it isn't wrong, and the page says the fees are estimates.
- **12-115-116(6)(c)'s definition of "maintenance or repair of existing facilities":** it applies "For the purposes of this subsection (6)", not to (4). Leaving it out isn't a cut definition.

## Which rows can be VERIFIED

**None yet.** Every row rests on posted ordinance copies or city pages, and later amendments can't be ruled out. Each row waits on the Louisville Municipal Code on Municode (refuses the shell; to be read in Taylor's Chrome) and the council's 2026 records on Laserfiche or CivicClerk (needs-taylor item 52).

| Row | What it waits on |
|---|---|
| All seven with the penalty paragraph (STR, ADU, maintenance, snow, fire, trees, contractor) | 1.28.010 itself and the municipal court chapter (court of record or not; if of record, the paragraph can drop (1.5) and 13-10-103). |
| Short-term rentals | Chapter 5.28 as codified (any amendment since April 21, 2026); 17.08.130; Ordinance 1939's text (hearing officer for licensing determinations, effective January 3, 2027). |
| Lodging tax | Chapters 3.22 (the 3% rate, the 3.22.020 exclusion as codified) and 3.20 (who needs a sales/use tax license). |
| ADU | 17.16.035 as codified (posted copy is second-reading text; the parking sentence differs from the page); 17.08.011 to .013 and .130. |
| Utility | 13.12.100 itself; Title 13's delinquency, red tag, shut-off and lien sections; the fee schedule's source. |
| Property maintenance | Chapters 15.21 and 15.23 as codified, with any amendment since Ordinance 1907. |
| Snow | The code's sidewalk snow and ice section (the 24 hours; owner, occupant or both). |
| Fire hardening | Chapter 15.70 as codified (and Ordinance 1891); chapter 15.80 as codified, or Ordinance 1918's adoption record and final text. |
| Trees | The code's tree and forestry sections (owner's duty, 8 and 16 feet, Forester orders). |
| Contractor (new) | Chapter 5.12 as codified (whether Ordinance 1895 is now in it, 5.12.010(C) and the stop work order section's number, any later amendment, the license fee); the building permit chapter (what needs a permit, as the page's table states it); the fee schedule resolution (the fee for work without a permit); the May 12, 2026 expired-license policy (a linked file not saved). |

## Rule 80: passages the apply script edits (read against their sources at the next round)

- **`edu-contractor-license-louisville`:**
  - the title;
  - the license paragraph's last sentence ("... Ordinance No. 1895, Series 2025 (passed May 20, 2025; the page dates it June 23, 2025), which amends the code's contractor licensing chapter (chapter 5.12), ...");
  - the new permit bullet ("foundation repair, and sewer and water repair on your property");
  - the owner paragraph from "The code's contractor licensing chapter defines a contractor ..." through "(section 5.12.135, as Ordinance No. 1895 prints it)." (against Ordinance 1895 pages 1 and 6 on the images);
  - the state sentence from "and plumbing work to its licensing rules, apart from ..." through "... not from the city's permit and contractor license rules." (against 12-155-118(2) and (6)(a)(I), (II));
  - the notes' 1895 fragment and the new "Check round 2" sentence.
- **Citation lines:**
  - the Ordinance 1895 / code LEAD line (citation and notes);
  - the C.R.S. 12-155-118(2), (6) line (notes);
  - the new READ line for Ordinance No. 1895, Series 2025.
- **Not changed:** status and last_checked everywhere (the new line carries NEEDS_REVIEW and 2026-12-10, like its neighbors); id, topic key and parent; the other eight rows and their lines.

## Apply script

- **Location:** `/tmp/claude-1000/s/073765674145/scratchpad/lv2/tools/apply-louisville-r2.py`. The quote check is `tools/qc2.py` in the same folder.
- **What it does:**
  - 7 field edits (title, bodyText, notes) in `edu-contractor-license-louisville` in `local-clauses-CO.csv` (LF);
  - 3 line edits (citation and notes fields only) in `citations-local-CO.csv` (CRLF);
  - 1 line inserted, between the 38-12-503(6) line and the LEAD line.
  - It works against the live files.
- **Safeguards.** It refuses:
  - a file with the wrong line endings;
  - a row outside 0846355;
  - an old text not found exactly once (in the field and in the record, or in the line);
  - an edit that changes any other field;
  - a protected field changed;
  - a line not found exactly once by its prefix;
  - a new line already present or not 10 fields;
  - an unexpected line count;
  - an unrecognized argument.
  
  It writes nothing unless every edit applies.
- **Tested on a scratch copy (since deleted):**
  - Applied: 7 field edits, 3 line edits, 1 insertion.
  - The id diff shows only the contractor row changed (762 records, title, bodyText and notes only).
  - The citations diff is 2 changed lines and 1 added line, CRLF kept; `local-clauses-CO.csv` stays LF and ASCII.
  - `check-local.py` passes.
  - Quote check on the new text: 5 double-quoted passages, all found.
  - A second run refuses (old text no longer found), and `--bogus` is refused.
  - `--dry-run` against the live files passes.

Usage (from any folder):

```
python3 -I /tmp/claude-1000/s/073765674145/scratchpad/lv2/tools/apply-louisville-r2.py --dry-run
python3 -I /tmp/claude-1000/s/073765674145/scratchpad/lv2/tools/apply-louisville-r2.py
```

(`--root DIR` points it at another copy of the repo; it defaults to /home/tsteinbaugh/property-manager-landlord-app.)
