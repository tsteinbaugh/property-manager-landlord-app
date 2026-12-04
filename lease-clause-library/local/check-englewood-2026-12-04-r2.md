# Independent check, round 2 (SOP rule 80): 16 Englewood rows, 2026-12-04

Checker: a fresh agent that drafted none of the rows and didn't run round 1. Read only: no CSV edits, nothing fetched. Sources, all from disk:
- `~/local-corpus-build/CO/englewood/code-2026-12-03/derived/columns-joined.txt` (printed section by section with `tools/sec.py`, `python3 -I`), and the layout text `code-of-ordinances.txt` for page 833 (15-7-1 to 15-7-4). Sections read whole: 1-4-1; 1-4-2; 1-4-3; 4-4-2(S); 4-4-4-1; 4-4-4-2; 4-4-4-3(A) (all items) and (B); 5-3D-19; 5-7-1 to 5-7-4; 5-7-8; 5-7-12; 5-7-13; 5-31-1 to 5-31-9; 6-1-11; 6-1-12; 7-1A-1 ("Dog or Cat Owner"); 7-1A-6; 7-1A-10; 7-1A-14; 7-3-1 to 7-3-6; 7-6D-12; 8-1-10; 8-2F-1; 8-2F-2; 11-3-2; 11-6-2; 12-1-1(S) and the LSL definition; 12-1B-5; 12-1D-2; 12-1D-4; 12-2-3; 12-2-4; 12-2-6; 12-5-6; 12-8-10; 15-1-1; 15-1-2 (Weed, Trash Container, Inoperable Motor Vehicle, ORV, Responsible Party, Graffiti); 15-2-1; 15-3-2; 15-3-3; 15-3-4; 15-3-7; 15-4-1; 15-6-1; 15-7-1 to 15-7-4 (layout text); 15-9-1; 15-9-2; 15-10-1; 15-13-1; 15-15-1; 16-1-9; 16-4-4.E; 16-13-1(A)(1), (2) (household living; Boarding House—General); 16-13-2 (Household).
- 2024 IPMC base texts (`~/local-corpus-build/CO/_model-codes-2026-12-02/chrome/`): 301.2, 304.14, 404.4.1, 404.5, 601.2, 602.2, 602.3, 602.5.
- State corpus (2026 C.R.S., `~/local-corpus-build/CO/_state/statutes/`): 6-1-737(4); 12-115-116(2), (4); 12-155-118(2); 18-18-406(3)(a) to (c); 25-1.5-106(8.5)(a.5), (8.6)(a)(I.5); 25-7-106.3; 25-7-402; 25-7-405.5; 25-7-407(8); 29-20-111 (whole); 31-15-401(1)(c), (d); 38-12-503(10); 38-12-505(1)(b)(IX); 38-12-506; 42-4-304(20)(a).
- Library rows: `edu-municipal-utility-lien-co`, `edu-maintenance-duty-shift-co`, `edu-heating-duty-co`, `edu-cannabis-co`, `edu-no-sex-offender-occupancy-rule-co`.
- Round 1's report (`check-englewood-2026-12-04-r1.md`); the decision log's "Englewood: rows drafted", "Englewood rows: round 1", "Pattern check pending: trash service and the lease" (with its "Done" line) and "Pueblo rows: round 2"; the 71 Englewood citation rows in `citations-local-CO.csv`.

**Result: 0 serious and 7 minor findings in 7 rows (5 text replacements, 5 citation rows added); 9 rows OK.**

- **Round 1's fixes** (14 replacements in 10 rows) are all in the rows as written. Each matches its section, and none causes a new error. The 7-3-3(A)(d) date point now reads "is for the courts" with a cautious course. The marijuana row's added state-controls sentence matches 25-1.5-106(8.5)(a.5)(I) and (8.6)(a)(I.5), and the "for the courts" doubt has its cautious course of 12 plants. The lead row's 12-1B-5(D) and 12-2-4(B) sentences match the code.
- **The trash targeted fix and Pueblo round 2's "Same wording elsewhere" change** are both in `edu-trash-service-englewood`. The habitability sentence now carries 38-12-506's full conditions (good faith, separate signed writing, adequate consideration, no subsidy to the landlord, tenant's skills, no health or safety risk), and they match 506(1) and (3). The 6-1-737(4)(f) sentence matches (4)(a) and (f) as printed. "Utilities" isn't defined, so leaving billing at cost to the courts is right. Neither statute has a citation row for Englewood (minor, below).
- **City exceptions checked against the state rule on the same subject:**
  - Home grow: the city's 30-plant caregiver figure doesn't lift the state limit, and the row says so.
  - Household: 29-20-111 controls, and the row says so.
  - Registered offenders: there's no state rule on the subject, so the 7-3-4 exceptions are unaffected.
  - Lodging tax: the exemption is the city's own tax only, and the row says the state tax is separate.
  - Solid fuel: the city's temporary exemptions are stricter than 25-7-106.3's primary-heat exclusion.
  - Two rows state a city rule narrower than a state rule on the same subject: the city's installation rule reaches only permitted work, and its contractor exemption question leaves open work that state licensing law settles. Neither row says the state allows anything, so both are minor (below).
- **Quotes** match the column copy, and the layout text for 15-7, in every row. 16-13-2 reads "A household includes one or more persons ...". The row's quote begins at "one or more persons", so it's exact.
- **No row says local law overrides state law.** No title or bodyText has research or team notes, process words, rule numbers or row ids.
- **Penalties:** I checked each one against its chapter's own penalty provision again: 1-4-1(A), (E); 5-31-9(D), (E); 5-7-13(A); 6-1-11(F) (6-1-12 has none, so 1-4-1 applies); 8-1-10(A), (B), (D); 11-3-2(C)(5) (its own $50-$500, no jail); 12-1B-5(F); 16-1-9(D)(2)(d); 15-3-7; 15-4-1(C). Article 7-1A and chapter 7-3 have no penalty sections of their own. All of them hold.

## FINDINGS

### edu-short-term-rental-englewood: MINOR (5-31-3(A)(4)'s insurer notification dropped)

Source, 5-31-3(A)(4): "Insurance. Affidavit and a declarations page establishing notification to the property's insurer of its use as a STR and that it has STR liability coverage of at least one million dollars ($1,000,000)."

The row mentions only the coverage. The owner must also tell the insurer about the short-term rental use and show it by affidavit and declarations page. An owner whose policy is written for a long-term rental would miss this.

Replace:
> The application also needs proof of short-term rental liability insurance of at least $1,000,000,
with:
> The application also needs an affidavit and a declarations page showing that the property's insurer has been told of its use as a short-term rental and that it has short-term rental liability coverage of at least $1,000,000,

### edu-contractor-license-englewood: MINOR (state electrical and plumbing licensing reaches rentals, which the row leaves open)

Source, C.R.S. 12-115-116(2): "Nothing in this article 115 shall be construed to require any individual to hold a license before doing electrical work on his or her own property or residence if all such electrical work, except for maintenance or repair of existing facilities, is inspected as provided in this article 115; if, however, the property or residence ... is rental property that is occupied or is to be occupied by tenants for lodging, either transient or permanent, ... the owner shall be responsible for, and the property shall be subject to, all of the provisions of this article 115 pertaining to inspection and licensing, unless specifically exempted therein." (4): such property "is subject to all the provisions of this article 115 pertaining to inspection and licensing; except that the maintenance or repair of existing property specified in this subsection (4) is not subject to this article 115."

Source, C.R.S. 12-155-118(2): "Nothing in this article 155 requires an individual to hold a license to perform plumbing work on the individual's own property or residence ...; except that, if such property or residence ... is rental property that is occupied or is to be occupied by tenants for lodging, either transient or permanent, ... the owner is responsible for and the property is subject to the provisions of this article 155 pertaining to licensing, unless specifically exempted therein."

The row leaves open whether an owner doing unpaid work on their own rental "would engage in business as a contractor" under the city code. For electrical and plumbing work, state law already answers part of that. The owner's own-property exemption doesn't cover a rental occupied by tenants. The row's cautious course is consistent with this, but it doesn't say that this part of the question is settled by state law.

Replace:
> register with the city on proof of a state master's license (sections 5-7-3(C), 5-7-4(D)).
with:
> register with the city on proof of a state master's license (sections 5-7-3(C), 5-7-4(D)). State law separately settles part of the question for electrical and plumbing work: an owner's exemption from state electrical and plumbing licensing doesn't cover rental property occupied or to be occupied by tenants, so apart from maintenance or repair of existing electrical facilities and plumbing work the state law exempts for everyone, that work on a rental is subject to the state's licensing rules, and electrical work to its inspection rules too (C.R.S. 12-115-116(2), (4), 12-155-118(2)).

In `citations-local-CO.csv`, add:
> edu-contractor-license-englewood,LANDLORD_EDUCATION,0824785,"C.R.S. 12-115-116(2), (4), 12-155-118(2) (owner exemptions from state electrical and plumbing licensing; rental property)",READ,NEEDS_REVIEW,,2026-12-04,,"Read 2026-12-04 in the 2026 C.R.S. title 12 (state corpus). The own-property electrical exemption doesn't reach rental property occupied or to be occupied by tenants, which is subject to the article's inspection and licensing provisions, except maintenance or repair of existing facilities (116(2), (4)); the own-property plumbing exemption doesn't reach such rental property, which is subject to the article's licensing provisions unless specifically exempted (118(2)). Other plumbing exemptions in 118(6) not stated."

### edu-lead-service-lines-englewood: MINOR (12-1B-5(E)'s funding sentence for the after-sale replacement dropped)

Source, 12-1B-5(E): "All owners of property having any Customer-Service Line made of LSL or GRR shall be required to replace their Customer-Side Service Line within ninety (90) days after the sale or transfer of the property or change in property use from residential to commercial or industrial. The City will fund any LSL replacement of the Customer-Service Line to the extent the Lead Service Reduction Program has not been discontinued and subject to appropriation."

The row tells a buyer to plan the replacement but leaves out the next sentence of the code. That sentence says the city will fund a lead (LSL) customer-side replacement while the program lasts. A buyer could pay for work the city would fund.

Replace:
> If you buy a rental served by one, plan to replace it within 90 days.
with:
> If you buy a rental served by one, plan to replace it within 90 days. The code says the city will fund the replacement of a lead customer-side line (it doesn't say the same of a galvanized one) while the lead reduction program continues, subject to appropriation (section 12-1B-5(E)), so ask the utilities department before you pay for it yourself.

### edu-solid-fuel-high-pollution-days-englewood: MINOR (the city's installation rule reaches only permitted work; the state's rules on used devices and new or remodeled fireplaces don't depend on a permit)

Source, 6-1-12(B): "No person shall install a solid fuel burning device in any structure or building for which a building permit is issued unless such device is certified as a Colorado Phase III or a EPA Phase II woodstove."

Source, C.R.S. 25-7-405.5: "On and after January 1, 1993, no used wood-burning device shall be sold or installed in the program area unless such device meets the most stringent standards adopted by the commission pursuant to section 25-7-106.3 (1)."

Source, C.R.S. 25-7-407(8): "On and after January 1, 1993, any new or remodeled fireplace to be installed in any dwelling in an area subject to wood-burning limitations provided for in section 25-7-106.3 shall be one of the following: (a) A gas appliance; (b) An electric device; or (c) A fireplace or fireplace insert that meets the most stringent emissions standards for wood stoves established by the commission, or any other clean burning device that is approved by the commission."

Source, C.R.S. 25-7-106.3(1), (2): the limitations apply "only in those portions of the counties of Adams, Arapahoe, Boulder, Denver, Douglas, and Jefferson which are located in the AIR program area, as such area is defined in section 42-4-304 (20)"; "No regulation promulgated by the commission pursuant to subsection (1) of this section shall apply within any municipality which has in effect on January 1, 1990, an ordinance mandating restricted use of wood-burning stoves and fireplaces during those periods of time declared by the Colorado department of health to be high pollution days." C.R.S. 42-4-304(20)(a): the program area includes Arapahoe County, excluding "That portion of Arapahoe county that is east of Kiowa creek".

As written, the row lets a landlord think that installing or swapping a stove without a permit is outside any rule. State law bars a used noncertified device in the program area, and limits a new or remodeled fireplace in a dwelling, whether or not a permit issues. Whether 407(8) reaches Englewood, which has its own no-burn ordinance, depends on 106.3(2) and the ordinance's date. Neither source settles that, so it is for the courts.

Replace:
> No one may disconnect an approved gas appliance installed in a fireplace except to repair or replace it (section 6-1-12(B), (C), (E)).
with:
> No one may disconnect an approved gas appliance installed in a fireplace except to repair or replace it (section 6-1-12(B), (C), (E)). State law adds rules that don't depend on a building permit: no used wood-burning device may be sold or installed in the Denver-area program area, which takes in Arapahoe County apart from the part east of Kiowa Creek, unless it meets the state's most stringent standards, and a new or remodeled fireplace installed in a dwelling in an area subject to the state's wood-burning limits must be a gas appliance, an electric device, or a fireplace or insert meeting the state's most stringent wood stove standards or another clean-burning device the state approves (C.R.S. 25-7-405.5, 25-7-407(8), 25-7-106.3(1), 42-4-304(20)(a)). Whether that fireplace rule reaches Englewood, which has its own no-burn ordinance, is for the courts (C.R.S. 25-7-106.3(2)), so the cautious course is to install only a certified stove or insert, or a gas or electric unit, with or without a permit.

In `citations-local-CO.csv`, add:
> edu-solid-fuel-high-pollution-days-englewood,LANDLORD_EDUCATION,0824785,"C.R.S. 25-7-106.3, 25-7-405.5, 25-7-407(8), 42-4-304(20)(a) (wood-burning limits; used devices; new or remodeled fireplaces; program area)",READ,NEEDS_REVIEW,,2026-12-04,,"Read 2026-12-04 in the 2026 C.R.S. titles 25 and 42 (state corpus). No-burn limits only in the AIR program area portions of six counties, not for a primary heat source, with Phase III exemptions (106.3(1)); commission rules don't apply in a municipality with a high-pollution-day ordinance in effect January 1, 1990 (106.3(2)); no used wood-burning device sold or installed in the program area unless it meets the most stringent standards (405.5; 'program area' not defined in part 4, read with 106.3(1)); a new or remodeled fireplace in a dwelling in an area subject to the 106.3 limits must be gas, electric, or a certified fireplace or insert or other approved clean-burning device (407(8)); program area includes Arapahoe County except east of Kiowa Creek (42-4-304(20)(a)(II)). Whether 407(8) reaches Englewood under 106.3(2) is for the courts."

### edu-vehicles-englewood: MINOR ("one may be kept" can be read as a count)

Source, 15-9-1(A)(2): "except that such vehicles may be temporarily maintained in the front yard, for the purposes of transport, loading, unloading, or other temporary activities." (A)(4): "One (1) inoperable motor vehicle may be stored in a rear or side yard ..."

Round 1's fix reads "one may be kept in the front yard only temporarily". The next sentence uses "One" as a count ("One may be stored in a rear or side yard"), so a reader could take the front-yard exception as limited to one vehicle. The code sets no number for it.

Replace:
> one may be kept in the front yard only temporarily
with:
> an inoperable vehicle may be kept in the front yard only temporarily

### edu-trash-service-englewood: MINOR (no citation rows for the state habitability and fee statutes the row relies on)

Source, C.R.S. 38-12-505(1)(b)(IX): "An adequate number of appropriate exterior receptacles for garbage, waste, and rubbish, in good repair and scheduled to be serviced and emptied at sufficient intervals to ensure containment and proper disposal of all trash, waste, and rubbish"; 38-12-503(10): "Except as set forth in this part 5, any agreement waiving or modifying any right ..."; 38-12-506(1), (3) as quoted in the Pueblo round 2 report.

Source, C.R.S. 6-1-737(4): "A landlord or the landlord's agent shall not require a tenant to pay a fee, charge, or amount: (a) Related to the provision of utilities that is above the amount charged by the utility provider for service to the tenant's dwelling unit, except ...; ... (f) For a good, service, or property necessary to comply with the responsibilities or obligations of a landlord or the landlord's agent, including the landlord's responsibility to provide a habitable living environment in accordance with section 38-12-503".

The text is right. The Englewood citation rows have no line for 38-12-503(10), 505(1)(b)(IX), 506 or 6-1-737(4), which the row cites.

In `citations-local-CO.csv`, add:
> edu-trash-service-englewood,LANDLORD_EDUCATION,0824785,"C.R.S. 38-12-503(10), 38-12-505(1)(b)(IX), 38-12-506 (habitability: exterior trash receptacles; waivers void; single-family exception)",READ,NEEDS_REVIEW,,2026-12-04,,"Read 2026-12-04 in the 2026 C.R.S. title 38 (state corpus). Uninhabitable if it substantially lacks adequate exterior receptacles in good repair, scheduled to be serviced and emptied at sufficient intervals (505(1)(b)(IX)); an agreement waiving or modifying a habitability right or obligation is void except as part 5 sets out (503(10)); a single-family residence for which the landlord receives no governmental subsidy may shift specific work by a good-faith writing separate from the rental agreement, signed and supported by adequate consideration, with a tenant who has the skills (506(1)), never one endangering the tenant's health or safety (506(3)). Targeted fix and Pueblo round 2 wording, 2026-12-04."

In `citations-local-CO.csv`, add:
> edu-trash-service-englewood,LANDLORD_EDUCATION,0824785,"C.R.S. 6-1-737(4)(a), (f) (no charge for a good or service needed to meet the landlord's obligations; utility charges at the provider's price)",READ,NEEDS_REVIEW,,2026-12-04,,"Read 2026-12-04 in the 2026 C.R.S. title 6 (state corpus). A landlord may not require a tenant to pay for a good, service or property necessary to meet the landlord's obligations, habitability under 38-12-503 included ((4)(f)), or a utility charge above the provider's charge for the unit except under 38-12-801(3)(a)(VI) or (4.5) ((4)(a)). Utilities isn't defined, so whether trash collection billed at cost is a utility charge is for the courts (targeted fix, 2026-12-04)."

### edu-weeds-englewood: MINOR (no citation row for 15-7-1(E) and 1-4-3(A), which the row cites)

Source, 15-7-1(E): "No occupant, lessee, or owner of real property shall sweep into, or deposit in, any gutter, street, alley or public place the accumulation of grass clippings, leaves, branches or trash from his or her building, sidewalk or driveway, except as provided in subsection 15-7-3(E)." Source, 1-4-3(A): "The occupant of any premises upon which a violation of any provisions of this Code or of any code adopted hereby is apparent ... shall be deemed prima facie responsible for the violation so evidenced, and subject to the penalty provided therefor."

The text is right. The trash row has citation lines for both sections, but the weeds row has none.

In `citations-local-CO.csv`, add:
> edu-weeds-englewood,LANDLORD_EDUCATION,0824785,"Englewood Municipal Code § 15-7-1(E) (no sweeping yard waste into the street); § 1-4-3(A) (presumption of responsibility)",READ,NEEDS_REVIEW,,2026-12-04,,"Read whole 2026-12-04 (15-7-1 against the layout text, page 833). No occupant, lessee or owner sweeps or deposits grass clippings, leaves, branches or trash into any gutter, street, alley or public place (15-7-1(E)); the occupant of premises where a violation is apparent is prima facie responsible (1-4-3(A))."

## OK

- edu-registered-offenders-englewood
- edu-lodging-tax-englewood
- edu-utility-owner-liable-englewood
- edu-property-maintenance-code-englewood
- edu-indoor-heat-englewood
- edu-home-marijuana-grow-englewood
- edu-sidewalk-snow-englewood
- edu-pet-limits-englewood
- edu-household-definition-englewood
