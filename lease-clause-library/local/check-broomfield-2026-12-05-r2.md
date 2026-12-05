# Independent check, round 2 (SOP rule 80): 18 Broomfield rows, 2026-12-05

Checker: a fresh agent that drafted none of the rows and did not do round 1. Read only: no CSV edits, nothing fetched, no git. Sources, all from disk:
- Municipal Code publication PDF (Supp. No. 54, through Ord. No. 2304), `~/local-corpus-build/CO/broomfield/code-2026-12-03/`, through its derived texts (`derived/layout-all.txt`, `derived/reading-order-joined.txt`, `derived/reading-order.txt`) plus my own per-page two-column split of the layout text. Read for this round: 1-12-020; 1-13-020(C), 1-13-030; 3-38-090, 3-38-100; 6-52-010 and the Title 6 chapter list (6-20 Unlawful Attacks, 6-32 Cruelty to Animals); 8-04-010 to 8-04-028 and 8-04-160 (layout pp. 398-401); 8-17-040; 8-50-010; 9-56-050; 9-84-010; 10-12-080, 10-12-110; 12-32-010; 15-03-030(B); 17-32-160(D); 17-50-050 to 17-50-070.
- Ordinance No. 2310: `~/local-corpus-build/CO/broomfield/municode-chrome-2026-12-05/O-2310-transcript.txt` (treated as the source for 2310) and its README.
- 2026 C.R.S. (`~/local-corpus-build/CO/_state/statutes/`): 6-1-737(4), (4.5); 29-20-111 (whole); 29-35-402(16), (18), (21); 29-35-403 (whole).
- The VERIFIED `edu-trash-removal-arvada` row (state paragraph compared); the parent sentence of `edu-no-sex-offender-occupancy-rule-co` in `lease-clauses.csv` (found once, as quoted in the notes).
- **Quote check:** my own script (`python3 -I`, paths as arguments) pulled every double-quoted passage from the 18 bodies and every single-quoted passage of 12 or more characters from their notes (122 in all) and searched them, normalized for whitespace, hyphens and curly quotes, in the reading-order text, the column split, the layout text, all C.R.S. titles and the 2310 transcript (bracketed deletions and `**` marks removed). Every body quote was found. The 17 notes passages not found are all the rows' own wording, earlier wording, a parent row's sentence, or the paraphrase 'different penalty specifically prescribed' (the code reads "different penalty is specifically prescribed"); none is presented as code text in a body. Four planted near misses ("liable for all charges and fees", "This fee shall apply to every unit", "punishable by a fine only as provided in 1-12", "containing eight (8) or more units") were all reported missing. The quoted passages in my replacements were checked the same way (found), with two planted negatives ("the fees for opting out of waste services", "punished by a fine only") reported missing. Every replacement's old text below was checked by script to occur exactly once in its field.

**Round 1 applied:** all 38 replacements are in place (new text present, old text gone) and all 22 new citation rows are in `citations-local-CO.csv` exactly as given, checked by script against round 1's report.

**Result: 0 serious, 4 minor findings in 4 rows (trash, pets, sex offender residency, nuisance), plus 1 minor finding on the citation file; 14 rows OK. Counts by row: OK 14 / MINOR 4 / SERIOUS 0.**

- **Round 1's "For round 2" list:**
  - The three serious rows' new sentences read against their sources: pets against 6-52-010(B) (fine only, "as provided in 1-12"), correct, but see finding 2 on the scope of "the city's animal rules"; vehicles against 8-50-010 (fine of not more than $500, no jail, chapter 8-20 has no penalty of its own) and 17-50-050's three conditions, correct; sex offender residency against 17-50-050 and C.R.S. 29-20-111(2)-(4) ("A local government shall not limit the number of people who may live together in a single dwelling based on familial relationship"; (4) includes a "city and county"), correct, with "for the courts" and the cautious course. The same 17-50-050 line in the occupancy and ADU rows matches the code.
  - Each "Penalties" paragraph against its title's own penalty section: STR 5-39-120; lodging 3-38-090 (Title 3's chapter 3-04 penalties are covered by "Unless a section sets its own penalty"); housing code 15-03-150(D); solid fuel, weeds, smoking 8-50-010; trash 8-04-160 and 8-50-010; vehicles 8-50-010, 17-50-070, 10-12-110; towing 1-12-020 (no Title 10 penalty chapter); snow 12-04-030(H); sidewalk repair 12-32-010 and 12-08-030(D); occupancy and ADU 17-50-070; pets 6-52-010(B). Two paragraphs leave out a section that sets the penalty for a rule the row states: Title 9's 9-84-010 in the nuisance row and 9-56-050 in the sex offender row (findings 3 and 4). The water and housing discrimination rows have no penalty paragraph, as their notes explain.
- **No local offense is called identical to a state one;** each 1-12-020(B) statement is given as written. No row says a local rule makes a state row untrue. No research or process words, rule numbers or row ids in any title or body (scanned by script), and no title names the place.

## FINDINGS

### 1. edu-trash-removal-broomfield: MINOR (Ord. No. 2310 sets out 8-04-028(B) with different wording from the code, which answers the question the row leaves "for the courts"; stale notes)

The redraft checks out against the transcript on every other point: 8-04-026(B) "three (3) or more units", new (D) and (E); the per-unit fee ("This fee shall apply to each unit in a multi-unit residence"); the owner's liability quote, which matches; the designated bill recipient; billing "by the city contracted hauler directly or by the City" for opt-outs, with the water and sewer billing struck (the drafter's reading is stated in the notes and is reasonable); 8-04-029 left out; effective July 1, 2026. The state paragraph matches the VERIFIED Arvada row except for the billing words, and C.R.S. 6-1-737(4)(f) reads as stated.

The problem is 8-04-028(B). Supp. 54 (layout p. 399, Ord. No. 2242) reads: "The fees for waste services and the charge for city utility services are hereby declared to be parts of one debt to the city". Ord. No. 2310 sets out (B), with no change marked, as: "The fees for opting out of residential refuse collection services and the charge for city utility services are hereby declared to be parts of one debt to the city ... except that water service shall not be disconnected for non-payment of the residential refuse collection minimum service fees nor shall a lien be put upon the property." The README and the notes call (B) "unchanged", which is true of the markup but not of the text against the code. Round 1's "whether that bar reaches the ordinary trash fee is for the courts" rested on the code's broader "fees for waste services". Section 1 of 2310 amends chapter 8-04 "to read as follows", so from July 1, 2026 the one-debt clause names only the opt-out fee, and the ordinary fee for the city's own service isn't part of that debt at all. The row's first clause already follows 2310. Its "for the courts" tail now asks a question the adopted text doesn't raise. That is harmless to a landlord (the advice is only more cautious), so it's rated minor. Notes item (4) also still describes the old billing words.

Replace (edu-trash-removal-broomfield, bodyText):
> (section 8-04-028(B)); whether that bar reaches the ordinary trash fee is for the courts, so the cautious course is to keep the trash fee paid as you would the water bill.

with:
> (section 8-04-028(B), as set out in Ordinance No. 2310). As set out there, the one-debt rule names only the opt-out fee, not the fee for the city's own trash service.

Replace (edu-trash-removal-broomfield, notes):
> (B) unchanged, and its first clause is now stated as written

with:
> (B) shows no change marked, but 2310 sets it out with 'The fees for opting out of residential refuse collection services' where the Supp. 54 text reads 'The fees for waste services' (round 2, checker 2026-12-05: the ordinance as adopted controls from July 1, 2026, so the one-debt clause names only the opt-out fee and the body's 'for the courts' on the ordinary fee is dropped); its first clause is now stated as written

Replace (edu-trash-removal-broomfield, notes):
> (water-bill wording changed to 'billed by the hauler or with the water bill')

with:
> (water-bill wording changed to 'billed by the hauler or by the city', after Ord. No. 2310)

### 2. edu-pet-limits-broomfield: MINOR ("the city's animal rules" is broader than 6-52-010(B))

6-52-010(A) makes violations of chapters 6-20 (Unlawful Attacks) and 6-32 (Cruelty to Animals) misdemeanors punished under chapter 1-12, jail included. Only (B), "any other provisions of this title", is fine only. The sentence "A conviction under the city's animal rules is punishable by a fine only ... with no jail" reads as covering every animal rule, so a landlord could take a tenant's dog attack or a cruelty charge to carry no jail. The row's own rules (6-24, 6-28) are fine only, so narrowing the words fixes it.

Replace (edu-pet-limits-broomfield, bodyText):
> A conviction under the city's animal rules is punishable by a fine only

with:
> A conviction under these animal rules is punishable by a fine only

### 3. edu-nuisance-broomfield: MINOR (Title 9's penalty section, 9-84-010, not named for the peace and noise rules)

9-84-010: where a Title 9 section sets "no definite fine or penalty ... any person who is convicted of a violation of any such section shall, for each offense, be punished as provided in chapter 1-12". The figures the row gives for 9-34-020 and 9-36 are right, but they rest on 9-84-010, which only the notes and a citation line name (the same point round 1 made for 12-32-010).

Replace (edu-nuisance-broomfield, bodyText):
> while property nuisance violations are punished under chapter 1-12 (section 8-17-040).

with:
> while property nuisance violations are punished under chapter 1-12 (section 8-17-040), as are the disturbing-the-peace and noise rules (section 9-84-010).

### 4. edu-sex-offender-residency-broomfield: MINOR (the distance rule's own penalty section, 9-56-050, not named)

9-56-050: "Any person who violates any of the provisions of this chapter shall be punished by a fine or imprisonment or both in accordance with the provisions of section 1-12-20, B.M.C." (sic, for 1-12-020). The penalty paragraph gives the general penalty without naming the section that applies it to the sexually violent predator rule.

Replace (edu-sex-offender-residency-broomfield, bodyText):
> the state sentence controls (Broomfield Municipal Code section 1-12-020(A), (B)).

with:
> the state sentence controls (Broomfield Municipal Code section 1-12-020(A), (B)); the sexually violent predator rule is punished under that section (section 9-56-050).

### 5. Citation file: MINOR (four citation notes left behind by round 1 and the 2310 redraft)

The trash row's code line still gives the eight-unit exclusion and "no water shutoff or lien for refuse fees"; the 2310 line doesn't record the (B) wording difference; the vehicles and sex offender lines still describe the zoning misdemeanor without its conditions (the ADU line was already corrected).

Replace (citations-local-CO.csv, `edu-trash-removal-broomfield` the §§ 8-04-020, 8-04-025 to 8-04-028 line, notes):
> exclusions (commercial, 8+ units, HOA group accounts); self-hauling; fees, one debt with water and sewer, no water shutoff or lien for refuse fees;

with:
> exclusions (commercial, 8+ units until Ord. No. 2310, HOA group accounts); self-hauling; fees, opt-out minimum service fee, one debt with utility charges, no water shutoff or lien for the minimum service fees;

Replace (citations-local-CO.csv, `edu-trash-removal-broomfield` the Ordinance No. 2310 line, notes):
> water-bill billing struck.

with:
> water-bill billing struck; (B) set out, no change marked, with 'The fees for opting out of residential refuse collection services' where Supp. 54 reads 'The fees for waste services' (round 2).

Replace (citations-local-CO.csv, `edu-vehicles-parking-broomfield` the §§ 17-32-080, 17-34-070, 17-50-050, 17-50-070 line, notes):
> zoning violations misdemeanors under 1-12.

with:
> a zoning violation a misdemeanor after an order to remove it and ten days without compliance; punished under 1-12.

Replace (citations-local-CO.csv, `edu-sex-offender-residency-broomfield` the §§ 17-50-050, 17-50-070 line, notes):
> Read 2026-12-05. Misdemeanor; punished under 1-12.

with:
> Read 2026-12-05. Misdemeanor after an order to remove a violation and ten days without compliance; punished under 1-12.

No new citation rows: 9-84-010 is already in the nuisance row's peace and noise line, and 9-56-050 is in the sex offender row's 9-56 line ("penalty under 1-12").

## OK rows (text checked; no change)

`edu-short-term-rental-broomfield`, `edu-lodging-tax-broomfield`, `edu-housing-code-broomfield`, `edu-solid-fuel-rental-heat-broomfield`, `edu-water-sewer-owner-liable-broomfield`, `edu-weeds-rubbish-broomfield`, `edu-vehicles-parking-broomfield`, `edu-private-property-towing-broomfield`, `edu-sidewalk-snow-broomfield`, `edu-sidewalk-repair-broomfield`, `edu-housing-discrimination-broomfield`, `edu-dwelling-occupancy-broomfield`, `edu-accessory-dwelling-broomfield`, `edu-smoking-public-places-broomfield`. Round 1's edits to them read correctly against the code and the C.R.S.: the ADU row against 29-35-402(16), (18)(b), (21)(a) and 403(2)(b)(I)-(II), (2)(c), (3)(g) and 17-32-160(D) ("in all cases ... up to 500 square feet"); the vehicles row against 10-12-110 ("in addition to the remedies stated above") and 1-13-030(G), (L), (P); the sidewalk repair row against 12-32-010; the lodging row's lien against 3-38-100.

## For round 3
- Apply findings 1 to 5. Then re-read the trash row's "Unpaid fees" bullet against the 2310 transcript's (B), and confirm the decision log's and README's "(B) unchanged" are qualified, since both are Claude Code's own records (not edited here).
- Leads unchanged: the Uniform Housing Code 1997 base text; Ord. Nos. 2300 and 2301 (titles only) against the vehicles row.
