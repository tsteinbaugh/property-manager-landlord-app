# Independent check, round 3 (SOP rule 80, last round): 15 Pueblo rows, 2026-12-04

Checker: a fresh agent that drafted none of the rows and ran neither round 1 nor round 2. Read only: no CSV edits, nothing fetched. Sources, all from disk:
- `~/local-corpus-build/CO/pueblo/code-2026-12-03/derived/columns.txt` (printed section by section with `~/local-corpus-build/CO/pueblo/tools/sc.py`), and `derived/ocr-joined.txt` for scanned pages 813 to 815 (12-3-14 to 12-3-30) and page 1106 (17-2-2(20)). Sections read whole: 1-2-1; 1-2-4; 1-2-7; 4-1-2(m); 4-1-9; 4-1-11; 4-7-1; 4-7-2; 4-8-1 to 4-8-4; 4-8-7; 4-8-8; 4-9-1 to 4-9-4; 4-9-6 to 4-9-10; 4-13-1; 4-13-2(e), (i), (l), (m); 4-13-5; 7-1-1; 7-1-3; 7-3-1; 7-3-5; 7-3-16; 7-3-39 to 7-3-42; 7-3-44; 7-4-1 to 7-4-5; 7-6-3; 7-6-5; 7-6-7 to 7-6-10; 7-6-12; 9-1-2(a) to (d); 9-5-1; 9-5-2; 9-5-4; 9-5-5; 9-5-8; 9-5-9; 9-13-3(6) to (9), (Permit Year); 9-13-6; 9-13-12; 11-1-103; 11-1-201; 11-1-405; 11-1-607(a) to (c); 11-4-1; 11-4-9; 11-4-20; 11-4-31 to 11-4-33; 11-4-43; 11-9-2; 11-9-7; 11-9-8; 12-3-14 to 12-3-16, 12-3-21, 12-3-28 to 12-3-30 (OCR); 12-11-9; 14-4-21(16); 14-4-61; 14-4-76(15); 14-4-85(g); 14-9-1; 14-9-3 to 14-9-9; 14-9-11; 14-9-13; 16-6-21; 16-12-11; 17-2-2(20) (OCR); 17-4-10; 17-4-27; 17-4-28; 17-7-3; 17-15-20; 17-15-30 to 17-15-32; 17-15-34.
- State corpus (2026 C.R.S., `~/local-corpus-build/CO/_state/statutes/`): 6-1-737(4), (4.5); 18-18-406(3)(a), (b); 25-1.5-106(8.5)(a.5), (8.6)(a); 25-14-203 (whole); 25-14-204 (whole); 25-14-205 (whole); 25-14-206; 25-14-207; 30-11-107.5(1); 31-15-401(1)(a) to (m); 38-12-402(1), (2)(a); 38-12-503(10); 38-12-505(1)(b)(IX); 38-12-506; 42-4-2102(1).
- Library rows: `edu-nuisance-co`, `edu-no-recycling-notice-rule-co`, `edu-maintenance-duty-shift-co`, `edu-cannabis-co`, `edu-municipal-utility-lien-co`.
- Rounds 1 and 2 (`check-pueblo-2026-12-04-r1.md`, `-r2.md`); the decision log's "Pueblo: rows drafted", "Pueblo rows: round 1", "Pattern check pending: trash service and the lease" (with its "Done" line) and "Pueblo rows: round 2"; the 60 Pueblo citation rows in `citations-local-CO.csv`.

**Result: 1 serious and 7 minor findings in 8 rows (1 bodyText replacement, 4 row-notes replacements, 8 citation-note replacements); 7 rows OK.**

- **Round 2's fixes hold.** The meeting-room sentence now says the state ban applies (25-14-204(1)(p), 205(1) read: no exception for a private function in a residential building's common rooms; a meeting room in an apartment building is an indoor common area). The state's wider definition of smoking (203(16), (4.5)), the entryway ban (204(1)(ff)) and the pre-2019 20 feet (207(2)(a)(II)(B); 7-6-7 dates from Ord. No. 6921, 2002, never amended) match their sections. The 7-6-10(e) duty matches. Trash now carries every 38-12-506 condition, the subsidy test turned on the landlord, and the 6-1-737(4) citation row exists. The posted-building entry exception matches 404.2 as amended. None of these fixes introduced a new error in the bodyText. Four citation or row notes still carry wording these fixes replaced (below).
- **Round 2's point for this round (child care):** the row needs a state-controls sentence. See the serious finding.
- **Round 1's fixes** are all in the rows as written, and each one matches its section again: 7-1-3(c), (d); 17-15-30 to 17-15-32; 4-1-11, 4-1-2(m); 7-4-1(3); 16-6-21's opening paragraph; 11-1-201(a)(6); 38-12-402(1); 17-4-28(a)(1); 11-4-1(1) (for the courts).
- **Quotes** match the column copy, and the OCR where the page is scanned, in every row. That includes 1-2-7(a), 7-1-1, 7-3-5(c), 7-3-16(4), 4-8-4(5), (13), (16), 4-8-1(d), 4-9-2(a), 4-9-1(11), 7-4-1(2), 7-4-2(a), 7-6-5(a)(14), 7-6-7, 7-6-3(17), 12-3-14, 14-9-3, 14-4-61(2), 14-4-21(16), 14-4-76(15), 9-5-2(a), 9-5-1(c), 17-2-2(20), 17-7-3(b), 17-15-20(2), (12), 17-4-27, 7-3-39, 9-13-6(a), (g), 9-13-3(6), (8), 11-4-9(b), 11-4-1(7), 16-6-21(3), 16-12-11(a), (d) and 11-1-201(a)(4), 11-1-405(b)(6), (c).
- **Penalties** match each chapter's own penalty section: 1-2-1(b), (e) (snow, board-up, sidewalk repair); 11-1-103(b), (c); 4-8-8 (Class 1, each day a count, $25); 4-9-9 (strict liability, Class 1); 7-1-1 (Class 1); 7-3-16 ($1,000, $50, no class); 7-4-5 ($50 to $1,000, costs, $25); 7-6-12 (Class 2, each day); 9-1-2(a) (Class 1); 9-13-12 (Class 2); 11-1-201(b) (Class 1); 11-1-405(c) (Class 2, each 24 hours); 11-1-607(a) (Class 2); 11-4-20 (Class 2 unless specified; $25 for listed sections); 11-4-43 (Class 2); 11-9-8(a) (Class 2); 14-9-13; 17-7-3(b), (c), (f); 17-15-20(5), (11), (13); 17-15-32. "Permit Year" in 9-13-12(h) is a calendar year (9-13-3), so the row's "calendar year" is right.
- **City exceptions against the state rule on the same subject:** smoking (below); home grow (no city plant count; the row states the state's 12-plant rule and its 24-plant exception, 18-18-406(3)(a)(II), 25-1.5-106(8.5)(a.5)(I), (8.6)(a)(I.5)); trash (the state duty controls over the city's joint owner-and-occupant duty, as round 1 fixed); tenant nuisances (1-2-7 tracks 31-15-401(1)(c)); abandoned vehicles (the city's 48 hours is a "period ... established by local ordinance" that 42-4-2102(1)(a) allows); lodging tax (30-11-107.5(1)). Apart from the child-care point, no row lets a city exemption stand where the state forbids the conduct.
- **No row says local law overrides state law.** No title or bodyText has research or team notes, process words, rule numbers or row ids. A search of every title and bodyText for "row", "round", "corpus", "research", "citation", "verified", "drafted", row ids and brackets found none.
- **Every source cited in a bodyText has a citation row.** No citation row is missing.
- **Outside these rows, for Claude Code:** the state row `edu-no-recycling-notice-rule-co` (VERIFIED) still says "say in the lease who arranges and pays for waste collection". The trash pattern check changed the seven local rows but left that sentence in the state row. That needs a targeted fix if the pattern check's reading applies to it too; the state row isn't part of this round.

## FINDINGS

### edu-smoking-common-areas-pueblo: SERIOUS (the city's private-residence exemption is wider than the state's: the state Act covers a home used for child care or day care, licensed or not)

Source, P.M.C. 7-6-8(a): "Notwithstanding any other provision of this Chapter to the contrary, the following areas shall be exempt from the provisions of this Chapter: (1) Private residences, except when used as a licensed child care, adult day care or health care facility".

Source, P.M.C. 7-6-3(13): "Private residence means single- and multiple-family dwelling units, including dwelling units located in apartments, condominiums and common-interest communities."

Source, C.R.S. 25-14-205(1)(a): "This part 2 does not apply to: (a) Private homes, private residences, and private automobiles; except that this part 2 shall apply if any such home, residence, or vehicle is being used for child care or day care or if a private vehicle is being used for the public transportation of children or as part of health-care or day care transportation".

Source, C.R.S. 25-14-204(1): "Except as provided in section 25-14-205, smoking is not permitted and a person shall not smoke in any indoor area, including: ... (i) Child day care facilities".

Source, C.R.S. 25-14-207(2)(a)(I): "a local authority may not adopt a local regulation of smoking that is less stringent than the provisions of this part 2."

The city lifts its exemption only for a licensed child care or adult day care home. The state Act applies to any home "being used for child care or day care", licensed or not. So smoking in a unit used for unlicensed child care is exempt under the city's chapter but banned by the state. As written, the bullet tells the landlord the home is exempt unless the care is licensed. That is the same kind of error round 2 found in the meeting-room sentence, so it is rated the same. A tenant running in-home child care is a real rental situation. The city's "health care facility" exception is stricter than the state's, which is lawful, so the city wording stays. "Is being used" is quoted as the statute prints it; the row doesn't say whether it reaches hours when no child is present.

Replace:
> are exempt unless used as a licensed child care, adult day care or health care facility (sections 7-6-3(13), 7-6-8(a)(1)).
with:
> are exempt from the city's chapter unless used as a licensed child care, adult day care or health care facility (sections 7-6-3(13), 7-6-8(a)(1)). Colorado's Clean Indoor Air Act also exempts private homes, but not one that "is being used for child care or day care", licensed or not, so the state ban applies in a home used that way even where the city's exemption would cover it (C.R.S. 25-14-205(1)(a)).

In `citations-local-CO.csv`, in `notes`, replace:
> the exceptions have none for private functions in residential common areas (205(1));
with:
> private homes are excepted, but not one being used for child care or day care, licensed or not (205(1)(a)); the exceptions have none for private functions in residential common areas (205(1));

Stale citation note: the 7-6 citation row's note leaves out the two exemptions the row now states, and the licensed-care condition.

In `citations-local-CO.csv`, in `notes`, replace:
> private residences exempt (7-6-8(a)(1));
with:
> private residences exempt except when used as a licensed child care, adult day care or health care facility (7-6-8(a)(1)); apartment and condominium meeting rooms exempt during private functions (7-6-8(a)(4)), which the state Act doesn't allow; whole facility may be declared smoke-free (7-6-8(b));

Stale row note: drafting call (3) says the row adds nothing on vaping. Since round 2 the row states the state's wider definition.

Replace:
> (3) Smoking is defined by lighted combustibles; electronic devices aren't named; the row quotes the definition without adding vaping.
with:
> (3) The city defines smoking by lighted combustibles and doesn't name electronic devices; the row quotes the city's definition and states the state Act's wider one (C.R.S. 25-14-203(4.5), (16), vaping included), which applies in residential common areas and entryways (round 2). The state Act also reaches a home used for child care or day care, licensed or not (25-14-205(1)(a), round 3).

### edu-trash-collection-pueblo: MINOR (stale row note on billing; stale citation note on 38-12-506)

Source, C.R.S. 6-1-737(4)(f): "A landlord or the landlord's agent shall not require a tenant to pay a fee, charge, or amount: ... (f) For a good, service, or property necessary to comply with the responsibilities or obligations of a landlord or the landlord's agent, including the landlord's responsibility to provide a habitable living environment in accordance with section 38-12-503".

Since the targeted fix, the bodyText says whether billing the tenant is lawful is for the courts. The row's own notes still say the row doesn't address it.

Replace:
> the row doesn't say whether the landlord may charge the tenant for trash service; it points to the state entry
with:
> superseded by the targeted fix below (whether the collector's charge can be billed to the tenant is for the courts, 6-1-737(4)(a), (f)); the row also points to the state entry

Source, C.R.S. 38-12-506(1): "For a single-family residence premises for which a landlord does not receive a subsidy from any governmental source, a landlord and tenant may agree in writing ... (a) The agreement of the landlord and tenant is entered into in good faith and is set forth in a writing that is separate from the rental agreement, signed by the parties, and supported by adequate consideration".

Round 2 brought the full conditions into the row. The 38-12-506 citation note still drops good faith and ties the subsidy to the home.

In `citations-local-CO.csv`, in `notes`, replace:
> tenant may take on specific work only by a separate signed writing with consideration, for an unsubsidized single-family residence,
with:
> tenant may take on specific work only by a good-faith writing separate from the lease, signed by both and supported by adequate consideration, for a single-family residence for which the landlord receives no government subsidy,

### edu-property-maintenance-code-pueblo: MINOR (stale citation note on 404.2)

Source, U.D.B.C. 404.2 as amended (P.M.C. 4-13-2(m)): "No person shall remain in or enter any building which has been so posted, except that entry may be made to repair, demolish or remove such building under permit."

Round 2 added the exception to the row; the 4-13 citation note doesn't have it.

In `citations-local-CO.csv`, in `notes`, replace:
> 404.2 (no one may remain in or enter a posted building)
with:
> 404.2 (no one may remain in or enter a posted building, except to repair, demolish or remove it under permit)

### edu-home-marijuana-grow-pueblo: MINOR (stale citation note on 17-15-32)

Source, P.M.C. 17-15-32(1): "With regard to all violations of this Chapter not designated as a nuisance per se, it shall be unlawful and a Class two municipal offense for the owner or the occupant of any property to permit, continue or suffer the existence of any nuisance on any property under his or her ownership or control for a period of ten ( 10) days after service by certified mail or posting on the property notice of the nuisance."

Round 1 limited the ten-day offense to nuisances that aren't per se; the citation note states it for every nuisance.

In `citations-local-CO.csv`, in `notes`, replace:
> Class 2 for owner or occupant to permit a nuisance ten days after certified mail or posting (17-15-32)
with:
> for a violation not designated a nuisance per se, Class 2 for owner or occupant to permit the nuisance ten days after certified mail or posting (17-15-32)

### edu-utility-liens-pueblo: MINOR (stale citation note on who bills sewer)

Source, P.M.C. 16-6-21 (opening paragraph): "The sewer user charge shall be billed and collected monthly by the Board of Water Works with the monthly water bill; provided, however, that in cases when water is supplied by sources other than the Board of Water Works, the sewer user charge shall be billed and collected by the City's Department of Finance."

Round 1 added the Department of Finance case to the row; the citation note doesn't have it.

In `citations-local-CO.csv`, in `notes`, replace:
> Billed by the Board of Water Works with the water bill (1);
with:
> Billed by the Board of Water Works with the water bill, or by the Department of Finance where water comes from another source (opening paragraph, (1));

### edu-noise-disorderly-premises-pueblo: MINOR (stale citation note on 11-1-201(a)(6))

Source, P.M.C. 11-1-201(a)(6): "This Subsection (a)(6) of this Section shall not apply to noise emanating from any publicly owned parks or facilities, nor from public or private property at an event for which the City has issued a revocable permit or a special event permit."

Round 1 added these exceptions to the row; the citation note doesn't have them.

In `citations-local-CO.csv`, in `notes`, replace:
> plainly audible 25 feet from the curb line (a)(6);
with:
> plainly audible 25 feet from the curb line, except from publicly owned parks or facilities or at an event with a city revocable or special event permit (a)(6);

### edu-weeds-pueblo: MINOR (stale citation note on 7-4-1(3))

Source, P.M.C. 7-4-1(3): "Land shall mean all real property located within the jurisdictional boundaries of the City, except natural wildlife land areas, including the river trails system along the floodway of the Fountain and Arkansas Rivers, the Wild Horse and Dry Creek Arroyos, and land located within two hundred (200) feet of the high-water marks of Lake Minnequa."

Round 1 added the natural wildlife exclusion to the row. The citation note doesn't have it, and the row's notes still say "7-4-1(3)'s natural wildlife land exclusion not stated".

In `citations-local-CO.csv`, in `notes`, replace:
> Weed list and exclusions, intentional native plant landscaping,
with:
> Weed list and exclusions, intentional native plant landscaping, natural wildlife land areas excluded from land (3),

Replace:
> 7-4-1(3)'s natural wildlife land exclusion not stated.
with:
> 7-4-1(3)'s natural wildlife land exclusion stated (round 1).

### edu-pet-limits-pueblo: MINOR (stale row note on 11-4-1(1))

Source, P.M.C. 11-4-1(1): "Owner shall mean any person who owns, keeps or harbors any animal or any person who permits or suffers any animal to remain on or about his or her premises for a period of thirty (30) days."

Since round 1 the bodyText says whether this reaches a landlord is for the courts, with the cautious course. The notes still say the row doesn't state it.

Replace:
> whether that reaches a landlord whose tenant keeps an animal at the rental isn't stated; not stated in the row (for the check rounds).
with:
> whether that reaches a landlord whose tenant keeps an animal at the rental is stated in the row as for the courts, with the cautious course (round 1).

## OK

- edu-owner-liable-tenant-nuisance-pueblo
- edu-lodging-tax-pueblo
- edu-short-term-rental-pueblo
- edu-sidewalk-snow-pueblo
- edu-vacant-property-registration-pueblo
- edu-vehicles-rvs-pueblo
- edu-alarm-permits-pueblo

## Place spot-check: five high-stakes rules

1. Smoking where the state controls: C.R.S. 25-14-204(1)(p), (ff), 25-14-205(1)(a), 25-14-207(2)(a)(I), against P.M.C. 7-6-5(a)(14), 7-6-8(a)(1), (4).
2. Trash collection the lease can't shift: P.M.C. 7-3-5(c) and 7-3-16(4), against C.R.S. 38-12-505(1)(b)(IX), 38-12-503(10), 38-12-506 and 6-1-737(4)(f).
3. Home growing in a rental: P.M.C. 17-15-20(2), (6), (12), with the state's 12-plant limit, C.R.S. 18-18-406(3)(a)(II).
4. Vacant property registration and its $500 fees: P.M.C. 4-9-1(11), 4-9-2(a), (b), 4-9-8, 4-9-9.
5. Owner liability for a tenant's nuisance, and the abatement lien: P.M.C. 1-2-7(a) to (c), 7-1-3(b).
