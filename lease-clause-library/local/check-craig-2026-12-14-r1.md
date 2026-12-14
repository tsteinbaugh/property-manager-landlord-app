# Craig city (GEOID 0817760): independent check, round 1 (2026-12-14)

Scope: the 10 Craig rows in `local-clauses-CO.csv` (ids ending `-craig`; all LANDLORD_EDUCATION, NEEDS_REVIEW, inactive, ADDS) and their 56 lines in `citations-local-CO.csv`, as drafted in commit a711a77. I read them against the saved corpus (`~/local-corpus-build/CO/craig/`: `raw/`, `txt/`, `ocr/`, `derived/`), the DR 1003 transcript and rate workbook (`~/local-corpus-build/CO/county-lodging-2026-12-02/`), the saved 2026 C.R.S. (titles 25, 30, 31, 38 and 39, last table-of-contents match) and the parent rows (read through `library.py`). Moffat County has no rows (COULD_NOT_CHECK in `places-CO.csv`; `~/local-corpus-build/CO/moffat-county/` holds only the refusal), so there is no county row to compare against or point to. I edited no row, left status and last_checked alone, and made no web request.

**Result: 1 serious and 10 minor findings.** Nine rows can close after their fixes and a clean round 2. One row waits on Municode (see "Closing test").

## Integrity

- **Hashes.** All 98 `raw/` files in `SOURCES.txt` check out (`sha256sum -c`, 0 failures). The DR 1003 transcript and the rate workbook match their own `SOURCES.txt` hashes.
- **Page images.** I read these on the image, not the text layer:
  - Ordinance No. 1179, PDF pages 4 to 7: 16.03.130(B) and (C), 16.03.135, 16.03.140, 16.03.155, 16.03.160, 16.03.165, 16.03.170 and 16.03.175 match the transcription. The first reading was signed April 14, 2026 (7-0, sealed); the second-reading block is blank.
  - Ordinance No. 1073, PDF page 17: 3.16.055 reads "two and one-quarter percent (2 ¼%) Sales Tax".
  - Ordinance No. 1182, PDF pages 6 and 7: 13.41.010(B) to (E) and 13.41.050 (see m5). The first reading was signed April 28, 2026, 7-0.
  - Ordinance No. 1183, PDF page 1: 8.02.020(D), 8.02.030(D) and 8.02.080(B) and (M) (see m4).
  - City of Craig Sales Tax Return (`raw/doc__City_of_Craig_Tax_Form.pdf`, rendered at 110 dpi): see S1.
- **Adoption.** The minutes record the second readings:
  - Ordinance No. 1179: April 28, 2026, 7-0. Resolution No. 14 (2026) was approved the same night, 7-0.
  - Ordinance No. 1182: May 12, 2026, 7-0.
  - Ordinances No. 1183 and No. 1184: June 23, 2026, each 5-0.
  - No amendment is noted for any of them. The rows' adoption dates are right.
- **Quotes.** I wrote my own checker (in the scratchpad, not the repo). It matched all 54 double-quoted passages in the 10 titles and bodies against `txt/`, `ocr/`, `derived/image-reads-2026-12-14.txt`, the DR 1003 transcript and the C.R.S. titles, with whitespace, quote marks, hyphens and "¼" normalized:
  - 53 were found exactly.
  - 1 was found once punctuation was ignored: the permits page's "...primary residence: Plumbing, Mechanical, and Electrical permits". The page prints that as a list item after the colon, so the quote is fair.
  - I planted ten near-misses, and all ten were reported absent: "two and one-half percent (2 1/2%) Sales Tax", "maximum of three (3) people per legal bedroom", "six (6) hens", "LIEN ... AFTER SIXTY DAYS", "fifty dollars ($50.00) for a first offense", "thirty-one (31) consecutive days", "over four (4) feet", "levying a sales tax", "remain in the tenant's name", "within thirty (30) days of the department's written notice".
  - One planned near-miss, "four percent (4%) Sales Tax", was found. It turned out to be the real text of 3.16.050, so it was not a near-miss and I replaced it.
- **check-local.py:** `check-local: OK`.
- **Figures.**
  - The rate workbook's CRAIG row (420004, MOFFAT (CRAIG IGA), Self-collected, 8.9: State 2.9, County 2, City 4) matches the row.
  - The 2026 Utility Billing Information matches the utility row: $36.45, $49.95, $12.60, $11.50, $3.70 per 1,000 gallons, a $15 penalty, a $60 reconnect fee, a $5 start fee, $707, the 20th and January 1, 2024.
  - Ordinances No. 1172 and No. 1173 match: sewer $49.95, collection $12.60, landfill $11.50, effective January 1, 2026.
  - Resolution No. 14 (2026) matches: $75, $0, $50 and $150, non-refundable unless the law requires.
  - Resolution No. 14 (2024), items 10 and 11, matches: 10 percent with a $15 minimum, and 1.5 percent a month.
- **Parents and topics.** All 10 parent rows exist and are active, tagged CO. The parent and topic pairs follow earlier VERIFIED places (STR to sublet-assign, lodging to rent-tax, and so on). No row says a state row is untrue, and no flag is needed.
- **Fair housing.** The STR guest limit is stated as an STR standard, with a sentence saying it doesn't limit an ordinary lease. No definition is stated as a limit on ordinary leases.
- **Research notes.** None in any bodyText or title.
- **State-law sentences.** I read 30-11-107.5(1), (2) and (3)(b), 31-15-401(1)(c), 38-12-103(1)(b)(II), 39-26-104(1)(f), 39-26-704(3)(a) and (b), and 25-8-103(8.3). Each is stated correctly, except as noted in m2.

## Findings

### Serious

**S1. The city's own return taxes hotel accommodations at 2.25 percent instead of 4 percent, but the row reads as 4 percent plus 2¼** (`edu-lodging-tax-craig`).

- The city's Sales Tax Return (`City of Craig Tax Form.pdf`, linked from the Sales Tax page's forms) works like this:
  - Line 3K deducts "Hotel Accommodations (Carried to Line 1 - 2.25% Tax Rate)" from the base taxed at "4% Rate" (line 5).
  - Line 7 then taxes them as "Net Taxable at 2.25% Tax Rate".
  - So the city taxes accommodations at 2.25 percent in place of its 4 percent rate, not on top of it.
- The chapter's own words leave this open:
  - 3.16.030 and 3.16.050 reach the services "taxable pursuant to Section 39-26-104", and 39-26-104(1)(f) includes rooms or accommodations.
  - 3.16.055 then imposes "a two and one-quarter percent (2 ¼%) Sales Tax" on accommodations.
- The row quotes 3.16.050's reach to 39-26-104 services right after the 2¼ percent tax. Its closing paragraph gives the 8.9 percent combined rate (city 4) as Craig's rate. Its title pairs "Its Own 4 Percent Sales Tax and a 2 1/4 Percent Tax".
- A landlord with short stays would read the city's share as 4 plus 2¼, or 4, when the city's return gives 2.25. That is a wrong collection figure, which is the main thing this row is for.
- **Fix:**
  1. Title: "Taxes on Rent: The City Taxes Short-Term Sleeping Accommodations at 2 1/4 Percent Under Its Own Sales Tax, and the County's 2 Percent Lodging Tax Is Listed Across Moffat County".
  2. Replace the "**Short stays.**" bullet with:
     "- **Short stays.** "There is imposed upon all sale and purchases of accommodations from hotels, motels and establishments leasing or renting overnight and short-term sleeping accommodations to the public a two and one-quarter percent (2 1/4%) Sales Tax" (section 3.16.055). The city's general sales tax is 4 percent (section 3.16.050), but the city's own sales tax return takes hotel accommodations out of the amount taxed at 4 percent and taxes them at 2.25 percent (City of Craig Sales Tax Return, lines 3K, 5 and 7), so the city's tax on a short stay is 2.25 percent, not 4 percent and not both. Whether a whole home let for short stays is one of the "establishments leasing or renting overnight and short-term sleeping accommodations" isn't settled by the words; the city's short-term rental license assumes lodging taxes are being paid (see the city's entry on short stays), so register with the city and collect."
  3. In the closing paragraph, after "(Colorado Department of Revenue, Colorado Jurisdiction Codes and Rates, July-December 2026)." add: "That is the general rate; on short stays the city's share is 2.25 percent (see above), and the county's lodging tax may apply on top."
  4. Add a READ citation line: "City of Craig, Sales Tax Return (City of Craig Tax Form), https://cms3.revize.com/revize/craigco/Finance Dept/City of Craig Tax Form.pdf, read 2026-12-14", with the note "Lines 3K, 5, 7, 8: hotel accommodations deducted from the 4% base and taxed at 2.25%; 15A, 15B penalty and interest."
  5. In the notes, record: "City sales tax return lines 3K and 7: accommodations taxed at 2.25% in place of 4% (check round 1, S1); 3.16.030 and 3.16.050 alone would reach 39-26-104(1)(f)."

### Minor

**m1. County lodging tax: keep "not settled by the words", but the course should be to collect, and three more sources belong in the row** (`edu-lodging-tax-craig`; this answers the drafter's question 1).

The sources lean toward the county tax applying inside Craig:

- **The city's tax.** 3.16.055 is a "Sales Tax" in the sales tax chapter, and the city's return applies it as a reduced sales tax rate in place of the 4 percent rate (S1). It is not a separate lodging tax. The city's September 2026 financial report has no lodging tax line.
- **The state's list.** The Department of Revenue collects and administers the county tax (30-11-107.5(2)(a)). Its DR 1003 lists "Moffat County limits" with no town left out, while it names left-out towns for 13 other counties.
- **The statute's ballot rule.** 30-11-107.5(3)(b)(I) has the county's ballot proposal "describe any municipality within the county that has such a tax and is therefore excluded". So the exclusion is fixed when the county's tax is put to the voters, and the state's list reflects it.
- **The city's own application.** It asks: "Does the applicant have a current or has applied for State and Lodging Tax license?" It also requires a "Copy of Lodging Tax License or proof of 3rd party remittance".
- **What can't be settled.** The Moffat County resolution and ballot can't be read (the county site refuses the shell), so "not settled by the words" is still the honest line.

The row's "ask the Department of Revenue in writing which applies" suggests that only one of the two taxes applies. Both may.

**Fix:**

1. Replace the last two sentences of the "**County lodging tax.**" bullet ("Craig's 2 1/4 percent tax ... which applies.") with:
   "Craig's 2 1/4 percent tax on sleeping accommodations is a sales tax under its own sales tax chapter, which the city's return applies as a lower sales tax rate rather than as a separate lodging tax; the county's tax doesn't apply in a town or city the county's ballot proposal named as having its own lodging tax (C.R.S. 30-11-107.5(3)(b)(I)), and the state's list names none in Moffat County. The city's short-term rental application also asks for a state and lodging tax license or proof that a booking platform pays the taxes. Whether Craig's tax counts as a municipal lodging tax isn't settled by the statute's words, so the cautious course is to register with the Colorado Department of Revenue and collect the county's lodging tax on short stays in Craig, filing the state's County Lodging Tax Return (DR 1485), unless the Department tells you in writing that it doesn't apply in Craig."
2. Add citations:
   - READ: "C.R.S. 30-11-107.5(2) and (3)(b)(I) (2026), read in the saved 2026 C.R.S. title 30"
   - READ: "City of Craig, Short-Term Rental Application (Updated V2)" (state and lodging tax license question; required documents), on this row too.
3. In the notes, replace drafting call (2) with: "county lodging tax in Craig: not settled by the words; the course is to collect: DR 1003 'Moffat County limits' (towns omitted elsewhere), 30-11-107.5(3)(b)(I) (exclusion named in the county's ballot proposal), the city's return applying 3.16.055 as a sales tax rate (S1), and the STR application's state and lodging tax license question (check round 1, m1)."

**m2. Ordinary leases: the state exemption is paraphrased wider and drops a condition, and two supporting texts are missing** (`edu-lodging-tax-craig`; this answers the drafter's question 2).

- **The answer to question 2.** Yes. 3.16.40(C) exempts "from taxation under the provisions of this Chapter, the same exemptions as those specified in Section 39-26-701, et seq.", and 39-26-704(3)(a) is in that part. The words "under the provisions of this Chapter" carry it to 3.16.055 as well as 3.16.050.
- **More support.** 3.16.030 adopts the State Sales Tax Act's taxable services "subject to the same exemptions", and 3.16.010 taxes "in the same manner as they are taxable pursuant to Article 2 of Title 29". That makes Craig's tax one "based on the sales or use tax levied by the state". So 39-26-704(3)(b) also extends the permanent-resident exemption to it by state law, unless the city expressly taxed such stays. Nothing read shows that it did.
- **Two problems with the row's paraphrase.**
  - "a hotel, apartment hotel, lodging house or similar place" adds "or similar place" to a closed list.
  - It drops "during the calendar year or preceding year".
- **The course.** Keeping a written lease of thirty days or more and asking the city if unsure is the right course.
- **Fix:**
  1. Replace "Those state exemptions include one for a natural person who is a permanent resident of a hotel, apartment hotel, lodging house or similar place and has a written agreement for occupancy of at least thirty consecutive days (C.R.S. 39-26-704(3)(a))" with:
     "Those state exemptions include one for a natural person who is a permanent resident of a hotel, apartment hotel, lodging house or one of the other places the statute lists and who has a written agreement for occupancy for at least thirty consecutive days during the calendar year or the preceding year (C.R.S. 39-26-704(3)(a)); and because the chapter taxes the same property and services as the state's sales tax (sections 3.16.010, 3.16.030), state law also extends that exemption to the city's tax unless the city expressly taxed such stays (C.R.S. 39-26-704(3)(b))".
  2. Add a READ citation: "C.R.S. 39-26-704(3)(b) (2026), read in the saved 2026 C.R.S. title 39". Add 3.16.010 and 3.16.030 to the Ordinance No. 1073 line's note.

**m3. The chapter's penalty section is in the corpus, though the notes call it unread** (`edu-lodging-tax-craig`).

- Ordinance No. 1073 enacts 3.16.230 (OCR, PDF pages 31 and 32). It makes these a violation:
  - failing "to obtain applicable licenses";
  - failing to file a timely return or make timely payment;
  - false statements and evasion.
- Violations are "punishable by a fine of not less than $100 and not more than $1000", with costs and attorney's fees, and "Each and every 24-hour continuation of any violation shall constitute a distinct and separate offense".
- The row's "License" bullet gives only the return penalties, and drafting call (4) says "the chapter's penalty sections unread".
- **Fix:**
  - At the end of the "**License.**" bullet add: "Under the chapter as Ordinance No. 1073 (2018) enacted it, failing to get a license, file a return or pay on time is a violation punishable by a fine of $100 to $1,000, plus the city's costs and reasonable attorney's fees, and each 24 hours a violation continues is a separate offense (section 3.16.230); check the current chapter."
  - Change drafting call (4) to say 3.16.230 is read in Ordinance No. 1073, and change the chapter 3.16 LEAD's note to "Unread: current text as amended since 2018."

**m4. Administrative costs: the amended section's words and figures disagree** (`edu-nuisance-craig`).

- On the page image, 8.02.080(M) now reads: "not less than one hundred dollars (~~$100.00~~ $200.00), but not to exceed two hundred dollars (~~$200.00~~ $400.00)".
- Only the figures in parentheses were struck and replaced. The words "one hundred dollars" and "two hundred dollars" stand.
- The row gives "at least $200 and no more than $400" as if the text were clean.
- **Fix:** replace "the hearing officer assesses administrative costs of at least $200 and no more than $400, on top of the civil penalty (section 8.02.080(M))" with:
  "the hearing officer assesses reasonable administrative costs, on top of the civil penalty (section 8.02.080(M)); the ordinance changed the figures in that section to $200 and $400 but left the words "one hundred dollars" and "two hundred dollars" beside them, so check the current section for the amounts."
  Record the mismatch in the notes' drafting call (2).

**m5. Water conservation: the appeal is against a shut-off, and only the sprinkler rule says "at any time"** (`edu-water-conservation-craig`; part of the drafter's questions 5 and 7).

- **The appeal.** 13.41.050(A) gives "Any person or entity aggrieved by a water service shut off notice or order" five days "of the date of the shut off notice or a service shut off", by a written request to the City Manager. The row's "An appeal must be made in writing to the City Manager within five days" drops what is appealed and from when. It also turns "may appeal" into "must".
- **"At all times."** The chapter's opening says the "Mandatory watering restrictions under this Chapter shall become effective only upon declaration".
  - (C) says "at any time".
  - (B), the waste rule, says neither.
  - The row's "**At all times.**" heading puts (B) beside (C) without saying so.
- **The rest is right.** The schedule (D), its exceptions, the raw-water sign (E) and the penalties (B and C of 13.41.050) are read correctly. The row rightly gives no permit day counts.
- **Fix:**
  1. Replace "An appeal must be made in writing to the City Manager within five days (section 13.41.050)." with "A shut-off notice or order may be appealed by a written request to the City Manager's office within five days of the notice or the shut-off (section 13.41.050(A))."
  2. Change the bullet heading "**At all times.**" to "**Waste and sprinklers.**". After "(section 13.41(B), (C))" add: "The sprinkler rule applies "at any time"; the chapter doesn't say whether the waste rule waits for declared restrictions, so treat it as always in force."

**m6. Water conservation: the graywater definition's statute is quoted but not cited** (`edu-water-conservation-craig`).

- The row describes graywater from C.R.S. 25-8-103(8.3). The description matches (8.3)(b), which also leaves out toilets, kitchen sinks and dishwashers. But there is no citation line for it.
- **Fix:** add a READ citation: "C.R.S. 25-8-103(8.3) (2026), read in the saved 2026 C.R.S. title 25", with the note "Graywater sources: bathroom and laundry sinks, bathtubs, showers, laundry machines; not toilets, urinals, kitchen sinks, dishwashers."

**m7. Landlord permits: "flooring" is wider than the page, plumbers hold a state license, and the city's packet prints a code section on owners' own work** (`edu-landlord-permits-craig`).

- **"Flooring."** The exempt-work list says "Painting, wallpapering, tiling, carpeting, cabinets, counter tops, and similar finish work". "Flooring" could be read to take in subfloor or structural work.
- **Plumbers.** The 2021 contractor packet's table marks Plumbing (TX-TP) "N - State License" and asks for a "Copy of current state license if applying for plumber". The row's "a contractor licensed by the city for plumbing" leaves out the state license.
- **15.24.090(D).** The same packet prints a code section: "No owner of any structure other than a R-3 single-family dwelling shall perform personally or cause to be performed by his employees any work regulated by Title 15 except as permitted in (C) above, unless licensed for such work."
  - This is 2021 text. It sits beside the department page's landlord rule for one- and two-family dwellings, and the two don't say how they fit.
- **Fix:**
  1. Change "(for example painting, flooring, cabinets and countertops;" to "(for example painting, wallpapering, tiling, carpeting, cabinets and countertops;".
  2. Change "hire a contractor licensed by the city for plumbing, heating and other mechanical work (and a state-licensed electrician for electrical work)" to "hire a contractor licensed by the city for heating and other mechanical work, a plumber with a state plumbing license (the city's contractor packet asks plumbers for a copy), and a state-licensed electrician for electrical work".
  3. Before "So before repairing" add: "The city's 2021 contractor packet also prints a code section saying no owner of a structure other than an R-3 single-family dwelling may personally do work the building codes regulate unless licensed for it (section 15.24.090(D)); the department's landlord rule covers one- and two-family rentals, so check the current Title 15 before doing work on any other building yourself."
  4. Add the 15.24.090 text to the contractor packet citation's note.

**m8. Yard parking and junk vehicles: the page calls these nuisance ordinances under Title 8, which supports the notice paragraph; the notes guess elsewhere** (`edu-yard-parking-junk-vehicles-craig`).

- The Code Enforcement page says the Community Development Department enforces "Title 8 of the Craig Municipal Code". It lists Junk/Inoperable Vehicles and Vehicle Parking among the enforcement areas and calls them "the various nuisance ordinances".
- That gives the 31-15-401(1)(c) paragraph the basis the Delta round found missing for a snow page (Delta m12). Keep the paragraph.
- The notes' "likely chapter 8.12 and Title 10 or 16" doesn't fit the page.
- **Fix:**
  - At the start of the row, change "The city's Code Enforcement page summarizes two vehicle rules that reach every rental:" to "The city's Code Enforcement page, which lists these among the "nuisance ordinances" the Community Development Department enforces under Title 8 of the code, summarizes two vehicle rules that reach every rental:".
  - In the notes, change "(likely chapter 8.12 and Title 10 or 16)" to "(Title 8, per the page; section numbers unread)". Change the LEAD line to "Craig Municipal Code Title 8 sections on yard parking and junk or inoperable vehicles".

**m9. Short stays: a tenant can't simply get the license** (`edu-short-term-rental-craig`).

- The license "shall automatically terminate upon transfer of property ownership" (16.03.135(C)), and the application requires "Proof of ownership (deed, title insurance)".
- "A tenant who rents the home out for stays of less than thirty days would need the city's license" suggests the tenant could apply.
- **Fix:** replace that clause with: "A tenant who rents the home out for stays of less than thirty days would be operating a short-term rental, which needs the city's license (issued on the owner's application, with proof of ownership)". Leave the rest of the sentence as it is.

**m10. Style: a capital after a semicolon in three rows** (`edu-short-term-rental-craig`, `edu-water-conservation-craig`, `edu-nuisance-craig`).

- "...; The Craig Municipal Code itself is published only on Municode" should not have a capital after the semicolon.
- **Fix:** in each of the three rows, change "; The Craig Municipal Code" to "; the Craig Municipal Code".

## Drafter's questions

1. **County lodging tax.** "Not settled by the words" is fair, but the weight of what was read is that the county's tax applies in Craig: the state's list, 30-11-107.5(3)(b)(I), the city's return treating 3.16.055 as a reduced sales tax rate, and the city's STR application asking for a state and lodging tax license. So the course should be to register with the state and collect, not to ask "which applies". See m1. Also see S1: the city's own share on short stays is 2.25 percent, not 4 plus 2¼.
2. **3.16.40(C).** Yes, it carries 39-26-704(3)(a) into the city's tax, including 3.16.055. 39-26-704(3)(b) reaches the same result by state law, because the city's tax is based on the state's (3.16.010, 3.16.030). The ordinary-lease course is right. Fix the paraphrase. See m2.
3. **First-reading copy of Ordinance No. 1179.** It is a fair text, said as such:
   - The April 28 minutes record a public hearing and second-reading approval, 7-0, with no amendment noted.
   - The fee resolution, adopted the same night, rests on it.
   - The licensing page's July 13 date fits a 60-day effective clause after publication.
   - The row names the copy and sends the landlord to the code. The STR page links the adopted ordinance on Municode (unread); it is a LEAD.
4. **The utility lien.** It is fairly stated as the city's billing-sheet statement, in its own capitals, with Title 13 as a LEAD. The title "Keeps Rental Accounts in the Owner's Name" is supported: the rental form keeps the account in the owner's name, and the Utility Service Request offers only Owner, New Owner and Seller. But the lien and the owner's liability as law rest on Title 13 (see "Closing test").
5. **13.41(D) and 13.41.050.** The schedule, hours, exceptions and penalties are read correctly. Fix the appeal and the "at all times" heading (m5).
6. **The chicken application as a basis.** It is fair as said: the application prints 6.20.040 with "Created: 2021-09-03" and "(Supp. No. 29, Update 1)", and the row names it and sends the landlord to the current chapter. Clean.
7. **Wording flips.** I found no may/must flip in the rows' quotes and no and/or change. The junk vehicle definition keeps its "or".
   - **Dropped conditions:** m5 (what an appeal is against and from when); m2 (the calendar-year condition, and "or similar place" widening a closed list).
   - **Softened or hidden:** m4 (the words and figures that disagree).
   - **Paraphrase:** m5 ("must" for "may" in the appeal sentence).

## Gaps searched

- **Chapter 3.16 penalties:** m3.
- **15.24.090(D)** in the contractor packet: m7.
- **6.20.040(B)(12) and (D)** (a chicken found off the property brings in the 6.48 penalties; revocation on conviction). This is optional for the chicken row, not a finding; 6.48 is already a LEAD.
- **16.03.175** (the STR chapter is in addition to the nuisance, zoning and property maintenance codes, and doesn't lessen the owner's duties). Optional.
- **The rest of the drafter's "Not drafted" list:** I agree with it. I found no long-term rental license, rent rule, occupancy limit, discrimination or tenant-protection text in the corpus.

## Closing test

- **Can close after their fixes and a clean round 2** (they rest on dated adopted ordinances, a city document stated as such, or a summary page stated as a summary, each saying to check the current code):
  - short stays (m9, m10): Ordinance No. 1179 and the minutes
  - taxes on rent (S1, m1, m2, m3): the 2018 chapter, the city's current return and DR 1003, with the county question stated as unsettled and the course given
  - water conservation (m5, m6, m10): Ordinances No. 1182 and No. 1184
  - nuisances (m4, m10): the page stated as a summary, and Ordinance No. 1183
  - yard parking and junk vehicles (m8): the page stated as a summary
  - snow: clean; the page stated as a summary, with no notice paragraph
  - trash burning: clean; the page quotes 8.04.120 with its number
  - landlord permits (m7): the department's pages and the packet stated as such
  - backyard chickens: clean; the application's printed 6.20.040 with its supplement date
- **Must wait on Municode:**
  - City utilities: Title 13 (the water and sewer chapters, and the refuse chapter). The lien "as soon as they are incurred" and the owner's liability are the row's point, and the only source is the billing sheet. This is consistent with Delta's utility row.

A round 2 is needed because of S1.
