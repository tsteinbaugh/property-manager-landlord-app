# Basalt town (GEOID 0804935): independent check, round 1 (2026-12-18)

Scope: the 16 Basalt town rows in `local-clauses-CO.csv` (all LANDLORD_EDUCATION, NEEDS_REVIEW, inactive, ADDS) and their 64 lines in `citations-local-CO.csv` (lines 5707 to 5770: 60 READ, 4 LEAD). I read the drafting record ("Basalt town: drafting (2026-12-18)" and "Basalt town: Municode read in Taylor's local Chrome; rows added and filled in (2026-12-18)" in the decision log). I did not draft these rows. I read them against:

- the town's pages and documents (`~/local-corpus-build/CO/basalt/txt/`, `ocr/`), and the 26 saved Municode files (`chrome/`, Supplement 28, codified through Ordinance No. 08-2025), including the TRANSCRIBED file;
- the ordinances, read whole where a row rests on them: No. 08-2024 (household; struck text read on the page image `derived/img/ord-08-2024-occupancy-5954/p-4.png`), No. 03-2025 (short-term rentals, Exhibits A and B), No. 05-2025 (water, fee schedule), No. 07-2025 (parking, Appendix C), No. 21-2025 (lodging tax), No. 04-2026 (ADUs, 16-31), Resolution No. 3-2026 (Good Deeds form);
- the Community Housing Guidelines (6/25/25) and the Renting Affordable Housing FAQ;
- the Municode home page's list of adopted, uncodified ordinances and the town's 2025 and 2026 ordinance pages;
- the DOR rate workbook (Basalt rows read with `lake-county/tools/xlsx-rows.py`) and the DR 1003 transcript (`../county-lodging-2026-12-02/`);
- the saved 2026 C.R.S.: 18-1.3-503(1.5); 18-9-106(1)(c), (3)(a); 29-2-204(1); 29-20-111(3), (4); 30-11-107.5(1); 39-26-704(3)(a), (b); and title 31 for the 31-15-401(1)(c) and 31-35-402(1)(f) quotes;
- the parent rows (through `library.py join` to the scratchpad) and the VERIFIED rows' rule types by topic.

I edited no row and made no web or browser request.

**Result: 1 serious and 12 minor findings.** Every quote is exact and no figure is contradicted by its source. The serious finding is in the short-term rental row: its list of where short stays aren't allowed names only ADUs in the town's grant or loan program, and its "one party at a time" bullet reads as allowing a home with an ADU to be rented short-term, while Ordinance No. 04-2026's 16-492(a) requires every ADU to be occupied as the primary residence of those living in it (S1). The ADU row itself gets this right.

- **Quotes:** all exact. 101 double-quoted passages in titles and bodies, 0 missing. Single-quoted passages: 71 in the row notes (5 not found, all expected: the struck Ordinance No. 08-2024 text, which I read on the page image, and the drafter's own words "so shown on Municode" twice and "ask the Police Department"); 103 in the citation notes, 0 missing.
- **Rows with no finding:** household, town water apart from m4, snow, street parking apart from m10, nuisance, fire protection. Every other row has a fix.
- **Closing:** all 16 rows can close after their fixes and a clean round 2. The short-term rental row needs S1 first. The wood stove row rests wholly on the hand transcription (m11).

## Integrity

- **Hashes.** `SOURCES.txt` lists 105 files: the 79 in `raw/` (two-column lines) and the 26 in `chrome/` (tab-separated: path, hash, URL, time). All 105 match (recomputed with Python `hashlib`, 0 bad, 0 missing), and those are all the files in `raw/` and `chrome/`. Its mixed format means `sha256sum -c` can't read it directly. `chrome-raw/` isn't hashed; it's the unaltered tool output the `chrome/` files came from (I spot-checked 16-203(c)(3) in both).
- **Quote check (my own, `scratchpad/basalt/qc/qc.py`, `python3 -I`):**
  - **Method:** every double-quoted passage in the 16 titles and bodies, paired in order by splitting on the quote mark, split at ellipses. Whitespace, case, quote marks, dashes and spacing around punctuation normalized. Searched in `txt/`, `ocr/`, `chrome/`, the DR 1003 transcript and C.R.S. titles 13, 29, 30, 31, 38 and 39. Single-quoted passages in the row notes and the 64 citation notes checked the same way.
  - **Result:** 101 passages, 0 missing.
  - **Near-misses:** I planted 8, kept outside the corpus (48 hours for the sidewalk; "less than thirty-one (31) consecutive calendar days"; ADUs as "the primary residence of the owner"; a twelve-month minimum lease; water accounts "in the name of the tenant"; 48 hours to repair a container; a six-foot leash; thirty days' shutoff notice). All 8 were absent, and 3 true controls were found.
- **Passages found only in the TRANSCRIBED file:** 18-63(a) (wood stoves), and with it the whole wood stove row (18-61 to 18-67). No other row rests on the transcription. See m11.
- **`check-local.py`:** `check-local: OK`.
- **Parents and topics.** All 16 parents exist, are active and VERIFIED, and are tagged CO. Each row's topic_key matches its parent's, except fire protection (`fire-safety-grilling` under `edu-fire-code-standard-co`), the established VERIFIED pairing. The rule types follow the VERIFIED precedents:
  - rent-tax: REQUIRED/CONDITIONAL in 57.
  - sublet-assign: CONDITIONAL/CONSTRAINED in 9.
  - permitted-occupants: CONSTRAINED in 48.
  - accessory-dwelling-unit: CONDITIONAL/CONSTRAINED in 53.
  - rent-control: CONDITIONAL/CONSTRAINED in 18.
  - municipal-utility-lien: REQUIRED in 36.
  - landscaping-irrigation: REQUIRED in 57 (watering, weeds).
  - recycling-notice: REQUIRED in 33.
  - pet-policy: CONSTRAINED in 46.
  - snow-removal: REQUIRED in 38.
  - parking-vehicle-rules: CONSTRAINED in 7.
  - nuisance: REQUIRED in 35.
  - fire-safety-grilling: CONSTRAINED in 17.
  - disturbance: PROHIBITED in 14.
  - heating: CONDITIONAL/REQUIRED in 22.
- **Research notes in bodyText.** I searched titles and bodies for "LEAD", "OCR", "transcri", "scan", "silent", "doesn't say", "not stated", "drafting", "checker", "research", "Chrome", "not read" and similar, and for silence phrasings ("no rule", "doesn't", "isn't", "nothing in"). No true hits. The Municode footers and the "the Municipal Code on Municode doesn't yet include that ordinance" clauses state the code's currency, the established pattern. The snow row's "It doesn't mention the public sidewalk" describes the library's clause, not the law.
- **DOR workbook (confirmed):** sheet 1 rows 21 and 22, sheet 2 rows 328 and 416: BASALT 440005 EAGLE, Self Collected blank, total 8.45 (State 2.9, County 1, City 3, RTA 0.8, MTS 0.5, ECD 0.25); BASALT 570018 "PITKIN (in Basalt)", total 9.55 (County 2.1). DR 1003 line 30: "Eagle County | Unincorporated Eagle County and the town of Gypsum | 4% | -"; no Pitkin County line.
- **Later ordinances.** Municode's home page lists as adopted and not codified: 10-2026, 07-2026, 05-2026, 04-2026, 03-2026, 02-2026, 01-2026, 22-2025, 21-2025, 20-2025. The rows rest on the codified text plus 21-2025 (lodging tax), 04-2026 (ADUs, 16-31) and 03-2025. 03-2025 is not on that list, though 16-203's codified history doesn't include it: the drafting record calls this a codification gap, rightly, but the Chrome section's list of uncodified ordinances wrongly includes "03-2025 (short-term rental fee)" (m10). Of the rest:
  - 03-2026 (8-2, EV charging) and 05-2026 (new 8-8 and the Appendix C penalty schedule) touch the parking row's sources and weren't read (m10).
  - 01-2026 (11-1 and 11-178, right-of-way use) touches Chapter 11 but not 11-3 or 11-95 by its title.
  - 07-2026 (the 2025 Colorado Wildfire Resiliency Code, 18-103) isn't relied on; the fire row covers only 7-36 and Article X.
  - 10-2026 creates an "Article XXIII" (16-501 to 16-504, expedited review) while 04-2026 adds an "Article XXIII" for ADUs (16-487 to 16-493); codification may renumber one (m2).

## Answers to the drafter's questions

### Drafting session

1. **Row 1:** yes. The two county parts, the 2027 notice's figures and the under-30-day scope (4-122's Accommodation definition, 4-123 and Ordinance No. 21-2025's third paragraph, "less than thirty (30) consecutive days") are right. See m1 for one exception dropped from 4-64(k).
2. **Row 2:** the subletting clause course is fair, and the 16-268 penalty is stated as Appendix C prints it ("Up to $300 per day or imprisonment for up to 30 days or both"). But the row needs S1.
3. **Row 3:** yes to both. "For the courts" is right for how the one-or-two-roomer limit sits with 29-20-111(3). Quoting 16-203(c)(4) and saying to read it with the 2024 text, without calling it void, is fair.
4. **Row 5:** yes. The Good Deeds bullet is worded as the form of agreement (E: "The Short Term Rental of all or any portion of the Subject Property is prohibited."; G: no renting "for any period of time" without ECHDA's prior written approval, except a Qualified Employer). The APCHA pointer is right. See m3 for a section number.
5. **Row 6:** REQUIRED is right (13-44, 13-45, 13-34(g)(1) and 13-42(c) bind the owner). 13-44's second sentence is now quoted from the codified text and matches.
6. **Rows 8 and 9:** overtaken. Articles VII and VIII are now read as codified.
7. **Row 10:** overtaken. 11-95(a), (b) make both points code.
8. **May/must and exceptions:** see m5 (watering: "immediately" and the other persons mailed), m7 (dogs), m8 (trees: the emergency removal exception) and m9 (noise penalty).

### Chrome session

1. **Penalties, 364 days or one year:** follow 1-82. It is the code's own text (Ord. 01-2025, adopted to conform penalties with state law), and Appendix C only sets fines under it. Two rows still say "one year" from the schedule (m6). 1-82's last sentence also caps the penalty for an offense that is also a state offense at the state penalty, which matters for disorderly conduct (m9).
2. **Parking, the "8-2 (8)" label:** yes. 8-2(5) is the rule (MTC 1204(5), "seventy-two hours or more"), and citing the fee schedule without its label is right.
3. **Dogs, where to license:** yes. 7-133 names the county's offices, and the town's page sends owners to the Police Department; "ask the Police Department" is the practical course.
4. **Short-term rentals, Ordinance No. 03-2025:** yes for the regulatory fee and the exemption, which are only in the ordinance. The sales tax license isn't in Ordinance No. 03-2025's (1); it comes from the Short-Term Rental Business License page ("obtain a Sales Tax License and Short-Term Rental Business License yearly"), so the notes should say so (m12). The quoted conditions do read the same in the codified 16-203(c). The codified (3) isn't cut in the saved file (m12).
5. **Business license "for the courts":** yes. 6-2 reaches "any kind of business, profession or occupation", and 6-6(3) and (6) could each be argued either way for a landlord. The written answer and the license if yes is the cautious course.
6. **Snow, 11-3:** yes, a fair summary as written.
7. **Nuisances, 7-6:** yes, fair. 7-6 reaches nuisances on "public or private grounds", which covers a rental lot.
8. **Wood stoves:** I can't re-read Municode. The transcription is internally consistent, and the comma reading of 18-63(b)(1) is the natural one. See m11.
9. **Chickens in the dogs row:** fine. The title names it, and the row's topic is pets.

## Findings

### Serious

**S1. Short-term rentals: the row lets an ADU, or a home together with its ADU, be read as open to short stays, which 16-492(a) doesn't allow** (`edu-short-term-rental-basalt`).

- **What the row says:**
  - "One party at a time. A home in a multi-family building, a single-family home, or a single-family home with an accessory dwelling unit or detached suite may be rented short-term to only one party or entity at a time."
  - "Where short stays aren't allowed. Homes in the R-4 MD zone district ... an accessory dwelling unit in the town's ADU grant or loan program can't be rented short-term ..., and homeowners' associations and site-specific approvals may set stricter rules."
- **What the sources say:**
  - Codified 16-203(c)(5) (2022 text): "Properties containing a single-family dwelling unit or a primary single-family dwelling unit with an accessory dwelling unit or detached suite may only be rented on a short-term basis by one (1) entity or party at any one (1) time."
  - Ordinance No. 04-2026, Exhibit H, 16-492(a), effective March 19, 2026, later and specific: "Accessory Dwelling Units must be occupied as the primary residence of the individuals living in them." This applies to every ADU. 16-492(c)(6)'s short-term bar is an added term for grant or loan units.
  - The ADU row already draws the consequence: "So an ADU is rented as a home, not for short stays."
- **Why it's serious:** a landlord reading the short-term rental row alone would conclude that only grant or loan ADUs are barred, and could license and rent an ordinary ADU, or the whole property with its ADU, for short stays. That is a zoning violation (16-268: misdemeanor, each day a separate offense, attorney fees). The two rows also contradict each other.
- **Fix:**
  1. **"Where short stays aren't allowed":** replace "an accessory dwelling unit in the town's ADU grant or loan program can't be rented short-term (see the town's entry on accessory dwelling units)" with "an accessory dwelling unit must be occupied as the primary residence of the people living in it (section 16-492(a), added by Ordinance No. 04, Series of 2026), so don't rent an ADU for short stays, and a unit in the town's ADU grant or loan program carries an express ban too (see the town's entry on accessory dwelling units)".
  2. **"One party at a time":** after "at a time." add "Since 2026 an ADU itself must be someone's primary residence, so this doesn't open the ADU to short stays."
  3. **Notes:** add the drafting call "check round 1, S1: 16-203(c)(5)'s 2022 wording is read with 16-492(a) (Ord. 04-2026, later and specific); ADUs are advised off short stays, as the ADU row says."

### Minor

**m1. Taxes: 4-64(k)'s two exceptions** (`edu-sales-lodging-tax-basalt`). The row says the town's sales tax applies "with the same exemptions as the state's sales tax under C.R.S. 39-26-114". 4-64(k) adopts them "except the exemption allowed by Section 39-26-114(11), C.R.S., for purchases of machinery or machine tools, and except the exemption of sales and purchases of those items in Section 39-26-114(1)(a)(XX)". Neither matters for rent, but the exceptions should be kept. Replace "with the same exemptions as the state's sales tax under C.R.S. 39-26-114" with "with the state's sales tax exemptions under C.R.S. 39-26-114, apart from two the code excludes".

**m2. ADUs: lot size, and the article's number** (`edu-accessory-dwelling-basalt`).

- **Lot size:** 16-491(a) allows an ADU only on single-family lots: both kinds over 8,000 square feet; attached only from 6,000 to 8,000; none under 6,000 unless the PUD approved it; one per subdivided lot on two-family lots; "ADUs are not permitted on multi-family lots". The row says only that "lot size decides whether a detached ADU is allowed". Replace that clause with "lots under 6,000 square feet can't have one unless their PUD allowed it, lots of 6,000 to 8,000 square feet only an attached one, and multi-family lots none".
- **The article's number:** Ordinance No. 10-2026 (adopted June 9, 2026, on Municode's uncodified list) also creates an "Article XXIII" (16-501 to 16-504, expedited review for affordable housing). Optional: in the footer, after "read it in Ordinance No. 04, Series of 2026", add "(the article or its sections may be renumbered when codified)".

**m3. Deed-restricted housing: the owner-relocation rule's section** (`edu-deed-restricted-rentals-basalt`). The relocation paragraph ("If a unit is listed for sale and the owner must relocate ... A minimum six (6) month written lease ...") is item 3 of "C. ADDITIONAL INFORMATION" in Part II, Section 4 (Procedures for Sale and Purchase), on pages 19 to 20 of the Guidelines. Section 5 is Occupancy Priorities (page 21, scanned). Replace "(Part II, Section 5)" with "(Part II, Section 4(C)(3))". The Guidelines' own "owner's cost as defined in Section 5 below" points to the definition in Section 6, which the row already uses; no change needed there.

**m4. Town water: inspection access is on 15 days' notice** (`edu-town-water-basalt`). 13-24: "Property owners shall make access available during regular working hours to Water Department personnel within fifteen (15) days of notification, except in the case of emergencies, which require twenty-four (24) hours' notice." The penalty is added to the bill "both at each billing period" with estimated usage. Replace "Owners must give the Water Department access during regular working hours" with "Owners must give the Water Department access during regular working hours within 15 days of its notice (24 hours in an emergency)".

**m5. Watering: the notice orders immediate correction; waste carries the general penalty** (`edu-water-restrictions-basalt`).

- **The order:** 13-36(d)(1) says the notice "shall ... order that it be corrected, cured or abated immediately". The 15 days is only when disconnection becomes possible, and the notice is also "mailed to any other person responsible for the violation or its correction". Replace "if it isn't corrected within 15 days, the town may disconnect service" with "the notice orders the violation corrected immediately, and if it isn't corrected within 15 days, the town may disconnect service; a copy also goes to anyone else responsible".
- **Waste:** 13-36(b): anyone found wasting water "shall be subject to the penalties set forth in Section 1-82". After "with a reconnection fee charged to the owner" add "and wasting water is punishable under the code's general penalty".

**m6. Wildlife and dogs: "one year" should be 364 days** (`edu-wildlife-trash-basalt`, `edu-dogs-basalt`). Both rows give Appendix C's "imprisonment not to exceed 1 year", while 1-82 (Ord. 01-2025) caps jail at "three hundred sixty-four (364) days" and the other twelve rows follow 1-82 (Chrome question 1).

- **Wildlife:** replace "the fee schedule lists a fine of up to $2,650 or up to one year in jail or both, in the court's discretion (Appendix C)" with "a fine of up to $2,650 (the town's fee schedule), up to 364 days in jail, or both (section 1-82)".
- **Dogs:** replace "up to a year in jail" (twice) with "up to 364 days in jail (section 1-82)". See m7 for the first instance.

**m7. Dogs: the fourth-offense jail term, and who counts as a dog owner** (`edu-dogs-basalt`).

- **The schedule:** Appendix C gives jail on a fourth offense only for 7-139 ("4 th & Subsequent Offense - summons with fine up to $2,650 and imprisonment of up to 1 year"). 7-156's fourth is "summons with fine up to $2,650" only. Replace "and a summons with a fine of up to $2,650 and up to a year in jail after that" with "and after that a summons with a fine of up to $2,650, plus up to 364 days in jail for an animal control (section 7-139) offense".
- **Who counts as a dog owner:** 7-131's "Dog owner" includes a person who "knowingly permits or intends to permit a dog to remain for seven (7) consecutive days on or about property or premises owned, controlled, or occupied by him or her". Read literally, that can reach a landlord who allows a tenant's dog. The row's "The tenant who keeps the dog is its owner under these rules" is true but incomplete. Replace it with "The tenant who keeps the dog is its owner under these rules, and the definition is wide enough to reach an owner who knowingly lets a dog stay on the property, so require the tenant to license and vaccinate it."

**m8. Weeds and trees: the title's day counts, the penalty subsection, and the emergency exception** (`edu-weeds-trees-basalt`).

- **Title:** "on 14, 7 and 2 Business Days' Notice" reads as 14 business days. Replace it with "After Notices Giving 14 Days, 7 Days and Then 2 Business Days".
- **Penalty:** 18-13(g) is in the saved file (`chrome/basalt-mc-ch18-excerpt-2026-12-18.txt`): "Any person convicted of violating any provision of this Section shall be subject to punishment as set forth in Section 1-82 of this Code." Replace "(sections 1-82, 18-13(c)(3))" with "(sections 1-82, 18-13(g))", and in the notes replace drafting call (5)'s "18-13's own penalty subsection is past the file's cut; checker may want it read" with "18-13(g) applies 1-82 (check round 1, m8)".
- **Emergency removal:** 18-13(f)(5) lets a tree in a hazardous condition posing an immediate threat be removed without the permit procedure, if evidence goes to the Public Works Director within 24 hours and the Director agrees in writing. 18-13(f)(3) also makes dead trees subject to the same rules. After "must be done by a qualified arborist to ANSI A300 standards" add "; a dead tree needs the same permit, and a tree posing an immediate danger may be removed first if evidence goes to the Public Works Director within 24 hours (section 18-13(f)(3), (5))".

**m9. Noise: the penalty for unreasonable noise is overstated** (`edu-noise-basalt`).

- **The town's text:** 10-21(c) makes a violation "a petty offense punishable under Chapter 1, Article IV, Section 1-82 or 1-83". 1-82 ends: "the penalty for any offense that also constitutes a violation of similar state law shall not exceed the penalty provided for by the applicable provisions in the Colorado Revised Statutes."
- **The state law:** C.R.S. 18-9-106(1)(c) is the same offense, a petty offense under (3)(a). For offenses on or after March 1, 2022, a petty offense carries "a fine of not more than three hundred dollars, imprisonment for not more than ten days in a county jail, or both" (18-1.3-503(1.5)).
- **What the row says:** "up to $2,650 ... up to 364 days in jail" for 10-21.
- **Fix:** replace "Violations of sections 10-21 and 18-12 are punishable by a fine of up to $2,650 (the town's fee schedule), up to 364 days in jail, or both (sections 1-82, 18-12(f))" with "Unreasonable noise is a petty offense, punishable within the state's limit for the same offense, a fine of up to $300, up to 10 days in jail, or both (sections 10-21(c), 1-82; C.R.S. 18-9-106(3)(a), 18-1.3-503(1.5)); construction noise violations are misdemeanors punishable by a fine of up to $2,650 (the town's fee schedule), up to 364 days in jail, or both (sections 1-82, 18-12(f))". Add a READ citation line for the two statutes (saved C.R.S. 2026 title 18).

**m10. Parking: two uncodified ordinances unread, and a slip in the record's list** (`edu-street-parking-basalt`; decision log).

- **The two ordinances:** Ordinance No. 03-2026 (amending 8-2 and Appendix C, EV charging) and No. 05-2026 (adding 8-8 and "Amending the Penalty Schedule in Appendix C") are on Municode's uncodified list and the town's 2026 page (DocumentCenter/View/6970 and 6982), and weren't read. The row cites 8-2 and Appendix C's $40 long-term parking fine. By their titles neither is likely to change the 72-hour rule. Add two LEAD citation lines for them. At the next shell pass, read 05-2026's Appendix C changes and confirm the $40 and $20 snow route figures still stand.
- **The record's list:** the Chrome section says Municode's uncodified list includes "03-2025 (short-term rental fee)". It doesn't: the list has 03-2026 (EV charging), and 03-2025 is on neither list, which is the codification gap the record describes correctly a few lines later. Note the correction in the round 1 applied section.

**m11. Wood stoves rest wholly on the hand transcription** (`edu-wood-stoves-basalt`).

- **What rests on it:** 18-61 to 18-67, including the one quotation (18-63(a)), come only from `basalt-mc-screen-transcriptions-2026-12-18.txt`, whose header asks that they be re-read on Municode "before relying on punctuation".
- **Assessment:** I found nothing in the transcription that conflicts with another source. 18-67(b)'s pointer to 1-82 matches 1-82's text, and 18-62's definitions match the row's summary.
- **Fix:** at the next Chrome session, re-read 18-63(a), (b)(1) and 18-64 on Municode, and record that they matched (or correct them). If Municode can't be reached, the row can still close with the citation line's "transcribed" marking. Don't hold it open; the text was read on the primary source.

**m12. Notes: overtaken drafting calls, and two notes the saved text contradicts.**

- **Overtaken calls.** Several rows' notes keep first-session calls that the Chrome read overtook. Add "(overtaken by the Chrome read, below)" after each:
  - taxes (5): "Chapter 4's sales tax article (4-63 and the rest) is on Municode (LEAD)";
  - short-term rentals (3): "16-268 itself on Municode, LEAD";
  - wildlife (1): "LEAD for the codified article";
  - dogs (1): "(LEAD for the codified article)".
- **Short-term rentals, the cut.** The Chrome note "(3) cut by get_page_text after 'shall also co'" is wrong: `chrome/basalt-mc-ch16-art10-2026-12-18.txt` (header "Article X whole ... Not cut") and its raw result both hold 16-203(c)(3) whole ("shall also contact the Town Building Official annually ..."). Replace it with "(3) read whole".
- **Short-term rentals, the sales tax license.** The Chrome note says Ordinance No. 03-2025's text includes "the sales tax license in (1)". The ordinance's 16-203(C)(1) names the lodging tax and the regulatory fee, not a sales tax license. The requirement is the Short-Term Rental Business License page's. Correct the note.

## Notes (no change needed)

- **Household:** the codified 16-4 and 16-203(a), (b) match the row, including the "one (1) gas meter and one (1) electric meter" clause, the double fines and the $100 reinspection. The struck "three (3)" limits are confirmed on the page image (p-4). 29-20-111(3), (4) are quoted and summarized correctly, and (4) includes home rule towns.
- **Town water:** 13-44 and 13-45 as quoted are the codified text, and the fee figures ($500, $50, $30) match Ordinance No. 05-2025's Appendix C (effective April 17, 2025).
- **Snow:** 11-95(a), (b) and 11-3 match. 8-4's snow route sentence, the $20 fine and the page's "3 a.m. to 6 a.m." signs are each stated as their sources give them.
- **Nuisance:** 7-4, 7-6, 7-8(b), (e), 7-31, 7-33(d), 7-35(g) to (l), 1-53, 1-85 and 1-101 match. The vacant-home sentence follows 7-35(i).
- **Fire protection:** 7-36(1) to (6), 7-201's recreational fire size, 7-202 to 7-204 and the county restrictions match.
- **Short-term rentals, everything but S1:** the fees ($10, $300, $150, $2,532 per bedroom, a studio counting as one bedroom per Exhibit B), the two-part exemption (not more than 60 days and primary residence under 31-10-201(3)), the refusal of late exemption requests, 16-266's ten days and Ordinance No. 03-2025's June 5, 2025 effective date all check. The page's "effective June 1" is the page's; the row correctly follows the ordinance.
- **Taxes, the lodging tax:** "now totaling 6 percent" and "for a term of less than thirty (30) consecutive calendar days" match Ordinance No. 21-2025 (effective January 1, 2026). Its third paragraph says "less than thirty (30) consecutive days", which is the same scope. The STR page's "four percent (6%)" slip is rightly not followed.
- **No "Exception due to local rule" flag is warranted** for any row; I agree with the drafter's "none".

## Closing

All 16 rows can close after a clean round 2, once the fixes above are applied:

- **Short-term rental row:** needs S1 (and m12's note corrections).
- **Wood stove row:** should have its transcribed passages looked at once more on Municode (m11). If Municode can't be reached, it can close with the citation line's "transcribed" marking.
- **Everything else:** needs no new request or Chrome read to close. m10's two 2026 ordinances are LEAD lines for the parking row, not a reason to hold it.
