# Craig city (GEOID 0817760): independent check, round 2 (2026-12-14)

Scope: the 10 Craig rows in `local-clauses-CO.csv` (ids ending `-craig`; all LANDLORD_EDUCATION, NEEDS_REVIEW, inactive, ADDS) and their 61 lines in `citations-local-CO.csv`, as round 1's apply left them (decision log, "Craig city: round 1 applied (2026-12-14)", and Claude Code's rule 80 reads on S1 and m1). I did not draft, edit or check these rows before. I read every passage round 1 changed against its source, then made a lighter pass over all 10 rows. I edited no row, made no web request and used no browser.

**Result: 0 serious and 2 minor findings.** Every round 1 finding is resolved, and each place where the applier departed from the checker's text is an improvement or neutral. One sentence that round 1 kept in the checker's text, the closing paragraph of the tax row, now says more than the bullet it points to (r2-m1). A source in the corpus, Ordinance No. 1159 (2024), amended two of the tax row's sections, and the row doesn't say so (r2-m2). Nine rows can close after these fixes, which change only `edu-lodging-tax-craig`. The utility row still waits on Title 13 (Municode).

## How I read the sources

- **Page images**, viewed directly rather than through the text layer:
  - City of Craig Sales Tax Return (`derived/img/taxform-1.png`): lines 3K, 4 to 9 and 15A and 15B.
  - Ordinance No. 1182, PDF page 6 (`derived/img/ord1182-6.png`): 13.41.010(B) to (E) and 13.41.050, including (A) in full.
  - Ordinance No. 1183, PDF page 1 (`derived/img/ord1183-1.png`): 8.02.020(D), 8.02.030(D), 8.02.080(B) and (M).
  - Ordinance No. 1159 (2024), PDF pages 1 and 3, which I rendered for this round with pdftoppm at 100 dpi (in the scratchpad, not the corpus): 3.16.110(A) to (F), 3.16.160(A) and (E)(1), 3.16.230(A).
- **OCR and text layers:**
  - Ordinance No. 1073: 3.16.010, 3.16.030, 3.16.40, 3.16.050, 3.16.055 and 3.16.230(A) to (C).
  - Ordinance No. 1137 (2022): 3.16.160(A) and 3.16.230(A).
  - Ordinance No. 1182: the opening of 13.41 and (A) to (E).
  - The 2021 contractor packet: 15.24.090(A) to (E), the class table and the checklist.
  - The Permits, Code Enforcement and Utility pages and forms, the STR application, Resolution No. 14 (2024), and `derived/image-reads-2026-12-14.txt`.
- **State sources:**
  - The DR 1003 transcript.
  - The saved 2026 C.R.S. (the last match of each heading): 25-8-103(8.3), 30-11-107.5(1), (2)(a) and (3)(b)(I), and 39-26-704(3)(a) and (b).
- **Quotes.** I wrote my own checker (in the scratchpad) and ran it over every double-quoted passage in the 10 titles and bodies, against `txt/`, `ocr/`, the image reads, the DR 1003 transcript and the C.R.S. titles, with quote marks, dashes, fractions and whitespace normalized.
  - Every passage was found.
  - One was found only once punctuation was ignored: the permits page's "...primary residence: Plumbing, Mechanical, and Electrical permits", where the page prints the list after the colon. Round 1 accepted it, and so do I.
- **Research notes.** None in any title or bodyText. The return's line numbers in the tax row cite the source and are not process notes.

## Findings

### Serious

None.

### Minor

**r2-m1. The tax row's closing paragraph says short stays are taxed at 2.25 percent, but the bullet it points to now leaves that open** (`edu-lodging-tax-craig`; this is the closing sentence from S1, kept in the checker's text).

- The applier deliberately narrowed the "**Short stays.**" bullet:
  - It now reads "so on accommodations the city's tax is 2.25 percent".
  - It says whether a whole home let for short stays is one of the "establishments leasing or renting overnight and short-term sleeping accommodations" isn't settled by the words.
  - It adds asking the city in writing which rate applies, because a whole home outside 3.16.055 would fall under 3.16.050's 4 percent through 39-26-104(1)(f).
- The closing paragraph still says "on short stays the city's share is 2.25 percent (see above)". That restates as settled the point the bullet leaves open.
- **Fix:** in the closing paragraph, change "That is the general rate; on short stays the city's share is 2.25 percent (see above), and the county's 2 percent lodging tax may apply on top." to:
  "That is the general rate; on accommodations the city's share is 2.25 percent (see above, including which rate applies to a whole home let for short stays), and the county's 2 percent lodging tax may apply on top."

**r2-m2. Ordinance No. 1159 (2024), which the row cites, also amended 3.16.230(A) and 3.16.160. The row's new penalty sentence presents 3.16.230 as the 2018 text, and the late-payment sentence drops the chapter's 18 percent limit** (`edu-lodging-tax-craig`; the first part concerns round 1's m3 addition, the second predates round 1).

- **What Ordinance No. 1159 changed.** Its Section 1 amends 3.16.052, 3.16.110, 3.16.120, 3.16.160 and 3.16.230. On the page image (PDF page 3):
  - 3.16.230(A)(1) now reads "to obtain applicable sales tax ~~accounts~~ license". Items (A)(2) to (4) are unchanged. (B) and (C), which the row's fine, costs and 24-hour figures come from, are not touched.
  - 3.16.160(E)(1) now reads "the penalty for late payment shall be ~~ten~~ fifteen dollars (~~$10.00~~ $15.00) or ten percent (10%) of the tax deficiency, whichever is greater. Additionally, ~~one~~ one and a half percent (~~1%~~ 1½%) of the tax deficiency per month from the date when due, not exceeding eighteen percent (18%) in the aggregate, shall be assessed."
- **Ordinance No. 1137 (2022)**, which is in the corpus but not cited, also amended 3.16.230(A)(1). It changed only "licenses" to "sales tax accounts".
- **What is wrong in the row:**
  - "Under the chapter as Ordinance No. 1073 (2018) enacted it ... (section 3.16.230)" is true in substance, but (A) has been amended twice by ordinances in the corpus.
  - The chapter 3.16 LEAD's note, "Unread: current text as amended since 2018", overstates what is unread.
  - The late-payment sentence rests only on Resolution No. 14 (2024). It drops the code's limit of 18 percent in the aggregate, which is a dropped condition.
- **Fix:**
  1. In the "**License.**" bullet, change "and late payments interest of 1.5 percent a month (Resolution No. 14 (2024))." to:
     "and late payments interest of 1.5 percent a month (Resolution No. 14 (2024)); the chapter adds 1.5 percent of the unpaid tax for each month it is late, up to 18 percent in all (section 3.16.160(E)(1), as Ordinance No. 1159 (2024) amended it)."
  2. Change "Under the chapter as Ordinance No. 1073 (2018) enacted it, failing to get a license" to:
     "Under the chapter as Ordinance No. 1073 (2018) enacted it (later ordinances changed only the license wording in that section), failing to get a license".
  3. Change the Ordinance No. 1159 citation line's note (line 4762) from "3.16.110 license; scanned, OCR." to:
     "3.16.110 license; 3.16.160(A) and (E)(1) (late payment: $15 or 10 percent, whichever is greater, plus 1.5 percent a month, not over 18 percent in the aggregate); 3.16.230(A)(1) license wording; pages 1 and 3 read on the image; scanned, OCR."
  4. Change the chapter 3.16 LEAD's note (line 4775) to:
     "Unread: current text as codified; amendments in the saved corpus: Ordinances No. 1077 (2018), No. 1137 (2022), No. 1159 (2024) and No. 1164 (2025)."
  5. In the notes' drafting call (4), after "read in Ordinance No. 1073, OCR and page image, PDF pages 31 and 32," add:
     "and amended in (A)(1) only by Ordinances No. 1137 (2022) and No. 1159 (2024) (license wording); 3.16.160(E)(1) as amended by No. 1159 caps the monthly 1.5 percent at 18 percent (check round 2, r2-m2);".

## Round 1 findings, rechecked

- **S1 (resolved).** The return's image shows:
  - 3K "Hotel Accommodations (Carried to Line 1 - 2.25% Tax Rate)" as a deduction;
  - line 5 "Net Taxable at 4% Rate (Line 2B - Line 4)";
  - line 7 "Net Taxable at 2.25% Tax Rate";
  - line 9 adding lines 6 and 8.

  "Takes hotel accommodations out of the amount taxed at 4 percent and taxes them at 2.25 percent" states the return correctly. The applier's "on accommodations" is better than the checker's "on a short stay": the return names hotel accommodations, and whether a whole home is one is the next sentence's open question. The ask-in-writing course is sound, because if a whole home is outside 3.16.055, 3.16.050's 4 percent reaches it through 39-26-104(1)(f). The closing paragraph needs r2-m1.
- **m1 (resolved; the three changes are right).**
  - 30-11-107.5(1) is quoted for the exclusion ("does not apply within any municipality levying a lodging tax").
  - (3)(b)(I) is stated as what the ballot proposal "must describe", which matches the statute.
  - "Leaves no town or city in Moffat County out" matches the transcript ("Moffat County | Moffat County limits | 2% | -"), and it rightly doesn't claim to read the Cities with Local Lodging Tax table.
  - The application's words are quoted correctly: "State and Lodging Tax license", and "proof of 3rd party remittance" given as "proof of third-party remittance".
- **m2 (resolved).**
  - The 39-26-704(3)(a) paraphrase keeps the closed list ("one of the other places the statute lists") and "during the calendar year or the preceding year".
  - "Taxes the services the state's sales tax taxes, subject to the same exemptions" follows 3.16.030's "services taxable pursuant to Section 39-26-104, C.R.S., and subject to the same exemptions". 3.16.030 also names tangible personal property, and leaving it out is harmless for rent.
- **m3 (resolved; see r2-m2 for the amendments).** "A violation the city may take to the municipal court" fairly shortens 3.16.230(B): the Finance Director or City Manager "may direct the issuance of a summons and complaint to appear before the Municipal Court". The "may" is kept. The fine, costs, reasonable attorney's fees and the 24-hour rule match (C) on PDF page 32. "Failing to get a license, file a return or pay on time" is drawn from a list that opens "including but not limited to". That is fair, because the row lists them as instances, not as the whole list.
- **m4 (resolved).** On the image, the words "one hundred dollars" and "two hundred dollars" stand beside the struck "$100.00" and "$200.00" and the inserted "$200.00" and "$400.00". The row says exactly that and gives "reasonable administrative costs".
- **m5 (resolved).** On the image, 13.41.050(A) reads "Any person or entity aggrieved by a water service shut off notice or order may appeal and seek a hearing concerning same within five (5) days of the date of the shut off notice or a service shut off. The request shall be submitted to the office of the City Manager in writing." The row keeps "may", what is appealed, from when, and the City Manager's office. The applier's "is one of the mandatory watering restrictions that take effect only when declared" ties the open question to the chapter's opening words and is better than the checker's text. (C)'s "at any time" is quoted correctly, and (B) has no such words.
- **m6 (resolved).** The citation's note matches 25-8-103(8.3)(b). The statute says "bathroom and laundry room sinks". The row's "laundry sinks" and the note's "laundry sinks" are fair, since the statute excludes "nonlaundry utility sinks".
- **m7 (resolved; the applier's changes are right).**
  - The plumber sentence is right. TX-TP Plumbing sits in the City of Craig license table (Specialty Licenses, $50 fee) with "N - State License" in the TEST column. The checklist asks for a "Copy of current state license if applying for plumber (TX-TP)". So a plumber holds both a city license and a state license, as the row now says, and the checker's "a plumber with a state plumbing license" alone would have dropped the city license.
  - The 15.24.090(D) sentence matches the packet: "No owner of any structure other than a R-3 single-family dwelling shall perform personally or cause to be performed by his employees any work regulated by Title 15 except as permitted in (C) above, unless licensed for such work." "Apart from minor maintenance by building maintenance employees" is a fair short form of (C). (C) also names custodians and limits the maintenance to work that changes no structure, floor area, occupancy, fire resistance or exits. The short form doesn't widen the exception, because the row tells the landlord to check Title 15 first. "The two don't say how they fit" is accurate.
  - The exempt-work list now follows the page ("Painting, wallpapering, tiling, carpeting, cabinets, counter tops, and similar finish work").
- **m8 (resolved).** The page says "The Community Development Department is in charge of Code Enforcement of Title 8 of the Craig Municipal Code ... Enforcement areas include:" and lists Junk/Inoperable Vehicles and Vehicle Parking. It then says it is meant "to inform you of the various nuisance ordinances". The applier's "describes them as part of" fits, because that sentence is about the whole list. The row states all this as the page's, so it is no wider than the source.
- **m9 (resolved).** 16.03.135(C): "Permits are non-transferable and shall automatically terminate upon transfer of property ownership". The application's Additional Requirements include "Proof of ownership (deed, title insurance)". "Issued on the owner's application, with proof of ownership" is a fair reading of the two together.
- **m10 (resolved)** in all three rows.

## The 6 questions for round 2

1. **S1.** Yes. "On accommodations the city's tax is 2.25 percent, not 4 percent and not both" fairly reads the return beside 3.16.050 and 3.16.055. Leaving the whole-home question open and the ask-in-writing course are right. Only the closing paragraph needs to match (r2-m1).
2. **m1.** Yes on both. 30-11-107.5(1) is quoted for the exclusion and (3)(b)(I) for what the proposal must describe, each for what it says. "Register and collect the county's lodging tax, filing DR 1485, unless the Department tells you in writing that it doesn't apply" is the right course: both taxes may apply, and the state's list includes Craig in the county's boundaries.
3. **m2.** Yes on both.
   - 3.16.010 ("in the same manner as they are taxable pursuant to Article 2 of Title 29") and 3.16.030 (incorporating the State Sales Tax Act and taxing the 39-26-104 services "subject to the same exemptions") make Craig's a tax "based on the sales or use tax levied by the state". The bullet puts it that way without overstating it.
   - "Unless the city expressly taxed such stays" is a fair short form of "unless the local government ... expressly subjects such sale to its sales or use tax for the applicable period at the time of adoption of its initial sales or use tax ordinance or resolution or subsequent amendment thereto". Nothing read shows that Craig did. 3.16.055 taxes "overnight and short-term" accommodations, which is not an express taxing of stays of thirty days or more.
   - The row also rests first on 3.16.40(C), so the (3)(b) sentence is support, not the only basis.
4. **m7.** Both are right (see above). The plumber sentence correctly keeps the city license beside the state license. The 15.24.090(D) sentence is stated as a 2021 packet's text, set beside the department page's one- and two-family rule without reconciling the two, and the course is to check the current Title 15 before working on anything but a single-family home.
5. **Flips or dropped conditions in the edited passages.**
   - No may/must flip: 13.41.050(A) keeps "may appeal", and 3.16.230(B)'s "may direct" became "may take".
   - No and/or change: "notice or the shut-off" keeps (A)'s "or"; 15.24.090(D) keeps "personally or ... by his employees".
   - No exception dropped in the round 1 edits. 15.24.090(C) is shortened but kept (see m7 above).
   - The one dropped condition found is older than round 1: the 18 percent limit in 3.16.160(E)(1) (r2-m2).
6. **Which rows can close.** The utility row still waits on Title 13. Its point, the lien "as soon as they are incurred" and the owner's liability, rests only on the city's billing sheet. Every other row is ready: eight now, and the tax row after r2-m1 and r2-m2. Each rests on a dated adopted ordinance read on its images, a city document stated as such, or a summary page stated as a summary, and each says to check the current code on Municode.

## Lighter pass over all 10 rows

- **Short stays.** Clean. The 16.03.130 to 16.03.170 sentences match the image reads, the fees match Resolution No. 14 (2026), and the fair housing sentence stays.
- **Taxes on rent.** r2-m1 and r2-m2. The rest is clean: the 8.9 percent rate row, DR 1003, the marketing district's end and 3.16.110(A). In Ordinance No. 1159, "must first register" is not struck on the image, so the quote is current to that ordinance.
- **Utilities.** Clean as drafted. On the 2026 sheet and forms I checked:
  - the lien sentence, "subect", $60, $707, the rates, $3.70, $15, $5;
  - the trash rules and the January 1, 2024 date;
  - "the account will remain in my name and be my responsibility", "HIGHLY RECOMMENDS";
  - $30 each way, 24 hours' notice, "representative needs to be present".
  
  The row waits on Title 13.
- **Water conservation.** Clean. 13.41(B) to (E), 13.41.010 and 13.41.050 match. The permit day counts are rightly left out. The penalty quote matches the image.
- **Nuisances.** Clean. The page's summaries are quoted as the page's. 8.12.040(11) matches the inserted text, and 8.02.020(D), 8.12.010(A) and 8.12.025 match the image reads.
- **Yard parking and junk vehicles.** Clean. The definition keeps its "or", and the fence clause is conditional on the property having one.
- **Snow.** Clean.
- **Trash burning.** Clean.
- **Landlord permits.** Clean. The page's homeowner and landlord rules, the "Count license" sic and the exempt list match.
- **Backyard chickens.** Clean, as round 1 found.

## Closing test

- **VERIFIED now** (no fix needed; each rests on a dated adopted ordinance read on its images, a city document stated as such, or a summary page stated as a summary, with the current code on Municode named):
  - `edu-short-term-rental-craig`
  - `edu-water-conservation-craig`
  - `edu-nuisance-craig`
  - `edu-yard-parking-junk-vehicles-craig`
  - `edu-snow-deposit-craig`
  - `edu-trash-burning-craig`
  - `edu-landlord-permits-craig`
  - `edu-backyard-chickens-craig`
- **VERIFIED after a stated fix:** `edu-lodging-tax-craig`, after r2-m1 and r2-m2. Both fixes are wording and notes taken from text read on the page images. If they are applied as written, a rule 80 read at sync covers them, and no round 3 is needed for this row.
- **Stays NEEDS_REVIEW:** `edu-utility-service-craig`, on Municode Title 13: the water and sewer chapters (accounts, shut-off, lien and owner liability) and the refuse chapter.
