# [Local law] Evans city (GEOID 0825280): independent check, round 2 of at most 3 (SOP rule 80)

*Checked 2026-12-10 by Claude Code, a fresh agent that didn't draft the rows or run round 1. Read-only on the repo apart from this report. Nothing was fetched from the web. The fixes are in an apply script in the checker's scratchpad (see the end); nothing has been applied. Status and last_checked are left alone.*

## Result

- **Serious findings: 0.**
- **Minor findings: 7** (m1 to m7). Four change landlord-facing words (m1 and m4 in bodies, m2 and m3 in titles); three are notes only (m5 a row's notes, m6 four LEAD citation lines, m7 one READ citation line).
- **Is the round clean?** No. m1 changes what the registered offenders row tells a landlord (a public sports center is a protected place), and m2 to m4 narrow or correct what a title or body says. Round 3 is needed to read the applied text.
- **Round 1's edits:** all 9 hold as applied (see below).
- **Closing:** the same 5 rows as round 1 can be VERIFIED without the code: registered offenders (after m1), property maintenance code, contractors (after m2), utility billing and lodging tax. The other 5 wait on needs-taylor item 55.

## What was checked

- **Rows:** the 10 rows ending `-evans` in `local-clauses-CO.csv`, found by id: all LANDLORD_EDUCATION, NEEDS_REVIEW, inactive, ADDS, jurisdiction 0825280, last_checked 2026-12-10. The file is LF only (7,718 LF, no CR).
- **Citation lines:** 69 for these rows in `citations-local-CO.csv` (58 READ, 11 LEAD, all NEEDS_REVIEW): round 1's 68 plus its new Building and Renovating line. The file is CRLF throughout (3,567 lines). `check-local.py`: OK.
- **Decision log:** "Evans city: drafting (2026-12-10)" and "Evans city: round 1 applied (2026-12-10)"; round 1's report; Montrose's round 3 and Cañon City's round 2 and round 3 reports (the closing test).
- **Hashes:** `sha256sum -c MANIFEST.sha256` OK. `fetch-log.tsv` has 291 lines; its latest request is the accommodations form at 19:10:08Z.
- **Ordinance 752-21:** read whole on page images (5 pages at 100 dpi in scratch, deleted).
- **City sources, each read whole:**
  - **Pages:** Building and Renovating, Current Codes and Zoning, Building Permit Applications, Neighborhood Services, Utility Billing and Payments and its Terms & Conditions, Trash, Junk and Outdoor Storage, Watering Restrictions, Snow Removal, Parking and Inoperable Vehicles, Animal Licensing, Community Outreach, Sales and Use Tax, Business Sales Tax License and its Sales Tax Questions page, Sex Offender Information, City Council.
  - **Documents:** Building FAQs (PDF October 21, 2026), How To (October 21, 2025), What Type of Permit (October 21, 2025), Homeowner Affidavit (January 9, 2025), the bill insert (January 5, 2026, plain-text copy), the Account Change Form, the 2026 Fee Schedule ("Updated September, 2026"), the accommodations return (PDF metadata August 2014; no face date), 7 Steps (September 28, 2026), the Snow & Ice Control Plan (ver 12-14) and the court's July 2026 Schedule A.
  - **OCR, all three brochures:** weeds, trash and vehicles.
  - **Ordinance notices:** the titles of every notice in `txt/`, February 2024 to October 2026.
- **Statutes read in the saved 2026 C.R.S.:** 38-12-503 (1) to (4)(b) whole, against the habitability paragraph, and 12-155-118 whole, against the contractor row's state paragraph. Both match.
- **Parents:** read in a joined scratch copy (`library.py join`, deleted): `edu-no-sex-offender-occupancy-rule-co`, `edu-municipal-utility-lien-co`, `edu-rent-tax-co`, `edu-nuisance-co`, `edu-habitability-operational-duties-co`, `landlord-maintenance`, `landscaping-irrigation`, `snow-removal`, `parking-vehicle-rules`, `pet-policy`. All are VERIFIED and active, and each Evans row describes its parent rightly. The utility row's lien sentence and its utility-transfer sentence match the state entries.
- **VERIFIED lodging rows compared:** `edu-lodging-tax-golden` and `edu-lodging-tax-lone-tree`. The Evans course now follows theirs: hold the license, and get the city's written position before treating a stay as exempt.

### Quote check

- **Tool:** `ev2/tools/qc.py`, run with `python3 -I`. It compares lowercase letters and digits, with `$` and `%`, over `txt/`, `derived/`, `derived/ocr/` and the DR 1003 transcript.
- **Result:** 104 quoted parts in the 10 titles and bodies; 96 were found.
  - The 8 not found are the two link-marker artifacts round 1 named, each read in the raw text: "[LINK ...] Home Rule Charter" (7 rows) and "[LINK ...] Section 8.24.110".
- **Planted near-misses** (`ev2/tools/probes.txt`): 37 false forms, all absent; 34 true forms, all found. They cover every round 1 edit and every rule figure. Examples:
  - the 2021 I-Codes;
  - "if it is their residence";
  - owner work "on any property";
  - "the state license for the trade";
  - "plus repair expenses";
  - "shall be cut", and 8 inches;
  - "service dogs";
  - three pet animals;
  - 500 and 1,000 feet;
  - "Recreation center means a publicly owned recreation center" (the true form ends "recreation or sports center"; see m1);
  - seven days;
  - shut-off on the 10th;
  - a $25.00 delinquency fee;
  - $17.75;
  - due on the 15th;
  - 5% of receipts;
  - 30 days in DR 1003;
  - 8.9%;
  - a $25.00 accommodation license;
  - 48 hours;
  - 9 a.m.;
  - Monday, Wednesday and Friday for multi-family;
  - an eight-foot fence;
  - three for-sale vehicles;
  - two inoperable vehicles;
  - 90 days;
  - a 365-day permit;
  - a $50 reinspection fee;
  - $2,500;
  - "may impose incarceration";
  - a $250 citation;
  - a 25% abatement fee;
  - "Brush means" (the true form says "includes"; see m4);
  - "transferred to the tenant account";
  - "The city requires a deposit";
  - tenants opening accounts in their own name;
  - $150 at the shelter.
- **After the apply script ran on a scratch copy:** the same 104 parts, and the same 8 artifacts are the only misses. The fixes add no double-quoted text.

## Round 1's edits, each read as applied

1. **Registered offenders: right.**
   - The title lists recreation centers, and 9.29.030(A) names them.
   - The bus-stop sentence no longer implies the map shows stops. The chapter doesn't define a school bus stop: page 2's definitions have none.
   - "The chapter as adopted sets no penalty of its own." now ends the screening paragraph, and "Penalties." opens its own.
2. **Property maintenance code: right.**
   - "the one of those written for the upkeep of existing buildings" describes the IPMC fairly. The body states nothing from its text.
   - The Building and Renovating page says "We currently follow the 2018 I-Codes, along with the 2023 NEC as adopted by the State of Colorado". The same page names the move to the 2026 NEC "effective January 1, 2027" and lists the 2026 Building Bulletins through September.
   - The new READ line is accurate.
3. **Contractors: right.**
   - "Only in the Owner's Primary Residence" is the FAQ's "if it is their primary residence".
   - "any state license the trade requires" reads the affidavit's "the state license for their respective trade" correctly: heating and air conditioning work has no state license of its own (C.R.S. 12-155-118(6)(a)(I)).
   - The title still has one phrase wider than its source (m2).
4. **Utility tampering fee: right.** "not including repair expenses" is the insert's "not including repair expenses incurred". The fee schedule's "Equipment Tampering/Unauthorized Use Fee ... $250.00/Incident" agrees.
5. **Lien sentence attribution: right.** The notes now credit Alamosa (in review), and the sentence matches `edu-municipal-utility-lien-co`.
6. **Trash title: right.** It no longer puts weeds under 8.24.060's owner-and-tenant clause, and it states no 12-inch height limit. The body keeps "may be required to be cut, trimmed, or removed", as the weeds brochure prints it.
7. **Snow penalty sentence: right.** "its brochures on vehicles, trash and weeds list penalties ..." is accurate: each of the three has the same "Penalties for Violation" panel, and there is no snow brochure. "without naming the violations they cover" is accurate for the fee schedule's Administrative Citation lines.
8. **Pets title: right.** The page says "No license shall be required for seeing eye dogs".
9. **Lodging course: right.**
   - The page says "All businesses operating in Evans must apply for a Business & Sales Tax License".
   - The fee schedule lists the "Business and Tax License" at $25.00 and "Accommodation" at $5.50, both "One Calendar Year", under Business License Fees.
   - The body follows the VERIFIED Golden and Lone Tree courses. The notes still hold one stale phrase (m5).
10. **19:10Z: right.** All 10 rows' Basis sentences and the accommodations-form citation line say 19:10Z. The 10 remaining "19:12Z" are the round 1 notes recording the correction.

## Findings

### m1. Registered offenders, body: a public sports center counts

- **Fault:** 9.29.020 (ordinance page 2, read on the image) says "*Recreation center* means a publicly owned recreation or sports center." The row says "a recreation center or a swimming pool counts only if publicly owned". A landlord reading it wouldn't know a public sports center is one of the 300-foot places. Round 1 said the definitions were carried whole, but this one dropped "or sports center".
- **Fix:** "a recreation center (a recreation or sports center) or a swimming pool counts only if publicly owned". The title's "Recreation Centers" and the proposed flag's "public recreation centers" can stay: both use the chapter's own term.

### m2. Contractors, title: "a Permit for Most Work"

- **Fault:** no source says "most".
  - The FAQ lists work that needs a permit ("including but not limited to") and work that doesn't.
  - The Building Permit Applications page lists items.
  - Ordinary repairs, painting and roof or siding repairs of 100 square feet or less fall outside the lists, so "Most Work" claims more than the sources do.
- **Fix:** "Building Permits" in its place. The title then reads: "No City Contractor License, but a City Business License for Contractors, Building Permits, and Owner Plumbing and Electrical Work Only in the Owner's Primary Residence".

### m3. Inoperable vehicles, title: the one-per-property limit and "or other building"

- **Fault:** the title "Inoperable Vehicles Kept in a Garage, One Under Restoration Behind a Privacy Fence, and No More Than Two for Sale" can be read as allowing several inoperable vehicles inside a garage. It also drops "or other building". The page says: "Any inoperable vehicle must be stored in a garage or other building and only one (1) is allowed per property." The body quotes that sentence rightly.
- **Fix:** "One Inoperable Vehicle per Property, Kept in a Garage or Other Building or, Under Restoration, Behind a Privacy Fence, and No More Than Two for Sale".

### m4. Trash, junk and weeds, body: "brush, meaning"

- **Fault:** the weeds brochure (OCR, and the image read by round 1) says "Brush includes any bush, shrub, or tree that is growing without care" and "In addition, brush includes the cuttings and branches". "meaning" turns an open list into a closed definition.
- **Fix:** "brush, which includes any bush, shrub or tree growing without care, and the cuttings and branches from any bush, shrub or tree,".

### m5. Lodging, notes: a stale phrase

- **Fault:** the notes still say the accommodation license sentence reads "the body says 'if the city says it applies'". Round 1 replaced that wording.
- **Fix:** "(what the accommodation license covers isn't said; since check round 1 the body says the city's pages don't say and has a landlord with short stays get it)". Backend only.

### m6. Four LEAD citation lines say "before VERIFIED" for rows that can close without the code

- **The lines:**
  - the property maintenance code's adopting-ordinance line;
  - the contractor row's code line;
  - chapter 13.04;
  - title 3.
- **Fault:** each ends "... before VERIFIED." Under the closing test these rows rest on dated city documents, and the code read is residual risk. In Montrose and Cañon City the LEAD lines stayed LEAD and the rows closed.
- **Fix:** " before VERIFIED." becomes " when the code can be read (needs-taylor item 55); residual risk, not needed to close the row, which rests on dated city documents (check round 2)." Backend only.
- **The five open rows' LEAD lines keep "before VERIFIED".**

### m7. Registered offenders, Sex Offender Information citation line: the page's date

- **What it adds:** the page carries "IMPORTANT ANNOUNCEMENT DEC. 17, 2025." (registration days), so it was current after that date, and it still sends readers to Ordinance 752-21 for the residency rule. That is the dated currency evidence for chapter 9.29 that the row's notes lack.
- **Fix:** add that sentence to the line's notes, and say so in the row's round 2 note. Backend only.

## Full pass: what holds (beyond round 1's edits)

- **Registered offenders (752-21 read whole on the images):**
  - **Who is covered:** "Sexual predator" (18 or older, a sexually violent predator under Title 18, at least one victim under 18) and the three branches of "specified sex offender" are carried whole.
  - **The places, defined:**
    - licensed daycare "in commercial buildings or licensed private residences";
    - school (home schools excepted);
    - park (playgrounds included);
    - pool: publicly owned, splash parks in, and non-public "water-filled structures" out.
  - **Residence:** permanent residence (five or more consecutive days) and temporary residence (both branches) match.
  - **The rule and the measurement:** 9.29.030(A) and (B) match, with 300 feet; 9.29.050 is property line to nearest property line.
  - **Exceptions:** the landlord's three, 9.29.040(B)(1) to (3), with "not guilty". The offender's own exceptions in (A) are rightly left out.
  - **Effect and the rest of the ordinance:**
    - effective "upon final passage" (Section 2);
    - passed on second reading November 16, 2021 (page 5);
    - Section 4 keeps 9.16.010;
    - no penalty section.
- **Property maintenance code:**
  - the twelve codes match the Current Codes page;
  - the Neighborhood Services quote and its nine items match;
  - the habitability paragraph matches 38-12-503(2)(a), (b)(I) to (III), (3)(a)(II), (b)(I), (3)(e)(I) and (4)(a)(II), read whole.
- **Contractors:**
  - the License Requirements paragraph, the FAQ's "Who can apply" lines, both permit lists, the no-permit items, unpermitted work, 180 days and two years, and the $75 reinspection fee match;
  - the affidavit's residence attestation and paid-trade sentence match;
  - "No work should commence prior to the permit being issued" matches How To;
  - the 12-155-118(6)(a) sentence keeps "with their related water piping and indirect waste piping".
- **Utility billing:**
  - the insert's services, "The city does not require a deposit", the secondary-account sentence, billing, $20.00, the 16th, $50.00, restoration, WM $15.75 and tampering all match;
  - the form's WARNING and owner-of-record attestation match;
  - the call hours and "Your service will not be restored outside of normal business hours" match the Utility Billing and Payments page;
  - 38-12-103(1)(b)(II) is cited rightly.
- **Watering:** the page's season, 10:00 a.m. to 6:00 p.m., and the three day rules match. The insert and the pamphlet say noon to 5 p.m.; 860-26's title matches.
- **Trash:**
  - 8.24.060(A) is quoted whole;
  - (B) is paraphrased with every item and condition, and both definitions are whole;
  - "shall not be stored for future removal" and "must be stored indoors" match the trash brochure;
  - the weeds quotes match;
  - the fee schedule's three citations and the abatement fee match.
- **Snow:** the page's sentence, 8.24.110(A) and (B) as the 2014 plan prints them (with "(Ord. 466-09)"), the piling and de-icing advice and 863-26's title all match.
- **Vehicles:**
  - the 8.24.100 definition, the garage, restoration and for-sale sentences and the towing sentence match the page;
  - the brochure's six-foot privacy fence matches;
  - the court schedule's seven vehicle lines, all $30.00, match.
- **Pets:**
  - the page's license, six-month and seeing-eye-dog exceptions, rabies, spay/neuter, four pet animals, fee table and breed sentence match;
  - the outreach page's chickens sentence matches;
  - the six animal fine lines match.
- **Lodging:**
  - 3% and the 20th match the return;
  - "Evans | Weld | 3% | 29 days" and the intro sentence match DR 1003;
  - 8.4% (4.5 + 1.0 + 2.9, "As of January 1, 2026") matches;
  - $25.00 and $5.50 match;
  - December 31 matches 7 Steps.
- **Wording checks across all 10 rows:**
  - Every "only", "must", "allow(s)" and "never" in titles and bodies was read against its source (list in the scratch run). None is wider than its source except m2's "Most" (not one of those words, but the same fault).
  - No research or process wording is in a title or body.
  - No service request is stated as a rule: the snow, vehicle and trash rows give the Neighborhood Services contact paths only as facts.
  - No exception sits on the wrong item.
  - No state row is called untrue.
- **Notes only, no change:**
  - **The $75 reinspection fee.** The fee schedule says $75.00 "Per hour or the total hourly cost to the jurisdiction, whichever is the greatest" (one-hour minimum). The row states the FAQ's "$75 reinspection fee" as the FAQ's, and the notes say so.
  - **The permit list.** The Building Permit Applications page dates itself after May 19, 2025 ("As of May 19, 2025, all contractors are asked ..."). Its "lawn sprinkler systems" and "fireplaces" aren't in the dated FAQ. Both items err toward getting a permit, so a landlord following them is never misled into skipping one.
  - **Ordinance 837-25 ("IMPLEMENTING ELECTOR APPROVAL OF BALLOT ISSUE 2B", February 4, 2025).** Its subject isn't on the city's pages, and the drafter's notes don't list it. The lodging row's rates come from 2026 sources (DR 1003, July 2026; the Sales and Use Tax page, "As of January 1, 2026"), which postdate it, so the row is unaffected. It is a lead for the code read.
  - **The accommodations return.** It has no date on its face; its PDF metadata says August 2014. It is the form both tax pages link today, and DR 1003 (July 2026) gives the same 3%.

## What can close (the closing question)

**The test** (Montrose round 3; Cañon City rounds 2 and 3): a row closes with its code unread only when each rule it states rests on one of these:
- code printed whole in a dated city document;
- the city's own dated ordinance, form, handout, fee schedule or minutes;
- statutes read whole.

A page's or brochure's summary of unread code doesn't close a row.

**Penalty paragraph (7 rows):** not a blocker. It rests on:
- the dated 819-24 notices (May 7 and May 21, 2024);
- Standing Order 2026-01's recital;
- the July 2026 fine order ("a Colorado Home Rule Municipality");
- the court page's own sentence;
- C.R.S. 13-10-103 and 13-10-113, read whole.

It states no city figure as a limit. Of the five rows below, it is in the registered offenders, property maintenance code and contractor rows.

### `edu-registered-offenders-evans`: yes, after m1

- **Who is covered, what is barred, how distance is measured, the landlord's three exceptions, and that the chapter has no penalty:** Ordinance 752-21, the city's own ordinance, printed whole and dated (adopted November 16, 2021, effective on final passage).
- **Currency:** the Sex Offender Information page (current after December 17, 2025, m7) still points to 752-21. No ordinance notice from February 2024 to October 2026 touches chapter 9.29 (824-24 amended 9.16.040, 845-25 amended 9.32.150).
- **The map sentence:** an undated page, but a pointer only, with no rule.
- **The screening and "turns on what you know" sentences:** 9.29.030(B) and the state entries.
- **Rests on an undated page, a summary or cited-only code?** No rule sentence does.
- **Residual:**
  - 2022 and 2023 amendments (no notices listed for those years);
  - 1.16.010 and 9.16.010 unread; the row states nothing from either.

### `edu-property-maintenance-code-evans`: yes

- **The adoption sentence** rests on the Current Codes page (undated) and the Building and Renovating page. That page has no date on its face, but its content dates it to fall 2026 (the 2026 bulletins through September; the January 1, 2027 NEC change). It states the edition the Building Division "currently follow[s]".
- **Why this is enough:** this is the city's own current statement of which edition it enforces, not a summary of a code rule whose reach, exceptions or penalty are unknown. The row summarizes no IPMC text, and it says the adopting ordinance and local changes are in the code.
- **Where it is weaker than Cañon City:** Cañon City had a form with a face date (dc-209). Here the page is dated by its content. I accept it for an edition fact only.
- **The Neighborhood Services paragraph:** an undated page, describing what the program covers; it states no rule.
- **The habitability paragraph:** 38-12-503, read whole.
- **Residual:** the adopting ordinance and any local amendments (with m6's LEAD note).

### `edu-contractor-license-evans`: yes, after m2

- **No contractor license, but a business license, and the contractor applies:**
  - How To (October 2025): "the City does not issue contractor licenses and only a business license is required";
  - the FAQ (October 2026);
  - the Building and Renovating page (dated by content, fall 2026).
- **Plumbing and electrical contractors give their state license:** How To and the page.
- **Owner plumbing and electrical work only in the primary residence:** the FAQ (October 2026) and the Homeowner Affidavit, the city's own form (January 2025), which the owner signs attesting "will/do personally reside".
- **Permit lists, no-permit items, unpermitted work, validity and reinspection:** the FAQ (October 2026), What Type of Permit (October 2025), How To, and the fee schedule (September 2026).
  - These are the Building Division's own administrative documents, not paraphrases of a named code section. The only section they name, 18.02.040, is for fences, and the row states nothing from it.
  - This is the Cañon City contractor precedent: the city's own forms and documents through which licensing and permits are administered.
  - The one undated-page item (lawn sprinklers and fireplaces) asks more of the landlord, not less, and its page dates itself after May 19, 2025.
- **The state paragraphs:** C.R.S. 12-115-116, 12-155-118 and 38-12-503(6), read whole.
- **The cautious course:** advice, not a rule.
- **Residual:** the business license, building and permit sections of the code; the permit violation fee's basis.

### `edu-utility-billing-evans`: yes

- **Owner's account, secondary tenants, no deposit, billing, the 15th, the 16th, the fees, restoration, WM $15.75 and tampering:** the January 2026 bill insert (dated city document), with the September 2026 fee schedule for $20.00, $50.00 and $250.00.
- **Unpaid balance to the owner, and the owner of record adds or removes a tenant:** the city's own Account Change Form. Like Cañon City's dc-749, it has no face date; it is the current instrument.
- **Call hours:** the Utility Billing and Payments page (undated; it links the "Penny Policy 2026"). This is the office's practice, quoted, not a code rule.
- **The trash set-up sentence:** the Trash and Recycling page, a practice statement.
- **The lien and transfer sentences:** the state entries.
- **The deposit sentence:** 38-12-103(1)(b)(II).
- **Chapter 13.04 is cited only as where any lien or shut-off rules of the city's own would be.** The row states none.
- **Residual:** chapter 13.04 (with m6's LEAD note).

### `edu-lodging-tax-evans`: yes

- **The 3% public accommodations tax, penalty and interest, due the 20th:** the city's own return (no face date; linked from both current tax pages) and DR 1003 (Department of Revenue, July 2026: 3%, 29 days).
- **The sales tax make-up:** the Sales and Use Tax page's "As of January 1, 2026".
- **License fees:** the September 2026 fee schedule. **Renewal by December 31:** 7 Steps (September 2026).
- **"All businesses operating in Evans must apply":** an undated page's statement, quoted and attributed. It drives only the cautious course (hold the license), as in VERIFIED Golden and Lone Tree, which closed on the same kind of page sentence.
- **Which stays are taxable:** the row states only DR 1003's figure, attributed, and says the code sets taxable stays and exemptions.
- **Residual:**
  - title 3 (with m6's LEAD note);
  - Ordinance 837-25 (ballot issue 2B, subject not on the city's pages; the row's 2026 sources postdate it).

### The other five: what the code read (needs-taylor item 55) must confirm

Nothing this round reopens a sentence in them beyond m3 and m4.

- **`edu-watering-restrictions-evans`:**
  - current 13.04.200 with Emergency Ordinance 860-26:
    - the midday hours (10 a.m. to 6 p.m., or noon to 5 p.m.);
    - the single-family and multi-family day rules;
    - April 15 to October 15;
    - whether the rules reach lawns, sprinkling or all outdoor watering;
  - whether 860-26 is temporary;
  - any penalty.
- **`edu-trash-junk-weeds-evans`:**
  - current 8.24.060 (A), (B) and the two definitions, after 863-26;
  - 8.24.050: the noxious weed and 12-inch vegetation rule (and whether "may be required" stands), who answers (owner, tenant, agent), and the brush definition;
  - where the brochure's bagged-trash and tire rules sit in the code;
  - 1.17.130: which violations, and the $150, $500 and $999 amounts;
  - the abatement section.
- **`edu-sidewalk-snow-evans`:**
  - current 8.24.110 (A) and (B) after 863-26: 24 hours from "the termination of the most recent snowfall" or "after each snowfall", and who must clear;
  - the penalty or citation that applies.
- **`edu-inoperable-vehicles-evans`:**
  - current 8.24.100 after 863-26: the definition, one per property, "garage or other building", restoration behind a fence, and whether the six-foot height is in the code;
  - the for-sale rule's section and its limit of two;
  - 8.24.105;
  - chapter 8.27 (830-24, 833-24);
  - 10.04.070 after 863-26.
- **`edu-pets-evans`:**
  - chapter 6.04 with 867-26:
    - 6.04.300K: the four-pet-animal limit, what a "pet animal" is, whether chickens count, the variance procedure;
    - 6.04.030: license, six months, the seeing-eye-dog exception, rabies;
    - 6.04.020, 6.04.130 and 6.04.150;
    - 6.04.170: which animals are prohibited.
- **For all five:** 1.16.010 (the general penalty after 819-24) isn't needed to close, since no city figure is stated. Read it with the rest.

## Rule 80: passages for Claude Code to read after applying

- **m1:** the registered offenders sentence with "(a recreation or sports center)", against `raw/m-hnvbocbo-ordinance-752-21.pdf` page 2, 9.29.020 "Recreation center", on the image.
- **m2:** the contractor title, against the Building FAQs' two lists (`raw/m-impgdm5n-building-faqs1.pdf`, page 1) and the Building Permit Applications page.
- **m3:** the inoperable vehicles title, against the Parking and Inoperable Vehicles page ("Any inoperable vehicle must be stored in a garage or other building and only one (1) is allowed per property") and the brochure's fence line.
- **m4:** the trash row's brush clause, against the weeds brochure (`derived/ocr/m-xtdaakan-...ocr.txt`, "Brush includes ..."; image if wanted).
- **m5:** the lodging notes phrase, against the body.
- **m6:** the four LEAD lines' notes.
- **m7:** the Sex Offender Information line's note, against `txt/pg-living-here__police-department__sex-offender-information.txt` ("IMPORTANT ANNOUNCEMENT DEC. 17, 2025.").
- **The round 2 notes appended to 7 rows.**

## Spot-check for the place (five high-stakes rules from the closing rows)

1. **752-21, 9.29.030(B) and 9.29.040(B)(1) to (3):** "with the knowledge that it will be used as a permanent or temporary residence in violation of this chapter", and the three "not guilty" cases (page images 3 and 4).
2. **The 300 feet and the protected places, 9.29.030(A) with 9.29.020:** including the sports center (m1) and publicly owned pools and splash parks.
3. **The FAQ's primary-residence line with the affidavit's residence attestation:** "Homeowners may only perform their own plumbing and/or electrical work if it is their primary residence"; "will/do personally reside at this property".
4. **The bill insert's shut-off and the form's WARNING:** "Water service is discontinued for non-payment on the 16th day of the following month or the subsequent business day"; "Any unpaid balance will be transferred to the owner account and be the owner's responsibility to pay".
5. **The return's 3% and the 20th, with DR 1003's "Evans | Weld | 3% | 29 days".** 38-12-503(2)(b)(I) against the habitability paragraph was read this round and matches.

## Apply script

`/tmp/claude-1000/s/073765674145/scratchpad/ev2/tools/apply-evans-r2.py`

```
python3 -I /tmp/claude-1000/s/073765674145/scratchpad/ev2/tools/apply-evans-r2.py --dry-run
python3 -I /tmp/claude-1000/s/073765674145/scratchpad/ev2/tools/apply-evans-r2.py
```

- **Target:** the live `lease-clause-library/local/` by default. `--dir DIR` points it at a copy.
- **Count:** 17 edits.
  - **12 row field edits:**
    - 2 bodyText (m1, m4);
    - 2 titles (m2, m3);
    - 8 notes: m5, plus a round 2 note on 7 rows.
  - **5 citation-line notes edits** (m6 four, m7 one).
  - No lines are added or removed.
- **How it finds things:**
  - rows by id;
  - citation lines by clause id plus a citation prefix.
- **What it refuses:**
  - an old text not found exactly once in the parsed field, and exactly once (CSV-escaped) in the raw record;
  - an edit that changes any other field on re-parse;
  - unrecognized arguments;
  - any write to status or last_checked.
- **Line endings:** kept (rows LF, citations CRLF).
- **Tested on a scratch copy** of the five files `check-local.py` reads:
  - `check-local.py` OK before and after;
  - `--dry-run` wrote nothing (compared byte for byte);
  - only the 7 named rows changed, and only in the named fields (798 records both sides);
  - the citations diff is exactly lines 3421, 3428, 3437, 3445 and 3488, with the same line count (3,567, all CRLF);
  - `places-CO.csv`, `topics-CO.csv` and `subjects-CO.csv` were unchanged;
  - a second run refuses (old text not found);
  - `--bogus` and a bare `--dir` are refused.
- **Clean-up:** the scratch copy and page images were deleted. `ev2/tools/` keeps `apply-evans-r2.py`, `qc.py` and `probes.txt`.
