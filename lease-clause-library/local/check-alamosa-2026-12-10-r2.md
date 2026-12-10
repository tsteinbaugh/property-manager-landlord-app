# [Local law] Alamosa city (GEOID 0801090): independent check, round 2 of at most 3 (SOP rule 80)

*Checked 2026-12-10 by Claude Code, a fresh agent that didn't draft the rows or check round 1. Read-only on the repo apart from this report. The fixes are in an apply script in the checker's scratchpad (see the end); nothing has been applied.*

## Result

- **Serious findings: 0.**
- **Minor findings: 8.** Six are fixed by the apply script (c1-c4, p1, b1: 2 rows' bodies, 1 title, the notes of all 12 rows, 4 citation lines). Two are for the lead session (l1, log points; l2, the same wording as p1 in nine other rows).
- **Is the round clean?** No. Three findings change what a row tells a landlord, in small ways:
  - c1: the contractor row's 24-hour entry notice is triggered by more than an uninhabitable condition (the Greenwood Village round 3 fault, repeated here).
  - c2: the contractor row's fee items drop the schedule's "whichever is greatest" footnote, and "plus" adds the plan review fee to every permit.
  - p1: the property maintenance code row's notice sentence covers only an uninhabitable condition, and its course ("act on it within the time it gives") can be looser than the state's 24 or 72 hours.
- **Round 1's edits:** every one landed as its report described and says only what its source says. None brought in a new fault.
- **Flags:** none needed. Nothing read makes a state sentence of silence untrue, and none of the fixes touches one.
- **Status:** every row stays NEEDS_REVIEW and inactive until its Municode sections are read (needs-taylor item 51; table below).

## What was checked

- **Rows:** the 12 rows ending `-alamosa` (not `-alamosa-county`) in `local-clauses-CO.csv`, found by id: the 11 round 1 rows and the new `edu-contractor-license-alamosa`.
  - All are LANDLORD_EDUCATION, NEEDS_REVIEW, inactive, ADDS, jurisdiction 0801090, last_checked 2026-12-10.
  - The file is LF only.
- **Citation lines:** 89 lines for the 12 rows in `citations-local-CO.csv`. Every line has 10 fields. The file is CRLF throughout (no bare LF). Every line has jurisdiction 0801090 and NEEDS_REVIEW, and each is READ or LEAD as its notes say.
- **Decision log:** "Alamosa city: drafting", "round 1 applied" and "round 1 follow-ups m12 and m13".
- **Round 1's report:** `check-alamosa-2026-12-10-r1.md`.
- **Corpus:** `~/local-corpus-build/CO/alamosa/`, after the drafter's refresh.
  - `MANIFEST.sha256`: 276 entries, all OK. The files on disk and the manifest's list match exactly (none missing, none extra), including `derived/append/log-m12-m13.md` and `tools/contractor-row.py`.
  - The 126 raw files listed in `SOURCES.txt` match their SHA-256. The two other lines are the logged no-body notes.
  - `fetch-log.tsv`: 128 lines, as logged.
- **City sources read whole for this round:**
  - the Contractor's License Application (both pages, text layer);
  - the Building Permit Fee Schedule "A" and "B" (Revision 8/9/2023);
  - Ordinance No. 16-2018 (text layer);
  - the Turf Watering Schedule page;
  - the Water Efficiency Plan, section 7.2 (page 23, after the "Page 22" footer);
  - the April 7, 2026 post and the Recycling page;
  - the fine schedule's chapter 7 lines (page 10: "7-1 OVERCROWDING 7604 *", "7-2 BURNING IN CITY LIMITS 7503 *").
- **DR 1003 transcript:** "Alamosa County | Alamosa County limits | 2%"; the omitted towns for Archuleta, Clear Creek, Sedgwick and ten other districts; LMD Alamosa County 4%.
- **Saved 2026 C.R.S., read as whole sections:** 12-115-116; 12-155-118; 13-10-113 (and 13-10-103's exception list); 18-18-406(3)(a); 38-12-503 ((1) to (11)).
- **Comparison rows:** the contractor rows for Englewood, Arvada, Loveland and Frederick (VERIFIED), Glendale and Greenwood Village (in review). Also Greenwood Village's round 2 and 3 reports.
- **Quote check:** my own (`tools/qc.py`, `python3 -I`, lowercase alphanumerics). It runs over the city's `txt/` and `ocr/`, the DR 1003 transcript, and the saved C.R.S. titles 12, 13, 18, 29, 30, 31, 38 and 39.
  - **Live rows:** all 63 double-quoted passages in the 12 titles and bodies were found. After the fixes there are 63, and all are found.
  - **Planted near-misses for the contractor row, 16, all absent:**
    - "General Fee: $20.00" and "Limited Fee: $15.00"
    - "a fifteen day investigation period"
    - "a copy of your license for verification"
    - "150% of original permit fee" and "300% of original permit fee"
    - refunds at "90% of original permit fee"
    - "Permit renewal/Extension 180 day"
    - "Demolition Permit valid for 60 days"
    - "Plan review fee 35%"
    - "$75.00 per hr"
    - "FINE: Electrical without a permit"
    - "Revision 8/9/2022"
    - "not to undertake any work within the county"
    - "will be grounds for suspension of the license"
    - $1 to $500 at "$25", checked within the fee schedule alone. Over the whole corpus, the alphanumeric squeeze finds that string in the statutes, which means nothing.
  - **Planted positives, all found:**
    - the ten-day sentence;
    - the "$24" line;
    - both 200% fines;
    - the footnote ("The total cost to the jurisdiction, whichever is greatest"; "The cost shall include administration and overhead cost");
    - 38-12-503(2)(b)(I)(A) and (B);
    - (6)(a)(III)'s "at least twenty-four hours in advance of entry";
    - (6)(b)(III)'s "may permit the landlord to enter the dwelling unit with less than twenty-four hours advance notice";
    - "7-1 OVERCROWDING 7604".
- **Research wording:** the titles and bodies were scanned for LEAD, Municode, read, unread, corpus, fetched, row, round, checker and research. Nothing was found. "Entry" appears only as "Colorado's entry on ...", "the city's entry on ..." and "this entry covers/doesn't summarize ...". That is landlord-facing wording, as in the VERIFIED rows.
- **Guard:** `check-local.py` passes on the live files, and on a scratch copy after the apply script.
- **Background work:** none was started.

## Round 1's edits, as applied (fresh read)

- **Research wording (m1):** gone from all 9 bodies. Each restatement ("The schedule names the sections only, not what they require."; "that is in section 16-21 of the city code. Until you've checked that section, ..."; "are in the city's code") says what the source does or doesn't say, with nothing added.
- **Page numbers (m2):** the PDF's own "Page N of 12" footers agree with the corrected notes and the 6 fine schedule lines: City Ordinances 7-10, Animals 11, Parking 12, with 19-41 and 19-43 also on page 6. Grow is on page 7, noise on pages 8-9, snow and junk vehicles on page 9, burning on page 10. Holds.
- **Dogs (m3):** "with the section number it prints for each" and the chapter 3 pointer hold. The LEAD line says to read chapter 3 whole. Holds.
- **Lodging course and DR 1003 (m4):**
  - "The list names no town as left out of the county's district, as it does in some other counties' entries (Pagosa Springs in Archuleta County, for one)" matches the transcript.
  - The course (treat the county tax as applying unless told in writing that the city levies its own) holds for the stricter case. If the city does levy one, the short stays bullet switches to the city's tax "as the city directs", which is what 30-11-107.5(1)'s "does not apply within any municipality levying a lodging tax" calls for.
  - The business license quote is exact.
- **Ordinance No. 12-2020 (m5):** the plan's section 7.2 reads "on May 20th, 2020, the Council passed Ordinance No. 12-2020, 5-2 that restricts the use of water, and limiting times when residents may water their lawns" (page 23). The body's paraphrase is faithful.
  - "following the page's schedule also keeps within the 2018 limits on watering days and spray hours" is true of the schedule: three set days, and no watering from 10 a.m. to 6 p.m. at any season.
  - The page's own exceptions (vegetable gardens among them) are wider than the ordinance's spray-hours exceptions (b)1-4. But the body lists the ordinance's b) with its own four exceptions just above, so a reader isn't told a vegetable garden may be sprayed at noon in July. No change.
- **Red flag grill course (m6):** the April 7 post's list under "Do NOT burn during a Red Flag Warning" has "Avoid using equipment that creates sparks", as cited.
  - The course (no charcoal or wood grill during a warning; follow any restriction the city announces) holds for the stricter case.
  - It doesn't say the city bans grills.
- **Restored conditions (m7, m9):**
  - "Residents and businesses who pay for municipal trash services" (April 7 post) is on the Rickey Recycling Center and nowhere else. The Recycling page's own "Yard waste can be disposed of at the Rickey Recycling Center" carries no condition, so the body's attribution of the condition to the post is right.
  - The green-toter season ("from the first Monday in April to the last Monday in November") and the phone sign-up are exact.
  - "Someone moving to Alamosa who wants city water, sewer and trash service" keeps the page's condition.
- **STR course (m8):** "any stay of less than 30 days ..., or any stay that isn't an ordinary lease" and "the city's approval" hold.
  - "the ordinance itself is in the city's code" assumes the 2022 ordinance was codified. That is usual and costs the landlord nothing, since the course sends them to the regulations and the city's approval anyway. No change.
- **Titles (m10, m11):**
  - "...Location, Number of Plants, Lighting and Ventilation" names four of the five schedule lines (4-175 "PERCEPTIBLE" isn't characterized).
  - "A Building Department Handout Lists the 2018 Property Maintenance Code Among the Codes for Residential Building Plans" says what the handout is.
  - Both hold.
- **Notes sentences:** each row's round 1 sentence matches what changed.

## The new contractor row (`edu-contractor-license-alamosa`), in full

- **"The City of Alamosa licenses contractors."** The form is a "CONTRACTOR'S LICENSE APPLICATION" on Public Works letterhead, with a department-use "License Number Issued" line. The body claims no more than that: it says the form doesn't say which work needs a license, which class fits which work, or whether an owner needs one. Holds.
- **Each form item against the form:**
  - General $25.00, Limited $10.00;
  - "ICC Certified" and "Insured", with "Please provide a copy of your insurance for verification";
  - three owners' projects;
  - two employers;
  - "lines of work or trades";
  - defaulted job, lien suit, revoked or suspended license.
  
  All are exact. The acknowledgement quotes are exact ("will be grounds for revocation of the license, and forfeiture of fee for same"; "there is a ten day investigation period before said license is issued"; "not to undertake any work within the city limits until expiration of this time").
- **The cautious course:** a contractor who already holds a City of Alamosa license, or the Building Official's written answer before doing permit work yourself. It holds on any reading of who must be licensed. The ten-day sentence restates the applicant's own undertaking. Holds.
- **Fee schedule:** "$1- $500 $24", demolition "$15.00" with "MUST provide approved State Permit" and "valid for 30 days", "90 day 1 time only" at 50%, refunds "only if no inspections have occurred" at 80%, and both 200% fines are exact. Two items aren't (c2).
- **State paragraph against 12-115-116 and 12-155-118, read whole:**
  - 116(2) and (4) put rental property occupied or to be occupied by tenants under the article's inspection and licensing provisions, except maintenance or repair of existing facilities.
  - 118(2) excludes rental property from the owner exemption.
  - 118(6)(a)(II) exempts "the repair, maintenance, and replacement of sinks, faucets, drains, showers, tubs, and toilets" (and garbage disposals and dishwashers) from any plumbing license, registration or permit.
  - The paragraph says this right. Its citation is narrower than its sentence (c4).
- **Entry paragraph against 38-12-503(6), read whole:** the 24-hour written notice, the date, time and duration, the reasonable denial and the landlord's alternative, and the two emergency exceptions hold. The trigger is too narrow (c1), and "agrees to less" is turned into "no advance notice" (c1).
- **Penalty paragraph:** identical to the other 11 rows. 13-10-113(1)(a) ($2,650, 364 days), (1)(b) (yearly inflation adjustment) and 13-10-103 (home rule may supersede, except listed provisions, among them (1.5), not (1)) read right.
- **Title:** "Work Without a Permit" is wider than the schedule's "Roofing/Building without a permit" (c3).
- **Topic and parent:** `landlord-maintenance` / `landlord-maintenance`, rule type CONDITIONAL/REQUIRED, group Landlord Responsibilities, as in the five comparison rows.
- **Citation lines:** 9 (7 READ, 2 LEAD). Each READ note matches its source. The 38-12-503 and 12-155-118 lines need updating with c1 and c4.

## Minor findings

Fixed by the apply script:

**c1. Contractor row: the 24-hour entry notice is triggered by either 38-12-503(2)(a) condition, and "agrees to less" isn't "no notice".**
- (6)(a) applies to "A landlord that has notice of a condition described in subsection (2)(a)". (2)(a) is (I) "Uninhabitable as described in section 38-12-505" or (II) "In a condition that materially interferes with the tenant's life, health, or safety". The body names only (I): "Where the work repairs a condition that makes the home uninhabitable". This is the fault Greenwood Village's round 3 found (its c3).
- (6)(b)(III): "A tenant may permit the landlord to enter the dwelling unit with less than twenty-four hours advance notice." The body says "No advance notice is needed if the tenant agrees to less", which reads as no notice at all.
- **Fix:**
  - "Where the work repairs a condition that makes the home uninhabitable or materially interferes with the tenant's life, health or safety, Colorado law also requires ..."
  - "The tenant may agree to less notice, and no advance notice is needed when the condition materially and imminently threatens ..."
  - The cite becomes "(C.R.S. 38-12-503(2)(a), (6)(a)(III), (b))".
  - The 38-12-503 citation line gets (2)(a) in its citation field, and its note names both conditions.

**c2. Contractor row: two fee items say less, or more, than the schedule.**
- The $50-an-hour items carry the schedule's footnote: "*A minimum charge of one hour. The total cost to the jurisdiction, whichever is greatest. The cost shall include administration and overhead cost." The body keeps the one-hour minimum and drops "whichever is greatest", so the charge can be higher than the body says.
- "plus a plan review fee of 25% of the building permit fee" adds the fee to every permit. The schedule lists it in table "B" without saying when it is charged.
- **Fix:**
  - The plan review fee becomes the first listed item.
  - The $50 line ends "with a minimum charge of one hour, or the total cost to the city, including administration and overhead, if that is greater".

**c3. Contractor row: the title is wider than the fine.**
- The schedule's fine is for "Roofing/Building without a permit". "Work Without a Permit" reaches any permitted work.
- **Fix:** "The City Licenses Contractors, and Building Without a Permit Is Fined at 200% of the Permit Fee".

**c4. Contractor row: the state citation is narrower than its sentence.**
- "plumbing work the state law exempts for everyone (among it ... sinks, faucets, drains, showers, tubs and toilets)" reaches all of 12-155-118(6): (a)(I), (a)(II) and (b). But the cite is "(6)(a)(II)" alone, where the four VERIFIED rows cite "(6)".
- **Fix:** the body cites "12-155-118(2), (6)", and the citation line's field matches. The line's note keeps (6)(a)(II) as the example.

**p1. Property maintenance code row: the notice sentence covers only an uninhabitable condition, and the course can be looser than the state's clock.**
- (3)(e) is notice "of a condition described in subsection (2)(a)", both (I) and (II). (2)(b)(I) gives the landlord "(A) Twenty-four hours, where the condition materially interferes with the tenant's life, health, or safety; or (B) Seventy-two hours, where the residential premises are uninhabitable as described in section 38-12-505 or otherwise" to commence remedial action.
- The row says a city notice "about a condition that makes the home uninhabitable" starts "its time to begin repairs", without saying what that time is. It then tells the landlord to "act on it within the time it gives". A city notice giving 30 days doesn't stretch the state's 24 or 72 hours, so the course doesn't hold for the stricter case.
- **Fix:**
  - The notice sentence reads: "A city notice about a condition that makes the home uninhabitable, or that materially interferes with the tenant's life, health or safety, under that law is written notice from a governmental entity, which counts as notice to you under that law and starts its time to begin repairs: 24 hours where the condition materially interferes with the tenant's life, health or safety, and 72 hours otherwise (C.R.S. 38-12-503(2)(a), (b), (3)(e)(I));".
  - The course reads: "act on it within the time it gives or the state's time to begin repairs, whichever ends first".
  - The citation line gets (2)(a).
- The rest of the sentence ((4)(a)(II), the comparable unit or hotel room) is unchanged.

**b1. Open burning: the 7-1 lead the log says was added isn't in the files.**
- The log's "round 1 follow-ups" section says "The chapter 7 lead now reads: 7-1 (overcrowding) and 7-2 (burning), read together, to rule 7-1 in or out as an occupancy rule."
- The LEAD line still reads "Code of Ordinances of the City of Alamosa section 7-2 (burning in city limits)" with "Named in the fine schedule only; ...". Neither the row's notes nor any citation line mentions 7-1 or "OVERCROWDING".
- Notes and citations only. Nothing landlord-facing.
- **Fix:**
  - The LEAD line's citation becomes "sections 7-1 (overcrowding) and 7-2 (burning in city limits)", and its note says why.
  - The row's notes name 7-1 ("7-1 OVERCROWDING 7604 *", page 10).

**Notes in all 12 rows.** The round 1 tail "Check rounds 2 and 3 (at most) pending, ..." (the contractor row: "Independent check pending (round 2 of at most 3), ...") becomes a round 2 sentence, then "Check round 3 (at most) pending, then rule 80 reads and the place spot-check."
- In the three rows changed, the sentence says what changed.
- In the other nine: "round 1's edits read against their sources; no change to this row."

For the lead session (not in the script):

**l1. Two log points.**
- The "round 1 follow-ups" section says the contractor row's 38-12-503(6) notice applies "only where the work repairs an uninhabitable condition", which c1 widens. When round 2 is applied, the log's round 2 section should say so.
- The same section's 7-1 sentence describes an edit that wasn't made (b1). The round 2 section should record that b1 made it.

**l2. The p1 wording is in nine other rows, seven of them VERIFIED.**
- `edu-housing-dangerous-buildings-pueblo-county`, and `edu-property-maintenance-code-` `larimer-county`, `montrose-county`, `adams-county`, `alamosa-county`, `routt-county`, `chaffee-county` (all VERIFIED).
- `-glendale` and `-louisville` (in review).
- All carry "A city/county notice about a condition that makes the home uninhabitable under that law ... starts its time to begin repairs ...; ... act on it within the time it gives."
- Not changed here: the brief is Alamosa city. A targeted fix to those rows is the lead's call. The proposed fix is p1's two sentences with "county" where the row says county; the same 38-12-503(2)(a), (b), (3)(e) read supports it. Glendale and Louisville can take it in their own rounds.

## The drafter's and lead's questions

- **Does the contractor row claim more than "the city licenses contractors"?** No. It says the form doesn't settle who must hold a license, and gives a course that holds whoever must.
- **Greenwood Village's 38-12-503(6) fault:** present here (c1), and fixed the same way.
- **Near-misses:** none quoted. Every figure and quote matches the form or the 2023 schedule. c2 is about what was left out, not a wrong figure.

## Which rows can be VERIFIED

None yet. The code and charter are only on Municode (library.municode.com/co/alamosa; it refuses the shell, and Chrome hasn't been tried). The fine schedule is from 2019, and the general penalty section is unread (needs-taylor item 51).

Each row can close once the sections below are read in Taylor's Chrome, one page at a time, and checked against the row (or the row is narrowed to them). The ordinances adopted since 2019 that touch them are needed too (the council portal, cityofalamosa.diligent.community, loads by script).

| Row | What it waits on |
|---|---|
| All 12 (the penalty paragraph) | The Charter's court and penalty provisions and the general penalty section (fine and jail limits, any court-of-record ordinance) |
| Short-term rentals | The spring 2022 STR ordinance (definition: how many days; zones, caps, waitlist, fees, permit or license, host duties), in chapter 21 or wherever it sits; the STR Regulations on the city's Google Drive link, if the source rule allows |
| Lodging tax | Whether the city levies a lodging tax (the code's tax chapter, or DR 1003's Cities with Local Lodging Tax page, Alamosa row); the code's definition of retail sale as it reaches lodging |
| Water waste | Section 20-36 as it stands now, and Ordinance No. 12-2020 (May 20, 2020): the turf schedule's days, hours, season, exceptions and penalties |
| Open burning | Chapter 7: 7-2 (what open burning covers: fire pits, chimineas, charcoal or gas grills; any fire restriction power), and 7-1 (overcrowding), to rule it in or out as an occupancy rule |
| Utility billing | Chapter 20: rates (20-5, 20-10, 20-31), deposits, who may hold an account, shut-off and lien provisions |
| Dogs | Chapter 3 read whole (the true section numbers; at large, license, vaccination, quantity of animals, vicious animal, barking, waste) |
| Snow | 16-21 (who must clear what, how soon) |
| Home grows | 4-172 to 4-176 (plant limit, location, lighting, "perceptible", ventilation) |
| Junk vehicles and parking | 14-33, 14-56 (junk vehicle definition, abatement) and 19-41, 19-43 (the 72-hour limit, semi-trucks, all-night and alley parking) |
| Noise | 11-43, 14-2, 14-71 (what unreasonable noise is; whether an owner who allows it is covered) |
| Property maintenance code | The building code adoption ordinance (whether the IPMC was adopted, which edition, and its local amendments) |
| Contractor licensing | The contractor licensing sections (who must be licensed, what General and Limited cover, owner exemptions, the ten-day investigation), the building code adoption and permit sections (which work needs a permit), and the code's permit fee and penalty sections behind the 2023 schedule's 200% fines |

## Rule 80: passages edited this round (for the next round, or Claude Code's read against the sources)

- **`edu-contractor-license-alamosa`:**
  - the title, against the fee schedule's "FINE: Roofing/Building without a permit";
  - "It also lists: - a plan review fee of 25% of the building permit fee;" and the $50 line's "or the total cost to the city, including administration and overhead, if that is greater", against schedule "B" and its footnote;
  - "(C.R.S. 12-115-116(2), (4), 12-155-118(2), (6))", against 12-155-118(6) whole;
  - the entry sentences from "Where the work repairs a condition that makes the home uninhabitable or materially interferes ..." to "... (C.R.S. 38-12-503(2)(a), (6)(a)(III), (b))", against 38-12-503(2)(a), (6)(a)(III), (b)(I)-(III);
  - the notes' round 2 sentence.
- **`edu-property-maintenance-code-alamosa`:** the notice sentence from "A city notice about a condition that makes the home uninhabitable, or that materially interferes ..." to "... (3)(e)(I));", and "act on it within the time it gives or the state's time to begin repairs, whichever ends first.", against 38-12-503(2)(a), (2)(b)(I)(A), (B) and (3)(e)(I); the notes' round 2 sentence.
- **`edu-open-burning-alamosa`:** the notes' 7-1 sentence, against the fine schedule's page 10; the notes' round 2 sentence.
- **The other nine rows:** the notes' round 2 sentence only.
- **Citation lines (citation and notes fields):**
  - the contractor row's 38-12-503 line and its 12-115-116/12-155-118 line;
  - the property maintenance code row's 38-12-503 line;
  - the open burning row's chapter 7 LEAD line.
- **Not changed:**
  - status and last_checked in every row and line;
  - ids, topic keys, parents and rule types;
  - the bodies and titles of the other ten rows.

## Apply script

- **Location:** `/tmp/claude-1000/s/073765674145/scratchpad/ac2/tools/apply-alamosa-r2.py`.
- **What it does:** against the live files, it edits:
  - the named fields (title, bodyText and notes only) of the 12 rows, found by id, in `local-clauses-CO.csv`;
  - the citation and notes fields of 4 named citation lines, found by id and citation start, in `citations-local-CO.csv`.
  
  Lines other units append meanwhile don't matter.
- **Safeguards:**
  - Byte-exact: LF kept in `local-clauses-CO.csv` and CRLF in `citations-local-CO.csv`. It refuses a file with the wrong line endings.
  - It refuses:
    - any field edit whose old text isn't found exactly once (in the field and in the record), or that changes more than its field;
    - any row not of jurisdiction 0801090;
    - any citation line not found exactly once, or that doesn't round-trip byte for byte through the CSV writer;
    - any line edit whose old text isn't found exactly once in its field, or that changes a field other than citation or notes.
  - It never edits status, last_checked, topic_key, parent_row or id.
  - It writes nothing unless every edit applies, and it refuses unrecognized arguments.
- **Tested on a scratch copy** (the five `*-CO.csv` files and `check-local.py`, since deleted):
  - 22 field edits and 4 citation line edits applied.
  - Only the 12 named records changed, and only in the fields named. The three changed rows are contractor (title, bodyText, notes), property maintenance code (bodyText, notes) and open burning (notes); the other nine changed in notes only. Every other row is identical, and the file has no CR.
  - Only the 4 named citation lines changed (citation and notes), with the line count unchanged and no bare LF.
  - `check-local.py` passes.
  - Quote check after the fixes: 63 quotes, 63 found. The research-wording scan finds nothing.
  - A second run refuses (old text no longer found), and an unrecognized argument is refused with the usage line.

Usage (from any folder):

```
python3 -I /tmp/claude-1000/s/073765674145/scratchpad/ac2/tools/apply-alamosa-r2.py --dry-run
python3 -I /tmp/claude-1000/s/073765674145/scratchpad/ac2/tools/apply-alamosa-r2.py
```

(`--root DIR` points it at another copy of the repo; it defaults to /home/tsteinbaugh/property-manager-landlord-app.)
