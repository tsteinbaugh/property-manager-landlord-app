# [Local law] Federal Heights city (GEOID 0826270): independent check, round 3 of 3 (the last; SOP rule 80)

*Checked 2026-12-10 by Claude Code, a fresh agent that didn't draft the rows or check rounds 1 and 2. Read-only on the repo apart from this report. The fixes are in an apply script in the checker's scratchpad (see the end); nothing has been applied.*

## Result

- **Serious findings: 0.**
- **Minor findings: 2.**
  - m1 changes landlord-facing words: the utility row gives the stormwater fee as $3.15 per single dwelling unit, which is only the city's Residential class.
  - m2 is a citation line only: the 25-01/25-08 LEAD line still says the ordinances are "Named on the Adopted Technical Codes page". They aren't.
- **Is the round clean?** Almost, but not by the strict test. m1 changes what one row tells a landlord, though only by adding the fee classes the page prints next to the one the row gives. Nothing else changes a body. Round 2's edits all hold.
- **Status:** every row stays NEEDS_REVIEW and inactive. None of them can be VERIFIED until the Municode sections are read (needs-taylor item 53). The list below says what that read must confirm, row by row.

## What was checked

- **Rows:** the 6 rows whose ids end `-federal-heights` in `local-clauses-CO.csv`, found by id.
  - All six are LANDLORD_EDUCATION, NEEDS_REVIEW, inactive and ADDS, with jurisdiction 0826270 and last_checked 2026-12-10.
  - The file is LF (7,502 line ends, no CRLF). `check-local.py` passes on the live files.
- **Citation lines:** all 56 lines for the six rows in `citations-local-CO.csv`. Each has 10 fields, and the whole file is CRLF (3,414 of 3,414).
- **Decision log:** the four Federal Heights sections: drafting, round 1 applied, m11 documents (with "m11 applied"), round 2 applied.
- **Reports:** round 1 and round 2.
- **Sources** (corpus text in `~/local-corpus-build/CO/federal-heights/txt/`), read for this round:
  - Ordinance 23-02, 10-16(10) and 10-17 (a) to (f) whole, plus the headings of 10-18 to 10-22.
  - The 2023 Inspection Checklist, whole.
  - The Rental Housing Inspection Program page.
  - The Rental Housing Inspection Information sheet.
  - The Registration Form and the Appeal Request form.
  - The Adopted Technical Codes page.
  - The Building Permit Fees page, the Building Permit Requirements handout, the Building Permit Application's inspection sentences, the Contemporaneous Review of Plumbing Work page and the Contractor Registration Application.
  - The Weed & Junk Enforcement page and the Municipal Code and Charter page (chapters 30 and 66).
  - The Neighborhood Concerns Form.
  - For utilities: the Utilities page, the Water/Sewer Rates page, the Stormwater Utility Fee page, the Owner's Authorization form and the Request a Final Utility Bill form.
  - For pets: the Code Enforcement & Animal Control page, the animal license form, the Backyard Chickens page and the Backyard Chicken Application.
  - The 2026 Fee Schedule's animal, contractor, rental inspection and utility lines.
  - The Municipal Court and About pages.
  - The council minutes' 25-01, 25-08 and 26-03 entries.
- **Statutes** (saved 2026 C.R.S., whole sections):
  - 38-12-503 (1) to (14);
  - 38-12-509(1);
  - 38-12-103(1);
  - 13-10-103;
  - 13-10-113(1) to (3);
  - 12-115-116;
  - 12-155-118;
  - 31-15-401(1)(c), (d).
- **Parents and flags** (`library.py join` to a scratch file):
  - The four flagged sentences are word for word in `edu-rental-inspection-co`, `edu-heating-duty-co`, `edu-no-landlord-registration-rule-co` and `edu-confirmed-absences-habitability-co`. All four are VERIFIED and tagged CO.
  - The five parents exist, tagged CO, with the rows' topic keys.
- **Reused wording:**
  - The standards row's habitability paragraph is word for word in `edu-property-maintenance-code-alamosa`.
  - The contractor row's state and entry paragraphs are word for word in `edu-contractor-license-alamosa`.
  - The weeds row's nuisance sentence is in `edu-weeds-landscaping-greenwood-village` and `edu-weeds-montrose`, apart from the place name.
  - The statuses the notes now give are right: Alamosa city's two rows, Greenwood Village and Alamosa's utility row are NEEDS_REVIEW; Montrose is VERIFIED.
- **Quotes:** I wrote my own script (`fh3/tools/qc3.py`). It checks every double-quoted passage in the six bodies against `txt/`, with whitespace, curly quotes, dashes and `[LINK ...]` markers normalized.
  - 65 quotes; 63 are found as printed.
  - The other 2 were read on the page and are exact. In the checklist's heating sentence, a "PASS FAIL N/A" label falls inside it. In the contractor form's electrical sentence, two columns are interleaved.
  - **Planted near-misses, all absent:**
    - "including appendix chapters A" in 23-02 (it is only in 21-01);
    - "is hereby enacted to provide";
    - "at least once every three years";
    - "within 30 days of the scheduled inspection";
    - "within 14 days";
    - "not less than ten days and no more than 90 days";
    - "shall not be replaced with battery-operated units";
    - "within 10 feet of the entrance";
    - "No more than eight (8) backyard";
    - "minimum of five feet in height";
    - "deemed a nuisance that shall be abated";
    - "Renters must provide permission from their landlord with their application" (the "and/or HOA" is kept);
    - "within 20 calendar days";
    - "100-mile radius";
    - "Decks over 36 Inches";
    - "investigation fee equal to 200 percent";
    - "$3.51";
    - "allow 24 hours".
  - **Planted positives, all present:**
    - "including appendix chapter A" (23-02);
    - "is enacted to provide" (23-02);
    - "within 45 days of the scheduled inspection";
    - "within 21 days";
    - "within 30 calendar days";
    - "50-mile radius";
    - "Decks over 30 Inches above Ground Level";
    - "Any Deck over 200 Square Feet";
    - "Minor Roofing Repair (1 Square or Less)";
    - "allow 48 hours".
  - The figures were checked against their own lines:
    - the egress list (5.7 ft2, 20", 30", 44" maximum from the floor, 36" well depth);
    - the room sizes (150/100, 70/30) and their June 15, 1976 exception;
    - the fee schedule lines (appeal 300.00, non-compliance 50.00, re-inspection 90.00, contractor registration 100.00, sub 14.00, animal licenses 5.00/2.50, kennel 25.00, late payment "$5.00 or 5% Whichever is Greater", Disconnect/Turn-On 40.00).

## What holds

### Round 2's changes

- **The standards row's "replaces or adds" (m1), against 23-02's 10-17:**
  - (a) repeals and reenacts IPMC 107 and 108 (a Board of Appeals).
  - (b) repeals and reenacts IPMC [A] 104.1 (fees "as prescribed by resolution", Sec. 1-16).
  - (e) says "and IPMC section 104.2 ... is enacted to provide" (refunds).
  - (f) repeals and reenacts IPMC 109 (violations under Sec. 1-15).
  - (c) and (d) don't name the IPMC.
  - So "replaces or adds named sections of the model code with the city's own provisions on a board of appeals, permit fees, refunds and violations (fines and penalties under section 1-15)" is exact, and it holds whether or not the 2021 IPMC already has a 104.2.
  - "including appendix chapter A" is 10-16(10) word for word.
  - "article II has been amended since" holds: 25-01 amends article II, and 25-08 amends Sec. 10-16 (minutes).
- **The notes edits (m2, m3):**
  - The four "in review, not VERIFIED" corrections are right.
  - The pets note now quotes the body ("the signed authorization is yours to give or refuse") and the application's "authorization ... signed by the land owner".
  - The round 2 sentences in the standards and contractor notes match 23-02 Section 6, the March 2026 minutes' 26-03 title ("REPEALING AND REENACTING SEC. 1-15(A), PENALTIES") and the statutes.
- **The citation-line note (m4):** the appended sentence ("fetched by the shell and read whole; see the Ordinance No. 23-02 READ line. 25-01 and 25-08 stay LEAD.") is right. The line's first sentence wasn't changed when 23-02 left the line, though, and is now wrong; see m2 below.

### The habitability paragraph, against 38-12-503 read whole

- **(2)(a):** both conditions are there, uninhabitable under 505 and "materially interferes with the tenant's life, health, or safety".
- **(2)(b)(I):** 24 hours for life, health or safety, and 72 hours "uninhabitable ... or otherwise", the right way round.
- **(3)(e)(I):** "Written notice from a governmental entity regarding the condition" is notice.
- **(2)(b)(II) and (III):** continue "as needed until the condition was remedied or repaired", and finish "within a reasonable time after commencing". The row's "and by the time the notice gives" is an extra outer limit, which is the cautious side.
- **(3)(a)(II):** 14 calendar days "uninhabitable ... or otherwise" and 7 for life, health or safety, both from when the landlord "received notice", the right way round. "unless you show one of the reasons it allows" is (3)(b)(I)(A) to (C), no wider.
- **(4)(a)(II):** "at the request of the tenant and within twenty-four hours", a comparable unit or hotel room "at no cost to the tenant".
- **Left out:**
  - (6)(a)(I)'s duty to contact the tenant within 24 hours;
  - (3)(a)(I)'s presumption on failing to communicate;
  - (3)(d)'s tolling;
  - (4)(b)'s relocation details.

  The paragraph doesn't claim to be complete ("This adds to your repair duties ... see Colorado's entries on habitability"), and the repair-notice fix left (6)(a)(I) to the state rows on purpose (`fix-repair-notice-2026-12-10.md`). No change.
- **"Act on any other notice within the time it gives"** is its own sentence.

### Every row, full pass

- **Registration:**
  - 13-02's sentence, "registered annually", and "at least once every four years" are as printed.
  - The six-year exemption is from the sheet, the rent-free relative answer is the sheet's "only applies", and the 50-mile agent rule and "under penalty of perjury" are the form's.
  - The fees are as printed (CDBG "covers costs without registration or initial inspection fees").
  - The 7-to-90 days, the 30 calendar days to appeal (with the claim it must make and the refund), and the private inspector's 45, 21 and 90 days (the extension request made in writing before the 90 days run out) are all as printed.
  - The citation sentence is the sheet's, and the court page names the Rental Housing Inspector.
  - The first-registration advice is marked as advice.
  - The retaliation sentence matches 38-12-509(1)(a)(I).
  - The title's "Every Year" rests on the program page, and "Most Are Inspected" keeps the six-year exemption.
- **Standards:**
  - The scope, 10-100(c) ("Except as provided herein", "provided such use is not a danger or hazard as deemed by the city's building official") and 10-100(d) (both exceptions, "or applicable law" twice) match the checklist.
  - Every bullet matches its section, with exceptions kept:
    - the heating exclusions and the efficiency-unit exception;
    - the hard-wired detector rule;
    - the CO detector's three triggers;
    - the GFCI locations;
    - the floor covering's ten percent "or" unsafe condition;
    - the screen sizes;
    - egress "below the fourth story and in basements";
    - the room size waiver with its "but in no case" proviso and the (b) exception;
    - appliances "whether supplied by the owner or tenant";
    - 10-107's list.
  - "Among the checklist's items" covers what is left out.
- **Contractor:**
  - The form's types, licenses, insurance and fee lines are as printed.
  - The cautious course is advice, tied to what the form doesn't say.
  - The permit bullets are as printed: the separate permits, 10-17(d) word for word in 23-02, the fee table's first line, 65% plan review with its waiver list, and 4% use tax with the 50% floor.
  - The handout lists match its two columns and keep "not a complete list".
  - The DORA sentence and the plumbing sentence are kept to "work required to be performed by State Licensed Plumbers".
  - The state paragraph holds against 12-115-116(2), (4), (6)(c) and 12-155-118(2), (6)(a)(II).
  - The entry paragraph holds against 38-12-503(2)(a), (6)(a)(III), (b), with both no-notice exceptions, "would cause", the tenant's right to deny the time, and their agreement to less notice.
  - The title's "Doubles the Fee" is the page's own heading, "Double Fees for Work Commencing without a Permit".
- **Weeds:**
  - The weed rule is quoted whole, with "in heights" and "'planters strip'" as printed.
  - The weeds and junk definitions are summarized with "include, but aren't limited to" and "including".
  - The row says the junk-in-yards rule itself isn't on the page.
  - The checklist's 6 inches, 10-107(a) and (c)(3) are as printed.
  - The 31-15-401(1)(c) sentence is exact ("only if the municipality notifies the property owner and tenant ... before a fine or other liability is imposed").
  - The home rule doubt is "for the courts".
  - The Neighborhood Concerns Form sentence describes a reporting form. It isn't stated as a rule.
- **Utilities:**
  - The mobile home park and multi-unit note is quoted whole as the residential water rates' asterisk note.
  - The authorization form's two initialed statements are word for word.
  - The final bill form is a seller-and-buyer form ("Forwarding Address for Seller", "Name of New Buyer", "allow 48 hours").
  - The late payment and disconnect fees are as printed.
  - 38-12-103(1)(b)(II) is "Nonpayment of utility charges".
  - The stormwater sentence is m1.
- **Pets and chickens:**
  - The license sentence is quoted with its rabies-clinic context.
  - The fees ($5.00, $2.50, kennel $25.00) and the form's "Rabies Tag #" are as printed.
  - The overview's sentences are quoted as printed, including "and/or HOA" and the separate HOA approval.
  - The application's land owner authorization and its 6-170 / chapter 30, article IV acknowledgement ("may be abated") are as printed.
  - The six-hen limit, the prohibited fowl, the rear yard, coop, dusk-to-dawn, six-foot privacy fence and container rules are all as printed.
  - The lease advice is marked as advice.
- **Penalty paragraphs (five rows):**
  - 13-10-113(1)(a): "not to exceed three hundred sixty-four days or fined an amount not to exceed two thousand six hundred fifty dollars, or both" in a court of record, with (1)(b)'s yearly inflation adjustment.
  - 13-10-103 lets a home rule charter or ordinance supersede article 10, except listed provisions that include (1.5), not (1).
  - The court page says "a court of record", and the About page says "home rule city".
- **Research wording:** none in any body or title. The standards row's "This entry doesn't summarize either model code's text" is a scope line for the landlord, as in two VERIFIED rows (`edu-property-maintenance-code-alamosa-county`, `-routt-county`).
- **"only" and "allows":**
  - Every "only" is the source's: the sheet's "only applies", "may only be kept", "will only be conducted", 31-15-401's "only if".
  - "allows" appears once, in the presumption sentence ("one of the reasons it allows"), where it is the statute's own list of reasons.
- **Titles:** none is wider than its source.
- **Service requests:** none is stated as a rule. The vacancy and complaint inspections are "may ... contact"; the Neighborhood Concerns Form is described, not required.

## Findings

### m1 (minor, body). Utility row: the stormwater fee is given for one class only.

- **What the row says:** "The stormwater fee is $3.15 a month per single dwelling unit (Stormwater Utility Fee page)."
- **What the page says:** "Monthly Stormwater Utility Fees shown by User Class":
  - Residential, "$3.15 per single dwelling unit";
  - Mobile Home in Mobile Home Park, "$2.60 per mobile home";
  - Common Area of Mobile Home Parks and "all other Improved Lots and Parcels of Land", "$0.00162 per sq. ft. impervious area".
- **The 2026 Fee Schedule's Drainage lines:**
  - "Improved Lot/Parcel of Land With Single-Family Dwelling & Mobile Homes in R-5 $3.15/Mo.";
  - "Mobile home in R-4 + Sq. Ft. Impervious Area In Common Area of MHP 2.60/Mo. + 00.00162/Sq. Ft.".
- **Why it matters:** a landlord renting out a mobile home in a park, or a unit in a building the page might put in the square-foot class, reads a fee that may not be theirs. The row already speaks to mobile home parks and multi-unit buildings for water.
- **Fix:** list the three classes as the page prints them, without saying which class a multi-unit building falls in (neither page says): "The Stormwater Utility Fee page lists the monthly stormwater fee by user class: Residential, $3.15 per single dwelling unit; a mobile home in a mobile home park, $2.60 per mobile home; and all other improved lots and parcels of land, $0.00162 per square foot of impervious area." The notes record the fee schedule's lines and the open class question.

### m2 (minor, citation line). The 25-01/25-08 LEAD line says the ordinances are named on the Adopted Technical Codes page.

- **The line:** `edu-rental-housing-standards-federal-heights`, "Ordinances 25-01 and 25-08 (chapter 10, article II, technical codes)", LEAD. Its notes begin "Named on the Adopted Technical Codes page and in the council minutes of 2025-01-21 and 2025-07-01; texts not read."
- **The source:** the Adopted Technical Codes page names only Ordinances 23-02 and 21-01; no saved page names 25-01 or 25-08 except the minutes:
  - 25-01: 2025-01-07, first reading, and 2025-01-21;
  - 25-08: 2025-06-17, first reading, and 2025-07-01, second reading.
- **History:** at drafting (commit 69ea6fb) the line was "Ordinance 23-02 ...; Ordinances 25-01 and 25-08 ...", and the page sentence was true of 23-02. m11 dropped 23-02 from the line but kept the sentence.
- **Fix:** name the minutes only, and say why the page sentence is removed. The new text has no commas, because the field is unquoted on the line.

## Observations (no change)

- **o1. "in effect from April 15, 2023."** The Adopted Technical Codes page says the codes "will take effect on April 15, 2023 based upon the application date for all permits". The standards row drops the permit-application qualifier. For a maintenance code applied by inspection, that doesn't change the course the row gives (check against the 2021 edition, ask the inspector).
- **o2. "Neighbors report ..."** (weeds row). The form is open to anyone, and the sentence describes it without restricting it. Fine as is.
- **o3. Round 2's o1 and o2 still stand.** The handout's retaining walls aren't in the row. 23-02's IFGC edition differs from the page's, but no row relies on it.

## What a later read must confirm (none can be VERIFIED until then; needs-taylor item 53)

All of these are on Municode (library.municode.com/co/federal_heights), which refuses the shell. In every row with a penalty paragraph, Sec. 1-15 as reenacted by Ordinance 26-03 (2026) must also be read; the paragraph then states the city's own penalty in place of the state limits. Sec. 1-15(c)'s cost recovery is stated only if it is still there.

| Row | What the code read must confirm |
|---|---|
| `edu-rental-registration-federal-heights` | Chapter 10, article V's registration, local agent, inspection, correction, appeal and private-inspector sections (Ordinance 13-02 and later amendments): that registration is annual (and any registration fee, or registration as a condition of renting); the 50-mile local agent rule; "at least once every four years" and the six-year exemption; the 7-to-90-day correction time and extension; the 30-day appeal and fee refund; the 45-, 21- and 90-day private-inspector periods. Also the annual registration Google Form (off-site). Sec. 1-15. |
| `edu-rental-housing-standards-federal-heights` | §§ 10-100(c), (d), 10-104(b), (d), (f), (g), (h), 10-105(b), (c), 10-106(c) to (f) and 10-107 as codified now, word for word against the checklist's quotations (the checklist is dated 2023). Chapter 10, article II as amended by 25-01 and 25-08: 10-16(10) (the IPMC edition and appendix A) and 10-17 (whether it still replaces or adds IPMC 104.1, 104.2 and 107 to 109). Which IPMC edition the rental inspections apply (the program page's 2012 against the 2021 adoption). Sec. 1-15. |
| `edu-contractor-license-federal-heights` | §§ 10-16 and 10-17 as codified now (10-17(d)'s investigation fee after 25-01 and 25-08); the contractor registration sections (who must register, whether an owner working on their own rental must, the fee); any permit-exemption amendments (IBC 105.2 / IRC R105.2) against the handout. Sec. 1-15. |
| `edu-weeds-junk-federal-heights` | Chapter 30's weed and junk sections (the page's 7-5-1.1.1, 7-5-1.1.2 and 7-3-1.5 are old numbers): the 6- and 15-inch rule with its "owner, lessee or occupant" and the planter strip; the junk-in-yards rule; notice and abatement (and Sec. 30-106.5, Ordinance 25-12); chapter 66 (Vegetation). Sec. 1-15. |
| `edu-utility-billing-federal-heights` | Chapter 62: any owner liability, lien or shut-off rule for city water, sewer and stormwater charges (the row states none and points to chapter 62); Sec. 62-4 (graywater, Ordinance 26-02); the stormwater fee classes (m1). No penalty paragraph. |
| `edu-pets-chickens-federal-heights` | Chapter 6: the cat and dog license requirement (the row rests on the Code Enforcement page), the license and kennel fees; Sec. 6-170 (backyard chickens: the six-hen limit, the rear-yard and coop rules, the permit, landlord or owner permission); chapter 30, article IV (abatement); Sec. 6-229 (Ordinance 26-07) if any pet rule is added. Sec. 1-15. |

The Municode block is needs-taylor item 53. Nothing else needs Taylor.

## Passages for Claude Code's rule 80 read once applied

- **`edu-utility-billing-federal-heights`, body:** the new stormwater sentence, against the Stormwater Utility Fee page (`raw/sec-E01D712C.html`, the "Monthly Stormwater Utility Fees shown by User Class" table).
- **`edu-utility-billing-federal-heights`, notes:** the round 3 sentence, against the 2026 Fee Schedule's Drainage lines (`uploads/2026_07_07_Fee_Schedule.pdf`, "UTILITIES" > "Drainage").
- **Citation line** "Ordinances 25-01 and 25-08 (chapter 10, article II, technical codes)": the new first sentence, against the minutes of 2025-01-07, 2025-01-21, 2025-06-17 and 2025-07-01, and the Adopted Technical Codes page (`raw/sec-E609D616.html`), which names only 23-02 and 21-01.
- **Decision log** (by hand, in a "round 3 applied" section): record m1 and m2; the check rounds are then closed (3 of 3). The rows stay NEEDS_REVIEW on item 53 alone.

## Apply script

`/tmp/claude-1000/s/073765674145/scratchpad/fh3/tools/apply-fh-r3.py`

```
python3 -I /tmp/claude-1000/s/073765674145/scratchpad/fh3/tools/apply-fh-r3.py --dry-run
python3 -I /tmp/claude-1000/s/073765674145/scratchpad/fh3/tools/apply-fh-r3.py
```

- **What it edits:**
  - In `local-clauses-CO.csv` (LF), 2 field edits in 1 row, found by id: `edu-utility-billing-federal-heights` bodyText (m1) and notes (the round 3 sentence).
  - In `citations-local-CO.csv` (CRLF), 1 edit on one citation line, found by clause_id and exact citation: its notes (m2).
- **What it refuses** (nothing is written on a refusal):
  - an edit whose old text isn't found exactly once in its field, or in the raw record;
  - a row or citation line found other than once;
  - any change to a field other than the one named (this is how it caught and refused a first draft whose new citation text had commas in an unquoted field);
  - any unrecognized argument.
- **What it keeps:** every other byte. Line counts and LF/CRLF counts are checked before writing. Status and last_checked are left alone.
- **Options:** `--dry-run`; `--root DIR` points it at another copy of the repo (for testing). It defaults to the live repo.
- **How it was tested,** on a scratch copy of the five files `check-local.py` reads (`fh3/root/`):
  - the dry run leaves the files byte-identical;
  - the run, then `check-local: OK`;
  - parsed before and after, only that row's bodyText and notes and that line's notes changed, with 779 rows and 3,414 citation lines both times;
  - line ends unchanged (7,502 LF; 3,414 CRLF);
  - a second run refuses (m1's old text found 0 times);
  - `--bogus` is refused;
  - a dry run against the live files reports all three edits OK.
- **After applying:** add a "round 3 applied" section to the decision log and do the rule 80 reads above. That closes Federal Heights' check rounds; the rows wait on item 53.
