# Independent check, round 3 (SOP rule 80, the last): 7 Thornton rows redrafted or added against the 2025 Development Code, 2026-12-04

Checker: a fresh agent that drafted none of the rows and ran neither round 1 nor round 2. Read only: no CSV edits, nothing fetched. Sources, all from disk:
- 2025 Development Code (Ord. No. 3742, effective September 1, 2025), `~/local-corpus-build/CO/thornton/devcode-2026-12-04/development-code.txt`, sections printed with `tools/devsec.py`. Read whole: 18-18; 18-19; 18-42; 18-46; 18-162; 18-167; 18-271; 18-272; 18-273; 18-286; 18-333; 18-339; 18-352; 18-648 (with Tables 18-648.1 to 18-648.4 and 18-648(f), (g)); 18-650 (Table 18-650.1, ADU and lodging rows); 18-803 to 18-805 (nonconforming site elements); 18-831(ff); 18-839(v); 18-840(e) (Manufactured home). Use-table cells placed with `pdftotext -layout` against the PDF: Table 18-334.1 (pp. 274, 275, "blank" printed in empty cells), Table 18-168.5 (p. 177) and Table 18-168.7 (p. 179; Dwelling, 1 Unit Detached counted to 22 cells: 7 filled, 15 Blank). Text searches for "guest room", "lodging room", "nonconformit", definition headings.
- City Code (Municode, Supp. No. 65), `code-2026-12-03/derived/columns.txt` with `tools/sec.py`: 1-8; 1-13 to 1-16; 1-18; 26-466 to 26-468; 38-972; the printed 2011 18-901 "Family".
- 2026 C.R.S. (`~/local-corpus-build/CO/_state/statutes/`): 29-20-111 (whole); 29-35-402 (definitions (5), (18), (19), (20), (21)); 29-35-403 (whole); 24-32-3302(10), (20), (24), (25).
- The 12 VERIFIED Thornton rows (titles; `edu-vehicles-parking-thornton` read whole); the decision log's "Thornton: 2025 Development Code, held rows redrafted", "Thornton redrafted rows: round 1" and "round 2"; rounds 1 and 2's reports; the 52 citation rows for the 7 rows; parent row `edu-accessory-dwelling-unit-co`.
- The ADU row was read after the coordinator's repair of its CSV quoting (title now quoted; the file parses at 20 columns in every row). The shifted fields seen at first are not a finding.

**Result: 0 serious and 6 minor findings in 5 rows (5 bodyText replacements, 5 row-notes replacements, 1 citation-note replacement, 2 citation rows added); 2 rows OK (`edu-lodging-tax-thornton`, `edu-boarding-rooming-house-thornton`).**

- **Rounds 1 and 2's fixes hold** and are applied word for word; none adds an error:
  - ADU: 403(1), (2)(a), (2)(b), (3)(a), (b), (4) paraphrased correctly; title reads as round 2 gave it.
  - Boarding house: 18-162(b)(5), (7), 18-839(v) quoted exactly; "for the courts" with the cautious course; 18-167(a)(7) districts sentence matches.
  - Short-term rental: 18-46(e)(3)c.1 to 4 (cured notices; no renewal after an uncured suspension) and (g)(1)b (no operating until a hearing and reinstatement) match; 18-333(7) sentence matches.
  - Yard parking: Category 1 now includes Manufactured Home and Manufactured Home Park (Table 18-648.1); the administrative adjustment, Table 18-648.3's ER row and the second-access condition match; "follow both" ties to 38-421 and 38-430 in the verified vehicles row.
  - Household: 18-286(a)'s four-to-eight residents matches. Offenders: 18-286(b) "individual" against 38-972(d)(3) "adult" matches.
- **Quotes** machine-checked against the saved texts, all matching: 18-272(a); 18-162(b)(5), (7); 18-339(l), (n)(1)c; 18-648(b)(3)a.1; 18-831(ff); 38-972(d)(2), (d)(3).
- **Use-table columns** re-placed independently: Short-Term Rental P in RE, RL, RM, ER, AG, SFD-L and S in MH-L, RH, MU, TOD; Accessory Dwelling Unit P in RE, RL, RM, RH, AG, SFD-L; Boarding / Rooming House S in RH, MU, TOD only; Dwelling, 1 Unit Detached P in RE, RL, RM, ER, AG, SFD-L and L in TOD. All as the rows say.
- **Penalties:** 18-352(b) and 26-468(c) name 1-8(a); 38-972 sets none, so 1-8(c) gives 1-8(b); 18-19(b), (c), 18-42(c), 1-15(a)(3), 1-16(d), 1-18(a) and 1-13(b)(3) match. 1-13(b) doesn't list 18-648 (it lists 38-421 at (12), as the verified vehicles row says). The "for the courts" sentences on 1-8(b) and on 18-648 stand.
- **City rules against the state rule on the same subject:**
  - ADU: owner occupancy, districts and parking stated. The size cap allows at least 1,000 square feet, which isn't restrictive under 402(18)(b). The capacity check is allowed by 403(3)(m) and the STR rule for an ADU lot by 403(3)(g). Not yet stated: 18-339(m)'s ban on manufactured homes as ADUs. The city's definition takes in factory-built homes built to state codes (18-840(e)(3)), and the state bars more restrictive standards for such ADUs (402(18)(f), 403(2)(c)) while letting a local definition exclude "other dwelling unit types such as" motor homes and RVs (403(3)(l)). Minor finding below.
  - Household: 29-20-111(3), (4) stated as read. Boarding house: 29-20-111(3) correctly said not to address room leases.
  - Offenders, yard parking, short-term rental: no state rule on the same subject that the city rule crosses. Lodgings tax: a home rule city tax, separate from the state's.
- **No contradiction with the 12 VERIFIED rows.** No row says local law overrides state law. No title or bodyText carries research notes, process words, rule numbers or row ids ("the library's subletting clause" points to a lease clause, as accepted in rounds 1 and 2). Every source a bodyText cites has a citation row, except those the fixes below add.

## FINDINGS

### edu-accessory-dwelling-thornton: MINOR (the manufactured-home ban isn't checked against the state's bar on stricter standards for factory-built ADUs)

Source, T.C.C. 18-339(m): "Manufactured homes, campers, camper buses, travel trailers and recreational vehicles are prohibited as Accessory Dwelling Units." Source, 18-840(e): a manufactured home is a preconstructed unit that "(3) Is constructed in compliance with the federal act, factory-built residential requirements, including those for multi-unit dwelling structures, or mobile home standards".

Source, C.R.S. 29-35-403(2)(c): a subject jurisdiction shall not "Apply a restrictive design or dimension standard to an accessory dwelling unit." 402(18)(f): a restrictive standard includes one that "Applies more restrictive aesthetic design or dimensional standards to accessory dwelling units that are factory-built residential structures, as defined in section 24-32-3302 (10), than other accessory dwelling units." 24-32-3302(10): a factory-built residential structure is a manufactured home built to the state board's codes for a permanent foundation, not a federal-standard manufactured home or a mobile home. 403(3)(l): nothing prevents "Defining accessory dwelling unit in local law as including or excluding other dwelling unit types such as a 'motor home' ... a 'multipurpose trailer' ... and a 'recreational vehicle'".

The row states the city's ban flatly, in a row whose state law section otherwise names each city rule the state may limit. The state's words cut both ways. (18)(f) protects state-code factory-built ADUs from stricter standards. (3)(l)'s "such as" list lets a local definition exclude other dwelling types, but it doesn't name manufactured homes. Whether the city may bar a state-code factory-built home as an ADU is for the courts. Rated minor: the state text doesn't plainly bar a ban, and the row doesn't tell anyone a modular ADU is barred everywhere. But a landlord thinking about a modular ADU needs the doubt and the cautious course.

Replace:
> a manufactured home, camper, travel trailer or recreational vehicle can't be one;
with:
> a manufactured home (which the city defines to include a factory-built home built to the state's codes), camper, travel trailer or recreational vehicle can't be one;

Replace:
> (C.R.S. 29-35-403(1), (2)(a), (3)(a), (b)).
with:
> (C.R.S. 29-35-403(1), (2)(a), (3)(a), (b)). It also bars applying a restrictive design or dimension standard to an accessory dwelling unit, including stricter design or dimensional standards for a factory-built home built to the state's codes than for other accessory dwelling units, while letting a local government define accessory dwelling units to include or exclude other dwelling types such as motor homes and recreational vehicles (C.R.S. 29-35-402(18)(f), 403(2)(c), (3)(l)). Whether that lets the city bar a factory-built home as an accessory dwelling unit is for the courts; if you plan one, get the city's written approval before buying or placing it.

Replace:
> 403(3)(c) size: the greater-of cap is not a restrictive standard on its face; left to the state entry.
with:
> 403(3)(c) size: the greater-of cap is not a restrictive standard on its face; left to the state entry. 18-339(m) (no manufactured homes as ADUs; 18-840(e)(3) includes factory-built residential requirements) against 402(18)(f), 403(2)(c) and 403(3)(l) (a 'such as' list naming motor homes, multipurpose trailers and RVs, not manufactured homes): stated as for the courts with the cautious course (round 3); C.R.S. 24-32-3302(10), (20) read (factory-built residential structure: state-code, permanent foundation, excluding federal-standard homes and mobile homes).

In `citations-local-CO.csv`, add:
> edu-accessory-dwelling-thornton,LANDLORD_EDUCATION,0877290,"C.R.S. 29-35-402(18)(f), 29-35-403(2)(c), (3)(l); C.R.S. 24-32-3302(10)",READ,NEEDS_REVIEW,,2026-12-04,,"Read 2026-12-04 in the 2026 C.R.S. titles 29 and 24 (state corpus). No restrictive design or dimension standard for an ADU (403(2)(c)), including stricter aesthetic design or dimensional standards for ADUs that are factory-built residential structures than for other ADUs (402(18)(f)); a local definition may include or exclude other dwelling unit types such as motor homes, multipurpose trailers and RVs (403(3)(l)); factory-built residential structure: a manufactured home built to the state board's codes for a permanent foundation, excluding federal-standard homes and mobile homes (24-32-3302(10)). Thornton 18-339(m) and 18-840(e) read with them; the fit is for the courts."

### edu-yard-parking-rv-living-thornton: MINOR (the nonconforming-parking exception is left out; stale citation note)

Source, T.C.C. 18-803: a nonconforming site element includes any "parking, loading, driveway ... that was legally established but no longer complies with the dimensional, design, locational or other standards applied to site elements in this chapter." 18-805: "Nonconforming site elements shall be allowed to remain in place until an applicable compliance scenario, per Table 18-452.1, ... or Table 18-625.3 is triggered." 18-804: "As a part of redevelopment, nonconforming site elements ... shall be brought into compliance". 18-648(d)(2) (Eastlake): "Existing vehicle parking and access not meeting the standards of Section 18-648 shall be permitted to continue, subject to redevelopment standards for driveways per Section 18-653 or Article XII Nonconformities."

The Category 1 bullet says outdoor parking is allowed "only" on a driveway or pad, with no word on a legally established older parking area. Many older rental lots have one, so the exception matters to landlords. The citation row for 18-648 still lists Category 1 without the manufactured-home uses that round 2 added to the bodyText.

Replace:
> Parking on the lawn or other yard areas isn't allowed.
with:
> Parking on the lawn or other yard areas isn't allowed. A parking area or driveway that was legally established but no longer meets these location rules may stay until a redevelopment of the property that the code lists requires it to be brought into compliance (sections 18-803 to 18-805; in the Eastlake districts, section 18-648(d)(2)).

Replace:
> (g) not stated.
with:
> (g) not stated. 18-803 to 18-805 (legally established nonconforming parking and driveways remain until a redevelopment compliance scenario is triggered) and 18-648(d)(2) (Eastlake existing parking continues) stated (round 3).

In `citations-local-CO.csv`, in `notes`, replace:
> (driveway or parking pad only for detached, duplex, 2-unit attached, ADU, B&B, boarding house;
with:
> (driveway or parking pad only for detached, duplex, 2-unit attached, ADU, B&B, boarding house, manufactured home, manufactured home park;

In `citations-local-CO.csv`, add:
> edu-yard-parking-rv-living-thornton,LANDLORD_EDUCATION,0877290,"Thornton City Code §§ 18-803 to 18-805 (nonconforming site elements)",READ,NEEDS_REVIEW,,2026-12-04,,"Read 2026-12-04 in the 2025 Development Code (Ord. No. 3742). Nonconforming site elements include legally established parking and driveways that no longer meet the chapter's locational or other standards (18-803); brought into compliance as part of redevelopment per the listed tables (18-804); allowed to remain until a compliance scenario is triggered (18-805)."

### edu-short-term-rental-thornton: MINOR (the immediate-suspension ground is narrowed; notes don't record the check rounds' changes)

Source, T.C.C. 18-46(g)(1)a: suspension without a hearing where it "is immediately necessary for the protection of the public health, safety, or welfare".

"Where public safety requires it" states the ground narrower than the section. The notes still describe only the drafter's changes, not rounds 1 and 2's.

Replace:
> without a hearing where public safety requires it,
with:
> without a hearing where that is immediately necessary to protect public health, safety or welfare,

Replace:
> the use table now limits districts.
with:
> the use table now limits districts. Check rounds 2026-12-04: districts outside Table 18-334.1 (18-333(7), round 1); renewal counts only cured notices, and no renewal after a suspension for an uncured violation (18-46(e)(3)c, round 2); no renting after an immediate suspension until a hearing reinstates the license (18-46(g)(1)b, round 2); the immediate-suspension ground is public health, safety or welfare (18-46(g)(1)a, round 3).

### edu-household-definition-thornton: MINOR (the pointer says room-by-room rentals are limited; the boarding house row leaves long-term room leases for the courts)

Since round 1, the boarding house row says that whether long-term leases of separate rooms can make a home a boarding or rooming house "is for the courts", and that such leases "look more like a residential use". The household row's closing sentence still says city rules "still limit" renting rooms separately, which states the doubtful reading as settled.

Replace:
> Some other city rules still limit particular households: renting rooms separately to different occupants (see the entry on boarding and rooming houses),
with:
> Some other city rules still bear on particular households: renting rooms separately to different occupants can raise the boarding and rooming house rules (see the entry on boarding and rooming houses),

Replace:
> Parent permitted-occupants (lease clause); no flag.
with:
> Parent permitted-occupants (lease clause); no flag. The pointer to the boarding house entry says separate room rentals 'can raise' its rules, matching that row's 'for the courts' on long-term room leases (round 3).

### edu-registered-offenders-thornton: MINOR (stale notes)

The notes still say only that the 18-286(b) sentence "reaches only group homes". They don't record round 2's change, which says 18-286(b) counts any individual while 38-972(d)(3) counts only adults.

Replace:
> so the repeat reaches only group homes.
with:
> so the repeat reaches only group homes. Round 2: the row says the group home limit is similar but not only for adults (18-286(b) 'individual', 38-972(d)(3) 'adult').

### edu-lodging-tax-thornton: OK

26-466 (levy, 7 percent, in lieu of sales tax, rooms only, marketplace facilitators), 26-467 (permanent resident, written agreement before occupancy, at least 30 consecutive days during the calendar year or preceding year) and 26-468(a) to (c) (26-393 assessment, 10 percent addition plus interest, 1-8(a)) match. The 18-46(c)(4)c and 18-352(k) sentences match the 2025 text. Notes current.

### edu-boarding-rooming-house-thornton: OK

18-272(a) to (c), 18-273(a), Table 18-168.5 (S in RH, MU, TOD), 18-167(a)(4), (7), 18-162(b)(5), (7), 18-839(v) and Table 18-650.1 ("1/guest room or bed") match. "Guest room" is undefined (Article XIII searched). The penalty paragraph matches 18-19, 18-42(c), 1-13(b)(3) and 1-8. Notes current after round 2.

## Five high-stakes rules for the spot-check

1. Short-term rentals only at the licensee's primary residence, by the individual holding fee title, so a tenant can't host: T.C.C. 18-352(a), (b), (j); 18-46(c)(1), (3).
2. The state ADU law over the city's owner-occupancy, district and parking rules: C.R.S. 29-35-403(1), (2)(a), (2)(b), (3)(a), (b), (4), 402(21)(a); T.C.C. 18-339(l), (n)(1)c, Tables 18-334.1, 18-168.7, 18-650.1.
3. The lodgings tax exemption needing a written agreement before occupancy for at least 30 consecutive days: T.C.C. 26-467, with 26-466 and 26-391(b).
4. Knowingly renting to a sexually violent predator within 1,000 feet, and one adult registrant per dwelling unit or group home: T.C.C. 38-972(c), (d)(1) to (3), (e)(2), (f).
5. The boarding or rooming house definition and districts, against the lodging and residential use categories: T.C.C. 18-272(a), Table 18-168.5, 18-162(b)(5), (7), 18-167(a)(7).
