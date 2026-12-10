# [Local law] Gunnison County (08051, unincorporated): independent check, round 1 (2026-12-10)

Checker: a fresh Claude Code agent, with no part in the drafting. Read-only on the repo apart from this report; nothing applied. No web fetching.

## Counts
- Rows checked: **8** (every row ending `-gunnison-county`, found by id). All are LANDLORD_EDUCATION, ADDS, inactive, NEEDS_REVIEW, jurisdiction 08051.
- Citation lines checked: **36** (33 READ, 3 LEAD).
  - Every line has 10 fields, ends in CRLF, and carries jurisdiction 08051, NEEDS_REVIEW and last_checked 2026-12-10.
  - There is no bare LF in `citations-local-CO.csv`, and `local-clauses-CO.csv` is LF.
- Findings: **3 serious, 13 minor**, plus 3 notes-only items. None of the serious findings is a misstatement found in the saved text. Each is a later instrument that sits on the county's own saved list and wasn't read.
- Apply script: `/tmp/claude-1000/s/073765674145/scratchpad/gn1/tools/apply-gunnison-county-r1.py`.
  - It makes 23 field edits in 8 rows: 10 body edits, 2 titles, 3 notes fixes for the Article 16 range, and 8 notes appends.
  - It changes 6 citation lines and adds 3 LEAD lines, each after the row's existing line it matches, which is kept.
  - It doesn't touch status or last_checked.
  - Tested on a scratch copy of the live files: `check-local.py` OK, 684 rows before and after, and no other row or byte changed. A second run on the edited copy refuses ("old text found 0 times").

## What was read
- **Process and records:**
  - `docs/local-law.md`, and the decision log section "Gunnison County: drafting (2026-12-10)" with its questions and the county slips it lists.
  - The 8 rows and their 36 citation lines.
  - For consistency, the VERIFIED Alamosa, Montezuma, Pitkin (deed-restricted), Delta, Summit, Fremont, Montrose, La Plata and Adams County rows, and today's Montezuma and Alamosa reports.
- **Hashes:**
  - `sha256sum -c MANIFEST.sha256` passes for all 237 entries.
  - All 98 `raw/` files match `SOURCES.txt`.
  - `fetch-log.tsv` has 98 lines, all HTTP 200.
  - The DR 1003 transcript and the rates workbook in `county-lodging-2026-12-02/` match their SOURCES lines.
- **County text** (pdftotext text, OCR, and the page images named here):
  - **STR licensing:** Resolution No. 2026-36, whole, in the OCR. On the images:
    - p. 3: adopted the 6th day of October 2026, effective January 1, 2027.
    - p. 6: 9-510.D to G with their letters, and no strikeouts.
    - Exhibit B (pp. 8-9) gives "Short-Term Rental License $150, renewal required every 3 years".
    - Also read: the county's Short-Term Rental Regulations PDF, the STR page (/1197) and the FAQ (answers 1-16).
  - **LUR sections:**
    - 2-102: Bed and breakfast, Residence, Recreational vehicle and RV park, Camping shelter, Primary, Secondary or accessory residence, Essential housing and Qualified household.
    - 9-101.A to F whole, 9-103 whole, 9-305.A to C.4, 9-509 whole, 9-601 to 9-604.A.
    - Article 16 whole: 16-101 to 16-118.
    - The LUR's own list of amendments.
  - **Special Area Regulations:**
    - Crested Butte South SAR: 1.1, 2, 3.1-3.4, 4 (Dwelling unit and its classes), 5.2.B, C.
    - Gunnison SAR: 4 (Residence, Essential housing ADU), 5.A.1-4, 5.B, 5.C, and 7 whole.
  - **OWTS Regulations:** title page, 2.C.1, 4.A.7, 4.C.1-3, 6.A.2.a-j, 14.A-C, 16.G, H, I, J, M, and Appendices B, C and D whole.
  - **Dogs:** Resolution No. 2018-30, whole, in the OCR. Page 3 on the image reads "January 1, 2019". Also the Dog Tags page.
  - **Fires:** Ordinances No. 8a, 14, 16 and 20, whole, in the OCR. Ordinance No. 14 p. 1 and Ordinance No. 20 p. 2 checked on the image.
  - **Housing and taxes:** the Current Owners page, the Housing Authority page and the Sales, Use & Marketing Taxes page.
  - **Resolution 2022-33** (IWUIC with amendments).
  - **The recorded-resolutions list** (`raw/res-archive-36.html`), all 754 titles from 2011 to 2026, searched by title.
  - Every image was deleted after reading.
- **State law** (the 2026 C.R.S. text in `_state/statutes/`, whole sections):
  - Title 30: 30-28-111(1), 30-28-124(1), (2) and (3)(a)-(b)(I), 30-15-102, 30-15-401(1)(n.5) and (s), (s.5), and 30-15-402.
  - Title 29: 29-25-112(1), 29-35-402(21) and 29-20-104(1)(e.5), (e.7).
  - Title 38: 38-12-301 whole.
  - Title 39: 39-26-704(3).
  - Title 25: 25-10-113.
  - Title 18: 18-1.3-503(1.5) and the 18-1.3-501(1)(a.5) table.
- **Data:**
  - DR 1003 transcript: the LMD table "Gunnison County 4%", and no Gunnison row among the county lodging districts.
  - Rates workbook, Gunnison rows: UNINCORPORATED 400206 (4.9) and 400209 (5.4), plus OHIO 400045 and SOMERSET 400056 (3.9 each: state 2.9, county 1).
  - Census place list: Somerset CDP is the county's only CDP. The five incorporated places are Gunnison, Crested Butte, Mount Crested Butte, Marble and Pitkin.
- **Parents:** checked in a joined copy (`library.py join`; the copy is deleted).
  - `no-sublet-assign`, `edu-rent-tax-co`, `edu-no-single-family-zone-lease-limit-rule-co`, `edu-accessory-dwelling-unit-co`, `edu-rent-control-co`, `pet-policy`, `edu-fire-code-standard-co` and `edu-habitability-operational-duties-co` all exist and are tagged CO.
  - The topic keys match their parents, except the fire row's `fire-safety-grilling`, which follows the VERIFIED Alamosa, Montezuma and Montrose fire rows.
- **Quotes:**
  - All 7 body quotes of 12 characters or more were found in the saved text, normalized to alphanumerics (`gn1/tools/qc.py`). The one "miss" is a span between the fire row's "red flag" and the next quote mark. The definition quote itself was found in Ordinance No. 14 and on its image.
  - These 12 planted near-misses are all absent, as they should be:
    - "The owner or on-site manager may live off the premises"
    - "There is compensation to the owner or lessee of the parcel involved"
    - "shall not be considered to be uninhabitable residences"
    - "earns less than 100 percent of the AMI ..."
    - "... determined by the Gunnison County Board of Adjustment"
    - "... cigars or the like inside of a permanent enclosed structure"
    - "shall not be responsible for maintenance of an OWTS even if"
    - "a liquid fueled or gas fueled grill"
    - "Leash not more than six feet"
    - "for more than thirty (30) minutes"
    - "single-time grace period of 60 days"
    - "within 48 hours of notification shall be considered a violation"

## Confirmed without change
- **Figures, against the source:**
  - **STR licensing:** 30 days; January 1 and January 30, 2027; October 6, 2026; three years; 60 days; 24 hours.
  - **Bed and breakfasts and camping:** five rooms; 30 consecutive days; 14 days in three months; one permit a year; 180 days; 150 feet.
  - **Housing:** 1,200 sq. ft.; one-third and 1,000 sq. ft.; 120 percent; 86 units; 5-10, 11-17 and 18 units with 10, 20 and 30 percent.
  - **Dogs:** four months; 30 days; $20, $10, $5 and $25; March 1; December 31; ten feet; 20 minutes; three days; five days; $100, $250, $500 and $1,000; $100 and 30 days.
  - **State penalties:** $300 or ten days; 120 days or $750; $100 to $2,650 with the presumptive $500, $1,000 and $2,650; $3,000; 10 percent; $1,000 plus the $10 surcharge.
  - **Fires:** $500 and $1,000; $100, $500 and $1,000; $10.
  - **Septic:** two business days; 48 hours; 30 days; five days; four years; September 15; 60 days; October 15; every third year; $50 a day.
  - **Taxes:** 4, 1, 2.9, 1.5, 4.9 and 5.4 percent.
- **Who bears each duty:**
  - **STR:** the licence is in the owner's name and the owner is "ultimately responsible". The owner's agent must respond within 24 hours, and failing to is a violation.
  - **Septic:** the owner is "ultimately" responsible even where a tenant is contractually assigned the work. The "owner or occupant" must get a repair permit and allow access.
  - **Dogs:** every person who owns a dog more than four months old needs a licence. "Owner/Caretaker" is defined whole, and owners are jointly and severally liable.
  - **Fires:** "Any person who initiates".
  - **Camping:** the landowner and the landowner's guests, with no compensation to the "owner or lessee".
  - **Bed and breakfasts:** the owner or on-site manager.
  - All of these are as the sources say.
- **Definitions given whole where the row relies on them:** STR (both exclusions), Vicious Dog (all four limbs, the trespass, teasing and crime exception, the good-faith-defence sentence and the police-dog exclusion), Dog at Large with its exceptions, Leash, Owner/Caretaker (the minor's-parent sentence is left out, which is harmless), open fire with its stove exclusion, Essential housing, Qualified household, and Bed and breakfast.
- **Closed lists:**
  - The Appendix B transfer-of-title exemptions a-g are whole.
  - The 9-509.C conditions 1-6 are whole.
  - 9-509.D 1-2 are whole.
  - The 16.J.1 list is given with "the list also covers contractors and cleaners".
  - Gunnison SAR 7.A and B.1-B.3 are whole; B.4 (rounding) is left out, as the notes say.
- **Penalties against the right law:**
  - The LUR-based rows (STR, RV, secondary residence) use Article 16 and 30-28-124 as amended by HB 26-1239. The (1)(a), (d), (f), (2)(c) and (3)(a) wording matches the 2026 text and the VERIFIED Alamosa, Delta and Fremont paragraph.
  - The dog row uses 30-15-102 with 18-1.3-503(1.5) and 18-1.3-501(1)(a.5): a petty offense, and a class 2 misdemeanor where there is bodily injury. That is correct.
  - The fire row uses 30-15-402(1), (2)(a). Its source note shows "(1) amended, (HB 26-1239) ... effective August 12", so the "as amended effective August 12, 2026" wording is right.
  - The septic row uses 25-10-113, whose (1)(a)-(g) and (2) match 16.J.
- **The STR licence's start and who needs it:**
  - The licence is needed to operate or advertise from January 1, 2027, with the one-time 30-day grace period. The county's "January 30, 2027" is given as the county's statement.
  - Only unincorporated land needs it: FAQ 9 says a property in the city or the towns doesn't, and FAQ 8 says CB South does.
  - The county page's "On October 6, 2027" is a slip, as the notes say. The recorded copy, p. 3 on the image, reads October 2026.
- **The deed-restricted row against 38-12-301 and 29-20-104 (Pitkin's lesson):**
  - The paragraph is the VERIFIED Pitkin wording, word for word apart from the agency name.
  - Read against 38-12-301(1)-(5) whole and 29-20-104(1)(e.5), (e.7): (2)(a), (2)(b) and (5) are correctly given.
  - The (e.5) limit "never allows control of rent on existing units" is kept.
  - It is right that (5)'s housing-authority carve-out is stated as not impairing the county's own management. Nothing in the row says 301 lets a county cap rent on an existing unit.
- **The secondary residence row against the state ADU law:**
  - 29-35-402(21)(b) reaches only the part of a county inside both a CDP of 40,000 or more and an MPO.
  - Somerset CDP is the only CDP in Gunnison County and is tiny.
  - So no part of unincorporated Gunnison County is a subject jurisdiction. "Doesn't appear to reach" is, if anything, too cautious, and is harmless.
  - The statement that 9-101 and SAR 5.2.C don't require owner-occupancy or limit renting holds. A search of the LUR, CB South SAR and Gunnison SAR finds no "owner-occup", "reside on" or rent limit apart from the B&B's 9-103.B.3.
- **Flags: agree, none.**
  - `edu-no-single-family-zone-lease-limit-rule-co` says no Colorado statute limits letting a house in a single-family zone. Its body already says that zoning and STR licensing are live locally, so no Gunnison rule makes a silence sentence in it untrue.
  - The B&B residence rule governs a different use, the STR licence carries no owner-occupancy condition, and the RV rule isn't about a single-family home.
  - Agree too with no flag on the four other parents.
- **Research wording:** none in any title or body. A search for row, search, drafted, verified, OCR, note, corpus, slip and similar finds only "leash or lead".
- **Parents and topic keys:** see above. The groups and rule types follow the VERIFIED county rows of the same kinds.
- **Citation lines:** 10 fields each, with READ and LEAD used correctly. The 3 LEADs are the LMD formation, the Housing Authority guidelines and 13-21-124, which the row only names.

## Code currency: which rows can be VERIFIED and which must wait
The drafter's notes say that the 2022-2025 resolutions weren't opened, and that the 2026 list "starts at 2026-10". The saved list (`raw/res-archive-36.html`) in fact carries every recorded resolution from 2011-01 to 2026-36, including 2026-1 to 2026-9. I read all 754 titles. The result:
- **The LUR is current apart from 2026-36.**
  - The list's LUR amendments since 2019 are 2019-6, 2019-11 (a correction to 2016-6), 2020-30, 2021-24, 2022-34, 2023-38, 2026-10 and 2026-36.
  - Every one but 2026-36 is in the LUR's own list of amendments, and 2026-36 was read whole.
  - 2024-12 (Board of Adjustment duties) predates 2026-36, whose 9-510.I sends appeals to that Board.
- **The Gunnison SAR is current.** It was adopted November 18, 2025 (2025-30), and no later amendment is listed.
- **The OWTS Regulations are current.** 2021-10 (May 4, 2021) and 2026-19 (May 5, 2026) match the title page, and nothing later is listed.
- **Three instruments on the list bear on rows and weren't read:** 2022-18 (dogs), 2026-3 with earlier like resolutions (fires), and 2025-16 (Crested Butte South SAR). See S1 to S3.
- **So:**
  - With the minor fixes applied, these rows can close by round 2: STR, lodging tax, RV, deed-restricted housing and septic.
  - These rows must wait until the drafter fetches and reads the named instrument: dogs (S1), open fires (S2) and the secondary residence row (S3).

## Serious findings
**S1. Dogs: Resolution 2022-18 amends the dog resolution's penalties and wasn't read.** (`edu-dogs-gunnison-county`)
- **What the list shows:** Resolution 2022-18 is titled "A Resolution Amending Resolution No. 2018-30 Governing the Control and Licensing of Dogs in Unincorporated Gunnison County, Colorado to Clarify Penalties for Certain Violations" (Archive.aspx?ADID=4603).
- **What it affects:** the row's whole penalty paragraph rests on 2018-30's Article VII as first adopted:
  - the $100, $250, $500 and $1,000 schedule;
  - the class 2 misdemeanor for bodily injury;
  - the rabies-law misdemeanor;
  - and "How the resolution's $500 and $1,000 figures fit with that is for the courts".
- **Why the notes miss it:** they say 2018-30 has "no later amendment on the county's ordinance list". That is true of the ordinance page (/174), but resolutions aren't on that page, and the dog rules are a resolution.
- **Why serious:** the stated penalties, and the row's for-the-courts sentence, may no longer be the law. 2022-18 likely conformed the penalties to SB 21-271, as Ordinance No. 20 did for the fire ordinances.
- **Fix (the drafter):**
  - Fetch 2022-18 and read it whole, on the image where it amends text.
  - Restate Article VII as amended, and redo or drop the "for the courts" sentence.
  - Re-read whether anything else in 2018-30 changed.
  - The script adds a LEAD line and a notes sentence only. The row stays NEEDS_REVIEW.

**S2. Open fires: Resolution 2026-3 sets fire restriction stages and exemptions and wasn't read. The notes misstate the list.** (`edu-open-fires-gunnison-county`)
- **What the list shows:**
  - Resolution 2026-3, "A Resolution ... Pertaining to Open Fire Bans and the Imposition of Fire Restriction Stages and Exemptions" (ADID=9853).
  - Like resolutions for earlier years: 2021-16, 2022-13, 2023-16, 2024-8 and 2025-4.
  - In 2020-2021, Stage 1 and Stage 2 resolutions.
- **What it affects:**
  - The row's ban bullet and its gas-grill course: "whether a gas grill counts is for the courts; the cautious course ... is no outdoor grilling unless the ban resolution allows gas grills".
  - The closing advice.
  - The current resolution's stages and exemptions are exactly what decides grills, fire pits and smoking under a ban, and may already be in force for 2026.
- **Errors in the notes:**
  - The notes say "no fire ban resolution is among the 2026 resolutions posted (first-page OCR of 2026-10 to 2026-35)".
  - The log says the posted list "starts at 2026-10" and that 2026-9 "isn't among the resolutions posted".
  - Both are wrong: 2026-1 to 2026-9 are on the saved list, with their links.
- **A related point in Ordinance No. 8a:** its section 2 ratifies Resolution 96-17, which banned open fires "as of May 15, 1996" with no end. Whether a later resolution lifted it isn't known from the saved text.
- **Fix (the drafter):**
  - Fetch 2026-3, and the latest of the earlier ones if 2026-3 refers to them. Read them whole.
  - State the stages and exemptions, and how a stage is declared and released.
  - Settle or keep the gas-grill sentence by what 2026-3 says.
  - Say whether 96-17 still stands, or keep that "not known" in notes only.
  - Correct the log's statement about the list.
  - The script adds a LEAD line and a notes sentence only.

**S3. Secondary residences: Resolution 2025-16 amends the Crested Butte South SAR and wasn't read.** (`edu-secondary-residence-gunnison-county`)
- **The gap:**
  - Resolution 2025-16 is "A Resolution Approving an Amendment to the Crested Butte South Special Area Regulations" (ADID=9156).
  - The copy read is dated March 2025 (PDF created March 25, 2025).
  - Its 1.1 list of amendments ends at 2023-8 and doesn't name 2025-16.
- **What it affects:** the row's CB South bullet states 5.2.C's ADU conditions (one-third, 1,000 sq. ft., same title, own access and kitchen) and section 2's more-restrictive rule. Either may have changed.
- **The 2.C reference:** the notes call the 2.C cross-reference in 9-603.C.3 a slip. That is correct, but it isn't this finding.
- **Fix:**
  - Fetch and read 2025-16.
  - If it postdates the copy and touches 3.1, 2 or 5.2, restate from it. If it is what the March 2025 copy already contains, say so in notes.
  - The script adds a LEAD line and notes. The row's other parts are correct; see m7 for one addition.

## Minor findings
**m1. STR title says more than the definition.** "Stays Under 30 Days Need a County License" also reaches a room let for a few nights. But 2-102 defines an STR as "the rental of a residential dwelling unit" and excludes "rentals of individual rooms or spaces within a residential dwelling unit".
- Fix: "Renting a Home for Under 30 Days Needs a County License From January 1, 2027; ...". The rest of the title is unchanged.

**m2. STR fee: a binding source exists.** The row gives the $150 as "the county's page". Exhibit B of Resolution No. 2026-36 (recorded p. 9) adopts "Short-Term Rental License $150, renewal required every 3 years".
- Fix: "The fee schedule adopted with the license sets the fee at $150 (Resolution No. 2026-36, Exhibit B), and the county's questions and answers say ...".
- The 2026-36 citation line gains "; Exhibit B (fee schedule: Short-Term Rental License)".
- Resolution item 4 adjusts the land use fee schedules yearly. The row doesn't promise $150 for ever, so no more is needed.

**m3. Lodging: the rate list leaves out two unincorporated places.** "The state's rate table lists two rates for the unincorporated county" is true of the rows labelled UNINCORPORATED. The same table also lists OHIO (400045) and SOMERSET (400056), both unincorporated, at 3.9 percent (state 2.9, county 1). These are the places the county page says the transportation tax skips, so a landlord there would get a wrong figure.
- Fix: after the 5.4 percent parenthesis, add ", and lists Ohio and Somerset, unincorporated communities, at 3.9 percent (2.9 percent state and 1 percent county)".

**m4. Lodging: the platform-only course doesn't hold for the stricter reading (question 2).** The regulation's own text is stricter than the county page: 9-510.F.7 ("The applicant shall provide a valid Colorado Account Number") and F.8.a ask every applicant. So "Ask the Community Development Department which applies to you" leaves the landlord on the weaker reading, and sends them to an office for a point the text settles.
- Fix: "Because the regulation asks every applicant for one, the cautious course is to get a Colorado Account Number before applying, get the platform's written confirmation ..., and collect and remit any it doesn't yourself."

**m5. RV title overstates.** "Short, Unpaid Camping Only" is too narrow: a Long-Term Camping Permit allows up to 180 days (9-509.B, E), and 9-509 says nothing about payment under it.
- Fix: "Living in an RV or Tent: Only Limited Camping, and Renting RV or Tent Space Needs a Land Use Change Permit".

**m6. RV: the advice not to rent one as a place to live has a firmer basis in the LUR (question 3).** 9-305.B requires a Land Use Change Permit for an RV park or campground. 9-305.C.3 says RV parks "shall be designed and constructed for seasonal operation only, and shall not accommodate year around residency", except for the owner's or caretaker's permanent residence. With 2-102's not-habitable sentence and 9-509.C.3, that supports the course without leaning on the FAQ.
- Fix: add one sentence after the 9-509.B, E sentence, citing 9-305.B and C.3. The citation line gains "9-305.B, C.3".

**m7. Secondary residences: the Gunnison SAR exemption is given for the south transition area only.** 5.B.3.b gives the same exemption in the north urban transition area, "with a legally established single-family residence as of the effective date of these SAR". 5.C.3.a covers the south area with "a legally established primary residence".
- Fix: state both, citing 5.B.3.b. The citation line gains 5.B.3.b.

**m8. Deed-restricted: "only if" makes the fee exemptions a closed list they aren't.** The row says these homes are exempt from the workforce fee "only if" deed-restricted. But 9-603.C also exempts same-size reconstruction (C.1), additions of 500 sq. ft. or less (C.2) and income-qualified owner-builders (C.6), none of which needs a deed restriction.
- Fix: "The county's workforce housing fee exempts an integrated secondary residence, or individual mobile homes and mobile home communities, that are deed-restricted for occupancy by qualified households, and residences built and deed-restricted as essential housing (section 9-603.C.3 to C.5)."

**m9. Deed-restricted: the cautious course names one office where the restriction may name another.** The Current Owners page says GCHA also administers the City of Gunnison's restrictions, and that there "final determinations rest with the City". County signatory resolutions (2021-1, 2024-23) show the county itself signs restrictions. The body that decides is the one the recorded restriction names.
- Fix: "The cautious course is to ask in writing, before leasing a deed-restricted home, the Housing Authority and any other body the recorded restriction names to administer it, keep the answers, and verify that the household qualifies before it moves in."
- On question 5: the row is worth keeping. The definitions, the fee exemptions, SAR 7 and the state paragraph add to the parent. Leaving SAR 7's (e.5) status to the courts is right.

**m10. Dogs: the muzzle is in addition to a leash.** IV.3.B: "Place upon the Dog a muzzle, in addition to the use of a Leash, whenever any Vicious Dog is taken ... upon any public street". The row's "must also wear a muzzle", after three control options, reads as if a tether or enclosure plus a muzzle would do in public.
- Fix: "must wear a muzzle as well as a leash".

**m11. Dogs: the cautious course doesn't hold for a vicious dog (the stricter case).** The course has the tenant leash the dog "off the rented property". But IV.3.A requires a vicious dog to be kept "At all times" on a leash of ten feet or less, on an unbreakable tether that can't reach a public way, or in a locked ten-foot enclosure. That applies on the rented property too. This is the same gap round 3 found in Montezuma's dog row.
- Fix: before "and to act on complaints", add: "to keep any dog that meets the resolution's definition of a vicious dog leashed, tethered or enclosed as described above at all times, the rented property included, and muzzled as well as leashed in public".
- On question 6: the landlord-as-caretaker point is rightly left to the courts. The tenant-facing course answers it either way once m11 is in.

**m12. Septic: the Crested Butte district's own exception is dropped.** Appendix C section 6 allows a yearly self-certification inspection, by a person the county approves and on its form, for up to five years or the period the inspector states, whichever is less. It applies where an inspection certifies the system works as designed, the certified inspector states in writing that a yearly inspection may not be needed, and section 14.D doesn't require one. The row states 5.a's yearly inspection without it.
- Fix: one clause after "by October 15 of each year", citing sections 5.a, 6 and 7.

**m13. Article 16's range.** The notes and three citation lines say "Article 16 read whole (16-101 to 16-113)", but the article runs to 16-118. I read 16-114 to 16-118 (no county liability, responsibility not lessened, no waivers, development improvement agreements), and nothing there bears on the rows.
- Fix: "16-118" in the three notes and the three citation lines.

## Notes only (no change proposed)
- **n1.** Resolution 2022-33 adopts the 2021 IWUIC with a new 603.2.4 hardened zone (0-5 feet). The IWUIC's defensible-space maintenance duties could reach existing homes in mapped wildland-urban interface areas. 2026-9 (the Colorado Wildfire Resiliency Code, unread) may replace it.
  - The drafting call that these are construction codes stands for this round. The drafter may want to add 2026-9 to the leads and say in notes whether either reaches maintenance of an existing rental.
- **n2.** 30-15-401(1)(n.5)(III) says the ban power doesn't affect agricultural producers' burning on their property. This isn't a rental point, so no change; note it if the fire row is redrafted from 2026-3.
- **n3.** OWTS 4.C.1 adds "at reasonable times and upon reasonable notice" to the county's entry. The row's access bullet follows 4.C.2, the occupant's duty, as written. No change.

## Answers to the drafter's questions
1. **Drafting the STR row now:** yes. It is adopted and recorded, dated, and says "From January 1, 2027". The FAQ's no-transfer statement is fairly given as the county's (FAQ 11).
2. **Platform hosts and the Colorado Account Number:** no, don't send the landlord to ask. See m4: the regulation's own text settles it on the stricter side.
3. **Camping under 9-509.C:** "for the courts" is right for a tenant camping under 9-509.C. The no-rent advice is supported, and more firmly with 9-305.C.3 (m6). The row correctly doesn't say the Long-Term Camping Permit allows a charge.
4. **The 9-101.D heading conflict:** following D.1 is right. The heading and D.1 conflict, and the row states the more specific text. The silence sentence holds (see "Confirmed").
5. **The deed-restricted row:** keep it (m8, m9).
6. **Dogs:** see m11 and S1. The recitals' $1,000 and 90 days don't matter. The operative Article VII, as amended by 2022-18, is what to state.
7. **Fires:** "start" for "initiates" is fine. The gas-grill sentence waits on 2026-3 (S2).
8. **"may"/"must", "and"/"or" and exceptions:** see m8 (a list made closed), m10 (and/also), m11 and m12 (exceptions or stricter cases). No other flips were found.

## Rule 80: passages last edited (for the drafter's read against the source after applying)
- `edu-short-term-rental-gunnison-county`:
  - The title.
  - The body sentence "The fee schedule adopted with the license sets the fee at $150 (Resolution No. 2026-36, Exhibit B), ..." (Exhibit B, recorded p. 9).
- `edu-lodging-tax-gunnison-county`, body:
  - The Ohio and Somerset clause (workbook rows 400045 and 400056).
  - The sentence "Because the regulation asks every applicant for one, the cautious course is to get a Colorado Account Number before applying, ..." (9-510.F.7, F.8.a).
- `edu-rv-camping-gunnison-county`:
  - The title.
  - The new 9-305.B, C.3 sentence.
- `edu-secondary-residence-gunnison-county`, body: the Gunnison SAR sentence now citing 5.A.4.a, 5.B.3.b and 5.C.3.a.
- `edu-deed-restricted-housing-gunnison-county`, body:
  - The fee-exemption sentence (9-603.C.3 to C.5).
  - The cautious course naming "any other body the recorded restriction names".
- `edu-dogs-gunnison-county`, body:
  - "must wear a muzzle as well as a leash" (IV.3.B).
  - The cautious course's vicious-dog clause (IV.3.A).
- `edu-septic-gunnison-county`, body: the self-certification clause (Appendix C, section 6).
- After S1 to S3, every passage the drafter rewrites from 2022-18, 2026-3 and 2025-16.

## Apply script
- Usage: `python3 -I /tmp/claude-1000/s/073765674145/scratchpad/gn1/tools/apply-gunnison-county-r1.py [--dry-run] [--root REPO_ROOT]`
  - The default root is `/home/tsteinbaugh/property-manager-landlord-app`, which means the live files.
  - `--dry-run` prints each edit and writes nothing.
  - Any other argument is refused.
- How it edits:
  - **Clauses:** each edit names the row id and field. Its old text must occur exactly once in that row's record and in that field. The parsed row must differ only in that field, and the field count must stay the same.
  - **Citations:** each old line must occur exactly once as a whole CRLF line, and each new line must have 10 fields.
  - The clauses file must be LF and the citations file CRLF.
  - Any failure refuses the whole run before anything is written.
- How it writes:
  - Everything outside the 8 records and the 9 matched citation lines is written back byte for byte.
  - It reads the live files at run time, so rows other units append meanwhile are kept.
  - Each file is written to a temporary file and renamed over the original.
