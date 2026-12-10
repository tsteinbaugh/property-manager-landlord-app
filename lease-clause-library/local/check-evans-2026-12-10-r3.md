# [Local law] Evans city (GEOID 0825280): independent check, round 3 of 3 (SOP rule 80)

*Checked 2026-12-10 by Claude Code, a fresh agent that didn't draft the rows or run rounds 1 and 2. Read-only on the repo apart from this report. Nothing was fetched from the web. The one fix is in an apply script in the checker's scratchpad (see the end); nothing has been applied. Status and last_checked are left alone.*

## Result

- **Serious findings: 0.**
- **Minor findings: 1** (m1, notes only). One stale phrase in the property maintenance code row's notes, plus a round 3 note on each of the 10 rows.
- **Is the round clean?** Yes. No finding changes what any row tells a landlord: no title, body or citation line changes. Round 2's edits all hold as applied.
- **Can the five rows be VERIFIED now?** Yes, all five: registered offenders, property maintenance code (an edition fact only), contractors, utility billing and lodging tax. Each rests on the city's own dated instruments or statutes read whole, with the code read left as residual risk.
- **The other five** (watering, trash/junk/weeds, snow, vehicles, pets) still wait on needs-taylor item 55. What that read must confirm is listed below.
- **The proposed flag** on `edu-no-sex-offender-occupancy-rule-co` holds word for word.

## What was read

- **Procedure and earlier rounds:**
  - `docs/local-law.md`;
  - the decision log's Evans sections (drafting; round 1 applied; round 2 applied);
  - `check-evans-2026-12-10-r1.md` and `-r2.md`;
  - Cañon City's round 3 report and its "round 3 applied, check rounds closed, 4 rows VERIFIED" log section, for the closing test.
- **Rows:**
  - the 10 rows ending `-evans` in `local-clauses-CO.csv`, found by id;
  - all LANDLORD_EDUCATION, NEEDS_REVIEW, inactive, ADDS, jurisdiction 0825280, last_checked 2026-12-10.
- **Citation lines:** the 69 lines for these rows in `citations-local-CO.csv` (lines 3420 to 3488 today; 58 READ, 11 LEAD).
- **Corpus:** `sha256sum -c MANIFEST.sha256` in `~/local-corpus-build/CO/evans/` OK.
- **Ordinance 752-21:**
  - read whole on page images (all 5 pages at 110 dpi in scratch, deleted);
  - PDF metadata for every dated document the closing rows rest on (see the closing table).
- **City pages and documents, read whole:**
  - **Pages:** Building and Renovating; Current Codes and Zoning; Building Alternatives and Code Modifications; Building Permit Applications; Neighborhood Services; Sex Offender Information; Utility Billing and Payments; Trash and Recycling; Sales and Use Tax; Business Sales Tax License; Animal Licensing; Parking and Inoperable Vehicles; Snow Removal.
  - **Documents:**
    - the Building FAQs, How To and the Homeowner Affidavit;
    - the January 2026 bill insert (plain-text copy) and the Account Change Form;
    - the accommodations return and the 2026 fee schedule (the business license, liquor and occupational tax, utility and code enforcement pages);
    - 7 Steps;
    - the DR 1003 transcript (Evans row, the intro sentence, the column header).
- **Every ordinance and hearing notice title in `txt/`** (2024 to October 2026), listed afresh:
  - None touches chapter 9.29, the building or property maintenance code adoption, title 3 or chapter 13.04's billing sections.
  - Two notices not named by earlier rounds:
    - 868-26 (August 3, 2026): automated vehicle identification, 10.04.111 to 10.04.119;
    - 837-25: ballot issue 2B, title only.
  - Neither touches a closing row.
- **Statutes read whole in the saved 2026 C.R.S.:**
  - 13-10-103 and 13-10-113;
  - 12-115-116 ((2), (4), (6));
  - 12-155-118 ((2), (6)(a));
  - 38-12-103(1)(a), (b), with (3.5)(a), which (1)(b)'s exception names;
  - 38-12-503 (1) to (4)(b).
- **Parents and the flag:** `library.py join` into a scratch copy (deleted).
  - `edu-no-sex-offender-occupancy-rule-co`: VERIFIED and active; its silence sentence read.
  - The utility state entries named in the utility row: liens, landlord account, transfer cut-off.
  - `edu-rent-tax-co`.
  - Greeley's flag wording, for comparison.

### Quote check

- **Tool:** `ev3/tools/qc.py`, run with `python3 -I`. It compares lowercase letters and digits, with `$` and `%`, over `txt/`, `derived/`, `derived/ocr/` and the DR 1003 transcript.
- **Result:** 104 quoted parts in the 10 titles and bodies; 96 were found.
  - The 8 not found are the same two link-marker artifacts rounds 1 and 2 named, each read again in the raw text:
    - "follows a [LINK ...] Home Rule Charter which was first adopted in 1973" (7 rows);
    - "required by [LINK ...] Section 8.24.110 of the City Code ..." (the snow row).
- **Planted near-misses** (`ev3/tools/probes.txt`): 50 false forms, all absent; 44 true forms found.
  - One "true" probe missed: my own paraphrase, "roof or siding repairs of 100 square feet or less". The FAQ reads "Roof or siding repairs 100 square feet or less". The row doesn't quote it.
  - False forms planted, among others:
    - "Recreation center means a publicly owned recreation center." and "Recreation center means any recreation or sports center";
    - 500 and 1,000 feet;
    - "within 300 feet of any school";
    - "knowingly let or rent", "who knows or should know" and "with reason to know";
    - "a state-licensed group home";
    - the B(3) list without "school bus stop";
    - seven or three consecutive days, and fourteen days a year;
    - "effective thirty days after";
    - "punishable by", "guilty of a misdemeanor" and "shall be punished by a fine";
    - a second reading on the 2nd of November;
    - "from the nearest wall of the residence";
    - "including home schools";
    - "if it is their residence" and owner work "on any property";
    - "contractors licensed by the City of Evans" and "The City of Evans issues contractor licenses";
    - "will result in an issuance of a summons";
    - twice and double the construction fee;
    - "shall be removed";
    - 365 days, a $50 reinspection fee and "the tenant present";
    - 200 square feet for repairs and sheds;
    - shut-off on the 10th, and "on the 16th day of the month";
    - "transferred to the tenant account", "The city requires a deposit" and "Tenants may open accounts in their own name";
    - $17.75 and "plus repair expenses incurred";
    - 5% and 4% of receipts;
    - due the 15th, and "for the current month";
    - 8.9%;
    - the 2021 IPMC and the 2021 I-Codes;
    - "Brush means";
    - "only two (2) are allowed per property".

## Round 2's edits, each read as applied

1. **Registered offenders: right.**
   - 9.29.020 on page 2 of the images: "*Recreation center* means a publicly owned recreation or sports center."
   - The body's "a recreation center (a recreation or sports center) or a swimming pool counts only if publicly owned" carries it.
   - The round 2 note says so.
2. **Contractor title: right.** "Building Permits" claims no more than the FAQ's two lists (work that needs a permit; work that doesn't).
3. **Inoperable vehicles title: right.**
   - The page: "Any inoperable vehicle must be stored in a garage or other building and only one (1) is allowed per property. An inoperable vehicle that is undergoing restoration work may be kept outdoors ... behind a standard privacy fence."
   - The brochure: "One inoperable vehicle being renovated ...".
   - The new title carries one per property, "or other building" and the restoration case.
4. **Brush "which includes": right.** The weeds brochure (OCR): "Brush includes any bush, shrub, or tree that is growing without care", and "brush includes the cuttings and branches".
5. **Lodging notes phrase: right.** It matches the body.
6. **The four LEAD lines' "residual risk" notes: right.** Lines 3428, 3437, 3445 and 3488. The five open rows' LEAD lines (3451, 3457, 3465, 3472, 3481) still say "before VERIFIED", as they should. The registered offenders LEAD lines (3422, 3423) never said it.
7. **The Sex Offender Information line's note: right.**
   - The page carries "IMPORTANT ANNOUNCEMENT DEC. 17, 2025." (registration days moving to Wednesdays from January 14).
   - It still links Ordinance 752-21 under "Sexual Offender Residency Prohibitions".
8. **The round 2 notes on 7 rows:** each matches its edit.

## Finding

### m1. Property maintenance code, notes: a stale "not stated"

- **Fault:** the notes say the Building and Renovating page's move to the 2026 NEC on January 1, 2027 is "(not stated; electrical work is in the contractor entry)". Since round 1 the body says "ahead of a move to the 2026 National Electrical Code on January 1, 2027 (Building and Renovating page)". The page says the city "is preparing to transition from the 2023 National Electrical Code (NEC) to the 2026 NEC, as adopted by the State of Colorado, effective January 1, 2027", so the body is right and the note is stale.
- **Fix:** "(stated since check round 1 as the page's own timing; the NEC itself isn't summarized, and electrical work is in the contractor entry)". Backend only.

## Full pass over the five closing rows

### `edu-registered-offenders-evans`

- **Source:** Ordinance 752-21, read whole on the images:
  - pages 1 to 4: recitals, Section 1 (chapter 9.29, 9.29.010 to 9.29.050), Sections 2 to 4, introduced November 2, 2021;
  - page 5: "PASSED AND ADOPTED ON A SECOND READING THIS 16th DAY OF NOVEMBER, 2021".
- **Definitions (9.29.020), all carried:**
  - **Sexual predator:** 18 or older, "found to be a sexually violent predator pursuant to the applicable provisions of C.R.S. Title 18", "related to a conviction where at least one victim was a minor under the age of 18 years".
  - **Specified sex offender:** 18 or older, "required to register under the Colorado Sex Offender Registration Act", and (1) a felony conviction for an offense requiring registration with a victim under 18, (2) multiple convictions with at least one victim under 18, or (3) multiple victims with at least one under 18. The row carries all three with the "or".
  - **Licensed daycare:** "located either in commercial buildings or licensed private residences". The row's "includes one in a licensed private residence" is narrower in wording but loses nothing (round 1).
  - **School:** "except for home schools". **Park:** "any public park, including playgrounds".
  - **Recreation center:** publicly owned, recreation or sports. **Swimming pool:** publicly owned, splash parks in, non-public water-filled structures out.
  - **Permanent residence:** "five or more consecutive days".
  - **Temporary residence:** both branches ("five or more days in an aggregate calendar year"; "routinely ... five or more consecutive or nonconsecutive days in any month"). The row puts "other than the person's permanent residence" in front of both. The ordinance ends the second branch "permanent address"; the notes record it.
- **The 300 feet:** 9.29.030(A), "within 300 feet of any licensed daycare or childcare facility, school, park, recreational center, school bus stop, or swimming pool". The row carries all six. The near-misses (500, 1,000, a list without a place) are absent.
- **Measurement:** 9.29.050, a straight line from the outer property line of the protected place's property "to the nearest point on the outer property line of the property on which the permanent or temporary residence is located". Exact.
- **"Knowingly":** 9.29.030(B) is quoted whole and exactly: "with the knowledge that it will be used as a permanent or temporary residence in violation of this chapter".
  - The row's "renting to them for use as a residence there is what the chapter forbids" is limited to "an applicant or a new occupant".
  - For such a person the offender's own exceptions in 9.29.040(A) can't make the residence lawful: (1) predates the chapter; (2) foster care is mirrored in B(2); (3) concerns a place opened after the residence. So the row doesn't overstate the rule by leaving (A) out.
- **The landlord's three exceptions (9.29.040(B)):** all whole.
  - (1) let or rented "prior to the effective date of this chapter";
  - (2) "pursuant to a state-licensed foster care program";
  - (3) "prior to the opening or operation of any school, daycare or childcare facility, park, swimming pool, school bus stop, or recreation center".
  - "Effective upon final passage" (Section 2), with passage on second reading November 16, 2021, is right.
- **No penalty section:**
  - Nothing in 9.29.010 to 9.29.050 sets a penalty.
  - Section 3 is severability.
  - Section 4 repeals conflicting ordinances "except that ... Section 9.16.010 is not repealed".
  - The row's "The chapter as adopted sets no penalty of its own", followed by the general penalty paragraph, is right.
- **Currency:**
  - The Sex Offender Information page, current after December 17, 2025, still sends readers to 752-21.
  - No notice title from 2024 to October 2026 names chapter 9.29 or sex offenders. The titles that touch title 9 are 824-24 (9.16.040) and 845-25 (9.32.150).
  - **Residual:** 2022 and 2023 ordinances (no notices listed); 9.16.010 and 1.16.010, from which the row states nothing.
- **The proposed flag's exact sentence:**
  - The text: "Exception due to local rule: Evans. Evans Municipal Code section 9.29.030 sets a 300-foot distance from licensed child care, schools, parks, public recreation centers, school bus stops and public pools for certain registrants and makes it unlawful to knowingly rent to one in violation of it. See the Evans entry on registered offenders."
  - It marks only the state row's silence sentence: "There is no distance rule measured from a school, park or day care, no limit on how many registrants may share a dwelling, and no offence of knowingly renting a home to one." It doesn't touch the title ("No Duty on You" describes Colorado), any requirement or the screening paragraph.
  - Each item matches 9.29.020 and 9.29.030: "licensed" and "public" as defined, all six places.
  - It claims nothing about sharing a dwelling, which Evans doesn't regulate.
  - It is Greeley's VERIFIED form. The log and the row's notes carry the same text.
- **Considered, no change:**
  - The title says "Child Care" and "Pools" without "licensed" and "public". Round 2 accepted "Recreation Centers" as the chapter's own defined term, and these are the same: the body defines each, and the flag says "licensed" and "public".
  - The paraphrase "a licensed daycare ... includes one in a licensed private residence": see above.

### `edu-property-maintenance-code-evans`

- **Current Codes and Zoning page:** "The City of Evans has adopted and enforces the following codes:" and the twelve codes. The body's shortened list and its "among them" are right.
- **Building and Renovating page:**
  - "We currently follow the 2018 I-Codes, along with the 2023 NEC as adopted by the State of Colorado";
  - the NEC transition "effective January 1, 2027";
  - its bulletin links: "Building Bulletin September" as the latest, 2026 bulletins January to June, 2025 August to December.
  - Dated by its content to fall 2026, as round 2 found. It is accepted for an edition fact only.
  - The Building Alternatives and Code Modifications page describes a review for alternatives under the "adopted Building and Fire Codes"; it names no local amendment.
- **No 2024 to 2026 notice title** names a building or property maintenance code adoption. 863-26's "PROPERTY MAINTENANCE STANDARDS" amends chapters 10.04 and 8.24 (nuisances), not the IPMC adoption. The row states nothing from 8.24 beyond Neighborhood Services' list of what officers investigate, a description only.
- **Neighborhood Services:** the quote and the nine items match.
- **Habitability paragraph:** read against 38-12-503 (2)(a)(I), (II); (2)(b)(I)(A), (B), (II), (III); (3)(a)(II)(A), (B); (3)(b)(I); (3)(e)(I); (4)(a)(II). It matches. Note (4)(a)(II) also reaches a condition described in 38-12-505(4)(l); round 1 covered it.
- **Residual:** the adopting ordinance and any local amendments.

### `edu-contractor-license-evans`

- **Dates (PDF metadata):** Building FAQs October 21, 2026; How To October 21, 2025; What Type of Permit October 21, 2025; Homeowner Affidavit January 9, 2025; fee schedule August 27, 2026 ("Updated September, 2026").
- **The rules, each to its source:**
  - "does not issue contractor licenses; however, a business license is required ...": the page, and How To ("only a business license is required").
  - The contractor holds a current business license and applies in Citizenserve: FAQ "Who can apply" 1.
  - Homeowners apply for their own work, plumbing and electrical "only ... if it is their primary residence": FAQ "Who can apply" 3.
  - The affidavit's "will/do personally reside at this property", the paid-trade sentence and "could result in an issuance of a summons and possible fines": exact.
  - The permit lists, the no-permit items, stop work and violation notices, "may be removed", 180 days and 2 years, the $75 reinspection fee and "applicant and/or property owner present": all match the FAQ.
  - "No work should commence ...": How To.
- **Considered, no change:** the affidavit's paid-trade sentence covers work for "a fixed fee, trade-in-kind, or offer other compensation". The row says "pay someone to do". The affidavit is the owner-occupant's form, and the rental course already sends every such trade to a licensed contractor, so nothing a landlord would do changes.
- **State paragraph:**
  - 12-115-116(2) and (4): for rental property, "the property is subject to all the provisions of this article 115 pertaining to inspection and licensing; except that the maintenance or repair of existing property ... is not subject to this article 115". This bears out the row's "except maintenance or repair of existing facilities".
  - 12-155-118(2) and (6)(a)(I), (II): the row's lists are right. (6)(a)(I) groups water heating appliances under "domestic appliances equipped with backflow preventers". The row says "the appliances and systems it lists, among them ...", which points to the list without restating that qualifier. It is Louisville's closed wording. The row also says these are exemptions from the state plumbing law only, not from the city's permits, and the FAQ requires a permit for water heater replacement. No change.
- **Entry paragraph:** Louisville's closed wording; 38-12-503(6) as round 1 read it.
- **Residual:** the business license, building and permit sections; the permit violation fee's basis.

### `edu-utility-billing-evans`

- **The January 2026 bill insert (PDF January 5, 2026), read whole:**
  - services;
  - "The city does not require a deposit";
  - the secondary-account sentence;
  - bills at the start of the month, due the 15th;
  - past due and the $20.00 notification fee;
  - "Water service is discontinued for non-payment on the 16th day of the following month or the subsequent business day";
  - the $50.00 delinquency fee and restoration when "the total past due balance along with the delinquency fee is paid in full";
  - WM at $15.75 "reflected on your monthly Municipal Utility Services statement";
  - "$250.00 fee per occurrence, not including repair expenses incurred".
  - All match.
- **Account Change Form:** "Add tenant to account", "Remove tenant from account", the WARNING and the owner-of-record attestation match.
- **Utility Billing and Payments page:** "between the hours of 8:00 a.m. and 5:00 p.m., Monday thru Friday" and "Your service will not be restored outside of normal business hours" match.
- **Trash and Recycling page:** "If you are a new resident ... contact the City of Evans Customer Service Unit". The page also says "The city does not provide trash and recycling services directly, but negotiates a contract with Waste Management". The row's Trash bullet says the city contracts with WM, so the insert's "provides ... refuse collection" in the opening sentence isn't misleading.
- **Fee schedule:** Delinquency Fee 50.00; Shut-off Notification Fee 20.00; tampering $250.00/Incident.
- **38-12-103(1)(b)(II):** "Nonpayment of utility charges", with no lease-listing condition. The exception (1)(b) names, (3.5)(a)(IV), is bad faith and doesn't narrow the row's sentence.
- **The lien and transfer sentences:** they match `edu-municipal-utility-lien-co` and `edu-no-utility-transfer-cutoff-rule-co` (both VERIFIED).
- **Residual:** chapter 13.04. The only 13.04 ordinances noticed are 850-25 (13.04.120, hardship rate adjustment) and 860-26 (13.04.200, watering), neither on billing, shut-off or liens.

### `edu-lodging-tax-evans`

- **The accommodations return:**
  - "TAX RETURN – PUBLIC ACCOMMODATIONS" (the body renders the en dash as a hyphen; the notes say so);
  - "3% X Receipts";
  - "Late payment computation: Penalty ... Interest (1%)";
  - "Pay is due on or before the 20th of each month for the preceding month".
  - It has no face date (PDF August 2014), but it is the form both current tax pages link, and DR 1003 (July 2026) gives the same 3%.
- **DR 1003:**
  - "Evans | Weld | 3% | 29 days | - | -", under the header "City | County | Rate | Length of stay taxable | ...";
  - the intro sentence quoted is exact;
  - its caveat ("may not reflect the most current local ordinances") is covered by the row's "Which stays are taxable, and the exemptions, are set in the city's code".
- **The 8.4% make-up:** both tax pages, "As of January 1, 2026".
- **"All businesses operating in Evans must apply ..." and "Even businesses that do not sell anything tangible ...":** exact.
- **Fees and renewal:**
  - Business and Tax License 25.00 and Accommodation 5.50, each "One Calendar Year";
  - 7 Steps (September 28, 2026): renew "by December 31".
- **The fee schedule's "Lodging Occupational Tax, Per Year 1,600.00":** it sits among the liquor license classes ("Lodging", "Manager Registration (Hotel/Restaurant, Tavern, Lodging and Entertainment)"). It is a liquor license's occupational tax, so not stating it is right.
- **The course** (both licenses for short stays; the city's written position before treating a stay as exempt; a long-term landlord holding the license) follows VERIFIED Golden and Lone Tree.
- **Residual:** title 3; Ordinance 837-25 (ballot issue 2B, title only), which the row's 2026 sources postdate.

## Lighter pass over the other five rows

Nothing earlier rounds missed changes what these rows say. Checked:
- **Watering:** the page's season, 10 a.m. to 6 p.m. and three day rules; the insert's noon to 5 p.m. and the April 15 12:01 a.m. start. 860-26 is the only 13.04.200 notice.
- **Trash, junk and weeds:** 8.24.060 as the page prints it; the brochures; the fee schedule's citation lines (each "Per 1.17.130") and the abatement fee.
- **Snow:**
  - the page's "within 24 hours after each snowfall";
  - the 2014 plan's 8.24.110;
  - the page itself says the city "is currently working on updating the City's snow and ice plan", consistent with the row's caution.
- **Vehicles:**
  - the page's definition, one per property, the restoration and for-sale sentences;
  - "will be towed at the owners expense when discovered by the City";
  - 868-26 (August 2026), by its title, adds automated vehicle identification sections 10.04.111 to 10.04.119, which the row doesn't rely on (noted in its round 3 note).
- **Pets:** the page's license, six-month and seeing-eye-dog exceptions, the rabies certificate, "Proof must accompany this form of spay/neuter" (attributed to the page) and the four-pet-animal sentence; fee table and fine lines as round 2.

### What the code read (needs-taylor item 55) must confirm for them

- **`edu-watering-restrictions-evans`:** current 13.04.200 with Emergency Ordinance 860-26:
  - the midday hours (10 a.m. to 6 p.m., or noon to 5 p.m.);
  - the single-family and multi-family day rules;
  - April 15 to October 15;
  - whether the rule reaches all outdoor watering or only lawn sprinkling;
  - whether 860-26 is temporary;
  - any penalty.
- **`edu-trash-junk-weeds-evans`:**
  - 8.24.060(A), (B) and the two definitions after 863-26;
  - 8.24.050: noxious weeds, the 12-inch rule and whether "may be required" stands, who answers, and the brush definition;
  - where the bagged-trash and tire rules sit;
  - 1.17.130: which violations, and the $150, $500 and $999 amounts;
  - the abatement section.
- **`edu-sidewalk-snow-evans`:**
  - current 8.24.110(A), (B) after 863-26: 24 hours from "the termination of the most recent snowfall" or "after each snowfall", and who must clear;
  - (B)'s ban on moving snow onto the right-of-way;
  - the penalty or citation that applies.
- **`edu-inoperable-vehicles-evans`:**
  - 8.24.100 after 863-26: the definition, one per property, "garage or other building", the restoration fence, and whether its six-foot height is in the code;
  - the for-sale rule's section and its limit of two;
  - 8.24.105; chapter 8.27 (830-24, 833-24); 10.04.070.
- **`edu-pets-evans`:** chapter 6.04 with 867-26:
  - 6.04.300K: the four-pet-animal limit, what a pet animal is, whether chickens count, the variance;
  - 6.04.030: license, six months, seeing-eye dogs, rabies;
  - 6.04.020, 6.04.130, 6.04.150;
  - 6.04.170: the prohibited animals.
- **For all five:** 1.16.010 after 819-24 is good to read but not needed (no city figure is stated). The Charter would settle whether the court is of record.

## What can close

**The test** (Montrose round 3; Cañon City rounds 2 and 3; Evans round 2): a row closes with its code unread when each rule it states rests on one of these, with the gap stated as residual risk:
- code printed whole in a dated city document;
- the city's own dated ordinance, form, handout, fee schedule or minutes;
- statutes read whole.

A page's or brochure's summary of unread code doesn't close a row.

| Row | Can be VERIFIED now? | Rests on | Residual |
|---|---|---|---|
| `edu-registered-offenders-evans` | **Yes** | Ordinance 752-21, read whole on the images (adopted November 16, 2021, effective on final passage), with the Sex Offender Information page current after December 17, 2025 | 2022 and 2023 amendments; 9.16.010 and 1.16.010 |
| `edu-property-maintenance-code-evans` | **Yes** (after m1, notes only) | The Building and Renovating page, dated by content to fall 2026, for the edition; 38-12-503 read whole | The adopting ordinance and any local amendments |
| `edu-contractor-license-evans` | **Yes** | FAQ (October 2026), How To (October 2025), Homeowner Affidavit (January 2025), fee schedule (September 2026); 12-115-116, 12-155-118 and 38-12-503(6) read whole | Business license, building and permit sections; the violation fee's basis |
| `edu-utility-billing-evans` | **Yes** | The January 2026 bill insert, the Account Change Form, the fee schedule; 38-12-103(1)(b) | Chapter 13.04 |
| `edu-lodging-tax-evans` | **Yes** | The city's accommodations return with DR 1003 (July 2026), the January 1, 2026 tax pages, the fee schedule and 7 Steps | Title 3; Ordinance 837-25 |
| The other five | **No** | Undated pages or brochures paraphrasing code that 2026 ordinances (860-26, 863-26, 867-26) amended, texts unread | Item 55, as listed above |

**The penalty paragraph** (in the registered offenders, property maintenance and contractor rows among the closing five) isn't a blocker. It rests on:
- the dated 819-24 notices;
- Standing Order 2026-01's recital (PDF January 8, 2026);
- the July 2026 fine order;
- the court page's own sentence;
- C.R.S. 13-10-103 and 13-10-113, read whole.

It states no city figure as a limit.

## Spot-check for the place (five high-stakes rules, each quoted against its source)

1. **Who is covered and where (752-21, 9.29.030(A) with 9.29.020, page images 2 and 3).**
   - "It shall be unlawful for a sexual predator or a specified sex offender to establish a permanent or temporary residence within 300 feet of any licensed daycare or childcare facility, school, park, recreational center, school bus stop, or swimming pool."
   - "Recreation center means a publicly owned recreation or sports center."
   - Matches the row and the flag.
2. **The landlord's offence and its exceptions (9.29.030(B), 9.29.040(B), images 3 and 4).**
   - "It shall be unlawful to let or rent any portion of any property ... with the knowledge that it will be used as a permanent or temporary residence in violation of this chapter."
   - The three "not guilty" cases: before the effective date; a state-licensed foster care program; before the opening or operation of the place.
   - Matches.
3. **Owner trade work on a rental (FAQ; affidavit; C.R.S. 12-115-116(2), (4)).**
   - "Homeowners may only perform their own plumbing and/or electrical work if it is their primary residence."
   - "... will/do personally reside at this property ..."
   - Rental property "is subject to all the provisions of this article 115 pertaining to inspection and licensing; except that the maintenance or repair of existing property ... is not subject to this article 115."
   - Matches.
4. **Shut-off and the owner's liability (bill insert; Account Change Form).**
   - "Water service is discontinued for non-payment on the 16th day of the following month or the subsequent business day."
   - "WARNING: Any unpaid balance will be transferred to the owner account and be the owner's responsibility to pay."
   - Matches.
5. **The lodging tax (accommodations return; DR 1003).**
   - "3% X Receipts"; "Pay is due on or before the 20th of each month for the preceding month."
   - "Evans | Weld | 3% | 29 days"; "If the length of stay is longer than the number of days listed, it is not subject to the tax."
   - Matches.

38-12-503(2)(b)(I)(A), (B) (24 and 72 hours) against the habitability paragraph was also read and matches.

## Rule 80: passages for Claude Code to read after applying

- **m1:** the property maintenance code row's notes phrase, against the body's NEC sentence and the Building and Renovating page ("preparing to transition ... to the 2026 NEC, as adopted by the State of Colorado, effective January 1, 2027"; `txt/pg-building-business-development__building-and-renovating.txt`).
- **The round 3 notes on all 10 rows:** each against this report.
- **No body, title or citation line changes,** so no landlord-facing passage needs a rule 80 read this round.

## Apply script

`/tmp/claude-1000/s/073765674145/scratchpad/ev3/tools/apply-evans-r3.py`

```
python3 -I /tmp/claude-1000/s/073765674145/scratchpad/ev3/tools/apply-evans-r3.py --dry-run
python3 -I /tmp/claude-1000/s/073765674145/scratchpad/ev3/tools/apply-evans-r3.py
```

- **Target:** the live `lease-clause-library/local/` by default. `--dir DIR` points it at a copy.
- **Count:** 11 row field edits, all `notes`, and no citation edits:
  - m1's phrase;
  - a round 3 note appended to each of the 10 rows.
- **How it finds things:** rows by id. Each note is anchored on the notes field's current last 70 characters.
- **What it refuses:**
  - an old text not found exactly once in the parsed field, or exactly once (CSV-escaped) in the raw record;
  - an edit that changes any other field on re-parse;
  - a changed record count;
  - changed line endings;
  - unrecognized arguments;
  - any write to verification_status or last_checked.
- **Line endings:** kept (rows LF; citations CRLF, rewritten byte-identical).
- **Tested on a scratch copy** of the five files `check-local.py` reads, with a copy of `check-local.py`:
  - `check-local.py` OK before and after;
  - `--dry-run` wrote nothing (compared byte for byte);
  - only the 10 Evans rows changed, and only in `notes` (798 records both sides; 7,718 lines, no CR);
  - the citations file is byte-identical;
  - a second run refuses (old text not found);
  - `--bogus` and a bare `--dir` are refused.
- **Clean-up:** the scratch copy, page images and joined library were deleted. `ev3/tools/` keeps `apply-evans-r3.py`, `qc.py` and `probes.txt`.
