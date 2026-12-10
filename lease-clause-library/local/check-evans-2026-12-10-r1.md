# [Local law] Evans city (GEOID 0825280): independent check, round 1 of at most 3 (SOP rule 80)

*Checked 2026-12-10 by Claude Code, a fresh agent that didn't draft the rows. Read-only on the repo apart from this report. The fixes are in an apply script in the checker's scratchpad (see the end); nothing has been applied.*

## Result

- **Serious findings: 0.**
- **Minor findings: 9** (m1 to m9). Seven change landlord-facing words (four titles among them), one corrects the notes' claims about where reused wording comes from, and one fixes the drafter's "19:12Z" slip. One citation line is added and one corrected.
- **Is the round clean?** No. Round 2 is needed to read the applied text.
- **Flag:** the proposed "Exception due to local rule" flag on `edu-no-sex-offender-occupancy-rule-co` holds as written (see "What holds").
- **Status:** every row stays NEEDS_REVIEW and inactive. Status and last_checked are left alone.
- **Closing:** after this round's fixes, 5 rows can be VERIFIED without the code (registered offenders, property maintenance code, contractors, utility billing, lodging tax). The other 5 wait on needs-taylor item 55 (see "What can close").

## What was checked

- **Rows:** the 10 rows ending `-evans` in `local-clauses-CO.csv`, found by id. All are LANDLORD_EDUCATION, NEEDS_REVIEW, inactive, ADDS, jurisdiction 0825280 and last_checked 2026-12-10. The file is LF.
- **Citation lines:** all 68 lines for those rows in `citations-local-CO.csv` (CRLF): 57 READ and 11 LEAD, all NEEDS_REVIEW. Per row: contractor 10; pets, snow and trash 8 each; vehicles 7; lodging and utility 6 each; offenders, maintenance code and watering 5 each.
- **Decision log:** "### Evans city: drafting (2026-12-10)", with its judgment calls, 5 questions, leads, overlap and the rows that can't close. Also "### Targeted fix: the repair-notice sentence (2026-12-10)".
- **Earlier reports read:** Cañon City r1 and r2 (the closing table), Montrose r1 and r3 (the code currency test). I also compared against the Louisville, Alamosa, Greeley, Northglenn, Brighton, Golden, Lone Tree and Montrose rows the drafter reused.
- **Hashes:**
  - `sha256sum -c MANIFEST.sha256`: all OK.
  - The 282 entries in `SOURCES.txt` all match their files in `raw/`.
  - `fetch-log.tsv` has 291 lines. Its last request is the accommodations form at 19:10:08Z, so the "19:12Z" in the notes is the slip (m9).
- **City sources read:**
  - **Ordinance 752-21:** read whole on page images (5 pages, rendered at 110 dpi in scratch, deleted).
  - **The three Neighborhood Services brochures:** OCR text, plus the weeds brochure's cover on its image (it cites "EMC 8.24.050").
  - **Pages:** City Council (home rule); Municipal Court; Sex Offender Information; Current Codes and Zoning; Building and Renovating; Building Permit Applications; Neighborhood Services; Utility Billing and Payments; Trash and Recycling; Watering Restrictions; Trash, Junk and Outdoor Storage; Snow Removal; Parking and Inoperable Vehicles; Animal Licensing; Community Outreach; Sales and Use Tax; Business & Sales Tax License.
  - **City documents:**
    - Building FAQs (PDF created October 21, 2026), How To: Obtain A Building Permit (October 2025) and the Homeowner Affidavit (January 2025);
    - the January 2026 bill insert (plain-text copy), the Account Change Form and the water-wise pamphlet;
    - the Snow & Ice Control Plan ("ver 12-14"; 8.24.110 with "Ord. 466-09");
    - the 2026 Fee Schedule (September 2026): animal, building inspection, business license, code enforcement and utility lines;
    - the court's Standing Order 2026-01 and its July 2026 non-traffic Schedule A;
    - the accommodations return, the 7 Steps page and the DR 1003 transcript;
    - the notices for 819-24, 830-24, 860-26, 863-26 and 867-26, and the two variance hearing notices.
- **Saved 2026 C.R.S., read whole:**
  - 13-10-103 and 13-10-113;
  - 12-115-116 and 12-155-118;
  - 31-15-401(1)(c), (d);
  - 38-12-103(1);
  - 38-12-503 (1) to (8);
  - 38-12-505(4), the lead-in.
- **Parents** (`library.py join`, scratch copy, deleted): `edu-no-sex-offender-occupancy-rule-co`, `edu-municipal-utility-lien-co`, `edu-nuisance-co`, `landscaping-irrigation`, `snow-removal`, `parking-vehicle-rules`, `pet-policy`, `edu-rent-tax-co`. All exist. Each row describes its parent rightly.
- **Weld County overlap:** the VERIFIED rows bear out the log. `edu-sewage-system-weld`, `edu-septic-maintenance-weld` and `edu-unpermitted-septic-vaults-weld` say they cover the cities. `edu-meth-lab-report-weld` doesn't say. `edu-pet-livestock-limits-weld` says its dog rules don't apply inside city limits. The rest say "unincorporated".
- **Quotes** (`ev1/tools/qc.py`, `python3 -I`; lowercase alphanumerics with `$` and `%`, over `txt/`, `derived/`, `derived/ocr/` and the DR 1003 transcript):
  - 102 double-quoted passages and parts, split at "...", in the 10 titles and bodies.
  - 94 were found directly. The 8 "missing" are link-marker artifacts, both read in the raw text: the City Council page's "[LINK ...] Home Rule Charter" (7 rows) and the Snow Removal page's "[LINK ...] Section 8.24.110".
  - **Planted near-misses:** 22 false forms are all absent and 24 true forms are all found (`ev1/tools/probes.txt`). Examples: 500 feet; seven days; three pets; 48 hours; 9 a.m.; noon to 6; the 10th day; a $25 delinquency fee; 8 inches; 90 days; three for-sale vehicles; an eight-foot fence; 5% or 30 days; a $2,000 maximum; $17.75; owner work "on any property"; "licensed by the City"; "may impose incarceration"; $20 for a fertile one-year tag; "including repair expenses"; 365 days.
  - After the apply script ran on a scratch copy, 104 parts were checked and the same 8 artifacts were the only misses.

## Findings

### m1. Registered offenders row: the map sentence, the title and the "Penalties." break

**The fault:**
- The ordinance was read whole on the images. The row's substance is right (see "What holds").
- "School bus stops count, so check the city's map for the address" implies the city's prohibited residency map shows school bus stops. The map (ArcGIS, off-site) wasn't fetched, and the chapter doesn't define a bus stop.
- The title lists "Schools, Parks, Child Care, Pools or School Bus Stops" and drops recreation centers, which 9.29.030(A) names.
- "The chapter as adopted sets no penalty of its own. Penalties. Evans is ..." runs the general penalty paragraph into the screening paragraph. In every other row, "Penalties." opens its own paragraph.

**Fix:**
- The sentence now reads: "School bus stops count and the chapter doesn't define them, so look for stops near the home as well as the other places you can see, and check the address on the city's prohibited residency map."
- The no-penalty sentence moves to the end of that paragraph, and "Penalties." starts a new one.
- "Recreation Centers" is added to the title.

### m2. Property maintenance code row: "the one that reaches existing homes", and no dated basis

**The fault:**
- "The property maintenance code is the one of those that reaches existing homes" is wider than the page. The fire code and the existing building code on the same list reach existing buildings too.
- The adoption rests only on the undated Current Codes page.
- The Building and Renovating page says "We currently follow the 2018 I-Codes". That page dates itself to fall 2026: it lists the 2026 Building Bulletins through September and the move to the 2026 NEC "effective January 1, 2027".

**Fix:**
- "the one of those written for the upkeep of existing buildings".
- Add the Building and Renovating sentence, attributed.
- Add a READ citation line for that page. This is the dated basis the row needs to close (compare Cañon City r2 m3).

### m3. Contractor row: title and the cautious course's "state license for the trade"

**The fault:**
- The title says owner plumbing and electrical work is allowed "Only Where the Owner Lives". The FAQ's condition is "if it is their primary residence".
- The cautious course has heating and air conditioning work done by a contractor with "the state license for the trade". That trade has no state license of its own. The affidavit's "the state license for their respective trade" can only mean the trades that have one: electrical, and plumbing, which includes gas piping.

**Fix:**
- Title: "Only in the Owner's Primary Residence".
- Course: "a current City of Evans business license and any state license the trade requires".

### m4. Utility row: the tampering fee, and the notes' "VERIFIED Montrose" claim

**The fault:**
- The insert says "a $250.00 fee per occurrence, not including repair expenses incurred". The row says "plus repair expenses", which states that the city charges them. The insert doesn't say that.
- The notes say "Utility transfer and lien sentences as in VERIFIED Montrose". The lien sentence ("Colorado's entry on utility liens explains that unpaid charges for a city's sewer service can become a lien ...") isn't in the Montrose row. It is Alamosa's and Federal Heights' wording, both in review. The sentence itself matches the state entry, so only the claim is wrong.

**Fix:**
- "is charged a $250.00 fee per occurrence, not including repair expenses (bill insert)".
- The notes now name each sentence's real source.

### m5. Trash, junk and weeds row: the title is wider than the source

**The fault:** "Trash, Junk, Outdoor Storage, Brush and Weeds Over 12 Inches: Owner and Tenant Both Answer" puts weeds and brush under 8.24.060's owner-and-tenant clause. The weeds brochure (8.24.050) doesn't say who answers. It also says vegetation over 12 inches "may be required to be cut", which isn't a height limit. The body keeps "may" (judgment call 7), but the title loses it.

**Fix:** "Trash, Junk and Outdoor Storage, for Which Owner and Tenant Both Answer, and Noxious Weeds, Brush and Vegetation Over 12 Inches".

### m6. Snow row: brochure penalties read as snow penalties

**The fault:** there is no snow brochure. "When that fails, its brochures list penalties of $150 ..." reads, in the snow row, as a penalty stated for snow. The fee schedule's administrative citations ("Per 1.17.130") don't name the violations they cover. The drafter saw this (notes), but the body doesn't say it.

**Fix:**
- "its brochures on vehicles, trash and weeds list penalties of ...".
- After "(\"Per 1.17.130\")", add ", without naming the violations they cover,".

### m7. Pets row: the title drops an exception

**The fault:** "a City License for Every Dog and Cat Six Months or Older". The Animal Licensing page also says "No license shall be required for seeing eye dogs", and the body keeps that.

**Fix:** "a City License for Dogs and Cats Six Months or Older, Seeing Eye Dogs Excepted".

### m8. Lodging row: three office questions with no course for the stricter reading

**The fault:**
- "The accommodation license, if the city says it applies";
- "get the city's written position on whether its sales tax also applies to those stays";
- "ask the Sales Tax Division in writing whether you need the business license".

All three leave the landlord waiting on an office. The license page says "All businesses operating in Evans must apply for a Business & Sales Tax License. Even businesses that do not sell anything tangible need to obtain the license." The VERIFIED Golden and Lone Tree rows give the course for this: hold the license, and get the city's written position before treating any stay as exempt.

**Fix:**
- Short stays: get both licenses (the accommodation license "the fee schedule lists (the city's pages don't say what it covers)").
- Get the city's written position before treating those stays as exempt from its sales tax.
- For long-term leases, "Renting out a home on an ordinary long-term lease may count as a business operating in Evans for the license rule (\"Even businesses that do not sell anything tangible need to obtain the license\"), so the cautious course is to hold the business and sales tax license."
- **Notes:** the state exemption sentence ("... the city's taxes without the city's written position") is Golden's VERIFIED wording. Brighton's says "lodging tax", so the notes now say Golden.

### m9. The "19:12Z" slip (all 10 rows and 1 citation line)

**The fault:** the drafter flagged this. Every row's Basis sentence says "18:42Z to 19:12Z UTC", and the accommodations-form citation line says "19:12Z". The fetch log's last request is 19:10:08Z.

**Fix:** 19:10Z in all 11 places. Each row's round 1 note records the correction.

## What holds

- **Registered offenders (752-21, on the images):**
  - **Definitions:**
    - "Sexual predator" and the three branches of "specified sex offender" (each "aged 18 years or older") are carried whole.
    - Licensed daycare "located either in commercial buildings or licensed private residences" is rendered "includes one in a licensed private residence". That is narrower in wording but loses nothing a landlord needs.
    - School (home schools excepted), park (playgrounds included), recreation center and pool (publicly owned only; pools include splash parks) are all carried.
    - Permanent residence is 5 or more consecutive days. Temporary residence has both branches, with "not the person's permanent residence/address" put in front so it covers both. The notes say so.
  - **Distance and measurement:** "within 300 feet of any licensed daycare or childcare facility, school, park, recreational center, school bus stop, or swimming pool" (9.29.030(A)). The measurement runs from the outer property line of the protected place to the nearest point on the residence property's outer line (9.29.050). Both are exact.
  - **"Knowingly":** 9.29.030(B), "with the knowledge that it will be used as a permanent or temporary residence in violation of this chapter", is quoted whole. The row says the rule turns on knowledge, needs no registry search and calls for no lease term. This is the VERIFIED Greeley, Longmont and Englewood wording.
  - **The landlord's three exceptions** (9.29.040(B)(1) to (3)) are whole: before the effective date, a state-licensed foster care program, and before the place opened or began operating. Section 2 says "effective upon final passage". The second reading was November 16, 2021 (page 5).
  - **No penalty section:** 9.29.010 to 9.29.050 hold none, and Sections 2 to 4 are publication, severability and repeal. Section 4 keeps 9.16.010, and the notes say so.
- **The flag:**
  - It marks only the silence sentence ("no distance rule ... and no offence of knowingly renting a home to one").
  - Evans makes two of that sentence's three items untrue. Its wording names only those two, as Greeley's VERIFIED flag does. The third, a limit on registrants sharing a dwelling, isn't claimed.
  - "No Duty on You" in the state title describes Colorado, and Greeley wasn't flagged on the title either, so no title flag.
  - The other sentences stay true under Evans: nothing requires the landlord to find out, refuse or evict.
- **Habitability paragraph:** it is byte-identical to the applied wording in `edu-property-maintenance-code-alamosa`, which the repair-notice fix closed at round 2.
  - **Read against 38-12-503 whole:**
    - (2)(a)(I) and (II) are both conditions;
    - (2)(b)(I)(A) and (B) give 24 and 72 hours, (II) continue and (III) completion;
    - (3)(a)(II)(A) and (B) give 14 and 7 days, and (b)(I) the rebuttal;
    - (3)(e)(I) covers a governmental entity's notice;
    - (4)(a)(II) gives the comparable unit or hotel room within 24 hours of the request.
  - (4)(a)(II) also names "a condition described in section 38-12-505(4)(l)". 505(4) lists conditions presumed to materially interfere, so the paragraph's "materially interferes" covers it.
- **Contractor row:**
  - The quotes are exact: the License Requirements paragraph, the FAQ's three "Who can apply" lines, the affidavit, the permit lists, no-permit items, unpermitted work, permit validity and the $75 reinspection fee.
  - "Remodels, additions, basement finishing and similar projects" is from the Building Permit Applications page.
  - The state paragraph is Louisville's closed wording with "permit rules", which is right since Evans has no contractor license. Read against 12-115-116(2), (4) and 12-155-118(2), (6)(a)(I), (II):
    - "rental property that is occupied or is to be occupied by tenants" is in both statutes;
    - maintenance or repair of existing electrical facilities is excepted;
    - (6)(a)(I)'s appliances keep "with their related water piping and indirect waste piping";
    - (6)(a)(II)'s list is whole.
  - The entry paragraph is Louisville's closed wording, read against 38-12-503(6)(a)(III) and (b)(I) to (III): both (2)(a) conditions trigger it, and (6)(b)(II)'s "Except as provided in subsection (6)(a)(III)" becomes "Except in those two cases".
  - The owner-residence rule is stated only where the city states it, and the row gives a cautious course for the rest.
- **Utility row:**
  - The secondary-account sentence, "The city does not require a deposit", the 15th, past due, the $20.00 notification fee, shut-off "on the 16th day of the following month or the subsequent business day", the $50.00 delinquency fee, restoration, call hours, WM $15.75 and the form's WARNING and owner-of-record attestation are all exact. The fee schedule matches ($50.00, $20.00).
  - 38-12-103(1)(b)(II) is "Nonpayment of utility charges", with no lease-listing condition (that is (III)).
  - The title's "a Tenant's Unpaid Balance Moves to the Owner" fairly states the form's warning, read with the insert's owner-account rule.
- **Watering row:**
  - The page's "effective between April 15 and October 15", "10:00 a.m. and 6:00 p.m." and the three day rules are exact.
  - The insert (January 2026) and the pamphlet (January 2024) say noon to 5 p.m.
  - The 860-26 notice: "Emergency Ordinance passed ... April 21, 2026", amending 13.04.200 "TO MODIFY WATER CONSERVATION MEASURES". The row says its text isn't on the city's pages.
- **Trash and weeds row:** 8.24.060(A) is quoted whole. (B) is paraphrased with every item and condition: visible from street, sidewalk, alley or abutting ground level; sheltered or covered or in a carport; the garage exclusion; 60 days with a permit and 30 without. Both definitions are whole. The brochures' bagged trash and tire sentences, "may be required to be cut", the brush definition and "Branch piles" are exact. The fee schedule's three citation amounts and the "Direct cost of abatement plus a 15% administrative fee" are exact.
- **Snow row:** the page's sentence is exact. 8.24.110(A) and (B), as the 2014 plan prints them ("Ord. 466-09"), are exact, with "within twenty-four (24) hours after the termination of the most recent snowfall". The title's "After the Snowfall Ends" follows the section.
- **Vehicles row:**
  - The 8.24.100 definition is quoted whole with its leading "...". The garage, one-per-property and restoration sentences are exact.
  - The brochure's six-foot fence (standard privacy material, obscuring the view) and the two for-sale vehicles are exact.
  - "On public property they are towed" follows the page's "will be towed at the owners expense when discovered by the City". That is not a "may" flipped: the brochure's "may be towed" is the softer of two sources.
  - The fine order's seven vehicle lines, all $30.00, are right. 10.04.070A(4) is not on the schedule, as the notes say.
- **Pets row:**
  - The four-pet-animal sentence is the page's, and the outreach page's chicken sentence is exact.
  - The 6.04.300K variance rests on two published hearing notices. The applicants are private people, and the notes rightly don't name them.
  - The license fees match both the page and the fee schedule, and the $50.00 variance fee is right.
  - Fine lines: $30.00 (or $180.00 at the shelter) and four at $75.00, under sections 6.04.020 to .170.
- **Lodging row:** the return's "3% X Receipts", penalty, "Interest (1%)" and "Pay is due on or before the 20th of each month for the preceding month" are right. DR 1003 (July 2026) is "Evans | Weld | 3% | 29 days" with the intro sentence. The sales tax rates (4.5 + 1.0 + 2.9 = 8.4, "As of January 1, 2026") are right, as are the $25.00 and $5.50 licenses and renewal by December 31.
- **Penalty paragraph (Q1):**
  - 13-10-113(1)(a) is the $2,650 fine and 364 days in a court of record, with (1)(b) adjusting for inflation each January 1. (1.5) is no jail and $300 in a court not of record. 13-10-103 lists "the sentencing limitation in section 13-10-113 (1.5)" among the provisions a home rule city can't supersede.
  - The 819-24 notices (first reading May 7 and second reading May 21, 2024) carry the quoted title.
  - Standing Order 2026-01's WHEREAS recital is quoted exactly. Its date line is illegible on the scan; the row calls it only "Standing Order 2026-01", which is safe.
  - The court page's "$2,650.00" sentence is exact.
- **Reused wording:**
  - Snow clause sentences: VERIFIED Frederick and Boulder.
  - Landscaping clause sentence: VERIFIED Denver.
  - Home rule nuisance sentence: VERIFIED Brighton and Montrose, among others.
  - Deposit sentence: VERIFIED Montrose.
  - Screening sentences: VERIFIED Greeley and others.
  - Platform and subletting sentences: VERIFIED county rows.
  - Penalty paragraph: Louisville's, in review, and not claimed as VERIFIED.
- **Questions not raised by the drafter:**
  - Nothing in any row says a local rule makes a state row untrue.
  - No research wording is in a body or title.
  - No exception sits on the wrong item.
  - No fee table is cut to one class: the license table has all six fees and the tag.

## Answers to the drafter's questions

1. **The penalty paragraph:** yes, state both. The (1.5) cap is the one limit a home rule city can't supersede. Neither the court's "$2,650.00" nor the page's mention of recordings settles whether the court is of record, so a reader needs both. The city's no-jail ordinance (title only) and the court's recital sit below (1)'s ceiling. Saying both, then "The city's own penalty sections set the penalty", is accurate. No change.
2. **The sex offender row:** the definitions and the landlord's three exceptions are carried whole (see "What holds"). "Check the city's map" is fair only as one step: the map wasn't read, and the chapter doesn't define a bus stop. m1 rewords it so the landlord also looks for stops near the home.
3. **The contractor row:** the cautious course holds.
   - Two city documents say only a business license is required: the Building and Renovating page ("does not issue contractor licenses; however, a business license is required") and How To ("only a business license is required").
   - The contractor must hold a current business license to apply for the permit in Citizenserve.
   - So the affidavit's "registered by the City" most naturally means that license. If a separate registration did exist, the permit system is where it would be enforced.
   - m3 corrects the trade-license wording only.
4. **Watering:** yes. The page's 10 a.m. to 6 p.m. contains the older noon to 5 p.m., so following it satisfies both. The single-family day rules agree, and the multi-family rule is only on the page. What can't be ruled out is that Emergency Ordinance 860-26 set something stricter. The row says to read the current 13.04.200 and doesn't claim more, so the row stays open (see below).
5. **Other faults:**
   - "may"/"must": the tampering fee's "not including" had become "plus" (m4). No other flip.
   - Titles wider than the source: m3, m5, m7; m1's title was narrower.
   - Page advice as a rule: the snow penalty sentence (m6).
   - Office questions without a course: lodging (m8).
   - No exception sits on the wrong item.

## What can close (the closing question)

**The test** (Montrose r3, Cañon City r2 and r3): a row can be VERIFIED with its code unread when each rule it states rests on code printed whole in a dated city document, or on the city's own dated instrument (an ordinance, form, fee schedule or minutes), with the gap stated as residual risk. A row whose rule rests only on a page's or FAQ's paraphrase of an unread section waits for the code.

**Penalty paragraph (7 rows):** not a blocker. It rests on the dated 819-24 notices, the standing order, the July 2026 fine order, the court page and the statutes, and it states no city figure as a limit beyond the court's own sentence.

| Row | Can be VERIFIED now? | What it rests on, or waits on |
|---|---|---|
| `edu-registered-offenders-evans` | **Yes**, after m1 | Ordinance 752-21, the city's own ordinance, read whole (adopted November 16, 2021). No 2024 to 2026 notice touches 9.29 (824-24 amended 9.16.040; 845-25 amended 9.32.150). **Residual:** 2022 and 2023 ordinances (no notices listed); 1.16.010 and 9.16.010 unread, and the row states nothing from either. |
| `edu-property-maintenance-code-evans` | **Yes**, after m2 | Adoption: the Building and Renovating page ("We currently follow the 2018 I-Codes", current as of fall 2026) with the Current Codes page. The row summarizes none of the model code's text. **Residual:** the adopting ordinance and any local amendments. The habitability paragraph is statute. |
| `edu-contractor-license-evans` | **Yes**, after m3 (Cañon City contractor precedent) | The license, permit and owner-work rules rest on the city's own instruments and Building Division documents that administer them: the Homeowner Affidavit (the form for owner trade work), the Building FAQs (PDF October 2026), How To (October 2025), the fall 2026 Building and Renovating page and the September 2026 fee schedule. They are not paraphrases of named sections; only 18.02.040 is named, for fences. **Residual:** the business license and building code sections and the permit violation fee's code basis. |
| `edu-utility-billing-evans` | **Yes**, after m4 | The January 2026 bill insert, the city's Account Change Form and the September 2026 fee schedule. Like Montrose's utility row, it states no code rule of its own. Chapter 13.04 stays a LEAD, and the lien is the state entry's. |
| `edu-lodging-tax-evans` | **Yes**, after m8 | The city's own accommodations return (3%, due the 20th), DR 1003 (July 2026), the September 2026 fee schedule and the Sales and Use Tax page ("As of January 1, 2026"). The row tells the landlord the code sets which stays are taxable and gives a course. **Residual:** title 3. |
| `edu-watering-restrictions-evans` | **No** | The rule rests on an undated page that conflicts with the dated January 2026 insert, and on Emergency Ordinance 860-26 (April 21, 2026), which amended 13.04.200 and is unread. **Waits on** 13.04.200 and 860-26 (item 55). |
| `edu-trash-junk-weeds-evans` | **No** | 8.24.060 is printed whole only on an undated page. The weeds rule is a brochure paraphrase of 8.24.050. Ordinance 863-26 (June 16, 2026) amended chapter 8.24 "REGARDING ... PROPERTY MAINTENANCE STANDARDS", text unread. **Waits on** 8.24.050, 8.24.060, 1.17.130 and 863-26 (item 55). |
| `edu-sidewalk-snow-evans` | **No** | 8.24.110 is printed whole in a dated plan ("ver 12-14", Ord. 466-09). Unlike Montrose, though, a known 2026 ordinance (863-26) amended the same chapter, text unread. **Waits on** current 8.24.110 or 863-26's text (item 55). |
| `edu-inoperable-vehicles-evans` | **No** | 863-26's title names "INOPERABLE VEHICLES" and chapter 10.04. The rows rest on an undated page and a 2024 brochure. **Waits on** 8.24.100, 8.24.105, 8.27 and 10.04.070 with 863-26 (item 55). |
| `edu-pets-evans` | **No** | The four-pet rule is the undated page's quote of the code. Ordinance 867-26 (July 21, 2026) amended chapter 6.04, text unread. **Waits on** chapter 6.04 (6.04.300K) with 867-26 (item 55). |

**For item 55:** the five open rows need 13.04.200 and 860-26; chapter 8.24 and 863-26 (with 1.17.130, 8.27 and 10.04.070); and chapter 6.04 and 867-26. The council's 2025 and 2026 records (events.evanscolorado.gov, 403 to the shell) would serve as well, if the ordinances are in the packets. The Charter (court of record) would let the penalty paragraph drop one of its two branches. That is not needed to close.

## Rule 80: passages for Claude Code to read after applying

- **Registered offenders:**
  - the title;
  - the reworded bus stop sentence and the moved no-penalty sentence (raw/m-hnvbocbo-ordinance-752-21.pdf, pages 2 to 4, 9.29.020, 9.29.030(A), 9.29.050);
  - the Sex Offender Information page (map link);
  - the round 1 note.
- **Property maintenance code:** the added Building and Renovating sentence and the "upkeep of existing buildings" wording (raw/pg-building-business-development__building-and-renovating.html; the Current Codes page); the new citation line.
- **Contractor:** the title (Building FAQs, "Who can apply" 3); the cautious course's "any state license the trade requires" (the Homeowner Affidavit; C.R.S. 12-115-116(2), 12-155-118(2)).
- **Utility:** the tampering sentence (derived/m-o2ekmf4f-back-of-bill-jan-2026.raw.txt, TAMPERING FEE); the notes' reuse sentence (compare `edu-utility-billing-montrose`, `edu-utility-billing-alamosa`).
- **Trash and weeds:** the title (the trash page's 8.24.060(A), (B); the weeds brochure OCR and images).
- **Snow:** the penalty sentence (the three brochures' "Penalties for Violation" panels; the fee schedule's Neighborhood Services/Code Enforcement Fees).
- **Pets:** the title (the Animal Licensing page).
- **Lodging:** the reworded advice paragraph (the Business & Sales Tax License page's "GENERAL BUSINESS LICENSE" line; the fee schedule's Business License Fees; compare VERIFIED `edu-lodging-tax-golden` and `edu-lodging-tax-lone-tree`); the notes' Golden sentence.
- **All 10 rows:** the Basis sentence's 19:10Z; the accommodations-form citation line.
- **Spot-check for the place** (after round 2), from the closing rows:
  - 752-21's 9.29.030(B) and 9.29.040(B);
  - the affidavit's residence attestation with the FAQ's primary-residence line;
  - the insert's shut-off on the 16th;
  - the accommodations return's 3% and the 20th;
  - 38-12-503(2)(b)(I) against the habitability paragraph.

## Apply script

`/tmp/claude-1000/s/073765674145/scratchpad/ev1/tools/apply-evans-r1.py`

```
python3 -I /tmp/claude-1000/s/073765674145/scratchpad/ev1/tools/apply-evans-r1.py --dry-run
python3 -I /tmp/claude-1000/s/073765674145/scratchpad/ev1/tools/apply-evans-r1.py
```

- **What it edits:** named rows' fields by id in `local-clauses-CO.csv` (LF), and citation lines in `citations-local-CO.csv` (CRLF): one field corrected and one line added after the property maintenance code row's Neighborhood Services line. It never touches status or last_checked.
- **Byte-exact:** each row or line must round-trip byte for byte before it is edited. Every old text must be found exactly once, or nothing is written. Unrecognized arguments are refused. `--dir` points it at a copy.
- **Count:** 34 edits (32 row fields, 1 citation field, 1 line added).
- **Tested on a scratch copy** (deleted):
  - `check-local.py` OK before and after;
  - only the 10 Evans rows changed, and only in the named fields;
  - the citations diff is the 2 intended lines;
  - line endings kept (LF rows; CRLF citations, one line more);
  - a second run refuses (old text not found).
