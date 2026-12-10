# [Local law] Federal Heights city (GEOID 0826270): independent check, round 2 of at most 3 (SOP rule 80)

*Checked 2026-12-10 by Claude Code, a fresh agent that didn't draft the rows or check round 1. Read-only on the repo apart from this report. The fixes are in an apply script in the checker's scratchpad (see the end); nothing has been applied.*

## Result

- **Serious findings: 0.**
- **Minor findings: 4.**
  - 1 changes landlord-facing words: m1 (the standards row says 10-17 "replaces" model-code sections; one of them is added).
  - 3 are notes or a citation line only: m2 (notes call reused wording VERIFIED when its source rows are in review), m3 (a stale quote in the pets notes), m4 (a stale "fetch it next round" on a citation line).
- **Is the round clean?** No, but only m1 touches a body, and it is one word. If the fixes are applied, round 3 checks them.
- **Every round 1 edit holds** as applied (s1, m1 to m10, the flags), and so do the repair-notice paragraph and the m11 edits.
- **Status:** every row stays NEEDS_REVIEW and inactive. None of the code is read (Municode; needs-taylor item 53). See "What each row waits on".

## What was checked

- **Rows:** the 6 rows whose ids end `-federal-heights` in `local-clauses-CO.csv` (snapshot taken at the start; found by id). All are LANDLORD_EDUCATION, NEEDS_REVIEW, inactive, ADDS, jurisdiction 0826270, last_checked 2026-12-10. The file is LF only.
- **Citation lines:** all 56 lines for the six rows in `citations-local-CO.csv` (51 from drafting, 5 added by m11). Every line has 10 fields, ends in CRLF, and is READ or LEAD; the whole file is CRLF (3,413 of 3,413 line ends).
- **Decision log:** the Federal Heights sections "drafting", "round 1 applied" and "m11 documents" (with "m11 applied").
- **Reports:** round 1 (`check-federal-heights-2026-12-10-r1.md`) and the repair-notice fix's round 2 (`check-repair-notice-2026-12-10-r2.md`, its Federal Heights section).
- **Corpus hashes after the removal:**
  - `sha256sum -c MANIFEST.sha256`: all 365 OK. The manifest lists exactly the files on disk (no extra, none missing).
  - `SOURCES.txt`: 172 entries. 171 match their file in `raw/`. The one missing is `doc-2019_Website_Address_List_6_tw.pdf`, and SOURCES' second header line says why: removed to keep the corpus under 40 MB, a 2019 list of changed street addresses used by no row, its line and SHA-256 kept, its text kept in `txt/` (it is there).
  - The four m11 PDFs match their SOURCES hashes and their `fetch-log.tsv` lines (18:44:04Z to 18:44:24Z, HTTP 200). Each has a text file in `txt/`.
- **Sources read for this round (text in `txt/`):**
  - Ordinance No. 23-02, whole (10-16, 10-17 (a) to (f), 10-18 to 10-22 headings and the IBC/IRC 105.2 amendments, Sections 2 to 7, both readings).
  - Ordinance No. 21-01: the adoption list (to test a near-miss).
  - Building Permit Requirements handout, whole.
  - Backyard Chicken Application, whole.
  - For round 1's edits: the 2023 Inspection Checklist (scope, 10-100(c), (d), 10-104(b), (d), (f), 10-105, 10-106, 10-107), the Rental Housing Inspection Program page, the Registration Form, the Adopted Technical Codes page, the Water and Sewer Rates page, the Owner's Authorization form, the Request a Final Utility Bill form, the Stormwater Utility Fee page, the Weed & Junk Enforcement page, the Backyard Chickens page, the 2026 Fee Schedule lines, the Contractor Registration Application.
  - Council minutes: the 26-03 entries (January 20, March 3 and 17, 2026) and the 25-01 and 25-08 entries. The saved minutes start January 7, 2025.
- **Statutes, saved 2026 C.R.S., whole sections:** 38-12-503 (1) to (8); 38-12-505(4) to (6); 12-115-116; 12-155-118.
- **Parents and flags** (`library.py join`): the four flagged sentences are word for word in `edu-rental-inspection-co`, `edu-heating-duty-co`, `edu-no-landlord-registration-rule-co` and `edu-confirmed-absences-habitability-co`. The parents `edu-habitability-operational-duties-co`, `landlord-maintenance`, `landscaping-irrigation`, `edu-municipal-utility-lien-co` and `pet-policy` exist, tagged CO, with the rows' topic keys.
- **Reused wording:** the standards row's habitability paragraph is identical to `edu-property-maintenance-code-alamosa`'s (compared by script). The weeds row's nuisance sentence is word for word in `edu-weeds-landscaping-greenwood-village` and `edu-weeds-montrose` (place name aside). The statuses of the source rows were read (m2).
- **Quotes:** my own script (`tools/qc.py`), every double-quoted passage in the six bodies against `txt/` with whitespace, curly quotes and link markers normalized: 65 quotes, 62 found as printed. The 3 others were read in the text and are exact: the checklist's heating sentence (a "PASS FAIL N/A" label inside it), the contractor form's electrical sentence (two columns interleaved), and the DORA sentence (a `[LINK ...]` marker my script didn't strip).
  - **Planted near-misses, all absent:** "not a complete list of all projects", "authorization signed by the land owner", "deemed a nuisance that shall be abated", "within 10 feet of the entrance", "no more than eight (8) backyard", "investigation fee equal to 200 percent", "Decks over 36 Inches above Ground Level", "Minor Roofing Repair (2 Square or Less)", "Sec. 6-171", "at least once every three years", "within 50 days of the scheduled inspection".
  - **Planted positives, all present:** "including appendix chapter A", "not a complete list of all types of projects", "authorization to apply for a Backyard Chicken Permit signed by the land owner", "deemed a nuisance that may be abated", "at least once every four years".
  - One planted "near-miss" ("including appendix chapters A") was found: it is in Ordinance 21-01, for other codes. Not a fault in the row; noted so the test isn't misread.

## What holds

### Round 1's edits, as applied

- **s1.** The scope sentence ends after the accessory structures; the next sentence puts 10-100(c)'s duty on "the properties, including buildings and their equipment, devices and safeguards", opens "Except as the article provides otherwise" (the checklist's "Except as provided herein"), and keeps "provided the use is not a danger or hazard as the city's building official deems". Matches the checklist word for word in substance.
- **m1.** 10-100(d)'s no-degradation sentence has "the building code or applicable law under which the building was constructed".
- **m2.** "hot and cold running water at each plumbing fixture as its normal operation needs" matches 10-104(d)(2)'s "necessary for its normal operation".
- **m3.** The IPMC paragraph says the checklist quotes the code, states the 2012/2021 conflict, and gives the 2021 edition as the course until the inspector answers.
- **m4.** "The city's pages don't say when a new rental must first be registered, so register before a tenant moves in and each year after". Advice, marked as such.
- **m5.** The mobile home park and multi-unit note is tied to the residential water rates; it is the asterisk note to "Residential water rate tiers", and the sewer table lists its own Multi Family and Mobile Home Park rates.
- **m6.** The final bill form asks for the "Forwarding Address for Seller" and "Name of New Buyer"; the row says it is written for a sale. The authorization form has "Remove Tenant" and "Effective Date of Change".
- **m7.** "the Building Department's written answer".
- **m8.** "and in the planter strip along the street" (the weed rule's "'planters strip'"); chapter 66 is on the chapter 30 LEAD line; the notes credit the chapter 30 title to the Municipal Code and Charter page.
- **m9.** "must be approved by an HOA if one exists" is quoted from the overview.
- **m10, the flags (notes only).** The three proposed flag texts and the smoke candidate are in the notes, each marking a sentence that states silence, each sentence found word for word in its state row. The flag texts restate the city's sources without widening them.

### The repair-notice paragraph (standards row), against 38-12-503 read whole

The paragraph is word for word Alamosa city's (compared by script), which `check-repair-notice-2026-12-10-r2.md` asked for. Read fresh:
- **Both (2)(a) conditions:** "uninhabitable" ((2)(a)(I)) and "materially interferes with the tenant's life, health or safety" ((2)(a)(II)).
- **24 and 72 hours:** (2)(b)(I)(A) 24 hours for life, health or safety; (B) 72 hours "where the residential premises are uninhabitable ... or otherwise". The row: "24 hours where the condition materially interferes ..., and 72 hours otherwise". Right way round.
- **A city notice counts:** (3)(e)(I), "Written notice from a governmental entity regarding the condition".
- **Begin, continue, finish:** (2)(b)(I), (II) ("continue performing the remedial action as needed until the condition was remedied or repaired") and (III) ("within a reasonable time after commencing"). The row's "and by the time the notice gives" only adds an outer limit; leaving out (4)(a)(I)'s excuse and (3)(d)'s tolling makes the course stricter, which is the cautious side.
- **7 and 14 days:** (3)(a)(II)(B) seven calendar days for life, health or safety, (A) fourteen "uninhabitable ... or otherwise", both from when the landlord "received notice". The row has them the right way round. "Unless you show one of the reasons it allows" is (3)(b)(I)(A) to (C), not widened.
- **(4)(a)(II):** "at the tenant's request and within 24 hours, a comparable unit or a hotel room at no cost to the tenant". The statute also reaches a 505(4)(l) condition (an inoperable elevator a disabled tenant relies on); 505(4)(l) is itself presumed a life, health or safety condition, so the gap matters only if that presumption is rebutted (as the repair-notice round 2's o3). No change.
- **"Act on any other notice within the time it gives"** is its own sentence; "otherwise" in the presumption sentence can't attach to it.
- **The citation line** reads `C.R.S. 38-12-503(2)(a), (b), (3)(a)(II), (b)(I), (e)(I), (4)(a)(II)`, every pinpoint the paragraph cites.

### The m11 edits

- **Standards row, 23-02's IPMC adoption.** 10-16(10) adopts the "International Property Maintenance Code, 2021 Edition ... including appendix chapter A". The row quotes "including appendix chapter A" exactly. The only 23-02 provisions naming the IPMC are 10-16(10) and 10-17(a), (b), (e) and (f) (I searched "IPMC" and "Property Maintenance"); 10-18 to 10-22 amend the IBC, IRC, IPC, IMC and IFGC only. So "its changes to it are in Municipal Code section 10-17" holds, and the subjects listed (a board of appeals, permit fees, refunds, violations under 1-15) are the city's replacement text. One word doesn't hold: m1. "Article II has been amended since" holds: the minutes record 25-01 ("AMENDING ARTICLE II, TECHNICAL CODES") and 25-08 (amending Sec. 10-16).
- **Contractor row, 10-17(d).** 23-02's 10-17(d) is word for word the sentence the Building Permit Fees page quotes ("Any person who commences any work on a building, structure, gas, mechanical, or plumbing system before obtaining the necessary permits shall be subject to an investigation fee equal to 100 percent of the permit fee in addition to the required permit fees"). "as Ordinance 23-02 enacted it in 2023" is accurate and doesn't claim the current code text.
- **Contractor row, the handout.**
  - "not a complete list of all types of projects" is quoted exactly, and the row's own "among other work" keeps it a partial list.
  - Every item on the permit list is on the handout's "ARE REQUIRED" list: furnace, water heater and boiler installation or replacement; gas lines; fireplaces; basement finishes; remodeling; "Electrical Modifications (State Permit)"; plumbing modifications; replacing windows and doors; roofing; siding and stucco; "All Fences"; "All Storage Sheds."; "Decks over 30 Inches above Ground Level" and "Any Deck over 200 Square Feet."; lawn sprinklers; air conditioning units.
  - Every item on the no-permit list is on the "ARE NOT REQUIRED" list: painting, flooring, wallpaper, replacing plumbing fixtures, replacing cabinets and counter tops, adding insulation, changing light fixtures, general landscaping, "Minor Roofing Repair (1 Square or Less)", minor fence picket repair.
  - No condition is dropped. The handout is the city's; the next bullets (DORA's electrical permits) and the state paragraph keep the state's rules in view. Changing a light fixture or a plumbing fixture like for like is "maintenance or repair of existing facilities" (12-115-116(6)(c): "repairing or replacing components with new components that serve the same purpose") or within 12-155-118(6)(a)(II), so the city's no-permit list doesn't contradict the state paragraph.
  - The revision date "September 13, 2023" is the handout's footer.
- **Pets row, the application.**
  - "If you are not listed as the property owner ... with the Adams County Assessor, please provide the contact information for the land owner and attach authorization to apply for a Backyard Chicken Permit signed by the land owner." The row's "asks ... for the land owner's contact information and an 'authorization to apply for a Backyard Chicken Permit signed by the land owner'" is exact.
  - The 6-170 and chapter 30 sentence: the form says by initialing, the applicant "acknowledges that It shall be unlawful for any person to own, keep, harbor, possess, slaughter, or care for backyard chickens in violation of the requirements of Municipal Code Section §6-170 and any such violation is hereby deemed a nuisance that may be abated pursuant to ... article IV of chapter 30". The row's "keeping chickens in violation of them is unlawful under Municipal Code section 6-170 and is 'deemed a nuisance that may be abated' under chapter 30, article IV" keeps "may" and the chapter; "keeping" for the form's six verbs narrows nothing a landlord acts on.
  - "the signed authorization is yours to give or refuse": the page and form require it; nothing bars refusing.
- **Citation lines added by m11:** 5 lines, 10 fields, CRLF, READ, NEEDS_REVIEW; each names its raw file and fetch time. The 21-01 line says "read in part"; the body states nothing from 21-01.

### Other spot checks (fresh)

- The registration form's 50-mile agent rule and "under penalty of perjury"; the program page's "registered annually", "2012 International Property Maintenance Code" and "at least once every four years"; the stormwater "$3.15 per single dwelling unit" under "Monthly Charge"; the fee schedule lines ($300.00, $50.00, $90.00, $100.00, $14.00, $25.00, $75.00, "$5.00 or 5% Whichever is Greater", 40.00); the weed rule's 6 and 15 inches; 10-107(c)(3)'s back-of-curb landscaping; 10-105(b), (c) and 10-104(f)(1)(a) to (d). All as the rows state them.
- The contractor row's state paragraph against 12-115-116(2), (4) and 12-155-118(2), (6): holds (the owner exemption doesn't reach tenant-occupied rental property; maintenance or repair of existing electrical facilities and 118(6)'s work stay exempt). The entry paragraph against 38-12-503(6)(a)(III), (b): holds (both exceptions, "would cause", the tenant's agreement to less notice).

## Findings

### m1 (minor, body). Standards row: 10-17 "replaces" named model-code sections, but one is added.

- **What the row says:** "its changes to it are in Municipal Code section 10-17, which replaces named sections of the model code with the city's own provisions on a board of appeals, permit fees, refunds and violations".
- **What 23-02 says:** (a) IPMC 107 and 108, (b) IPMC [A] 104.1 and (f) IPMC 109 are "repealed ... and reenacted"; for refunds, (e) says "and IPMC section 104.2, and ICCPC section [A] 102.3.7.8 is enacted to provide". Enacting isn't replacing.
- **Fix:** "which replaces or adds named sections of the model code". True on either reading of (e).

### m2 (minor, notes). Four rows' notes call reused wording VERIFIED when its source row is in review.

- **Standards:** "The habitability paragraph is edu-property-maintenance-code-alamosa's, VERIFIED wording". Alamosa city's row is NEEDS_REVIEW. The repair-notice round 2 asked for this correction, and the "round 1 applied" log says "Its note no longer calls Alamosa's wording VERIFIED", but the sentence is still there; a later sentence says the opposite ("in review, not VERIFIED").
- **Contractor:** "edu-contractor-license-alamosa's (VERIFIED wording after round 3". That row is NEEDS_REVIEW, and no VERIFIED row carries the state or entry paragraph (checked by script). I read both against the statutes this round (they hold), so Claude Code's rule 80 read should too.
- **Weeds:** "edu-weeds-landscaping-greenwood-village (VERIFIED wording". That row is NEEDS_REVIEW; the same sentence is VERIFIED in `edu-weeds-montrose`.
- **Utility:** "edu-utility-billing-alamosa (VERIFIED wording)". That row is NEEDS_REVIEW.
- **Why it matters:** a note claiming VERIFIED wording invites skipping a rule 80 read. Notes only.
- **Fix:** each sentence corrected (the script). The decision log's drafting line "Wording reused from VERIFIED rows" and the round 1 applied section's "Its note no longer calls Alamosa's wording VERIFIED" are for Claude Code to correct in the round 2 applied section (the script doesn't edit the log).

### m3 (minor, notes). Pets row: a stale quote.

- **What the notes say:** "'the permission letter is yours to give or refuse': the page requires ...". m11 changed the body to "the signed authorization is yours to give or refuse".
- **Fix:** quote the body's words, note the m11 change, and add the application's signed authorization.

### m4 (minor, citation line). The 25-01 and 25-08 LEAD line still says to fetch 23-02 next round.

- **The line:** `edu-rental-housing-standards-federal-heights`, "Ordinances 25-01 and 25-08 (chapter 10, article II, technical codes)", LEAD. Its notes end "Ordinance 23-02 ... was not saved; fetch it by the shell next round." 23-02 was fetched and read (m11) and has its own READ line.
- **Fix:** append that it was fetched and read, pointing to the READ line; 25-01 and 25-08 stay LEAD.

## Answers to the drafter's m11 questions

1. **Does replacing IPMC 107 and 108 (and 109) change notices, orders or unsafe-structure rules?** It can't be settled from the corpus: the 2021 IPMC isn't saved, and which subjects the model code puts in 104.1, 104.2 and 107 to 109 is the model code's text. The row is right not to summarize it ("This entry doesn't summarize either model code's text") and to send the landlord to the inspector, with the 2021 edition as the course. Keep it as a lead for when chapter 10, article II is read on Municode (the codified 10-17 will show the replacements as they stand after 25-01 and 25-08).
2. **Can Sec. 1-15(c)'s cost recovery be stated from 23-02's printed text?** No, not in the body. 23-02 prints Sec. 1-15 as it stood in March 2023. Ordinance 26-03's title names only "SEC. 1-15(A)", so (c) probably survives, but amendments between March 2023 and January 2025 weren't searched (the saved minutes start January 7, 2025), and the code itself is unread. Stating a code section from a three-year-old printing would be a summary of text not known to be current. Record it in the notes (the script does) and state it once Sec. 1-15 is read.
   - A related point for the same read: the 2023 text makes a general violation fine-only ((a)(1)) and "not criminal" unless designated ((a)(3)); jail appears only for listed chapter 38 and 58 offenses ((a)(2)). The penalty paragraphs don't say jail applies (they give the state limits, home rule, and "The city's own penalty sections set the penalty"), so they hold; once 26-03's 1-15(a) is read, they can state the city's own penalty.

## Observations (no change)

- **o1. Retaining walls.** 23-02's IBC 105.2 and IRC R105.2 amendments delete the model exemption for retaining walls not over 4 feet, while the handout lists a permit for "Retaining Walls over 36 Inches from Bottom of the Footing (Engineering Required)". The row doesn't mention retaining walls, so nothing is wrong; if a later round adds them, use the code as read.
- **o2. IFGC edition.** 23-02 adopts the 2018 IFGC while the Adopted Technical Codes page lists 2021. No row relies on it (the notes say so).
- **o3. Non-ASCII.** Round 1 said `local-clauses-CO.csv` was ASCII; the file now has 599 non-ASCII bytes, from other units' rows and from the standards notes' "§10-104(f)" and "30”" (checklist text quoted as printed). `check-local.py` passes; not a fault.

## What each row waits on (none can be VERIFIED without the code)

| Row | Waits on |
|---|---|
| `edu-rental-registration-federal-heights` | Chapter 10, article V on Municode (registration, local agent and inspection sections; Ordinance 13-02), checked against the checklist's quotations and the form's agent rule; the annual registration Google Form; Sec. 1-15(a) (Ordinance 26-03). |
| `edu-rental-housing-standards-federal-heights` | Chapter 10, article V (§§ 10-100 to 10-108) against the checklist's quotations; chapter 10, article II as codified after Ordinances 25-01 and 25-08 (10-16(10) and 10-17; 23-02 is now read); Sec. 1-15(a). |
| `edu-contractor-license-federal-heights` | Chapter 10, §§ 10-16 and 10-17 as codified now (25-01, 25-08) and the contractor registration sections (who must register; owner-builders); Sec. 1-15(a). |
| `edu-weeds-junk-federal-heights` | Chapter 30 (nuisances, weeds, junk; Sec. 30-106.5, Ordinance 25-12) and chapter 66 (Vegetation); Sec. 1-15(a). |
| `edu-utility-billing-federal-heights` | Chapter 62 (Utilities: lien, shut-off, owner liability; Sec. 62-4, Ordinance 26-02). The row states no city offense. |
| `edu-pets-chickens-federal-heights` | Chapter 6 (Animals; Sec. 6-229, Ordinance 26-07) and Sec. 6-170 (backyard chickens, now named by the application); chapter 30, article IV (abatement); Sec. 1-15(a). |

The Municode block is needs-taylor item 53. Nothing else needs Taylor.

## Passages for Claude Code's rule 80 read once applied

- **`edu-rental-housing-standards-federal-heights`:**
  - "which replaces or adds named sections of the model code", against 23-02's 10-17(a), (b), (e) ("is enacted to provide") and (f);
  - the corrected notes sentence on the habitability paragraph, against Alamosa city's status;
  - the round 2 notes sentence (the 10-17 wording and the two answers), against 23-02 Section 6 and the March 2026 minutes' 26-03 title.
- **`edu-contractor-license-federal-heights`:** the corrected "(its wording after round 3; that row is in review, not VERIFIED; " and the round 2 notes sentence; read the body's state paragraph against 12-115-116(2), (4), (6)(c) and 12-155-118(2), (6)(a)(II), and the entry paragraph against 38-12-503(6)(a)(III), (b), since no VERIFIED row carries them.
- **`edu-weeds-junk-federal-heights`:** the corrected nuisance-paragraph sentence, against `edu-weeds-montrose`'s status and text.
- **`edu-utility-billing-federal-heights`:** the corrected "(in review, not VERIFIED, when checked 2026-12-10)".
- **`edu-pets-chickens-federal-heights`:** the corrected quote sentence, against the body and the Backyard Chicken Application.
- **Citation line** "Ordinances 25-01 and 25-08 (chapter 10, article II, technical codes)": the appended notes.
- **Decision log** (by hand, in the round 2 applied section): correct "Wording reused from VERIFIED rows" (drafting) and "Its note no longer calls Alamosa's wording VERIFIED" (round 1 applied).

## Apply script

`/tmp/claude-1000/s/073765674145/scratchpad/fh2/tools/apply-fh-r2.py`

```
python3 -I /tmp/claude-1000/s/073765674145/scratchpad/fh2/tools/apply-fh-r2.py --dry-run
python3 -I /tmp/claude-1000/s/073765674145/scratchpad/fh2/tools/apply-fh-r2.py
```

- **What it edits:**
  - 8 field edits in 5 rows, found by id, in `local-clauses-CO.csv` (LF): one bodyText edit (m1) and seven notes edits (m2 in four rows, m3, and round 2 sentences in the standards and contractor rows).
  - 1 edit on one citation line, found by clause_id and exact citation, in `citations-local-CO.csv` (CRLF): its notes (m4).
- **What it refuses:** an edit whose old text isn't found exactly once in its field (or in the raw record), a row or citation found other than once, any unexpected change to other fields, and any unrecognized argument. On a refusal nothing is written.
- **What it keeps:** every other byte; line counts and line endings are checked before writing. Status and last_checked are left alone.
- **Options:** `--dry-run`; `--root DIR` points it at another copy of the repo (for testing). It defaults to the live repo.
- **How it was tested** on a scratch copy of the five files `check-local.py` reads (`fh2/root/`):
  - dry run, then the run: `check-local: OK`;
  - parsed before and after: only the 5 rows changed (the standards row's bodyText and notes; the other four rows' notes) and the one citation line's notes; row order and keys unchanged;
  - line counts unchanged (7,500 LF; 3,413 CRLF);
  - a second run refuses (m1's old text found 0 times) and writes nothing;
  - `--bogus` is refused.
- **After applying:** add a "round 2 applied" section to the decision log (with the two log corrections above), do the rule 80 reads, then round 3.
