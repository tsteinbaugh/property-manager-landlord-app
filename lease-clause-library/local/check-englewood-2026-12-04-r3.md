# Independent check, round 3 (SOP rule 80, last round): 16 Englewood rows, 2026-12-04

Checker: a fresh agent that drafted none of the rows and ran neither round 1 nor round 2. Read only: no CSV edits, nothing fetched. Sources, all from disk:
- `~/local-corpus-build/CO/englewood/code-2026-12-03/derived/columns-joined.txt` (printed section by section with `~/local-corpus-build/CO/englewood/tools/sec.py`, `python3 -I`), and the layout text `code-of-ordinances.txt` for page 833 (15-7-1 to 15-7-4), 6-1-11(B)(1)'s opening words and 7-3-3's "walk-to-school" line break. Sections read whole: 1-4-1; 1-4-2; 1-4-3; 4-4-2(S); 4-4-4-1; 4-4-4-2; 4-4-4-3(A) (all items); 5-3D-19; 5-7-1 to 5-7-3; 5-7-12; 5-7-13; 5-31-1 to 5-31-9; 6-1-11; 6-1-12; 7-1A-1 ("Dog or Cat Owner"); 7-1A-6; 7-1A-10; 7-1A-14; 7-3-1 to 7-3-6; 7-6D-12(C); 8-1-10; 8-2F-1; 8-2F-2; 11-3-2; 11-6-2; 12-1B-5; 12-1D-2; 12-1D-4; 12-2-3(D), (E); 12-2-4; 12-5-6; 12-8-10; 15-1-1; 15-1-2 (Weed, Trash, Trash Container, Inoperable Motor Vehicle, Responsible Party); 15-2-1; 15-3-2; 15-3-3; 15-3-4; 15-3-7; 15-4-1; 15-6-1; 15-7-1 to 15-7-4 (layout text); 15-9-1; 15-9-2; 15-10-1; 15-13-1; 15-15-1; 16-4-4.E; 16-13-1 (Boarding House—General); 16-13-2 (Household).
- 2024 IPMC base texts (`~/local-corpus-build/CO/_model-codes-2026-12-02/chrome/`): 301.2, 304.14, 404.4.1, 404.5, 601.2, 602.2, 602.3, 602.5.
- State corpus (2026 C.R.S., `~/local-corpus-build/CO/_state/statutes/`): 12-115-116 (whole); 12-155-118 (whole); 13-40-122(2), (3); 18-18-406(3)(a) to (c); 25-1.5-106(8.5)(a.5); 25-7-106.3; 25-7-405.5; 25-7-407(8); 29-20-111 (whole); 31-15-401(1)(c), (d)(I); 38-20-116(1), (2); 42-4-304(20)(a).
- Library rows: `edu-municipal-utility-lien-co`, `edu-maintenance-duty-shift-co`, `edu-no-recycling-notice-rule-co`, `edu-heating-duty-co`, `edu-cannabis-co`, `edu-no-sex-offender-occupancy-rule-co`.
- Rounds 1 and 2 (`check-englewood-2026-12-04-r1.md`, `-r2.md`); the decision log's "Englewood: rows drafted", "Englewood rows: round 1", "Pattern check pending: trash service and the lease" (with its "Done" line), "Pueblo rows: round 2" ("Same wording elsewhere") and "Englewood rows: round 2"; the 76 Englewood citation rows in `citations-local-CO.csv`.
- An automated pass of every double-quoted passage in the 16 bodies against the joined copy, the layout text, the IPMC pages and the 2026 C.R.S.: all match. The two that miss in the joined copy (7-3-3(A)'s "adjacent to any designated ... recreational trail" and 6-1-11(B)(1)'s opening) are line-break and column-split artifacts, and the layout text confirms both word for word.

**Result: 0 serious and 11 minor findings in 11 rows (no bodyText replacements, 7 row-notes replacements, 9 citation-note replacements, 1 citation row added); 5 rows OK.**

- **Round 2's fixes hold.** Each one matches its section, and none introduced a new error in the bodyText:
  - short-term rental: 5-31-3(A)(4)'s insurer-notice affidavit and declarations page;
  - contractor licensing: C.R.S. 12-115-116(2), (4) and 12-155-118(2). The own-property exemptions stop at rental property occupied or to be occupied by tenants. The electrical maintenance-and-repair carve-out is (4) and (6), and the plumbing exemptions that apply to everyone are (6)(a);
  - lead service lines: 12-1B-5(E)'s funding sentence, which names LSL only;
  - solid fuel: 25-7-405.5, 407(8), 106.3(1), (2) and 42-4-304(20)(a)(II) as quoted, with "for the courts" on 106.3(2);
  - vehicles: "an inoperable vehicle may be kept", which no longer reads as a count.

  Five rows still carry notes or citation notes that the earlier fixes made stale (below).
- **Round 1's fixes** are all in the rows as written, and each matches its section again: 5-31-1(B), 5-31-4(A), 5-31-3(A)(5); 7-3-3(A)(d) (for the courts); 4-4-2(S)'s full list; the 30-day stay; IPMC 301.2's "and"; 5-7-12's "engage"; 12-1B-5(D); 12-2-4(B); the marijuana state-controls sentence; 15-3-3's 3-day graffiti hearing request; 15-9-1(A)(2). Several of them left older wording in the row notes or citation notes (below).
- **The trash targeted fix and Pueblo round 2's "Same wording elsewhere" change** are in the bodyText, and both match 38-12-505(1)(b)(IX), 503(10), 506(1), (3) and 6-1-737(4)(a), (f), as round 2 found. The row's own notes still describe the pre-fix advice (below).
- **City exceptions against the state rule on the same subject (the Pueblo lesson):**
  - Home grow: the city's 30-plant caregiver figure doesn't lift the state limit. The row says so, and states the state's under-21 rule (18-18-406(3)(b)(II)(A)) as printed.
  - Household: 29-20-111(3), (4) controls, home rule cities included. The row says so.
  - Contractor exemption: the state's own-property licensing exemptions don't reach a tenant-occupied rental, and the row says so (round 2).
  - Solid fuel: the city's "sole source of heat" exemption needs an application and is narrower than the statute's primary-heat exclusion (25-7-106.3(1)), so it is stricter. The city's economic-need exemption has no counterpart in 106.3(1). But 106.3(1) only tells the commission what its rules must and may contain. It doesn't bar other exemptions, the commission's regulation isn't on disk, and whether that regulation applies in Englewood at all turns on 106.3(2). No finding.
  - Registered offenders: no state rule on residency, so the 7-3-4 exceptions are unaffected (`edu-no-sex-offender-occupancy-rule-co`).
  - Lodging tax: the exemption is for the city's own tax only, and the row says the state tax is separate.
  - Front-yard storage: the 7-day moving exception (15-7-4(A)(3)(e)) sits alongside 13-40-122(3), under which a landlord has no duty to store property removed under a writ. Nothing conflicts.
  - Sidewalk snow, pets, vehicles, utility charges: no state rule on the same conduct that the city exempts.

  No row lets a city exemption stand where the state forbids the conduct.
- **No row says local law overrides state law.** The household row says the state rule controls and never calls the city rule void. The trash row's "void" is about a lease term under 38-12-503(10), not about the city code. No title or bodyText has research or team notes, process words, rule numbers or row ids. A search of every title and bodyText for "row", "round", "corpus", "research", "citation", "verified", "drafted", "Taylor", "Claude", row ids and brackets found only the heat row's quotation of the model code's "[DATE] to [DATE]" placeholders, which is a quote of the base text.
- **Penalties** match each chapter's own penalty provision:
  - 1-4-1(A) ($2,650, 360 days, each day separate), printed figures kept for a home rule city under C.R.S. 13-10-103;
  - 1-4-1(E), stated only in the home grow row;
  - 5-31-9(D), (E) (minimum fines $500/$1,000/$1,500, lien, enforcement costs, certificate of occupancy suspension and the greater of the night's rent or $100);
  - 5-7-13(A), 6-1-11(F) and 8-1-10(A), which all point back to 1-4-1; 6-1-12 has no penalty of its own;
  - 11-3-2(C)(5) ($50 to $500, no jail);
  - 12-1B-5(F) (the Fee Schedule fine);
  - 15-3-7; 15-4-1(C); 16-1-9(D);
  - article 7-1A and chapter 7-3 have no penalty section of their own.
- **Citation rows:** every source cited in a bodyText has a citation row under the same clause_id, except 8-2F-1 in the household row (below).
- **Outside these rows, for Claude Code:**
  - The state row `edu-no-recycling-notice-rule-co` (VERIFIED) still says "say in the lease who arranges and pays for waste collection". This is the open wrap-up item logged after Pueblo round 3, and its text is unchanged.
  - C.R.S. 31-15-401(1)(d)(I) lets a municipality assess the cost of removing weeds, brush and rubbish plus "five percent for inspection and other incidental costs". Englewood, like the other home rule places, charges cost plus 25 percent and a further 25 percent penalty (15-3-7). Paragraph (d) is a grant of power, Englewood is home rule, and 15-1-1(A) declares nuisance abatement "of local concern". So stating the city's printed figure matches the other home rule rows, and this is not a finding here. If Claude Code wants the question settled, it is one pattern check across all the home rule places' abatement rows.

## FINDINGS

### edu-registered-offenders-englewood: MINOR (stale row note and citation note on 7-3-3(A)(d)'s date)

Source, E.M.C. 7-3-3(A)(d): "Persons otherwise subject to this Act who had established a residence which would be in violation of the distance requirements set forth in subsection (c) above on or before the effective date of the Ordinance from which this Section derives, are hereby exempted from the provisions set forth herein in relation to such residence." History: "(Ord. 06-34, § 1, 9-18-06; Ord. 10-17, § 1)".

Since round 1, the bodyText says whether the date is the 2006 or the 2017 ordinance's is for the courts, with the cautious course. The row notes still give the 2017 reading as settled, and so does the 7-3 citation note.

Replace:
> (d)'s 'this Act' read as the chapter; its date is the 2017 ordinance's.
with:
> (d)'s 'this Act' read as the chapter; whether its date is the 2006 or the 2017 ordinance's is stated as for the courts, with the cautious course (round 1).

In `citations-local-CO.csv`, in `notes`, replace:
> 2017 grandfathering;
with:
> exemption for a residence established on or before the effective date of 'the Ordinance from which this Section derives' (2006 or 2017, for the courts);

### edu-lodging-tax-englewood: MINOR (stale citation note on 4-4-2(S))

Source, E.M.C. 4-4-2(S): "Lodging Services means the furnishing of rooms or accommodations by any Person or combination of Persons to a person who for a consideration uses, possesses, or has the right to use or possess any room in a hotel, inn, bed and breakfast residence, apartment hotel, lodging house, motor hotel, guesthouse, guest ranch, trailer coach, mobile home, auto camp, or trailer court and park, short term rental, or similar establishment, under any concession, permit, right of access, license to use, or other agreement, or otherwise."

Round 1 put the full list in the row. The 4-4-2 citation note still has the shortened one, without the mobile home.

In `citations-local-CO.csv`, in `notes`, replace:
> Lodging Services (S): rooms or accommodations in a hotel, inn, bed and breakfast, apartment hotel, lodging house, guesthouse, short term rental or similar establishment under any agreement or otherwise.
with:
> Lodging Services (S): rooms or accommodations in a hotel, inn, bed and breakfast residence, apartment hotel, lodging house, motor hotel, guesthouse, guest ranch, trailer coach, mobile home, auto camp, trailer court and park, short term rental or similar establishment under any agreement or otherwise.

### edu-short-term-rental-englewood: MINOR (stale citation note on 5-31-3(A)(4), (5))

Source, E.M.C. 5-31-3(A)(4): "Insurance. Affidavit and a declarations page establishing notification to the property's insurer of its use as a STR and that it has STR liability coverage of at least one million dollars ($1,000,000)." (A)(5): "If the STR is subject to a homeowners association (HOA), an Affidavit establishing the HOA has been notified of the STR license application and the proposed use complies with HOA regulations."

Rounds 1 and 2 put both affidavits in the row. The 5-31 citation note still says only "insurance $1,000,000".

In `citations-local-CO.csv`, in `notes`, replace:
> insurance $1,000,000,
with:
> affidavits that the insurer has been told of the STR use with STR liability coverage of at least $1,000,000 and that any HOA has been notified and the use complies with its rules,

### edu-property-maintenance-code-englewood: MINOR (citation note on 301.2 drops the second condition)

Source, 2024 IPMC 301.2: "A person shall not occupy as owner-occupant or permit another person to occupy premises that are not in a sanitary and safe condition and that do not comply with the requirements of this chapter."

Round 1 changed the row's "or" to "and". The 301.2 citation note gives only the first condition, which makes the rule wider than the section.

In `citations-local-CO.csv`, in `notes`, replace:
> no occupying or permitting occupancy of premises not sanitary and safe;
with:
> no occupying or permitting occupancy of premises not sanitary and safe and not complying with the chapter;

### edu-contractor-license-englewood: MINOR (stale row note on state licensing)

Source, C.R.S. 12-115-116(2): "if, however, the property or residence ... is rental property that is occupied or is to be occupied by tenants for lodging, either transient or permanent, ... the owner shall be responsible for, and the property shall be subject to, all of the provisions of this article 115 pertaining to inspection and licensing, unless specifically exempted therein." 12-155-118(2): "if such property or residence ... is rental property that is occupied or is to be occupied by tenants for lodging, either transient or permanent, ... the owner is responsible for and the property is subject to the provisions of this article 155 pertaining to licensing, unless specifically exempted therein."

Round 2 added these sections to the row and to a citation row. The row notes still say state licensing wasn't read or stated.

Replace:
> State licensing of electricians and plumbers (C.R.S. title 12) and the IRC's permit-exempt work were not read; not stated.
with:
> State licensing of electricians and plumbers: C.R.S. 12-115-116(2), (4) and 12-155-118(2) read and stated (round 2); the IRC's permit-exempt work not read; not stated.

### edu-lead-service-lines-englewood: MINOR (stale citation notes on 12-1B-5(D) and (E))

Source, E.M.C. 12-1B-5(D): "Except for any construction warranty period agreed in writing regarding the abandonment and replacement of the Customer Service Line, the Property Owner shall be responsible for the maintenance of any newly installed Customer-Side Service Line constructed under the Lead Reduction Program. The new Customer Service Line will be installed under a workmanship warranty of at minimum one year."

Source, 12-1B-5(E): "The City will fund any LSL replacement of the Customer-Service Line to the extent the Lead Service Reduction Program has not been discontinued and subject to appropriation."

Round 1 corrected the row's (D) sentence: the owner's duty covers lines the program installs and is subject to a written construction warranty. Round 2 added (E)'s funding sentence. The 12-1B-5 citation note still has the old (D) reading and lacks the funding.

In `citations-local-CO.csv`, in `notes`, replace:
> owner maintains a new line after a warranty of at least one year (D);
with:
> owner maintains a line newly installed under the program, apart from any construction warranty agreed in writing; workmanship warranty of at least one year (D);

In `citations-local-CO.csv`, in `notes`, replace:
> owner replaces within 90 days after sale, transfer or change to commercial or industrial use (E);
with:
> owner replaces within 90 days after sale, transfer or change to commercial or industrial use, the city funding an LSL replacement while the program continues, subject to appropriation (E);

### edu-home-marijuana-grow-englewood: MINOR (stale row notes on the caregiver limit)

Source, C.R.S. 25-1.5-106(8.5)(a.5)(I): "except that it is unlawful for a patient to possess at or cultivate on or in a residential property more than twenty-four marijuana plants ... if a patient: (A) Lives in a county, municipality, or city and county that does not limit the number of marijuana plants that may be grown on or in a residential property".

Source, E.M.C. 5-3D-19(A)(4)(c): "In no event shall the maximum number of Medical Marijuana plants within a Primary Care-Giver's premises exceed thirty (30) Medical Marijuana plants regardless of size or stage or growth."

Since round 1, the bodyText says the city's 30 doesn't lift the state limits. It also says whether 5-3D-19 ends the 24-plant exception is for the courts, with the cautious course of 12 plants. Drafting calls (1) and (2) in the notes still say the row leaves both points undecided.

Replace:
> 'appears to be' because whether 5-3D-19's caregiver count is a city limit on plants 'grown on or in a residential property' for (8.5)(a.5)(I)(A) isn't stated.
with:
> 'appears to be' because whether 5-3D-19's caregiver count is a city limit on plants 'grown on or in a residential property' for (8.5)(a.5)(I)(A) is for the courts; stated so, with the cautious course of 12 plants (round 1).

Replace:
> (2) For caregivers, 5-3D-19 is stated beside the state exception without deciding how they interact.
with:
> (2) For caregivers, the row says the city's 30-plant figure doesn't lift the state's 12 or 24 on a residential property (round 1).

### edu-trash-service-englewood: MINOR (stale row notes on the lease advice and the graffiti hearing; stale citation note)

Source, E.M.C. 15-7-3(B): "Every occupant or owner of real property shall remove, or cause the removal of, all accumulations of trash from such property and shall subscribe to a trash removal service with a licensed trash hauler".

Source, 15-3-3 (notice form, Ord. 25-2026): "you have the right to appeal this notice and to request a hearing under EMC § 1-10-2-4(B) by requesting a hearing within seven (7) days of the posting or receipt of this notice or three (3) days in the case of Graffiti."

Since the targeted fix, the bodyText no longer tells the landlord to say in the lease who holds the subscription. It says the cautious course is to arrange and pay for collection yourself, or include it in the rent. The notes still describe the old advice. Round 1 added the 3-day graffiti hearing request to the bodyText, but the Title 15 procedure note and the abatement citation note still give 7 days for every notice.

Replace:
> the code doesn't say which of them must hold the subscription; the row tells the landlord to say so in the lease.
with:
> the code doesn't say which of them must hold the subscription; since the targeted fix the row tells the landlord to arrange and pay for collection, or include it in the rent, rather than allocate it in the lease.

Replace:
> hearing request within 7 days under 1-10-2-4(B)
with:
> hearing request within 7 days (3 for graffiti) under 1-10-2-4(B)

In `citations-local-CO.csv`, in `notes`, replace:
> hearing request within 7 days (15-3-2 to 15-3-4;
with:
> hearing request within 7 days (3 for graffiti) (15-3-2 to 15-3-4;

### edu-weeds-englewood: MINOR (stale row note and citation note on the graffiti hearing)

Source, E.M.C. 15-3-3: as quoted above.

This row covers graffiti, and its bodyText has had the 3-day hearing request since round 1. The row's Title 15 procedure note and its abatement citation note don't. The citation note also says "hearing within 7 days" where the code gives 7 days to request one.

Replace:
> hearing request within 7 days under 1-10-2-4(B)
with:
> hearing request within 7 days (3 for graffiti) under 1-10-2-4(B)

In `citations-local-CO.csv`, in `notes`, replace:
> Notice and 14 days to abate (3 for graffiti), hearing within 7 days;
with:
> Notice and 14 days to abate (3 for graffiti), hearing request within 7 days (3 for graffiti);

### edu-vehicles-englewood: MINOR (stale citation note on 15-9-1(A)(2))

Source, E.M.C. 15-9-1(A)(2): "No person shall store or work on any inoperable motor vehicle on a grass surface within the front yard or in or on any public property or right-of way, except that such vehicles may be temporarily maintained in the front yard, for the purposes of transport, loading, unloading, or other temporary activities. Such transport, loading, unloading, or other temporary activities shall not exceed eight (8) hours per day."

Round 1 limited the eight-hour exception to the front yard in the row. The 15-9 citation note still attaches it to public property too.

In `citations-local-CO.csv`, in `notes`, replace:
> none on front-yard grass or public property except temporary activity up to eight hours a day,
with:
> none stored or worked on on front-yard grass or public property, and in the front yard only temporarily, for transport, loading, unloading or other temporary activity up to eight hours a day,

### edu-household-definition-englewood: MINOR (no citation row for 8-2F-1, which the row cites)

Source, E.M.C. 8-2F-1: "There is hereby adopted by reference the International Property Maintenance Code 2024 Edition, including errata updates, published by the International Code Council, Inc., ... subject to the amendments set forth in EMC § 8-2C-2." 8-2F-2 amends only IPMC chapters 1, 3 and 6, so 404.4.1 and 404.5 apply as published.

The bodyText cites "Englewood Municipal Code section 8-2F-1" for the room-area limits. The row's citation rows cover the IPMC sections but not the adopting section, which has a citation row only under the property maintenance row.

In `citations-local-CO.csv`, add:
> edu-household-definition-englewood,LANDLORD_EDUCATION,0824785,"Englewood Municipal Code § 8-2F-1 (2024 International Property Maintenance Code adopted)",READ,NEEDS_REVIEW,,2026-12-04,,"Read whole 2026-12-04 (Ord. 23-2026). Adopts the 2024 IPMC subject to the city's amendments (printed in 8-2F-2, though 8-2F-1 points to 8-2C-2); 8-2F-2 amends only chapters 1, 3 and 6, so 404.4.1 and 404.5 apply as published."

## OK

- edu-utility-owner-liable-englewood
- edu-indoor-heat-englewood
- edu-sidewalk-snow-englewood
- edu-pet-limits-englewood
- edu-solid-fuel-high-pollution-days-englewood

## Place spot-check: five high-stakes rules

1. Knowingly renting to a covered registrant: E.M.C. 7-3-3(A), (B), 7-3-4, 7-3-5.
2. Short-term rentals: the license, the primary-residence rule and the owner's strict liability, E.M.C. 5-31-1(B), 5-31-2, 5-31-3(A)(2), 5-31-9(A), (D), (E), 16-4-4.E.1 to E.3.
3. The four-unrelated-adult household limit where the state controls: E.M.C. 16-13-2, against C.R.S. 29-20-111(3), (4).
4. Trash collection the lease can't shift: E.M.C. 15-7-3(B), (G), against C.R.S. 38-12-505(1)(b)(IX), 38-12-503(10), 38-12-506 and 6-1-737(4)(f).
5. Home growing in a rental: E.M.C. 7-6D-12(C) and 5-3D-19(A)(4)(c), with C.R.S. 18-18-406(3)(a)(II), (3)(b)(II) and 25-1.5-106(8.5)(a.5)(I).
