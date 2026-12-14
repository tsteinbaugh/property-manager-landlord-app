# Yuma County (GEOID 08125): independent check, round 1 (2026-12-14)

Scope: the 7 Yuma County rows in `local-clauses-CO.csv` (ids ending `-yuma-county`; all LANDLORD_EDUCATION, NEEDS_REVIEW, inactive, ADDS) and their 41 lines in `citations-local-CO.csv`, as drafted in commit 23c4f68. I read them against:

- the saved corpus (`~/local-corpus-build/CO/yuma-county/`: `raw/`, `txt/`, `ocr/`, `derived/` and its page images);
- the Northeast Colorado Health Department (NCHD) rules in the Logan County corpus (`~/local-corpus-build/CO/logan-county/`), and the VERIFIED Logan County septic row;
- the DR 1003 transcript and the rate workbook (`~/local-corpus-build/CO/county-lodging-2026-12-02/`);
- the saved 2026 C.R.S. (titles 25, 29, 30, 35, 38 and 39, last table-of-contents match);
- the parent rows, read through `library.py`.

I edited no row, left status and last_checked alone, and made no web request.

**Result: 2 serious and 7 minor findings.** After their fixes and a clean round 2:

- Four rows can close: lodging tax, second dwelling, home occupation and septic.
- The household row is clean apart from one citation note.
- The right-to-farm row should be dropped.
- The burn row stays NEEDS_REVIEW until the two county texts are posted.

## Integrity

- **Hashes.** All 92 files that `SOURCES.txt` lists check out (`sha256sum -c`: 92 OK, 0 failures; its 4 header lines aren't hash lines).
- **Code currency.**
  - The posted code is Revision 2025 (Ordinance No. 2025-02, enacted August 14, 2025, "Effective Sept. 14, 2025"), with Supplement No. 1 (Ordinance No. 2026-01, February 13, 2026) and Supplement No. 2 ("current through: Ordinance No. 2026-03, enacted October 14, 2026") in place.
  - The Code Comparative Table and the 2-102 history note agree with that.
  - The minutes record Ordinance No. 2025-02's approval on August 14, 2025 and Ordinance No. 2026-01's on February 13, 2026.
- **Page images.** I read these on the image, not the text layer:
  - the fee schedule ("As of Nov, 2025", Recording 00593182);
  - the minutes of April 30, 2024 (page 4), May 14, 2024 (page 3), June 12, 2025 (page 2), June 30, 2025 (page 2) and July 15, 2025 (page 2);
  - NCHD Appendix A, page 1 (rendered from the Logan corpus PDF). On that page, "Variances Allowed", "Allow LPHA determination for certain property line setback reductions" and "Bedrooms 1 through 3: 2 people per bedroom" are checked.

  Every quoted minute passage matches its image.
- **Quotes.** I wrote my own checker (in the scratchpad, not the repo). It searched `txt/`, `ocr/`, the DR 1003 transcript, the NCHD rules text and the six C.R.S. titles, normalizing whitespace, quote marks and dashes:
  - All 47 passages were found exactly: 25 double-quoted in the bodies and 22 single-quoted in the notes. The titles have no quotes.
  - One body quote from 1-104(A) ("all landowners, residents, and visitors must be prepared to encounter: noises, ...") crosses a page break (LUC1:3 to 1:4) in the Supplement No. 2 text. It is exact in the 2025 and 2024 texts, and I read it whole across the break.
  - I planted 14 near-misses, and all 14 were reported absent:
    - "thirty-five (35) acres in size or smaller" in 2-102(B)(1)
    - "within thirty (30) days" for skirting
    - "Fines are double the permit fee"
    - "January 1st" for the tax roll
    - "shall be considered to be nuisances" without "not"
    - "with one servant, employee"
    - "moved to table Ordinance 2025-1"
    - "$500 for a second offence"
    - "report a fire to the Yuma County Sheriff"
    - "without Amendments"
    - "Landowners are not responsible"
    - "ten dollars ($10.00) for each violation"
    - "served by a private wastewater" system
    - "reconsidered and nullified"
- **check-local.py:** `check-local: OK`.
- **Figures.**
  - The rate workbook (sheets 1 and 2) matches the row:
    - UNINCORPORATED 190206, total 2.9, State 2.9, with no county or special district column;
    - ECKLEY 2.1, WRAY 2.5 and YUMA 3.75 (city rates).
  - DR 1003's County Lodging District table has 37 rows ("1 - 37 / 37") and no Yuma County. Its LMD and VBT tables have no Yuma district.
  - The fee schedule's $100 residential Activity Notice and its $150, $300 and $500 permit fees, each plus mailing, admin and recording fees, match the row.
- **Parents and topics.** All 7 parents exist and are active: `edu-rent-tax-co`, `edu-accessory-dwelling-unit-co`, `permitted-occupants`, `edu-home-business-co`, `edu-habitability-operational-duties-co`, `edu-nuisance-co` and `edu-fire-code-standard-co`. No row says a state row is untrue, and no flag is needed.
- **Fair housing.** The household row states the definitions as definitions of buildings, with no number of people, related or not. Clean.
- **State-law sentences.** I read these:
  - C.R.S. 39-26-102(11) and 39-26-704(3)(a);
  - 29-20-111(3) and (4);
  - 29-35-402(21)(b) and 29-35-403(2)(b);
  - 35-3.5-102(1)(a);
  - 30-28-124(1) and (2), as amended by HB 26-1239, effective August 12, 2026.

  Each sentence the rows give is stated correctly. See S1 for what is missing.
- **Research notes in bodyText.** One: "nothing read places any part of the county in a metropolitan planning organization" (`edu-second-dwelling-yuma-county`, fixed in m2). "Until the texts can be read" (burn row) is borderline; m5 rewords it.

## Findings

### Serious

**S1. The enforcement paragraph leaves out the code's criminal remedy, which invokes C.R.S. 30-28-124, and two fine rules** (`edu-second-dwelling-yuma-county`, `edu-home-occupation-yuma-county`; drafting call 9 is wrong).

- **The criminal remedy.** Section 13-104(A) ("Judicial Remedies") says:
  - At the Board's request, "the County Attorney shall be empowered to bring either a civil or a criminal (or both) action against the owner of any premises or property on which a violation of this Code is alleged".
  - "Criminal violations of this Code shall be punished by a fine in an amount not to exceed one hundred dollars ($100.00) for each violation or by imprisonment in the County jail for not more than ten (10) days, or by both such fine and imprisonment, or by such other remedy as may be specified by amendment to C.R.S. § 30-28-124, as amended. Each day during which such illegal erection, construction, reconstruction, alteration, maintenance, or use continues shall be deemed a separate offense."
  - The Administrator first gives "written notice to the alleged violator to correct the violation within thirty (30) days" under "C.R.S. § 30-28-124(b)(II)".
  - (A)(3) ties the civil remedies to 30-28-124 too.
- **The drafting call.** Drafting call 9 says 30-28-124 "isn't added, since the code doesn't invoke it". The code does invoke it, three times.
- **The 2026 amendment.** HB 26-1239 (effective August 12, 2026) rewrote 30-28-124(1). The state penalties are now civil, and the old (1)(b)(I) and (III) are deleted. So the code's criminal penalty raises the same question the VERIFIED Logan County household row states as "for the courts".
- **The two fine rules.** The paragraph also drops:
  - 13-102(A)(1)(a)(4) and (5): "Fines begin to accumulate upon the delivery receipt of notice of violation", and after 30 days "a cease and desist may be ordered whiles fines will still be accumulated";
  - 13-103(A)(3): "Finished projects under violation of this Code will be assessed a fine established by the BoCC". This is the rule most likely to reach a landlord who has already built a second home without a permit.
- **Fix** (both rows): in the "Enforcement." paragraph, insert before "The notice goes to your tenant as well as to you":

  "Fines begin to accumulate when the notice of violation is delivered, and after the 30 days a cease and desist order may be issued while fines keep accumulating (section 13-102(A)(1)(a)); a finished project that violates the code is assessed a fine the Board sets (section 13-103(A)(3)). At the Board's request the County Attorney may also bring a civil or criminal action, or both, against the owner of property where a violation is confirmed or reasonably believed to exist; the code makes a criminal violation punishable by a fine of up to $100 for each violation, up to ten days in the county jail, or both, "or by such other remedy as may be specified by amendment to C.R.S. § 30-28-124", each day a separate offense, after written notice to correct the violation within thirty days (section 13-104(A)). The penalties state law provides for violating a county zoning resolution or ordinance, as amended effective August 12, 2026, are civil: after a county zoning official gives written notice to correct a violation within ten days, a court may, at the county's request, order a civil penalty of $100 to $2,650 for each violation, each day counting as a separate offense until it is fixed, and an unpaid penalty is a lien on the property as of recording (C.R.S. 30-28-124(1)). Whether that statute reaches this code, which sets no zoning districts, and how the code's criminal penalty fits with it are for the courts."

  Then:

  1. **Citations.** On both rows, change "sections 13-102, 13-103" to "sections 13-102 to 13-104" in the code citation line. Add a READ line: "C.R.S. 30-28-124(1) (2026 C.R.S., as amended by HB 26-1239, effective August 12, 2026), read in the saved 2026 C.R.S. title 30", with the note "Civil penalties $100 to $2,650 per violation, presumptive maxima, lien; 13-104(A)(2) cites the statute's former (b)(II)."
  2. **Notes.** Replace drafting call 9 with: "13-104(A) gives a criminal remedy ($100, ten days, or both, each day separate) tied to C.R.S. 30-28-124, which HB 26-1239 made civil effective August 12, 2026; the fit is stated as for the courts, as in the Logan County household row (check round 1, S1)."

**S2. The septic row states the 2.5-acre lot rule as if it applied to every land use change, but 5-103 applies only to Minor and Major permits; the notes misread 5-101's scope** (`edu-septic-yuma-county`).

- **5-103's scope.** Section 5-103 opens: "The following Site Development Standards shall apply to Minor and Major Land Use Permits."
  - A single home is an Activity Notice (2-102(A)(1)(a)), and a second or third home on 35 acres or more is an Administrative permit. 5-103(C) doesn't reach either one.
  - The row says: "In unincorporated Yuma County, no land use change may be approved on a lot smaller than two and one-half (2.5) acres unless...". A landlord with a home on a one-acre lot would take that to mean the county can't approve anything there.
- **5-101's scope.** The notes say 5-101(C) "applies to Minor and Major permits". It doesn't. 5-101 opens "The following General Standards shall apply to all Land Use Permits", and 5-101(C) requires:
  - "adequate water and wastewater service";
  - a letter from the State Engineer on water;
  - "a letter of approval from the Northeast Colorado Health Department documenting that the wastewater system is adequate to serve the proposed use".

  That is the county rule that reaches a rental's septic system under any permit.
- **Fix:**
  1. Replace the "**The county's land use rules.**" bullet with:
     "- **The county's land use rules.** In unincorporated Yuma County, every land use permit is subject to the code's general standards, which call for adequate water and wastewater service, with a letter of approval from the State Engineer on the water supply and one from the Northeast Colorado Health Department documenting that the wastewater system is adequate to serve the proposed use (Land Use Code section 5-101(C)); an Activity Notice Permit application for a new home or addition asks whether a septic system and a water well are required (section 4-102(B)(1)(i), (j)). For a land use change that needs a Minor or Major Land Use Permit, the change can't be approved on a lot smaller than two and one-half (2.5) acres unless the lot will be served by a public wastewater treatment system or the applicant shows the county and the health department that a smaller lot won't cause wastewater treatment or environmental health concerns (section 5-103(C))."
  2. In the code citation line, change "sections 4-102(B)(1)(i), (j), 5-103(C)" to "sections 4-102(B)(1)(i), (j), 5-101(C), 5-103 (opening sentence), (C)".
  3. In the notes, replace "5-101(C) (a letter of approval from the Northeast Colorado Health Department for the wastewater system) applies to Minor and Major permits and isn't stated" with: "5-101 applies to all Land Use Permits (its opening sentence), so 5-101(C)'s NCHD letter is stated; 5-103 applies only to Minor and Major permits, so the 2.5-acre rule is stated with that scope (check round 1, S2)."

### Minor

**m1. Lodging tax: the minutes are summarized a little wider than they read, and DR 1003's own caveat belongs in the row** (`edu-lodging-tax-yuma-county`).

- **The minutes.**
  - September 16, 2024: "discussed the viability of adding a lodging tax as a ballot question".
  - March 27, 2025: "the potential benefits of a lodging tax for Yuma County's revenue". There is no ballot question.
  - April 15, 2025: the administrator "had been in contact with Magellan Strategies to explore the feasibility of conducting a survey". The row puts the survey in May only.
  - May 14, 2025: the survey "to see the potential for introducing a ballot measure".
- **The caveat.** DR 1003's info page says the publication "may not reflect the most current local ordinances and resolutions" and that "Omitted jurisdictions may impose ... a local lodging tax".
- **Fix:**
  1. Replace "The Board of County Commissioners discussed asking the voters about a county lodging tax in 2024 and 2025, and in May 2025 the feasibility of a survey on one (Board minutes, September 16, 2024, March 27, April 15 and May 14, 2025)" with:
     "The Board of County Commissioners discussed a county lodging tax in 2024 and 2025: in September 2024 the viability of putting one on the ballot, in March 2025 its potential benefits, and in April and May 2025 the feasibility of a survey of voters' interest (Board minutes, September 16, 2024, March 27, April 15 and May 14, 2025)".
  2. After the first sentence's citation "(Colorado Department of Revenue, Colorado Jurisdiction Codes and Rates, July-December 2026)." add: "The department notes that its lists may not reflect the most current local ordinances and resolutions."

**m2. Second dwelling: the ADU paragraph can be firm, "nothing read" is a research note, and three code points are missing** (`edu-second-dwelling-yuma-county`; this answers the drafter's questions 1 to 3).

- **The ADU paragraph.** The saved ACS table `~/local-corpus-build/CO/_state/census/b25003.dat` (the same table `places-CO.csv` uses) counts these occupied homes:

  | Place | Occupied homes |
  |---|---|
  | Idalia CDP (0838425) | 43 |
  | Joes CDP (0839745) | 34 |
  | Kirk CDP (0840900) | 18 |
  | Laird CDP (0842000) | 5 |
  | Vernon CDP (0880755) | 0 |
  | Yuma County as a whole (0500000US08125) | 3,957 |

  No census designated place in a county with fewer than 4,000 occupied homes can hold 40,000 people. 29-35-402(21)(b) needs both 40,000 people and an MPO, so failing either one is enough. "Likely" can go.
- **The class determination.** The preamble of 2-102 also says the class "shall be made at the time of the preapplication interview". And 4-101(B)(2) lets the Board or the Planning Commission review the Administrator's class determination.
- **Mobile homes.** The county's Land Use page lists "Moving a mobile home on to your land" under Activity Notice. The row's notes mention it, but the body never says which permit a mobile home takes.
- **A misplaced cite.** "presented to the BoCC for approval of resolution" is in 2-102(B)'s opening, not (B)(1).
- **Fix:**
  1. Replace "nothing read places any part of the county in a metropolitan planning organization, so the state law likely doesn't reach unincorporated Yuma County" with: "the Census Bureau's American Community Survey counts fewer than 4,000 occupied homes in the whole county and 43 or fewer in each of those places (table B25003), so no part of the county is in a census designated place of 40,000 people, and the state law doesn't reach unincorporated Yuma County".
  2. In the "**A second or third home.**" bullet, change "(section 2-102(B)(1))" to "(section 2-102(B), (B)(1))". Change "who decides which permit applies (section 4-101(A), (B))" to "who decides which permit applies, subject to review by the Board or the Planning Commission (sections 2-102, 4-101(A), (B))".
  3. At the start of the "**Mobile homes.**" bullet add: "The county's Land Use page lists moving a mobile home onto your land under the Activity Notice Permit."
  4. Add a READ citation: "U.S. Census Bureau, American Community Survey table B25003 (saved b25003.dat), Yuma County and its census designated places", with the note "Occupied homes: county 3,957; Idalia 43, Joes 34, Kirk 18, Laird 5, Vernon 0."

**m3. Septic: "town" leaves out Wray and Yuma, which are cities; restore the variance bullet** (`edu-septic-yuma-county`; this answers the drafter's question 7).

- **"town".** NCHD 1.2.D reads "located within a municipality or special district that provides public sewer service". The Logan wording says "a town or special district". This row says it holds inside Wray, Yuma and Eckley, and two of the three are cities.
- **The variance bullet.** It was VERIFIED in Logan County against the same document. I read 1.8.A.1 ("Variances cannot be granted by staff") and 1.8.C.1 ("A Public Hearing must be held for all variance requests"), and Appendix A's checked "Allow LPHA determination for certain property line setback reductions" on the page image. It applies to Yuma County as written.
- **Same rules, same numbers.** These are the same NCHD rules with the same section numbers: one six-county document, and 1.2.B and 1.2.C name Yuma County.
- **Fix:**
  1. Change "for a property in a town or special district that provides public sewer service" to "for a property in a city, town or special district that provides public sewer service".
  2. Restore Logan's bullet word for word, after "**Licensed work.**": "- **Variances.** A variance is granted only by the Board of Health, after a public hearing, not by the department's staff, except that the Board lets the department decide certain property line setback reductions (sections 1.8.A.1, 1.8.C.1; Appendix A)."
  3. Add "1.8.A.1, 1.8.C.1" to the NCHD citation line. In the notes, replace "the variance bullet left out (its sections 1.8.A.1, 1.8.C.1 weren't reread this session)" with "the variance bullet restored at check round 1 (1.8.A.1, 1.8.C.1 and Appendix A read)".

**m4. Home occupation: citations miss 1-105(A) and the Land Use page, which also lists the exemption request** (`edu-home-occupation-yuma-county`; this answers the drafter's question 5).

- **The Land Use page.** It heads a section "Request for an Exemption from Land Use Permit – Home Occupations" above the 2-102(F) standards. That supports the fee schedule's listing.
- **Both texts.** The row's treatment, with both texts stated and the Administrator as the course, is right.
- **The "isn't exempt" sentence.** "isn't exempt, so if it changes the basic character or use ... needs a land use permit" fits 2-101(A) and 2-102(F)(1). The row already says that failing the standards is itself a violation.
- **Fix:**
  1. Change "while the code itself asks for no application" to "and the county's Land Use page lists a "Request for an Exemption from Land Use Permit – Home Occupations", while the code itself asks for no application".
  2. Add "1-105(A)" to the code citation line. Add a READ citation: "Yuma County, Land Use and Planning page, https://yumacounty.net/departments/land-use/, read 2026-12-14", with the note "Request for an Exemption from Land Use Permit – Home Occupations; repeats 2-102(F)."

**m5. Burn row: two wording slips** (`edu-burn-ban-controlled-burns-yuma-county`).

- **Who moved.** The April 30, 2024 page reads "Commissioner Weaver moved to set fees for not reporting controlled burns in Yuma County", seconded and passed unanimously. "the Board moved" isn't how a board acts.
- **"Can be read."** "Until the texts can be read" is process wording in landlord-facing text.
- **Fix:**
  1. Change "On April 30, 2024 the Board moved to set fees" to "On April 30, 2024 the Board passed a motion to set fees".
  2. Change "Until the texts can be read, the cautious course" to "Until the texts are available, the cautious course".

**m6. Right to farm: drop the row** (`edu-right-to-farm-yuma-county`; this answers the drafter's question 8).

- **It sets no rule.** Section 1-104 opens "It is the policy of the BoCC". (A) restates the state statute ("state law and County policy provides ...") and what residents "must be prepared to accept". (B) says landowners "are encouraged to learn about these rights and responsibilities". It sets no duty, permit, notice or penalty.
- **Its one sentence on landowners has nothing behind it.** That sentence ("Landowners are responsible for controlling weeds, keeping pets under control ... in accordance with County regulations") points to county regulations the corpus shows don't exist on the county site: no weed, dog or animal rules.
- **The bullets are the row's own.** The "Telling tenants" bullet is the row's own cautious course, with no county text behind it. The "Weeds, pets and fences" bullet gives the lease advice the state rows already give.
- **The library already declines such texts.** It treated Delta County's Resolution 99-R-020 ("a policy statement; not used") and Alamosa County's Right to Farm and Ranch resolution ("policy, read, no rental rule") this way. Logan's row is being dropped for a weaker basis.
- **Being in the adopted code doesn't help.** That puts the policy in force as policy, not as a rule a landlord or tenant must follow. The state rule is in 35-3.5-102 whatever the county says.
- **Fix:**
  - Drop the row and its 2 citation lines.
  - List it under "Not drafted": "Right to farm (Land Use Code 1-104): a policy statement restating C.R.S. 35-3.5-101 et seq.; no duty, notice or penalty; not used (as Delta, Alamosa, Logan)."
- **If it were kept:** the 1-104(A) quote should run on to "any one or more of which may naturally occur as a part of legal and non-negligent agricultural operations", and 1-105(A) belongs in its citation.

**m7. Household: the septic sentence's Regulation 43 sections aren't in the citation** (`edu-household-definition-yuma-county`).

- The body cites "Regulation 43 section 43.6.A.2.d, e", but the NCHD citation line names only "Appendix A". Logan's VERIFIED line reads "Appendix A (occupancy, 43.6.A.2.d & e)".
- **Fix:** change that line's citation to "..., Appendix A (occupancy, 43.6.A.2.d & e), ...". The row is otherwise clean.

## Drafter's questions

1. **Second homes.**
   - Stating 2-102(B)(1) and the fee schedule side by side, with the pre-application meeting as the course, is the right treatment.
   - "Major Land Use Permit by default" is a fair reading of 2-102(D) for a second home on under 35 acres. The row says it only through the general rule, and leaves the decision to the class determination.
   - Add the 2-102 preamble and 4-101(B)(2) (m2).
2. **Mobile homes.**
   - "The code's standards for mobile homes call for ..." is no wider than 5-104(H). Items 2 to 6 are written as findings ("will be adequate and safe"), and item 1 as a duty ("must place in escrow").
   - 5-104 has no scope sentence of its own. Unlike 5-102 and 5-103, it isn't limited to Minor and Major permits.
   - Add the Land Use page's Activity Notice listing (m2).
3. **ADU.** "Likely" was supportable, but the saved ACS table makes it certain, so the row can say "doesn't reach" (m2).
4. **Burns.**
   - **The tie between the minutes.** The June 12, 2025 page says the attorney "reviewed and finalized the edits for the Burn Ban Ordinance" and that Rockwell will "present it during the BOCC meeting on June 30th". The June 30 page, under the same emergency management heading, records "The group had the first reading of Ordinance 2025-1". So tying them by date and saying what each shows is fair.
   - **Adoption.** The July 15 page records the final reading and "Commissioner Weaver moved to adopt Ordinance 2025-1", which passed unanimously.
   - **The motion.** The April 30, 2024 fines are rightly quoted as the motion ("This motion will be followed by an official resolution"). The May 14, 2024 page records approval "with Amendments adding exemptions", so "the adopted resolution may differ" is the honest line.
   - **The course.** It is safe: report every burn, check for a ban, and require permission in the lease.
   - I read all five pages on their images. See m5 for the wording.
5. **Home occupations.** Both texts are stated fairly, and the Land Use page supports the request (m4). The "isn't exempt ... needs a land use permit" sentence fits 2-101(A) and 2-102(F)(1).
6. **Marijuana.** Leaving it out is right. There is more support than the log gives:
   - The Code Comparative Table records that Ordinance 2025-02 repealed the old 5-101 to 5-104.
   - The "OC, REVISION December 2025" instruction sheet removes pages "LUC5:15—LUC5:41", and Article 5 now ends at LUC5:13. So the old 5-104(K) to (M) texts were taken out of the code. Burial came back as Article 14, and marijuana and floodplain didn't.
   - Appendix C's "Article 16" describes an arrangement of articles the code doesn't have.

   Keep it as a LEAD. Add the December 2025 sheet to the "Not drafted" entry.
7. **Septic.** The reuse fits: the same NCHD document and the same section numbers, and 1.2.B and 1.2.C name Yuma County. What is specific to Yuma: "city, town" (m3); the variance bullet can come back (m3); and the county's own rules are 5-101(C) for all permits and 5-103(C) for Minor and Major permits only (S2).
8. **Right to farm.** Drop it (m6). It is a statement of policy, not a rule a landlord follows, and the library already declines such texts for Delta, Alamosa and Logan.
9. **Wording flips.**
   - I found no may/must flip in any quote, and no and/or change. 13-102's "and/or by hand delivery and by posting" is kept.
   - **Dropped conditions:** S2 (5-103's scope) and S1 (13-104, 13-102(A)(1)(a)(4) and (5), 13-103(A)(3)).
   - **Widened:** S2.

## Gaps searched

- **Article 13 in full:** 13-101 to 13-104. This found S1. 13-102(C) (an accelerated procedure for public endangerment) is optional and not a finding.
- **Article 5's scope sentences:** 5-101, 5-102 and 5-103. This found S2.
- **"owner-occupied", "reside", "rent", "lease" and "tenant" in the code:** no owner-occupancy or rental rule. The ADU paragraph's "doesn't require the owner to live on the parcel" holds.
- **"family", "household" and "occupan" in the code:** only the definitions, home occupation and burial uses. The household row holds.
- **"burn", "ban", "fire", "fireworks" and "restriction" over all minutes, text and OCR:** no burn ban declared under Ordinance 2025-1. The December 19, 2025 Local Disaster resolution (windstorm and fire) is not a burn ban.
- **"lodging", "ballot", "question" and "election" over all 2026 minutes:** only July 30, 2026's "future election ballot questions". The September 28, 2026 special meeting (one page, read in the OCR) records insurance and the landfill only.

## Closing test

- **Can close after their fixes and a clean round 2.** Each rests on the posted code current through October 14, 2026, the fee schedule, the NCHD rules or statutes, each dated:
  - `edu-second-dwelling-yuma-county` (S1, m2)
  - `edu-household-definition-yuma-county` (m7)
  - `edu-home-occupation-yuma-county` (S1, m4)
  - `edu-septic-yuma-county` (S2, m3)
- **Lodging tax: can also close after m1.** The drafter would keep it open. The row is stated as of DR 1003 and the rate table for July 2026, both current editions, and it tells the landlord to check the January 2027 list. A November 2026 ballot result is a recheck LEAD, not a missing primary source.
- **`edu-burn-ban-controlled-burns-yuma-county`:** stays NEEDS_REVIEW on the texts of Ordinance 2025-1 and Resolution 5.14.2024 A, which are not posted (`needs-taylor.md` item 73, Municode). Apply m5 meanwhile.
- **`edu-right-to-farm-yuma-county`:** drop (m6).
