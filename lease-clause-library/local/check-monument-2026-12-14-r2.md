# Monument town (GEOID 0851800): independent check, round 2 (2026-12-14)

Scope: the 15 Monument rows in `local-clauses-CO.csv` (ids ending `-monument`, first lines 10360 to 10522; all LANDLORD_EDUCATION, NEEDS_REVIEW, inactive, ADDS) and their 75 lines in `citations-local-CO.csv` (5390 to 5464), as they stand after commit 6957918 (round 1 applied). I read the three Monument sections of the decision log ("drafting", "Municode read in Taylor's local Chrome", "round 1 applied") and round 1's report. I did not draft these rows, apply round 1, or run round 1. I read them against:

- the 22 Chrome files (`~/local-corpus-build/CO/monument/chrome/`, each header's cut point) and the town's text files (`txt/`);
- the Department of Revenue rate workbook (shared strings read by me) and the DR 1003 transcript;
- the saved 2026 C.R.S. (titles 18, 29, 31, 38, 39, 43; last match of each heading);
- Castle Rock's VERIFIED `edu-town-water-utilities-castle-rock` (the utility shutoff sentence).

I edited no row and made no web or browser request.

**Result: 0 serious and 6 minor findings.** The round isn't clean, but nothing in it is serious. Every round 1 change I read matches its source and line, including S1 and S2. Five of the six findings come from the lighter pass (a dropped exception or a missing rule). One comes from round 1's own wording: m5's new building-row text says "isn't settled here", a research phrase in bodyText (m3 below). The water row, which had both serious findings, is now clean.

## Integrity

- **Round 1's write.** A field-by-field compare of `local-clauses-CO.csv` at 6957918^ and now shows only bodyText and notes changed, in 13 Monument rows (1,100 rows before and after, no other row touched). Titles are unchanged.
- **Hashes.** All 22 `chrome/` files match `SOURCES.txt` (22 OK). m14's correction line is appended at the end, and the original header is unchanged.
- **`check-local.py`:** `check-local: OK`.
- **Quote check (my own, `scratchpad/qc2/qc.py`, `python3 -I`):**
  - **Method:** I checked every double-quoted passage in the 15 titles and bodies, split at ellipses and normalized for quote marks, dashes, NFKC, whitespace and the C.R.S. page breaks. I searched for each in the 22 Chrome files, the town's 58 text files, C.R.S. titles 18, 29, 31, 38, 39 and 43, and the DR 1003 transcript. (`derived/` was left out, since it holds an earlier near-miss list.)
  - **Result:** 181 passages, 180 found. The one miss is "MONUMENT PIF", which is shared string 857 in the workbook.
  - **Near-misses:** I planted 30, kept in `scratchpad/qc2/nm.txt` outside the corpus, aimed at round 1's new text. All 30 were absent. Among them:
    - "No person shall resell water purchased from the water system."
    - "the water services to the property may be shut off immediately"
    - "or payment arrangements have been approved by the Town Manager"
    - "provided that the dispute was the subject of a prior dispute or resolution"
    - "Hosing down driveways and roadways for irrigation."
    - "Any person or entity that is a Town engaged business, as defined in Section 3.08.030"
    - "Penalty of $25 or 10% of the tax due, whichever is greater"
    - "securely fenced with a solid fence at least six feet high"
    - "A person served with a citation or penalty assessment notice may file a notice of appeal within ten days"
    - "Construction projects shall be subject to the maximum permissible noise levels for Business Campus zones"
    - the group-home sex-offender sentence ending "by blood or marriage"
    - "based solely on its compliance with subjective standards set forth in local laws"
    - "If an animal is declared a vicious dog, it no longer qualifies as a grandfathered animal under this section."
    - "The requirements of issuing a written order in person or by certified mail to the violator or property owner shall not apply"
    - "Unlawful removal or exclusion includes the termination of utilities"
    - "only if the municipality notifies the property owner or tenant of the nuisance before a fine or other liability is imposed"
  - **True controls:** both found ("Separate water and sewer taps shall not be permitted for ADUs"; "No person shall resell water received from the water system.").
- **Research notes in bodyText.** I searched all 15 titles and bodies for "not read", "wasn't read", "unread", "corpus", "LEAD", "Chrome", "saved text", "not reached", "excerpt", "table of contents", "drafting", "checker", "get_page_text", "round 1", "check round", "past the cut", "cut off" and "settled here". There is one hit, the building row's "isn't settled here" (m3). The other hits are ordinary words: "cut off" in the water row means water being cut off, and "lead" in the short-term rental row is the verb.
- **Cut-off code.** No row states anything past a file's cut or outside an excerpt. The marijuana row's "The written order the town otherwise serves ..." rests only on (J)(1)'s own words. It states nothing from 18.01.180, which wasn't saved.

## The two serious fixes, read against the source

- **S1** (`edu-town-water-monument`). 13.04.170(G) (title 13 line 412) is quoted exactly. The course is safe and clear: include water in the rent; or, if the tenant repays, get the town's written answer first and pass on only the actual charges, with no markup. "isn't settled by the code" is accurate, since the code doesn't define "resell". The utility sentence matches Castle Rock's VERIFIED wording and 38-12-510(1): "Unlawful removal or exclusion includes the willful termination of utilities", in a section that bars removal "without resorting to court process". The "Colorado's entry on utility shutoffs" pointer is Castle Rock's. Clean.
- **S2** (same row). The 13.08.080 default sentence (line 580) is paraphrased in order: default by the twenty-first of the third month, waived late fees assessed, a shut-off fee added. Its operative words, "the water services to the property will be shut off immediately", are quoted exactly. Against 13.08.100 (lines 597 to 605): that section's hour, holiday and cold-weather limits govern when "The Town shall disconnect utility service for nonpayment", and its notice of intent appears only in (B)'s "to avoid a service disconnection". The row states those limits in the next bullet without tying them to any one kind of shut-off, so it neither says they apply to a default nor that they don't. See question 2. Clean.

## Answers to the 7 questions

1. **S1 and 13.04.170(G)'s second sentence.** No addition is needed. The sentence ("No water from the water system may be used on or at any premises other than the water using property specified in the application for water service") limits use to the premises named in the application. An ADU must be on the same lot as the main use and may not have its own tap ((D)(2)(b), (c)), so its water is used on the same property. The ADU row already sends the landlord to the Water Department for how the unit is metered and billed. A second unit on a different lot would need its own application in any case. Adding the sentence to the water row would raise a doubt the code gives no reason for.
2. **S2, "at once".** It doesn't overstate. The code says "immediately", and the row says a missed payment "can" leave the tenant without water at once. Whether 13.08.100's limits also govern a default shut-off isn't said. Since the row's advice is to make every payment on time, the open point changes nothing the landlord should do. No change.
3. **m3(3), stating both reconnection rules.** It's the right course. The two provisions do differ: 13.08.080 says water "shall not be turned on until all delinquent water payments have been made or payment arrangements have been approved by the Finance Director", while 13.08.100(B) says "shall not be reconnected unless and until all outstanding utility service charges, penalties, and fees are paid in full". The row puts the stricter rule first, as the rule, and presents 13.08.080's alternative as what that section "also lets" happen. That is accurate to each section, and it leads with the cautious reading. Picking one would be a reading the code doesn't settle. No change.
4. **m4, the four example uses.** The selection is fair, and so is calling them outdoor uses: 13.04.120(A) itself says "specific outside uses of water". One example is wider than its item. Item 5 is "Hosing down driveways and roadways for dust control", and the row's "hosing down driveways" drops the purpose (m2).
5. **m6, "Relatives" in the title.** It's acceptable shorthand. A title names the rule's two branches, and the body now states the definition exactly, including that it doesn't mention adoption or foster care. No change.
6. **m8, citing 2.36.535(A), (B).** It fits. (A) gives the five days, the "jurisdictional prerequisite" and the bar, which support "only". (B) gives "made in writing and filed with the Municipal Court". The sentence draws on both.
7. **m13, "ask the town" for a tenant in an ADU.** It's the right course, and it covers all three ADU forms, each for a different reason:
   - **Detached ADU:** (C)(1) excludes accessory buildings from a primary residence, and (C)(2)(c) bars growing in "ancillary or accessory buildings".
   - **Attached or internal ADU:** it isn't a building of its own, but whether a home with one is still a "single-family detached dwelling unit" under (A)(1), or becomes an "attached residential development" under (C)(2)(a), isn't said.

   The sentence names (A)(1) and (C)(1). That is enough to support "ask the town", and the course doesn't depend on which reason applies. No change.

## Findings

### Serious

None.

### Minor

**m1. Taxes: the title still says "to a Person"** (`edu-sales-tax-monument`, line 10360).

- Round 1's m1 made the body "natural person". The title still reads "Lodging of 30 Days or More to a Person Is Exempt".
- 1.04.020 defines "Person" to include a firm, corporation or other entity, so the title is wider than 3.09.060(FF)'s "any natural person", and the body's own advice for a company tenant contradicts it.
- **Fix:** in the title, replace "Lodging of 30 Days or More to a Person Is Exempt" with "Lodging of 30 Days or More to a Natural Person Is Exempt".

**m2. Watering: "hosing down driveways" drops "for dust control"** (`edu-watering-schedule-monument`, line 10387; question 4).

- 13.04.120(A)(5) (title 13, line 254): "Hosing down driveways and roadways for dust control." The row's example is wider than the item.
- **Fix:** in the Emergencies bullet, replace "washing a building's exterior and hosing down driveways, are prohibited" with "washing a building's exterior and hosing down driveways for dust control, are prohibited".

**m3. Building: a research phrase in bodyText** (`edu-building-permits-monument`, line 10402).

- Round 1's m5 text reads "(whether the regional building code's secondary codes include one isn't settled here)". "Here" refers to our research, not to anything a landlord can act on. That is the "wasn't read" kind of wording that belongs in notes.
- **Fix:** replace "The code's buildings title names no property maintenance code of its own (whether the regional building code's secondary codes include one isn't settled here); the nuisance chapters reach a building's condition:" with "The code's buildings title names no property maintenance code of its own; ask the Pikes Peak Regional Building Department whether the regional building code it adopts includes one. The nuisance chapters reach a building's condition:". In the notes, add "Round 2 (2026-12-14): the regional building code's secondary codes weren't read; whether they include a property maintenance code is open (check round 2, m3)."

**m4. ADU: the code's historic-property and easement rules, and the statute's historic commission exception, are missing** (`edu-accessory-dwelling-monument`, line 10420).

- **What the code and statute say:**
  - 18.03.340(D)(2)(d) (18.03 file, line 1242): "Where the principal building is designated as a historic property ... an ADU shall be permitted only in compliance with applicable historic preservation standards and procedures."
  - (D)(2)(e) (line 1246): an ADU may not encroach on recorded easements without a license.
  - C.R.S. 29-35-402(5)(b) makes an exception to (5)(a): an administrative approval process "may require an appointed historic preservation commission to make a decision, or to make a recommendation", for a designated historic property, where the state has certified the local government. 403(3)(h) likewise keeps a historic district's standards.
  - The row's new 402(5)(a) sentence says "no decision by an elected or appointed body" without that exception. The exception matters for a historic property inside a historic district, which isn't an exempt parcel.
- **Fix:**
  1. After the "Covenants." bullet insert: "- **Historic properties and easements.** Where the main building is designated a historic property (listed on the National Register of Historic Places or the Colorado State Register of Historic Properties, or a contributing structure or landmark designated by the town), an ADU is permitted only in compliance with the historic preservation standards and procedures that apply, and an ADU may not encroach on a recorded easement unless the town or the easement holder has granted a license ((2)(d), (e))."
  2. Replace "with no public hearing and no decision by an elected or appointed body or a hearing officer (402(5)(a));" with "with no public hearing and no recommendation or decision by an elected or appointed body or a hearing officer, except that a certified local government's historic preservation commission may decide or recommend on a property designated historic (402(5)(a), (b));".
  3. Citation line 5437: "C.R.S. 29-35-402(5)(a), (9)," → "C.R.S. 29-35-402(5)(a), (b), (9),", and "29-35-403(1) to (4)" stays.
  4. The citation line for 18.03.340(D): add to the notes "(D)(2)(d) historic properties, (e) easements (check round 2, m4)".

**m5. Nuisance: denying an inspector entry is itself unlawful** (`edu-nuisance-monument`, line 10458).

- 8.04.080(F) (8.04 file, line 199): "It is unlawful for any owner or occupant of the building or premises to deny entry to any authorized inspector with a warrant or to resist reasonable force used by an authorized inspector with a warrant acting pursuant to this Section."
- (G)(3) (line 215) says the same for an emergency or exigent circumstances.
- The row states the warrant and emergency entry rules, but not this duty, which falls on both the landlord and the tenant.
- **Fix:** after "and the town doesn't compensate the owner for damage from reasonable force used with a warrant (section 8.04.080)." insert " It is unlawful for an owner or occupant to deny entry to an inspector who has a warrant, or who enters in an emergency, or to resist the reasonable force used to enter (section 8.04.080(F), (G)(3))."

**m6. Pets: the three-animal cautious course collides with the four-hen allowance** (`edu-pets-monument`, line 10513).

- The kennel definition counts "four or more animals of more than four months of age" (18.07.110). The row's cautious course is "no more than three animals over four months on the premises". The Chickens bullet allows up to four hens in SFD-1 and SFD-2 (6.08.060).
- Read together, the row bars what its own next bullet allows. Neither the definition nor 6.08.060 says whether hens count as "animals" for a kennel.
- **Fix:** replace "so the cautious course is no more than three animals over four months on the premises unless the Planning Department confirms more are allowed." with "so the cautious course is no more than three animals over four months on the premises unless the Planning Department confirms more are allowed; the definition doesn't say whether chickens kept under the town's chicken rules count, so ask the Planning Department before allowing a tenant both pets and chickens."

## Lighter pass over all 15 rows

- **Clean:**
  - `edu-town-water-monument`
  - `edu-snow-monument`
  - `edu-household-definition-monument`
  - `edu-short-term-rental-monument`
  - `edu-weeds-monument`
  - `edu-trash-junk-monument`
  - `edu-noise-monument`
  - `edu-parking-vehicles-monument`
  - `edu-home-marijuana-grow-monument`
- **Checked and found sound:**
  - may/must and if/only-if in the lien (13.08.080 "shall be prepared and filed" now "prepares and files"), the appeal ("only", from 2.36.535(A)'s bar) and the 8.28.040(B) proviso;
  - who each duty reaches: 8.28.045(B) "owner or tenant", 8.24.060 "owner, lessee, or renter", 9.12.030(C) premises "owned, possessed, or under one's management or control", and 1.04.020 stated with its condition in snow and weeds;
  - the 18-18-406(3)(a)(II) sentence against the statute (title 18, line 106253 on), worded as Colorado Springs' VERIFIED row;
  - the group home sentence against 18.04.130(A) and the definition (18.07 line 379);
  - the 402(17) paraphrase against (17)(b)(II), (III).
- **Not a finding, noted:**
  - The weeds row's 1.04.020 paraphrase says "unless a section provides otherwise", where the code says "expressly provided". The row's "may reach" already carries the doubt.

## Closing list

| Row | Round 2 | Status |
|---|---|---|
| `edu-sales-tax-monument` | m1 | VERIFIED after m1's title fix |
| `edu-town-water-monument` | none | VERIFIED now |
| `edu-watering-schedule-monument` | m2 | VERIFIED after m2's fix |
| `edu-snow-monument` | none | VERIFIED now |
| `edu-building-permits-monument` | m3 | VERIFIED after m3's fix |
| `edu-household-definition-monument` | none | VERIFIED now |
| `edu-accessory-dwelling-monument` | m4 | VERIFIED after m4's fix |
| `edu-short-term-rental-monument` | none | VERIFIED now |
| `edu-nuisance-monument` | m5 | VERIFIED after m5's fix |
| `edu-weeds-monument` | none | VERIFIED now |
| `edu-trash-junk-monument` | none | VERIFIED now |
| `edu-noise-monument` | none | VERIFIED now |
| `edu-parking-vehicles-monument` | none | VERIFIED now |
| `edu-pets-monument` | m6 | VERIFIED after m6's fix |
| `edu-home-marijuana-grow-monument` | none | VERIFIED now |

No row needs to stay NEEDS_REVIEW. Each fix is drawn from a saved Chrome file or the saved C.R.S., so none needs a new read. The pets row's LEAD line (El Paso County's rules, not read) is acceptable, because the row states only the town's adoption and 6.08.010(B)'s words. Under rule 80, the five rows edited after this round are read against their sources at sync, or checked in a round 3.
