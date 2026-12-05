# Independent check, round 3 (SOP rule 80, the last): 18 Broomfield rows, 2026-12-05

Checker: a fresh agent that drafted none of the rows and did neither round 1 nor round 2. Read only: no CSV edits, nothing fetched, no git. Sources, all from disk:
- Municipal Code publication PDF (Supp. No. 54, through Ord. No. 2304), `~/local-corpus-build/CO/broomfield/code-2026-12-03/`, through `derived/reading-order.txt` (printed section by section with my own scratch printer, `python3 -I`, path as argument) and `derived/layout-all.txt` (columns read in place). Read whole for this round: 1-12-020; 1-13-020, 1-13-030 (every listed provision, (A) to (Q)), 1-13-060(A); 3-38-090, 3-38-100; 5-39-120; 6-24-010 (where the "Failure to comply" sentence sits: it closes (B), after (B)(9), as round 1 read), 6-24-050, 6-28-010, 6-52-010; 8-02 (no penalty section of its own); 8-04-020, 025, 026, 027, 028, 060, 160; 8-16-150 to 8-16-210; 8-17-040; 8-20-010 to 8-20-070 (no penalty section of its own); 8-50-010; 9-34-020; 9-36-010 to 9-36-090 and schedule 9-36A (no penalty section of their own); 9-49-060; 9-56-050; 9-84-010; 10-12-110; 12-04-030; 12-32-010; 15-03-020, 15-03-030, 15-03-150(D) (on layout p. 652's right column: "Any person who violates a provision of this code ... shall be subject to penalties as prescribed in chapter 1-12"); 17-04-100 (dwelling unit, maximum occupancy) and 17-04-130's editor's note; 17-32-160 (whole, incl. (D) and (F)); 17-50-050 to 17-50-070.
- Ordinance No. 2310: `~/local-corpus-build/CO/broomfield/municode-chrome-2026-12-05/O-2310-transcript.txt` and README.txt.
- 2026 C.R.S. (`~/local-corpus-build/CO/_state/statutes/`): 6-1-737(4), (4.5); 29-20-111 (whole); 29-35-402 (whole), 29-35-403 (whole); 31-15-401(1)(c).
- Rounds 1 and 2 (`check-broomfield-2026-12-05-r1.md`, `-r2.md`), the decision log's four Broomfield sections, the VERIFIED Arvada and Wheat Ridge ADU rows (size wording compared), the 73 Broomfield citation lines.
- **Quote check:** my own script (`python3 -I`, paths as arguments) pulled every double-quoted passage of 8 or more characters from the 18 bodies (40) and searched them, normalized for whitespace, hyphens, curly quotes and the transcript's `**`/`[deleted: ...]` marks, in the reading-order text, the layout text and my own two-column split of it, the 2310 transcript and C.R.S. titles 6, 29 and 31: 40 of 40 found. Planted near misses "liable for all charges and fees associated" and "shall be no larger than 60% of the principal" were reported missing (a third plant, "fees for waste services and the charge for city utility", was found, correctly: it is the Supp. 54 text of 8-04-028(B)). The one code quotation in my replacements ('Does not allow for accessory dwelling unit sizes between five hundred and seven hundred fifty square feet', 29-35-402(18)(b)) was found; a planted "between five hundred and eight hundred" was not. Every old text below was checked by script to occur exactly once in its field.

**Result: 1 serious and 3 minor findings in 4 rows (4 body replacements in 3 rows, 2 notes replacements), 1 minor finding on a stale notes line in 17 rows, plus citation edits (3 replacements, 1 new row). Counts by row (bodies): OK 15 / MINOR 2 (vehicles, nuisance) / SERIOUS 1 (accessory dwelling); the trash row's finding is notes only.**

- **Round 2's fixes** (10 edits) are in place as written and read correctly: trash (B) sentence and notes; pets narrowed to "these animal rules" (6-52-010(A) puts only chs. 6-20 and 6-32 under jail); nuisance names 9-84-010 (Title 9 default: "no definite fine or penalty ... punished as provided in chapter 1-12"; ch. 9-34 and 9-36 have no penalty of their own); sex offender names 9-56-050 ("fine or imprisonment or both in accordance with ... section 1-12-20"); the four citation notes.
- **Penalty sentences, each against its own section again:** 6-52-010(B) fine only (pets; the chicken pointer "for the courts" correctly kept); 8-50-010 $500, fine only, "Except where a different penalty is specifically prescribed" (solid fuel, weeds, smoking, junk vehicles; 8-02, 8-08 and 8-20 have no penalty of their own); 8-17-040 to 1-12 (property nuisances); 8-04-160's non-waiver proviso against 8-50-010, "for the courts" (trash; sound); 1-12-020 (A), (B) quoted rightly in every row that gives it; 9-84-010 and 9-56-050 as above; 12-32-010 (misdemeanor under 1-12 "Except where a different penalty is specifically prescribed", so 12-04-030(H)'s own $250/$500/$750 governs snow and 12-08-030's governs encroachments, as the rows say); 17-50-050 (A) violation exists, (B) order served on "the owner, general agent, lessee, or tenant", (C) ten days, and 17-50-070 to 1-12 (vehicles, sex offender, occupancy, ADU rows all state the three conditions); 5-39-120 "willfully fails" (STR); 3-38-090 and 3-38-100 (lodging); 15-03-150(D), which 15-03-030(B) applies to the two Uniform codes but not the fire code (housing); 10-12-110 "in addition to the remedies stated above" (oversized vehicles); 9-19-040(A) "a fine not to exceed $100.00 ... pursuant to the administrative process" (smoking). 1-13-030 lists each provision the rows tie to administrative citations ((E) 6-28-010, (F) 8-08, (G) 8-20, (L) 10-12, (M) 12-04, (N) 12-08, (P) 17-32-080, (H) 9-19), and two more the rows leave out (findings 2 and 3).
- **Trash row against Ord. No. 2310** (round 2's "For round 3" item): the "Unpaid fees" bullet matches (B) as 2310 sets it out ("The fees for opting out of residential refuse collection services and the charge for city utility services are hereby declared to be parts of one debt ... except that water service shall not be disconnected for non-payment of the residential refuse collection minimum service fees nor shall a lien be put upon the property"); 8-04-026(B), (D), (E), the per-unit fee, owner liability, designated recipient and billing match the transcript; 8-04-020(A)-(C), 025(A)-(B), 027, 060 and 120 match the code. C.R.S. 6-1-737(4)(f) and 31-15-401(1)(c) read as stated; the state paragraph keeps 38-12-506's exception and its conditions. The README is corrected; the decision log is not (finding 4).
- **Sex offender and occupancy rows:** C.R.S. 29-20-111(3), (4) ("A local government shall not limit the number of people who may live together in a single dwelling based on familial relationship"; "city and county" included) read; "for the courts" with the cautious course is right; 17-04-100's occupancy caps (OWTS, building and fire codes, Ord. No. 2241, 11-12-2024) match (3)(a), and 17-04-130 (Family) was repealed by the same ordinance.
- **ADU subject-jurisdiction statement:** 402(16) ("Municipality" includes a "city and county") and 402(21)(a) (population 1,000 or more "as reported by the state demography office", within a metropolitan planning organization) are stated rightly, and "appears to be one" matches the VERIFIED rows. The size statement is the one problem (finding 1).
- **No title names the place; no research or process words, rule numbers or row ids in any title or body** (script scan plus reading). Every row is inactive, ADDS, LANDLORD_EDUCATION, jurisdiction 0809280, states CO. No row says a local rule makes a state row untrue; the fair housing, smoking, ADU, trash and occupancy rows say state law still controls where it applies. No local offense is called identical to a state one.

## FINDINGS

### 1. edu-accessory-dwelling-broomfield: SERIOUS (a question for the courts stated as settled, and the state law's own exception, 29-35-403(3)(c), left out)

Source, C.R.S. 29-35-402(18): "'Restrictive design or dimension standard' means a standard in a local law that: ... (b) Does not allow for accessory dwelling unit sizes between five hundred and seven hundred fifty square feet". 29-35-403(2)(c): a subject jurisdiction shall not "Apply a restrictive design or dimension standard to an accessory dwelling unit". 29-35-403(3): "Nothing in this section prevents a subject jurisdiction or other local government from: ... (c) Allowing the construction or conversion of an accessory dwelling unit that is smaller than five hundred square feet or greater than eight hundred square feet, or restricting the size of an accessory dwelling unit so that it is no larger than the size of the principal dwelling unit on the same lot as the accessory dwelling unit".

Source, B.M.C. 17-32-160(D): "The square footage of the accessory dwelling unit shall be no larger than 50% of the principal dwelling unit footprint or 800 square feet, whichever is less.; provided, that, in all cases, an accessory dwelling until [sic] may be up to 500 square feet in size regardless of the size of the principal dwelling unit."

The row says flatly that "the city's half-footprint limit can't be relied on to the extent it would keep a unit of 500 to 750 square feet from being allowed". Two problems. First, 403(3)(c) lets a local government cap a unit at the size of the main home, so on a lot whose main home is under 750 square feet the state law doesn't guarantee 750; the row leaves that exception out. Second, whether a cap that allows 500 to 750 square feet behind a larger home but not behind a smaller one is a standard that "Does not allow for" those sizes (read on its face or lot by lot) is a question the statute doesn't settle; the VERIFIED Arvada row states the same question for its 40 percent and floor-area limits as "for the courts", with (3)(c). A landlord who builds a 700 square foot unit behind a home with a 1,000 square foot footprint on the strength of this row risks a zoning violation that becomes a misdemeanor after an order and ten days (17-50-050, 17-50-070). Rated serious, as the rounds rate a dropped exception that changes what the landlord would do.

Replace (edu-accessory-dwelling-broomfield, bodyText):
> it also may not apply a dimension standard that doesn't allow units between 500 and 750 square feet (C.R.S. 29-35-403(2)(b), (2)(c), (3)(g), 29-35-402(18)(b)).

with:
> it also may not apply a dimension standard that doesn't allow units between 500 and 750 square feet, though it may limit a unit to the size of the main home (C.R.S. 29-35-403(2)(b), (2)(c), (3)(c), (3)(g), 29-35-402(18)(b)).

Replace (edu-accessory-dwelling-broomfield, bodyText):
> Where the state law applies, the city's half-footprint limit can't be relied on to the extent it would keep a unit of 500 to 750 square feet from being allowed (see Colorado's entry on accessory dwelling units).

with:
> Where the state law applies, whether the city's half-footprint limit is a standard that doesn't allow units between 500 and 750 square feet, where it would keep a unit of that size that is no larger than the main home from being allowed, is for the courts; the cautious course is to stay within the city's limit unless the city approves a larger unit in writing (see Colorado's entry on accessory dwelling units).

Replace (edu-accessory-dwelling-broomfield, notes):
> 17-32-160(D)'s half-footprint cap can bar sizes between 500 and 750 square feet, so the state bar is stated (as Arvada's round 1 finding 4);

with:
> 17-32-160(D)'s half-footprint cap can bar sizes between 500 and 750 square feet, so the state bar is stated (as Arvada's round 1 finding 4); round 3 (checker, 2026-12-05): 403(3)(c) lets a local government limit a unit to the size of the main home, and whether a cap that allows 500 to 750 square feet on some lots but not others is a 'standard' that 'Does not allow for accessory dwelling unit sizes between five hundred and seven hundred fifty square feet' is for the courts, as in the VERIFIED Arvada row; the flat statement replaced, with (3)(c) and the cautious course;

Replace (citations-local-CO.csv, `edu-accessory-dwelling-broomfield` the C.R.S. 29-35-402/403 line, citation):
> C.R.S. 29-35-402(16), (18)(b), (21), 29-35-403(1), (2)(b), (2)(c), (3)(g)

with:
> C.R.S. 29-35-402(16), (18)(b), (21), 29-35-403(1), (2)(b), (2)(c), (3)(c), (3)(g)

Replace (citations-local-CO.csv, `edu-accessory-dwelling-broomfield` the C.R.S. 29-35-402/403 line, notes):
> local short-term rental rules allowed.

with:
> local short-term rental rules allowed; no standard barring sizes of 500 to 750 square feet, though a unit may be limited to the main home's size ((3)(c), round 3).

### 2. edu-vehicles-parking-broomfield: MINOR (storage containers are also open to administrative citation)

Source, B.M.C. 1-13-030: "(Q) Violations of 17-34-070 - Storage containers." The row's penalty paragraph names administrative citations for junk vehicles ((G)), oversized vehicles ((L)) and parking surfaces ((P)), but not storage containers, which the row also states.

Replace (edu-vehicles-parking-broomfield, bodyText):
> Junk vehicle, oversized vehicle and parking surface violations may also bring an administrative citation

with:
> Junk vehicle, oversized vehicle, parking surface and storage container violations may also bring an administrative citation

Replace (citations-local-CO.csv, `edu-vehicles-parking-broomfield` the §§ 1-13-020(C), 1-13-030, 1-13-060(A) line, notes):
> Read whole 2026-12-05 (Ord. No. 2271, 8-26-2025).

with:
> Read whole 2026-12-05 (Ord. No. 2271, 8-26-2025). 1-13-030(G), (L), (P), (Q) list ch. 8-20, ch. 10-12, 17-32-080 and 17-34-070 (round 3).

### 3. edu-nuisance-broomfield: MINOR (graffiti is also open to administrative citation)

Source, B.M.C. 1-13-030: "(I) Violations of chapter 9-49-060 - Removal of graffiti"; 1-13-020(C) (for real property the responsible party "may also include ... the owner, occupant, lessor or tenant"); 1-13-060(A) ("up to a $1,000.00 fine"). The row gives the graffiti fines but not the civil route, which can reach the owner as well as the tenant. The other Broomfield rows state it wherever 1-13-030 lists the rule.

Replace (edu-nuisance-broomfield, bodyText):
> each violation is punishable by a fine of up to $250 for a first, $500 for a second and $750 after that, each day a separate offense (section 9-49-060).

with:
> each violation is punishable by a fine of up to $250 for a first, $500 for a second and $750 after that, each day a separate offense (section 9-49-060); the city may also issue an administrative citation for it, with a civil penalty of up to $1,000, to the owner, occupant, lessor or tenant (sections 1-13-020(C), 1-13-030, 1-13-060(A)).

In `citations-local-CO.csv`, add:
```
edu-nuisance-broomfield,LANDLORD_EDUCATION,0809280,"Broomfield Municipal Code §§ 1-13-020(C), 1-13-030, 1-13-060(A) (administrative citations)",READ,NEEDS_REVIEW,,2026-12-05,,"Read whole 2026-12-05 (Ord. No. 2271, 8-26-2025). 1-13-030(I) lists 9-49-060 (graffiti) (round 3)."
```

### 4. edu-trash-removal-broomfield: MINOR (a notes sentence round 2 left stale; the decision log's "(B) unchanged" not corrected)

The notes still say 8-04-028(B)'s bar is "now stated, with the ordinary fee for the courts", which round 2 dropped from the body. The body itself is right.

Replace (edu-trash-removal-broomfield, notes):
> now stated, with the ordinary fee for the courts;

with:
> now stated (round 2 dropped the 'for the courts' on the ordinary fee: as set out in Ord. No. 2310, the one-debt clause names only the opt-out fee);

Not a row: the decision log's "Broomfield: later ordinances read in Chrome" section (line 3095) still reads "8-04-028(B) unchanged (one debt with the utility charges; no water shutoff or lien for the minimum service fees)", though the round 2 section says it was corrected. Claude Code's own record; suggested wording: "8-04-028(B) shows no change marked, but is set out with 'The fees for opting out of residential refuse collection services' where Supp. 54 reads 'The fees for waste services' (see round 2 below); no water shutoff or lien for the minimum service fees". (The README is already corrected.)

### 5. Notes in 17 rows: MINOR (stale "not checked" line)

Every Broomfield row but the trash row ends its basis with "Ordinances after Ord. No. 2304 not checked." Municode's adopted-not-yet-codified list was read on 2026-12-05 (README.txt; decision log, "later ordinances read in Chrome"). The same replacement in each:

Replace (edu-short-term-rental-broomfield, notes):
> Ordinances after Ord. No. 2304 not checked.

with:
> Ordinances after Ord. No. 2304: Municode's adopted-not-yet-codified list (eight ordinances) read in Taylor's Chrome 2026-12-05 (municode-chrome-2026-12-05/README.txt); No. 2310 changes only the trash row, No. 2308 (water rates) changes no row, and the other six were read by title only.

Replace (edu-lodging-tax-broomfield, notes):
> Ordinances after Ord. No. 2304 not checked.

with:
> Ordinances after Ord. No. 2304: Municode's adopted-not-yet-codified list (eight ordinances) read in Taylor's Chrome 2026-12-05 (municode-chrome-2026-12-05/README.txt); No. 2310 changes only the trash row, No. 2308 (water rates) changes no row, and the other six were read by title only.

Replace (edu-housing-code-broomfield, notes):
> Ordinances after Ord. No. 2304 not checked.

with:
> Ordinances after Ord. No. 2304: Municode's adopted-not-yet-codified list (eight ordinances) read in Taylor's Chrome 2026-12-05 (municode-chrome-2026-12-05/README.txt); No. 2310 changes only the trash row, No. 2308 (water rates) changes no row, and the other six were read by title only.

Replace (edu-solid-fuel-rental-heat-broomfield, notes):
> Ordinances after Ord. No. 2304 not checked.

with:
> Ordinances after Ord. No. 2304: Municode's adopted-not-yet-codified list (eight ordinances) read in Taylor's Chrome 2026-12-05 (municode-chrome-2026-12-05/README.txt); No. 2310 changes only the trash row, No. 2308 (water rates) changes no row, and the other six were read by title only.

Replace (edu-water-sewer-owner-liable-broomfield, notes):
> Ordinances after Ord. No. 2304 not checked.

with:
> Ordinances after Ord. No. 2304: Municode's adopted-not-yet-codified list (eight ordinances) read in Taylor's Chrome 2026-12-05 (municode-chrome-2026-12-05/README.txt); No. 2310 changes only the trash row, No. 2308 (water rates) changes no row, and the other six were read by title only.

Replace (edu-weeds-rubbish-broomfield, notes):
> Ordinances after Ord. No. 2304 not checked.

with:
> Ordinances after Ord. No. 2304: Municode's adopted-not-yet-codified list (eight ordinances) read in Taylor's Chrome 2026-12-05 (municode-chrome-2026-12-05/README.txt); No. 2310 changes only the trash row, No. 2308 (water rates) changes no row, and the other six were read by title only.

Replace (edu-nuisance-broomfield, notes):
> Ordinances after Ord. No. 2304 not checked.

with:
> Ordinances after Ord. No. 2304: Municode's adopted-not-yet-codified list (eight ordinances) read in Taylor's Chrome 2026-12-05 (municode-chrome-2026-12-05/README.txt); No. 2310 changes only the trash row, No. 2308 (water rates) changes no row, and the other six were read by title only.

Replace (edu-vehicles-parking-broomfield, notes):
> Ordinances after Ord. No. 2304 not checked.

with:
> Ordinances after Ord. No. 2304: Municode's adopted-not-yet-codified list (eight ordinances) read in Taylor's Chrome 2026-12-05 (municode-chrome-2026-12-05/README.txt); No. 2310 changes only the trash row, No. 2308 (water rates) changes no row, and the other six were read by title only.

Replace (edu-private-property-towing-broomfield, notes):
> Ordinances after Ord. No. 2304 not checked.

with:
> Ordinances after Ord. No. 2304: Municode's adopted-not-yet-codified list (eight ordinances) read in Taylor's Chrome 2026-12-05 (municode-chrome-2026-12-05/README.txt); No. 2310 changes only the trash row, No. 2308 (water rates) changes no row, and the other six were read by title only.

Replace (edu-sidewalk-snow-broomfield, notes):
> Ordinances after Ord. No. 2304 not checked.

with:
> Ordinances after Ord. No. 2304: Municode's adopted-not-yet-codified list (eight ordinances) read in Taylor's Chrome 2026-12-05 (municode-chrome-2026-12-05/README.txt); No. 2310 changes only the trash row, No. 2308 (water rates) changes no row, and the other six were read by title only.

Replace (edu-sidewalk-repair-broomfield, notes):
> Ordinances after Ord. No. 2304 not checked.

with:
> Ordinances after Ord. No. 2304: Municode's adopted-not-yet-codified list (eight ordinances) read in Taylor's Chrome 2026-12-05 (municode-chrome-2026-12-05/README.txt); No. 2310 changes only the trash row, No. 2308 (water rates) changes no row, and the other six were read by title only.

Replace (edu-housing-discrimination-broomfield, notes):
> Ordinances after Ord. No. 2304 not checked.

with:
> Ordinances after Ord. No. 2304: Municode's adopted-not-yet-codified list (eight ordinances) read in Taylor's Chrome 2026-12-05 (municode-chrome-2026-12-05/README.txt); No. 2310 changes only the trash row, No. 2308 (water rates) changes no row, and the other six were read by title only.

Replace (edu-sex-offender-residency-broomfield, notes):
> Ordinances after Ord. No. 2304 not checked.

with:
> Ordinances after Ord. No. 2304: Municode's adopted-not-yet-codified list (eight ordinances) read in Taylor's Chrome 2026-12-05 (municode-chrome-2026-12-05/README.txt); No. 2310 changes only the trash row, No. 2308 (water rates) changes no row, and the other six were read by title only.

Replace (edu-dwelling-occupancy-broomfield, notes):
> Ordinances after Ord. No. 2304 not checked.

with:
> Ordinances after Ord. No. 2304: Municode's adopted-not-yet-codified list (eight ordinances) read in Taylor's Chrome 2026-12-05 (municode-chrome-2026-12-05/README.txt); No. 2310 changes only the trash row, No. 2308 (water rates) changes no row, and the other six were read by title only.

Replace (edu-accessory-dwelling-broomfield, notes):
> Ordinances after Ord. No. 2304 not checked.

with:
> Ordinances after Ord. No. 2304: Municode's adopted-not-yet-codified list (eight ordinances) read in Taylor's Chrome 2026-12-05 (municode-chrome-2026-12-05/README.txt); No. 2310 changes only the trash row, No. 2308 (water rates) changes no row, and the other six were read by title only.

Replace (edu-pet-limits-broomfield, notes):
> Ordinances after Ord. No. 2304 not checked.

with:
> Ordinances after Ord. No. 2304: Municode's adopted-not-yet-codified list (eight ordinances) read in Taylor's Chrome 2026-12-05 (municode-chrome-2026-12-05/README.txt); No. 2310 changes only the trash row, No. 2308 (water rates) changes no row, and the other six were read by title only.

Replace (edu-smoking-public-places-broomfield, notes):
> Ordinances after Ord. No. 2304 not checked.

with:
> Ordinances after Ord. No. 2304: Municode's adopted-not-yet-codified list (eight ordinances) read in Taylor's Chrome 2026-12-05 (municode-chrome-2026-12-05/README.txt); No. 2310 changes only the trash row, No. 2308 (water rates) changes no row, and the other six were read by title only.

## OK rows (body checked; no change to the body)

`edu-short-term-rental-broomfield`, `edu-lodging-tax-broomfield`, `edu-housing-code-broomfield`, `edu-solid-fuel-rental-heat-broomfield`, `edu-water-sewer-owner-liable-broomfield`, `edu-trash-removal-broomfield` (notes only, finding 4), `edu-weeds-rubbish-broomfield`, `edu-private-property-towing-broomfield`, `edu-sidewalk-snow-broomfield`, `edu-sidewalk-repair-broomfield`, `edu-housing-discrimination-broomfield`, `edu-sex-offender-residency-broomfield`, `edu-dwelling-occupancy-broomfield`, `edu-pet-limits-broomfield`, `edu-smoking-public-places-broomfield` (each also gets finding 5's notes line).

Leads unchanged, no row rests on them: the Uniform Housing Code 1997 base text (whether its own violation section adds to 15-03-150(D)); Ord. Nos. 2300 and 2301 (titles only).

## For Claude Code's rule 80 reads (every row and citation line changed or proposed)

Rows, bodyText:
- `edu-accessory-dwelling-broomfield` (two replacements, finding 1; SERIOUS)
- `edu-vehicles-parking-broomfield` (finding 2)
- `edu-nuisance-broomfield` (finding 3)

Rows, notes:
- `edu-accessory-dwelling-broomfield` (finding 1)
- `edu-trash-removal-broomfield` (finding 4)
- the 17 rows in finding 5: `edu-short-term-rental-broomfield`, `edu-lodging-tax-broomfield`, `edu-housing-code-broomfield`, `edu-solid-fuel-rental-heat-broomfield`, `edu-water-sewer-owner-liable-broomfield`, `edu-weeds-rubbish-broomfield`, `edu-nuisance-broomfield`, `edu-vehicles-parking-broomfield`, `edu-private-property-towing-broomfield`, `edu-sidewalk-snow-broomfield`, `edu-sidewalk-repair-broomfield`, `edu-housing-discrimination-broomfield`, `edu-sex-offender-residency-broomfield`, `edu-dwelling-occupancy-broomfield`, `edu-accessory-dwelling-broomfield`, `edu-pet-limits-broomfield`, `edu-smoking-public-places-broomfield`

Citation lines (`citations-local-CO.csv`):
- `edu-accessory-dwelling-broomfield`, C.R.S. 29-35-402/403 line: citation and notes (finding 1)
- `edu-vehicles-parking-broomfield`, §§ 1-13-020(C), 1-13-030, 1-13-060(A) line: notes (finding 2)
- `edu-nuisance-broomfield`: new §§ 1-13-020(C), 1-13-030, 1-13-060(A) line (finding 3)

Not a row: decision log line 3095, "(B) unchanged" (finding 4).
