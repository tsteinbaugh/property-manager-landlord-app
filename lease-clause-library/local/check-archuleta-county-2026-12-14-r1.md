# Archuleta County, unincorporated (GEOID 08007): independent check, round 1 (2026-12-14)

Scope: the 13 Archuleta County rows in `local-clauses-CO.csv` (all LANDLORD_EDUCATION, NEEDS_REVIEW, inactive, ADDS) and their 58 lines in `citations-local-CO.csv`, read against the saved corpus (`~/local-corpus-build/CO/archuleta-county/`), the saved statutes (`~/local-corpus-build/CO/_state/statutes/`, `_state/read/30-15-402.txt`), Regulation 43 (`_state/ccr-2026-12-02/`) and the DR 1003 transcript and rate workbook (`~/local-corpus-build/CO/county-lodging-2026-12-02/`). I edited no row and left status and last_checked alone.

**Result: 1 serious and 8 minor findings.** No row can close this round (see "Closing test").

## Integrity

- **Hashes.** `SOURCES.txt`: the 97 live `raw/` files check out (`sha256sum -c`, 0 failures); the 6 entries marked DELETED were not re-checked.
- **One web request.** The July 2026 fee schedule PDF is cited by five rows but isn't in `raw/` (deleted for size), and its OCR files for pages 1, 3, 4 and 9 are empty, so its figures rested on the drafter's typed transcripts only. I fetched it once with plain curl from the county site to scratch (2026-12-14, HTTP 200, logged in `fetch-log.tsv`). Its SHA-256 matches the drafter's (b9722c22…0903). I read pages 4, 5, 9, 10, 22 and 23 as page images. Every figure the rows use is there: $400/$700 a year and 25/50/75/100% late fees (p. 9); residential temporary use permit $50 (p. 9); nuisance fines $500 paid before court and $50 an hour plus $0.55 a mile (p. 4); vacation rental inspection $50 a trip (p. 4); $100 a day or $500-$1,000 if court imposed, and noise $50/$150/$500 plus a $50 trip (p. 5); repair permit $375 and Transfer of Title Acceptance Document $115 (p. 22); noxious weed violation $500-$1,000 first day and up to $100 each later day (p. 23). PDF not kept.
  - Corpus note (no row change): `ocr/fee-schedule-2026-07-p9-p10-transcript.txt` says "pages 9 and 10", but its water quality and weed lines are from pages 22 and 23. The citation lines already cite pages 21-22 and 23 correctly. Fix the transcript's header line at sync.
- **Scanned text.** Ordinance 9-2008 is a recorded scan with an OCR text layer. I read pages 4, 5, 7, 8 and 11 as page images. Sections 3.13, 3.17, 7.0 to 7.03, 8.0 to 8.04 and 10.01 to 10.01.5 match the text the row uses: 10 working days or 24 hours; at least 30 days; 20 days; $1,000; $10; six months. That answers the drafter's question 7.
- **Quotes.** I read every quoted passage in the 13 bodies against its source. All are there word for word. The fee schedule figures are confirmed above, DR 1003 line 21 matches, and the rate workbook rows match: unincorporated 6.9 (2.9 + 4), and 7.9 inside the Upper Pine River FPD (+1).
- **Parents.** All 13 parent rows exist, are active and are tagged CO; they were read through `library.py`. The parent and topic pairs follow the VERIFIED precedent (for example, `fire-safety-grilling` under `edu-fire-code-standard-co` 16 times). No row says a state row is untrue.
- **Territory.** Every row except septic is limited to the unincorporated county, which matches LUR 1.1.1 and 1.1.3 and each ordinance's own scope section. The septic row's reach into Pagosa Springs matches OWTS Regulations 2.C.1, tribal exclusion included.
- **Research notes.** None in any bodyText or title.
- **State-law sentences.** I read 30-28-124(1), 30-15-402(1) and (2), 30-15-102, 35-5.5-118.5(1) to (4), 29-20-111(3) and (4), 29-35-402(21), 18-18-406(3)(a)(II), 25-10-113(1) to (3) and 30-11-107.5(1) to (3). The rows state them correctly, apart from m5.

## Findings

### Serious

**S1. The short-term rental row says a 30-day lease isn't a vacation rental, but the Definitions say otherwise** (`edu-short-term-rental-archuleta-county`; it also affects the household and lodging rows).

- LUR 3.2.7 and 5.5.6 define a vacation rental as one of "less than thirty (30) days at a time". The Definitions section, however, says: "Vacation Rental: Residential use of a dwelling unit, or any portion thereof (including any legal dwelling) as a short-term rental accommodation for no more than thirty (30) days" (lur-book.txt line 18175).
- So a stay of exactly 30 days is a vacation rental under one text and not under the other.
- The row states flatly "A lease of 30 days or more isn't a vacation rental under that definition". The lodging row's cautious course is "a written lease of at least 30 consecutive days". A 30-day lease without a permit risks the critical violation "Operating an Unpermitted Vacation Rental".
- **Fix:**
  1. In the short-term rental row, replace "A lease of 30 days or more isn't a vacation rental under that definition; the regulations call a rental of 30 to 179 days a medium-term rental and one of 180 days or more a long-term rental (Definitions)." with:
     "The regulations' Definitions put the line differently: there a vacation rental is a short-term rental accommodation "for no more than thirty (30) days", while a short-term rental is one of less than 30 days, a medium-term rental one of 30 to 179 days and a long-term rental one of 180 days or more (Definitions). Which text governs a stay of exactly 30 days is for the courts, so the cautious course is a lease of at least 31 days for any tenancy without a Vacation Rental Permit."
  2. In the household row, change "apply to stays under 30 days, not to a lease" to "apply to short stays (under 30 days, or 30 days or fewer under the regulations' Definitions), not to a lease of 31 days or more".
  3. In the lodging row's "Ordinary leases" bullet, change "so the cautious course is a written lease of at least 30 consecutive days for every tenancy." to "so the cautious course is a written lease of at least 30 consecutive days for every tenancy, and at least 31 days to stay clear of the county's vacation rental rules (see the county's entry on short-term rentals)."
  4. Add "Definitions (Vacation Rental)" to the row's first LUR citation line. Note the call in the notes.

### Minor

**m1. Short-term rental: overflow guests stated too broadly** (`edu-short-term-rental-archuleta-county`).

- 5.5.6.3(4)(a) allows up to two overflow guests on a public sewer only "if adequate guest beds are provided".
- For a septic system, (a)(3)(iv) allows overflow guests where "the OWTS capacity supports such an addition", never more than two. So "none on a septic system" overstates.
- **Fix:** replace "with up to two overflow guests on a public sewer and none on a septic system, where the system's approved capacity sets the limit;" with "with up to two overflow guests on a public sewer if adequate guest beds are provided; on a septic system the system's approved capacity sets the limit, and overflow guests (never more than two) are allowed only if that capacity supports them;".

**m2. Lodging: the referring resolution is a posted draft, but the row states it as adopted** (`edu-lodging-tax-archuleta-county`).

- The saved copy (`ballot-tourism-tax.txt`) is "RESOLUTION NO. 2026 - ______" with unsigned signature lines. It is the item on the August 18, 2026 agenda (`bocc-Agenda-12.txt`). No saved minutes show it was adopted.
- The 1987 vote and "not raised since" rest on its recitals.
- **Fix:**
  - Replace "(Board of County Commissioners resolution of August 18, 2026 on a lodging tax ballot question)" with "(recitals of the resolution on the Board of County Commissioners' August 18, 2026 agenda referring a lodging tax question; the posted copy is unnumbered and unsigned)".
  - In the first bullet, change "The Board referred to the November 3, 2026 election a question" to "That resolution refers to the November 3, 2026 election a question".
  - In the notes, record that the December 8, 2026 Board agenda (`bocc-Agenda-December-8-2026.txt`) still speaks of the county's "2% Lodging Tax" (not proof of the result either way). Change the citation line's wording to match.

**m3. Camping: the "don't rent one" advice is wider than the code, and a condition is dropped** (`edu-camping-rv-living-archuleta-county`).

- 5.5.6 says temporary structures "can be short-term rented with approval of a Lodging Conditional Use Permit". The row's own bullet says so, but its advice "don't rent a camper… to anyone, for a night" leaves no room for it.
- 3.2.4.3(2) adds that when the health department requires a septic system, "the approved system shall be installed or RV removed".
- **Fix:**
  - Change "So don't rent a camper, RV, tent or other camping unit on your land to anyone, for a night or as a place to live, and don't let a tenant live in one:" to "So don't rent a camper, RV, tent or other camping unit on your land to anyone, for a night or as a place to live, unless the county has approved a Lodging Conditional Use Permit for short stays, and don't let a tenant live in one:".
  - Add to the "While building" bullet: "; when the health department requires a septic system, the approved system must be installed or the RV removed".

**m4. Dogs: the county's pet number limit is missing, plus two smaller drops** (`edu-dogs-archuleta-county`; this answers the drafter's question 6).

- LUR 5.6.2.2, Table 5-2, allows 4 cats, dogs and potbellied pigs per dwelling, not counting puppies and kittens up to 3 months old, in AR, AE, RR, R, MHP and C. AF has no limit.
- Ordinance 9-2008 section 3.13.1 makes a violation of these limits a nuisance.
- A landlord's pet clause that allows more would allow a violation. The fix belongs in this row, not a new one, since the topic is pet-policy.
- Also dropped:
  - the "remain within sight" part of 2.9(c);
  - the bite-report duty in 6.3, which binds "Any person having knowledge", so it reaches a landlord.
- **Fix:**
  - Insert this bullet after "Waste and other rules":
    "- **How many.** The county's Land Use Regulations allow no more than four cats, dogs and potbellied pigs per dwelling, not counting puppies and kittens up to 3 months old, in the Agricultural/Ranching, Agricultural Estate, Rural Residential, Residential, Mobile Home Park and Commercial districts, with no limit in the Agricultural/Forestry district; in platted subdivisions in existence as of May 23, 2006, recorded covenants addressing animals take precedence (Land Use Regulations section 5.6.2.2, Table 5-2). Keeping more than the limit is also a nuisance under the county's nuisance ordinance (Ordinance No. 9-2008, section 3.13.1)."
  - Change "or with a person it immediately responds to (sections 2.9, 4.1)" to "or with a person whose commands it immediately responds to, and within sight (sections 2.9, 4.1)".
  - Add to the "Waste and other rules" bullet: "Anyone who knows a dog has bitten a person must report it to an animal control deputy at once (section 6.3)."
  - Add "the number of pets the county allows" to the lease sentence's list.
  - Add a citation line: LUR § 5.6.2.2, Table 5-2; Ordinance 9-2008 § 3.13.1.

**m5. Dogs: the state penalty sentence gives one scheme where the ordinance rests on two powers** (`edu-dogs-archuleta-county`; this answers the drafter's question 5).

- The ordinance's recitals cite both 30-15-101 et seq. and the ordinance power in 30-15-401(1)(e). Since August 12, 2026, a violation of a part 4 ordinance is a civil infraction with a fine of up to $1,000 (30-15-402(1)). Under 30-15-102(1), a non-injury violation of a part 1 resolution is a petty offense.
- 30-15-102 is the right cite for the procedure the ordinance adopts and for the bodily injury misdemeanor. Which classification governs a non-injury violation is for the courts.
- **Fix:** after "(C.R.S. 30-15-102(1), (2))." add: "The ordinance also rests on the county's ordinance power over unleashed animals (C.R.S. 30-15-401(1)(e)), and since August 12, 2026 a violation of a county ordinance adopted under that power is a civil infraction with a fine of up to $1,000 (C.R.S. 30-15-402(1)); which classification applies to a violation not involving bodily injury is for the courts." Add the 30-15-401(1)(e) and 30-15-402(1) cites to the citation line.

**m6. Nuisance: an appeal doesn't stop the 30-day clock** (`edu-nuisance-rubbish-archuleta-county`).

- Section 8.05 stays enforcement during an appeal, "Provided, however, the fact that an appeal or abatement plan was being processed shall not be grounds for defense or failure to abate within the required thirty (30) days".
- Section 7.0 also makes each violation more than 24 hours after service of the notice a separate violation.
- **Fix:** replace "and then appeal to the County Administrator (sections 8.0 to 8.04)." with "and then appeal to the County Administrator (sections 8.0 to 8.04); no action is taken on the notice while an appeal is decided, but an appeal or plan in process doesn't excuse failing to abate within the 30 days, and each violation more than 24 hours after the notice is served is a separate one (sections 7.0, 8.05)."

**m7. Weeds: who may appeal, and that notice to one person is enough** (`edu-noxious-weeds-archuleta-county`).

- IV.1 and V.1 let an occupant appeal or seek arbitration only "with the written authority of the Owner".
- II.2.c says "Notice to at least one Owner or Occupant is sufficient". That is why II.5's owner-to-occupant duty matters, and why a letter may reach only the tenant.
- V.2 stays further legal action while an appeal or arbitration is pending.
- **Fix:**
  - Add to the Inspection bullet: "Notice to at least one owner or occupant is enough (section II.2.c)."
  - Replace "An appeal goes to the Weed and Pest Supervisor within ten days, and then to arbitration, whose panel may charge its costs to the owner or occupant (sections IV, V)." with "The owner, or an occupant with the owner's written authority, may appeal to the Weed and Pest Supervisor within ten days after the notice is mailed, hand-delivered or posted, and then seek arbitration, whose panel may charge its costs to the owner or occupant; no further legal action is taken on the notice while the appeal or arbitration is pending (sections IV, V)."

**m8. Open burning: the always-on ban and the neighbor notice are missing** (`edu-open-burning-fire-restrictions-archuleta-county`).

- Section 8.2 bars, at any time, open burning of items that may not be burned as Vegetation Management Burning. That kind of burning covers only clean, dry vegetative material (section 7, "Open Burning" and "Vegetation Management Burning"). So burning trash or debris isn't allowed in any stage.
- Section 12.9 has a permit holder make reasonable efforts to notify neighboring owners and occupants before lighting.
- **Fix:** add to the "Burning slash" bullet: "Burning anything other than clean, dry natural vegetation is barred at all times, restrictions or not (sections 7, 8.2), and a permit holder must make reasonable efforts to tell neighboring owners and occupants before lighting (section 12.9)."

## Drafter's questions

1. **Short-term rentals.** The tenant paragraph is right: the owner is "ultimately responsible" (5.5.6.3(1)), and 3.2.7.2(2) requires proof of ownership. 5.5.6.4 and 5.5.6.5 are stated within the text. The waiting period runs from denial or revocation, and a suspension has its own term, which the compressed sentence doesn't distort. See S1 and m1 for the two issues I found.
2. **The LUR penalty paragraph.** "For the courts" is right for 1.4.3.8(3)'s "criminal or civil penalties" beside the amended 30-28-124, which is civil only. The fee schedule's line is quoted fairly (p. 5).
3. **Lodging.** The conditional statement is right. See m2 for the resolution's status.
4. **Deed-restricted homes.** The paraphrases of 5.6.8.4(1) to (3) and 5.6.9.4 match the text, "with each subsequent lease" included. Leaving out a deposit comparison is right, since the row points to Colorado's security deposit entry.
5. **Dogs and the FAQ.** Following the ordinance over the FAQ is right: 3.1 and 3.3 name cats and ferrets. For the penalty cite, see m5.
6. **Table 5-2.** Yes, in the dog row; see m4.
7. **Nuisance OCR.** Checked on the page images (see Integrity). It matches.
8. **Penalty figures.** The weeds sentence (ordinance $500 to $1,000 plus up to $100 a day, against 35-5.5-118.5(3)) and the nuisance jail sentence (10.01.5 against 30-15-402(1)) are correctly left "for the courts".
9. **Septic exemptions.** The transfer of title exemptions (8.B.1 to 6) are summarized correctly, and so is the pre-1967 rule (8.C.1).
10. **Wording flips.** I found no may/must or and/or flip. The dropped conditions are m1, m3, m4, m6, m7 and m8.

## Gaps searched

- Bear-resistant refuse containers (LUR 5.5.5 and 5.6.7.13) apply only to RV parks and to mobile home parks and tiny home villages. Park lots are out of scope, so there is nothing to add.
- No rental license, registration, inspection program or county business license (the county's business licenses page). I agree with the drafter's "Not drafted" list and the IPMC lead.

## Closing test

- **Can close after their fixes and a clean round 2** (dated adopted texts, read in the sections cited):
  - short-term rental (S1, m1)
  - household (S1)
  - camping (m3)
  - dogs (m4, m5)
  - nuisance (m6)
  - open burning (m8)
  - second dwelling, noise and marijuana (no findings)
- **Stay open on their leads, as the drafter listed:**
  - lodging: the election result and the January 2027 DR 1003
  - deed-restricted homes: the Maximum Rents and the agreement form
  - septic: the Board of Health's decisions
  - weeds: final adoption

A round 2 is needed because of S1.
