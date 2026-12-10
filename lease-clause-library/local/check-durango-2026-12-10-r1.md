# [Local law] Durango (GEOID 0822035): independent check, round 1 (2026-12-10)

Checker: a fresh Claude Code agent, working read-only. Sources were the saved corpus (`~/local-corpus-build/CO/durango/`), the saved 2026 C.R.S. (`~/local-corpus-build/CO/_state/statutes/`, titles 6, 29, 30, 31 and 38), the DR 1003 transcript (`~/local-corpus-build/CO/county-lodging-2026-12-02/`) and the joined library (`library.py join` to a scratch file). Nothing was fetched from the web. Status and last_checked were not touched.

## Counts
- **Rows and citations.** 13 rows checked (every `-durango` row) and 52 citation lines: 41 READ and 11 LEAD, 10 fields each, CRLF. READ vs LEAD is right on every line. The local CSV is LF with 20 fields on every record.
- **Findings.** 0 serious, 12 minor.
- **Rows with no finding:** `edu-lodgers-tax-durango`, `edu-sidewalk-snow-durango`, `edu-chickens-durango` and `edu-noise-durango`.
- **Fixes.** The apply script `/tmp/claude-1000/s/073765674145/scratchpad/dg1/tools/apply_durango_r1.py` makes:
  - 21 field edits on 9 rows (12 bodyText, 9 notes);
  - 4 citation-line edits;
  - 1 inserted citation line (a LEAD line for Ordinance O-2026-0045).
- **Script test.** Tested on a scratch copy:
  - Only the 9 named rows changed, and only in bodyText and notes. The file still has 611 records × 20 fields, all LF.
  - The citations file changed only on the 4 named lines plus the inserted line, still CRLF with no bare LF.
  - `check-local.py` OK. `--dry-run` writes nothing, `--bogus` is refused, and a second run is refused because the old text isn't found.
- **SHA-256.**
  - All 159 `raw/` files match their SHA-256 in `SOURCES.txt`. That includes the four saved under their real type (`dc-13972.jpg`, `dc-9519.pptx`, `dc-9534.docx`, `dc-9536.docx`). The lines without a hash are the 403, 404, timeout and 500s.
  - `sha256sum -c MANIFEST.sha256` from the corpus root: 391 of 392 OK. The one failure is `tools/rows.py`, a drafting script written at 02:33 after the manifest (02:31). It isn't a source, but the manifest should be regenerated at sync.
  - `dc-131.pdf` and `dc-21708.pdf` are byte-identical, as the notes say.
  - The DR 1003 transcript matches its `SOURCES.txt` hash (16e48cc2...).
  - The saved C.R.S. title PDFs 06, 29, 30, 31 and 38 pass their `MANIFEST.sha256`.
- **Quotes.** A fresh tool (`dg1/tools/qc.py`) checked every double-quoted passage of 12 characters or more in titles and bodies. Matching ignored case, punctuation and typographic quotes, over `txt/`, `ocr/`, the DR 1003 transcript and C.R.S. titles 6, 29, 30, 31 and 38. Result: 47 of 47 found, before and after the fixes. The fixes add no new quotes. The new text was checked against its own sources, including the 7-3 room-rental definition, the Manual's 90% AMI line and its O-2026-0045 sentence, and 4-6-1-2(A)'s "individual residential lots are subject only to ...".
- **Planted near-miss negatives.** 38 pairs (`dg1/tools/pairs.tsv`). Every true twin was found and every planted negative was absent.
  - Vacation rentals and room rental: 22/24 and 17/19 permits; 70/80 sf; $750/$500; more than five/three parcels; three/two contact failures in six months; 5/6 people; odd/even-numbered years.
  - Taxes: 5.25/5.75%; 3.5/3.0%; 9.4/8.4%; 10/15% penalty.
  - ADU: 60/30 days; 2/3 years; 5/4 years; 550/750 sq ft.
  - Wildlife trash: $100/$150 delivery; $200/$300.
  - Recycling: 8/6 units; 3/5 feet.
  - Watering: 7 p.m.-9 a.m. vs 8-8; May 1/April 1; $100/$150; $300/$500.
  - Vehicles: 15/10 days; 10/15 days; two/three tons.
  - Chickens: six/eight hens; six/four months; 2/4 sq ft; 15 and 30 feet vs 10 and 25.
  - Fair Share: 12/6 months; 30/15 years; 300/270 days; 30/32 hours.
  - LUDC penalties: $10/$50; 90/180 days.
  - Noise: "was present"/"was absent".
- **Page images.** The 25-33 page of the drought memo (`dc-37552.pdf` p. 4) was rendered and read. It matches the text layer word for word, including the penalty table and "in lieu of and not in addition to ... 25-58". The image was deleted afterwards.
  - The three OCR'd pages of that memo are cover sheets only.
  - The Fair Share Manual's OCR'd cover adds nothing.
  - No other row quotes OCR text.

## Serious findings
None.

## Minor findings

**m1. `edu-vacation-rental-durango`: an exception in G.15 was dropped.** 2-2-3-4.G.15.a.i also says "Vacation rentals which were lawfully permitted on the date of the adoptions of this ordinance are allowed to continue operating as long as they maintain compliance with the terms of their permit."
- Old: `whose prior land use approval or development agreement lists them, and in a PD zone only where the PD agreement lists them;`
- New: `whose prior land use approval or development agreement lists them (vacation rentals lawfully permitted when this rule was adopted may keep operating while they comply with their permits), and in a PD zone only where the PD agreement lists them;`

**m2. `edu-vacation-rental-durango`: the room rental bullet doesn't say what "short-term" means and leaves out rules that apply.** Article 7-3 reads "Short-Term Room Rental means rental of a single bedroom for less than 30 days". Without that, a landlord could read the bullet as covering a long-term room lease. 2-3-2-5 also requires an extra off-street space (G.2), the permit posted inside and its number on listings (J), and the lodger's tax, sales tax and business licenses (L.1). One citation line is widened to match.
- Old: `- **Renting a room.** In the RA zone, a single-family detached home may have a short-term room rental, by limited use review:`
- New: `- **Renting a room.** A short-term room rental is the rental of a single bedroom for less than 30 days (Article 7-3). In the RA zone, a single-family detached home may have one, by limited use review:`
- Old: `and only one vehicle brought by the room's renters (section 2-3-2-5).`
- New: `only one vehicle brought by the room's renters, an off-street parking space for the room besides the home's own, the permit posted inside and its number on every listing, and a lodger's tax license, a sales tax license and a current business license (section 2-3-2-5).`
- Notes: a "Check round 1 added ..." sentence before "Parent no-sublet-assign".
- Citation line: `Article 7-3 (definition of vacation rental home),` becomes `Article 7-3 (definitions of vacation rental home and short-term room rental),`.

**m3. `edu-adu-owner-occupancy-durango`: the state law's exempt parcels are missing.** C.R.S. 29-35-403(4) reads "This section only applies to a parcel in a subject jurisdiction that is not an exempt parcel", and 402(9) defines the exempt parcels. The VERIFIED parent lists them. The local row states the bar with no condition, so the fix points to the parent.
- Old: `to be owner-occupied, except that it may require an owner`
- New: `to be owner-occupied on a parcel the statute doesn't exempt (Colorado's entry lists the exempt parcels), except that it may require an owner`
- Old: `restrictive design or dimension standards (C.R.S. 29-35-403(2)).`
- New: `restrictive design or dimension standards (C.R.S. 29-35-402(9), 29-35-403(2), (4)).`
- Citation line: `C.R.S. 29-35-402(21)(a); 29-35-403` becomes `"C.R.S. 29-35-402(9), (21)(a); 29-35-403"`.

**m4. `edu-adu-owner-occupancy-durango`: an "Exception due to local rule" flag is called for, and the drafter's reason for proposing none doesn't hold.**
- **The sentence.** `edu-no-single-family-zone-lease-limit-rule-co` opens: "No Colorado statute stops you letting a house in a single-family zone, caps how many homes on a street may be rented, or makes your right to let conditional on living on the lot yourself." That states silence.
- **The local rule.** LUDC 2-3-2-3(D) makes renting both homes on an ADU lot conditional on the owner living in one of them, unless the city grants an exception. That is the same situation as the flags proposed on that sentence for unincorporated Boulder County (family care unit), Jefferson County and Fremont County (ADU covenant; Fremont's check rounds kept it).
- **The drafter's reason.** The log says the single-family row "already points to local rules for short-term rentals". That speaks to the short-term rental rules, not to owner occupancy for ordinary letting.
- **The parent.** No flag on `edu-accessory-dwelling-unit-co`: its 403 sentences state requirements, not silence. This agrees with the drafter and with Parker rounds 2 and 3.
- **Fix (notes only; the state library isn't edited).**
  - Old: `Parent edu-accessory-dwelling-unit-co; no flag (its 'Outside a subject jurisdiction your local zoning still controls' already points here).`
  - New: the same parent sentence, extended to say why the parent itself takes no flag, plus the proposed flag. The flag reads: `'Exception due to local rule: Durango. Affects: No Colorado statute ... makes your right to let conditional on living on the lot yourself. On a property with an accessory dwelling unit, either the main home or the accessory dwelling unit must be owner-occupied, and only one of the two may be rented to a non-owner unless the city grants an exception (City of Durango Land Use and Development Code section 2-3-2-3(D)). See the Durango entry on accessory dwelling units.'` The exact text is in the script.
- **Not flagged: the vacation rental row's second-permit owner-residence condition (G.3.b.i).** It governs short-term letting. Lafayette left the same question open, and nothing here needs it.

**m5. `edu-wildlife-trash-durango`: the set-out hours read as a city-wide rule.** The 6 AM-6 PM hours come from the required vacation rental notice (2-2-3-4.G.12.a.vi(C)). The row says so, and the drafter asked (question 3) whether that's a fair basis. It is a fair cautious course, but "Follow those hours at every rental" reads as a rule.
- Old: `Follow those hours at every rental.`
- New: `The cautious course is to follow those hours at every rental.`
- Notes: one clause added.

**m6. `edu-multiunit-recycling-durango`: the proposed flag's wording.** The flag fits the rule. The parent's first sentence states silence ("Colorado does not require you ... to provide recycling containers or collection at a rental"), and the city adds a duty for complexes of eight or more units. But the log's wording doesn't name the affected sentence. The Boulder, Jefferson and Fremont County flags (and Lakewood's) use an "Affects:" line, and `docs/local-law.md` asks for the sentence affected. The flag has to cite the page, since chapter 10 is unread.
- Notes: after `as proposed earlier for Boulder and others.`, add the agreed wording:
  `'Exception due to local rule: Durango. Affects: Colorado does not require you to tell tenants where or how to recycle, to hand out a recycling notice, or to provide recycling containers or collection at a rental. Commercial and residential multi-unit complexes with eight or more units are required to give tenants the opportunity to recycle single-stream materials and mixed glass (City of Durango, Commercial & Residential Multi-Unit Complexes page, which says the requirement is in the city's code of ordinances). See the Durango entry on recycling at complexes.'`

**m7. `edu-utility-owner-liable-durango`: the reused lease sentence contradicts the form the row just quoted.**
- **The conflict.** The row reports the form's advice to "Contractually protect your interests in a lease agreement". It then says, in the VERIFIED Brighton wording, "So a lease that makes the tenant pay the city bill doesn't protect you." Read together, the two seem to clash.
- **What is true.** The lease doesn't end the owner's liability to the city, but it does give a claim against the tenant.
- Old: `So a lease that makes the tenant pay the city bill doesn't protect you.`
- New: `So a lease that makes the tenant pay the city bill gives you a claim against the tenant, but doesn't end your liability to the city.`
- Notes: a clause added.

**m8. `edu-watering-restrictions-durango`: the code's watering hours are stated without the scope of the article they sit in.**
- **The scope.** 4-6-6-3 is in Article 4-6 (landscaping). Section 4-6-1-2(A)(1) reads: "this Article applies to new development, redevelopment, and substantial improvements to property ... However, individual residential lots are subject only to the applicable requirements of Section 4-6-4-3, Private Lots." Subsections (A)(2) and (A)(3) list the sections that apply city-wide, and 4-6-6-3 isn't among them.
- **The city's reading.** The city's page reads the code as always barring daytime lawn watering.
- **The row.** It opens with 4-6-6-3(E) as a general Durango rule. That is the stricter direction, so a landlord following it isn't harmed, but the row should state the scope and give the cautious course.
- Old: `newly seeded functional turf in its first year (City of Durango Land Use and Development Code section 4-6-6-3(E)). The city's water conservation page puts it more broadly, saying the code "always prohibits watering lawns from 9 a.m. to 7 p.m." (City of Durango, Water Conservation and Drought page).`
- New: `newly seeded functional turf in its first year (City of Durango Land Use and Development Code section 4-6-6-3(E)). That section is in the code's landscaping article, which applies generally to new development, redevelopment and substantial improvements; an individual residential lot is subject only to the article's private-lot section and the sections it names as applying city-wide, and this isn't one of them (section 4-6-1-2(A)). The city's water conservation page puts it more broadly, saying the code "always prohibits watering lawns from 9 a.m. to 7 p.m." (City of Durango, Water Conservation and Drought page). Whether the hours reach an existing home's sprinklers is for the courts, so the cautious course is to keep to them at every rental.`
- Notes: a sentence on 4-6-1-2(A).
- Citation line: `§ 4-6-1-2(A) (application of the landscaping article, effective 1/1/2026)` added to the LUDC line. The effective date was read in the PDF.

**m9. `edu-fire-restrictions-durango`: the lease advice leaves wood fire pits open.**
- **The gap.** The page bars "recreational fires" at every stage, Stage 2 bars any fire that doesn't use pressurized liquid or gas, and Stage 3 bars "fire pits". The lease paragraph covers only grills. It says the lease may allow "a fire pit" subject to the stage, which suggests a wood fire pit is fine in Stage 1.
- **The fix.** The page doesn't define "recreational fires", so the cautious course is added.
- Old: `and say that a charcoal grill can't be used in Stage 2 or 3 and a propane grill can't be used in Stage 3.`
- New: `and say that a charcoal grill can't be used in Stage 2 or 3 and a propane grill or fire pit can't be used in Stage 3. Recreational fires are prohibited at every stage, so the cautious course is not to allow a wood-burning fire pit or other open wood fire at all.`
- Notes: a sentence.

**m10. `edu-vehicles-rvs-durango`: 4-5-4-1(B)(1) is narrowed.** The code reaches "parking areas of multifamily, nonresidential, and mixed-use developments". Apartments over shops are common downtown.
- Old: `is prohibited in the parking areas of multifamily developments unless`
- New: `is prohibited in the parking areas of multifamily, nonresidential and mixed-use developments unless`
- Notes: a clause.

**m11. `edu-fair-share-homes-durango`: a condition was dropped.** Manual 9.3.5 reads "Exceptions may be made for potential tenants who are retired or unable to work but otherwise meet residency, real estate ownership and income requirements."
- Old: `exceptions may be made for renters who are retired or unable to work (Manual section 9.3).`
- New: `exceptions may be made for renters who are retired or unable to work but otherwise meet the residency, real estate and income requirements (Manual section 9.3).`

**m12. `edu-fair-share-homes-durango`: the income-limit "conflict" is settled by the Manual itself.**
- **What the Manual says.** Its "Changes for the December 3, 2026, Edition of the Manual" says it incorporates "amendments to the Fair Share Ordinance adopted by Durango City Council in Ordinance O-2026-0045, which had an effective date of December 3, 2026", which "change the Deep and Moderate Affordability Standards and characteristics of Eligible Homebuyers and Renters". Its 4.3 ("The Fair Share Ordinance requires that") gives 90% and 70% AMI for renters.
- **Why the two figures differ.** The LUDC PDF (created September 29, 2026) predates the ordinance, so its 100% and 80% figures are superseded. The notes describe the gap only as an ordinance that "may exist", and the log says the same.
- **The cautious course.** The body sent the landlord to "confirm them ... with the City's designee". That doesn't answer the question, and the program already has its own certification step (5-4-5-4(B)). The fix states the Manual's figures, keeps the recorded instrument, and gives a cautious course that satisfies both.
- Old: `The income limits for renters are set in the code, the Manual and the recorded instrument; confirm them, and the current maximum rent, with the City's designee before signing a lease.`
- New: `Ordinance O-2026-0045, effective December 3, 2026, changed the program's income standards, and the Manual now says a renting household's income may be no more than 90 percent of area median income for a home under the Moderate Affordability Standard and 70 percent under the Deep Affordability Standard, using the La Plata County figures the Colorado Housing and Finance Authority publishes each year (Manual sections 4.3.1, 4.3.2, and its note on the December 3, 2026 edition). The recorded instrument for the home may set its own limits; the cautious course is to rent only to a household within the lower of the two, with its eligibility certified by the City or its designee before the lease is signed.`
- **Notes.** The income-limit passage is replaced. It now names O-2026-0045 and says the 5-4-4-1 and 5-4-5-3 to 5-4-5-5 sentences rest on the September 2026 text. It also corrects "HomesFund, per the Manual": Manual 2.2.5 names two designees, HomesFund and Housing Solutions of the Southwest.
- **Citation lines.**
  - The Manual line becomes `Parts 3-5 and 9 and the note on the December 3, 2026 edition`. The body cites 9.3, 9.5, 9.7 and 9.9, and the line had said "Parts 3-5".
  - A new LEAD line goes after the C.R.S. line: `edu-fair-share-homes-durango,LANDLORD_EDUCATION,0822035,"Durango Ordinance O-2026-0045 (amending LUDC Article 5-4, Fair Share Housing; effective December 3, 2026)",LEAD,NEEDS_REVIEW,,2026-12-10,,"Named in the Fair Share Housing Administrative Procedures Manual (December 3, 2026), 'Changes for the December 3, 2026, Edition of the Manual'; not in the corpus (the LUDC PDF predates it, and the city's agenda pages answered HTTP 500 on 2026-12-10). Added in check round 1."`

## Answers to the drafter's questions
1. **The flipbook PDF as the LUDC text.** Acceptable as the basis, with its date stated.
   - **Why it is acceptable.**
     - The city's LUDC page (`raw/457_...html`, and `/934`) links `https://encodeplus.hflip.co/durango-co-ludc` under "eReaders: Durango Land Use Development Code".
     - The flipbook page sets `"show_download":1`, and its file is the one saved (`uploaded/v3/b1f6d1ea...-1.pdf`).
     - The PDF's own metadata gives the title "City of Durango Land Use and Development Code", created September 29, 2026.
     - So it is the publisher's export that the city itself offers.
   - **Its limit.** It is a snapshot. The Fair Share Manual shows Article 5-4 was amended by O-2026-0045, effective December 3, 2026, after the PDF (m12). The Manual also says "The official text of the Ordinance is always available via the enCodePlus website".
   - **What follows.**
     - Rows resting on the PDF are acceptable at VERIFIED as the code current through the PDF's date, with later ordinances as LEADs.
     - Before VERIFIED, the next session should retry the city's agenda and legal-notice pages (they answered 500). Or it should read the cited sections in the online LUDC in Chrome, as was done for La Plata and Eagle Counties.
     - At least Article 5-4 should be read there, because a later amendment is known.
     - The sections the other rows rely on carry 2014 to February 2026 effective dates. None is known to be amended.
2. **Vacation rental row.** It is long, but each bullet carries a rule a landlord-host needs. Leaving out G.6 (CB parking options), G.9 (outdoor storage) and G.14(f) (mixed-use contact distribution) is fine. G.15.a.i's continuation of lawful permits was dropped and is restored (m1). The room rental needed its definition (m2).
3. **Wildlife trash.**
   - Both pages are quoted correctly.
   - The Common Complaints page's "Household trash scattered by wildlife will result in a mandatory upgrade" sides with the FAQ's "only required after receiving a wildlife scattering trash violation" for ordinary residences. The 665 page's "priority wildlife areas" line can't be tested, because the ordinance and the areas are unread.
   - "Use wildlife-resistant containers at every rental" is the right cautious course.
   - Using the vacation rental notice for set-out hours is fair as a cautious course, so it is reworded as one (m5).
4. **Snow.** "City code requires owners/occupants ..." supports treating the clearing as the owner's duty as well as the tenant's. This matches Brighton's VERIFIED approach. No change.
5. **Utility row.** Leaving out any lien statement is right. Chapter 25 is unread, the form says nothing about a lien, and the parent covers state lien law. See m7 for the lease sentence.
6. **Fair Share.**
   - The 9.9.2 summary is accurate: market or revised rates, the next market-rate unit of identical bedroom count and type in a reasonably similar location, the same average AMI, written and approved.
   - On income figures, the Manual settles the question: see m12.
7. **"owner of tenant".** No change. The body quotes the page as printed and gives the cautious reading in plain words. The title's "An Owner or Tenant Who Was There" follows that reading.
8. **may/must, and/or, dropped exceptions.** No may/must or and/or flips were found.
   - Dropped exceptions and conditions: m1 (G.15.a.i), m3 (403(4)), m8 (4-6-1-2 scope), m10 ((B)(1)'s reach) and m11 (9.3.5's condition).
   - Checked and kept: 3-5-1-3(B)'s park and campground exception; 4-5-4-1(B)(3)'s temporary delivery and repair exception and (B)(1)'s three "and" conditions; 4-6-6-3(E)'s exemptions; G.4.a's full-time residence alternative; 2-3-2-3(D)(2)'s exceptions; 3-5-1-5(C)'s farm-animal zones; and the Stage 2 pressurized-fuel exception.

## Other checks, no finding
- **Lodgers' tax.**
  - 5.25%, 3.5%, 9.4% (2.9 + 3 + 3.5), Ballot Question 1-A of April 6, 2021 from 2.0%, and June 1, 2021 all match the 1524 page.
  - Monthly lodgers' returns, the $300 and $50 thresholds behind "quarterly or annual", the 20th, 10% plus interest and filing with nothing owed also match.
  - The three tips match the 1872 page word for word.
  - C.R.S. 30-11-107.5(1) ("except that the tax does not apply within any municipality levying a lodging tax") was read in title 30, and the DR 1003 transcript line reads "La Plata County limits (Durango omitted) | 2%".
  - The "more than 30 days" cautious course for the tax page's "30 days or less" is right.
  - The sales tax sentence attributes 23-17 and 23-30 to the page and says nothing about their text.
- **ADU rules.**
  - 2-3-2-3(A), (C), (D)(1)-(4), (E), (G)(1)-(2), (J) and (L)(4) were read whole (effective 2/28/2026). Every statement matches: "biannual"; 2 years, 1 more and up to 5 by the Community Development Commission; 60 days; vacate or remove; 550 sq ft with the basement and alternative compliance exceptions; one parking space with (J)(1)(a)-(c).
  - The July 2026 affidavit's "every two years" and 60 days, and the waiver form's "non-transferable", also match.
- **The state ADU law and Durango's MPO status.**
  - **The text.** 29-35-402(21)(a) and 403(1)-(4) were read whole. The bar and its two exceptions, (I) and (II), are stated correctly.
  - **Why the cautious course is right whatever the status.** If Durango isn't within a metropolitan planning organization, its rule applies as written. If it is, the city couldn't require owner occupancy on a non-exempt parcel, but a landlord who follows the city's rule still breaks no law. It only gives up renting both homes.
  - **What would settle it.** The official answer would be the Department of Local Affairs' list of subject jurisdictions or the MPO boundaries. Neither is saved (LEAD). Until then the row correctly states the test rather than an answer.
- **Wildlife trash penalties.** The ladder matches the 665 page: 24 hours; the initial violation's automatic container with a $100 delivery fee and $4.35 a month for four and a half years; then $100 and $200. The reused La Plata County habitability paragraph matches its VERIFIED source, with "the city's trash charge" for "the hauler's charge".
- **Recycling.** The 676 and 1543 statements match: 8 or more units; single-stream and mixed glass; 3-7 units "the only residential buildings in Durango not required to have recycling"; "more than 3 units" commercial; containers and providers; glass and cardboard; posting; right-of-way and 3 feet; complaints and site review.
- **Snow.** The quotes and the two-inch snow-route advice match the 342 page. The reused Thornton snow paragraph matches the `snow-removal` clause ("areas of the property Tenant uses for walking, parking and access. This does not include areas shared with other residents").
- **Utility.** The forms' quotes, the 20th, no proration and the four "Owner Options to Limit Liability" match. The parent's deposit sentence is reused word for word (see the leads on the parent).
- **Watering, apart from m8.**
  - 25-33 as printed matches the page image.
  - Stage 1 matches the 1874 page and Resolution R-2026-0001 in the memo: three days, the odd and even days, no watering on Wednesdays, drought-tolerant plantings, no hard-surface washing, and fountains off from 9 a.m. to 7 p.m.
  - "Each later stage adds to the one before" is the page's "Each drought stage includes all restrictions from previous stages".
- **Fire.** Every stage line matches the 1886 page. The "Always (Stage 1)" heading is the page's own ("Stage 1 / Always in effect").
- **Chickens.** 3-5-1-5(A)-(C)(1)-(10) and 6-4-3-2(C) match, including "whichever is greater" and the variance consent. Leaving out (C)(9) (setbacks survive a change of ownership) is fine.
- **Noise.** 16-8 as the 1415 page prints it, the factors, the presence presumption and the loudspeaker paragraph all match. No penalty is stated.
- **LUDC penalties.** 6-4-3-1(B), (C), 6-4-3-3(A), (C), (D) and 6-4-3-4(A), (B) match the paragraph used in five rows. 6-4-3-2(B)'s "more than three times in any consecutive six-month period" matches.
- **Rent control.** C.R.S. 38-12-301(1), (2) and 29-20-104(1)(e.5), (e.7) were read. The reused Garfield County paragraph is accurate here: the choice of options, at least one alternative to on-site units, the listed housing steps taken at enactment, and no control of existing units. "For the courts" with the cautious course is right.
- **Unread code.** No body states what the Municipal Code says beyond what a city page or document prints. Each Municipal Code statement is attributed to its page: O-2018-6, 8-2, 21-112, the snow sentences, the multi-unit "mandated by the City of Durango code of ordinances", junk and abandoned vehicles, 16-8, and 25-33 as printed in the memo.
- **ADDS only and parents.** Every row is ADDS, inactive, NEEDS_REVIEW, jurisdiction 0822035, and edits no state row. Every parent exists and is VERIFIED: `no-sublet-assign`, `edu-rent-tax-co`, `edu-accessory-dwelling-unit-co`, `edu-no-recycling-notice-rule-co` (twice), `snow-removal`, `edu-municipal-utility-lien-co`, `landscaping-irrigation`, `edu-fire-code-standard-co`, `parking-vehicle-rules`, `pet-policy`, `edu-rent-control-co` and `no-disturbance`.
- **rule_type.** Each matches the VERIFIED Colorado rows on its topic:
  - sublet-assign CONSTRAINED (28 of 31); rent-tax REQUIRED/CONDITIONAL (23 of 23); ADU CONDITIONAL/CONSTRAINED (27 of 30); recycling-notice REQUIRED (21 of 23);
  - snow REQUIRED; utility REQUIRED; irrigation CONDITIONAL/REQUIRED, which is rarer but used before, including by Brighton; fire-safety-grilling CONSTRAINED;
  - vehicles PROHIBITED; pet-policy CONSTRAINED; rent-control CONDITIONAL/CONSTRAINED; disturbance PROHIBITED.
- **Other flags considered.** None.
  - `edu-rent-tax-co`'s "no Colorado sales tax on ordinary residential rent" is about the state tax.
  - `edu-municipal-utility-lien-co` already says a home-rule city may have its own rules.
  - `edu-fire-code-standard-co` sends landlords to local codes.
  - The lease-clause parents state no silence.
- **For the courts.** The 31-15-401(1)(c) home-rule sentence (VERIFIED Brighton and Commerce City wording) appears in the trash, snow, vehicles and noise rows with the cautious course. The new m8 sentence follows the same form.
- **Titles and bodies.** No title names a jurisdiction alone or carries research words. No body carries process words, row ids or other places' names. The scan covered: doesn't/don't say, not read, unread, saved, Municode, LEAD, fetch, corpus, shell, SOP, rule numbers, Claude, Taylor, "for example", e.g., checker, drafting, research, row, citation, enCodePlus, PDF, flipbook, and the names of the other finished places. The only hits are source attributions ("as printed in ...", "as the ... page prints it"), which are allowed, as in the VERIFIED Brighton rows.
- **Notes.** Each row's notes carry its sourcing and LEADs, and nothing landlord-facing.

## Rule 80 reads due at sync (passages edited after this round's reading)
If the script is applied, read these against their sources:
1. `edu-vacation-rental-durango` m1 and m2: `txt/ludc-hflip.txt`, 2-2-3-4.G.15.a.i ("lawfully permitted ... allowed to continue operating"); Article 7-3 "Short-Term Room Rental means rental of a single bedroom for less than 30 days"; 2-3-2-5(G)(1)-(2), (J), (L)(1).
2. `edu-adu-owner-occupancy-durango` m3: C.R.S. 29-35-402(9) and 403(4) in title 29. The proposed flag text (m4) is checked against the state row's first sentence and LUDC 2-3-2-3(D)(1).
3. `edu-wildlife-trash-durango` m5: wording only.
4. `edu-utility-owner-liable-durango` m7: `raw/dc-29018.pdf` ("Contractually protect your interests in a lease agreement", "It is the owner that is liable").
5. `edu-watering-restrictions-durango` m8: LUDC 4-6-1-2(A)(1)-(3), effective 1/1/2026.
6. `edu-fire-restrictions-durango` m9: `raw/1886_...html`, Stage 1 ("recreational fires"), Stage 2 (pressurized liquid or gas), Stage 3 ("fire pits").
7. `edu-vehicles-rvs-durango` m10: LUDC 4-5-4-1(B)(1).
8. `edu-fair-share-homes-durango` m11 and m12: `raw/dc-37413.pdf`, the "Changes for the December 3, 2026, Edition" paragraph, 2.2.5, 4.3.1, 4.3.2 and 9.3.5. Also the new LEAD citation line.

## Leads (no change this round)
- **Parent `edu-municipal-utility-lien-co` (a targeted-fix candidate, not a re-audit).**
  - **The issue.** C.R.S. 38-12-103(1)(b) was read in the saved title 38 and lists "(II) Nonpayment of utility charges" as its own ground; "listed in the lease" belongs to (III) only. The parent's notes tie (II) to (III), as Brighton round 3 found.
  - **The fix.** Make the parent's notes (and optionally its body) say that listing utility charges in the lease is the cautious course, not the statute's condition.
  - **Local copies.** Brighton's and Durango's deposit sentences copy the parent word for word and should follow any change.
- **O-2026-0045 and later LUDC amendments.**
  - Read O-2026-0045 and the current online Article 5-4 (Chrome) to see whether it touched 5-4-4-1 or 5-4-5-3 to 5-4-5-5, and whether it applies to homes already deed-restricted.
  - Retry the agenda and legal-notice pages (500 on 2026-12-10) for any other ordinance after August 26, 2026 that touches the sections these rows cite.
- **Durango's MPO status.** Read the Department of Local Affairs' published list of subject jurisdictions, or an official MPO boundary, to settle C.R.S. 29-35-402(21)(a) for Durango.
- **Stage 1 watering in December 2026.** The saved page still says "in effect as of 4/10/26". The row tells landlords to check. Recheck at the next pass whether the declaration ended.
- **Municode (needs-taylor item 43, folded into 38).** Chapters 4, 8-2, 10 (O-2018-6, priority wildlife areas, set-out hours, multi-unit recycling), 16, 21-36/21-38, 21-112 and article VII, 23 (whether ordinary rent or furnishings are taxable), 24 and 25, as the log lists. None blocks VERIFIED, because each row attributes the page, as in the Brighton and Commerce City VERIFIED rows. The Municode read should recheck them.
- **Corpus manifest.** Regenerate `MANIFEST.sha256` at sync, since `tools/rows.py` changed after it was written.

## Files
- **Apply script:** `/tmp/claude-1000/s/073765674145/scratchpad/dg1/tools/apply_durango_r1.py`. From the repo root:
  - Usage: `python3 -I /tmp/claude-1000/s/073765674145/scratchpad/dg1/tools/apply_durango_r1.py lease-clause-library/local [--dry-run]`
  - It works against the live files.
  - It refuses everything if any old text isn't found exactly once (in its field and in the row's raw bytes, or in the whole citations file), if the anchor line isn't unique, if the new line already exists, if any field other than the named ones would change, or on any unrecognized argument.
- **Quote check:** `/tmp/claude-1000/s/073765674145/scratchpad/dg1/tools/qc.py <local-clauses-CO.csv> [negatives...]`
- **Near-miss pairs:** `/tmp/claude-1000/s/073765674145/scratchpad/dg1/tools/pairs.tsv`
- **Scratch copies:** the test copy and the joined library were deleted after use.
