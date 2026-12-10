# [Local law] Aspen city (GEOID 0803620, Pitkin County, home rule): independent check, round 1 (2026-12-10)

Checker: a fresh Claude Code agent, read-only on the repo apart from this report. Read from:
- the saved corpus (`~/local-corpus-build/CO/aspen/`: `txt/`, `ocr/`, and page images of two PDFs rendered into scratch and deleted);
- the saved 2026 C.R.S. (`~/local-corpus-build/CO/_state/statutes/`, titles 13, 29, 31, 38);
- Pitkin County's rows (by id) and the parent state rows (`clauses/CO.csv`, `shared.csv`, read by id);
- today's Glenwood Springs and Steamboat Springs reports.

Nothing was fetched from the web. Status and last_checked are not touched.

## Counts
- **Rows checked:** 9 (all `-aspen` rows). Every row is LANDLORD_EDUCATION, NEEDS_REVIEW, inactive, ADDS, jurisdiction 0803620. The clauses file is LF only.
- **Citation lines checked:** 64 (50 READ, 14 LEAD), all CRLF, 10 fields, NEEDS_REVIEW, 2026-12-10, content_type LANDLORD_EDUCATION.
- **Findings:** **2 serious, 11 minor.**
- **Fixes:** 58 field edits in 9 rows (4 titles, bodies, notes), 12 citation-line edits and 2 inserted lines. Script: `/tmp/claude-1000/s/073765674145/scratchpad/as1/tools/apply-aspen-r1.py`.
- **Hashes:** all match.
  - 131 `raw/` files match `SOURCES.txt`, and 4 gzipped pages match through gzip.
  - The 4 deleted files are recorded in `derived/deleted-large-files.sha256`.
  - Every `MANIFEST.sha256` entry passes.
  - `raw/apcha-regs-dc-2267.pdf` is byte-identical to Pitkin County's `apcha-housing-regulations-2025.pdf` (SHA-256 4fbd83ec...).
- **Quotes:** `tools/qcheck.py` compares lowercase alphanumerics against `txt/` and `ocr/`, splitting at ellipses.
  - Before the fixes, all 38 double-quoted passages in the bodies were found. After the fixes (scratch copy, titles included), all 43 were found.
  - 18 planted near-miss negatives were absent: two hours of when snow stops; thirty days of continuous irrigation; 121 nights; "R-6: 18 permits"; $349; "$2,500.00, one year in jail"; capitalization at ten percent; capitalization at four percent; Ordinance 45-2001; a 1.50% lodging tax; bear resistant for 120 minutes; 7:00 a.m. to 5:00 p.m.; $148/bedroom; within 48 hours in an emergency; "January 15, 2027, all commercial businesses"; $350 for STR; "R-15B: 21 permits"; within 10 days of the transfer.
  - The drafter's own check reported 10 more negatives.
- **Figures read against the source, matching unless a finding says otherwise:**
  - Short-term rentals:
    - zone caps RR 2, R-3 1, R-6 81, R-15 47, R-15A 8, R-15B 12, R-30 1, R/MF 190, R/MFA 12, AH 9, MU 39, NC 1, SCI 2, SKI 2, and the six uncapped districts;
    - fees $394 and $148 a unit, and the $150 license;
    - 120 nights; 2 per bedroom plus 2, and 3 in a studio;
    - 24 hours, 2 hours and 48 hours' notice; 14 days to renew; 21 working days;
    - January 1, 2023; $500; 10 percent;
    - the Temporary permit's 15 days and 90 days;
    - the renewal window November 15, 2026 to January 14, 2027.
  - Taxes:
    - 1.00 + 1.00 percent lodging; 5 and 10 percent STR; May 1, 2023;
    - city sales tax 2.70 percent (1.00 + 0.50 + 0.15 + 0.45 + 0.60); county 3.60, RFTA 0.40, state 2.90, fire 0.50 and Confluence 0.25, for 10.35;
    - totals 12.35, 17.35 and 22.35;
    - filing by the 20th; business license tiers $150, $200, $400 and $750;
    - transfer taxes 0.5 and 1.0 percent.
  - APCHA:
    - Table III, 2026 ($618 to $3,686) and 2027 ($637 to $3,797);
    - 30 days; 45 days; three months; 24 hours; $150 to $180.
  - Trash:
    - 90 minutes; 72 hours;
    - 6:00 a.m. to 7:00 p.m. (12.08.040(B)) and 6:00 a.m. to 5:00 p.m. (12.04.060);
    - ten feet; 24 hours; $25; April 15 to November 15;
    - the court schedule's $250, $500, $1,000 and $50, $250, $500;
    - organics October 15, 2023, January 15, 2026 and January 15, 2028; about $80 a month.
  - Snow: three hours; five feet; 72 hours; 3 a.m. to 7 a.m.; $50.
  - Watering:
    - May 12 and 15, 2026; the odd and even days; 8 AM to 6 PM; 21 days;
    - both fine tables, re-read on the page image at 110 dpi: every figure matches `ocr/dc-16335-fine-tables-page-image.txt`.
  - Discrimination: September 24 and October 25, 2024; 18 months; 55; November 17, 1981; 14 and 30 days; $300 and 90 days.
  - Contractors:
    - $450 and $142; test fees $100, $75, $50 and $25;
    - insurance $500,000, $1,000,000 and $300,000;
    - 25 questions; three years (affidavit) and two years (page); 32 square feet.
  - Benchmarking: 5,000 and 15,000 square feet; June 1, 2026; April 12, 2022.
- **Statutes read whole:** 13-10-103, 13-10-113 and 38-12-301. Also read: 31-15-401(1)(c) with its neighbours, 38-12-505(1)(b)(IX) in its list, and 29-20-104(1)(e.5) and (e.7). The rows don't cite 29-20-111. Each row states these correctly, apart from m4's dropped exception.
- **Parents:** all six exist with matching topic keys. The subletting, snow, landscaping and maintenance clause sentences match `no-sublet-assign`, `snow-removal`, `landscaping-irrigation` and `landlord-maintenance`. No row needs a flag apart from the trash row's proposed one (S2).
- **Ordinance No. 9, Series of 2022 was read whole** (14 pages). It deletes 26.575.220 and enacts Chapter 26.530 whole and the 26.104.100 definitions. Nothing in it is struck-and-added text.

## Serious findings

**S1. Lodging row: the transfer tax base for a lease that is a de facto conveyance is misread.**
- The RETT Exemption Application's exemption J says the tax "shall be based upon the capitalization at five (5) percent of the average annual rental over the entire term of the lease, including any renewal term, plus the actual consideration, other than rent, paid or to be paid. When the average annual rental cannot be determined, or at the election of the Director of Finance, the tax shall be based upon the assessed value of the property covered by the lease".
- Capitalization at five percent values the yearly rent at a 5 percent rate, about twenty times the rent. The body said the lease "is taxed on five percent of the average annual rent", a base about 400 times too small. It also dropped the assessed-value alternative.
- Also dropped: the 1.0 percent RETT's exclusion of the first $100,000 (page), and the exemption's proof (a lease copy and a notarized statement).
- Fix: the source's words are quoted rather than paraphrased, with the alternative, the $100,000 exclusion and the proof. The notes say what capitalization means. Both RETT citation lines' notes are updated.

**S2. Trash row: the recycling and yard waste duty in the posted code is missing (the known gap).**
- Section 12.06.050(A), in the 2013 Title 12 the row says it read whole: "All recyclables, compostables and Yard Waste accumulated on any premises shall be placed in a container separate from trash, or in a suitable manner such as cardboard broken down and placed on a shelf."
- Section 12.06.040(B): banned yard waste "is required to be separated from trash", and haulers "shall not pick up trash that contains banned Yard Waste materials" (12.06.030(L)).
- Section 12.06.070(C): a violation "whether as Hauler, owner or occupant, shall be unlawful", and each violation is a separate offense.
- The body gave only the haulers' duties and the page's organics phases. The notes' proposed flag rested only on organics, "if the check rounds treat organics collection as recycling".
- Fix:
  - a new "Recycling and yard waste" bullet;
  - the lease sentence now covers sorting recyclables and yard waste;
  - the flag proposal now rests on 12.06.050(A) and marks only the words "provide recycling containers" (see the organics answer below).

## Minor findings

**m1. Short-term rental row: conditions dropped and attributions loose.**
- **Lodging Exempt permit:** the ordinance's unified brand and marketing model and the affidavit (26.530.030(B)(3)(b), (c)) were missing.
- **Lodge unit owners:**
  - The body said they "must get a Classic or Owner-Occupied permit instead".
  - The Guidelines say "As an alternative to the STR-LE permit, an owner of a unit within a lodge or condo-hotel property may choose to apply for a STR-C or STR-OO permit"; the page says the same of owners "wishing to operate outside of a lodge's LE permit". Only one permit is allowed per unit.
  - The ordinance's own parenthetical says "Condo-hotel properties must apply for a Lodging-Exempt STR permit".
- **Waitlist (26.530.040(D)(6)):** the address-match condition and the denial for a violation during the waitlist were dropped.
- **Ownership:** the Guidelines' "at least 10% ownership interest" for a permittee was missing.
- **Section numbers:**
  - "not refundable" was cited to 26.530.070; it is 26.530.040(D)(2).
  - Occupancy in advertising is in the ordinance (26.530.050(A)), not only the Guidelines.
  - The license requirement is in 26.530.030(A)(4) and (C)(1).
- **License fee:** the Guidelines give the business license as "$150/unit/year".
- **Revocation:** 26.530.040(D)(10)'s grounds were missing. They are failure to rent the property during the permit's term, failure to pay STR taxes and fees, and three violations. This bears directly on a landlord who switches to a long lease.
- **Attributions:** the Temporary permit, the 14-day waitlist reply and the 30-day sentence are all in the dated Guidelines (pages 11 and 19), not only on the page.
- Fix: each restored and attributed.

**m2. Short-term rental notes, LEAD line and decision log: "a later ordinance (unread) amended Chapter 26.530" is wider than the sources.**
- The Temporary permit and the 14-day reply show only that the program changed after Ordinance No. 9. Section 26.530.050(D) lets the Council update the Guidelines by resolution, so whether an ordinance did it isn't shown.
- Fix: drafting call (1) and LEAD line 3947 narrowed.
- The decision log's "show a later amendment to Chapter 26.530" should be narrowed the same way at sync. This script doesn't touch the log.

**m3. Lodging row: "only", a conflict between pages, and the closing paragraph.**
- **"Only":** the business license page says the exemptions "include" three kinds, so "exemptions only for" is wider than the page. The page also says "subject to" the liquor occupation tax, not "paying" it, and "charitable non-profit".
- **Conflict between pages:**
  - The Short-term Rentals page still says "STR business licensees must file Sales, Lodging, and STR Excise Taxes directly with the City of Aspen Finance Department each month".
  - The tax pages say "As of January 1, 2025 all Sales Tax is reported to Colorado Department of Revenue".
  - The body now notes the conflict.
- **Closing paragraph:**
  - It said "no exemption for longer stays is stated here" (research wording) and then repeated the point.
  - It said the STR tax "follows the code's short-term rental definition", which no page says. The pages call it a tax on short-term rentals, and the Land Use Code defines those.
  - Rewritten to say what the pages say, once.
- **New LEAD line:** chapter 14.08 (business licenses), for question 2 below.

**m4. Deed-restricted row: it duplicates the VERIFIED Pitkin County row, and three smaller points.**
- **Duplication:** `edu-deed-restricted-rentals-pitkin-county` covers APCHA's regulations for every unit in APCHA's inventory, with no unincorporated-only limit. Unlike Pitkin's other rows, it doesn't say Aspen has its own rules, so both rows show for an Aspen property. The Aspen body restated that row's bullets nearly word for word and dropped some of its conditions:
  - the work, residence and asset requirements;
  - adult occupants qualified;
  - the inspection hours;
  - the $400 to $480 lease-copy fine;
  - the charges that may be passed on.
  - It also dropped the Stage 1 fines' 15-day cure period and CPI adjustment.
- **"Only":** the opening said "This applies only to a home in APCHA's inventory or under one of its deed restrictions". The ADU rule (III.1.D.1) reaches "a tenant in an Accessory Dwelling Unit (ADU) located in Aspen" with no restriction condition, so "only" was wider than the regulations. The cautious course should follow the rule for any Aspen ADU.
- **Title:** it gave Aspen ADUs rent caps.
- **Dropped exception:** the 38-12-301 paragraph dropped the land use exception in 29-20-104(1)(e.5) and (e.7), which the Pitkin row's VERIFIED wording has. It reaches city land use rules too (Aspen's 26.470 mitigation is a lead).
- **Fix:** the body is cut to the city's own angle:
  - a pointer to Pitkin County's entry for the landlord duties;
  - the Aspen ADU rule with its reach and the definition's tie to 26.520.070;
  - definition 67 and the Guidelines' no-permit sentence;
  - the 2027 Table III range;
  - the Pitkin row's 38-12-301 paragraph with "the county" made "a city or county" and "the local government".
- New title; one READ line added (29-20-104(1)(e.5), (e.7)); the 2026 Regulations line note narrowed. No conflict with the Pitkin row remains.

**m5. Trash row: title, storage, and small points.**
- **Title:**
  - "Fines From $250" is wrong: 12.04.070's first offense is $50 on the court schedule.
  - "Multifamily Properties Must Separate Organics" states the page's phase as a rule from unread code.
  - "Containers Outside" reads as permission.
  - All three are dropped.
- **Storage:** Ordinance No. 9, Series of 2022 (26.530.050(C)(2)(viii)(c)) makes STR hosts post that containers "must be stored indoors except between 6: 00 AM and 6: 00 PM on the day of scheduled trash or recycling pickup". That is a 2022 city text, newer than the 2013 printing, and the printing allows approved containers outside (12.08.020(B)). The cautious course didn't hold for that stricter case, so it now also keeps containers indoors outside pickup hours.
- **12.08.040(C):** "non-edible" restored to the yard waste exemption.
- **Hauler cite:** recycling in the base rate is 12.06.030(B), not only (C).
- **Court schedule:** it is a "schedule of bonds and minimum fines".

**m6. Snow row: the title made the page's "should" a "must".**
- "Snow and ice should not be placed on any sidewalk ..." became "Keep Snow Off Sidewalks and Streets".
- Fix: "Should Keep".

**m7. Watering row: the schedule narrowed to automatic systems.**
- The Mandatory Irrigation Schedule says customers "can only irrigate" on their days, and the body tied the days to automatic irrigation only.
- The page's "should be scheduled" for the automatic hours had become "run".
- Fix: both restored.

**m8. Discrimination row: the title and two points.**
- **Title:** "Wider" isn't right. The city's list lacks Colorado's veteran or military status, and source of income is a Colorado class too. The new title names classes the city lists ("Its Own List").
- **Nexus:** the page's proof element "a nexus between such intent ... and an action or refusal or failure to act" was dropped.
- **Penalty conflict:** the court schedule's "(Maximum $300/90 days)" differs from the page's one-year penalty. The body now says so; it was in the notes only.

**m9. Contractor row: conditions and the cautious course.**
- **Inspections:** "present at the worksite during all inspections and conferences with the Building Division, unless prior arrangements have been made" (8.12.060(b)(4), as the affidavit quotes it) was cut to "all inspections".
- **Plumbing footnotes:** the permit-exempt list's footnotes were dropped. Replacing a defective pipe, or replacing or rearranging valves, pipes or fixtures, needs a permit.
- **Cautious course:** "unless the Building Department confirms in writing that you qualify" reached the electrical and plumbing work too. There the affidavit's certifications exclude "a rental property (occupied or to be occupied by tenants, whether transient or permanent)" under state law, so a local answer doesn't settle it. The course now keeps that work with licensed contractors.
- **Maintenance license:** the license descriptions (page image) list a property-specific Maintenance license with a Maintenance B.E.S.T. card. It is added, attributed.

**m10. Penalty paragraph (four rows), every row's notes and four citation lines: the charter's adoption.**
- The rows said the charter was "adopted at the city's special election of June 16, 1970". The posted charter is dated June 16, 1970. Its certificate is the charter convention's "Certificate of Final Adoption" of May 14, 1970, "for submission to the people of Aspen at a special election to be held on June 16, 1970". It doesn't certify the election's result.
- Home rule itself is settled: the prefatory synopsis says "framed in conformity with Article XX", and Ordinance No. 9's first recital names "the home rule charter of the City".
- Fix: "submitted to the voters at a special election on June 16, 1970, the date it carries". Notes and the four charter lines are corrected to match. The court-of-record wording was checked and is right as drafted (see the penalty paragraph below).

**m11. Benchmarking row: "The city publishes a covered building list each year".**
- Only the 2026 list was read.
- Fix: "each year" dropped.

## The drafter's questions
1. **Is the page summary enough for the discrimination row?**
   - No, not to close it.
     - The page is a "Summary of substantive revisions". Its class list, exemptions and enforcement steps read like ordinance text, but they are the page's.
     - It omits the prohibited practices and the definitions.
     - Its penalty conflicts with the court schedule's note (m8).
   - The row is still worth keeping as written:
     - every rule is attributed to the page;
     - the course on exceptions is to rely only on one both the city and Colorado allow, which covers the stricter case.
   - It waits on the 2024 ordinance (records host) or codified chapter 15.04 (Municode), item 62.
2. **Should a long-term landlord's business license be its own row?** No, not now.
   - The only text read is the page's general sentence ("any entity doing business within the City limits, either directly or indirectly"). The section it prints whole, 23.32.020, is a sales tax license for "the business of selling at retail", which a residential lease isn't.
   - Section 14.08.040 is unread. A row would rest on a page's summary of unread code and couldn't close.
   - Keep the open point and its cautious course (hold the license) in the lodging row, which a long-term landlord reaches through `edu-rent-tax-co`. The new 14.08 LEAD line goes on item 62's reading list.
3. **One versus two (the owner-builder's new-home permits).**
   - The affidavit prints 8.12.060(b)(1) from Ordinance No. 1, Series of 2023: "not more than one building permit for new home construction in any three year period and not more than one building permit at a time".
   - The Homeowner/Builder page (undated) says "any two-year period", likely the pre-2023 rule.
   - The ordinance text is the better source and the stricter limit. The row gives three years first with the page's two years in parentheses. Keep that.
   - The PDF's November 2018 file date predates the ordinance it quotes, so the form was revised in place. Recorded in the notes; not a reason to doubt the quote.
4. **The contractor license scan (DocumentCenter/View/4937), read on the page images (2 pages, 120 dpi):**
   - Electrical: "DORA State Contractor AND DORA Master Electrician".
   - Plumbing: "DORA State Contractor AND DORA State Master Plumber".
   - These match the OCR, and the row's sentence holds.
   - The scan also shows:
     - the Maintenance (Property Specific) class (m9);
     - asterisked licenses (Electrical, Plumbing, Low Voltage, Fire Alarm, Fire Sprinkler) that can't use reciprocal certifications;
     - "Owner/Builders are only required to have an Owner/Builder B.E.S.T. card".
   - The citation line is updated.

## Rule by rule
- **Short-term rentals (Ordinance No. 9, Series of 2022, read whole):**
  - Natural-person holder: "Permits shall only be issued in the name of one natural person who has an ownership interest", plus the 10 percent officer rule. The page and Guidelines refuse LLC or trust names.
  - Zone caps: all 14 capped zones and the 6 uncapped districts match the ordinance and the page. Classic permits in place on January 1, 2023 may exceed the caps (section 2).
  - Fees match (m1 for the refund cite and the per-unit license).
  - Once a year: "STRs must be occupied by a short-term renter a minimum of once per year, as shown in tax filings to be eligible for renewal" matches 26.530.040(D)(8). The abandonment rule ((D)(9)) exempts Lodging Exempt permits.
  - 30-day carve-out: "Long-term rentals of 30 or more days do not qualify" (page) and "thirty (30) days or more at a time do not satisfy" (Guidelines).
  - The body's advice holds: keep the subletting clause, since only an owner can hold the permit. That rests on 26.530.030(A)(1) and the Guidelines' 10 percent.
  - The later change to 26.530 is now described no wider than the Temporary permit shows (m2).
- **Set-out time:**
  - Three windows: 12.08.040(B), 6 a.m. to 7 p.m. for curbside pickup; 12.04.060, 6 a.m. to 5 p.m. in residential zones; the STR notice, indoors except 6 a.m. to 6 p.m.
  - All start at 6 a.m. Back in by 5 p.m. meets every window in every zone, so the course holds for the stricter case. Indoor storage was added for the STR notice's stricter text (m5).
- **Organics:**
  - The dates (October 15, 2023; January 15, 2026; January 15, 2028) are the Organic Waste page's.
  - "Yes, but these outdoor compost bins will come with the waste hauler service that you set up for your complex" is the FAQ's (file of July 10, 2025).
  - Who must provide bins rests on page and FAQ only. Ordinance No. 04, Series of 2023 (chapter 12.05) is unread. The body attributes both and keeps the multifamily course, which is right.
  - **The proposed flag:** the first sentence of `edu-no-recycling-notice-rule-co` states silence on three things: telling tenants how to recycle, handing out a recycling notice, and providing "recycling containers or collection". Only the last is met by a long-term rental rule: 12.06.050(A)'s separate containers, enforceable against owner or occupant. The notice duty is the STR ordinance's alone. So the flag should name only "provide recycling containers", rest on 12.06.050(A) now, and add organics collection once 12.05 confirms the page. Done in the notes (S2). The organics "if" is dropped: 12.06.010 defines compostables apart from recyclables, so organics alone wouldn't carry it.
- **APCHA row** (2026 Regulations read at the cited sections; 38-12-301 read whole):
  - Every quoted figure and duty matched.
  - No conflict with the Pitkin County row.
  - The duplication is cut back to the city's angle (m4).
- **Lodging taxes:** every tax is named with its rate:
  - two 1 percent lodging taxes (Ordinances 45-2000, 31-2010);
  - 5 and 10 percent STR taxes (Resolution 106-2022);
  - six sales taxes, totalling 10.35 percent;
  - the 12.35, 17.35 and 22.35 percent totals;
  - the transfer taxes.
  - The pages' tobacco and use taxes don't reach rentals. No 30-day exemption is stated, and none is implied after m3.
- **Contractor row:**
  - The owner-builder definition ("for his or her own use", single-family, no condominium owners) is read with its conditions.
  - The cautious course for a rented unit or ADU in an owner-occupied home now holds for the stricter case (m9).
  - The page's owner exemption from licensing ("Homeowners that are undertaking their own contractor work are exempt") is given only with the owner-builder conditions.
- **Penalty paragraph:**
  - The home rule wording is corrected (m10).
  - The court-of-record wording is right:
    - Neither the charter (7.2(a), quoted accurately up to "of the city") nor the court's pages say whether the court is of record.
    - The advisement's "$2,650.00, one year in jail, or both" is quoted accurately.
    - 13-10-113(1)(a), (b) and (1.5) and 13-10-103 are stated correctly: (1.5) is on 13-10-103's list and (1) isn't.
  - One more point for the record: the court schedule's 90-day maximums show the court imposes jail. A court not of record may not (13-10-113(1.5)), so this points to record status, but no city text says so, and the paragraph rightly doesn't.

## Closing test (after this round's fixes)
- **Could close:**
  - `edu-short-term-rental-aspen`: rests on Ordinance No. 9, Series of 2022 (read whole), the dated STR Program Guidelines (November 6, 2026, adopted under 26.530.050(D)), the charter, the court's advisement and statutes read whole. Two page-only statements stay, attributed as the city's current application instructions, not summaries of code: proof of residence at the address, and the renewal window. The current 26.530 is a recheck item, not a blocker.
  - `edu-deed-restricted-homes-aspen`: rests on APCHA's dated 2026 Regulations and statutes. 26.520 stays a lead.
- **Wait on item 62 (Municode, records host):**
  - `edu-lodging-tax-aspen`: the rates rest on undated pages. Needs chapters 23.50 and 23.54, and 14.08 for the license point.
  - `edu-wildlife-trash-aspen`: organics rests on page and FAQ; needs the current Title 12 with chapter 12.05 (Ordinance No. 04, Series of 2023), and the 2013 printing may be stale (m5).
  - `edu-sidewalk-snow-aspen`: a page alone; needs the code section.
  - `edu-watering-schedule-aspen`: needs chapter 25.28 or the May 12, 2026 action. The new-planting exceptions and temporary rates rest on the page.
  - `edu-housing-discrimination-aspen`: needs the 2024 ordinance (question 1).
  - `edu-contractor-license-aspen`: the license requirement is a page's summary of chapter 8.12. Needs chapter 8.12 or Ordinance No. 1, Series of 2023 whole.
  - `edu-energy-benchmarking-aspen`: needs Ordinance No. 05, Series of 2022 or chapter 8.60.

## Rule 80: passages last edited (to read against the source after applying)
- **Short-term rentals:**
  - the Lodging Exempt sentence (26.530.030(B)(3));
  - the lodge-owner and Temporary permit sentences (Guidelines, the STR-LE section and page 11; page);
  - the waitlist sentence (26.530.040(D)(6));
  - the 14-day sentence (Guidelines page 19);
  - the 10 percent clause (Guidelines page 12);
  - the fees sentence (26.530.070, .040(D)(2), .030(A)(4), .040(C)(1); Guidelines page 25);
  - the advertising sentence (26.530.050(A));
  - the (D)(10) revocation sentence;
  - drafting call (1).
- **Lodging:**
  - the transfer tax bullet (exemption J; the RETT page's $100,000);
  - the license exemptions;
  - the sales tax parenthesis (1407 page);
  - the closing paragraph.
- **Deed-restricted homes:** the whole new body: the ADU bullet against III.1.D.1 and Part VII definition 1; definition 67; the 2027 table; the 38-12-301 paragraph against 38-12-301 and 29-20-104(1)(e.5), (e.7); and the pointer list against the Pitkin row.
- **Trash:**
  - the new recycling bullet (12.06.050(A), .040(B), .030(L), .070(C));
  - the storage sentence (26.530.050(C)(2));
  - "Non-edible";
  - the title;
  - the flag note.
- **Watering:** "can only irrigate" and "should be scheduled" (1783 page).
- **Discrimination:** the nexus sentence and the fine schedule sentence; the title.
- **Contractors:** the inspections clause (affidavit (b)(4)), the plumbing footnote (DocumentCenter/View/206), the cautious course, and the Maintenance license sentence (4937 page 1).
- **The penalty paragraph's charter clause** (four rows) and the charter notes and lines (certificate of final adoption).

## Script
`/tmp/claude-1000/s/073765674145/scratchpad/as1/tools/apply-aspen-r1.py` (SHA-256 b609d318533a7bf3c828de7ea446b12df2643f21c9bc74408913c8f29bf98a0a)
- **Usage:** `python3 -I /tmp/claude-1000/s/073765674145/scratchpad/as1/tools/apply-aspen-r1.py [--dry-run] [--root REPO_ROOT]`.
  - The default root is the live repo; `--root` is only for testing on a scratch tree.
  - Any other argument is refused.
- **What it edits:** only the title, bodyText and notes fields of the 9 named rows (by id, jurisdiction 0803620 checked), plus 12 named citation lines (citation and notes fields only) and 2 inserted lines.
- **Safeguards:**
  - It refuses any old text not found exactly once in its field and record.
  - The deed-restricted body is replaced whole only if it is byte for byte the text this check read.
  - It keeps LF in the clauses file and CRLF in the citations file.
  - Nothing is written unless every edit applies.
  - It never touches status or last_checked.
- **Tested:**
  - `--dry-run` against the live files: 58 field edits, 12 line edits and 2 inserts would apply.
  - On a scratch tree (the two CSVs plus `places-CO.csv`, `topics-CO.csv`, `subjects-CO.csv` and `check-local.py`, which reads them): `check-local.py` OK before and after.
  - Only the 9 Aspen records and 14 Aspen citation lines changed, and line endings were kept.
  - The quote check after the fixes found 43 of 43.
  - A second run refuses, and an unknown argument is refused.
  - The scratch tree has been deleted.
