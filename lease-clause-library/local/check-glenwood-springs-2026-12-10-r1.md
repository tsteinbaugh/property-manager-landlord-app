# [Local law] Glenwood Springs city (GEOID 0830780, Garfield County, home rule): independent check, round 1 (2026-12-10)

Checker: a fresh Claude Code agent, read-only on the repo apart from this report. Read from the saved corpus (`~/local-corpus-build/CO/glenwood-springs/`: `raw/`, `txt/`, `SOURCES.txt`, `MANIFEST.sha256`, `derived/`), with amended ordinance pages read on page images (pdftoppm; images deleted). Also read: the saved 2026 C.R.S. (`~/local-corpus-build/CO/_state/statutes/`, titles 12, 13, 29, 31, 38), the decision log's "Glenwood Springs city: drafting (2026-12-10)" section, Garfield County's VERIFIED rows, the Alamosa row in review, and the parent rows. Nothing was fetched from the web. Status and last_checked are not touched.

## Counts
- **Rows checked:** 10 (all `-glenwood-springs` rows). Every row is LANDLORD_EDUCATION, NEEDS_REVIEW, inactive, ADDS, jurisdiction 0830780, 20 fields. The clauses file is LF only (827 records).
- **Citation lines checked:** 106 (88 READ, 18 LEAD). All have 10 fields, CRLF, NEEDS_REVIEW and 2026-12-10. content_type is already LANDLORD_EDUCATION on every line, so the content_type fault found in Steamboat doesn't occur here.
- **Findings:** **3 serious, 17 minor.**
- **Fixes:** 29 field edits in 10 rows (2 titles, bodies, notes), 2 citation-line edits and 5 inserted citation lines. Script: `/tmp/claude-1000/s/073765674145/scratchpad/gs1/tools/apply-glenwood-springs-r1.py`.
- **Hashes:**
  - all 193 `raw/` files match `SOURCES.txt`;
  - the 9 deleted large files match `derived/deleted-large-files.sha256` and `SOURCES.txt`;
  - all 423 `MANIFEST.sha256` lines pass.
- **Signatures:** the signed second-reading pages were read on images for ordinances 2142, 3040, 3044, 3048, 3049, 3061, 3066, 3153, 3167, 3168, 3179, 3182 and 3215, and dc-8461. Resolution 2023-20 (ADID 2912) is signed too: it was passed July 6, 2023.
- **Quotes:** `gs1/tools/qc.py` (`python3 -I`) compares lowercase alphanumerics against `txt/` and the five C.R.S. titles.
  - Before the fixes: 59 double-quoted passages, of which 53 were flagged found.
  - The 6 flagged MISSes are regex artifacts. They are spans between two quotes, or a `[LINK]` marker inside the Deed Restricted Units quote. All 6 were checked by hand and are verbatim.
  - After the fixes (scratch copy): 64 passages, 58 flagged found. The same 6 artifacts remain, and the 5 new quotes are all found.
  - Planted near-miss negatives: 9 of 10 were absent. The tenth, "forty-eight (48) hours", hits only adid-2786, an unrelated Title 010/030 ordinance that no row cites.
- **Figures read against the source, matching unless a finding says otherwise:**
  - **Short-term rentals:**
    - caps of 5 percent citywide and 15 percent in the GID (struck from 18 by Ordinance 2024-09, on the page image);
    - 250 feet; 10 percent but at least one; two in the GID;
    - 30 minutes, 24/7, and five days to notify;
    - $600 and $360 new, $400 and $180 renewal (Resolution 2023-20, CPI-adjusted each February 1), and the guide's $368.17 and $184.09;
    - twenty nights and $150.00, or one night and $0.00 (Ordinance 2026-22).
  - **Lodging:** 4.2 percent and 5 percent (Ordinances 2024-19 and 2026-03); 2.5 percent raised to 5 percent (2022-22); the twentieth day; 9.35 percent combined.
  - **ADUs:** 300 to 1,000 sq ft; 55 percent; one per lot.
  - **Deed restrictions:**
    - 120 and 100 percent AMI;
    - one year, two years, and the active-duty exception;
    - 30 days; $20; 1.5 times rent;
    - two years, six months, sixty days.
  - **Trash:**
    - 6 a.m. to 7 p.m.; April 15 to November 15; two or more times in twelve months;
    - $200 and $500, and $1,000 and $2,000 (Ordinance 2024-17, effective October 1, 2024);
    - $750 rebate; eight units.
  - **Property maintenance code:** $1,000 a day; the room sizes (dc-8461).
  - **Contractors:** the 050.040.010 license tables and the page's exemptions.
  - **Snow:** 24 hours; two days after notice. Ordinance 2021-11 struck (b)(1) and (2) as shown.
  - **Watering:** 9 a.m. to 6 p.m.; odd and even days; one exemption permit; $15.00; $50 and the later fines.
  - **Utilities:**
    - 31 days; 15 days (printed "ten (15)"); 5 days; 10 and 15 days;
    - 30 days for a single meter; 72 hours; six installments; noon Friday to 8 a.m. Monday; 60 plus 30 days; once in 12 months;
    - $75, $100, $25, $50; 12 months.
  - **Penalty paragraph:** $2,650 and 364 days (court page; 010.020.080 as Ordinance 2025-06 prints it).
- **Statutes read whole:**
  - 12-115-116(2), (4); 12-155-118(2), (6)(a);
  - 13-10-103, 13-10-113;
  - 29-35-402(21), 29-35-403;
  - 31-15-401(1)(c), (d); 31-35-614 to 617; 31-35-701, 708;
  - 38-12-301; 38-12-503(2), (3)(a)(II), (3)(e)(I), (4)(a)(II); 38-12-505(1)(b)(IX), (4)(l).
  - **Penalty paragraph:** it matches 13-10-113(1) and (1.5), and 13-10-103 (home rule may supersede (1), but not (1.5)), in the Evans and Sterling form.
  - **31-15-401(1)(c):** the paragraph is the VERIFIED wording.
- **Parents:** all exist and are VERIFIED with matching topic keys.
- **Overlap with Garfield County:** the county rows say the county's code doesn't reach inside Glenwood Springs (LUDC 1-103, building code R101), so no county row is contradicted.
- **ADDS only:** the trash row's new organics and recycling duties are a local requirement against `edu-no-recycling-notice-rule-co`'s silence sentence. A flag is proposed under the log notes below, in the form used for Durango, Boulder and Pitkin County.
- **No research wording** in titles or bodies.

## Serious findings
**S1. Trash row: the curb-time rule is stated as it stood before Ordinance No. 1, Series of 2025.**
- **What 2025-01 changed:** on the page image of 100.010.090(e), it struck "non-wildlife-resistant" (and the secure-location sentence).
- **The rule as amended:** solid waste containers holding any trash or organics may be out only 6 a.m. to 7 p.m. "on their designated collection day only".
- **The fault:** the body still limits the window to "Non-wildlife-resistant containers", which wrongly tells a landlord with bear-resistant carts that the window doesn't apply. The row's own notes say the word was struck.
- **Fix:** the bullet is restated. (g) still speaks of non-wildlife-resistant containers, which is correct.

**S2. Trash row: the known gap. The recycling duty and the multifamily organics rule were missing.**
- **Ordinance No. 18, Series of 2024** (ADID 3048; second reading October 3, 2024; effective ten days after second publication) amends 100.010.060(f)(1):
  - residential occupants and owners, and owners, managers and operators of multi-family residences, must have solid waste and recyclables containers of sufficient size and number;
  - they must be collected so lids close and nothing overflows its separate container;
  - recyclables must be collected and hauled separately, to a permitted recycling transfer facility or materials recovery facility.
- **Ordinance No. 15, Series of 2026** (ADID 3179; first reading July 2, second reading July 16, 2026; effective ten days after second publication). All of its text is new (double underlined):
  - **100.010.020** defines Food Waste, Organics, and Responsible Party: "the individual or entity that controls, manages, or directs the business or dwelling". For a multifamily property with individually owned units, the responsible party is the property manager or housing authority.
  - **100.010.060(a)(3):** effective May 1, 2029, "Dwelling, Multifamily residences as defined by 070.070.020 which are not serviced by the City's Pay-As-You-Throw waste program" must separate organics. They must use a recoverable management practice, may landfill no organics, and the responsible party must give all residents, maintenance workers, contractors and cleaning staff access to an organics container.
  - **(a)(4):** proof of diversion on request, training of staff and residents, more city training if contamination occurs, and inspection of all containers.
  - **(a)(5):** providing containers without adequate training is a violation.
  - **(a)(6):** outdoor organics receptacles must be labeled with a name; an address alone isn't enough.
  - **(a)(1), (2):** restaurants from May 1, 2027, and grocery and retail from May 1, 2028.
- **The definition it uses:** "Dwelling, Multifamily", as Ordinance No. 13, Series of 2024 prints 070.070.020, means three or more units on a single lot, not single-family townhouses.
- **Which buildings it reaches:** the PAYT page excludes complexes of eight or more units, complexes sharing a dumpster, and businesses. So the organics rule reaches mostly the larger and dumpster-served buildings landlords own.
- **Fix:** two paragraphs and three bullets added, a new title, and READ citation lines for ADIDs 3048, 3179 and 3043.

**S3. Deed-restricted row: the listed-for-sale rental dropped its condition and its rent cap.**
- **The source:** Guidelines Part III.J.9 (dc-9908, lines 1588-1601).
- **What it says:**
  - it applies only "If a unit is listed for sale and the owner must relocate to another area prior to completing the sale";
  - rent is "at the owner's cost as described in Part III Section H Leave of Absence";
  - "A written request must be sent to the Administrator";
  - "All tenants must be qualified as described in Part III Section G Occupancy".
- **The fault:** the body gave the two-year rental to any owner whose unit is listed, with no rent cap.
- **Fix:** the sentence is restated.

## Minor findings
**Short-term rental row:**
- **m1.** It omitted the last sentence of 070.030.030(e)(9)c.4 (Ord. 2024-09): "However, the five (5) percent cap on short-term rentals includes existing permitted units." Added.
- **m2.** It omitted the guide's statement that GID properties are exempt from the 250-foot buffer (dc-10694, Distance Buffer i.1). Added. This also answers Q2.
- **m3.** It omitted the accessory tourist rental's bar ((e)(7)c.6, Ord. 2024-09) on holding another permit that adds traffic. The exceptions are a Hillside Preservation special use permit for a single-family dwelling and a home occupation permit. It also omitted the guide's two-bedroom minimum (dc-10694 line 24). Both added.
- **Not changed:** the guide's bar on applications for property under contract.

**Lodging row:**
- **m4.** The Workforce Housing Fund page says the tax is "paid by visitors and lodgers"; the body dropped "and lodgers". Restored.
- **m5 (Q3).** No 30-day exemption is stated anywhere read, and the body says none. Its closing advice ("use a written lease of longer than 30 consecutive days") read as if a longer lease avoids the accommodations tax, but 040.010.010's definition is unread. A sentence now says so.
- **Not changed:** a 20-year sunset for the 2C tax is not in any saved file, so it was not added.

**ADU row:**
- **m6.** The state paragraph dropped C.R.S. 29-35-403(2)(a)'s "in connection with the construction or conversion of" an ADU. Restored.
- **m7 (Q4).** The cautious course now names the one off-street space per bedroom that the city's ADU page describes.

**Deed-restricted row:**
- **m8.** The leave-of-absence request must give the reasons, the expected duration and the owner's intent to rent (dc-9908 lines 1406-1408). Added.
- **m9.** It omitted the yearly reporting duty, the "Community Rental Housing Reporting Requirement" (dc-9908 lines 515-527): the owner of a deed-restricted rental unit reports and proves compliance each year. Added.
- **m10.** It omitted the rental application's employment areas and letter of qualification (dc-10143, 2025 Community Housing Program Rental Application). Added, with a new READ citation line.
- **m11.** The page says Resident Occupied units have "no income or rental maximum". The guidelines' cap covers "any deed-restricted unit". The row now gives the cautious course: keep within the cap until the restriction or the city settles it.
- **m12.** The inclusionary sentence (ten or more homes, 20 percent, 100 percent AMI) rests on the page's summary of unread Ordinance No. 1, Series 2021. The same page also lists Ordinance No. 1, Series 2023, and the guidelines summarize the rule differently. The sentence is made figure-free and points to the recorded restriction.
- **m13.** In the notes and the citation line, the "2022 file" (/8574) is marked "Last updated 4/01/2021", and its file name says "Approved June 2021". The citation note now says so.

**Other rows:**
- **m14. Property maintenance code row.** It omitted 060.060.010(c)'s second sentence: a specific requirement prevails over a general one (dc-8461). Added.
  - The habitability paragraph matches 38-12-503(2), (3)(a)(II), (3)(e)(I) and (4)(a)(II), and is word for word the Alamosa row's wording (still in review there, as the notes say).
  - The 505(4)(l) elevator branch falls within the "materially interferes" presumption the paragraph states, so no change.
- **m15. Snow row.** It omitted 090.040.070(b), which Ordinance 2021-11 added: no one may take debris, garbage, trash or leaves from private property and put them on public property. Added.
- **m16. Watering row:**
  - The title's "Never Between 9 a.m. and 6 p.m." is wider than the source: (c) allows drip or hand watering on any day, watering under exemption permits, and car washing at any time. The title is narrowed.
  - "last updated in 2021" is only the page's Spanish text's date (May 17, 2021). Dropped.
- **m17. Utility row.** The row lists wastewater among the city's utilities and says the city may terminate any type of service. C.R.S. 31-35-617 says a sewer user inside municipal limits may not be disconnected for unpaid rates and charges, which may instead be certified and become a lien on the real property.
  - A sentence is added, with whether 31-35-617 binds a home rule city's own utility left "for the courts", and the cautious course of treating unpaid sewer charges as a possible lien.
  - 31-35-708 (part 7) concerns service outside the boundaries, so it isn't cited.
  - Not added, as optional detail: the dispute conference, the appeal and the automated-call step of Ordinance 2026-12, and the fee page's $25 door tag fee and 1.5 percent monthly interest.

**Verified, no change:**
- **STR row:**
  - (e)(7), (e)(9) and (f) as Ordinance 2024-09 prints them: the GID cap struck from 18 to 15; "not" struck, so GID permits count citywide; f.2.a-d added; the revocation wording;
  - the Ordinance 2026-22 renewal minimums.
- **Lodging row:** Ordinances 2024-19 and 2026-03.
- **ADU row:** the ADU code text.
- **Contractor row:** the contractor tables and exemptions.
- **Snow row:** 2021-11's text, including the struck (b)(1) and (2).
- **Trash row:** the fines in Ordinances 2024-10 and 2024-17; the general penalty and specific fines in Ordinance 2025-06.
- **Utility row:** every figure.
- **No may/must flips anywhere.** The utility notice's "and/or" is kept.

## The drafter's questions
1. **Court of record.** The wording is right. The court's $2,650 and 364-day maximum implies a court of record, since 13-10-113(1.5) bars jail in a court not of record. But no page says so, and the charter is unread, so keep the form.
2. **GID buffer.** Supported, and now explicit (m2). The code places the buffer in the outside-GID paragraph, and the guide says GID properties "are exempt from this 250' buffer limit". The three exceptions are attached correctly: single-owner multifamily buildings, parcels not entirely inside the buffer, and pre-existing permits with timely renewals.
3. **No 30-day exemption stated.** Correct, and the advice is softened (m5).
4. **ADU parking.** Both the page and the state rule are given; the cautious course now names one space per bedroom (m7).
5. **ADUs allowed everywhere.** A fair reading. The page's "allowed everywhere" answered an RM1 question, but the use table matches it for single-family detached (P, and S in one district). The exemption is from the page, with the code section a LEAD.
6. **Watering (e) collision.** Real: Ordinance 2026-11's (e) (NSS) and 10A's relettered (e) (discontinuance) collide. It is immaterial, because the body attributes each to its own ordinance.
7. **Anything misplaced or dropped.** S1, S2 and S3, plus m1-m17. No may/must flips.

## Other checks
- **The 2025-01 strike.** Ordinance 2023-05's 100.010.065(f) (ADID 2988, signed) shows the earlier rule: non-wildlife-resistant containers only, plus the secure-location sentence. Ordinance 2025-01's page image shows both struck in 100.010.090(e), which confirms S1.
- **The 2024-18 text.** The text layer of ADID 3048 runs struck and added words together. The page image gives "do not overflow their separate containers. Recyclables shall be collected and hauled separately...".
- **Rebate.** $750 for single-family or multifamily homes, on both the Living with Wildlife and Secure Enclosure Rebate pages.

## Log notes (not in the script)
- **For Claude Code to correct in the decision log.** The "Considered, no row" bullet calls "organics and commercial recycling (2024-18, 2026-15; haulers and commercial accounts)" hauler and commercial rules. That is wrong for both:
  - 2024-18 binds multi-family owners, managers and operators and residential owners;
  - 2026-15 binds the responsible party for multifamily buildings not on PAYT from May 1, 2029.
  - Both are now in the trash row (S2). Replace the bullet with a line saying so.
- **Proposed flag (log only, for Taylor):** "Exception due to local rule" on `edu-no-recycling-notice-rule-co`, its first sentence, in the 'Affects:' form used for Durango, as follows:

  'Exception due to local rule: Glenwood Springs. Affects: Colorado does not require you to tell tenants where or how to recycle, to hand out a recycling notice, or to provide recycling containers or collection at a rental. Owners, managers and operators of multi-family residences must have recyclables containers of sufficient size and number, collected separately (section 100.010.060(f)(1), Ordinance No. 18, Series of 2024), and from May 1, 2029 multifamily buildings not on the city's Pay-As-You-Throw program must give residents access to an organics container and train them (100.010.060(a)(3)-(5), Ordinance No. 15, Series of 2026). See the Glenwood Springs entry on wildlife-resistant trash.'
- **Needs-taylor item 59:** add 100.010.060 and 100.010.090 to the code sections to read, to confirm that nothing after Ordinance 2026-15 changed them. Also add the 2C ballot text, to answer whether the tax sunsets.

## What can close (the closing test)
**The test:** a row closes only when every rule it states rests on one of these, with what remains stated as residual risk. A page's summary of unread code doesn't close a row.
- code printed whole in a dated city document;
- the city's own dated ordinance, form, handout or minutes;
- statutes read whole.

| Row | Could close after this round's fixes? | Rests on / waits on |
|---|---|---|
| `edu-deed-restricted-homes-glenwood-springs` | **Yes**, after the rule 80 reads | The Community Housing Guidelines (the city's own document, approved 2021: file names "Housing-Guidelines-approved-2021" and "Approved June 2021", marked "Last updated 4/01/2021"), the 2025 rental application, the 2026 Occupancy Affidavit, and 38-12-301 read whole. The page's RO statement and CHFA tables are attributed, and the cap question carries the cautious course. Residual: Resolution 14, Series 2021 is unread, and whether a later guidelines version exists (item 59); the recorded restriction controls, as the row says. |
| `edu-utility-disconnection-glenwood-springs` | **Yes**, after the rule 80 reads | Ordinance No. 12, Series of 2026, signed, printing the disconnection section whole on the images; 31-35-617 read whole, with its home rule reach "for the courts". The fees are attributed to the city's fee and sign-up pages. Residual: Title 080 (liens, owner and tenant accounts) is unread; the row states no city lien rule. |
| `edu-sidewalk-snow-glenwood-springs` | **Yes**, after the rule 80 reads | Ordinance 2021-11, signed, printing 090.040.070 and 090.040.080 whole; 31-15-401(1)(c) read whole. The penalty paragraph is attributed (court page, Ord. 2025-06, 13-10-103, 113). Residual: a later amendment outside the archive lists read, and the charter's court provisions. |
| `edu-watering-schedule-glenwood-springs` | No (close) | Ordinance 10A, Series of 2026 prints (b) to (f) but elides (a) ("****"); Ord. 2026-11's NSS (e) collides with it. Waits on item 59 for 080.040.060 whole. |
| `edu-short-term-rental-glenwood-springs` | No | 070.030.030 as Ordinance 2024-09 prints it is dated and signed, but the short-term rental definition (070.070.020 or 070.070) and the 2019 buffer date rest on the guide and pages. Waits on item 59. |
| `edu-lodging-tax-glenwood-springs` | No | The accommodations definition (040.010.010) and the license rules are unread. Waits on item 59. |
| `edu-accessory-dwelling-glenwood-springs` | No | The use table and ADU standards are printed, but the parking rule and the exemption rest on the ADU page. Waits on item 59. |
| `edu-wildlife-trash-glenwood-springs` | No | 100.010.090 to 100 and the new 100.010.060 rules rest on dated, signed ordinances. But the spring 2027 cart rule is a LEAD (the October 15, 2026 council action, minutes on CivicClerk unread), and the PAYT exclusions are the page's. Waits on item 59. |
| `edu-property-maintenance-code-glenwood-springs` | No | dc-8461 prints 060.060 whole, but it is the code as the city posts it, and the adopting ordinance's date isn't on it. Also waits on the Alamosa habitability paragraph's review. Item 59. |
| `edu-contractor-license-glenwood-springs` | No | The exemptions rest on the Contractor Licensing page and the FAQ; Article 050.040 is unread. Item 59. |

## Rule 80: last-edited passages for round 2
Read each against the source named:
- **STR row:**
  - the cap and GID sentences, against `txt/adid-3040.txt` lines 255-263 and `txt/dc-10694.txt` lines 118-128;
  - the ATR traffic sentence, against adid-3040 lines 128-137 and dc-10694 line 24.
- **Lodging row:**
  - "visitors and lodgers", against `txt/757__Workforce-Housing-Fund.txt`;
  - the 040.010.010 sentence, against adid-2168 (040.010.030(a)).
- **ADU row:**
  - the 29-35-403(2)(a) clause, against crs2026-title-29 lines 37496-37502;
  - the cautious-course sentence, against the ADU page.
- **Deed-restricted row:**
  - the RO sentence, against the Deed Restricted Units page and dc-9908 lines 496-504;
  - the application and yearly report bullets, against `txt/dc-10143.txt` (Employment Requirement; "letter of qualification") and dc-9908 lines 515-527;
  - the leave request clause, against dc-9908 lines 1405-1411;
  - the listed-for-sale sentence, against dc-9908 lines 1588-1601;
  - the inclusionary sentence;
  - the Guidelines citation note.
- **Trash row:**
  - the title;
  - the (e) bullet, against the 2025-01 page image (ADID 3061);
  - the two new paragraphs, three bullets and the commercial dates line, against ADID 3048 (page image), `txt/adid-3179.txt` (Exhibit A) and adid-3043 line 1010;
  - the three new citation lines and the 3061 line's note.
- **Property maintenance code row:** the conflicts sentence, against dc-8461 060.060.010(c).
- **Snow row:** the 090.040.070(b) sentence, against `txt/adid-2142.txt` lines 84-86.
- **Watering row:** the title (against adid-3167 (c)); the shortened page sentence.
- **Utility row:** the 31-35-617 sentences, against crs2026-title-31 lines 55028-55040, and the new citation line.
- **All 10 rows:** the new "Check round 1" notes sentence.

## Apply script
`/tmp/claude-1000/s/073765674145/scratchpad/gs1/tools/apply-glenwood-springs-r1.py` (SHA-256 a1884568bd76da52277384bce8059d1cd3e54b9cab5ab04f99791a8af1d4425e)

- **Usage:** `python3 -I /tmp/claude-1000/s/073765674145/scratchpad/gs1/tools/apply-glenwood-springs-r1.py [--dry-run] [--root REPO_ROOT]`. The default root is the live repo; `--root` is only for testing on a scratch tree. Any other argument is refused.
- **How it edits:**
  - Only the named fields of the 10 named rows (title, bodyText, notes; never status or last_checked), found by id.
  - Each record is re-serialized only after the unedited record round-trips byte for byte. Each old text must occur exactly once in its field, or the script refuses and writes nothing.
  - Citation lines are found by exact prefix and edited by exact text. Five clean 10-field lines are inserted:
    - three after the trash row's Ordinance 2025-01 line;
    - one after the deed row's affidavit line;
    - one after the utility row's Title 080 LEAD line.
  - LF is kept in the clauses file and CRLF in the citations file.
- **Tested on a scratch tree** (the two CSVs plus places, topics, subjects and `check-local.py`):
  - a dry run, then a real run: 10 rows, 29 field edits;
  - only `-glenwood-springs` rows changed (title, bodyText, notes), with status and last_checked unchanged;
  - the clauses file still has no CR;
  - the citations file goes from 3,795 to 3,800 CRLF, with 7 changed or added lines;
  - `check-local.py`: OK. The quote check after the fixes finds every new quote.
- **Refusals:** a second run refuses (old text found 0 times) and writes nothing; `--bogus` is refused. A dry run against the live files passes.
