# [Local law] Alamosa city (GEOID 0801090): independent check, round 3 of 3 (the last; SOP rule 80)

*Checked 2026-12-10 by Claude Code, a fresh agent that didn't draft the rows or check rounds 1 or 2. Read-only on the repo apart from this report. The fixes are in an apply script in the checker's scratchpad (see the end); nothing has been applied.*

## Result

- **Serious findings: 0.**
- **Minor findings: 3.** All three are fixed by the apply script: 2 rows' bodies, the notes of all 12 rows, and 1 citation line's notes.
- **Is the round clean?** No, narrowly. Two findings change landlord-facing words in small ways:
  - f1: the contractor row's no-notice emergency exception drops "would cause", so it reads a little wider than 38-12-503(6)(a)(III).
  - f2: the lodging row calls the city's short-term rental rules "permit rules"; the city's page names an application, not a permit (the word round 1 removed from the STR row).
  - f3 is notes only.
- **Round 2's edits:** each landed as its report described, and each says what its source says. None brought in a new fault, apart from f1, which was already there before round 2 and which round 2 didn't touch.
- **Flags:** none needed. Nothing read makes a state sentence of silence untrue, and none of the fixes touches one.
- **Status:** every row stays NEEDS_REVIEW and inactive until its Municode sections and later ordinances are read (needs-taylor item 51; the table below). This was the last check round.

## What was checked

- **Rows:** the 12 rows ending `-alamosa` (not `-alamosa-county`) in `local-clauses-CO.csv`, found by id.
  - All are LANDLORD_EDUCATION, NEEDS_REVIEW, inactive, ADDS, jurisdiction 0801090, last_checked 2026-12-10.
  - The file is LF only.
- **Citation lines:** the lines for the 12 rows in `citations-local-CO.csv` (CRLF). I read the four that round 2 edited in full, plus the contractor row's other five.
- **Decision log** (`lease-clause-decision-log-local-CO.md`): these Alamosa city sections:
  - drafting;
  - round 1 applied;
  - round 1 follow-ups m12 and m13;
  - the note on commit a3c2163 (in Greenwood Village's round 3 section);
  - round 2 applied, with its l1 corrections and l2 lead.
- **Reports:** rounds 1 and 2.
- **City sources read whole:**
  - the Building Permit Fee Schedule "A" and "B" (Revision 8/9/2023);
  - the Contractor's License Application (both pages);
  - Ordinance No. 16-2018;
  - the Turf Watering Schedule page;
  - the April 7, 2026 post;
  - the Utilities, Trash Collection and Water & Wastewater pages;
  - Development Services (the STR paragraph);
  - Police Department Hours & Fees (dog licenses);
  - the fine schedule's City Ordinances pages and its Animals page (page 10's "7-1 OVERCROWDING 7604 *" and "7-2 BURNING IN CITY LIMITS 7503 *"; page 11 in full).
- **Saved 2026 C.R.S., whole sections:**
  - 38-12-503 ((1) to (14));
  - 38-12-505(4) (the life, health or safety list, for (4)(a)(II)'s "(4)(l)");
  - 12-115-116;
  - 12-155-118;
  - 18-18-406(3)(a).
- **Parents:** read in a scratch join (`library.py join`): `no-sublet-assign`, `landscaping-irrigation`, `snow-removal`, `parking-vehicle-rules`, `no-disturbance` and `landlord-maintenance`. Each sentence the bodies say about a library clause matches it.
- **Comparison rows:** the contractor rows for Englewood, Arvada, Loveland, Frederick (VERIFIED), Glendale, Greenwood Village and Louisville (in review), and the VERIFIED `edu-lodging-tax-alamosa-county`.
- **Quote check:** my own (`tools/qc3.py`, `python3 -I`, lowercase alphanumerics). It runs over the city's `txt/` and `ocr/`, the DR 1003 transcript and the saved C.R.S. titles.
  - All 63 double-quoted passages in the 12 titles and bodies are found, and all 63 still are after the fixes.
  - **Planted near-misses, all absent:**
    - "Plan review fee 20%"
    - "valid for 60 days"
    - "Permit renewal/Extension 180 day"
    - "85% of original permit fee" and "150% of original permit fee"
    - "FINE: Work without a permit"
    - "a fifteen day investigation period"
    - "Limited Fee: $15.00"
    - "Revision 8/9/2022"
    - "7-1 OVERCROWDING 7504"
    - "Seventy-two hours, where the condition materially interferes"
    - "Forty-eight hours, where the residential premises are uninhabitable"
    - "at least forty-eight hours in advance of entry"
    - "within forty-eight hours after the tenant's request"
  - **Their true forms, all found:**
    - the 25% plan review line;
    - the 90-day renewal line;
    - 80%;
    - "FINE: Roofing/Building without a permit";
    - the ten-day sentence;
    - "General Fee: $25.00";
    - "Revision 8/9/2023";
    - "7-1 OVERCROWDING 7604" and "7-2 BURNING IN CITY LIMITS 7503";
    - 38-12-503(2)(b)(I)(A) and (B) word for word;
    - (6)(a)(III)'s "at least twenty-four hours in advance of entry" and "and, without immediate remediation, would cause";
    - (4)(a)(II)'s "within twenty-four hours after the tenant's request";
    - (3)(e)(I)'s "Written notice from a governmental entity regarding the condition".
  - The alphanumeric squeeze finds "$1- $500 $25" in the statutes, which means nothing. It is absent from the city files.
- **Research wording:** I scanned the titles and bodies for LEAD, Municode, unread, corpus, fetched, checker, research, round, "read for", "not read", "was read" and "row". There are no hits, apart from "ground" and "grounds".
- **"Only", "allows", "must":** I read every sentence that uses them. Each has its source (see the full pass).
- **Guard:** `check-local.py` passes on a scratch copy after the apply script.
- **Background work:** none was started.

## Round 2's changes, read fresh

**Contractor row (`edu-contractor-license-alamosa`):**
- **The (2)(a) trigger.** 38-12-503(6)(a) applies to "A landlord that has notice of a condition described in subsection (2)(a)". (2)(a) is (I) "Uninhabitable as described in section 38-12-505" or (II) "In a condition that materially interferes with the tenant's life, health, or safety". The body now names both: "a condition that makes the home uninhabitable or materially interferes with the tenant's life, health or safety". (6)(a)(III)'s limit to entry "necessary to commence or maintain remedial action" is kept as "Where the work repairs ...". Holds.
- **(6)(b), read whole:**
  - (I) date and time and "a reasonable estimate of the duration": the body has it.
  - (II) the tenant "may reasonably deny entry ... The landlord must then propose": the body says "the tenant may reasonably deny that time, and you then propose another". (II)'s "Except as provided in subsection (6)(a)(III)" is respected, because "that time" refers to the 24-hour notice entry.
  - (III) "A tenant may permit the landlord to enter the dwelling unit with less than twenty-four hours advance notice": the body says "The tenant may agree to less notice". Holds.
  - (6)(a)(III)'s second exception drops "would cause" (f1).
- **The (6) cite.** "(C.R.S. 38-12-503(2)(a), (6)(a)(III), (b))" matches the passages used. The citation line's field and note match.
- **The re-inspection footnote.** The schedule's "*A minimum charge of one hour. The total cost to the jurisdiction, whichever is greatest. The cost shall include administration and overhead cost." becomes "$50.00 an hour, with a minimum charge of one hour, or the total cost to the city, including administration and overhead, if that is greater". That is faithful. The schedule's "*" items are additional plan review, re-inspections "assessed under provision R 108.4" and inspections outside normal business hours; the body lists the last two. The fee schedule citation line's note still gives only the one-hour minimum (f3).
- **The plan review fee.** "a plan review fee of 25% of the building permit fee" is now an item ("Plan review fee 25% of building permit fee"), not added to every permit. Holds.
- **The other fee items** against the schedule:
  - "$1- $500 $24";
  - demolition "(MUST provide approved State Permit) valid for 30 days $15.00";
  - "Permit renewal/Extension 90 day 1 time only 50%";
  - "Permit refunds only if no inspections have occurred 80%";
  - both "200% of original permit fee" fines.
  All are exact.
- **The title** ("... Building Without a Permit Is Fined at 200% of the Permit Fee") is no wider than "FINE: Roofing/Building without a permit". It leaves out "Roofing", which narrows it, not widens it. Holds.
- **The state paragraph.**
  - 12-115-116(2) and (4): rental property occupied or to be occupied by tenants is subject to the article's inspection and licensing provisions, except maintenance or repair of existing facilities ((6)(c) defines that).
  - 12-155-118(2): rental property is subject to the article's licensing, "unless specifically exempted therein".
  - 12-155-118(6)(a)(II): sinks, faucets, drains, showers, tubs and toilets.
  - The body says this right, and "(6)" now covers "plumbing work the state law exempts for everyone".
  - Considered and not a finding: 12-115-116(12) bars a city from requiring its own license of a state-licensed electrician (registration without a fee is allowed). The row doesn't say electricians need a city license, and its course (a city-licensed contractor, or the Building Official's written answer) still holds, with the state paragraph requiring state licensing for electrical work on a rental.

**Property maintenance code row (`edu-property-maintenance-code-alamosa`):**
- **The notice sentence**, against 38-12-503(2)(a), (b) and (3)(e), read whole:
  - (3)(e) gives notice "of a condition described in subsection (2)(a)" by "any writing", including "(I) Written notice from a governmental entity regarding the condition". The row now reaches both (2)(a) conditions. Holds.
  - (2)(b)(I)(A) is "Twenty-four hours, where the condition materially interferes with the tenant's life, health, or safety", and (B) is "Seventy-two hours, where the residential premises are uninhabitable as described in section 38-12-505 or otherwise". The row's "24 hours where the condition materially interferes ..., and 72 hours otherwise" is right, because (B)'s "or otherwise" catches everything (A) doesn't.
  - "starts its time to begin repairs" stands for "commence remedial action ... within the following period after having notice". That is the same short wording as the VERIFIED county rows, and fine.
- **"whichever ends first".** "act on it within the time it gives or the state's time to begin repairs, whichever ends first" holds for the stricter case either way: a city notice giving 30 days doesn't stretch the state's 24 or 72 hours, and a city notice giving less is followed. For a city notice about something that isn't a (2)(a) condition, there is no state time, and the course falls back to the notice's own time. Holds.
- **The comparable unit or hotel room sentence, against (4).** (4)(a)(II): "If the condition materially interferes with the tenant's life, health, or safety or is a condition described in section 38-12-505 (4)(l), remedial action must include ... at the request of the tenant and within twenty-four hours after the tenant's request: (A) A comparable dwelling unit ... at no cost to the tenant; or (B) A hotel room". The row gives the life, health or safety branch with "at the tenant's request and within 24 hours". Leaving out (4)(l), an inoperable elevator for a tenant who can't use the stairs, changes little: 505(4) already presumes (4)(l) to be a life, health or safety condition, and the notes record the choice. Holds.
- **Considered, not a finding:** (6)(a)(I)'s duty to contact the tenant within 24 hours isn't in this row. The row says it "adds to your repair duties under Colorado's habitability law (see Colorado's entries on habitability)" and doesn't claim to list them. The VERIFIED county rows are the same.
- **Citation line:** "C.R.S. 38-12-503(2)(a), (b), (3)(e)(I), (4)(a)(II)", with the round 2 note. Matches.

**Open burning row (`edu-open-burning-alamosa`):**
- The chapter 7 LEAD line now reads "sections 7-1 (overcrowding) and 7-2 (burning in city limits)", with "Named in the fine schedule only (page 10); 7-1 is read with 7-2 to rule it in or out as an occupancy rule".
- The notes quote "7-1 OVERCROWDING 7604 *" (page 10, line 405 of the text, just above 7-2's line 406, and above the page's "Page 10 of 12" footer). Holds.
- Nothing in the body is drafted from 7-1's name. Right.

**Round 2's notes sentences:** each of the 12 rows' sentences matches what changed. The three changed rows (contractor, property maintenance code, open burning) say what changed; the other nine say "round 1's edits read against their sources; no change to this row". The contractor sentence says "the 38-12-503 citation line updated to match". The 12-155-118 line was updated too (its note says "cited as (6) from check round 2"). That is a trivial omission and needs no fix.

**Edited citation lines (4):** each line's citation field matches the body's cite, and each note says what was read and when it was edited. All are CRLF with 10 fields.

**The log's round 2 section:** it records l1 (both corrections to the m12/m13 section) and l2 (the narrow notice sentence in seven VERIFIED rows, plus Glendale and Louisville) as the lead's targeted fix. It is accurate. l2 is still open; it isn't part of this unit.

## The full pass (all 12 rows)

- **Short-term rentals.**
  - The STR paragraph and the "$750 ... $300" sentence are exact.
  - The title ("Need a City Application, and Each Zone Has a Cap") rests on the page's caps, waitlist, "STR Application" link and "First time applicants must pay a fee". The page doesn't say in words that an STR needs an application, but a capped zone with a waitlist can't be entered without one. I let it stand.
  - The subletting sentence matches `no-sublet-assign`.
- **Lodging.**
  - The rates (8.4 = 2.9 + 3 + 2.5) and the DR 1003 lines were checked in rounds 1 and 2. I didn't re-open the workbook.
  - Both license quotes are exact.
  - The marketing district's "ask the Department of Revenue" matches the VERIFIED county row word for word.
  - "short-term rental permit rules": f2.
- **Water waste.**
  - Section 20-36 a) to h) is against Ordinance No. 16-2018's text, every exception on its own item (a)'s 21 days and golf greens; b)1-4 with "so long as the system is attended"; e)'s two exceptions; g)'s "more than ten business days after notice").
  - "includes, but is not limited to" is kept.
  - The turf page's hours, odd and even days, Mondays, its three exceptions and the $50/$100/$200 and fourth-violation line are exact. The page calls the $50 a "First Violation", and the body's "fine" is what the page's list means.
  - Holds.
- **Open burning.**
  - The April 7 post's list is quoted or paraphrased right, as is its "Residents and businesses who pay for municipal trash services" condition. "issued during a run of red flag warnings" matches the post's "numerous Red Flag Warnings being issued over the last couple of weeks".
  - The smoking ban is attributed to the post, with "until further notice".
  - The grill course holds for the stricter case.
- **Utility billing.**
  - Every quote is exact (account, deposit, billing, meter box, 2,400 accounts, the district's 1,700 residents).
  - The $70 toter fee and the extra-pickup fee match the Trash Collection page.
  - "billed together" rests on the Utilities page's one "Alamosa Water, Sewer, & Trash" bill and the toter fee "added onto your utility bill". Fair.
  - 38-12-103(1)(b)(II) was checked in round 1.
- **Dogs.**
  - The license fees ("$2.00 Spayed/Neutered", "$10.00 Unaltered") are exact.
  - Every animal line on page 11 matches the bullets, with the printed section numbers and "SUM", and "75" without a dollar sign.
  - The schedule's line "Animal Violations may be subject to court costs and surcharges" isn't mentioned. The body gives fines "among others" and doesn't claim totals, so this isn't a finding.
- **Snow.**
  - "16-21 SNOW/ICE REMOVAL 7338 $100.00" (page 9) is exact.
  - The clause paragraph matches `snow-removal`.
  - The 31-15-401(1)(c) paragraph is the VERIFIED wording.
- **Home grows.**
  - 4-172 to 4-176, each "*", match page 7.
  - The state sentence matches 18-18-406(3)(a)(II)(A), (B), read whole: "Regardless of whether the plants are for medical or recreational use", "a county, municipality, or city and county law expressly permits", "an enclosed and locked space", and the medical 24-plant exceptions as "medical marijuana has its own plant-count rules".
- **Junk vehicles and parking.**
  - 14-33 and 14-56 ($100.00, $200.00, "*") and 19-41 A, B, C-1, C-2 ($25.00) and 19-43 A ($20.00), B-1, B-2 ($25.00) match pages 6, 9 and 12.
  - "allows only operable, currently registered passenger vehicles" matches `parking-vehicle-rules` ("Only operable, currently registered passenger vehicles may be parked ...").
- **Noise.**
  - "11-43 DISTURBING THE PEACE 5311 *", "14-2 LOUD SPEAKERS *" and "14-71 UNREASONABLE NOISE PROHIBITED $100.00" are exact.
  - The clause sentence matches `no-disturbance`.
- **Property maintenance code.**
  - The handout's list and the codes page are stated right (as round 1 found).
  - The notice paragraph is covered above.
- **Contractor licensing.**
  - Every form item and quote is exact against both pages of the application.
  - "A contractor who applies now can't start work in the city until the ten days have run" restates the applicant's own undertaking ("agree not to undertake any work within the city limits until expiration of this time"). It is a fair plain-words reading, and the course it gives ("allow for that before urgent repairs") costs nothing.
  - f1.
- **Penalty paragraph (11 rows; the lodging row has none):** the same text throughout. It was read against 13-10-113(1) and 13-10-103 in rounds 1 and 2, and I made no change.
- **Service requests:** none is stated as a rule. "Ask the Building Department", "ask the Department of Revenue" and "the Building Official's written answer" each come with a course that holds without the answer, except the marketing district's lookup, which matches the VERIFIED county row.

## Minor findings

All three are fixed by the apply script.

**f1. Contractor row: the no-notice emergency exception drops "would cause".**
- 38-12-503(6)(a)(III): no advance notice is required "when the condition poses an active and ongoing threat of causing, and, without immediate remediation, would cause, substantial and material damage to the residential premises".
- The body says "poses an active and ongoing threat of causing substantial and material damage to the premises without immediate remediation". That drops the statute's second condition (that the damage would follow without immediate remediation), so the exception reads a little wider: a threat alone would excuse notice.
- Louisville's contractor row (in review) keeps the statute's words. No VERIFIED row uses the short form.
- **Fix:** "or poses an active and ongoing threat of causing, and without immediate remediation would cause, substantial and material damage to the premises (C.R.S. ...". The cite is unchanged.

**f2. Lodging row: "permit rules".**
- "The city's short-term rental permit rules are in the city's entry on short-term rentals."
- The Development Services page names an ordinance, zones, caps, a waitlist, "STR Regulations", an "STR Application" and fees, but no permit. Round 1 (m8) took "permit" out of the STR row for this reason.
- **Fix:** "The city's short-term rental rules are in the city's entry on short-term rentals."

**f3. Fee schedule citation line: the note gives only half the footnote (notes only).**
- The line `edu-contractor-license-alamosa` / "City of Alamosa, Building Permit Fee Schedule 'A' and 'B' ..." says "$50 per hour items, one-hour minimum". The body now carries the whole footnote (round 2, c2).
- **Fix:** the note quotes the footnote whole ("A minimum charge of one hour. The total cost to the jurisdiction, whichever is greatest. The cost shall include administration and overhead cost."), marked as completed at check round 3.

**Notes in all 12 rows.** The round 2 tail "Check round 3 (at most) pending, then rule 80 reads and the place spot-check." becomes a round 3 sentence, then "Check rounds closed (round 3 was the last); rule 80 reads and the place spot-check next."
- In the contractor and lodging rows, the sentence says what changed.
- In the other ten: "round 2's edits read against their sources; no change to this row."

## Which rows can be VERIFIED

None yet. The code and charter are only on Municode (library.municode.com/co/alamosa; it refuses the shell, and Chrome hasn't been tried). The fine schedule is from 2019, and the general penalty section is unread (needs-taylor item 51).

Each row can close once the sections below are read in Taylor's Chrome, one page at a time, and checked against the row, or the row is narrowed to them. The ordinances adopted since the code's currency date that touch them are needed too (the council portal, cityofalamosa.diligent.community, loads by script). For each row, a later read must confirm:

| Row | What a later read must confirm |
|---|---|
| All 11 with the penalty paragraph | The Charter's court and penalty provisions and the code's general penalty section: the fine and jail limits, and whether the city has superseded 13-10-113(1). The court-of-record statement stands on the Municipal Court page unless an ordinance says otherwise. Whether the 2019 fine schedule is still the court's current schedule (a later resolution). |
| Short-term rentals | The spring 2022 STR ordinance: the STR definition (how many days, and whether a non-owner-occupied or a tenant's stay counts), the zones and caps, the waitlist, the fees ($750, $300), whether approval is a permit, license or registration, and host duties. The STR Regulations (Google Drive link), if the source rule allows. Whether the ordinance is codified (the body says "the ordinance itself is in the city's code"). |
| Lodging tax | Whether the city levies its own lodging tax (the code's tax chapter, or DR 1003's Cities with Local Lodging Tax page, Alamosa row); the code's definition of retail sale as it reaches lodging; whether the city's sales tax and business license sections cover short stays (the license quotes rest on the Sales Tax page). |
| Water waste | Section 20-36 as it stands now (whether Ordinance No. 12-2020 amended it), and Ordinance No. 12-2020 itself (May 20, 2020): the days, hours, season, exceptions (including vegetable gardens) and the penalty ladder the turf page gives ($50/$100/$200, the fourth violation "at the discretion of the municipal judge", loss of service). |
| Open burning | Section 7-2: what "open burning" covers (fire pits, chimineas, charcoal or gas grills), any exceptions, and any fire restriction power. Section 7-1 (overcrowding), to rule it in or out as an occupancy rule. Whether the 2025 Colorado Wildfire Resiliency Code adoption (April 2026) adds anything for existing homes. |
| Utility billing | Chapter 20: the rates (20-5, 20-10, 20-31), deposits (the $50 and its refund cases), who may hold an account (owner or tenant), billing and due dates, shut-off for nonpayment, and any lien on the property for unpaid charges. |
| Dogs | Chapter 3 read whole: the true section numbers behind the printed "3.5", "3.7" and "3.9"; any limit on the number of animals; at large, license and vaccination rules; vicious animal, barking and waste rules. |
| Snow | Section 16-21: who must clear which surfaces (owner, occupant or both; the public sidewalk), and how soon after a snowfall. |
| Home grows | Sections 4-172 to 4-176: the plant limit (whether below 12), location and manner, lighting, "perceptible", ventilation, and whether an owner or landlord who allows a grow is covered. |
| Junk vehicles and parking | 14-33 and 14-56 (the junk vehicle definition, abatement, and whether private property is covered); 19-41 (which vehicles the 72-hour limit covers; semi-trucks in residential zones) and 19-43 (the all-night and alley parking limitations). |
| Noise | 11-43, 14-2 and 14-71: what unreasonable noise is, and whether an owner who allows it is covered. |
| Property maintenance code | The building code adoption ordinance: whether the IPMC was adopted, which edition, and its local amendments (including any heat dates and any rental or occupancy rules). |
| Contractor licensing | The contractor licensing sections: who must be licensed, what General and Limited cover, owner exemptions, the ten-day investigation, and how the city treats state-licensed electricians and plumbers (12-115-116(12)). The building code adoption and permit sections (which work needs a permit; R 108.4 re-inspections). The code's permit fee and penalty sections behind the 2023 schedule's 200% fines. Whether a fee schedule newer than Revision 8/9/2023 exists. |

## Rule 80: passages for Claude Code's read against the sources

- **`edu-contractor-license-alamosa`:**
  - the body's "or poses an active and ongoing threat of causing, and without immediate remediation would cause, substantial and material damage to the premises", against 38-12-503(6)(a)(III);
  - the notes' round 3 sentence;
  - the fee schedule citation line's note, against the schedule's "*" footnote.
- **`edu-lodging-tax-alamosa`:** "The city's short-term rental rules are in the city's entry on short-term rentals.", against the Development Services STR paragraph; the notes' round 3 sentence.
- **The other ten rows:** the notes' round 3 sentence only.
- **Not changed:**
  - status and last_checked in every row and line;
  - ids, topic keys, parents and rule types;
  - titles;
  - the other ten rows' bodies;
  - every other citation line.

## Apply script

- **Location:** `/tmp/claude-1000/s/073765674145/scratchpad/ac3/tools/apply-alamosa-r3.py`. The quote checker is beside it as `qc3.py`.
- **What it edits,** against the live files:
  - the named fields (bodyText and notes only) of the 12 rows, found by id, in `local-clauses-CO.csv`: 14 field edits;
  - the notes field of 1 citation line, found by id and citation start, in `citations-local-CO.csv`.

  Lines other units append meanwhile don't matter.
- **Safeguards:**
  - Byte-exact: LF is kept in `local-clauses-CO.csv` and CRLF in `citations-local-CO.csv`. It refuses a file with the wrong line endings.
  - It refuses:
    - any field edit whose old text isn't found exactly once (in the field and in the record), or that changes more than its field;
    - any row not of jurisdiction 0801090;
    - any citation line not found exactly once, or that doesn't round-trip byte for byte;
    - any line edit whose old text isn't found exactly once in its field, or that changes a field other than citation or notes.
  - It never edits status, last_checked, topic_key, parent_row or id.
  - It writes nothing unless every edit applies, and it refuses unrecognized arguments.
- **Tested on a scratch copy** (the five `*-CO.csv` files and `check-local.py`, since deleted):
  - All 14 field edits and the 1 citation line edit applied.
  - Only the 12 named records changed: contractor and lodging in bodyText and notes, the other ten in notes only. Every other row is identical (762 records before and after), and the file has no CR.
  - Only the named citation line changed. The line count is unchanged (3238) and there is no bare LF.
  - `check-local.py` passes.
  - Quote check after the fixes: 63 quotes, 63 found, and the restored "without immediate remediation would cause" is found in the statute.
  - A second run refuses (old text no longer found), and an unrecognized argument is refused with the usage line.

Usage (from any folder):

```
python3 -I /tmp/claude-1000/s/073765674145/scratchpad/ac3/tools/apply-alamosa-r3.py --dry-run
python3 -I /tmp/claude-1000/s/073765674145/scratchpad/ac3/tools/apply-alamosa-r3.py
```

(`--root DIR` points it at another copy of the repo; it defaults to /home/tsteinbaugh/property-manager-landlord-app.)
