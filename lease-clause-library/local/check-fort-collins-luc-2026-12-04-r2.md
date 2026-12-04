# Independent check, round 2 (SOP rule 80): 7 Fort Collins Land Use Code rows, 2026-12-04

Checker: a fresh agent that drafted none of the rows and didn't run round 1. Read only: no CSV edits, nothing fetched. Sources, all from disk:
- Fort Collins Land Use Code as saved 2026-12-04, `~/local-corpus-build/CO/fort-collins/land-use-code-2026-12-04/`, `derived/luc-joined.txt`. Read whole for this round: 1.3.2; 3.1.8 (description and district list); 4.3.1(A), (B), (L)(1)-(6); 5.2.1(A)-(H); 5.3.6; 5.9.1(K)(1)(a), (g); 5.10.1(A), (L)(1)-(5); 5.10.3(A)-(F); 6.17.1-6.17.3 (and the 6.17 headings); 6.26.1-6.26.4; 7.2.2 (accessory dwelling unit, attached and detached; affordable housing development; affordable housing unit for rent; primary residence; both short-term rental definitions).
- Use table, Article 4 p. 5, re-read from a fresh `pdftotext -f 5 -l 5 -bbox` dump (scratch, my own column script): Short Term Primary Rentals ▣ in UE, LMN, MMN, HMN, OT-B, OT-C, CC, CCN, CCR, CG, CG-CAC, CS, CL (RA), CL (OA), HC, H. Core, CA/C/NM, I/R, CN, EC, E, I; Short Term Non-Primary Rentals ▣ in CCR, CG, CG-CAC, CS, CL (RA), CL (OA), HC, H. Core, CA/C/NM, I/R, CN, EC, E, I; Accessory Dwelling Unit ■ in every column RUL to I (◬ at x 1204 is the marker column); Single Unit Dwelling in RUL, UE, RF, RL, OT-A, LMN, MMN, OT-B, OT-C, CCN, CCR, CS, CL (RA), CL (OA), HC, EC, E. The rows' district lists match.
- The city's Land Use Code page (`land-use-code-page.html`, tags stripped): Ord. No. 081 "07/02/2024", effective July 12, 2024 ("Removal of Residential Occupancy Limitations"); Ord. No. 106 "06/17/2025", effective July 11, 2025; Ords. No. 042 and 118, 2026.
- City Code, Municode publication (Supp. No. 155), `code-2026-12-03/derived/reading-order-joined.txt`: 1-15 (whole, including (e) and the (h) table); 5-47 items 27-35; 5-370, 5-371 (items 13-19, C101.3.7); 15-640 to 15-653 (whole).
- 2026 C.R.S.: 24-33.5-1237(1), (2)(a)-(c); 29-20-111 (whole); 29-35-402(9), (19), (21), 403 (whole); 38-12-301 (whole); 38-35.7-108 (whole).
- Round 1's report and the decision log's "Fort Collins: Land Use Code rows drafted" and "round 1" entries; the Arvada round 2 report (format, notes convention); Fort Collins' 22 VERIFIED rows by title and the bodies of `edu-rental-registration-fort-collins`, `edu-certificate-of-occupancy-fort-collins`, `edu-lodging-tax-fort-collins` (none contradicted); the parent rows `edu-accessory-dwelling-unit-co`, `edu-hazardous-contamination-disclosure-co`, `edu-fire-code-standard-co`, `edu-rent-control-co`; the 23 citation rows for the 7 rows (lines 491, 514, 1204-1224).
- An automated pass of every double-quoted passage (8 characters or more) in the 7 bodies against the LUC joined and layout copies and the City Code reading-order and OCR copies (whitespace, hyphens and dashes ignored): all 21 match.

**Result: 1 serious and 8 minor findings in 6 rows (9 text replacements and 6 notes replacements in rows, 1 citation-note replacement, 1 citation row added); 1 row OK (`edu-affordable-housing-covenant-fort-collins`).**

- **Round 1's fixes** (16 edits, 1 citation row) are all in the rows and the citation file as written, and each matches its section:
  - Oil and gas: the cautious course now has the landlord give "the code's set wording in full" with an accurate statement beside it. That holds against 5.10.3(F)(3) ("must provide the following written notice"). The added time and form terms are inside the sentence that opens "The cautious course:": "well before", "at least 30 days ahead unless the tenant agrees in writing to a shorter time" (the code: "no less than thirty (30) days before closing or such shorter time period agreed to by the parties", no writing required) and "in 14-point type" (the code's own minimum). The stricter "in writing" and "before signing" for "before closing" are plainly framed as the cautious course, and the body states the code's own words just before. But the row never gives the set wording itself, only a paraphrase introduced as "follow the code's set wording:", so a landlord can't follow its own cautious course from the row (finding 1, serious).
  - Short-term rentals: the two definitions (15-641 "leased, in part or in whole"; 7.2.2 "leased in its entirety"), the new license allowed "per Section 15-646" (4.3.1(A)(1), (B)(1), (L)(3)(a)), 15-647(c)'s "from the effective date of the ordinance that eliminated the licensed use" and 6.17.1 all match. "Older-rental rules" is undefined (finding 4).
  - Front-yard parking: "Violations of these City Code parking rules are civil infractions" matches 20-108 and leaves the LUC misdemeanor (6.26.4(A)) standing.
  - Household: Ord. No. 082 "adopted July 2, 2024" matches the 5-264/5-265 editor's note, and Ord. No. 081's "07/02/2024" matches the city's page; the rental registration sentence matches 5-221 as the VERIFIED registration row states it.
  - ADU: the two district lists match the table (word boxes) and 3.1.8; "for the courts" is right under 1.3.2(A), which settles a conflict only by "more specific", else "more stringent", and both lists are in Articles 2-4. The 403(2)(b)(I), (II) exceptions match. 403(4)'s exempt parcels are still missing (finding 5).
  - Wildfire: the Director's power matches 5.10.1(L)(3) ("in response to a written request", "issued in writing and are not subject to appeal", findings (a)-(c)).
  - Citation row for Division 6.17: present, and it matches 6.17.1-6.17.3.
- **Quotes** match everywhere (above).
- **No title names the jurisdiction.** No title or bodyText has research or team notes, process words, rule numbers or row ids (machine search for process words plus reading).
- **No row says local law overrides state law.** STR in ADUs rests on 29-35-403(3)(g) ("Enacting or applying a local law concerning the short-term rental of an accessory dwelling unit"); the ADU row states the state owner-occupancy bar as the state's; the household row states 29-20-111(3), (3)(a), (b) and (4) as printed; the oil and gas row says 38-35.7-108 reaches only contracts of sale and seller's disclosures ((1)(a), (b) read), so the city notice only adds; the affordable housing row leaves 38-12-301(2)'s fit to the courts; the wildfire row states 24-33.5-1237(2)(a) ("meets or exceeds"); the entry term for the city's site visits doesn't touch 38-12-503(6) (habitability repairs).
- **Penalties** from each code's own section: LUC 6.26.4(A) (misdemeanor, "Except as otherwise specified", owner, possessor, occupant, agent, lessee; each day separate) with City Code 1-15(a) and the (h) table (unclassified misdemeanor: up to $2,650, up to 180 days); 5.2.1(H) names 1-15 civil infractions, so the affordable row rightly uses those; 1-15(e) (civil infraction up to $2,650, inflation-adjusted each January 1; each act and day separate); 15-650 (licensee: 1-15 fine or imprisonment); 20-108 (civil infraction); 5-371's C101.3.7 (civil infraction; each day separate). 6.26.4(B) points to "Section 5.14.1", which is reserved: dead, as the drafter read it.
- **Currency:** no row claims more than the saved articles and the city's page support. The CCN date (July 11, 2025) and the occupancy date (July 12, 2024) are the page's, and every row's notes say the amending ordinances weren't read (records.fcgov.com refused).
- **Citation rows** point at the right sections. Finding 6 cites City Code 15-646 in the ADU row (citation row added); finding 5 widens the ADU row's state cite (citation note updated).
- **Notes:** "Independent check pending (at most 3 rounds)" is the standing line (as the Arvada round 2 report found). Three rows that round 1 changed don't record the change (findings 7-9). The STR and oil and gas notes do.

## FINDINGS

### edu-oil-gas-buffer-notice-fort-collins: SERIOUS (the row tells the landlord to give the set wording in full but gives only a paraphrase labeled as that wording)

Source, LUC 5.10.3(F)(3): "Sellers and lessors of any real property within an oil and gas buffer must provide the following written notice ...: As required by 5.10.3 of the Fort Collins Land Use Code, notice is hereby given that [insert description of lot] is within [insert buffer standard set forth in Subsection (D) including well status and distance from well]. At the time of [sale or lease], environmental assessments, studies or reports done involving the physical condition of the Property impacted by oil and gas production are within the acceptable Environmental Protection Agency limits. For more information contact the City of Fort Collins Environmental Planner or the Colorado Energy and Carbon Management Commission formerly known as the Colorado Oil and Gas Conservation Commission." Failing to give "the following written notice" is a misdemeanor (6.26.4(A)).

The row says the notice must "follow the code's set wording:" and then lists its parts in its own words ("that the notice is given as required by ...", "that more information is available from the city's Environmental Planner or ..."), quoting only part of one sentence. A landlord who writes the notice from that list, the only text the row gives, departs from the required wording, the harm round 1's serious finding fixed in the cautious course. Quoting the three sentences verbatim around the code's blanks (the blanks described outside the quotes, so no brackets print) lets the cautious course be followed from the row. The quoted pieces are checked: each matches the joined text.

Replace:
> It must be in at least 14-point type and follow the code's set wording: that the notice is given as required by section 5.10.3 of the Land Use Code; a description of the lot and of the buffer it is within, including the well's status and distance; that at the time of the lease "environmental assessments, studies or reports done involving the physical condition of the Property impacted by oil and gas production are within the acceptable Environmental Protection Agency limits"; and that more information is available from the city's Environmental Planner or the Colorado Energy and Carbon Management Commission, formerly the Colorado Oil and Gas Conservation Commission.
with:
> It must be in at least 14-point type and use the code's set wording, filling in its three blanks: "As required by 5.10.3 of the Fort Collins Land Use Code, notice is hereby given that" (a description of the lot) "is within" (the buffer from section 5.10.3(D) that applies, including the well's status and distance from the well). "At the time of" (for a rental, lease) ", environmental assessments, studies or reports done involving the physical condition of the Property impacted by oil and gas production are within the acceptable Environmental Protection Agency limits. For more information contact the City of Fort Collins Environmental Planner or the Colorado Energy and Carbon Management Commission formerly known as the Colorado Oil and Gas Conservation Commission."

Replace:
> The notice's set text contains bracketed blanks ('[insert description of lot]', '[insert buffer standard ...]', '[sale or lease]'); the row describes them in words instead of quoting them.
with:
> The notice's set text contains bracketed blanks ('[insert description of lot]', '[insert buffer standard ...]', '[sale or lease]'); the row quotes the text around them and describes each blank in words outside the quotes (round 2 check: the full set text added, since the cautious course asks for it in full and the earlier paraphrase was the only wording the row gave).

### edu-oil-gas-buffer-notice-fort-collins: MINOR ("before closing" for a lease: the cautious course answers a question the row doesn't name)

Source, LUC 5.10.3(F)(3): "no less than thirty (30) days before closing or such shorter time period agreed to by the parties and shall be provided before the signing of any purchase, sale, or rental agreement". A lease has no closing. The cautious course already counts the 30 days back from signing (and the notes record it as a reading question), but the body lists only two points for the courts, so a landlord can't see why the course says "at least 30 days ahead".

Replace:
> Two points in the wording are for the courts:
with:
> Three points in the wording are for the courts:

Replace:
> assumes assessments exist and are within those limits.
with:
> assumes assessments exist and are within those limits, and a lease has no closing, so how the 30 days apply to a lease is unsettled.

Replace:
> '30 days before closing' for a lease (cautious: 30 days before signing unless the tenant agrees in writing to less).
with:
> '30 days before closing' for a lease (cautious: 30 days before signing unless the tenant agrees in writing to less; round 2 check: named in the body as the third point for the courts).

### edu-short-term-rental-fort-collins: MINOR (the pre-2017 rule leaves out the October 31, 2017 license application)

Source: LUC 4.3.1(L)(6)(a), "the owner of the dwelling unit must obtain a license pursuant to the Code of the City of Fort Collins § 15-646 and continuously maintain such license to maintain nonconforming use status. Failure to apply for such license by October 31, 2017, shall be considered abandonment of the nonconforming use"; City Code 15-646(c), "No application submitted after October 31, 2017, shall be eligible for a license pursuant to this Section unless submitted pursuant to (e) below". As written, an owner who used a home as a short-term rental before March 31, 2017 and got the tax licenses, but never applied for a short-term rental license, reads as still eligible.

Replace:
> with city sales and use and lodging tax licenses obtained before October 31, 2017, is a lawful nonconforming use,
with:
> with city sales and use and lodging tax licenses obtained before October 31, 2017, and a short-term rental license applied for by October 31, 2017, is a lawful nonconforming use,

### edu-short-term-rental-fort-collins: MINOR ("the older-rental rules" is undefined, and the row describes two rules that keep older rentals going)

Source: 4.3.1(A)(1), (B)(1), (L)(3)(a) and 5.9.1(K)(1)(g)(II) all point to "Section 15-646" only, the pre-March 31, 2017 rule (the first of the row's two bullets), not 15-647(c) (the second). "Under the older-rental rules" can be read as taking in 15-647(c) too.

Replace:
> and a new license may be issued under the older-rental rules (sections 4.3.1(A)(1), (B)(1), (L)(3)(a), (L)(5)(a)).
with:
> and a new license may be issued under the rule for rentals used before March 31, 2017 (sections 4.3.1(A)(1), (B)(1), (L)(3)(a), (L)(5)(a); City Code section 15-646).

Replace:
> A license under the older-rental rules applied for before October 31, 2017
with:
> A license under the rule for rentals used before March 31, 2017, applied for before October 31, 2017,

Replace:
> 'since the change' and Division 6.17 added.
with:
> 'since the change' and Division 6.17 added. Round 1 also added both codes' non-primary definitions (15-641 'in part or in whole'; 7.2.2 'in its entirety') and the new license 4.3.1(A)(1), (B)(1) allow 'per Section 15-646'. Round 2 check: 'the older-rental rules' (twice) named as the rule for rentals used before March 31, 2017 (15-646), since 4.3.1 and 5.9.1(K)(1)(g)(II) point to 15-646 only; the license application by October 31, 2017 added to the pre-2017 bullet (4.3.1(L)(6)(a); 15-646(c)).

### edu-accessory-dwelling-fort-collins: MINOR (the state owner-occupancy bar is stated without 29-35-403(4)'s exempt parcels)

Source, C.R.S. 29-35-403(4): "This section only applies to a parcel in a subject jurisdiction that is not an exempt parcel"; 402(9): an exempt parcel is one "(a) Not served by a domestic water and sewage treatment system ... or is served by a well with a permit that cannot supply an additional dwelling unit; (b) A historic property that is not within a historic district; or (c) In a floodway or in a one hundred year floodplain". The parent `edu-accessory-dwelling-unit-co` states the exemption; this row's summary drops it, so it reads wider than the section.

Replace:
> Colorado's accessory dwelling unit law bars owner-occupancy rules in a municipality of 1,000 or more people inside a metropolitan planning organization (though such a city may ask an owner to show they live on the parcel when applying to build or convert an ADU, other than one built with a new main home, or for a short-term rental license), and leaves such a city free to regulate the short-term rental of an ADU (C.R.S. 29-35-402(21), 403(2)(b), (3)(g));
with:
> Colorado's accessory dwelling unit law bars owner-occupancy rules in a municipality of 1,000 or more people inside a metropolitan planning organization, though such a city may ask an owner to show they live on the parcel when applying to build or convert an ADU, other than one built with a new main home, or for a short-term rental license; the bar doesn't reach an exempt parcel (one without domestic water and sewage treatment or with a well that can't serve another unit, a historic property outside a historic district, or land in a floodway or 100-year floodplain). The law leaves such a city free to regulate the short-term rental of an ADU (C.R.S. 29-35-402(9), (21), 403(2)(b), (3)(g), (4));

In `citations-local-CO.csv`, in `notes`, replace:
> No owner-occupancy requirement in a subject jurisdiction (403(2)(b)); local STR laws for ADUs allowed (403(3)(g)).
with:
> No owner-occupancy requirement in a subject jurisdiction (403(2)(b)), except proof of residence on applying to build or convert an ADU (not one built with a new primary dwelling) or for a short-term rental license ((2)(b)(I), (II)); not on an exempt parcel (403(4); 402(9): no domestic water and sewage treatment or a well that can't supply another unit, a historic property outside a historic district, a floodway or 100-year floodplain); local STR laws for ADUs allowed (403(3)(g)).

### edu-accessory-dwelling-fort-collins: MINOR (the new license 4.3.1(B)(1) allows is left out, as round 1 found in the short-term rental row)

Source, LUC 4.3.1(B)(1): "Existing short term rental licenses issued before January 1, 2024, may be renewed or a new license after this date may be issued per Section 15-646 of the Code of the City of Fort Collins"; (L)(3)(a) the same. Round 1 added this to the short-term rental row; this row still says only that licenses may be renewed, so the two rows read differently.

Replace:
> short-term rental licenses issued before that date may be renewed (sections 4.3.1(B)(1), (L)(3)(a), (L)(5)(a); see the entry on short-term rentals).
with:
> short-term rental licenses issued before that date may be renewed, and a new license may be issued under the rule for rentals used before March 31, 2017 (sections 4.3.1(B)(1), (L)(3)(a), (L)(5)(a); City Code section 15-646; see the entry on short-term rentals).

Replace:
> text now states both lists and leaves the rest to the courts.
with:
> text now states both lists and leaves the rest to the courts. Round 1 also added 29-35-403(2)(b)(I), (II)'s two residence-proof exceptions. Round 2 check: 403(4)'s exempt parcels (402(9)) added to the state sentence; the new license 'per Section 15-646' that 4.3.1(B)(1) and (L)(3)(a) allow added, matching the short-term rental row.

In `citations-local-CO.csv`, add:
> edu-accessory-dwelling-fort-collins,LANDLORD_EDUCATION,0827425,Fort Collins City Code § 15-646,READ,NEEDS_REVIEW,,2026-12-04,,"Read 2026-12-04 (round 2 check; Municode publication PDF of the City Code, Supp. No. 155, through Ord. No. 078, 2026; reading-order text). Licensing of short-term rentals used before March 31, 2017 in zone districts that now bar them: tax licenses before October 31, 2017, license application on or before that date, a new owner's license within 30 calendar days of transfer, same type as before 2017. Ordinances 079-131 of 2026 not checked."

### edu-front-yard-parking-fort-collins: MINOR (notes don't record round 1's change)

Round 1 narrowed "Violations are civil infractions" to the City Code parking rules; the notes record only the history up to VERIFIED.

Replace:
> VERIFIED then, reopened 2026-12-04 by the Land Use Code fix.
with:
> VERIFIED then, reopened 2026-12-04 by the Land Use Code fix. Round 1 of the Land Use Code checks (check-fort-collins-luc-2026-12-04-r1.md): 'Violations are civil infractions' narrowed to the City Code parking rules (20-108), since the Land Use Code rule is a misdemeanor (6.26.4(A)).

### edu-household-occupancy-fort-collins: MINOR (notes don't record round 1's changes)

Round 1 dated Ord. No. 082's adoption (July 2, 2024) and added the rental registration sentence; the notes don't say so.

Replace:
> stated as for the courts with the cautious course (as Thornton's household row and Wheat Ridge/Frederick).
with:
> stated as for the courts with the cautious course (as Thornton's household row and Wheat Ridge/Frederick). Round 1 check (check-fort-collins-luc-2026-12-04-r1.md): 'adopted the same day' tied to Ord. No. 081's adoption date, July 2, 2024 (5-264/5-265 editor's note; the city's page); a sentence added that the city's rental registration counts a home leased in part or in whole (5-221, as in the verified registration row), so the room-by-room doubt isn't read as a ban.

### edu-wildfire-defensible-space-fort-collins: MINOR (notes don't record round 1's text change)

Round 1 rewrote the Director's modification sentence; the notes' "Round 1 check" line covers only the state statute point.

Replace:
> the adoption deadline in (2)(a) is nine months.
with:
> the adoption deadline in (2)(a) is nine months. Round 1 also rewrote the Director's modification sentence to 5.10.1(L)(3)'s written request, written decision not subject to appeal, and three required findings.

## Spot-check: five high-stakes rules

1. **The oil and gas notice before a lease is signed:** LUC 5.10.3(A)(1), (2), (D)(1)-(3), (F)(1)-(3), read whole: 14-point type, the set text (three sentences, three blanks), "no less than thirty (30) days before closing or such shorter time period agreed to by the parties", "before the signing of any ... rental agreement"; 6.26.4(A) and City Code 1-15(a), (h).
2. **Where short-term rentals may be licensed:** Article 4 p. 5 word boxes (above); Division 4.2's "All uses that are not (1) expressly allowed ..."; 4.3.1(L)(3); City Code 15-644(a)(8), (b)(8).
3. **No short-term rental in an ADU or accessory building permitted from 2024:** LUC 4.3.1(A)(1), (B)(1), (L)(3)(a), (L)(5)(a), against C.R.S. 29-35-403(3)(g).
4. **No occupancy limit by relationship:** LUC Division 5.14 "RESERVED"; City Code 5-47 items 31, 33-35 (404.4.1, 404.5, 404.5.1, 404.5.2 deleted); the city's page (Ord. No. 081); C.R.S. 29-20-111(3), (4).
5. **Wildfire defensible space:** LUC 5.10.1(L)(3)-(5) (dates, exemptions (a)-(f), the three zones, lot-line limit), 5.10.1(A)'s exclusion; City Code 5-371 items 13-19 and C101.3.7; 1-15(e).
