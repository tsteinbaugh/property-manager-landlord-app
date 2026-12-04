# Independent check, round 1 (SOP rule 80): 7 Fort Collins Land Use Code rows, 2026-12-04

Checker: a fresh agent that drafted none of the rows. Read only: no CSV edits, nothing fetched. Sources, all from disk:
- Fort Collins Land Use Code as saved 2026-12-04, `~/local-corpus-build/CO/fort-collins/land-use-code-2026-12-04/`: `derived/luc-joined.txt` and `derived/luc-layout.txt`. Read whole for this round: 1.2.4, 1.3.2; Division 4.2 (opening sentence and the residential rows of the table, Art. 4 p. 5); 4.3.1(A), (B), (E)(1)(j), (L)(1)-(6); 5.2.1(A)-(H); 5.3.6; 5.9.1(A), (B), (K)(1)(a), (g); 5.10.1(A), (L)(1)-(5); 5.10.3(A)-(F); 6.16.1-6.16.3; 6.17.1-6.17.3; 6.26.2, 6.26.3, 6.26.4(A), (B); 7.2.2 (accessory dwelling unit, affordable housing development and unit for rent, development, dwelling unit, nonconforming use, existing limited permitted use, oil and gas buffer, primary residence, both short-term rental definitions); 3.1.8 (district list, floor areas); Article 2's ADU lines.
- Use-table cells re-checked independently: `pdftotext -f 5 -l 5 -bbox` on `article-4-use-standards.pdf` (a scratch word-box dump, not the drafter's tool). Column centres from the header (RUL 193 ... I 1103, POL 1135, T 1168; the ◬ column at 1204). Short Term Primary Rentals (symbols at y 318.8): ▣ in UE, LMN, MMN, HMN, OT-B, OT-C, CC, CCN, CCR, CG, CG-CAC, CS, CL (RA), CL (OA), HC, H. Core, CA/C/NM, I/R, CN, EC, E, I; none in RUL, RF, RL, OT-A, MH, NC, RC, POL, T. Short Term Non-Primary Rentals (y 339.8): ▣ in CCR through I without NC and RC, none in CCN. Accessory Dwelling Unit (y 296.8): ■ in every column RUL to I, none in POL or T. Single Unit Dwelling (y 190.8-192.5): RUL, UE, RF, RL, OT-A, LMN, MMN, OT-B, OT-C, CCN, CCR, CS, CL (RA), CL (OA), HC, EC, E. All the rows' district lists match.
- City Code, Municode publication (Supp. No. 155), `code-2026-12-03/derived/reading-order-joined.txt` and `ocr/p923.txt`: 1-15 (whole), 5-47 items 31-36, 5-221 (long-term rental unit), 5-264/5-265 editor's note, 5-370, 5-371 (whole), 15-640 to 15-653 (whole), 20-105 (OCR), 20-108.
- 2026 C.R.S.: 24-33.5-1237(1), (2)(a)-(d); 29-20-111 (whole); 29-35-402(9), (12)-(24), 403(1)-(3)(l); 38-12-301 (whole); 38-12-503 (searched for entry: (6)(b) only); 38-35.7-108(1).
- The city's Land Use Code page (`land-use-code-page.html`, tags stripped): Ord. No. 081 "07/02/2024", effective July 12, 2024; Ord. No. 106 "06/17/2025", effective July 11, 2025; Ords. No. 042 and 118, 2026.
- The findings file, the decision log's "Fort Collins: Land Use Code rows drafted (2026-12-04)" and its open points, the 2026-12-03 Fort Collins rounds, the Thornton and Arvada rounds; Fort Collins' 22 VERIFIED rows (none contradicted); the parent rows `no-sublet-assign`, `parking-vehicle-rules`, `permitted-occupants`, `edu-accessory-dwelling-unit-co`, `edu-hazardous-contamination-disclosure-co`, `edu-rent-control-co`, `edu-fire-code-standard-co`; the 22 citation rows for the 7 rows.
- An automated pass of every double-quoted passage (8 characters or more) in the 7 bodies against the LUC joined and layout copies and the City Code (whitespace and hyphens ignored): all 21 match; 20-105(a)'s quote matches the OCR copy `ocr/p923.txt`.

**Result: 1 serious and 11 minor findings in 6 rows (10 text replacements and 6 notes replacements in rows, 1 citation row added); 1 row OK (`edu-affordable-housing-covenant-fort-collins`).**

- **Quotes** match everywhere (above).
- **No title names the jurisdiction.** No title or bodyText has research or team notes, process words, rule numbers or row ids (machine search plus reading).
- **No row says local law overrides state law.** The ADU row states the state owner-occupancy rule as the state's (finding 9 adds its exceptions); the household row states 29-20-111(3) correctly, with (3)(a), (b) and (4); the affordable housing row leaves 38-12-301(2)'s fit to the courts; the oil and gas row says the state disclosure reaches sales only (38-35.7-108(1)(a), (b) read: contracts of sale and seller's disclosures); the wildfire row states 24-33.5-1237(2)(a) correctly ("within nine months" is the adoption deadline).
- **Penalties** matched to each code's own section: LUC 6.26.4(A) ("Except as otherwise specified"; misdemeanor; owner, possessor, occupant, agent, lessee; each day separate) with City Code 1-15(a) (unclassified misdemeanor, $2,650 and 180 days); 5.2.1(H) specifies 1-15 civil infractions, so the affordable row rightly doesn't use 6.26.4(A); 1-15's civil infraction paragraph ($2,650, inflation-adjusted each January 1, each act and day separate); 15-650; 20-108 (civil infraction); 5-371's C101.3.7 (civil infraction, each day separate). 6.26.4(B) is tied to "Section 5.14.1", which is reserved: read as dead, as the drafter did.
- **City rules against the state rule on the same subject:** STR in ADUs (29-35-403(3)(g)); ADU owner occupancy (403(2)(b), with its (I), (II) exceptions; finding 9); occupancy (29-20-111(3)); oil and gas notice (no state lease duty); affordable covenants (38-12-301(2), (4)); entry for the city's site visits (38-12-503(6)(b) governs entry for habitability repairs only; no conflict); wildfire (24-33.5-1237(2)(a)). None leaves a city rule standing where the state forbids it.
- **Currency:** no row claims more than the saved articles and the city's page support. The CCN change (July 11, 2025) and the occupancy removal (July 12, 2024) are dated from the city's page, and every row's notes say the ordinances weren't read.
- **Citation rows** point at the right sections. One is missing for finding 3's new cite (added).

## The drafter's open points
- **Ords. No. 042 and 118, 2026:** not settleable from disk (not saved). No row's text depends on a claim that they were or weren't folded in; the notes say so.
- **15-647(c) against 4.3.1(L)(6):** settled, no conflict. LUC 6.17.1 applies "to any use which was lawful under prior law on the day before the effective date of this Code or subsequent amendment thereof" and makes it an existing limited permitted use on that parcel, which is what 15-647(c) licenses (for example a CCN non-primary license issued before July 11, 2025). 4.3.1(L)(6) speaks only to the pre-2017 cohort, and 7.2.2's "nonconforming use" definition doesn't reach a use made unlawful by a later amendment (outside annexation). Finding 3 adds the LUC cite.
- **3.1.8's ADU district list against the table:** 1.3.2(A) says the more specific standard among Articles 2-4 prevails, else the more stringent; either way it points to 3.1.8's shorter list. Single Unit Dwelling is allowed in EC (word boxes) while 3.1.8 omits EC, which would matter under 29-35-403(1) for a subject jurisdiction. Not settleable without a court; finding 8 states both lists.
- **"low, moderate, or high" against "low, medium, or high":** the same three classes; no change.
- **The 2025 Colorado Wildfire Resiliency Code base text:** not on disk; the wildfire row doesn't describe its remaining duties and doesn't say there are none. No change.
- **Subject-jurisdiction status:** not needed by any row's text.
- **The oil and gas and wildfire maps:** not on disk; open.
- **7.2.2's single 2,000-foot buffer definition against 5.10.3(D):** following (D) is right. 7.2.2 says "on a development site", but 5.10.3(A)(2) expressly reaches existing buildings, and the disclosures in (F) follow from it.
- **Wrap-up item (state row, outside this track):** 24-33.5-1237(2)(b) in the same 2026 text sets the period to comply with an adopted code as the adopting body's rules or "within three months of the date the code is adopted by the adopting governing body, whichever is sooner". So the parent row's "within three months of the board adopting them" may mix (2)(a) and (2)(b). The adoption deadline is nine months (2)(a). Recorded in finding 11's notes line.

## FINDINGS

### edu-oil-gas-buffer-notice-fort-collins: SERIOUS (the cautious course invites departing from the notice's required wording)

Source, LUC 5.10.3(F)(3): "Sellers and lessors of any real property within an oil and gas buffer must provide the following written notice ..." followed by the set text, including "At the time of [sale or lease], environmental assessments, studies or reports done involving the physical condition of the Property impacted by oil and gas production are within the acceptable Environmental Protection Agency limits." Failing to comply with a requirement is a misdemeanor (6.26.4(A)).

The row first says the notice must "follow the code's set wording", then gives as the cautious course: "say accurately which assessments, if any, you know of rather than vouching for results you don't have." A landlord can read that as permission to leave out or rewrite the set sentence, which would fail "the following written notice". The cautious course that meets both the code and accuracy is the set wording in full plus an accurate statement next to it.

Replace:
> , and say accurately which assessments, if any, you know of rather than vouching for results you don't have.
with:
> , in the code's set wording in full, and add beside it an accurate statement of which assessments, if any, you know of and what they found, so the set sentence isn't read as vouching for results you don't have.

Replace:
> the set sentence on environmental assessments for a landlord with none;
with:
> the set sentence on environmental assessments for a landlord with none (round 1 check: cautious course changed to the set wording in full plus an accurate statement of known assessments beside it, since (F)(3) requires 'the following written notice');

### edu-short-term-rental-fort-collins: MINOR (the two codes define a non-primary rental differently; the row cites both for "or part of one")

Source: City Code 15-641, "Short term non-primary rental shall mean a dwelling unit that is not a primary residence and that is leased, in part or in whole, to one (1) party at a time ..."; LUC 7.2.2, "... a dwelling unit that is not a primary residence and that is leased in its entirety to one (1) party at a time ...".

Replace:
> - a short-term non-primary rental: a dwelling unit, or part of one, that isn't anyone's primary residence.
with:
> - a short-term non-primary rental: a dwelling unit, or part of one, that isn't anyone's primary residence (the City Code's definition reaches a unit leased in part or in whole; the Land Use Code's speaks of a unit leased in its entirety).

### edu-short-term-rental-fort-collins: MINOR (ADUs and accessory buildings: the new license an older rental's buyer may get is left out)

Source, LUC 4.3.1(A)(1) and (B)(1): "Existing short term rental licenses issued before January 1, 2024, may be renewed or a new license after this date may be issued per Section 15-646 of the Code of the City of Fort Collins"; (L)(3)(a) the same. Read alone, the row's paragraph says only renewals survive in an ADU or accessory building, while the 15-646 transfer exception (stated later in the row) reaches them too.

Replace:
> licenses issued before January 1, 2024 may be renewed (sections 4.3.1(A)(1), (B)(1), (L)(3)(a), (L)(5)(a)).
with:
> licenses issued before January 1, 2024 may be renewed, and a new license may be issued under the older-rental rules (sections 4.3.1(A)(1), (B)(1), (L)(3)(a), (L)(5)(a)).

### edu-short-term-rental-fort-collins: MINOR (15-647(c) renewal: the "since the change" condition and the LUC rule it fits)

Source, City Code 15-647(c): "Except as specified in Section 15-646, any license issued in a zone district that allowed the licensed use at the time of issuance but that no longer allows such licensed use at the time of renewal, the licensee is eligible to apply to annually renew ... provided that from the effective date of the ordinance that eliminated the licensed use, the license must not have been revoked, suspended, or lapsed for any period of time, or denied renewal by the City." LUC 6.17.1: "The provisions contained in this Division shall apply to any use which was lawful under prior law on the day before the effective date of this Code or subsequent amendment thereof. Such uses are permitted ... only on such parcels of property." Settles the drafter's open point (above).

Replace:
> as long as it has never been revoked, suspended, lapsed or denied renewal (City Code section 15-647(c)).
with:
> as long as, since the change, it has never been revoked, suspended, lapsed or denied renewal (City Code section 15-647(c)); the Land Use Code likewise lets a use that was lawful the day before a code change continue on that property (Land Use Code Division 6.17).

Replace:
> is a reading point for the checker (the row states both as printed).
with:
> is a reading point for the checker (the row states both as printed). Round 1 check: LUC 6.17.1 makes any use lawful under prior law on the day before an amendment an existing limited permitted use on that parcel, so 15-647(c) meshes with the LUC for licenses issued before a district stopped allowing the use (for example CCN non-primary licenses before July 11, 2025); 4.3.1(L)(6) covers only the pre-2017 cohort, and 7.2.2's nonconforming use definition doesn't reach uses made unlawful by later amendment outside annexation; 'since the change' and Division 6.17 added.

In `citations-local-CO.csv`, add:
> edu-short-term-rental-fort-collins,LANDLORD_EDUCATION,0827425,Fort Collins Land Use Code Division 6.17 (existing limited permitted uses; §§ 6.17.1-6.17.3),READ,NEEDS_REVIEW,,2026-12-04,,"Read 2026-12-04 (round 1 check; Fort Collins Land Use Code as posted on fortcollins.gov, saved 2026-12-04; derived/luc-joined.txt). 6.17.1: applies to any use lawful under prior law on the day before the effective date of the Code or a later amendment; permitted only on such parcels. 6.17.3: a change to a permitted use abandons it. Ords. No. 042 and 118, 2026 not read (records.fcgov.com refused 2026-12-04)."

### edu-short-term-rental-fort-collins: MINOR (notes stale: the row's earlier history stops at round 2; round 3 and VERIFIED aren't recorded)

Replace:
> Round 2 (check-fort-collins-2026-12-03-r2.md) applied 2026-12-03 by Claude Code after reading Fort Collins 26-96, 20-116 and the cited sections.
with:
> Round 2 (check-fort-collins-2026-12-03-r2.md) applied 2026-12-03 by Claude Code after reading Fort Collins 26-96, 20-116 and the cited sections. Round 3 and the place spot-check 2026-12-03 (decision log, 'Fort Collins rows: round 3, spot-check, VERIFIED'); VERIFIED then, reopened 2026-12-04 by the Land Use Code redraft.

### edu-front-yard-parking-fort-collins: MINOR (after the new Land Use Code paragraph, "Violations are civil infractions" reads as covering every violation)

Source: City Code 20-108, "Any person who violates any provision of this Article commits a civil infraction"; the LUC rule is a misdemeanor (6.26.4(A)), as the row's second paragraph says.

Replace:
> Violations are civil infractions (sections 20-108, 1-15).
with:
> Violations of these City Code parking rules are civil infractions (sections 20-108, 1-15).

### edu-front-yard-parking-fort-collins: MINOR (notes stale: the history stops at round 1)

Replace:
> Round 1 (check-fort-collins-2026-12-03-r1.md) applied 2026-12-03 by Claude Code after reading C.R.S. 25-14-203(7), 30-11-107.5(1), the library's snow-removal clause and the cited City Code sections.
with:
> Round 1 (check-fort-collins-2026-12-03-r1.md) applied 2026-12-03 by Claude Code after reading C.R.S. 25-14-203(7), 30-11-107.5(1), the library's snow-removal clause and the cited City Code sections. Rounds 2 and 3 and the place spot-check 2026-12-03 (decision log, 'Fort Collins rows: round 3, spot-check, VERIFIED'); VERIFIED then, reopened 2026-12-04 by the Land Use Code fix.

### edu-household-occupancy-fort-collins: MINOR ("adopted the same day" follows the July 12 effective date, but Ord. No. 082 was adopted July 2)

Source: City Code 5-264/5-265 editor's note, "Ord. No. 082, 2024, §§ 1, 2, adopted July 2, 2024, repealed §§ 5-264 and 5-265"; the city's Land Use Code page, "Ordinance 081-07/02/2024", effective July 12, 2024. The only date the row gives before "the same day" is July 12.

Replace:
> were repealed by an ordinance adopted the same day (Ord. No. 082, 2024).
with:
> were repealed by an ordinance adopted the same day as Ord. No. 081, July 2, 2024 (Ord. No. 082, 2024).

### edu-household-occupancy-fort-collins: MINOR (room-by-room leasing: the city's own registration rule counts a unit rented in part)

Source: City Code 5-221, a long-term residential rental dwelling unit is one "leased, rented or sublet for compensation (including money or services or the sharing of expenses), in part or in whole, for periods of thirty (30) consecutive days or more" (as stated in the VERIFIED `edu-rental-registration-fort-collins`). The row's doubt and cautious course stand (the LUC's "single household" is undefined), but a landlord should also see that the City Code expects some units to be rented in part, so the doubt isn't read as a ban.

Replace:
> one lease for the whole home, signed by every adult who lives there, is the cautious course.
with:
> one lease for the whole home, signed by every adult who lives there, is the cautious course. The city's rental registration does count a home leased in part, as well as in whole, as a long-term rental (see the entry on rental registration).

### edu-accessory-dwelling-fort-collins: MINOR (the table's district list is stated without the building-type section's shorter one)

Source: LUC 3.1.8, "The following Zone Districts allow Accessory Dwelling Units (ADUs): OT, LMN, MMN, RL, RF, UE, RUL, CCN, CCR, CG, CS, CL, HC, E"; Division 4.2 table (word boxes): ADU in every column RUL to I. 1.3.2(A): among Articles 2-4, "the more specific standard or requirement shall prevail ... If neither ... is more specific, the more stringent". Both readings point to 3.1.8. The table also allows a Single Unit Dwelling in EC, which 3.1.8 omits (C.R.S. 29-35-403(1) requires an ADU wherever single-unit detached dwellings are allowed, in a subject jurisdiction). Settles the drafter's open point as far as the text allows.

Replace:
> The Land Use Code's table of uses allows an ADU in every zone district except POL and T; the zone district standards allow one per lot, and several mixed-use and commercial districts allow one only with an existing detached house (Division 4.2; Article 2).
with:
> The Land Use Code's table of uses lists an ADU in every zone district except POL and T, but its section on the ADU building type names fewer districts (OT, LMN, MMN, RL, RF, UE, RUL, CCN, CCR, CG, CS, CL, HC and E); whether an ADU may be built in the others is for the courts. The zone district standards allow one per lot, and several mixed-use and commercial districts allow one only with an existing detached house (Division 4.2; section 3.1.8; Article 2).

Replace:
> 1.3.2(A) (the more specific provision prevails) not applied: the row states the table and the district standards only, a reading point for the checker.
with:
> 1.3.2(A) (the more specific provision prevails) not applied: the row states the table and the district standards only, a reading point for the checker. Round 1 check: 1.3.2(A) (more specific, else more stringent, prevails among Articles 2-4) points to 3.1.8's list; Single Unit Dwelling is allowed in EC (Division 4.2 word boxes) but 3.1.8 omits EC, which would matter under C.R.S. 29-35-403(1) for a subject jurisdiction; text now states both lists and leaves the rest to the courts.

### edu-accessory-dwelling-fort-collins: MINOR (the state owner-occupancy bar is stated without its two exceptions)

Source, C.R.S. 29-35-403(2)(b): a subject jurisdiction shall not require an ADU or another dwelling on the lot to be owner-occupied, "except that a subject jurisdiction may require a property owner to demonstrate that the property owner resides on the parcel when an application is submitted: (I) To construct or convert an accessory dwelling unit. This exception does not apply for an accessory dwelling unit that is being constructed simultaneously with a new primary dwelling unit. (II) For a license or permit for a short-term rental on the parcel". Fort Collins' own primary-rental license asks for exactly (II) (City Code 15-644(a)(1)).

Replace:
> Colorado's accessory dwelling unit law bars owner-occupancy rules in a municipality of 1,000 or more people inside a metropolitan planning organization, and leaves such a city free to regulate the short-term rental of an ADU
with:
> Colorado's accessory dwelling unit law bars owner-occupancy rules in a municipality of 1,000 or more people inside a metropolitan planning organization (though such a city may ask an owner to show they live on the parcel when applying to build or convert an ADU, other than one built with a new main home, or for a short-term rental license), and leaves such a city free to regulate the short-term rental of an ADU

### edu-wildfire-defensible-space-fort-collins: MINOR (the Director's modification power is stated without its required findings)

Source, LUC 5.10.1(L)(3): "The Director shall have the authority to grant modifications to this Subsection (L) in response to a written request. Director decisions must be issued in writing and are not subject to appeal. In order to grant a modification, the Director must find all of the following: (a) Compliance with the strict application Subsection (L) is impractical; (b) The requested modification is in conformance with the intent and purpose of Subsection (L); and (c) The requested modification does not lessen health, life, and fire safety requirements."

Replace:
> The city's Director may grant a written modification where strict compliance is impractical (section 5.10.1(L)(3)).
with:
> The city's Director may grant a modification on a written request, in a written decision that can't be appealed, only on finding that strict compliance is impractical, that the modification fits the subsection's intent and purpose, and that it doesn't lessen health, life and fire safety requirements (section 5.10.1(L)(3)).

Replace:
> a candidate targeted fix to the state row, to read against the statute's history before changing.
with:
> a candidate targeted fix to the state row, to read against the statute's history before changing. Round 1 check: (2)(b) of the same 2026 text sets the period to comply with an adopted code as the adopting body's rules or within three months of the body's adoption, whichever is sooner, which may be where the state row's 'three months' comes from; the adoption deadline in (2)(a) is nine months.

## Spot-check: five high-stakes rules

1. **Where short-term rentals may be licensed:** the Division 4.2 table (Art. 4 p. 5), cells re-read from fresh pdftotext word boxes; Division 4.2's "All uses that are not (1) expressly allowed ... are prohibited"; 4.3.1(L)(3), (5); City Code 15-642, 15-644(a)(8), (b)(8).
2. **No short-term rental in an ADU or accessory building permitted from 2024:** LUC 4.3.1(A)(1), (B)(1), (L)(3)(a), (L)(5)(a), against C.R.S. 29-35-403(3)(g).
3. **The oil and gas notice before a lease is signed:** LUC 5.10.3(A)(2), (D)(1)-(3), (F)(1)-(3) (14-point type, the set text, 30 days or less by agreement, before signing), with 6.26.4(A) and City Code 1-15(a).
4. **Front-yard parking:** LUC 5.9.1(K)(1)(a) (detached house or duplex lots; improved, bordered surface), 1.2.4 (no land used except in conformance, so it reaches existing lots), 6.26.4(A), City Code 1-15(a); City Code 20-105(a) (OCR) and 20-108.
5. **No occupancy limit by relationship:** LUC Division 5.14 "RESERVED", City Code 5-264/5-265 (repealed by Ord. No. 082, 2024), 5-47 items 31 and 33-36 (IPMC 404.4.1, 404.5 to 404.6 deleted), with C.R.S. 29-20-111(3), (4).
