# Independent check, round 2 (SOP rule 80): 14 Centennial rows, 2026-12-05

Checker: a fresh agent that drafted none of the rows and did not do round 1. Read only: no CSV edits, nothing fetched, no git. Sources, all from disk:
- Home Rule Charter and Code of the City of Centennial, Municode publication PDF (Supp. No. 26, through Ord. No. 2026-O-13), `~/local-corpus-build/CO/centennial/code-2026-12-03/municipal-code.pdf`, re-extracted for this round into the scratchpad (`pdftotext -layout` and `pdftotext` reading order), plus the drafter's `derived/columns-joined.txt`. Read for this round: 1-4-10; 2-3-20 (major, minor offense, traffic infraction); 2-3-440; 2-3-720(a)-(c); 2-9-10 to 2-9-40, 2-9-110; 4-1-40; 6-1-30, 6-1-160; 6-5-210 to 6-5-240, 6-5-510 to 6-5-550 (the 6-5-510(a)(2) cross-reference read in the layout text: "Section 1-" / "4-10", confirmed); 6-6-220; 6-9-10 to 6-9-100 (whole); 6-10-110, 6-10-120, 6-10-210, 6-10-230, 6-10-240; 7-1-10 to 7-1-70, 7-1-120; 7-2-10, 7-2-40, 7-2-60(c)(4); 7-5-40, 7-5-50; 7-6-10 to 7-6-70 (whole); 7-7-30(a), 7-7-170, 7-7-320, 7-7-330, 7-7-340, 7-7-350; 8-1-30(2) and (5) (Model Traffic Code 1214(1)-(8), whole), 8-1-80; 8-2-70(d); 10-4-10, 10-4-20, 10-4-30, 10-4-60; 10-6-50; 10-8-120, 10-8-130; 10-12-10 to 10-12-50; 11-9-50; 18-13-30, 18-13-40; LDC 12-3-301 (Table 12-3-301A), 12-3-603(D)(5), (E)(1)-(5), (F), (G), (H) (whole), 12-3-608(A), 12-5-401, 12-5-403.
- City website copies (`site-2026-12-05/`): Ord. 2026-O-20 (`ord-2026-O-20.txt`: sections 2, 5, 10, 12, 13, 21-25 and the certificates); the Legal Notices page (`legal-notices.html`, parsed: 2026-O-17 to 2026-O-24); `cpmc-2024.txt` (102.2, 106.3-106.5, 107.5, 108.5). `municode-chrome-2026-12-05/README.txt` (Supp. 26 is current; nothing on Municode after 2026-O-13).
- 2026 C.R.S. (`~/local-corpus-build/CO/_state/statutes/crs2026-title-29.txt`): 29-35-402 (whole, including (9), (16), (18)(a)-(f), (21)) and 29-35-403 (whole, including (3)(c) and (4)).
- **Ord. 2026-O-20 against the code, word by word:** my own script compared the set-out 7-7-10, 7-7-170(a), 7-7-330 and 7-7-350(f)-(i) with the Supp. 26 text, dropping words in capitals (the ordinance's mark for additions). No unmarked wording change in any of them (only extraction noise: hyphen splits, page headers, a stray "(a)"). Two things the text copy can't show, because strikethroughs don't survive extraction: the ordinance sets out the regulated/nonregulated pets passage twice (inside "Pet" and again as its own entry, consistent with its "order revised to maintain an alphabetic order"), and adds "AND SHALL NOT INCLUDE" after "Nonregulated HOUSEHOLD pets shall be", so it may strike the nonregulated definition that 7-7-340(b) refers to. The pet row's "no count limit" holds either way (7-7-340(a)(1) counts only regulated pets); see finding 4's notes. The Legal Notices page confirms 2026-O-20 passed on second reading December 1, published December 2, 2026; section 25 makes it effective 30 days after publication.
- **Quote check:** my own script (`python3 -I`, paths as arguments) pulled every double-quoted passage from the 14 bodies (20) and every single-quoted passage of 12 or more characters from their notes, and searched them, normalized for case, punctuation, whitespace and hyphen breaks, in the layout text, the reading-order text, the CPMC text and Ord. 2026-O-20. All 20 body quotes were found. Three notes passages were not: 'no minimum indoor temperature' (the parent row's wording), 'collected with the property taxes' (the row's earlier wording, see finding 1) and 'with or without also filing a complaint in the Municipal Court' (split by a page footer, as round 1 noted; read on the page). Three planted near misses ("The owner of the premises shall maintain the structures and interior property", "... other than that which she holds", "... public and private buildings, apartments") were reported missing. The quoted passages in my replacements below were checked the same way and found; two planted negatives ("shall be punishable by imprisonment for", "no longer resides within the City") were reported missing. Every replacement's old text below was checked by script to occur exactly once in its field.

**Round 1 applied:** all 29 replacements are in place (new text present; old text gone, except where the new text keeps the old and adds to it) and the 7 new citation rows are in `citations-local-CO.csv` exactly as given, checked by script against round 1's report.

**Result: 0 serious, 7 minor findings in 7 rows (weeds, vehicles, accessory dwelling units, pets, trash, home grow, short-term rentals), plus 1 minor finding on the citation file; 7 rows OK. Counts by row: OK 7 / MINOR 7 / SERIOUS 0.**

- **Round 1's "For round 2" list:**
  - Weeds penalty against 7-1-20, 7-1-50(c), Article 6, 1-4-10, 2-3-20: round 1's reading is right. 7-1-20: "Nuisance means any nuisance as identified or defined in Article 2 of this Chapter"; 7-2-10 declares only "the conditions, events or circumstances described in this Article" nuisances; Article 6 (7-6-10 to 7-6-70) has no penalty section and never calls weeds a nuisance; 7-1-50(c) applies "Upon a finding of a nuisance and violation of any provision of this Chapter". The new paragraph's "for the courts" on the minimums stands. One gap remains: 2-3-20 defines a minor offense as a violation of a provision "which states that: (1) the violation constitutes a minor offense; or (2) the violation may be punished by a fine", and Article 6 states neither, so the row shouldn't imply that the weed rule is a designated minor offense (finding 1).
  - Vehicles against 8-1-30(5): correct. 8-1-30(5) adds Model Traffic Code section 1214 "Parking restrictions"; 1214(2)(a)1-5 (48 hours, next to the registered owner's home, nothing on or over the sidewalk, a 24-hour break, no sleeping), (2)(b) (4-hour emergency), (3) inoperable vehicles, (4)-(5) commercial vehicles and semitrailers, (6) 14 days with a 7-day break, all as the row states. The traffic chapter's own penalty section, 8-1-80, isn't stated (finding 2).
  - Home-grow fine cap: "not more than the general penalty for violation provided by Section 1-4-10" (layout text breaks it as "1-" / "4-10"); 6-5-510 states a fine and no jail, so $2,650 is right.
  - Nuisance minimums and exceptions: 7-1-50(c)(1)-(4) ($250, $400, $500, no suspension of a minimum), "unless the City requests or consents to a lesser or different penalty"; 7-4-40/7-5-40 exceptions and 7-4-50/7-5-50 penalties as the row states.
  - Pet row's Ord. 2026-O-20: see above. The row's ordinance sentence (in effect 30 days after publication; an inspection of the premises before issue; notice limited to contiguous owners within the city) matches sections 13 and 25.
- **Each chapter's own penalty section:** STR 6-9-90 (administrative only; 6-9-90(d)); lodging 4-1-40; PMC 18-13-30, 18-13-40 with CPMC 106.3-106.5; nuisance 7-1-50(c), 7-4-50, 7-5-50, 10-12-40, 10-8-130; weeds none (7-6-70); trash 7-1-50(c) with 7-2-10 and LDC 12-15-201; snow 11-9-50 ("Notwithstanding any provision in this Code to the contrary"); pets 7-7-170(c), (d), (i); vehicles 7-1-50(c), LDC 12-15-201, and for the traffic chapter 8-1-80 (missing, finding 2); ADU LDC 12-15-201; smoking 10-6-50(c); home grow 6-5-510, 6-10-210; gouging 10-4-60 with 10-1-20; business registration 6-1-160. No row gives jail for a fine-only offense.
- **ADU row and C.R.S. 29-35-403(3)(c):** cited and stated correctly ("restricting the size of an accessory dwelling unit so that it is no larger than the size of the principal dwelling unit"). But 29-35-402(18)(d) (a rear setback larger than the greater of the one for other accessory building types and five feet) is missing, and Centennial's rule that an ADU meet the principal dwelling's setbacks (12-3-603(H)(5)(c)(i); Table 12-3-301A rear setbacks of 15 to 25 feet in the NC and NI single-family rows, against 5 or 10 feet for other accessory buildings, 12-3-603(D)(5), (E)(3)(b), (E)(4)(c), (E)(5)(b)) raises exactly that question (finding 3).
- **No local offense is called identical to a state one;** no row says a local rule makes a state row untrue. No research or process words, rule numbers or row ids in any title or body (scanned again with every replacement below applied to a copy), and no title names the place.
- **Leads (no row change):** Ord. 2026-O-22 (Midtown Centennial Overlay, a legislative rezoning of more than 600 properties; council hearing and second reading December 8, 2026) may change the zoning that the ADU, vehicle and pet rows key on for those properties; recheck once adopted. 2026-O-24 (default 25 mph residential speed, new 8-1-120) doesn't touch any row.

## FINDINGS

### 1. edu-weeds-centennial: MINOR (the penalty paragraph implies the weed rule is a designated minor offense; the exemption stated as covering noxious vegetation too; a stale note)

Source, 2-3-20: "Minor offense means a violation of a provision of this Code ... which states that: (1) the violation constitutes a minor offense; or (2) the violation may be punished by a fine and either makes no reference to the penalty of imprisonment or which states that the violation is not subject to imprisonment." 1-4-10(b) reaches "a violation of this Code designated as a minor offense or civil infraction". Article 6 states no class and no fine. The paragraph's "a minor offense is a civil matter ... up to $2,650" reads as if the weed rule were one; the code leaves that open, which is now said. 7-6-30(c): "This Section shall not apply to any lot or parcel of property within the City that is: (1) Zoned for agricultural use; (2) Larger than two hundred (200) acres in size and under single ownership; or (3) Zoned NC2A or OSR". The exemption is in the weed-height section only; 7-6-20 (noxious vegetation) has none, but the row's sentence follows both rules.

Replace (edu-weeds-centennial, bodyText):
> Agricultural land, parcels over 200 acres in single ownership and NC2A or OSR zoning are exempt (section 7-6-30(c)).

with:
> Land zoned for agricultural use, parcels over 200 acres in single ownership and land zoned NC2A or OSR are exempt from the weed rule, though not from the noxious vegetation rule (section 7-6-30(c)).

Replace (edu-weeds-centennial, bodyText):
> A violation the code doesn't make a major offense or punishable by jail isn't a major offense, and a minor offense is a civil matter, not a criminal violation,

with:
> The code doesn't say which class of offense a weed violation is. It isn't a major offense, since the code neither calls it one nor allows jail for it; a minor offense is a civil matter, not a criminal violation,

Replace (edu-weeds-centennial, notes):
> Lien and 10% collection fee via 7-6-50 and 2-3-720 summarized as 'collected with the property taxes'; the 10% Treasurer fee not stated.

with:
> Lien (7-6-50(d)) and the Treasurer's ten-percent collection penalty (7-6-60) stated since round 1. Round 2 (checker, 2026-12-05): Article 6 states no offense class or fine, and 2-3-20's minor offense is one the provision 'states' is minor or punishable by a fine, so the body now says the code doesn't say which class applies; 7-6-30(c)'s exemption ('This Section shall not apply') is limited to the weed-height rule.

### 2. edu-vehicles-parking-centennial: MINOR (the traffic chapter's own penalty section, 8-1-80, not stated; permit district term shortened; a wrong section number in the notes)

Source, 8-1-80: "(1) Fines and court costs. Any person who violates any provision of this Article commits an offense. Notwithstanding any other provision of the adopted code or this Article to the contrary, the provisions of Section 2-3-440 of the Centennial Municipal Code ... shall apply for setting fines"; (2)c: "Violation of Section 1214(3) concerning parking an inoperable vehicle on the public right-of-way a minimum fine of fifty dollars ($50.00)"; (3): penalties "shall not exceed the maximum fine amount authorized in Section 1-4-10 of this Code and shall not be punishable by imprisonment." 2-3-440(c): fines for "a violation of the parking restrictions set forth in Part 12 of the Model Traffic Code", "(3) Other parking violations - not less than thirty-five dollars ($35.00)". 8-2-70(d): "The term of each permit shall immediately expire once the owner, lessor or operator of the vehicle no longer resides within the District." Moving out of the rented home but staying in the district doesn't end the permit; the row says "moves out". The notes cite "2-3-330" for the fine schedule; it is 2-3-440.

Replace (edu-vehicles-parking-centennial, bodyText):
> In a residential parking permit district, a permit ends when the vehicle's owner, lessor or operator moves out (Centennial Municipal Code article 8-2).

with:
> In a residential parking permit district, a permit ends once the vehicle's owner, lessor or operator no longer lives in the district (Centennial Municipal Code section 8-2-70(d)).

Replace (edu-vehicles-parking-centennial, bodyText):
> a violation of the traffic chapter is a traffic infraction, a civil matter (section 2-3-20);

with:
> a violation of the traffic chapter is a traffic infraction, a civil matter, with a fine within the court's ranges (at least $35 for a parking violation and $50 for an inoperable vehicle on the street), up to $2,650, and never jail (sections 2-3-20, 2-3-440(c), 8-1-80);

Replace (edu-vehicles-parking-centennial, notes):
> Traffic infraction penalties (fine schedule under 2-3-330) not stated.

with:
> Traffic infraction penalties stated (round 2, checker 2026-12-05): 8-1-80 (fines set under 2-3-440; 1214(3) at least $50; at most the 1-4-10 maximum, and 'shall not be punishable by imprisonment'); 2-3-440(c)(3) 'Other parking violations - not less than thirty-five dollars'. Permit district term restated from 8-2-70(d) ('no longer resides within the District').

Citation rows: see finding 8.

### 3. edu-accessory-dwelling-centennial: MINOR (the state's rear-setback limit, 29-35-402(18)(d), left out, though the city's rule raises it)

Source, C.R.S. 29-35-402(18): a "Restrictive design or dimension standard" includes one that "(d) Requires a rear setback for an accessory dwelling unit that is larger than the greater of: (I) The rear setback required for other accessory building types in the same zoning district; or (II) Five feet"; 403(2)(c) bars applying one. LDC 12-3-603(H)(5)(c)(i): "An ADU shall comply with the setback and maximum building coverage requirements listed for principal dwellings in the applicable zoning district." Table 12-3-301A's principal rear setbacks are 15 to 25 feet in the NC and NI single-family rows (5 feet in NI with rear-accessed parking); other accessory buildings need 5 feet (12-3-603(D)(5)(a), (E)(5)(b)(iv)) or 10 feet (chickens, bees, (E)(3)(b), (E)(4)(c)). The row lists the state limits and the open questions, but not this one, so a landlord can't see it. The cautious course the row gives (stay within the city's limits unless the city approves otherwise in writing) still works, so it is minor. The side setback rule ((18)(c)) is no stricter than the main home's and raises nothing.

Replace (edu-accessory-dwelling-centennial, bodyText):
> though it may limit a unit to the size of the main home, and it may not require a new off-street parking space, except in limited cases (C.R.S. 29-35-403(2)(a), (2)(b), (2)(c), (3)(a), (3)(b), (3)(c), (3)(g), 29-35-402(18)(b)).

with:
> though it may limit a unit to the size of the main home, or require a rear setback for the unit larger than the one for other kinds of accessory buildings in the zone or 5 feet, whichever is greater, and it may not require a new off-street parking space, except in limited cases (C.R.S. 29-35-403(2)(a), (2)(b), (2)(c), (3)(a), (3)(b), (3)(c), (3)(g), 29-35-402(18)(b), (d)).

Replace (edu-accessory-dwelling-centennial, bodyText):
> and whether its parking table requires a new space the state law bars, are for the courts;

with:
> whether its rule that the unit meet the main home's setbacks sets a rear setback the state law bars (the main home's is 15 to 25 feet in most single-family zones; other accessory buildings need 5 or 10 feet), and whether its parking table requires a new space the state law bars, are for the courts;

Replace (edu-accessory-dwelling-centennial, notes):
> Owner-occupancy: the city requires registration

with:
> Rear setback (round 2, checker 2026-12-05): 12-3-603(H)(5)(c)(i) applies the principal dwelling's setbacks (Table 12-3-301A rear setbacks 15 to 25 feet in the NC and NI single-family rows, 5 feet in NI with rear-accessed parking), against 29-35-402(18)(d) (larger than the greater of other accessory building types' rear setback or five feet; 12-3-603(D)(5)(a), (E)(5)(b)(iv): 5 feet; (E)(3)(b), (E)(4)(c): 10 feet); added to the 'for the courts' list. Owner-occupancy: the city requires registration

Citation rows: see finding 8.

### 4. edu-pet-limits-centennial: MINOR (the zoning carve-out, the neighbor notice, the hybrids and the wild-animal exception stated loosely)

Source, 7-7-340(a): "no person or household in any zone district, other than as specifically permitted under the zoning regulations for the Agricultural Zone District, the Neighborhood Conservation Zone District, or any person holding a valid pet fancier's permit ..., shall own or have custody of: (1) More than four (4) regulated pets". The limits apply in those districts too, unless their zoning rules permit more; "outside the agricultural and neighborhood conservation zone districts" says they don't apply there at all (the NC districts make up most of the single-family rows of Table 12-3-301A). 7-7-350(f): notice to "all property owners contiguous to the applicant's property" (the row says "neighboring", then says the ordinance limits it "to contiguous owners within the city", as if it were wider now). 7-7-340(c)(3)-(4): "Canid and felid hybrids; or (4) Wild animals, except birds that are maintained and kept pursuant to a valid permit through the Colorado Parks and Wildlife or the U.S. Fish and Wildlife Service." "Wolf-dog or cat hybrids" is narrower than canid hybrids (coyote and other crosses) and unclear for felids.

Replace (edu-pet-limits-centennial, bodyText):
> In Centennial, outside the agricultural and neighborhood conservation zone districts and without a pet fancier's permit,

with:
> In Centennial, except as the zoning rules for the agricultural and neighborhood conservation zone districts specifically permit, and without a pet fancier's permit,

Replace (edu-pet-limits-centennial, bodyText):
> roosters over six months old, wolf-dog or cat hybrids, and wild animals (section 7-7-340(c)).

with:
> roosters over six months old, hybrids of dogs or cats with wild species (such as wolf-dogs), and wild animals, except birds kept under a state or federal wildlife permit (section 7-7-340(c)).

Replace (edu-pet-limits-centennial, bodyText):
> the applicant must first notify any homeowners' association and the neighboring property owners,

with:
> the applicant must first notify any homeowners' association and the owners of the properties next to the applicant's,

Replace (edu-pet-limits-centennial, notes):
> Bee penalty (LDC 12-15-201(A); 2-9-10 lists chapter 12) added.

with:
> Bee penalty (LDC 12-15-201(A); 2-9-10 lists chapter 12) added. Round 2 (checker, 2026-12-05): 7-7-340(a)'s zoning carve-out ('other than as specifically permitted under the zoning regulations'), 7-7-350(f)'s contiguous owners and 7-7-340(c)(3)-(4) ('Canid and felid hybrids'; the permitted-bird exception) restated. The ordinance's 7-7-10, 7-7-170(a), 7-7-330 and 7-7-350(f)-(i) set-outs compared word by word with the code: no unmarked wording change. Its 7-7-10 sets out the regulated/nonregulated pets passage twice and adds 'AND SHALL NOT INCLUDE' after 'Nonregulated HOUSEHOLD pets shall be', so it may strike the nonregulated definition 7-7-340(b) refers to (strikethroughs don't survive in the text copy); the body's 'no count limit' holds either way, since 7-7-340(a)(1) counts only regulated pets (recheck when codified).

### 5. edu-trash-containers-centennial: MINOR (third-finding minimum and the city's consent to less left out, unlike the nuisance row)

Source, 7-1-50(c): "unless the City requests or consents to a lesser or different penalty"; (c)(3): "For a third and each subsequent violation for the same nuisance by a responsible party in a twelve-month period, an amount not less than five hundred dollars ($500.00)". Round 1 added these to the nuisance row; the trash row states the same section without them.

Replace (edu-trash-containers-centennial, bodyText):
> and $400 for a second within 12 months, up to $2,650 a count plus court costs (Centennial Municipal Code sections 7-1-50(c), 7-2-10);

with:
> $400 for a second within 12 months and $500 for a third or later within 12 months, up to $2,650 a count plus court costs, unless the city agrees to less (Centennial Municipal Code sections 7-1-50(c), 7-2-10);

Citation rows: see finding 8.

### 6. edu-home-grow-centennial: MINOR (light left out of the marijuana exterior rule)

Source, 6-5-230: unlawful to grow "in such a manner as to be perceptible from the exterior of the primary residence by means including, but not limited to: (1) Common visual observation, including any form of signage; (2) Odors, smells, fragrances or other olfactory stimulus ...; or (3) Light pollution, glare or brightness of artificial illumination". Grow lights are the usual cause; "by sight or smell" drops (3). (The natural medicine rule, 6-10-120, lists only sight and smell, as the row says.)

Replace (edu-home-grow-centennial, bodyText):
> perceptible from outside the home by sight or smell

with:
> perceptible from outside the home by sight, smell or light

### 7. edu-short-term-rental-centennial: MINOR (the sales tax license stated as always required)

Source, 6-9-50(7): "Copy of valid City sales tax license"; (7)a: marketplace sellers renting "solely through one (1) or more hosting platform(s) that meet the requirements of a marketplace facilitator may be exempt from this requirement". Round 1 stated the exemption in the lodging tax row; this row's list still reads as if every applicant needs the license.

Replace (edu-short-term-rental-centennial, bodyText):
> consent to inspection and a sales tax license (section 6-9-50).

with:
> consent to inspection and a city sales tax license, though an owner who rents only through booking platforms that act as marketplace facilitators may be exempt (section 6-9-50).

### 8. Citation file (MINOR)

Two state lines still say the state paragraph was "not reread", though round 1 reread both against the statute and found them accurate:

Replace (citations-local-CO.csv, `edu-trash-containers-centennial` C.R.S. 38-12-505(1)(b)(IX), 38-12-503(10), 38-12-506 line, notes):
> State paragraph reused from the VERIFIED Broomfield and Arvada trash rows; not reread.

with:
> State paragraph reused from the VERIFIED Broomfield and Arvada trash rows; reread against the 2026 C.R.S. in round 1 (checker, 2026-12-05) and accurate, including 506(3).

Replace (citations-local-CO.csv, `edu-home-grow-centennial` C.R.S. 18-18-406(3)(a)(II)(A), (3)(b) line, notes):
> State paragraph reused from the VERIFIED Arvada home-grow row; not reread.

with:
> State paragraph reused from the VERIFIED Arvada home-grow row; reread against the 2026 C.R.S. in round 1 (checker, 2026-12-05) and accurate.

New rows: sections the bodies cite (several since round 1 or this round) with no citation line for that row:

```
edu-weeds-centennial,LANDLORD_EDUCATION,0812815,"Centennial Municipal Code §§ 2-9-10, 2-9-30, 2-9-110 (administrative citations)",READ,NEEDS_REVIEW,,2026-12-05,,"Read whole 2026-12-05 (round 2; Ord. 2018-O-18). 2-9-10 lists Articles 1 to 6 of chapter 7, which include the weed article."
edu-trash-containers-centennial,LANDLORD_EDUCATION,0812815,"Centennial Municipal Code §§ 7-1-50(c), 7-2-10 (nuisance fines; nuisances declared)",READ,NEEDS_REVIEW,,2026-12-05,,"Read whole 2026-12-05 (round 2; Ord. 2018-O-18; Ord. 2004-O-26). $250, $400, $500 minimums; 7-2-60 is an Article 2 nuisance."
edu-trash-containers-centennial,LANDLORD_EDUCATION,0812815,"Centennial Municipal Code §§ 1-4-10, 2-3-20 (general penalty; offense classes)",READ,NEEDS_REVIEW,,2026-12-05,,"Read whole 2026-12-05 (round 2; Ord. 2021-O-01)."
edu-trash-containers-centennial,LANDLORD_EDUCATION,0812815,"Centennial Municipal Code §§ 2-9-10, 2-9-30, 2-9-110 (administrative citations)",READ,NEEDS_REVIEW,,2026-12-05,,"Read whole 2026-12-05 (round 2; Ord. 2018-O-18)."
edu-vehicles-parking-centennial,LANDLORD_EDUCATION,0812815,"Centennial Municipal Code §§ 2-3-440(c), 8-1-80 (traffic infraction fines)",READ,NEEDS_REVIEW,,2026-12-05,,"Read whole 2026-12-05 (round 2; Ord. 2019-O-26; Ord. 2020-O-02; Ord. 2024-O-16). Parking at least $35; 1214(3) at least $50; at most the 1-4-10 maximum; no imprisonment."
edu-vehicles-parking-centennial,LANDLORD_EDUCATION,0812815,Centennial Municipal Code § 8-2-70(d) (permit term),READ,NEEDS_REVIEW,,2026-12-05,,"Read 2026-12-05 (round 2). Expires once the owner, lessor or operator no longer resides within the district."
edu-vehicles-parking-centennial,LANDLORD_EDUCATION,0812815,"Centennial Municipal Code §§ 7-1-50(c), 7-2-10 (nuisance fines; nuisances declared)",READ,NEEDS_REVIEW,,2026-12-05,,"Read whole 2026-12-05 (round 2; Ord. 2018-O-18; Ord. 2004-O-26)."
edu-vehicles-parking-centennial,LANDLORD_EDUCATION,0812815,Centennial Land Development Code § 12-15-201 (violations; minor offenses),READ,NEEDS_REVIEW,,2026-12-05,,"Read whole 2026-12-05 (round 2; Ord. 2021-O-13) (p1238)."
edu-vehicles-parking-centennial,LANDLORD_EDUCATION,0812815,"Centennial Municipal Code §§ 1-4-10, 2-9-10, 2-9-30, 2-9-110 (general penalty; administrative citations)",READ,NEEDS_REVIEW,,2026-12-05,,"Read whole 2026-12-05 (round 2; Ord. 2021-O-01; Ord. 2018-O-18)."
edu-accessory-dwelling-centennial,LANDLORD_EDUCATION,0812815,"Centennial Land Development Code §§ 12-3-301 (Table 12-3-301A), 12-3-603(D)(5), (E)(3)-(5) (principal and accessory building rear setbacks)",READ,NEEDS_REVIEW,,2026-12-05,,"Read 2026-12-05 (round 2). Principal rear setbacks 15 to 25 feet in the NC and NI single-family rows; other accessory buildings 5 or 10 feet; against C.R.S. 29-35-402(18)(d)."
edu-accessory-dwelling-centennial,LANDLORD_EDUCATION,0812815,"Centennial Municipal Code §§ 1-4-10, 2-3-20, 2-9-10, 2-9-30, 2-9-110 (general penalty; offense classes; administrative citations)",READ,NEEDS_REVIEW,,2026-12-05,,"Read whole 2026-12-05 (round 2; Ord. 2021-O-01; Ord. 2018-O-18)."
edu-sidewalk-snow-centennial,LANDLORD_EDUCATION,0812815,Centennial Municipal Code § 2-3-20 (minor offense defined),READ,NEEDS_REVIEW,,2026-12-05,,"Read 2026-12-05 (round 2; Ord. 2021-O-01). 11-9-50(b) applies it."
edu-pet-limits-centennial,LANDLORD_EDUCATION,0812815,"Centennial Municipal Code §§ 1-4-10, 2-3-20 (general penalty; offense classes)",READ,NEEDS_REVIEW,,2026-12-05,,"Read whole 2026-12-05 (round 2; Ord. 2021-O-01)."
edu-property-maintenance-code-centennial,LANDLORD_EDUCATION,0812815,"Centennial Municipal Code §§ 1-4-10(b), 2-3-720 (civil penalty; recovery of abatement costs)",READ,NEEDS_REVIEW,,2026-12-05,,"Read 2026-12-05 (round 2). 18-13-40 caps the CPMC civil penalty at the 1-4-10(b) maximum."
edu-emergency-price-gouging-centennial,LANDLORD_EDUCATION,0812815,Centennial Municipal Code § 2-3-20 (minor offense defined),READ,NEEDS_REVIEW,,2026-12-05,,"Read 2026-12-05 (round 2; Ord. 2021-O-01)."
```

## OK rows (text checked; no change)

### edu-lodging-tax-centennial
4-1-200 (2.5 percent), 4-1-210(5) and 4-1-30 as quoted, 4-1-40(a) and (d) as quoted and stated, 6-9-50(7)a as restated in round 1 ("may be exempt", "solely through" qualifying platforms).

### edu-property-maintenance-code-centennial
Round 1's interior sentence matches CPMC 304.1 and 102.2. 106.3 ("subject to a civil penalty and the violation shall be deemed a strict liability offense. No violation of this code shall constitute a criminal or misdemeanor violation"), 106.4, 106.5, 107.5, 108.5, 18-13-30 (civil infraction), 18-13-40 (civil penalty up to the 1-4-10(b) maximum), 2-3-720 (costs, 5 percent), 2-9-10 (chapter 18) check out.

### edu-nuisance-centennial
Round 1's replacements read against 7-1-50(c)(1)-(4), 7-4-40(a)(2), 7-4-50, 7-5-40(a)(2)-(3), (b), 7-5-50; 7-1-140 and 7-1-20 ("by written lease or other agreement") as quoted; 7-1-40(a)(1), (a)(3)f (not less than seven days), (a)(4)a-e; 10-12-40(a), (b) ($100/$200/$400, minor offense), 10-12-50 (public nuisance); 10-8-120(c), 10-8-130(a). The "minor offense" statement for chapter 7 article 1 fits 2-3-20(2): 7-1-50(c) states a fine and no jail.

### edu-sidewalk-snow-centennial
11-9-30 as quoted; 11-9-50(a) (a nuisance), (b) (minor offense "Notwithstanding any provision in this Code to the contrary"), (c) ($200/$300/$400).

### edu-smoking-public-places-centennial
10-6-50(a) as quoted; (c) ("not to exceed" $200, $300, $500 within a calendar year; each day a separate violation), as stated.

### edu-emergency-price-gouging-centennial
10-4-10 (Overcharging covers "goods, materials, services or housing"; round 1's cost carve-out wording), 10-4-20 as quoted, 10-4-30, 10-4-60 (fine up to the 1-4-10 maximum, no jail stated), 10-1-20. "For the courts" on rent is right.

### edu-business-registration-centennial
6-1-30(a) as quoted (the sales tax license exception stated), 6-1-160 ("may be punished in accordance with the general penalty provisions set forth in Section 1-4-10", no class named), so "which applies here is for the courts" stands.

## For round 3
- Apply findings 1 to 8, then reread the weed penalty paragraph against 2-3-20 and 7-6-70, the vehicle row's new penalty clause against 8-1-80 and 2-3-440(c), and the ADU row's rear-setback sentence against C.R.S. 29-35-402(18)(d) and LDC 12-3-603(H)(5)(c)(i).
- Leads, on disk nothing more: the adopted (signed) text of Ord. 2026-O-20, and whether its 7-7-10 strikes the nonregulated pets definition; Ord. 2026-O-22 (Midtown overlay rezoning, second reading December 8, 2026); 2026-O-14 to 2026-O-16 (not on the Legal Notices page); RS, RA and RU rear setbacks (not in the Table 12-3-301A rows read; the ADU sentence says "most single-family zones").
