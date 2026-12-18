# Woodland Park city (GEOID 0886090): independent check, round 1 (2026-12-18)

Scope: the 16 Woodland Park rows in `local-clauses-CO.csv` (lines 10537 to 10733; all LANDLORD_EDUCATION, NEEDS_REVIEW, inactive, ADDS) and their 75 lines in `citations-local-CO.csv` (lines 5465 to 5539, all READ). I read the two drafting sections of the decision log: "Woodland Park city: drafting (2026-12-14)" and "Woodland Park city: Municode read in Taylor's local Chrome; rows added and filled in (2026-12-18)". I did not draft these rows. I read them against:

- the city's pages, forms, UDC chapters and ordinances (`~/local-corpus-build/CO/woodland-park/txt/`, `ocr/`, `raw/`);
- the page images (`derived/img/udc4-06.png`, `view/res919-fees2.png`, `view/res919-p2.png`, which I viewed myself);
- the 24 Chrome files (`chrome/`, with `SOURCES.txt` and `fetch-log.tsv`);
- the DOR rate workbook (sheet XML, read by me) and the DR 1003 transcript (`~/local-corpus-build/CO/county-lodging-2026-12-02/`);
- the saved 2026 C.R.S. (`~/local-corpus-build/CO/_state/statutes/`, titles 29, 30, 31, 38, 39);
- the parent rows (through `library.py join`), and Monument's VERIFIED water row for the utility-shutoff wording.

I edited no row and made no web or browser request.

**Result: 1 serious and 12 minor findings.** The round isn't clean.

- **The serious finding (S1)** is in the ADU row. It leaves out the UDC's "functional ADU" rule. Under that rule, a basement or garage suite with its own entrance, sleeping area, bathroom and kitchen is presumed to be an ADU, whatever the owner calls it. That brings in the owner-occupancy rule and the four-person cap for any landlord who leases such a home.
- **Quotes:** all exact (158 passages, 0 misses). No body states cut-off or unread code as read.
- **Clean rows:** snow, water restrictions, nuisance, weeds, trees and noise.
- **Closing:** every row can close after its fixes and a clean round 2, and none needs a new Chrome read.

## Integrity

- **Hashes.** All 86 files `SOURCES.txt` lists match (`sha256sum -c`: 62 `raw/` and 24 `chrome/`, 0 bad).
- **Cut and excerpt files, confirmed on the files:**
  - **Chapter 3.08** stops inside 3.08.050(C)(5), as its header says. The transcribed file holds only 3.08.050(C)(8) to (10), with its regulation, and 3.08.080. No body quotes the transcription: (C)(10)'s regulation is only paraphrased, and the paraphrase matches it.
  - **Excerpts:** Title 10, Title 12 and Chapter 9.01 are marked excerpts. No row states anything outside them.
  - **Unread parts of 3.08:** 3.08.050(C)(6), (7) and 3.08.060 are unread. The sales tax row rests its "under 30 days" reach on the 3.08.040 definition and 3.38.010(A). That is safe for what the row says (see question 1 below).
- **Fetch log.** 28 CHROME lines: 24 saved, and 4 table-of-contents loads plus Chapter 3.04 not saved. This matches the record.
- **Quote check (my own, `scratchpad/wpqc/qc.py`, `python3 -I`):**
  - **Method:** I checked every double-quoted passage in the 16 titles and bodies, paired in order, split at ellipses and normalized for quote marks, dashes and `[LINK]` tokens. I searched for each against `chrome/` (the transcription excluded), `txt/`, `ocr/` and C.R.S. titles 29, 30, 31, 38 and 39.
  - **Result:** 158 passages, 0 misses. Each passage was found in the source the row names. The drafter's count of 266 used a different pairing, and the difference doesn't matter.
  - **Near-misses:** I planted 16, kept outside the corpus. All 16 were absent:
    - more than four dogs
    - a 3.00 percent rate "levied"
    - a fifty-dollar deposit
    - a fifteen percent weed surcharge
    - five persons in an ADU
    - June 15th for Douglas-fir
    - alarms off within thirty minutes
    - fires 20 feet from a vehicle
    - forty-eight hours' inspection notice
    - primary-resident STRs "permitted only in"
    - landlord "solely liable"
    - trash removed "twice each week"
    - a nuisance vehicle left forty-eight hours
    - "water and sewer shall be a lien"
    - new lawns "permitted"
    - snow transferred "onto any private property"
  - **True control:** found ("no more than four (4) persons in an ADU, whether or not related").
- **`check-local.py`:** `check-local: OK`.
- **DOR and DR 1003:**
  - **Workbook:** the two Woodland Park lines are confirmed in sheets 1 and 2. They are 430026 TELLER, 8.4 (State 2.9, County 1, City 3, HSD 1.5), and 040097 EL PASO, 8.13 (State 2.9, County 1.23, City 3, RTA 1). The "770" column is a real cell value in these rows.
  - **The district's name:** "Ute Pass Regional Health Service District" is the workbook's own name for the district (the "UNINCORPORATED (IN UTE PASS REGIONAL HSD IN TELLER)" line).
  - **DR 1003:** Teller County is not among the 37 county lodging districts.
- **Statutes read:**
  - 29-20-111(3), (4)
  - 29-35-402 and 403, whole
  - 30-11-107.5(1)
  - 31-15-401(1)(c)
  - 38-12-103(1)(b)
  - 38-12-510(1)
- **Parents and topics.** All 16 parent rows exist, are active and are tagged CO. Each row's topic_key matches its parent's, with one exception: the outdoor fire row (topic `fire-safety-grilling`, parent `edu-fire-code-standard-co`, whose topic is `fire-code-standard`). That pairing is the established one (20 VERIFIED local rows use it), so I make no finding. No row says a state row is untrue, so no flag is needed.
- **Research notes in bodyText.** I searched all 16 titles and bodies for 28 note words: "not read", "unread", "corpus", "LEAD", "Chrome", "excerpt", "transcri", "struck", "written in", "typed", "as numbered", "older", "silent", "doesn't say" and others. Only "Municode" in the standard code sentence is clean. The rest:
  - **Sourcing remarks, to move to notes** (m1, m2, m3):
    - "as numbered on Municode" (sales tax)
    - Resolution 919's "typed $167.00 struck through and $100 written in" (STR)
    - an "older figure" claim (sales tax)
  - **A statement of silence** (m4): the ADU row's "the city's pages and the Unified Development Code don't say whether Woodland Park is within one".

## Answers to the drafting record's questions

### Drafting, 2026-12-14

1. **Row 1:**
   - **County lodging tax.** "No county lodging tax to collect" is right: Teller County isn't on DR 1003's complete list, and 30-11-107.5(1) excludes a municipality that levies its own (3.38.010(A)).
   - **Business license.** The sentence is fairly limited to getting a written answer. 5.04.120 is worded slightly loosely (m2).
   - **FAQ figures.** Calling $42.50 "an older figure" isn't supported by anything read; say it differs (m1).
2. **Row 2.** The hand-corrected figures match the images: $167.00 struck, "100.00" initialed for both the initial and renewal fees, and "[1000 per]/Day max". The document description belongs in notes (m3). "Only you, as the owner on the deed, can hold the license" is no wider than 5.22.020(f) and (j). The row does miss 5.22.020(d), (e), which matter for a tenant's short stays (m3).
3. **Row 3:**
   - **"May not hold":** the items are right. Two changes:
     - The 40 percent wording should be made exact.
     - The upper-level-of-a-detached-garage rule should be added: 402(2) defines an ADU as "internal, attached, or detached", and 403(1) requires allowing one ADU (m4).
   - **Not on the list:** the shared-utilities rule (4.05.01(B)(3)) isn't a restrictive design or dimension standard under 402(18), and 403(3)(i) keeps utility codes. Leaving it off is right. The four-person cap is handled by the 29-20-111 sentence, which is right.
   - **"Shall not be sublet":** reading it as allowing the owner's lease of the ADU is right. 4.05.01(A) encourages "habitable rental units", (D)(2) bars renting only rooms "in the owner's unit", and the application lists "if the ADU is sublet" beside rooms rented in the primary unit.
   - **Missing:** 4.05.01(L), (M) (S1).
4. **Row 5:**
   - **REQUIRED** is now right on the code's own lien (13.08.090) as well as the FAQ.
   - **Rate figures:** leaving them out is right. 13.08.010's block rates are the 2009 figures, and 13.08.015 adjusts them yearly.
5. **Row 7.** Yes. 12.02.010 is now quoted whole from the code, and each page, policy and FAQ statement is attributed. The windrow sentence is in the FAQ's raw HTML ("the City is not responsible for clearing the windrow left by plows at the end of your driveway along the street. We suggest clearing your driveway AFTER the plow goes through."). The `txt/` line is cut there. The 3-foot advice is the Snow Plow Policy's reminder 5.
6. **Row 8.** Yes. The form's owner line reads "have given permission to ___ to keep domestic fowl on the above noted property", and the row says no more.

### Chrome read, 2026-12-18

1. **Sales tax:**
   - **The two rates.** Stating both rates and sending the landlord to Regulation 3.08.020's written opinion is right, and picking one would be a guess. The route is a written statement of facts to the Revenue Officer, not a request to "the Finance Department" by phone (m1).
   - **"Not an accommodation."** That sentence is safe on 3.08.040 and 3.38.010(A), as a statement of what those definitions reach. It says nothing about 3.08.060, and the advice that follows (a written lease of 30 days or more, and a written answer on furnished rentals) covers the unread parts. It is loosely worded for the lodging tax, which doesn't use the word "accommodation" (m2).
2. **Furnished rentals.** Yes. The regulation's own example (a furnished apartment under a contract over thirty days, the furniture portion taxable) is stated, and a written answer is the right course.
3. **Utilities:**
   - **Lien and certification.** Yes on both. 13.32.030 applies only 13.08.080 to sewer, and 13.04.200 names "water, sewer, or drainage service charges".
   - **Missing:** 13.08.100's "directed" and the tax-sale laws (m6).
   - **REQUIRED:** right.
   - **No resale problem.** 13.04.050 bars resale only "to any premises other than that for which application has been made". Billing a tenant for the same premises doesn't raise the issue Monument's S1 raised.
4. **Water restrictions.** Yes. Following the page for which level applies and the code for its terms is the only course the sources support. 13.04.060 also lets the city manager direct cuts by council resolution in a shortage, which fits.
5. **Outdoor fires.** Yes. "For the courts" with the cautious course is right. Whether 9.90 (2004) impliedly displaced 13.05.010 (2002), whose trigger section was replaced in 2007, is a question of construing the code, and no published text settles it. 9.90.080(C) lets the city manager ban fires anyway.
6. **Nuisance:**
   - **The general penalty.** Yes: 1.12.010 (1992) is the later general penalty "where no specific penalty is provided".
   - **The two $300 figures.** 1.01.100 (1977) still carries $300 / 90 days. 1.01.110 also reprints a 1977 version of 1.12.010 at $300, which the 1992 section replaced.
   - **The row's figure.** Stating the higher, later figure is the cautious reading. No change.
7. **Vehicles.** Yes, the course is right. 10.08.040(a)(1) makes any unlicensed motor vehicle a "nuisance vehicle" "from any property", and (c) makes it unlawful to "willfully leave a nuisance vehicle on public or private property" more than 72 hours. Neither has a garage or enclosure exception, and the screening/cover proviso sits in (a)(3) only.
8. **Trees.** landscaping-irrigation is fine, consistent with the Boulder, Louisville and Lone Tree tree rows. The nuisance row already points to the tree row.
9. **Building permits.** Stating fifteen days is right as the notice's period, but the "ten-day period" in the next sentence should be dealt with by a cautious course, not left out (m7).
10. **The 31-15-401(1)(c) split.** The paragraph's placement is right where used. But the reason given (each chapter calls a violation a nuisance) doesn't separate pets and outdoor fires from the rest:
    - 1.01.100 makes "any condition caused or permitted to exist in violation of any of the provisions of this code" a public nuisance, and the nuisance row rests on that.
    - 1.04.070 makes "permitting" any unlawful act unlawful.

    The paragraph should be added to both rows (m9).

## Findings

### Serious

**S1. ADU: the functional-ADU rule is missing** (`edu-accessory-dwelling-woodland-park`, line 10562).

- **The rule.** UDC 4.05.01(L), (M) (`txt/udc-ch4.txt` lines 546 to 560):
  - "If, during permit review, inspection, or enforcement, a structure is determined to meet the definition of an accessory dwelling unit under this UDC, it shall be subject to all applicable requirements of this UDC".
  - "The designation and regulation of a unit as an ADU shall apply regardless of whether the applicant or property owner identified it as such".
  - (M)(1): "A unit is presumed to be an ADU if it contains all of the following: a. A separate exterior or interior entrance, b. Sleeping area(s) suitable for overnight occupancy, c. A bathroom with a toilet and bathing facility, and d. A kitchen or kitchenette with a sink and cooking appliance or electrical outlet intended to support one."
  - (M)(2): the determination turns on "design and actual or intended use, regardless of the terminology used".
- **Why it is serious.** The row opens with the Chapter 7 definition, a unit "added to, or created within" a house or garage. It advises "you may lease the ADU, or the main home, to a tenant only while an owner lives in the other one". A landlord with a basement or lower-level suite who doesn't live there won't see that the suite is presumed an ADU, with the owner-occupancy rule (D)(1), the ban on renting rooms in the owner's unit (D)(2), the four-person cap (F) and the permit. Renting such a house to two households, or renting it while living elsewhere, is the common case this rule reaches.
- **Fix:**
  1. After the "Other limits" bullet insert the bullet: "- **A unit counts by what it is.** A unit is presumed to be an ADU if it has a separate exterior or interior entrance, a sleeping area suitable for overnight stays, a bathroom with a toilet and bathing facility, and a kitchen or kitchenette with a sink and a cooking appliance or an outlet meant for one. Whether it is an ADU turns on its design and its actual or intended use, whatever you or your application call it, and a unit that is one is subject to all of these rules (section 4.05.01(L), (M))."
  2. Replace "So you may lease the ADU, or the main home, to a tenant only while an owner lives in the other one," with "So if the home has a separate suite like that, such as a basement or garage apartment, treat it as an ADU: you may lease the ADU, or the main home, to a tenant only while an owner lives in the other one,".
  3. Citation line 5486: "section 4.05.01 and Table 4.03-1" stays. In the notes add "; (L) 'regardless of whether the applicant or property owner identified it as such'; (M)(1) 'A unit is presumed to be an ADU if it contains all of the following' (check round 1, S1)".
  4. If the state-law paragraph names standards that may not hold, it needn't add (L), (M). The presumption is a definition, which 403(3)(l) lets a local government set.

### Minor

**m1. Sales tax: the FAQ's figures, the phone number and the written-opinion route** (`edu-sales-tax-woodland-park`, line 10537; questions 1 and 1).

- **What the sources say:**
  - Nothing read says the $42.50 is "older". The FAQ simply says "$42.50- Renewal's are due the 31st of December", and the licensing page says $35.00.
  - 719-687-5214 is the number the STR page and the licensing page give for tax questions and MuniRevs activation. The Finance Department's own page lists 719-687-9246 and 5206.
  - Regulation 3.08.020's route is "a statement of facts regarding that operation to the Revenue Officer", about the code's effect "upon his particular business operation".
- **Fix:**
  1. Replace "one FAQ answer gives the license as $42.50, an older figure, and another gives the city tax as 9.79 percent, which is the code's 4.09 percent sales tax plus the 5.7 percent lodging tax, so rely on the written answer on the rate (above)" with "one FAQ answer gives the license as $42.50, which differs from the $35.00 on the licensing page, and another gives the city tax as 9.79 percent, the same as the code's 4.09 percent sales tax plus the 5.7 percent lodging tax, so rely on the written answers on the license fee and the rate (above)".
  2. Replace "ask the Finance Department (719-687-5214) in writing which rate applies before you collect: the city's tax regulations let anyone in doubt about the tax code submit a statement of facts to the Revenue Officer and get a written opinion" with "before you collect, send the city's Revenue Officer a written statement of facts about your rental and ask which rate applies (the city's pages give 719-687-5214 for tax questions): the city's tax regulations let anyone in doubt about the tax code's effect on their business submit a statement of facts to the Revenue Officer and get a written opinion".
  3. Citation line 5468: in the notes, "older answers (9.79%, $42.50, moratorium) not used" → "the 9.79% (stated as the 4.09 + 5.7 sum) and $42.50 (stated as differing) answers named in the body; the moratorium answer not used (check round 1, m1)".

**m2. Sales tax: the reach sentence, the 2016 amendment, a sourcing remark and 5.04.120** (`edu-sales-tax-woodland-park`).

- **What the sources say:**
  - 3.38.010(A) speaks of "short-term (less than thirty consecutive days) leasing or rental", not of an "accommodation".
  - 3.08.030's history line is "(Ord. 605-1994 § 1 (part), 1994; Ord. No. 1284, § 1(Attach.), 6-2-2016)". It doesn't show which words Ordinance 1284 changed.
  - 5.04.120 says "immediate revocation of any license issued under this chapter" and "for each offense".
- **Fix:**
  1. Replace "A lease of thirty consecutive days or more isn't an accommodation under either tax." with "A lease of thirty consecutive days or more isn't an accommodation under the sales tax, and isn't the short-term leasing or rental the lodging tax reaches."
  2. Replace "(section 3.08.030(A), (B), as Ordinance No. 1284 amended it in 2016)" with "(section 3.08.030(A), (B); the section was last amended by Ordinance No. 1284 in 2016)".
  3. Replace "(Regulation 3.08.040(a)(47), as numbered on Municode)" with "(Regulation 3.08.040(a)(47))". The numbering remark stays in notes.
  4. Replace "a violation can bring revocation of any license and, on conviction, a fine of up to $300 or imprisonment (section 5.04.120)" with "a violation brings immediate revocation of any license issued under the chapter and, on conviction, a fine of up to $300 or imprisonment, for each offense (section 5.04.120)".

**m3. Short-term rentals: 5.22.020(d), (e), the revocation grounds, the local contact and the resolution's description** (`edu-short-term-rental-woodland-park`, line 10549; question 2).

- **What the sources say:**
  - 5.22.020(d): units "owned and operated by full-time primary residents of that unit or property are permitted throughout the city". (e): units "not owned and operated by full-time primary residents ... are permitted only in the NC, CC, SC and CBD zoning districts".
  - The UDC table's "Primary Residence" category is "the primary residence of the owner or operator" (Chapter 7). A tenant who runs short stays in a home the landlord owns could read that as allowed in SR or UR, but under (e) such a unit isn't owned by a primary resident. The row's tenant sentence relies on the "Where" bullet.
  - 5.22.040 lists five grounds, including (3) failure to file reports and (4) facts that would have warranted refusal. The row's "for ... or ..." reads as the whole list.
  - 5.22.020(k): the contact "shall be responsible for ensuring compliance with provisions of this Code including ... removal of snow and ice, trash and refuse removal, as well as other property maintenance requirements".
- **Fix:**
  1. After "(Table 4.03-1)." in the "Where" bullet insert " The licensing chapter adds that a unit owned and operated by full-time primary residents of the unit or property is permitted throughout the city, and one that isn't, which includes one a tenant runs in a home the landlord owns, only in the NC, CC, SC and CBD districts (section 5.22.020(d), (e))."
  2. Replace "for unpaid lodging or other city taxes or license fees, a false statement in the application, or two cited violations in twelve months" with "on grounds that include unpaid lodging or other city taxes or the annual license fee, a false statement in the application, a failure to file required reports or information, and two cited violations in twelve months".
  3. Replace "and is responsible for snow and ice, trash and other property upkeep (section 5.22.020(k))" with "and is responsible for ensuring compliance with the code, including snow and ice removal, trash removal and other property maintenance requirements (section 5.22.020(k))".
  4. Replace "Under Resolution No. 919 (2024) the license fee is $100, the original typed $167.00 struck through and $100 written in, and the penalty for operating without one is written in as $1,000 per day maximum;" with "Under Resolution No. 919 (2024) the initial and renewal license fees are $100 each, and the penalty for operating without a license is up to $1,000 a day;". The description of the hand corrections stays in notes (drafting call 2).
  5. Citation line 5484: add "; 5.22.020(d), (e) (check round 1, m3)".

**m4. ADU: the 40 percent wording, the garage-only rule, and a statement of silence** (`edu-accessory-dwelling-woodland-park`; question 3).

- **What the code and statute say:**
  - 40 percent of a main home under 1,875 square feet is under 750, so the cap bars part of the 500-to-750 band for any main home under 1,875 square feet. "Where it would keep a unit under 500 to 750 square feet" is garbled.
  - The Chapter 7 definition allows a detached ADU only "on the upper level of the detached garage". 402(2) defines an ADU as "an internal, attached, or detached dwelling unit", and 403(1) requires allowing one as an accessory use.
- **Fix:**
  1. Replace "the size cap of 40 percent of the main home, where it would keep a unit under 500 to 750 square feet (402(18)(b));" with "the size cap of 40 percent of the main home, which next to a main home under 1,875 square feet doesn't allow every size between 500 and 750 square feet (402(18)(b));".
  2. Replace "the rule that the ADU keep the main home's design and style (402(18)(a)); and the 10 percent density limit" with "the rule that the ADU keep the main home's design and style (402(18)(a)); the rule that a detached ADU be only on the upper level of a detached garage, since the state law's accessory dwelling unit may be internal, attached or detached (402(2); 403(1)); and the 10 percent density limit".
  3. Replace "(C.R.S. 29-35-402(21)(a)); the city's pages and the Unified Development Code don't say whether Woodland Park is within one. If it is," with "(C.R.S. 29-35-402(21)(a)); ask the Planning and Building Department whether Woodland Park is within one. If it is,".
  4. Citation line 5489: "C.R.S. 29-35-402(5), (9), (18), (21)" → "C.R.S. 29-35-402(2), (5), (9), (18), (21)".
  5. Notes, drafting call (3): "the detached-garage upper-level rule is left unnamed" → "the detached-garage upper-level rule named (402(2), 403(1)) at check round 1 (m4)".

**m5. Household: "Neither definition sets ... a relationship test"** (`edu-household-definition-woodland-park`, line 10576).

- The Family definition is a relationship test ("related by blood, marriage, adoption, as guardian and ward, or similar legal relationship"). The Household definition sets none, because (A)(3) takes "any number of people ... as a single housekeeping unit".
- **Fix:** replace "Neither definition sets a number or a relationship test." with "The household definition sets no number beyond those codes, and since any number of people living as a single housekeeping unit is a household, it sets no relationship test either."

**m6. Utilities: foreclosure is directed, the tax-sale laws, and the utility-shutoff pointer** (`edu-city-utilities-woodland-park`, line 10587; question 3).

- **What the code and statute say:**
  - 13.08.100(A) says property subject to the lien "shall be sold for nonpayment of the lien", and (B) says "The city attorney is authorized and directed to institute such proceedings".
  - 13.04.200: "All applicable state statutes and regulations governing the assessment and collection of general taxes, including the laws for the sale of property for taxes and redemption of the same, shall apply".
  - The utility-transfers pointer is the one Castle Rock's round 1 (m5) and Monument's (S1) found misnamed. It is also wider than 38-12-510(1)'s "willful termination of utilities".
- **Fix:**
  1. Replace "which the city may do by a civil action, with reasonable attorney's fees (section 13.08.100)" with "and the city attorney is directed to sue to foreclose it on any property whose water bill stays unpaid sixty days, the property being sold to pay the charges, the costs and reasonable attorney's fees (section 13.08.100)".
  2. Replace "collected like taxes, with a penalty (section 13.04.200)" with "collected like taxes, with a penalty, under the state laws for collecting general taxes, including the sale of property for taxes (section 13.04.200)".
  3. Replace "If an account falls behind while a tenant lives there, pay it, since Colorado's entry on utility transfers explains why letting service be cut off is treated as removing the tenant." with "If an account falls behind while a tenant lives there, pay it: willfully causing a tenant's water to be cut off counts as removing the tenant without court process (see Colorado's entry on utility shutoffs)." This is Monument's VERIFIED wording.
  4. Citation line 5501: "C.R.S. 31-35-402(1)(f), 31-20-105, 38-12-103(1)(b)(II)" → "C.R.S. 31-35-402(1)(f), 31-20-105, 38-12-103(1)(b)(II), 38-12-510(1)".

**m7. Building: the ten-day sentence, the civil penalty's lien, and a dropped condition** (`edu-building-permits-woodland-park`, line 10642; question 9).

- **What the code says** (`chrome/wpmc-title15-2026-12-14.txt` lines 103 to 137):
  - 101.8.2(3) and 101.8.3(3) give "within fifteen days after the date of the notice" and then "within the ten-day period".
  - 101.8.3(1) adds a continuing penalty of up to $100 a day after the court's order. An unpaid civil penalty is "a lien against the property", certifiable to the county treasurer with the tax-sale laws applying.
  - 1.24.010 says "if they can be located after reasonable effort".
- **Fix:**
  1. Replace "A building inspector or fire chief first gives written notice to correct the violation within fifteen days after the notice; then a summons may follow," with "A building inspector or fire chief first gives written notice to correct the violation within fifteen days after the notice (the same paragraphs then speak of "the ten-day period", so correct it within ten days to be safe); then a summons may follow,".
  2. Replace "or a civil penalty of $500 to $1,000 ordered by the Municipal Court (section 15.12.030" with "or a civil penalty of $500 to $1,000 ordered by the Municipal Court, plus up to $100 for each day the violation continues after the order; an unpaid civil penalty is a lien on the property once recorded and may be certified to the county treasurer and collected like taxes (section 15.12.030".
  3. Replace "give the owner and/or occupant twenty-four hours' written notice first" with "give the owner and/or occupant, if they can be located after reasonable effort, twenty-four hours' written notice first".

**m8. Pets: the title's "SR and UR Only", and vicious and guard dogs** (`edu-chickens-animals-woodland-park`, line 10621).

- **What the code says:**
  - The body (rightly) adds "a PUD if its plan allows them", but the title says "SR and UR Only".
  - 6.04.080(a) bars keeping a vicious dog "except as provided in this chapter". (b) requires the keeper to prevent a dog from biting or injuring a person or animal without provocation. (c) allows a dog trained to attack and used to guard property only if it is confined or under the handler's complete control, and with warning signs at least ten inches high.
  - These matter to a lease's pet terms, and the row is the city's pet entry.
- **Fix:**
  1. Title: "SR and UR Only" → "Only in SR, UR and Some PUDs".
  2. At the end of the "At large and barking" bullet add " No one may keep a vicious dog, as the chapter defines it, except as the chapter allows; a dog's keeper must keep it from biting or injuring a person or animal without provocation; and a dog trained to attack may guard property only if it is confined or under its handler's complete control and warning signs with letters at least ten inches high are posted (section 6.04.080)."
  3. Citation line 5515: add 6.04.080 to the sections.

**m9. Pets and outdoor fires: the 31-15-401(1)(c) paragraph** (`edu-chickens-animals-woodland-park`, `edu-outdoor-fire-woodland-park` line 10712; question 10).

- 1.01.100 makes any code violation a "public nuisance". The nuisance row rests on it, and 1.04.070 makes "permitting" a violation unlawful. A fire, fireworks or dog violation by a tenant is therefore a nuisance condition on the owner's property, as much as the trash or noise violations are. The drafting record's reason ("neither 9.90 nor 9.80 calls a violation a nuisance") overlooks 1.01.100.
- **Fix:**
  1. In both rows, before the closing code paragraph, insert the standard paragraph, as in `edu-nuisance-woodland-park`: "Colorado law says a municipal ordinance may impose liability on the owner of real property for a nuisance committed on the property by a tenant in lawful possession "only if the municipality notifies the property owner and tenant of the nuisance before a fine or other liability is imposed" (C.R.S. 31-15-401(1)(c)). Woodland Park is a home rule city, and whether that state rule limits its own code is for the courts, so the cautious course is to act on any notice at once and to ask your tenant to tell you at once about any notice or summons left at the property."
  2. Add a READ citation line for C.R.S. 31-15-401(1)(c) to each row, mirroring line 5525.
  3. Notes:
     - Outdoor fires, drafting call (3), and pets, drafting call (4) → "superseded at check round 1 (m9): 1.01.100".
     - Decision log question 10: answered here.

**m10. Trash: the city-cleanup lien worded as conditional** (`edu-trash-refuse-woodland-park`, line 10663).

- 8.04.040 says "The amount so assessed shall be a lien upon such property until the same is paid". Publication for two weeks and a hearing come before certification, not before the lien.
- **Fix:** replace "and assess the cost against the property, a lien certified to the county treasurer if it stays unpaid after notice and a hearing on objections (section 8.04.040)" with "and assess the cost against the property as a lien until paid; if it stays unpaid after a published notice and a hearing on objections, it is certified to the county treasurer and collected like taxes with a ten percent penalty (section 8.04.040)".

**m11. Vehicles: the driveway condition** (`edu-parking-vehicles-woodland-park`, line 10724).

- MTC 1203(1)(b) as amended reads "leave any vehicle unattended or parked so as to block ingress or egress from driveways so as to obstruct sidewalk pedestrian traffic". The row's "to block a driveway" drops the condition.
- **Fix:** replace "to block a driveway," with "to block a driveway so as to obstruct sidewalk pedestrian traffic,".

**m12. Citations: a duplicated note** (line 5516).

- The notes read "Saved as chrome/wpmc-ch9.41-2026-12-14.txt (whole) and chrome/wpmc-home-2026-12-14.txt. Saved as chrome/wpmc-home-2026-12-14.txt. Supplement 24 ...". The second "Saved as chrome/wpmc-home-2026-12-14.txt." is a duplicate.
- **Fix:** delete it.

## Per-row outlook

| Row | Findings | After fixes and a clean round 2 |
|---|---|---|
| `edu-sales-tax-woodland-park` | m1, m2 | VERIFIED. Its reach rests on 3.08.040 and 3.38.010(A); 3.08.060 isn't needed. |
| `edu-short-term-rental-woodland-park` | m3 | VERIFIED |
| `edu-accessory-dwelling-woodland-park` | S1, m4 | VERIFIED, once round 2 confirms S1's wording |
| `edu-household-definition-woodland-park` | m5 | VERIFIED |
| `edu-city-utilities-woodland-park` | m6 | VERIFIED |
| `edu-water-restrictions-woodland-park` | none | VERIFIED as it stands |
| `edu-snow-woodland-park` | none | VERIFIED as it stands |
| `edu-chickens-animals-woodland-park` | m8, m9 | VERIFIED |
| `edu-building-permits-woodland-park` | m7 | VERIFIED |
| `edu-nuisance-woodland-park` | none | VERIFIED as it stands |
| `edu-trash-refuse-woodland-park` | m10 | VERIFIED |
| `edu-weeds-woodland-park` | none | VERIFIED as it stands |
| `edu-trees-beetles-woodland-park` | none | VERIFIED as it stands |
| `edu-noise-woodland-park` | none | VERIFIED as it stands |
| `edu-outdoor-fire-woodland-park` | m9 | VERIFIED |
| `edu-parking-vehicles-woodland-park` | m11 | VERIFIED |

No row needs to stay NEEDS_REVIEW on an unread source.

## Municode sections still wanted

None is needed to close a row. Each would confirm or extend one, and all are on the pages already used:

1. **Chapter 3.08 past the cut:** 3.08.050(C)(6), (7), the 3.08.060 exemptions and the penalty sections. These would confirm no other taxable service reaches a long lease, which the sales tax row doesn't claim either way.
2. **The Title 5 and Title 9 tables of contents, saved:** to confirm no other chapter (disorderly conduct, marijuana) applies.
3. **The Home Rule Charter:** the Public Notices page quotes section 15.12. It is only needed if a row ever relies on it.
