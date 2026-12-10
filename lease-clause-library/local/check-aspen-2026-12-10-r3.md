# [Local law] Aspen city (GEOID 0803620, Pitkin County, home rule): independent check, round 3 of 3 (2026-12-10; SOP rule 80)

Checker: a fresh Claude Code agent that didn't draft the rows or run rounds 1 and 2. Read-only on the repo apart from this report. Nothing was fetched from the web. Status and last_checked are not touched.

## Result
- **Findings: 0 serious, 0 minor. The round is clean:** no finding changes what a row tells a landlord. Check rounds close.
- **Round 2's edits all hold** (checked below against the sources, not against round 2's report).
- **Can be VERIFIED now: yes, both.**
  - `edu-short-term-rental-aspen`: yes. Every rule rests on Ordinance No. 9, Series of 2022 (signed, adopted June 28, 2022, read whole), the STR Program Guidelines dated 11/06/26, the charter's dated certificates or statutes read whole. The statements resting only on undated material are attributed and carry no rule the row depends on.
  - `edu-deed-restricted-homes-aspen`: yes. Every sentence rests on APCHA's 2026 Regulations (effective April 16, 2026), the dated Guidelines, or 38-12-301 and 29-20-104(1)(e.5), (e.7) read whole. Nothing rests on an undated page.
  - When setting them VERIFIED, Claude Code replaces each row's closing notes sentence "Check round 3 (at most) pending, then rule 80 reads and the place spot-check." There is no script, since nothing else changes.
- **The other seven** wait on needs-taylor item 62. Nothing new was found in them. What the code read must confirm for each is listed below.
- **No apply script.** There are no fixes. `check-local.py` was run read-only on the live files: OK.

## What was read
- `docs/local-law.md` (the routine and the "before a place goes live" test).
- The decision log's three Aspen sections: drafting, round 1 applied, round 2 applied.
- Rounds 1 and 2's reports, and needs-taylor item 62.
- **The 9 `-aspen` rows**, found by id (LF; all LANDLORD_EDUCATION, NEEDS_REVIEW, inactive, ADDS, 0803620), and the citation lines of the two closing rows (11 for short-term rentals, 5 for deed-restricted homes; CRLF).
- **Pitkin County rows:**
  - `edu-deed-restricted-rentals-pitkin-county` (VERIFIED), whole;
  - `edu-short-term-rental-pitkin-county`.
- **Glenwood Springs, for the closing test:** the round 3 report and log section. Every rule rests on code printed whole in a dated city document, the city's own dated ordinance, form or handout, or a statute read whole. Attributed statements no rule depends on may rest on an undated page.
- **Fort Morgan:** the round 3 log section.
- **Corpus (`~/local-corpus-build/CO/aspen/txt/`), read afresh:**
  - Ordinance No. 9, Series of 2022 (dc-11029): read whole, from the recitals through the signatures. It covers Sections 1 to 4, 26.104.100 and 26.530.010 to .080.
  - STR Program Guidelines (dc-8863, "11/06/26" on the cover). Passages read:
    - Governing Law and the definitions;
    - STR-LE, including the lodge-unit alternative;
    - the STR-OO proof of residence;
    - STR-T whole;
    - Section 3's in-unit documents;
    - occupancy;
    - neighborhood notice;
    - non-transferability and its death and divorce exemptions;
    - the waitlist reply;
    - the tax filing (minimum rental) requirement;
    - advertising and inspections;
    - permit abandonment and revocation;
    - penalties;
    - the business license;
    - renewal.
  - The Short-term Rentals page (1407).
  - The Self-Inspection Checklists and Affidavit (dc-14603), whole.
  - The Home Rule Charter (dc-245): 7.2(a), the prefatory synopsis, and the last page (the convention's certificate, notary, City Clerk's certificate).
  - The Courtroom Procedures advisement (dc-672), whole.
  - APCHA's 2026 Regulations (apcha-regs-dc-2267):
    - Part I sections 2 and 3;
    - III.1.D.1 and 2;
    - every ADU mention;
    - VII definitions 1 and 67;
    - Table III for 2026 and 2027, with its notes.
  - **For item 1 and the lighter pass:**
    - Title 12 (dc-671): 12.04 whole and 12.08.010 to .060;
    - the Organic Waste page (359) and FAQ (dc-15245);
    - the Drought Watch page (1157) and the Stage 3 transcription;
    - the non-discrimination page (1701);
    - the Contractor Licensing page (202);
    - the Lodging and Short Term Rental Taxes page (1427);
    - the Snow Maintenance page (1338);
    - the Building IQ page (1547).
- **Statutes (2026 C.R.S., `_state/statutes/`), read whole:**
  - 13-10-103;
  - 13-10-113 (including the 2026 amendment to (1.5) by HB 26-1134, whose text the row states correctly);
  - 38-12-301;
  - 29-20-104(1) through (e.7)(I).
- **Library clause:** `no-sublet-assign` (shared.csv). The row describes it correctly.

## Quotes and near-misses
- **Tool:** `as3/tools/q3.py` (`python3 -I`). It compares lowercase alphanumerics, split at ellipses, against every file in `txt/` and `ocr/` plus C.R.S. titles 13, 29, 31 and 38, and names the file each quote is found in.
- **Quotes:** all 43 double-quoted passages in the 9 titles and bodies were found, each in the source the row names. Examples:
  - the STR definition and the permit quotes in dc-11029;
  - "Long-term rentals of 30 or more days ..." in 1407;
  - "A tenant in an Accessory Dwelling Unit (ADU) located in Aspen ..." and "as defined by the City of Aspen" in apcha-regs;
  - the charter and advisement quotes in dc-245 and dc-672.
- **Planted near-miss negatives, 21, all absent:**
  - "within 21 calendar days of the closure";
  - "within thirty (30) days of the date of property ownership transfer";
  - "STR-T permits expire 60 days";
  - "three occupants per bedroom";
  - "within one (1) hour in an emergency";
  - "R-6: 18 permits";
  - "more than twenty percent (20%) of the partnership";
  - "fine of no less than two-hundred fifty dollars";
  - "within seven (7) days of the date of the decision to revoke";
  - "Accessory Dwelling Unit (ADU) located in Pitkin County";
  - "least restrictive document will prevail";
  - "the regulations prevail";
  - "Studio $673";
  - "for a period of less than 31 days";
  - "held Tuesday, June 9, 1970";
  - "fine of $2,500.00, one year in jail";
  - "not to exceed three hundred sixty-five days";
  - "amount that exceeds five hundred dollars";
  - "Application fees are refundable";
  - "STR-OO are limited to 180";
  - "after a household change".
- **Controls, 8, all found:**
  - "48 hours' notice";
  - "fourteen (14) days to respond";
  - "most restrictive document will prevail";
  - "STR-LE permits are exempt from this provision";
  - the 2027 Table III studio row ($637);
  - "held Tuesday, June 16, 1970";
  - "may be extended at the direction of the Community Development Director";
  - "or violations of the requirements of this section".

## 1. What round 2 changed, checked fresh

**Charter (m1): holds.**
- The charter's last page, after the convention's certificate and the May 14, 1970 notary block, reads: "I hereby certify that the above and foregoing document is the Charter adopted at the Special Election for the City of Aspen, Colorado, held Tuesday, June 16, 1970, and duly filed by me with the Secretary of State of the State of Colorado." It is signed by the City Clerk.
- The penalty paragraphs say "adopted at the city's special election of June 16, 1970". The STR row's notes and citation line 3948 say the same.
- 7.2(a) is quoted correctly, and so is the synopsis's "in conformity with Article XX".

**Guidelines and 26.530.050(D): holds.**
- 050(D) says: "The City Council hereby adopts the Short-term Rental Program Guidelines ... The Guidelines may be updated, amended, and expanded from time to time by City Council Resolution."
- The Guidelines' Governing Law says the code controls where they conflict, and "Nothing in these guidelines shall supersede the City of Aspen Municipal Code."
- The row's parenthesis says exactly that, and no longer calls the November 2026 version adopted.

**21 working days, extension (m3): holds.**
- 040(D)(5): "within 21 working days of the closure of the notice period ... may be extended at the direction of the Community Development Director."
- The row says "a time the Director may extend".

**Last revocation ground (m3): holds.**
- 040(D)(10) lists four grounds: "three violations of the requirements of this chapter and applicable Municipal Code standards as described in the STR Program Guidelines, failure to rent the property during the term of the permit, failure to pay STR taxes and fees, or violations of the requirements of this section."
- The row gives all four.

**Self-inspection items (m4): holds.**
- The form's Life Safety Checklist has carbon monoxide detectors, smoke detectors, escape openings, the posted address, a fire extinguisher and "A fire escape plan ... is posted in a clearly visible location". It is submitted "with each STR-C, STR-OO and STR-LE permit application".
- The Guidelines require the checklist with applications (STR-OO, STR-C and STR-T sections) and say applicants must "produce and post a fire escape plan, as noted in the Self-Inspection Checklists and Affidavit".
- The row's sentence is right and correctly credited to the form. "Covers" doesn't claim the list is complete.

**Table III's stricter-governs note (m5): holds.**
- The notes say "If there is a conflict between the Regulations and the deed restriction on the rental property, the most restrictive document will prevail."
- The row keeps both that and Part I 3.B's general rule ("the deed restriction prevails").

**Moved 12.04 sentence (m6): holds.**
- 12.04.100(a): immediate removal and "a minimum fee of twenty-five dollars ($25.00)"; (b): other conditions are tagged, to be corrected "within twenty-four (24) hours".
- 12.04.110: the cost is charged to the premises and the owner or occupant, can be certified to the tax list, or added to the water fee.
- Both reach violations of "this Chapter" (12.04). The sentence now sits in the Trash service bullet and says "A violation of chapter 12.04".

**12.08.060 "knowingly" (m7): holds.** "A. No person shall knowingly leave or store any refuse, food product, pet food, grain or salt in a manner which would constitute a lure attraction or enticement of wildlife." The body has "knowingly".

**Organics attribution (m7): holds.**
- The Organic Waste page: "In February 2023 Aspen City Council adopted an ordinance that prohibits organic material, such as food, from disposal as landfill trash", with the three phases quoted correctly.
- The FAQ: "Failure to separate organic materials from the trash pursuant to Ordinance No. 04 ... may result [in] enforcement actions by the city, including civil and criminal fines and penalties"; "Yes, but these outdoor compost bins will come with the waste hauler service"; "around $80 dollars a month".
- The body attributes each point to the page or the FAQ.

**Watering title (m9): holds.**
- Drought Watch: "There shall be no filling or refilling of single-family residential swimming pools or hot tubs with water furnished by the City. Autofills must be turned off."
- The Stage 3 sheet: "No filling or refilling Single Family Residential pools, hot tubs".
- The title now says "Single-Family Pools or Hot Tubs".

**Discrimination wording (m10): holds.**
- The page lists the pregnancy, parenthood and custody cases under "This ordinance does not apply to prohibit the following".
- "The page also lists, as not prohibited, discrimination on these grounds in:" is exact and no longer excludes the general exceptions.
- All five cases and all five general exceptions match the page.

**Contractor wording (m11): holds.**
- "A rental home may not count as built or remodeled 'for his or her own use'" states no city reading.
- The affidavit's definition and its electrical and plumbing rental exclusion are quoted correctly. The cautious course is unchanged.

**Snow and benchmarking (m8): hold.**
- The shortened sentences carry no research wording.
- "The program's penalties and exemptions are in its code, chapter 8.60" matches the Building IQ page's link to chapter 8.60 and its exemption and extension requests.

## 2. Full pass: the two rows that close

### `edu-short-term-rental-aspen`

**Every sentence was read against its dated source.**

**Opening paragraph:**
- 26.104.100's definition and exclusions;
- 030(A) and 020(B) quoted;
- 030(C) "In zones where STR is not a permitted use, it is a prohibited use";
- the Guidelines: "STR permits are not available for employee, affordable, or other deed or covenant restricted housing";
- APCHA definition 67.

**Permit types:**
- 030(B)(1): STR-C, "not a Lodge use", no night limit, and "Bedrooms, lock-offs, or portions";
- 030(B)(2): STR-OO, with the five kinds of document;
- 050(B): 120 nights "per year from the date of permit issuance";
- 030(B)(3)(a) to (c): STR-LE, with the unified brand and marketing model, one permit and the affidavit;
- the Guidelines: "As an alternative to the STR-LE permit ... Only one STR permit is allowed per unit";
- STR-T: the Guidelines say "within 15 days of the date of property ownership transfer", "expire 90 days from the date of issuance and are not eligible for renewal", and "may not advertise the property or accept any new STR bookings".
- The page's proof of residence sentence is attributed. The dated Guidelines say the same: "Documents must be issued to the proposed permittee and for the address of the STR property."

**Caps:**
- All 14 zones and figures match 030(C)(1) (the OCR "R- 1513" is R-15B, as the page shows), and the six uncapped districts match 030(C)(2).
- 030(C)(3) and (4) match.
- The waitlist conditions match 040(D)(6).
- Section 2's January 1, 2023 sentence matches.
- The 14-day reply is in the Guidelines.

**Who holds the permit:**
- 030(A)(1) quoted;
- the Guidelines' "at least 10%";
- 030(A)(3)'s ten percent stockholders;
- 030(A)(5) non-transferability and the entity transfer rule;
- the Guidelines' death and divorce exemptions.
- The tenant sentence follows from (A)(1).

**Fees:**
- 070: $394 and $394, and $148 a unit;
- 040(D)(2): "Application fees are nonrefundable";
- the Guidelines' "$394/90-day term";
- the $150 business license for the permittee and the QOR: 030(A)(4), 040(C)(1), and the Guidelines' "both permittee and QOR";
- monthly tax filing.

**Applying:**
- 040(B)(1) and (D)(3): notice for new STR-C and STR-OO; renewals and STR-LE exempt;
- (D)(4): HOA letter;
- 030(A)(3): bedrooms at the largest configuration and earlier violations;
- (D)(5) with its extension;
- the form, as above.

**Operating rules:**
- 050(A): occupancy, and occupancy in advertising;
- 030(A)(2): the permit number;
- 050(C)(2): all ten in-unit notices, including "between 6:00 AM and 6:00 PM";
- 040(C)(4) and 060(A): 24 hours, two hours and 24 hours;
- 040(C): the QOR area, the business license and the permittee's liability;
- 040(B)(2): 48 hours.

**Long-term lease:**
- (D)(7) to (9), with (D)(8) quoted;
- the page's 30-day sentence, which the dated Guidelines repeat ("Long-term rentals of thirty (30) days or more at a time do not satisfy the tax filing (minimum rental) requirement");
- STR-LE exempt from the tax-filing abandonment: the Guidelines, "STR-LE permits are exempt from this provision", under that rule, and (D)(9) for the abandonment provision;
- construction and act of nature (Guidelines);
- (D)(10);
- reissue to the next applicant or the waitlist, and a new application with a new notice (Guidelines, Tax Filing and renewal sections).

**Enforcement:** 060(B): three notices in the "one (1) year permit cycle", appeal within 14 days, the third conviction, a first offense "no less than five-hundred dollars ($500)", each day a separate offense, the City Attorney and an especially damaged owner, and liens.

**Subletting paragraph:** `no-sublet-assign` bars renting "through any short-term rental program such as Airbnb, VRBO, or similar service". It matches.

**Penalty paragraph:**
- the charter as in item 1;
- the advisement's two sentences, word for word;
- 13-10-113(1)(a): 364 days or $2,650;
- (1)(b): inflation adjustment each January 1 from 2014;
- (1.5): no jail and at most $300 in a court not of record;
- 13-10-103: home rule supersession, except (1.5).
- The Guidelines (dated) give the same $2,650 and one year as the undated advisement.

**Undated material:**
- the renewal window (in parentheses, attributed to the page);
- the page's proof of residence sentence (also in the dated Guidelines);
- the form's checklist items (the form is undated; the Guidelines, which are dated, require it).
- Each is attributed, and no rule in the row depends on one alone.

**Code currency.** The dated Guidelines repeat the 2022 ordinance's caps, fees, occupancy, notice, inspection, response times, abandonment and revocation grounds, and $500 first offense, and say the code controls. So the row doesn't rest on a possibly superseded 2022 text alone. The current 26.530 on Municode is a recheck item (item 62), not a blocker.

### `edu-deed-restricted-homes-aspen`

**Opening:**
- Part I 2.A: "multi-jurisdictional housing authority created by intergovernmental agreement between the City of Aspen ... and Pitkin County";
- 3.B: "Every unit in the APCHA inventory is governed by these Regulations and the applicable deed restrictions. Where there is a conflict ... the deed restriction prevails";
- "effective 04/16/2026".
- The pointer list matches what the VERIFIED Pitkin County row covers:
  - qualified tenants;
  - lease copies before occupancy and within 30 days;
  - household changes;
  - subleasing;
  - requalification notice;
  - the 45-day vacancy;
  - upkeep;
  - rent caps with the six-month rule;
  - the costs tenants can't be charged;
  - inspections;
  - fines.

**ADUs:**
- III.1.D.1(a): "A tenant in an Accessory Dwelling Unit (ADU) located in Aspen or a Caretaker Dwelling Unit (CDU) located in Pitkin County must be approved by APCHA according to the Qualification Requirements prior to occupancy". The ellipsis drops only the CDU clause.
- (b): the owner chooses "from among APCHA-Qualified Tenants".
- (c): "a copy of the signed lease prior to occupancy".
- Definition 1 points to "City of Aspen Land Use Code, Chapter 26.520.070".
- No other ADU passage in the Regulations limits the rule (every "ADU" and "Accessory Dwelling" mention was read), so the cautious course stands.

**Short stays:**
- Definition 67: "A short-term rental (STR) as defined by the City of Aspen is not allowed in a deed restricted regardless of location", less than 30 days;
- the Guidelines' no-permit sentence.

**Rent caps:**
- 2027 Table III: $637 (Category 1 studio, the lowest figure) to $3,797 (RO, SF detached, the highest);
- 2026: $618 to $3,686;
- the "most restrictive" note.

**Rent control paragraph:**
- 38-12-301(2)(a) and (b): the voluntary agreement, and the deed restriction placed under one;
- 29-20-104(1)(e.5): the choice of options and one or more alternatives to building on site; never existing units;
- (e.7): "has taken one or more of the following actions" before enacting;
- 38-12-301(5): "any state agency, county, or municipality ... through a housing authority or similar agency".
- The paragraph is the Pitkin row's VERIFIED wording with "the county" made general, and states each part correctly.

**Nothing rests on an undated page.** 26.470 and 26.520 stay a lead.

## 3. Spot-check: five high-stakes rules, quoted against their sources
1. **A permit is needed to rent short-term** (STR row). 26.530.030(A): "Any property rented as an STR shall require a permit to operate." 26.530.020(B): "It shall be unlawful for any person, whether a principal or agent ... to lease or operate an STR without first obtaining an STR permit". **Matches.**
2. **A long-term lease can cost the permit** (STR row). 26.530.040(D)(8): "STRs must be occupied by a short-term renter a minimum of once per year, as shown in tax filings to be eligible for renewal. Permits with one year of zero tax filings from the date of permit issuance or renewal will be considered abandoned". The Guidelines (11/06/26): "Long-term rentals of thirty (30) days or more at a time do not satisfy the tax filing (minimum rental) requirement." **Matches.**
3. **Only an owner can hold the permit** (STR row, the tenant sentence and the subletting course). 26.530.030(A)(1): "Permits shall only be issued in the name of one natural person who has an ownership interest in the property for which the permit is issued". The Guidelines: "A permittee must have at least 10% ownership interest in the STR property." **Matches.**
4. **APCHA approval of an Aspen ADU tenant before occupancy, and the lease copy** (deed row). APCHA Regulations 2026, III.1.D.1(a) and (c), as quoted above. **Matches.**
5. **No short-term rental of a deed-restricted unit; the 2027 caps and the stricter-governs note** (deed row). Definition 67 as quoted. Table III (Effective January 1, 2027): "Studio $637" (Category 1) and "SF Detached ... 3,797" (RO). The note: "the most restrictive document will prevail." **Matches.**

Also read for the penalty paragraph in both senses: 13-10-113(1.5), "A municipal court shall not sentence to incarceration a person convicted of violating a municipal ordinance in a municipal court that is not of record or fine the person in an amount that exceeds three hundred dollars", which 13-10-103 lists among the parts a home rule city can't supersede. **Matches.**

## 4. Lighter pass: the other seven rows
Nothing earlier rounds missed was found. Facts rechecked:
- **Lodging:**
  - the two 1.00 percent taxes (Ordinances 45-2000, 31-2010) and the 5 and 10 percent STR tax (Resolution 106-2022, stays from May 1, 2023);
  - the 12.35, 17.35 and 22.35 percent totals;
  - the RETT exemption J wording.
- **Trash:**
  - 12.04.020 to .080 and .100 to .110 read whole;
  - 12.08.010(4) and (6) (90 and 60 minutes, metal);
  - 12.08.020, .030(A) and (B), .040(A) to (C), .060.
- **Snow:** the three-hour sentence, the five-foot storage area, 72 hours.
- **Watering:** the 21 days for new turf (25.28.020's exceptions as the page gives them); Resolution #061; every figure in both fine tables against the transcription.
- **Discrimination:** every protected group, both exception lists, the 14 and 30 days, and the penalty sentence.
- **Contractor:** the $450 and $142 classes, and the insurance figures.
- **Benchmarking:** April 12, 2022, Ordinance No. 05; exemption and extension requests.

**What the code read must confirm (needs-taylor item 62):**

| Row | The code read must confirm |
|---|---|
| `edu-lodging-tax-aspen` | 23.50 and 23.54: which stays the two lodging taxes and the STR tax reach, and whether a stay of 30 days or more is exempt. 14.08.040 (and 23.32.020, 23.44.020): whether leasing a home 30 days or more is "doing business" needing the license, and the license tiers and exemptions. The rates (undated pages) against the code or Resolution 106-2022. |
| `edu-wildlife-trash-aspen` | The current Title 12. 12.05 (Ordinance No. 04, Series of 2023): the organics ban, its phases, who is liable and whether multifamily owners must provide containers. 12.04, 12.06 and 12.08: that the 2013 printing's text the row quotes is unchanged, above all 12.04.060's 5 p.m., 12.08.040(B)'s 6 a.m. to 7 p.m., and 12.06.050(A) (on which the proposed flag rests). Then the flag on `edu-no-recycling-notice-rule-co` can be decided. |
| `edu-sidewalk-snow-aspen` | The code section behind the Snow Maintenance page: the three-hour rule (and whether "after daybreak" starts the three hours), who is responsible (owner, resident or both), the snow-storage rule and the penalty. 24.04.050 for the $50 parking fine. |
| `edu-watering-schedule-aspen` | Chapter 25.28 (025, 030, 050): the stage restrictions, the 21-day and planting-day exceptions, who is cited. The May 12, 2026 declaration. Resolution #061, Series of 2026 (temporary rates; item 62 names the May 12 action but not this resolution, which is worth adding). Whether Stage 3 still applies at the time of the read. |
| `edu-housing-discrimination-aspen` | The 2024 ordinance or codified chapter 15.04: the protected groups, both exception lists, the enforcement steps, and the penalty (and whether the court schedule's $300 and 90 days under 15.04.570 is outdated). |
| `edu-contractor-license-aspen` | Chapter 8.12 or Ordinance No. 1, Series of 2023 whole: the owner-builder definition, two versus three years, whether a rental can be "his or her own use", and the license classes and fees. |
| `edu-energy-benchmarking-aspen` | Chapter 8.60 or Ordinance No. 05, Series of 2022: covered sizes, the June 1 deadline, exemptions, extensions and penalties. |

**Rechecks for the two closing rows (item 62 already lists them):** 26.530 as amended, and the action behind STR-T; 26.104.100; 26.470 and 26.520 (whether city code adds ADU leasing rules); 1.04.080.

## Observations, no change
- **STR-T's other conditions.** The Guidelines also require STR-T applicants to file the HOA affidavit, the self-inspection checklist, a reservations affidavit and proof of transfer; to give a 15-day neighborhood notice (posted, not mailed); and to name a local QOR if the owner lives outside the Roaring Fork Valley. The row doesn't claim to list them all, and nothing it says is wrong. A landlord buying a property with bookings is pointed to the Guidelines by the attribution.
- **Business license for STR-T.** The Guidelines list STR-T's license as "$150", not "/year". The row's "$150 a year for each unit" is right for the permits that renew; STR-T doesn't renew.
- **The page's "Per Chapter 26.530.030"** for the tax-filing rule. The ordinance puts it at 26.530.040(D)(8), as the row cites.
- **Notes.** The STR row's notes keep round 1's charter account inside the round 1 summary, followed by its correction. It is notes only, and accurate as history.

## Rule 80: passages for Claude Code to read
No row changes, so there are no edited passages to read. Before setting the two rows VERIFIED, read these against the rows as they stand:
- **dc-245:** the City Clerk's certificate (last page), against "adopted at the city's special election of June 16, 1970".
- **dc-11029:** 26.530.040(D)(8) and 26.530.030(A)(1), against the STR row's long-term lease and "who holds" bullets.
- **apcha-regs-dc-2267:** III.1.D.1, and Table III's 2027 table and note, against the deed row's ADU and rent caps bullets.

## Apply script
None. There are no fixes. `check-local.py`: OK on the live files (read-only run). Scratch was deleted; `as3/tools/q3.py` is kept.
