# Independent check, round 2 (SOP rule 80): 7 Thornton rows redrafted or added against the 2025 Development Code, 2026-12-04

Checker: a fresh agent that drafted none of the rows and didn't run round 1. Read only: no CSV edits, nothing fetched. Sources, all from disk:
- 2025 Development Code (Ord. No. 3742, effective September 1, 2025), `~/local-corpus-build/CO/thornton/devcode-2026-12-04/development-code.txt`, sections printed with `tools/devsec.py`. Read whole: 18-18; 18-19; 18-42; 18-46; 18-162; 18-167; 18-272; 18-273; 18-286; 18-333; 18-339; 18-352; 18-648 (with Tables 18-648.1 to 18-648.4); 18-650 (Table 18-650.1, ADU and lodging rows); 18-831(ff); 18-839(v). Use-table cells placed with `pdftotext -layout` against the PDF: Table 18-334.1 (pp. 274, 275, which print "blank" in each empty cell), Table 18-168.5 (p. 177) and Table 18-168.7 (p. 179), where the "Blank" cells were counted into their columns (22 per row). Text searches for "guest room", "rented separately", "co-living", "single room", "29-35", "owner-occup".
- City Code (Municode, Supp. No. 65), `code-2026-12-03/derived/columns.txt` with `tools/sec.py`: 1-8; 1-13; 1-15; 1-16; 1-18; 1-19; 26-389(12); 26-390 (opening); 26-391(a), (b), (d)(1); 26-396(b); 26-466 to 26-469; 38-430; 38-972. Searched for "unrelated", "related by blood", "single housekeeping": the only family-cap text is the printed 2011 18-901.
- 2026 C.R.S. (`~/local-corpus-build/CO/_state/statutes/`): 29-20-111 (whole); 29-35-402 (whole); 29-35-403 (whole).
- The 12 VERIFIED Thornton rows (titles; `edu-vehicles-parking-thornton` read whole); the decision log's "Thornton: 2025 Development Code, held rows redrafted" and "Thornton redrafted rows: round 1"; round 1's report; the 50 citation rows for the 7 rows.

**Result: 0 serious and 6 minor findings in 6 rows (8 bodyText or title replacements, 5 row-notes replacements, 1 citation row added); 1 row OK (`edu-lodging-tax-thornton`).**

- **Round 1's fixes hold** and are applied word for word. None adds an error:
  - ADU: 403(1), (2)(a), (3)(a), (b) are paraphrased correctly. I counted Table 18-168.7 (p. 179) again myself: Dwelling, 1 Unit Detached is P in RE, RL, RM, ER, AG and SFD-L, L in TOD, and blank elsewhere. Table 18-334.1 (p. 274) gives ADU P in RE, RL, RM, RH, AG and SFD-L. Table 18-650.1 says "1/accessory dwelling unit", and 18-650(a) makes these minimums. "To the extent they conflict" fits 403(3)(a): designating an existing space is still allowed.
  - Boarding house: 18-162(b)(5), (7) and 18-839(v) are quoted exactly. 18-167(a)(5) also sends unlisted uses to the 18-162(b) categories, which supports the "look more like a residential use" sentence. The question is left "for the courts", and the cautious course is kept.
  - Short-term rental, boarding house and ADU: the "other districts" sentences match 18-333(7) and 18-167(a)(7).
  - Yard parking: the administrative-adjustment exception, Table 18-648.3's ER row and the second-access condition match 18-648(b), (c), (d) and (b)(3)a.3.
  - Offenders: the notes fragment is gone.
- **Quotes** match the saved text: 18-272(a); 18-339(l), (n)(1)c; 18-648(b)(3)a.1; 18-831(ff); 18-162(b)(5), (7); 38-972(d)(2), (d)(3).
- **Use-table columns** were re-placed independently. Table 18-334.1: Short-Term Rental is P in RE, RL, RM, ER, AG and SFD-L, and S in MH-L, RH, MU and TOD. Table 18-168.5: Boarding / Rooming House is S under RH, MU and TOD only. All match the rows.
- **Penalties:**
  - 18-352(b) names 1-8(a), and the lodgings tax's 26-468(c) names 1-8(a). 38-972 sets none, so 1-8(c) and (b) apply.
  - 1-13(b) was amended by Ord. No. 3745 (August 26, 2025, after the reenactment). It uses the 2025 numbering: (3) Article IV use standards; (5), (6) 18-659(d)(2), (k); (7) 18-713. It doesn't list 18-648, as the parking row says.
  - 1-15(a)(3) (ten days to correct), 1-16(d) (each day a separate violation), 1-18(a) ($150, $500, $1,000), 1-19(c) (lien), 18-19(b), (c) and 18-42(c) all match.
  - 18-272, 18-339 and 18-352 sit between the Article IV and Article V headings (lines 7804 to 16786); 18-46 is in Article II.
- **City rules against the state rule on the same subject:**
  - ADU: owner occupancy, districts and parking now stated. The size cap allows 500 to 750 square feet, so it isn't restrictive under 402(18)(b). The water and sewer capacity check is allowed by 403(3)(m). The short-term rental rule for an ADU lot is allowed by 403(3)(g).
  - Household and boarding house: 29-20-111(3), (4) are stated as read.
  - Offenders and yard parking: no state rule on the subject.
  - Lodgings tax: a home rule city tax, separate from the state's.
- **No contradiction with the VERIFIED rows.** The parking row now ties to `edu-vehicles-parking-thornton` (38-430(c)). The fix below makes that tie cover the car rule too, since 38-421's stored-vehicle allowance is just as wide.
- **No row says local law overrides state law.** No title or bodyText carries research notes, process words, rule numbers or row ids. ("The library's subletting clause" in the short-term rental row points to a lease clause, as in the Denver, Lakewood and Longmont rows.) Every source a bodyText cites has a citation row, except 18-286 for the household fix, which is added below.
- **Subject jurisdiction:** nothing on disk settles the demography office's figure or MPO membership. "Appears to be one" stays. The notes' "OPEN" line is updated below.

## FINDINGS

### edu-yard-parking-rv-living-thornton: MINOR (manufactured homes left out of Category 1; the title is wider than the table; stale notes)

Source, Table 18-648.1, Category 1: "Duplex; Dwelling, 1 Unit Detached; Dwelling, 2 Units Attached; Accessory Dwelling Unit (ADU); Bed and Breakfast; Boarding / Rooming House; Manufactured Home; Manufactured Home Park": "Outdoor vehicle parking shall be allowed on a driveway or parking pad only." Category 3 (multi-unit dwellings, cottage housing) allows parking in the interior side and rear yards.

The bullet leaves out manufactured homes and manufactured home parks, which are in Category 1 with the same driveway-or-pad rule. The title says "Cars Only on the Driveway or a Parking Pad" without limit, but at multi-unit buildings the table allows interior side and rear yard parking generally. The verified vehicles row lets a stored car sit in the driveway or on a durable side or rear yard surface (38-421), and that is just as wide as 38-430's allowance for RVs. So the "follow both" sentence should reach the car rule as well. The notes still say (d) isn't stated and give only "still apply".

Replace:
> At a detached house, duplex, home in a pair of attached units, accessory dwelling unit, bed and breakfast or boarding house,
with:
> At a detached house, duplex, home in a pair of attached units, accessory dwelling unit, bed and breakfast, boarding house or manufactured home (in or outside a manufactured home park),

Replace:
> Cars Only on the Driveway or a Parking Pad, and No Living in a Stored RV
with:
> At Houses, Cars Only on the Driveway or a Parking Pad, and No Living in a Stored RV

Replace:
> these storage places are narrower than the driveway or durable side or rear yard surface those rules allow
with:
> these storage places, and the driveway-or-parking-pad rule above, are narrower than the driveway or durable side or rear yard surface those rules allow

Replace:
> (d) Eastlake and (g) not stated.
with:
> (d) Eastlake and Table 18-648.3's ER row stated (round 1); (g) not stated. Manufactured Home and Manufactured Home Park are in Category 1 of Table 18-648.1 (round 2).

Replace:
> so both apply and the stricter governs in practice (not stated beyond 'still apply').
with:
> so both apply; the row says to follow both, for the RV storage places and the Category 1 driveway-or-pad rule (rounds 1, 2).

### edu-short-term-rental-thornton: MINOR (renewal and immediate-suspension conditions shortened)

Source, T.C.C. 18-46(e)(3)c.2: three notices of violation "and such violations have been cured" leave renewal to the city's discretion. Under (e)(3)c.4.i and ii, a license suspended for failure to cure may be renewed if the violation has been cured, and "shall not" be renewed if it hasn't.

Source, 18-46(g)(1)b: after an immediate suspension, "the property shall not operate as a Short-Term Rental until a hearing is held and the license is reinstated."

Replace:
> three leave it to the city's judgment, and four or more mean it is denied (section 18-46(e)).
with:
> three cured ones leave it to the city's judgment, and four or more mean it is denied; a license suspended for an uncured violation can't be renewed until the violation is cured (section 18-46(e)).

Replace:
> and the license is revoked unless you ask for a hearing within 14 days.
with:
> the home can't be rented short-term until a hearing is held and the license reinstated, and the license is revoked unless you ask for a hearing within 14 days.

### edu-household-definition-thornton: MINOR (group homes have a set number of residents)

Source, T.C.C. 18-286(a): a group home "provides temporary or permanent housing and professional care or services to between four and eight persons who are not related by blood, marriage, or adoption to the owner or operator".

"Apart from short-term rentals, it sets no number of occupants per home" leaves out the group home's four-to-eight range, which the offender row already cites.

Replace:
> Apart from short-term rentals, it sets no number of occupants per home.
with:
> Apart from short-term rentals, and group homes, which it defines as housing with professional care or services for four to eight residents (section 18-286(a)), it sets no number of occupants per home.

Replace:
> CONSTRAINED kept
with:
> 18-286(a) (group home: four to eight residents receiving professional care or services) stated as the one other number (round 2). CONSTRAINED kept

In `citations-local-CO.csv`, add:
> edu-household-definition-thornton,LANDLORD_EDUCATION,0877290,"Thornton City Code § 18-286(a) (Group Home)",READ,NEEDS_REVIEW,,2026-12-04,,"Read 2026-12-04 in the 2025 Development Code (Ord. No. 3742). A group home provides temporary or permanent housing and professional care or services to between four and eight persons not related to the owner or operator, in listed protected groups."

### edu-registered-offenders-thornton: MINOR ("say the same" overstates: 18-286(b) counts any individual, 38-972(d)(3) only adults)

Source, T.C.C. 18-286(b): "A Group Home shall not include more than one individual who is required to register as a sex offender under the provisions of the Colorado Revised Statutes". Source, 38-972(d)(3): "more than one adult who is required to register as a sex offender with the Thornton Police Department".

Replace:
> The city's zoning rules for group homes say the same: a group home may not include more than one individual
with:
> The city's zoning rules for group homes set a similar limit, not only for adults: a group home may not include more than one individual

### edu-accessory-dwelling-thornton: MINOR (the title still names only owner occupancy; the notes' "OPEN" line is stale)

After round 1, the state rule also controls over the district list and the parking requirement. The title still presents owner occupancy as the only city rule the state law limits. The notes still list the subject-jurisdiction facts as "OPEN for the check rounds". Two rounds have found nothing on disk to settle them, and the row's "appears to be one" is the cautious course.

Replace:
> The City's Owner-Occupancy Rule and the State Law That Limits It
with:
> The City's Rules, Including Owner Occupancy, and the State Law That Limits Them

Replace:
> OPEN for the check rounds: confirm both facts from official text if reachable without asking an office.
with:
> Rounds 1 and 2 found nothing on disk to settle either fact (the Development Code names DRCOG only for a regional trail plan); 'appears to be one' kept.

### edu-boarding-rooming-house-thornton: MINOR (stale notes)

The notes still say long-term room leases are "stated as unclear on the words". Since round 1 the row leaves the question for the courts.

Replace:
> is stated as unclear on the words, with the cautious course
with:
> is stated as for the courts, with the cautious course

### edu-lodging-tax-thornton: OK

26-466 (7 percent; in lieu of sales tax; rooms only; marketplace facilitators are retailers), 26-467 (permanent resident; written agreement before occupancy; at least 30 consecutive days during the calendar year or preceding year), 26-468(a) to (c), 26-389(12) and 26-391(b) match. The 18-46(c)(4)c and 18-352(k) sentences match the 2025 text.
