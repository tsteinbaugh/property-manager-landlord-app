# [Local law] Steamboat Springs city (GEOID 0873825, Routt County, home rule): independent check, round 3 of 3 (2026-12-10; SOP rule 80)

*Checked 2026-12-10 by Claude Code, a fresh agent that didn't draft the rows or run rounds 1 and 2. Read-only on the repo apart from this report. Nothing was fetched from the web. Status and last_checked are left alone. The fixes are in an apply script in the checker's scratchpad (see the end); nothing has been applied.*

## Result
- **Serious findings: 0. Minor findings: 6** (m1 to m6).
- **Is the round clean?** Not strictly.
  - Two minor findings change what a row tells a landlord, both in rows that wait on item 58 anyway:
    - **m1**, bear trash: CDC 408's screening alternative was dropped;
    - **m6**, short-term rentals: the deed restriction sentence was wider than its source.
  - For the three closing rows, no finding changes a rule they state:
    - m3 drops a figure that only repeats the short-term rental entry;
    - m4 removes a research note from the body;
    - m5 adds the city's own caution that the posted forms are review copies, which the row already implies ("Read yours before you lease").
- **Can the three rows be VERIFIED now?** Yes, all three, once Claude Code applies their fix and reads it against the passages named below (rule 80):
  - household (m3);
  - secondary unit (m4);
  - deed-restricted homes (m5).
- **The other seven** wait on needs-taylor item 58 (Municode). What that read must confirm is listed below.
- **Round 2's edits all hold as applied** (checked below). One addition: the round-2 recycling bullet dropped CDC 408.D.3.b's screening alternative (m1).
- **Proposed flag:** yes, one, on `edu-no-recycling-notice-rule-co`, its first sentence (m2). Its wording is below and in the script's bear row notes.

## What was read
- `docs/local-law.md`.
- The decision log's three Steamboat Springs sections (drafting; round 1 applied; round 2 applied).
- Rounds 1 and 2's reports.
- Teller County's and Evans' round 3 reports, for the closing test. A row closes only when every rule it states rests on one of:
  - code printed whole in a dated city document;
  - the city's own dated ordinance, form or handout;
  - statutes read whole.

  A page's summary of unread code, or an undated "Adopted" listing, doesn't close a row. Evans also accepted PDF metadata and content dates for city documents.
- **Rows and citations:** the 10 rows ending `-steamboat-springs` in `local-clauses-CO.csv`, found by id (LF, 20 fields), and their 85 citation lines (3604 to 3688 today; CRLF).
- **Corpus:** `~/local-corpus-build/CO/steamboat-springs/`. Hashes match `SOURCES.txt` for:
  - 1426 and 1536 (zcat);
  - docs 42231, 42496 and 42221 (raw PDFs).

  Read afresh:
  - **Recycling:** 1426 Recycling Waiver Application whole; 1298 Recycling ("Solid Waste Code" paragraph); 1428 Refuse Screening whole.
  - **CDC Version 7 (doc 40759):** 408.A to 408.D.3 whole; 306.D.3 and D.4; 301.B; 802 "Dwelling Unit" and "Family"; 300.D.1 to 3; 101.A, C, H; 238.A to D; 302.E.4.
  - **CDC amendment history (doc 40450):** the last ordinance in Version 26-7 is 3001, 03-18-2025.
  - **Combined Amendments (doc 42576):**
    - Ordinance 3044 items 1 to 15 and 21;
    - Ordinance 3053 items 1 to 40, for anything touching 300.D, 301, 306, 408 or 802. Only item 13 (300.D purpose wording) and item 40 (the Community Plan definition) touch them.
    - The PDF was created September 2, 2026, so it doesn't date 3044's adoption.
  - **Deed restrictions:**
    - Resident-occupied form (doc 42231): sections 2 to 7;
    - Price-capped form (doc 42235): the same span, compared by word diff;
    - Affordable Housing Guidelines (doc 42213): 1.4 to 1.6, 4.5, 7.3;
    - Home Base FAQ (doc 42496) whole;
    - Buyer-Owner Walkthrough (doc 42221) whole;
    - Housing and Home Base pages (1535, 1536).
  - **Trash:** the Trash Containers page (502) and the bear FAQ (QID 187 category page).
  - **Short-term rentals:** the Licensing page (1360) and the Rules and Regulations page (1361).
  - **Other pages:** Parking (311), Winter (164), Municipal Tax (119), and Sales Tax FAQ QID 217.
- **PDF metadata** (`pdfinfo`, CreationDate):
  - doc 42231: June 16, 2026 09:48;
  - doc 42235: June 16, 2026 10:32;
  - doc 42221: June 16, 2026 09:21;
  - doc 42213: June 11, 2026;
  - doc 42496: October 5, 2026;
  - doc 42576: September 2, 2026.
- **Statutes read whole in the saved 2026 C.R.S.:** 29-20-111; 29-35-402(15), (21) and 29-35-403; 38-12-301; 13-10-113 (and 13-10-103 as round 2 read it).
- **Joined library:** read from `library.py join` (scratch copy, deleted afterwards), for `edu-no-recycling-notice-rule-co` and the `parking` clause.

### Quote check
- **Tool:** `ss3/tools/qc3.py` (`python3 -I`). It compares lowercase letters and digits, with `$` and `%`, splits at ellipses, and searches `txt/` and the saved C.R.S. titles 13, 29, 31 and 38.
- **Result:** all 64 double-quoted passages of 12 characters or more in the 10 titles and bodies were found, both before and after the fixes (scratch copy).
- **Planted near-misses:** 22, all absent:
  - "always allowed with advance YVHA approval";
  - "rent or lease any portion" (for "all or any portion");
  - "monthly carrying costs" in the rent cap sentence;
  - "two hundred dollars ($200.00) per day";
  - "forty-eight (48) hours";
  - "9 a.m. and 5 p.m.";
  - "$250 per month supplement";
  - "Maximum fixed lease term is 12 months";
  - "at least 9 of 12 months";
  - "Long-term rentals are prohibited";
  - "750 square feet net floor area";
  - "February 13, 2010";
  - "accessory to a mobile home";
  - "complies with applicable zoning regulations";
  - "Five or fewer persons";
  - "based on income";
  - "Household Living ... by one household";
  - "adopted February 13, 2026";
  - "maximum of 24 hours on a scheduled collection day".
- **Planted positives:** all found where expected:
  - the form G approval and rent cap sentences;
  - the STR bar (I);
  - $300 a day;
  - the 24 hours and 8 to 5 inspection terms;
  - the FAQ's control sentence;
  - 306.D.3.f;
  - "February 13, 2009";
  - the new and old family definitions;
  - 29-20-111(3), (4);
  - the Housing page's review-copy sentence and "adopted February 3, 2026";
  - 408.D.3.b's "maximum of 14 hours on a scheduled collection day".

## Round 2's edits, checked fresh
- **Bear row title** ("a Building of Three or More Units With Curbside Pickup Must Also Have Recycling"): it matches the Recycling Waiver Application page ("Commercial waste customers are any triplexes or larger residential units ... receiving curbside waste collection services"; "Provide appropriate recycling capacity (at least 50% of trash) on your property. OR Complete the Recycling Waiver Application"). A waiver route still involves recycling: shared space or an alternate option. Right.
- **Bear row dates:** both match.
  - The FAQ says "This provision went into effect on May 10, 2020", and its container answer says "The new ordinance went into effect on May 10, 2020".
  - The Recycling Waiver Application page says "City Council adopted Ordinance 2899 in March 2023".
  - The Trash Containers page describes 2899 as amending chapter 19 "regarding solid waste, commercial recycling, and wildlife-resistant containers".
- **Recycling bullet:**
  - The 50 percent quote is the Recycling page's own sentence (1298 line 6).
  - July 31, 2024 and March 2025 match both pages.
  - The three waiver conditions, two years and $260 match.
  - 19-29(a)(1) is named on 1426 ("the minimum recycling capacity defined in subsection 19-29(a)(1)").
  - "Chapter 19 sets" is fair: the Recycling page puts the mandate in "Chapter 19 of the Steamboat Springs Revised Municipal Code (Solid Waste)", and 1426 calls it Ordinance 2899's.
  - CDC 408.B (all land use and development), 408.C (single-family and two-family principal uses exempt) and 408.D.3.a (three sides, six feet) are right. But 408.D.3.b's alternative is missing: m1.
  - No later amendment touches 408: the history's last 408 change is Ordinance 2700 (2019), and the combined file has none.
- **Course clause** ("and, in a building of three or more units, the recycling capacity"): right. Leaving out "with curbside pickup" here is the cautious side.
- **New citation lines (3656 to 3659) and the extended chapter 19 LEAD line (3661):** right, apart from m1's addition to 3659.
- **Parking clause sentence:** it now matches the library's `parking` clause ("Tenant may park only in the area(s) designated by Landlord, ..."), which sets no number of vehicles. Right.
- **Deed row, approval and renewal clause:**
  - It matches the FAQ's Reporting Changes list ("New lease, renewal, lessee change, or material lease modification (these require advance YVHA approval)", printed twice) and the Walkthrough's item 6 ("Maximum fixed lease term is 24 months but may renew").
  - Citation line 3631's "YVHA approves the lease before the tenant moves in" is the Walkthrough's "YVHA must approve the lease before your tenant moves in". Right.
- **Secondary unit, manufactured home sentence:**
  - Version 7, 306.D.3: "A secondary unit shall not be accessory to a manufactured home."
  - Ordinance 3044 item 15 adds "[begin add:] in a Manufactured Home Park. [end add.]".
  - The body states Version 7's rule and attributes the narrower wording to the undated listing. Right.
- **Household title:** it matches C.R.S. 29-20-111(3) ("A local government shall not limit the number of people who may live together in a single dwelling based on familial relationship"; limits only on (a) health and safety standards or (b) affordable housing program guidelines). "Building, Fire and Health Codes Still Apply" is (3)(a). There is no "only", so (3)(b) isn't contradicted. Right.

## Findings

**m1 (minor; changes what the bear trash row tells a landlord; that row waits on item 58 anyway). Bear trash row: CDC 408's screening alternative is missing.**
- The row says the refuse management standards "require refuse containers and dumpsters, recycling included, to be screened on at least three sides to a height of at least six feet".
- Version 7, 408.D.3.b: "A screening alternative may be approved by the Planning Director upon a finding that the alternative meets all of the following criteria:
  - i. The property does not use or have access to a dumpster; and
  - ii. Moveable refuse containers are used to serve all uses on the property; and
  - iii. The containers shall be stored in an area where they are not easily visible form streets or alleys; and
  - iv. The containers will only be visible from streets or alleys for a maximum of 14 hours on a scheduled collection day."
- That is the usual case for a triplex with roll carts, the very landlord the round 2 bullet speaks to. The library keeps a source's exceptions.
- Fix: add the alternative to the sentence, and to citation line 3659's note.

**m2 (minor; notes only). Bear trash row: the "Exception due to local rule" flag on the recycling parent wasn't proposed.**
- The drafting section says "Proposed flags: none", and round 2, which added the mandate, didn't revisit it.
- The parent `edu-no-recycling-notice-rule-co` opens: "Colorado does not require you to tell tenants where or how to recycle, to hand out a recycling notice, or to provide recycling containers or collection at a rental." That sentence states state silence. The city requires an owner or manager of a triplex or larger with curbside collection to provide recycling capacity.
- This is the same case as Durango's agreed flag (log, Durango section; `check-durango-2026-12-10-r1.md` m6) and Boulder's.
- Neither the parent's title ("No Recycling Notice Duty") nor its other sentences need a flag:
  - the city's pages ask for no tenant notice (1426's "it will be key to educate residents" is advice);
  - the parent's last paragraph already sends landlords to local rules.
- Proposed flag (in the "Affects:" form; it cites the pages, since chapter 19 is unread):

  `Exception due to local rule: Steamboat Springs. Affects: Colorado does not require you to tell tenants where or how to recycle, to hand out a recycling notice, or to provide recycling containers or collection at a rental. Commercial waste customers, which the city says include any triplexes or larger residential units receiving curbside waste collection, must have recycling capacity of at least 50 percent of trash service capacity unless the city grants a waiver (City of Steamboat Springs, Recycling page and Recycling Waiver Application page, which names Revised Municipal Code subsection 19-29(a)(1)). See the Steamboat Springs entry on bear-resistant trash and recycling.`

- Fix: the bear row's round 3 note records it. The state library isn't edited.

**m3 (minor; a closing-row blocker until applied). Household row: the short-term rental occupancy figures rest only on a page's summary of unread code.**
- The last paragraph gives "one per 150 square feet of net floor area, no fewer than 2 and no more than 16".
- The only source is the Rules and Regulations page (1361 line 28), printing section 12-542, which is unread and on Municode. The dated Notice of STR Rules form (doc 41834) has blanks for the number ("Maximum Occupancy (from STR License):"), not the rule.
- It is a cross-reference, not the row's rule, but the closing test allows no statement resting only on a page's summary of unread code.
- Fix: keep the cross-reference and drop the figures: "A short-term rental has its own occupancy limit (see the city's entry on short-term rentals), and ...".

**m4 (minor; a closing-row blocker until applied). Secondary unit row: a research note in the body.**
- The penalty paragraph ends "(sections 101.C, 101.H; Chapter 1, Section 1-15, not read)".
- "not read" is a team note, which belongs in `notes`, never in landlord-facing text (CLAUDE.md, 2026-11-27). Round 2's "Research wording: none in titles or bodies" missed it.
- Fix: "(sections 101.C and 101.H; 101.H names Chapter 1, Section 1-15)". 101.H.1 says: "Violations of this CDC shall be subject to the penalty provided by Chapter 1, Section 1-15 of the Municipal Code."

**m5 (minor; closing row; no rule changes). Deed-restricted row: the city says the posted forms are review copies; its Guidelines adoption date is unrecorded.**
- The Housing page (1535; the Home Base link 1536 redirects to it), right under the Home Base documents the row relies on, says:
  - "Note: The above program documents are modified to be accessible for review only; not legal documents. Official program documents will be utilized in all transactions."
  - "Affordable Housing Guidelines, adopted February 3, 2026".
- The body presents the forms as what "The city's deed restriction forms ... say". It already sends the landlord to their own recorded restriction ("Read yours before you lease"; the FAQ's "those documents control"), so no rule changes. But the city's own caution belongs with the description.
- Fix:
  - the body says the posted copies are for review only and are not legal documents, so read the restriction recorded on your home;
  - the notes give the Guidelines' adoption date;
  - one READ citation line for the Housing page;
  - the Guidelines line's note gets the adoption date.

**m6 (minor; changes what the short-term rental row tells a landlord; that row waits on item 58 anyway). Short-term rental row: the deed restriction sentence is wider than its source.**
- "A home under a city deed restriction can't be a short-term rental at all (see the city's entry on deed-restricted homes)."
- The source is the Home Base forms (2.I: "The short-term rental or transient occupancy of all or any portion of the subject property is prohibited"). The deed-restricted row itself says "Other deed-restricted homes, such as the code's workforce units, carry their own recorded terms". No other city deed restriction's text was read.
- Fix: "A home under a Home Base Steamboat deed restriction can't be a short-term rental at all, and other deed-restricted homes carry their own recorded terms (see ...)".

## Full pass over the three closing rows

### `edu-household-occupancy-steamboat-springs`
Every sentence was read against its source.

| Sentence | Source | Holds? |
|---|---|---|
| Household living "the residential use of a dwelling unit by one family, as defined by this CDC" | CDC V7 301.B (line 4781), quoted | Yes |
| Dwelling unit: residence of one family; independent access; living, sleeping, kitchen, sanitary facilities for the occupants' exclusive use | CDC V7 802 | Yes (the "temporary or transient accommodations" exclusion is not needed here) |
| Ordinance 3044 listed as adopted, no date; replaces family "in response to changes in state law" | Combined Amendments item 21; CDC page 246 line 11 (PL20250306 under "Adopted CDC Text Amendments") | Yes; described, attributed, no rule rests on it |
| The two quoted new definitions | Item 21, quoted whole | Yes |
| The old definition (six or fewer; related plus one; two unrelated with children plus one; domestic workers and caretakers excluded) | CDC V7 802 "Family", and item 21's deleted text (identical) | Yes |
| The state bar; home rule cities included; limits only on health and safety or affordable housing guidelines | C.R.S. 29-20-111(3), (4), read whole (HB 24-1007; (2) "mixed statewide and local concern") | Yes |
| "whichever definition is on the books, go by the new one ... no city cap on unrelated adults as such" | 29-20-111(3): the old six-person cap applies only to unrelated people, related people being uncapped, so it is a limit based on familial relationship | Yes |
| STR occupancy figures | 1361 only (12-542, unread) | **m3: drop the figures** |
| Deed-restricted cross-reference | The deed row | Yes |

- Title: right (above).
- Residual: Ordinance 3044's adoption date. **VERIFIED: yes, after m3.**

### `edu-secondary-unit-steamboat-springs`
- The definition, the TND clause and the manufactured home bar: V7 306.D.3, read whole; 3044's wording is attributed.
- L-P in most columns; reviewed as a conditional use when standards aren't met:
  - the Table 300-2 Secondary Unit line has L-P in most columns and one C;
  - 300.D.2 and 300.D.2.a: "When the specific use standards are not met, the use shall be considered and reviewed as a Conditional Use";
  - Ordinance 3053 item 13 rewrites only 300.D.2's purpose clause and keeps that sentence.
- Standards a to g:
  - 650 square feet, excluding stairways and mechanical rooms;
  - one per lot;
  - principal or accessory structure;
  - shared access unless by alley, with consent for a shared common access;
  - the single-family look, with one primary entrance door;
  - "The use of secondary units as short-term rentals is prohibited. Long-term rentals are permitted.";
  - a certificate of occupancy after, or a certificate of inspection before, February 13, 2009.

  All right.
- "Section 306.D.3 sets no rule that the owner live in either home": right; nothing in 306.D.3 or Table 300-2's line does.
- The state ADU paragraph:
  - 29-35-402(21)(a) (a population of 1,000 or more and within an MPO);
  - 403(2)(b), whose two application exceptions are fairly put as "apart from proof of residence when applying";
  - 403(3)(g).

  All right. Because the short-term rental point rests on (3)(g), it holds whether or not the city is a subject jurisdiction.
- Penalties:
  - 101.A ("Each day ... separate offense"; "may be taken against a specific property owner, tenant, or user of the property where the violation is alleged to occur") quoted right;
  - 101.C.4 (revoke after a hearing), C.3 (certificate of occupancy), C.2 (permit), C.8 (injunction), C.7 and 101.H.1 (Municipal Court, Chapter 1, 1-15);
  - 13-10-113(1)(a), (b) and 13-10-103 right;
  - "is a court of record" is attributed to the Municipal Court page, as in VERIFIED rows elsewhere.

  But see m4.
- Residual: 3044's date; 1-15 and the charter; MPO status (holds either way). **VERIFIED: yes, after m4.**

### `edu-deed-restricted-homes-steamboat-springs`
- **Opening paragraph:** the FAQ (sole primary residence, 10 of 12 months, qualified employee household; the control sentence), attributed.
- **Three years:** form 2.B ("For a period of three (3) years following the date of acquisition of the subject property by an owner other than a qualified employer ... only by the owner's personal occupancy"). "buys" stands in for "acquisition", which is the usual case; acceptable. The FAQ's "leasing is not permitted" and the SCRA line are attributed.
- **Leasing after that:** form 2.C and 2.G, quoted whole where quoted ("may not rent or lease all or any portion ... without the prior written approval of the city, or its assign"; the income-producing bar with "except as otherwise provided in this subsection"; the maximum term; the signed lease before occupancy stating term and rent; the rent cap quoted whole; the other leasing conditions). The FAQ's $150, alternative supplement, 24 months, renewal (Walkthrough), approval list and roommates are attributed.
- **Employer-owned:** 2.D, in outline (the "lesser of" cap and the employment safeguards aren't stated); acceptable as an outline.
- **No STR:** form 2.I quoted; 5.C (immediate cure, cancellation of reservations, the city may require payment as a condition of cure) and 7.B (amounts "shall be paid to the city for actual damages"), so "owed to the city" is right; 7.A ($300 a day "after having failed to timely cure", plus costs and equitable remedies); Guidelines 7.3. All right.
- **Inspection:** 5.A (reasonable cause; 8 to 5, Monday to Friday; 24 hours' written notice to owner and occupants; posting on the door for occupants; "This agreement shall constitute permission to enter"). All right.
- **Yearly certification:** 2.J ("Failure to submit ... on time shall constitute a default"). Right.
- **The price-capped form:** a word diff of the same span shows wording and lettering changes only ("If" for "In the event", "may" for "shall" in the employer-owned rent sentence, J for I and K for J, one added H). The substance is the same, as round 1 found.
- **Rent control paragraph:** 38-12-301(1) to (3) and (5), read whole, stated right. The FAQ's termination sentence is attributed.
- **Dating, and whether the file-name date is enough.** Yes, for these reasons:
  1. The forms are blank program agreements the row describes, not code. There is no later ordinance to miss, and the row tells the landlord that the recorded restriction on the home controls.
  2. The date isn't only the file name. The PDFs were created June 16, 2026, the day the FAQ gives as the program's launch ("When does the program launch? June 16, 2026"). The Walkthrough was created the same morning. The Housing page lists the forms as the program's current Deed Restriction Agreements and gives the Guidelines "adopted February 3, 2026".
  3. The FAQ (PDF October 5, 2026; content-dated to 2026) states the same terms independently: three years, approval, the rent cap basis, no STRs with immediate cure and disgorgement, inspection on reasonable cause with 24 hours' notice from 8 to 5, $300 a day, yearly recertification. So a stale form would show as a conflict, and none does.
  4. The city's own caution (m5) is now carried in the body.

  This follows Evans' round 3, which accepted content-dated city documents and PDF metadata for facts the row attributes.
- Residual: the Administrative Procedures (not posted), and each home's recorded restriction. **VERIFIED: yes, after m5** (m5 is the city's caution, not a rule change; Claude Code may also close the row without it, but it should be applied).

## Spot-check: five high-stakes rules, each quoted against its source
1. **STR license required** (STR row). Licensing page (1360 line 3): "Per Section 12-571(d) of the Steamboat Springs Revised Municipal Code, it shall be unlawful to advertise, offer, provide, or operate a short-term rental (STR), hosted short-term rental, or temporary short-term rental in the City of Steamboat Springs without first obtaining a license." The row's quote matches. The CDC 238.D.1 corroborates (all three types "are subject to the Short-Term Rental License regulations set forth in Article IX, Chapter 12"). Code text unread (item 58).
2. **Zone C** (STR row). 1361 line 18: "Zone C: Prohibited - New STRs are prohibited in Zone C." CDC V7 238.D.4: "a. Short-term rentals are prohibited." and "b. Hosted short-term rentals are allowed as a Limited Use ... c. Temporary short-term rentals are allowed as a Limited Use". The row matches; the LNC and VHR routes are the FAQ's, as the row says.
3. **Secondary unit STR ban** (secondary unit row). CDC V7 306.D.3.f: "The use of secondary units as short-term rentals is prohibited. Long-term rentals are permitted." The row quotes it exactly. C.R.S. 29-35-403(3)(g) keeps it: "Nothing in this section prevents a subject jurisdiction or other local government from: ... (g) Enacting or applying a local law concerning the short-term rental of an accessory dwelling unit or any other dwelling on the same lot as an accessory dwelling unit".
4. **Leasing a Home Base home only with approval, at capped rent** (deed row). Form 2.G: "an owner that is not a qualified employer may not rent or lease all or any portion of the subject property without the prior written approval of the city, or its assign"; "Monthly rent shall not exceed the owner's actual monthly housing costs, including mortgage principal and interest payments, property taxes, property insurance, condominium or homeowners' association assessments, and utilities remaining in the owner's name, together with such additional amount as may be established and amended from time to time in the administrative procedures". The row quotes both exactly. 2.B's three-year owner occupancy comes first.
5. **No occupancy cap by relationship** (household row). C.R.S. 29-20-111(3): "A local government shall not limit the number of people who may live together in a single dwelling based on familial relationship. Local governments retain the authority to implement residential occupancy limits based only on: (a) Demonstrated health and safety standards, such as international building code standards, fire code regulations, or Colorado department of public health and environment wastewater and water quality standards; or (b) Local, state, federal, or political subdivision affordable housing program guidelines." (4): "'local government' means a home rule or statutory city ...". The row matches.

All five match.

## Lighter pass over the other seven rows
- **Short-term rentals:** m6 only.
  - The exemption, the abandonment and Ordinance 3015 sentences, $350, the 30-minute night response and the parking and snow plan are as round 2 found them.
  - 302.E.4's definition is right.
- **Lodging taxes:** no finding.
  - The rates and combined totals match 119 lines 11 to 19.
  - The home exchange sentence matches QID 217.
  - The handout's non-binding note is kept.
- **Bear trash and recycling:** m1 and m2.
  - Every quote matches 502 and the FAQ.
  - The FAQ answers the row uses (6:00 a.m. set-out, same-day removal, garage, liability, seven days, 72 hours, fines, bird feeders) were written for the 2020 ordinance: "The new ordinance went into effect on May 10, 2020", with haulers phasing in through 2023. Ordinance 2899 (March 2023) later amended chapter 19. The code read must confirm 2899 kept them. This is noted in the row by the script, not a text change.
- **Sidewalk snow:** no finding. The sidewalk, storage, five-foot and windrow sentences match 164 lines 21 to 28.
- **Winter parking:** no finding.
  - The hours match 311 lines 34 to 40.
  - "There is no parking in any alley" and the ticket and tow sentence match line 3.
  - The clause sentence is right.
- **Watering:** no finding (quotes match; round 2's note on "mandatory year-round" stands).
- **Fire pits:** no finding (quotes match; the cautious course is marked as such).

## What the code read (needs-taylor item 58) must confirm for the seven
- **Short-term rentals:**
  - chapter 12, article IX:
    - 12-542 (the operating rules as 1361 prints them, including the one-hour response and the occupancy formula);
    - 12-543 (camping, advertising, the exemption clause);
    - 12-571 (the license requirement and (d)'s Zone A exemption);
    - 12-574 (the Zone B and C eligibility routes, lottery, waiting list);
    - 12-576 as Ordinance 3015 amended it (renewal only after STR use);
    - the license fee and penalty sections;
  - CDC 103 (the LNC 12-month abandonment rule; Ordinance 3053 item 3 amends 103.A.1's purpose).
- **Lodging taxes:** chapter 22:
  - the definitions (whether a stay of 30 days or more is outside the 9% STR tax);
  - the sales and accommodations tax exemptions;
  - the license duty;
  - due dates, the 10% or $15 penalty and 1% interest;
  - home exchanges.
- **Bear trash and recycling:** chapter 19 as Ordinance 2899 left it:
  - 19-101 to 19-105 (who is liable, the 6 a.m. and same-day rules, seven days, 72 hours, bird feeders);
  - 19-29(a)(1) (who is a commercial waste customer; the 50 percent rule; the waiver);
  - 2899's adoption date and the penalty schedule.
- **Sidewalk snow:** 20-5 and 15-6(7) (the same-day duty, who is liable, snow storage) and the penalty.
- **Winter parking:** the parking sections (seasonal hours, alleys, towing); the page names none.
- **Watering:** the 2020 watering ordinance (number and text, if codified) and the drought stage provisions; who is cited and the penalty.
- **Fire pits:** the 2021 International Fire Code adoption (Ordinance 2939) and its local amendments (recreational fires, permits, open burning in city limits), and whatever sets fire restriction stages.
- **Every penalty paragraph:** section 1-15 and the charter.

## Log notes (not in the script)
- The drafting section's "Proposed flags ... none" should point to m2's flag on `edu-no-recycling-notice-rule-co` (first sentence), proposed in round 3.
- Item 58's list should say that the bear FAQ predates Ordinance 2899 (above).
- The Housing page (1535) gives the Affordable Housing Guidelines' adoption date (February 3, 2026). The drafting section's "Code currency" can add it beside the file-name date.

## Rule 80: passages for Claude Code's read
- **Household row (m3):** the last paragraph's first clause, against 1361 line 28. The figures are removed, so the read checks that the cross-reference still reads right.
- **Secondary unit row (m4):** the penalty paragraph's parenthesis, against `txt/doc-40759.txt` 101.H.1 (line 633).
- **Deed-restricted row (m5):**
  - the new parenthesis in "The city's posted deed restriction forms ...", against `txt/1535__Housing.txt` (the "Note: The above program documents ..." line);
  - the notes' "'adopted February 3, 2026' per the Housing page", against line 14 there;
  - the new Housing page citation line;
  - the Guidelines line's note.
- **Bear trash row (m1, m2):** the screening sentence, against `txt/doc-40759.txt` 408.D.3.b (lines 7421 to 7428); citation line 3659's note; the flag text in the notes.
- **STR row (m6):** the deed sentence, against `txt/doc-42231.txt` 2.I and the deed row's "Other deed-restricted homes ..." sentence.
- **All 10 rows:** the "Check round 3" notes sentence, which replaces "Round 3 (at most), rule 80 reads and the place spot-check to follow."

## Apply script
`/tmp/claude-1000/s/073765674145/scratchpad/ss3/tools/apply-steamboat-springs-r3.py` (SHA-256 f970eaf5e4475143cbd0172d35c7a18470e2e58cce0bae9df496dd95933ebe4a)

- **Usage:** `python3 -I /tmp/claude-1000/s/073765674145/scratchpad/ss3/tools/apply-steamboat-springs-r3.py [--dry-run] [--dir LOCAL_DIR]`. The default `--dir` is the live `lease-clause-library/local`; `--dir` is only for testing on a scratch copy. Any other argument is refused.
- **What it edits:**
  - 16 field edits in the 10 rows: 5 bodies and 11 notes, the deed row's notes twice. Only bodyText and notes, by id; never status or last_checked.
  - 2 citation-line note edits (the bear row's 408 line, the deed row's Guidelines line).
  - 1 inserted citation line (the Housing page, after the Guidelines line).
- **Safeguards:**
  - Each old text must occur exactly once in its parsed field and exactly once, CSV-escaped, in the raw record.
  - Each edited record must re-parse to the same fields apart from the one edited.
  - An insert is refused if the line already exists, or if its anchor isn't found exactly once.
  - It refuses a CR in the clauses file and any LF without CR in the citations file, and keeps both line endings.
- **Tested on a scratch tree** (the five CO local CSVs plus `check-local.py`):
  - the dry run left both files byte-identical;
  - the real run changed 15 cells, all in `-steamboat-springs` rows (bodyText and notes only), with row order and count unchanged;
  - the citations file went from 3,688 to 3,689 CRLF lines, and the diff touches only lines 3634, 3635 (new) and 3660 (was 3659);
  - the citations file still ends in CRLF, and the clauses file has no CR;
  - `check-local.py`: OK;
  - the quote check after the fixes: 64 of 64.
- **Refusals and live check:**
  - a second run refuses ("old text found 0 times") and writes nothing;
  - `--bogus` is refused;
  - a `--dry-run` against the live files passes.
