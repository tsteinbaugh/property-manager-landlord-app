# Independent check, round 3 (SOP rule 80, the last): 7 Fort Collins Land Use Code rows, 2026-12-04

Checker: a fresh agent that drafted none of the rows and ran neither round 1 nor round 2. Read only: no CSV edits, nothing fetched, no backend tests. Sources, all from disk:
- Fort Collins Land Use Code as saved 2026-12-04, `~/local-corpus-build/CO/fort-collins/land-use-code-2026-12-04/derived/luc-joined.txt` (with `luc-layout.txt`). Read whole for this round: 3.1.8 (description and district list); 4.3.1(A), (B), (L)(1)-(6); 5.2.1(A)-(H); 5.3.6; 5.9.1(K)(1)(a), (g); 5.10.1(A), (L)(1)-(5); 5.10.3(A)-(F) (all of (F)(3), including its last sentence); 6.26.2; 6.26.4(A), (B); 7.2.2 (accessory dwelling unit, attached and detached; affordable housing development; affordable housing unit for rent; primary residence; both short-term rental definitions).
- City Code, Municode publication (Supp. No. 155), `code-2026-12-03/derived/reading-order-joined.txt`: 1-15(a), (e), (h); 5-47 items 28-36; 5-264, 5-265 (editor's note); 5-370, 5-371 (302.1, items 12-19, C101.3.7); 15-641 to 15-653; 20-105(a) on `derived/ocr/p923.txt`.
- 2026 C.R.S.: 24-33.5-1237(1), (2)(a); 29-20-111 (whole); 29-35-402(9), (21), 403 (whole); 38-12-301 (whole); 38-35.7-108(1)(a).
- Rounds 1 and 2 reports and the decision log's Fort Collins Land Use Code entries (drafting, rounds 1 and 2, the point left for round 3), the Arvada round 1-3 entries (format, notes convention), the findings file, and the 22 citation rows for the 7 rows (lines 491, 514, 1204-1225).
- An automated pass of every double-quoted passage (8 characters or more) in the 7 bodies against the LUC joined and layout copies and the City Code reading-order copy (whitespace, hyphens and dashes ignored): 23 of 24 match; the 24th (20-105(a), front-yard row) is on a garbled page and matches the OCR copy `p923.txt` word for word.

**Result: 0 serious and 3 minor findings in 2 rows (6 text replacements and 3 notes replacements); 5 rows OK (`edu-short-term-rental-fort-collins`, `edu-front-yard-parking-fort-collins`, `edu-household-occupancy-fort-collins`, `edu-accessory-dwelling-fort-collins`, `edu-affordable-housing-covenant-fort-collins`). No citation changes.**

- **Round 2's fixes** (15 edits, 1 citation note, 1 citation row) are all in the rows and the citation file as written, and each matches its section:
  - Oil and gas: the three set sentences of 5.10.3(F)(3) are now quoted verbatim, with the blanks described outside the quotes ("(a description of the lot)", "(the buffer from section 5.10.3(D) that applies, including the well's status and distance from the well)", "(for a rental, lease)"); no bracket prints. The third point for the courts (a lease has no closing) is in the body and the notes.
  - Short-term rentals: the October 31, 2017 application deadline (4.3.1(L)(6)(a) "Failure to apply for such license by October 31, 2017"; 15-646(c)) and "the rule for rentals used before March 31, 2017" (4.3.1(A)(1), (B)(1), (L)(3)(a); 5.9.1(K)(1)(g)(II) all point to 15-646 only) hold.
  - ADU: the exempt-parcel sentence matches 29-35-403(4) and 402(9)(a)-(c); the new license "per Section 15-646" matches 4.3.1(B)(1) and (L)(3)(a); the 15-646 citation row (line 1225) matches 15-646(a)-(f); the widened 29-35 citation note (line 1214) matches 403(2)(b)(I), (II), (3)(g), (4).
  - Notes in the front-yard, household and wildfire rows now record round 1.
- **Round 1's fixes still hold** (re-read fresh): 20-108 civil infraction kept to the City Code rules, 6.26.4(A) misdemeanor for the LUC rule; Ord. No. 082 "adopted July 2, 2024" (5-264/5-265 editor's note); 15-647(c)'s "from the effective date of the ordinance that eliminated the licensed use" with 6.17.1; 5.10.1(L)(3)'s written request, unappealable written decision and findings (a)-(c); 29-35-403(2)(b)(I), (II).
- **The point left for round 3** (5.10.3(F)(3), whole subsection read): the notice goes "to any potential purchaser who intends to resell, occupy and/or lease the property prior to or as part of the purchase or rental agreement", and the subsection's last sentence has it "provided by the prospective seller or lessor to the prospective buyer or lessee of real property no less than thirty (30) days before closing or such shorter time period agreed to by the parties and shall be provided before the signing of any purchase, sale, or rental agreement". The row quotes the timing sentence but never says the notice may be part of the lease, so it reads narrower than the section (finding 1). The two sentences fit together (a notice within the lease, handed over before signing, meets both), so it isn't a point for the courts. The cautious course is still right: giving the set wording in full, in 14-point type, before signing, with 30 days counted back from signing, is never less than the code asks. Its stricter terms ("in writing" for the parties' agreement to a shorter time; 30 days before signing for "before closing") sit inside the sentence that opens "The cautious course:" and follow the code's own words stated just before; adding an accurate statement of known assessments beside the set wording adds to it without changing it, which the code doesn't bar. It works whether the notice is separate or in the lease.
- **Quotes** match everywhere (above).
- **Each rule against its section**, read fresh: the STR district lists and the "neither kind can be newly licensed" list (Division 4.2 as round 2's word boxes give it; the union of the two "not" lists); 15-641's "in part or in whole" against 7.2.2's "in its entirety"; primary residence "nine (9) or more months of the calendar year" (15-641; 7.2.2); 15-644(a)(1), (b)(1), (a)(8), (b)(8); 15-645; 15-646(e); 15-647(a), (c)-(e); 15-650; 5.9.1(K)(1)(g)(I), (II); 5.9.1(K)(1)(a) (Detached House or Duplex, front yard, improved bordered surface; no garage or screening exception); Division 5.14 "RESERVED" and 6.26.4(B)'s dead pointer; 5-47 items 31, 33-36; 3.1.8's district list and "may be accessory to a Detached House, Mobile Home, Duplex, or triplex"; 4.3.1(B); 5.3.6(A)(1)-(4); 6.26.2(B); 5.2.1(B)-(H) and 7.2.2's rent definition; 5.10.1(A) and (L)(1)-(5); 5.10.3(A)-(F). Exceptions and conditions are kept: 29-35-403(2)(b)(I), (II), (3)(g), (4); 29-20-111(3)(a), (b), (4); 38-35.7-108(1)(a) (contract of sale or seller's disclosure only); 38-12-301(2)(a), (b); 24-33.5-1237(2)(a) ("meets or exceeds"); the affordable row's entry term doesn't touch 38-12-503 (habitability repairs). One gap in the wildfire row (finding 3).
- **Penalties** from each code's own section: 6.26.4(A) with 1-15(a) (unclassified misdemeanor: up to $2,650, up to 180 days, or both) and the (h) table; 1-15(e) (civil infraction up to $2,650, inflation-adjusted each January 1; (e)(1) each act and day separate) for 5.2.1(H) and C101.3.7; 15-650; 20-108. 1-15's rule that conduct identical to a state offense takes the state range doesn't arise for any of these.
- **No row says local law overrides state law.** Each city rule is stated beside the state rule on its subject as an addition (STR in ADUs under 403(3)(g); no ADU owner-occupancy rule; no familial occupancy cap; a lease notice the state has only for sales; covenants left to 38-12-301(2) for the courts; the wildfire code under 1237(2)(a)).
- **Titles and bodies:** no title names the jurisdiction; no research or team notes, process words, rule numbers or row ids in any title or body (machine search plus reading). Doubts only courts could settle read "is for the courts" / "are for the courts" with the cautious course (STR accessory buildings; ADU districts; front-yard rule; room-by-room leases; oil and gas; covenants; 5.10.1(A)).
- **Currency:** no row claims more than the saved articles and the city's page support. The CCN date (July 11, 2025) and the occupancy date (July 12, 2024) come from the city's page; "April 1, 2026" and "January 1, 2024" are the code's own text; every row's notes say the amending ordinances (Ords. No. 055 and 081, 2024; 042 and 118, 2026) weren't read and later amendments aren't covered.
- **Citation rows** point at the right sections; nothing to add.
- **Noted, no fix:** the STR row's parking paragraph says a license "applied for before October 31, 2017" is exempt, following LUC 5.9.1(K)(1)(g)(II) ("prior to October 31, 2017"), while 15-646(b), also cited there, says "on or before October 31, 2017". The one-day difference touches only 2017 applications already decided; the row follows the LUC, which is the stricter reading.

## FINDINGS

### edu-oil-gas-buffer-notice-fort-collins: MINOR (the notice may be part of the lease; the row doesn't say so)

Source, LUC 5.10.3(F)(3): "the disclosure notice must be provided in at least fourteen (14) point font to any potential purchaser who intends to resell, occupy and/or lease the property prior to or as part of the purchase or rental agreement"; last sentence: "shall be provided before the signing of any purchase, sale, or rental agreement for the subject property". The body says only that the notice comes "before the lease is signed", so a landlord can't tell that putting it in the lease is allowed, and the row is narrower than its section. The two sentences fit (a notice within the lease, handed over before signing, meets both); the cautious course needs no change. The quoted phrase is checked against the joined text.

Replace:
> It must be given by the prospective lessor to the prospective lessee "no less than thirty (30) days before closing
with:
> It may be given on its own or as part of the lease: the code has it given "prior to or as part of the purchase or rental agreement". Either way, it must be given by the prospective lessor to the prospective lessee "no less than thirty (30) days before closing

Replace:
> named in the body as the third point for the courts).
with:
> named in the body as the third point for the courts). Round 3 check: 'prior to or as part of the purchase or rental agreement' stated in the body, so a notice within the lease, handed over before signing, reads as allowed; the cautious course works either way and is unchanged.

### edu-oil-gas-buffer-notice-fort-collins: MINOR (the three points for the courts run together, and the first is put unclearly)

The sentence chains three points with "and", the second never says what is unsettled, and the first contrasts "every residential lease" with "a lease of the real property itself", which is the same thing for a home. The doubt in the code is whether the notice reaches a tenant at all, since the sentence requiring it names "any potential purchaser who intends to resell, occupy and/or lease the property" as recipient, while the subsection's last sentence names "the prospective ... lessee". Restated one point at a time, with no claim added beyond the subsection.

Replace:
> Three points in the wording are for the courts: the notice is to be given "to any potential purchaser who intends to resell, occupy and/or lease the property", so whether it reaches every residential lease or only a lease of the real property itself is unsettled, and the set sentence about environmental assessments assumes assessments exist and are within those limits, and a lease has no closing, so how the 30 days apply to a lease is unsettled.
with:
> Three points in the wording are for the courts: whether the notice reaches every lease of a home, since the sentence requiring it is addressed "to any potential purchaser who intends to resell, occupy and/or lease the property", though the timing sentence names the prospective lessee; what the set sentence about environmental assessments means where there are none, since it assumes assessments exist and are within those limits; and how the 30 days apply to a lease, which has no closing.

Replace:
> Reading questions stated as for the courts with the cautious course:
with:
> Reading questions stated as for the courts with the cautious course (round 3 check: the three points restated one at a time; the first now notes that (F)(3)'s timing sentence names the prospective lessee):

### edu-wildfire-defensible-space-fort-collins: MINOR (each zone's distance is a minimum, and the 100-foot zone is also kept "at all times")

Source, LUC 5.10.1(L)(5): "(a) A minimum five (5) foot buffer (the "Immediate Zone'") ... must be maintained"; "(b) For all structures located within moderate and high fire intensity classifications on the Resiliency Map, two additional buffers are required to be maintained at all times"; "(I) A buffer extending from the edge of the Immediate Zone to a minimum of thirty feet around any structure"; "(II) A buffer extending from the edge of the Intermediate Zone to a minimum of onehundred (100) feet around any structure (the "Expanded Zone") must be maintained at all times". The row states fixed distances ("Within 5 feet", "out to 30 feet", "from 30 feet out to 100 feet") and puts "at all times" on the 30-foot zone only, so it reads narrower than the section. The lot-line limit (already in the row) still caps every zone.

Replace:
> - Within 5 feet of the structure, in any mapped area:
with:
> - Within at least 5 feet of the structure (each zone's distance is a minimum), in any mapped area:

Replace:
> - In moderate and high areas, out to 30 feet, "at all times":
with:
> - In moderate and high areas, out to at least 30 feet, "at all times":

Replace:
> - In moderate and high areas, from 30 feet out to 100 feet: tree crowns spaced at least 6 feet apart.
with:
> - In moderate and high areas, from the end of that zone out to at least 100 feet, also at all times: tree crowns spaced at least 6 feet apart.

Replace:
> and three required findings.
with:
> and three required findings. Round 3 check: each zone stated as a minimum (5.10.1(L)(5)(a) 'A minimum five (5) foot buffer'; (b)(I) 'to a minimum of thirty feet'; (b)(II) 'to a minimum of onehundred (100) feet'), still limited to the lot line, and the 100-foot zone kept 'at all times' ((b), (b)(II)).

## Spot-check: five high-stakes rules

1. **The oil and gas notice before a lease is signed:** LUC 5.10.3(A)(1), (2), (D)(1)-(3), (F) (opening sentence) and (F)(1)-(3) read whole: 14-point type; "prior to or as part of the purchase or rental agreement"; the set text (three sentences, three blanks); "no less than thirty (30) days before closing or such shorter time period agreed to by the parties"; "before the signing of any purchase, sale, or rental agreement"; 6.26.4(A) and City Code 1-15(a), (h).
2. **Where short-term rentals may be licensed, and the older rentals that may continue:** Article 4 p. 5 word boxes (Division 4.2 table); Division 4.2's "All uses that are not (1) expressly allowed ..."; LUC 4.3.1(L)(3), (L)(6)(a)-(c); City Code 15-644(a)(8), (b)(8), 15-646(a)-(f), 15-647(c); LUC 6.17.1.
3. **No short-term rental in an ADU or accessory building permitted from 2024:** LUC 4.3.1(A)(1), (B)(1), (L)(3)(a), (L)(5)(a), against C.R.S. 29-35-403(3)(g); and the ADU state sentence against 29-35-402(9), (21), 403(2)(b), (4).
4. **No occupancy limit by relationship:** LUC Division 5.14 "RESERVED" (Art. 5 pp. 4, 121) and 6.26.4(B); City Code 5-264/5-265 editor's note (Ord. No. 082, 2024); 5-47 items 31, 33-36 (404.4.1, 404.5, 404.5.1, 404.5.2, 404.6 deleted); the city's page (Ord. No. 081); C.R.S. 29-20-111(3), (4).
5. **Wildfire defensible space:** LUC 5.10.1(L)(3)-(5) (April 1, 2026; exemptions (a)-(f); each zone a minimum, to the lot line; "at all times" in (b)), against 5.10.1(A)'s exclusion; City Code 5-371 items 10, 12-19 and C101.3.7; 1-15(e).
