# Colorado Springs local rows: independent check, round 3 (2026-12-05)

Checker: fresh agent, no part in drafting or rounds 1 and 2. Read-only from disk; nothing fetched.

**Scope:** the 11 rows with ids ending `-colorado-springs` (jurisdiction 0816000) in `local-clauses-CO.csv`, read whole, and their 44 lines in `citations-local-CO.csv`.

**Sources read:** `~/local-corpus-build/CO/colorado-springs/amlegal-chrome-2026-12-05/` (README; Chapter 6 file: 6.1.101 to 6.1.104, 6.2.101 to 6.2.105, 6.5.101 to 6.5.107, 6.7.101 to 6.7.106, 6.8.101 to 6.8.108, 6.12.101 to 6.12.107, 6.12.301 to 6.12.306, 6.12.401 to 6.12.405, 6.12.501 to 6.12.506, 6.12.601 to 6.12.610, 6.12.701 to 6.12.706, 6.13.101 to 6.13.104; UDC file: 7.3.301(C), 7.3.303(A)(3), 7.3.304(A)(4)(d), (E), (J), 7.6.301 definitions; the marked 26-51 file whole). 2026 C.R.S.: 18-18-406(3) whole (with (3)(b), (c)); 29-20-111 whole; 29-35-402, 29-35-403 whole; 38-12-503 whole, 38-12-504, 38-12-505, 38-12-506; 38-33.3-106.5(4) to (6). Parent rows `edu-cannabis-co`, `edu-heating-duty-co`, `edu-municipal-utility-lien-co`, `edu-accessory-dwelling-unit-co` in `lease-clauses.csv`. `docs/local-law.md` (flag rules).

## Result

**1 serious, 3 minor, 7 rows OK.** 5 row edits, 1 citation edit, no new citation lines.

- **Serious (1):** ADU row: C.R.S. 38-33.3-106.5(4) voids association rules that restrict *the creation of* an ADU (as an accessory use to a single-unit detached dwelling) in a way 29-35-403 prohibits. The row says an association "can't restrict an ADU in a way that law bars a city from doing", dropping "creation". Read with the next paragraph (the state bars a city from requiring owner occupancy), a landlord could take it to mean an association's leasing or owner-occupancy rules can't reach renting out an ADU, which (4) doesn't say. The state parent row says "restricts creating". Fix in body, notes and citation line.
- **Minor (3):**
  1. ADU row: 7.3.304(E)(1)(h) covers only an "architectural style, building material, or landscaping requirement", not every design requirement (the row's own (2)(h) design rules aren't overridden by it).
  2. Home grow row: (J)(1) reads "No more than twelve (12) marijuana plants or marijuana plants within a one hundred fifty (150) square foot aggregate area". The row's "which Colorado Springs' code doesn't" is right (18-18-406(3)(a)(II)(B) needs a local law that "expressly permits" more than twelve, within a limit it sets), but the bullet's "or plants within a 150-square-foot area" can be read as allowing more than 12 in that area. Tie the two together.
  3. Utility lien row, notes only: the round 1 sentence saying the row "no longer quotes 'including connection fees' or 'shall be chargeable ...', which appear once and may be struck" is stale; the marked page shows neither is struck and the redraft quotes the first. Marked as superseded.

## Extra-care items from round 2

- **Utility lien (26-51):** checked against the marked page. Struck: "water and wastewater" in (A)(1) and (A)(2), " water " and "and the wastewater treatment system, respectively"; bold: "utility", "utility services", "are". "Utility services, including connection fees", "chargeable against the owner of the property at the time of use of the service or the owner's successors in interest", "may be recorded against the property at any time thereafter", notice "to the owner of the property or the user or both", verified notice filed with the county clerk and recorder, mechanic's-lien foreclosure, and (A)(2)'s City Clerk certification to the county treasurer with 10 percent are all unstruck text: the row is faithful. The one join artifact ("utility" + "system" after the struck " water ") is read correctly; with the deletion read as a space, the quote "a perpetual lien on and against the property connected to or served by the utility system" is found. Dates (passed September 22, effective October 1, 2026) match the page header. Only adds to the parent (which covers special districts, city sewerage and county systems and leaves home-rule cities open); no flag needed. OK apart from minor 3.
- **ADU (C.R.S. 38-33.3-106.5(4), (6)):** (6) is stated correctly (zoning allows; declaration recorded or bylaw or rule adopted or amended on or after July 1, 2024; unless held on May 30, 2024). (4): see the serious finding. The 29-35-402/403 paragraph matches the statute ((2)(b) exceptions, (3)(a) to (c), (g), 402(18)(b), (d), 402(9), (16), (21)(a), 403(1), (3)(i), (4)); the size rule always allows 750 square feet; rear setback "lesser of" is within 402(18)(d); "for the courts" on the WUI-O bar and the extra parking space has a course safe under every reading (stay within the city's rules). "Appears to be one" is the right hedge.
- **Heat:** title now within 6.12.302(E) (habitable rooms, bathrooms and water closet compartments). The proposed flag on `edu-heating-duty-co` marks only that row's silence sentence ("Colorado sets no minimum indoor temperature ..."), never a duty, cites 6.12.302(E) and 6.12.106, says the city's rule is a capability standard, and doesn't say the state row is untrue: within `docs/local-law.md` (flags only on silence). 38-12-505(4)(d) (October through April) and 503(2)(b)(I)(A) (24 hours) read; the season comparison is right.
- **Home grow (state exception):** 18-18-406(3)(a)(II)(A), (B) read: the statement of the 12-plant rule, "knowingly allow", the medical 24-plant exceptions and the local-law exception (expressly permits more than twelve, enclosed and locked, within the local limit) is faithful. Only minor 2.

## Other checks

- **Penalties, fees and liens:** the enforcement paragraph shared by six rows is identical in all six and matches 6.5.103, 6.5.104, 6.5.106(A) to (D) and 6.5.107 ($100 first offense; "not less than" $250 and $500, "authorized to assess"; repeat tests and all-properties counting; designations end at 6 and 12 months and return at once; 25 percent surcharge; perpetual lien ahead of all but general and special taxes, certified to the treasurer; 20-day reinspection fee lien). Part 6's $500 civil penalty, $500 quarterly reinspections and 6.12.610 lien; 6.12.706's 20-day displacement lien; 6.7.101's penalty; 6.8.108's $75; 26-51's 10 percent: all match their own sections. No fine is stated where the saved text sets none.
- **Exceptions kept:** 6.12.306 (repairs, approved emergencies, occupied only), 6.12.303(D), 6.7.106(F) litters and kennels, 6.7.106(G) and (H), 6.8.102(C), 6.8.107(B) microchip, 7.3.301(C)(3)(e) platform coverage and (4)(c) military waiver, 7.3.304(A)(4)(d) nonconforming pair, 7.3.304(E) simultaneous construction, 38-12-506 (all its conditions), 38-12-503(11) (all six conditions).
- **Definitions both sides:** Housing Code and UDC "family" (and 29-20-111(3), (4)); occupant over two; habitable room; multiple dwelling; rooming house and rooming unit; UDC rooming or boarding house; short-term rental and owner-occupied property; dwelling (one or two units) for the duplex point; hoofed pet; owner or keeper; supplied; winter months; ADU (city and 29-35-402(2)). All stated correctly.
- **"May"/"may not":** no flipped placement found (6.5.102 "may exist"; 6.12.602 "with Administrator approval"; 6.12.608 "may reduce, waive or stay"; 403 "may not" list and "may" exceptions; association "can't" in (6)).
- **"For the courts":** occupancy ceiling (cautious course: the table's full figure), 6.12.608 timing (plan and abatement within 30 days), pet keeper (limits in the lease, tenant vaccinates and licenses), ADU WUI-O and parking, duplex home-grow limit (one limit for both units): each course is safe under every reading.
- **Local only adds:** every state paragraph says the state rule controls where the city is looser (trash containers and extermination in single-family homes); no row says a state row is untrue.
- **Landlord-facing text:** no research or process words, rule numbers or row ids in titles or bodies (scanned; the only hits are "in a row", "lead-based" and "verified notice", all ordinary text). No row sends the landlord to an office with questions.
- **Quotes:** 31 double-quoted passages in titles and bodies checked with my own script (`python3 -I`, scratchpad, file paths as arguments, whitespace normalized; the 26-51 file read with deletions removed and bold unwrapped): 31 found (one after reading the struck " water " as a space, as above). Planted negatives ("lawful" for "unlawful"; "ten (10) marijuana plants"; "served by the water system"; occupant for owner in 6.12.402(B)): all 4 caught.
- **Citation lines:** all 44 name the sections their rows rely on (6.12.105 and 6.5.102 within the 6.12.101 to 6.12.107 and 6.5.101 to 6.5.107 lines; 6.12.404 on the pet row; 7.3.303(A)(3)(a)(2)(a) is the hoofed pet standards' real location). Only the ADU association line needs the "creation" wording.
- **Rows OK as they stand:** `edu-housing-code-colorado-springs`, `edu-heat-70-degrees-colorado-springs`, `edu-occupancy-rooming-houses-colorado-springs`, `edu-unfit-dwellings-displacement-colorado-springs`, `edu-trash-colorado-springs`, `edu-weeds-rodent-harborage-colorado-springs`, `edu-pet-limits-colorado-springs`, `edu-short-term-rental-colorado-springs` (the utility lien row's body is OK; its edit is notes only).

## Edits

Replace (edu-accessory-dwelling-colorado-springs, bodyText):
> an association's declaration, bylaw or rule can't restrict an ADU in a way that law bars a city from doing, apart from reasonable restrictions (C.R.S. 38-33.3-106.5(4)).

with:
> an association's declaration, bylaw or rule can't restrict creating an ADU in a way that law bars a city from doing, apart from reasonable restrictions (C.R.S. 38-33.3-106.5(4)); that rule speaks to creating the unit, not to an association's rules on renting it out.

Replace (edu-accessory-dwelling-colorado-springs, bodyText):
> though no design requirement may be stricter than for a single-family home in the same zone (section 7.3.304(E)(1)(h))

with:
> though no architectural style, building material or landscaping requirement may be stricter than for a single-family home in the same zone (section 7.3.304(E)(1)(h))

Replace (edu-accessory-dwelling-colorado-springs, notes):
> C.R.S. 38-33.3-106.5(4) read (association rules restricting an ADU in a way 29-35-403 prohibits are void

with:
> C.R.S. 38-33.3-106.5(4) read (association rules restricting the creation of an ADU in a way 29-35-403 prohibits are void

Replace (edu-home-marijuana-grow-colorado-springs, bodyText):
> which Colorado Springs' code doesn't (C.R.S. 18-18-406(3)(a)(II)).

with:
> which Colorado Springs' code doesn't: its alternative of plants within a 150-square-foot area names no number above 12, so keep to 12 plants however little space they take (C.R.S. 18-18-406(3)(a)(II)).

Replace (edu-utility-lien-colorado-springs, notes):
> which appear once and may be struck.

with:
> which appear once and may be struck (superseded by the redraft below: the marked page shows neither is struck, and the body now quotes 'including connection fees').

Replace (citations-local-CO.csv, `edu-accessory-dwelling-colorado-springs` C.R.S. § 38-33.3-106.5(4), (6) line, citation):
> association rules may not restrict an accessory dwelling unit in a way 29-35-403 prohibits

with:
> association rules may not restrict the creation of an accessory dwelling unit in a way 29-35-403 prohibits

No new citation lines.

## Notes for the sync

- After these edits, the rows edited after this last round are the ADU row and the home grow row (bodies) and the utility lien row (notes); read the ADU sentence against 38-33.3-106.5(4)(a), (b) and the home grow sentence against 18-18-406(3)(a)(II)(B) and 7.3.304(J)(1) at the rule 80 reads.
- Not a finding: 18-18-406(3)(c)(III) defines "residential property" as a single unit plus surrounding land owned in common; it doesn't settle the city's duplex question, and the row's one-limit cautious course already meets the state limit under either reading.
