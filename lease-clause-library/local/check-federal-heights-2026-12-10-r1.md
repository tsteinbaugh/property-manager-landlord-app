# [Local law] Federal Heights city (GEOID 0826270): independent check, round 1 of at most 3 (SOP rule 80)

*Checked 2026-12-10 by Claude Code, a fresh agent that didn't draft the rows. Read-only on the repo apart from this report. The fixes are in an apply script in the checker's scratchpad (see the end); nothing has been applied.*

## Result

- **Serious findings: 1.** The standards row puts 10-100(c)'s maintenance duty on the accessory structures only. The checklist puts it on the rental properties themselves: the buildings and their equipment, devices and safeguards (s1).
- **Minor findings: 11.**
  - 8 change landlord-facing words: m1 to m9, except m8's notes part.
  - 3 are notes or citation lines only: the flags (m10), sources the city links but that weren't saved (m11), and part of m8.
- **Is the round clean?** No. Round 2 is needed.
- **Flags:**
  - `edu-rental-inspection-co`: Boulder and Denver's precedent applies, so the flag is proposed.
  - Two more flags are proposed: the local-agent clause of `edu-no-landlord-registration-rule-co`, and `edu-heating-duty-co` (Colorado Springs and Aurora's precedent, not Larimer County's).
  - A smoke-alarm flag is a candidate for the wrap-up to settle (m10).
- **Status:** every row stays NEEDS_REVIEW and inactive. All six rest on city pages and documents; none of the code is read (Municode refuses the shell; needs-taylor item 53). See "What each row waits on" below.

## What was checked

- **Rows:** the 6 rows whose ids end `-federal-heights` in `local-clauses-CO.csv`, found by id.
  - All six are LANDLORD_EDUCATION, NEEDS_REVIEW, inactive, ADDS, jurisdiction 0826270 and last_checked 2026-12-10.
  - The file is LF only (no CRLF).
- **Citation lines:** all 51 lines for the six rows in `citations-local-CO.csv` (CRLF): 38 READ and 13 LEAD, all NEEDS_REVIEW.
- **Decision log:** "### Federal Heights city: drafting (2026-12-10)", with its judgment calls, its 5 questions and its leads.
- **Corpus hashes:**
  - `sha256sum -c MANIFEST.sha256`: all OK.
  - Each of the 168 entries in `SOURCES.txt` matches its file in `raw/`.
- **City sources read whole (text in `txt/`):**
  - Rental housing pages and forms:
    - Rental Housing Inspection Program page;
    - Rental Housing Inspection Information (2023);
    - Registration Form;
    - Inspection Checklist (2023), all of it, including the results, correction, appeal and private-inspector paragraphs;
    - Appeal Request and Complaint forms.
  - The 2026 Fee Schedule: the administrative, building, chicken, contractor and utility lines, and the Rental Property Inspection Program lines.
  - Building and contractor sources:
    - Contractor Registration Application;
    - Subcontractor form;
    - Building Permit Fees page;
    - Building Permit Application (2022);
    - Adopted Technical Codes page;
    - Contemporaneous Review of Plumbing Work page;
    - Building Department page.
  - Code enforcement and animals:
    - Weed & Junk Enforcement page;
    - Neighborhood Concerns Form;
    - Code Enforcement & Animal Control page;
    - Backyard Chickens page;
    - Animal License form.
  - Utilities:
    - Utilities page;
    - Owner's Authorization form;
    - Request a Final Utility Bill;
    - Water and Sewer Rates page;
    - Stormwater Utility Fee page.
  - The city and its code:
    - Municipal Court page;
    - About page;
    - Municipal Code and Charter page (`sec-E0D5E6BC`);
    - the minutes of March 3 and 17, 2026 for Ordinance 26-03, and the minutes for Ordinances 25-12 and 26-02.
- **Saved 2026 C.R.S., whole sections:**
  - 13-10-103 and 13-10-113;
  - 12-115-116 and 12-155-118;
  - 31-15-401(1)(c) and (d);
  - 38-12-103(1);
  - 38-12-503(1) to (8);
  - 38-12-509(1).
- **Parents** (`library.py join`): `edu-rental-inspection-co`, `edu-no-landlord-registration-rule-co`, `edu-heating-duty-co`, `edu-confirmed-absences-habitability-co` (its smoke-alarm sentence), `edu-habitability-operational-duties-co` and `edu-municipal-utility-lien-co`.
- **Overlap:** Adams County's VERIFIED rows each say they apply only in unincorporated Adams County. `edu-dogs-cats-adams-county` names Federal Heights among the cities with their own animal rules. None reaches inside the city.
- **Precedent rows read:**
  - Rental registration and inspection: `edu-rental-license-boulder`, `edu-rental-license-denver` and `edu-rental-inspections-westminster`, with their notes.
  - Heat: `edu-heat-70-degrees-colorado-springs`, `edu-heat-70-degrees-aurora` and `edu-primary-heat-larimer-county`.
  - Alamosa's contractor, maintenance-code and utility rows.
  - Rows proposing the out-of-state agent flag (Mesa County, Aurora).
- **Reports:** Alamosa rounds 1 to 3 and Louisville rounds 1 to 3.
- **Quotes:**
  - All 60 double-quoted passages in the six bodies were checked against `txt/`, with whitespace, curly quotes and link markers normalized: 58 found as printed.
  - The 2 layout-split quotes were read in the text: the checklist's heating sentence (a "PASS FAIL N/A" box label sits inside it) and the contractor form's electrical sentence (two columns interleaved). Both are exact.
  - Near-miss negatives, all absent:
    - the drafter's 6: "any item of value", "operating garbage disposals", "exceed 8 inches", "within 45 days of the inspection", "landlord or HOA" and "bills are prorated";
    - 6 of mine: "at least once every three years", "100-mile radius", "within 14 calendar days", "no more than eight (8)" and others.
  - Positives present: "six (6) backyard chickens" and "within 15 feet of the entrance".

## What holds

### Registration row

- **"registered annually"** is the program page's own phrase, under its "Annual Registration" heading and link. The information sheet says only "registered and inspected once every four years". That doesn't contradict it, and annual registration is the stricter reading (Q1).
- **The 50-mile agent rule** is quoted whole from the form: owners within 50 miles may designate themselves, and corporations and owners further away must have a local agent who is a legal representative of the owner. Neither condition is dropped.
- **The fees** all match their sources:
  - no registration or initial inspection fee (CDBG);
  - from the Fee Schedule: appeal $300.00, non-compliance $50.00, re-inspection $90.00;
  - from the checklist: the $50.00 no-show fee and the $90.00 fee "for any failed inspections beyond the second".
- **Correction time:** 7 to 90 days, with an extension for substantial progress.
- **The appeal:**
  - 30 calendar days, a written notice to community development, the three grounds and the full refund on success all match.
  - The form says "notice and order to correct", and the row says "notice of violation or order to correct", which is what the checklist says.
- **The private-inspector paragraph** matches the checklist:
  - 45 days from the scheduled inspection;
  - for a complaint-based inspection, 21 days, then 90 days after the report;
  - the extension request in writing before the 90 days run out.
- **The new-homes exemption** is quoted as printed, on inspections, with "still must be registered".
- **The retaliation sentence** is right against 38-12-509(1)(a)(I). That paragraph covers a complaint "alleging a condition described by section 38-12-505 (1) or any condition that materially interferes with the life, health, or safety of the tenant".

### Standards row

Apart from s1, m1 and m2:

- **Quotes and figures:**
  - every quote and figure in the heat, detector, electrical, floor, door, screen, egress, room size, appliance and outside bullets matches the checklist;
  - each subsection number matches the checklist's headings (10-104(f)(2) for electrical, as the drafter noted).
- **Heat** is stated as a capability ("capable of maintaining"), as printed.
- **The room size exception** sits on the right item. The checklist prints "(Not applicable to mobile homes manufactured prior to June 15, 1976, or legal non-conforming dwelling units.)" on 10-104(b), Room Dimensions, which holds (2), floor area, so the room size bullet carries it rightly. It also sits on (c), light and ventilation, which the row leaves out (Q2).
- **"Among the checklist's items"** is enough to cover the items left out (Q2).
- **The habitability paragraph** is Alamosa's round 3 wording. It holds against 38-12-503(2)(a), (b), (3)(e)(I) and (4)(a)(II): both (2)(a) conditions, the 24 and 72 hours, and "whichever ends first".

### Contractor row

- **City figures and quotes:** every figure and quote matches the form, the Fee Schedule and the permit pages. That covers:
  - the $100.00 fee and the no-fee line for electrical;
  - the $14.00 sub registration;
  - the 10-17(d) text as the page prints it, which supports the title's "Doubles the Fee" (the page's own heading is "Double Fees for Work Commencing without a Permit");
  - the 65% plan review fee and its waiver list;
  - the 4% use tax with its 50% floor;
  - $23.50 for work valued at $1.00 to $500.00;
  - DORA's electrical permits;
  - the plumbing sentence, kept to work "required to be performed by State Licensed Plumbers".
- **The state paragraph and the entry paragraph** are Alamosa's VERIFIED wording as fixed in rounds 2 and 3, and they hold against the statutes:
  - 12-115-116(2) and 12-155-118(2) and (6);
  - 38-12-503(6)(a)(III) and (b), read whole.
- **What the entry paragraph keeps:**
  - Both (2)(a) conditions trigger it.
  - "agrees to less" isn't turned into "no notice".
  - "would cause" is kept.
  - Louisville round 3's m2 doesn't arise: the denial comes before the two exceptions, as in Alamosa's row.

### Weeds row

- **Quotes and numbers:**
  - The weed rule is quoted whole, including "in heights" as printed.
  - The page's old numbers are marked "as the page numbers them".
  - The junk definition is cut with "including".
- **Who the rule reaches:** the owner, the lessee and the occupant, as quoted.
- **The cautious course, 6 inches everywhere,** holds for both readings: the rule bans "more than six (6) inches" within 100 feet of a building or street, and the checklist says "no grass or weeds exceed 6 inches". m8 adds the planter strip.
- **The 31-15-401(1)(c) sentence** is right, and it is the VERIFIED Greenwood Village wording.

### Utility row

- **The authorization form's two initialed statements** are exact. So are the late fee ("$5.00 or 5% Whichever is Greater", under All Utilities), the $40.00 disconnect or turn-on fee and the $3.15 stormwater fee.
- **38-12-103(1)(b)(II)** is "Nonpayment of utility charges", with no lease-listing condition (that condition is (III)).
- **Chapter 62** is "Chapter 62 - Utilities" on the city's Municipal Code and Charter page.

### Pets row

- **The license sentence** is quoted whole, with its rabies-clinic context.
- **The fees** match: $5.00 and $2.50 animal licenses, the $25.00 kennel license and the $75.00 chicken permit.
- **Chicken requirements (1), (2), (3), (4), (6), (9) and (10)** are restated faithfully. The limit of 6 is exact, and so is "Renters must provide permission from their landlord and/or HOA with their application".
- **"yours to give or refuse"** is advice. The page requires the permission and bars nothing.

### Penalty paragraph (five rows)

- **"a court of record"** is exact (Municipal Court page), and so is "The City of Federal Heights is a home rule city" (About page).
- **13-10-113(1)(a) and (b)** (364 days, $2,650, adjusted for inflation each January 1) are read right.
- **13-10-103** lets a home rule city supersede article 10, except for listed provisions. (1.5) is among them, (1) isn't, and (1.5) doesn't arise for a court of record.
- **"Violations go to"** the court rests on the court page: it "hears and tries all alleged violations of the Charter and Municipal Code", and names the Rental Housing Inspector and Animal Control Officers among those who issue citations.
- **Ordinance 26-03** (Sec. 1-15(a), second reading March 17, 2026) is confirmed in the minutes.

## Findings

### s1 (serious). Standards row: 10-100(c)'s maintenance duty is put on the accessory structures only.

- **What the row says:** "... and accessory structures such as fences, retaining walls and sheds, which are to be maintained in conformance with the building code under which they were installed, provided the use is not a danger or hazard ..."
- **What the source says:** the checklist quotes 10-100(c): "Except as provided herein, such properties, including buildings, or portions thereof, and their equipment, devices and safeguards, shall be maintained in conformance with the building code under which they were installed, provided such use is not a danger or hazard as deemed by the city's building official."
  - The duty is on the rental properties, the buildings and their equipment, not on the accessory structures alone.
  - "Except as provided herein" is dropped.
- **Why serious:** it puts a duty on the wrong item. A landlord reading the row would think only the sheds and fences had to meet the code they were built under.
- **Fix:** end the scope sentence after "sheds", then: "Except as the article provides otherwise, the properties, including buildings and their equipment, devices and safeguards, are to be maintained in conformance with the building code under which they were installed, provided the use is not a danger or hazard as the city's building official deems (section 10-100(c))."

### m1 (minor). Standards row: 10-100(d)'s no-degradation sentence drops "or applicable law".

- **What the source says:** "Nothing in this article shall be construed to allow the degradation of any system, device, or equipment required by the building code or applicable law under which the building was constructed."
- **What the row says:** "the code under which the building was constructed requires". The drafting log restored "or applicable law" in the first sentence of (d) only.
- **Fix:** "nothing in the article allows the degradation of any system, device or equipment required by the building code or applicable law under which the building was constructed (section 10-100(d))."

### m2 (minor). Standards row: the hot and cold water condition is dropped.

- **What the source says:** 10-104(d)(2) reads "Each plumbing fixture shall be provided with hot and cold running water necessary for its normal operation".
- **What the row says:** "hot and cold running water at each fixture". That would put hot water at a toilet.
- **Fix:** "hot and cold running water at each plumbing fixture as its normal operation needs".

### m3 (minor). Standards row: the IPMC paragraph gives no course until the inspector answers, and calls the checklist a summary.

- **"summarizes":** the checklist quotes the code's sections with their numbers. It doesn't summarize them.
- **The conflict is stated rightly:**
  - the program page says "the 2012 International Property Maintenance Code";
  - the Adopted Technical Codes page lists the 2021 IPMC, amended, by Ordinance 23-02, effective April 15, 2023.
- **No course while the answer is pending:** the row only says to ask the inspector. That leaves no course in the meantime. Alamosa's maintenance-code row gives one ("until then, get a copy of the 2018 edition and check your rental against it").
  - The edition the city now lists as adopted is the cautious choice. The program page's 2012 reference describes the 2013 program, before Ordinance 21-01 (2018 codes) and 23-02 (2021).
  - Ordinance 23-02 is on the city's own site (m11), and the next round should read its IPMC amendments.
- **Fix:**
  - "The checklist (2023) quotes the code's sections; the code itself is in the city code."
  - Keep the conflict sentence.
  - Then: "Ask the Rental Housing Inspector which edition and which local changes apply to your rental; until you have an answer, check your rental against the 2021 edition, the one the city now lists as adopted. This entry doesn't summarize either model code's text."

### m4 (minor). Registration row: "Register before you first rent the home" isn't in the sources.

- **What the sources say:** the city's pages say registration is annual. They don't say when a new rental must first be registered. The notes record that this is in the code (LEAD).
- **The problem:** the advice reads as the city's rule.
- **Fix:** "The city's pages don't say when a new rental must first be registered, so register before a tenant moves in and each year after, name a local agent who fits the rule, ..."

### m5 (minor). Utility row: the mobile home park and multi-unit sentence belongs to the water rates.

- **What the source says:** on the Water and Sewer Rates page, the sentence is the asterisk note to "Residential water rate tiers". The sewer table lists the city's own "Multi Family Residential" ($4.87) and "Mobile Home Park Residential" ($4.65) rates.
- **The problem:** the row presents the note as covering the whole city bill.
- **Fix:** "a note to the residential water rates on the city's Water/Sewer Rates page says "..."; the page's sewer rates list their own Multi Family Residential and Mobile Home Park Residential rates."

### m6 (minor). Utility row: the final bill form is written for a sale.

- **What the source asks for:** "Forwarding Address for Seller", "Name of New Buyer" and the new buyer's contact details. The notes say so; the body doesn't, and a landlord would read it as the move-out form.
- **Fix:** say that the form is written for a sale, and that the authorization form's Remove Tenant choice, with its effective date, handles a change of tenant.

### m7 (minor). Contractor row: the cautious course names the wrong office and drops "written".

- **What the row says:** "the Building Division's answer".
- **What the city's page says:** "Building Department".
- **The precedent:** Alamosa's VERIFIED course is "the Building Official's written answer". A cautious course should rest on a written answer.
- **Fix:** "or the Building Department's written answer before you do permitted work yourself." With that, the course holds on any reading of who must register (Q4).

### m8 (minor; body, notes and a citation line). Weeds row: the planter strip, chapter 66 and the source of the chapter 30 title.

- **The planter strip:** the weed rule names "the traveled portion of any street or roadway commonly known as the 'planters strip,'". The course "everywhere on a rental lot" leaves it out.
  - Fix: "everywhere on a rental lot and in the planter strip along the street".
- **Chapter 66:** the city's Municipal Code and Charter page lists "Chapter 66 - Vegetation" beside "Chapter 30 - Environment (Noise, Air Pollution, Nuisances, Weeds, Junked Cars, and Stormwater)". Weeds may sit in either.
  - Fix: add chapter 66 to the LEAD citation line.
- **The source of the chapter 30 title:** the notes credit it to "the minutes' ordinance titles". It comes from that page.
  - Fix: correct the notes.

### m9 (minor). Pets row: the HOA approval is dropped.

- **What the source says:** the overview reads "Backyard chickens are NOT permitted within mobile home parks and must be approved by an HOA if one exists."
- **What the row says:** it quotes only the first half. The "and/or HOA" permission sentence is a separate requirement (permission to go with the application).
- **Fix:** Chickens "are NOT permitted within mobile home parks" and "must be approved by an HOA if one exists".

### m10 (minor, notes only). Flags.

**1. `edu-rental-inspection-co`, the drafter's Q3: Boulder and Denver's precedent applies.**
- **The state sentence:** "Nothing in Colorado law makes your rental subject to a periodic government inspection." It states silence.
- **The city:**
  - Program page: "adopted Municipal Ordinance 13-02 requiring all residential rental properties within the city to be registered and inspected" and "The Rental Housing Inspector schedules systematic inspections with property owners on all rental units at least once every four years".
  - Information sheet: "registered and inspected once every four years".
- **Why the flag applies:** `docs/local-law.md`'s own example of a flag is exactly this case: "the state row says state law doesn't require something and the place does require it".
- **Westminster's reasoning doesn't hold.** Its row said the sentences "are about state law". Every flagged sentence is about state law; the heat flags mark true statements of state silence. Westminster's row is left for a targeted look at wrap-up, not changed here.
- **Flag text** (in the apply script's notes edit): "Exception due to local rule: Federal Heights. The city requires residential rental properties to be registered and inspected; its Rental Housing Inspector schedules inspections of all rental units at least once every four years, except homes built fewer than six years ago (...). See the Federal Heights entry on rental registration."
- **This waits on the code:** the flag rests on the city's description of Ordinance 13-02. It should be confirmed against chapter 10, article V when that is read.

**2. `edu-no-landlord-registration-rule-co`: a flag the drafter didn't consider.**
- **The clause:** "no requirement that an out-of-state individual owner appoint an in-state agent or broker". It states silence. "statewide" qualifies only "rental registry" in that list.
- **The city:** it requires owners living more than 50 miles from the rental (which includes any out-of-state owner: the nearest state line is well over 50 miles from the city) to have "a local agent who is a legal representative of the owner".
- **Precedent:** the same clause was proposed for flags for Aurora and Mesa County.
- **The state row's other sentences** ("Colorado does not register or license residential landlords", and so on) describe what the state does. They stay unflagged, as the drafter said.

**3. `edu-heating-duty-co`: flag, on Colorado Springs and Aurora's precedent, not Larimer County's.**
- **Larimer County's no-flag call doesn't carry over.** It rests on a building code for permitted work, which "the county doesn't set for existing homes".
- **Federal Heights' rule is like Colorado Springs' and Aurora's.** 10-104(f)(1)(a) reaches "Every residential rental property dwelling unit", existing homes included. Colorado Springs and Aurora (both VERIFIED) have capability rules for existing housing, and both proposed the flag with capability wording.
- **The flag text says** "a standard for what the heating can do rather than a temperature the home must be kept at".

**4. Smoke detectors: a candidate flag, for the wrap-up to settle.**
- **The state row:** `edu-confirmed-absences-habitability-co` says "Colorado has no smoke-alarm statute at all" and calls the gaps "the places where you decide the standard yourself".
- **The city:** 10-105(b) requires smoke detectors in rentals.
- **The drafter's reason doesn't decide it.** The drafter's no-flag reason ("stays true") isn't the test; the heat flags mark true sentences too.
- **No precedent either way:** no earlier row proposed this flag. The notes propose it as a candidate and leave it for the wrap-up, to settle across places.

**No flag on carbon monoxide:** agreed. The state rule is in the state rows, and the city's 15-foot placement doesn't conflict.

### m11 (minor, notes and a citation line). City documents linked on the city's own site weren't saved.

The link list (`derived/links-all.txt`) missed links on section pages fetched in the later passes. These are on www.fedheights.org, not Municode, so the shell can fetch them next round:

- `uploads/Ord._No._23-02_-_Technical_Code_Adoption_v2.pdf` (Adopted Technical Codes page): the 2021 codes and amendments. It may print the IPMC amendments and 10-17(d). The standards LEAD line says "texts not read" without saying the text is on the city's own site.
- `uploads/Ord._No._21-01_-_Technical_Codes.pdf`: the 2018 adoption.
- `uploads/Projects_that_Require_a_Building_Permit_2023-11-15.pdf` (Building Guides and Plot Plans page), for the contractor row.
- `uploads/Chicken_Coop_Application_2019-04-05.pdf` (Backyard Chickens page), for the pets row.

**Fix:** note each in the rows' notes and the 23-02 LEAD line. The script does this.

## Answers to the drafter's questions

1. **"Registered annually" over the information sheet, and "Every Year" in the title:** yes, both supported.
   - "requires all rental units to be registered annually" and the "Annual Registration" heading and link are the program page's own words.
   - The sheet's "registered and inspected once every four years" doesn't contradict annual registration, and annual registration is the stricter reading.
2. **"Among the checklist's items" and the room size exception:** yes, both are right.
   - "Among" covers what's left out.
   - The exception is printed on 10-104(b), which holds floor area (b)(2), so the room size bullet carries it correctly. Its other home, (c), isn't in the row.
3. **The `edu-rental-inspection-co` flag:** Boulder and Denver's precedent (m10.1).
4. **The contractor row's cautious course:** right, once it names the Building Department and a written answer (m7).
5. **Exceptions, "may"/"must", and advice stated as rules:**
   - Found:
     - s1: a duty on the wrong item;
     - m2: a condition dropped;
     - m4: advice read as a rule;
     - m5: a note attached to the wrong table;
     - m9: a requirement dropped.
   - No "may"/"must" flips. In particular:
     - the extension "may be granted";
     - owners "may designate themselves";
     - the official "may waive or modify".

## What each row waits on (none can be VERIFIED without the code)

| Row | Waits on |
|---|---|
| `edu-rental-registration-federal-heights` | Chapter 10, article V on Municode (registration, the local agent and the inspection sections; Ordinance 13-02), checked against the checklist's quotations and the form's agent rule; the annual registration Google Form; Sec. 1-15(a) (Ordinance 26-03). |
| `edu-rental-housing-standards-federal-heights` | Chapter 10, article V (§§ 10-100 to 10-108) against the checklist's quotations; Ordinance 23-02 (on the city's site, m11) for the IPMC amendments; Ordinances 25-01 and 25-08; Sec. 1-15(a). |
| `edu-contractor-license-federal-heights` | Chapter 10, §§ 10-16 and 10-17 and the contractor registration sections (who must register; owner-builders); Ordinance 23-02 (10-17(d)); the Projects guide (m11); Sec. 1-15(a). |
| `edu-weeds-junk-federal-heights` | Chapter 30 (nuisances, weeds, junk; Sec. 30-106.5, Ordinance 25-12) and chapter 66 (Vegetation): the current weed and junk sections, notice and abatement; Sec. 1-15(a). |
| `edu-utility-billing-federal-heights` | Chapter 62 (Utilities): lien, shut-off, owner liability, Sec. 62-4. The row states no city offense; it is kept open as Alamosa's utility row is. |
| `edu-pets-chickens-federal-heights` | Chapter 6 (Animals; Sec. 6-229, Ordinance 26-07) and the chicken sections (not named on the page); the chicken application (m11); Sec. 1-15(a). |

The Municode block is needs-taylor item 53. The m11 files need no help from Taylor: the shell can fetch them.

## Passages for the rule 80 read once applied

- **`edu-rental-housing-standards-federal-heights`:**
  - from "It quotes the code's scope:" to "(section 10-100(c))", against the checklist's 10-100(c);
  - "nothing in the article allows the degradation ... (section 10-100(d))", against 10-100(d);
  - "hot and cold running water at each plumbing fixture as its normal operation needs", against 10-104(d)(2);
  - the IPMC paragraph from "The checklist (2023) quotes" to "either model code's text.", against the program page and the Adopted Technical Codes page;
  - the notes' round 1 sentences: the heat flag, the smoke candidate and the Ordinance 23-02 lead.
- **`edu-rental-registration-federal-heights`:**
  - "The city's pages don't say when a new rental must first be registered, so register before a tenant moves in and each year after";
  - the notes' two flag texts, against the program page, the information sheet and the registration form.
- **`edu-contractor-license-federal-heights`:** "or the Building Department's written answer before you do permitted work yourself.", and the notes' round 1 sentence.
- **`edu-weeds-junk-federal-heights`:**
  - "and in the planter strip along the street", against the weed rule's "planters strip";
  - the notes' chapter 30 and 66 parenthesis;
  - the chapter 30 LEAD citation line's citation and notes.
- **`edu-utility-billing-federal-heights`:**
  - the water-rates sentence, against the Water and Sewer Rates page (the asterisk and the sewer table);
  - the Final bill bullet, against the Request a Final Utility Bill and Owner's Authorization forms.
- **`edu-pets-chickens-federal-heights`:** "and "must be approved by an HOA if one exists"", against the Backyard Chickens overview.
- **The Ordinance 23-02 LEAD citation line's notes.**

## Apply script

`/tmp/claude-1000/s/073765674145/scratchpad/fh1/tools/apply-fh-r1.py`

```
python3 -I /tmp/claude-1000/s/073765674145/scratchpad/fh1/tools/apply-fh-r1.py --dry-run
python3 -I /tmp/claude-1000/s/073765674145/scratchpad/fh1/tools/apply-fh-r1.py
```

- **What it edits:**
  - 20 field edits in the six rows: bodyText and notes only, found by id, in `local-clauses-CO.csv` (LF);
  - 3 edits on two citation lines, found by clause_id and exact citation, in `citations-local-CO.csv` (CRLF). One edits the Ordinance 23-02 line's notes; two edit the chapter 30 line's notes and citation.
- **What it refuses:**
  - an edit whose old text isn't found exactly once in its field (nothing is written then);
  - any unrecognized argument.
- **What it keeps:** every other byte and the line endings. Status and last_checked are left alone.
- **Options:** `--root DIR` points it at another copy of the repo, for testing. It defaults to the live repo.
- **How it was tested** on a scratch copy of the five files `check-local.py` reads:
  - `check-local: OK`;
  - only the six rows' bodyText and notes, and the two citation lines, changed (checked by parsing the CSV before and after);
  - line counts and CRLF counts unchanged; `local-clauses-CO.csv` is still ASCII;
  - a second run refuses;
  - the quote check after applying: 61 quotes, 59 found, plus the 2 layout splits.
- **After applying:** add a "round 1 applied" section to the decision log. Rule 80 reads the passages above, and round 2 follows.
