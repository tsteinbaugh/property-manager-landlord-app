# Trinidad city (GEOID 0878610): independent check, round 1 (2026-12-10)

Scope: the 19 Trinidad rows in `local-clauses-CO.csv` (all NEEDS_REVIEW) and their 118 lines in `citations-local-CO.csv`. I read them against the saved corpus (`~/local-corpus-build/CO/trinidad/`), the saved model-code transcripts (`~/local-corpus-build/CO/_model-codes-2026-12-02/`) and the saved statutes (`~/local-corpus-build/CO/_state/statutes/`). I fetched nothing from the web. I left status and last_checked alone.

**Result: 3 serious and 9 minor findings.** All of them are fixed by `apply-trinidad-r1.py`, which makes 48 field edits in 13 rows, replaces 2 citation lines and inserts 3. No row can close this round (see "Closing test").

## Integrity

- **Hashes.**
  - The corpus `MANIFEST.sha256` checks out: 320 of 320 OK.
  - `SOURCES.txt` lists 153 raw files, and none is bad.
  - The statute PDFs for titles 6, 12, 13, 16, 18, 29, 31, 38, 39 and 44 match `MANIFEST.sha256`.
  - The IPMC 2024 chapter 6 transcript (`chrome/ipmc2024-ch6-601-602.txt`) matches its recorded e4fb48f3…4852.
- **Quotes.**
  - All 66 quoted passages in the bodies were found in their sources, after normalizing quote marks and whitespace (the inch mark in `(6")` is handled).
  - I planted near-miss quotes, and none of them was found. They were: "within five (5) hours", "more than four (4) cats", "of seven percent (7%)", "greater than two years" and "for a term of not less than three (3) months".
- **Figures.** These figures were checked against the code text:
  - fines and fees: $300 to $2,650 and 90 days (1-8); $10 and $50 business license, prorated (9-6, 9-7); 10% and 5% late penalties (9-9); $150/$125/$100/$75 plus $50 contractor fees (5-10); $5,000 bond and $1M/$2M insurance (5-12); $1,000 administrative fee and 20 days (16-65); 6% lodging tax and 4% sales tax;
  - time limits: 4 hours, 5:00 p.m. to 7:00 a.m. and 5% (17-10, 17-12); 30 days, 10 days, 5% and 10% (20-17); 48 hours and $300 (20-26, 20-28);
  - limits and measurements: 12 plants and 6 mature (14-146.2); 40%, 850 to 1,000 sq ft and 2 bedrooms (14-49.9.1); 1 space per bedroom (Table 14-61); 6 inches (weeds); three dogs and three cats (4-34); 68 degrees (IPMC 602).
- **Tables.**
  - Table 14-42 was checked on the page image (page 76). O is blank; RE, LDR, MDR, HDR, MHR and NS are C; CC, HP and TMU are P; I is blank. The row matches.
  - "Uses Not Specified" is C in every district, which is consistent with 14-42(C) as the row gives it.
- **ADDS only, exceptions kept.**
  - The household row defers to C.R.S. 29-20-111.
  - The ADU row gives only the city's own limits.
  - The habitability paragraph matches state law (see below).
  - Exceptions are kept in 20-17(1), 11-3(1), 5-10(1) and IPMC 602.3.
  - The exceptions found missing are S1 and S2 below.
- **Titles.** None names the jurisdiction or claims more than its row. The contractor title overstates the exemption (m3).

## Findings

### Serious

**S1. The contractor row leaves out the state's electrical and plumbing licensing rule** (`edu-contractor-licensing-trinidad`).

- The row's cautious course for doing your own work is to get the Chief Building Official's written answer. That doesn't cover the stricter rule: state law takes tenant-occupied rentals out of an owner's electrical and plumbing exemptions (C.R.S. 12-115-116(2), (4); 12-155-118(2), (6)).
- The draft's notes say the statutes were "not read for this row", and line 108 is still a LEAD.
- I read 12-115-116 and 12-155-118 whole (crs2026-title-12.txt).
- **Fix:**
  - Insert the paragraph from `edu-contractor-license-evans` (VERIFIED), byte-exact, after the paragraph ending "…that the Contractor chosen is licensed."
  - Change line 108 to READ, citing (2), (4) and (2), (6).
  - Update the notes.

**S2. The trash row contradicts state habitability law** (`edu-trash-trinidad`).

- The row says "if the tenant is to arrange it, have them use a licensed hauler…". It treats arranging collection as something the lease can shift to the tenant.
- But state law makes enough exterior receptacles, serviced and emptied often enough, the landlord's duty (C.R.S. 38-12-505(1)(b)(IX)). A lease term shifting that duty is void (503(10)), except under 506's separate agreement for a single-family home. And Colorado bars charging the tenant for a service needed to meet the duty (6-1-737(4)(f), read in crs2026-title-06.txt).
- **Fix:**
  - After "The code doesn't say who must arrange collection at a rental or require recycling.", insert the standard VERIFIED paragraph from `edu-trash-junk-westminster`, byte-exact, through "…or include it in the rent."
  - Then add: "Use a licensed hauler with at least weekly pickup, or haul the waste yourself to a sanitary landfill, and say in the lease who takes the containers out and back and where they are kept." This rests on 11-3(1)'s self-haul rule and 11-8(2).
  - Add a citation line for the four statutes.

**S3. The nuisance row treats C.R.S. 31-15-401(1)(c) as settled for a home rule city** (`edu-nuisance-trinidad`).

- The row says "That limits what the city can charge you for your tenant's nuisance". Trinidad is home rule (charter 13.2).
- The VERIFIED wording since 2026-12-10 (Englewood, Arvada, Broomfield, Centennial and others) is that whether the state rule limits a home rule city's own code "is for the courts".
- **Fix:** replace that sentence with "Trinidad is a home rule city, and whether that state rule limits its own code is for the courts, so the cautious course is to act on any notice at once; either way, it doesn't stop the city from abating the nuisance."
- Update the notes' drafting call.

### Minor

**m1. Property maintenance: the wrong unit is said to be reenacted.** Ord. 4052 repealed and reenacted Article 1 of chapter 5 (the chapter heading note), not the chapter. Fix: "in Article 1 of chapter 5, as repealed and reenacted by Ordinance No. 4052". (The chapter 5 table of contents numbers Article 5 differently from the body, 5-25 to 5-32 against 5-26 to 5-33. That is stale; the row correctly uses the body.)

**m2. Short-term rental: the long-term rental definition is in the Land Use Code too.**

- The row says City Code 1-2(28) "isn't tied to the Land Use Code's use", and the notes say the term is "used nowhere else".
- But the Land Use Code defines long-term rental at 14-13(79), word for word, with Primary Residence at 14-13(124) and again at (133).
- **Fix:** cite both, and say only that the code doesn't make a rental that isn't long-term a short-term rental. Correct the notes, and add a citation line for 14-13(79), (124), (133).

**m3. Contractor: the owner exemption is stated too broadly.**

- 5-10(1) covers "the homeowner's occupied residence, or a building or structure accessory to such residence". The title ("…That Covers Only Your Own Home") and the sentence "not a rental you own" leave out the accessory buildings, and they decide a case the code doesn't decide: a unit rented out at the home you live in.
- **Fix:**
  - Retitle the row "…the Homeowner Exemption for the Home You Live In".
  - Say the code doesn't say whether the exemption reaches an ADU at the home you live in, so the cautious course applies there too.
  - Add 5-10(3)'s "unless amended by resolution of the City Council" to the fees, and 5-12(1)'s "as required by state law" to workers' compensation.

**m4. Marijuana: the subsection cites and the outdoor-cultivation sentence are off.**

- Items 2 to 9 of Article 12 sit under 14-146.2(A), as the indentation and the "A. … shall be bound by the following" lead-in show. They are not subsections of the heading section 14-140.
- **Fix:** cite 14-146.2(A)(2), (3), (4), (6); (A)(5); (A)(7); (A)(8), (9).
- 14-152(A) is in Article 13 (licensed businesses), and it limits outdoor cultivation rather than "allowing" it. **Fix:** "Outdoor cultivation, outside any structure, is limited to … (section 14-152(A), in the article on licensed marijuana businesses)."
- The state rules (C.R.S. 18-18-406(3)(a)(II), (3)(b)) are left to Colorado's entry, which is acceptable.

**m5. The general penalty sentence drops 1-8's condition (11 rows).**

- 1-8(1) applies only where "any act or failure to do a required act is prohibited or is made or declared to be unlawful or an offense or a misdemeanor, and no specific penalty is provided". The rows say "Where a section sets no penalty of its own".
- **Fix** in the property maintenance, heat, vacant property, offenders, short-term rental, ADU, snow, nuisance, junk vehicles, contractor and marijuana rows: "Where the code prohibits an act, or a failure to do a required act, or makes it unlawful or an offense, and sets no penalty of its own, a violation is punished by…".

**m6. Snow: the row reads something into 17-10, and doesn't answer the drafter's penalty question.**

- "So snow that ends during the day is to be cleared within 4 hours" isn't in 17-10, which says "within four (4) hours (from 5:00 p.m. to 7:00 a.m., excepted) after any fall of snow". **Fix:** "So the 4 hours run after a fall of snow, and the hours from 5:00 p.m. to 7:00 a.m. don't count; the code doesn't say whether they start when the snow begins or when it stops, so clear it as soon as you can."
- On the drafter's question: 17-10 says "shall" without declaring a failure unlawful, so with m5's wording the body should say so. **Added:** "Section 17-10 says what an owner "shall" do without making a failure unlawful or an offense, so whether the general penalty reaches it is for the courts; the city's own remedy, clearing the walk and assessing the cost, is in section 17-12."

**m7. Utilities: the charge is narrower than the row says.**

- 12-69(5) charges the customer "any expenses the City may incur in turning the service off", not "its costs" generally. **Fix:** "turn the water off at the meter, the stop box or the corporation stop and charge the customer its costs of turning it off".
- Optional, not in the script: the third-party notification under 12-4(1)(a) could be offered as a way for the owner to get shutoff notices.

**m8. Nuisance: the trees chapter is missing.**

- Chapter 19 Article 1 makes dead, dying, infested, dangerous or obstructing trees and shrubs on private property public nuisances (19-4). Letting one remain is unlawful (19-5).
- The owner, agent, lessee or occupant abates it (19-7(3)). The owner of record gets written notice giving at least 20 days (19-7(4), (5)(d)). After that the city abates, as a charge and lien collected as a special assessment, or by suing the owner (19-7(6)). The penalty is up to $300, 90 days, or both (19-11).
- The draft's notes mention the 19-4 search hit, but no row states it.
- **Fix:** add a "Trees and shrubs" paragraph before "Your tenant's nuisance", plus a citation line.

**m9. Junk vehicles: the penalty rule is called "not stated" when 20-2(2) does state one.**

- 20-2(2) covers "any provision of Chapter 20 of this code". A violation is a traffic infraction (fine up to $1,000, no imprisonment) if its title 42 article 4 counterpart is one, or if no counterpart exists. Other chapter 20 violations are misdemeanors under 20-3(2).
- What is genuinely open is how 20-2(2), which sits among the Model Traffic Code modifications, and 1-8 fit 20-17. That is for the courts, not "isn't stated".
- **Fix:** state 20-2(2)'s rule and 20-3(2)'s, and say which applies to 20-17 is for the courts.
- Update line 101. It should note 20-2's Ord. 1822 and that 20-3 prints "$2,6500.00" beside "Two Thousand Six Hundred and Fifty Dollars"; the row's $2,650 follows the words, which is right.

## The drafter's questions

- **Stale cross-references:** 5-30(1)(f) "5-14", 5-59(3) "5-53(2)", 4-6(2) "4-2", Table 14-42's "Sec. 14.49.5" and 14-146.2(A)(8)(a)'s "(b)(i)". None of them is stated as a rule in the bodies. The draft was right not to rely on them; the short-term rental row states only what the table prints ("points to") and what 14-49.5 is.
- **"$2,6500.00"** (20-3(2)): the words "Two Thousand Six Hundred and Fifty Dollars" control, so $2,650 is right (see m9).
- **The "2018 ICC code" page:** the Building Inspections page is undated and stale against 5-8's 2024 adoption. The draft was right not to state it.
- **Heat:** the row matches the IPMC 2024 transcript (601.2, 602.2, 602.3 with exceptions 1 and 2, 602.5) and 5-8's amendment "January 1 to December 31". 68°F in habitable rooms is right.
- **Snow's "shall" and the default penalty:** see m6.
- **The 1-35 lien and a tenant's bill:** 1-35 liens "money owed … which concern or benefit the real property of the obligor". The row correctly says the code doesn't decide whether a tenant's bill liens the owner's land, and gives the cautious course (keep the account, or check it). No change.
- **31-15-401(1)(c) and home rule:** see S3.

## Court of record (10-1(1)(b) against 13-10-102(3))

- 10-1(1)(b) (Ord. 2090, eff. 12/13/19) establishes "a qualified municipal court of record" with a verbatim record and a judge licensed to practice law in Colorado. That meets 13-10-102(3), so the single court-of-record limit holds: $2,650, adjusted each January 1, and 364 days (13-10-113(1)).
- 113(1.5)'s limit for a court not of record ($300, no jail; not supersedable under 103) doesn't apply.
- The city's own figures sit inside that limit: 1-8's $2,650 and 90 days, chapter-specific $300 and 90 days, and 20-2(2)'s $1,000. 113(2) holds the judge to the ordinance limits, as every row says.

## Habitability paragraph

- The property maintenance row's habitability paragraph (the only Trinidad row with one) is byte-exact to Fort Morgan's (VERIFIED) and to Cortez's, the repair-notice fix of 2026-12-08 (log, line 6956). A word diff against Larimer County differs only in city/county.
- Its content matches C.R.S. 38-12-503(2), (3)(a)(II), (3)(b)(I), (3)(e)(I) and (4)(a)(II), all read.

## Proposed "Exception due to local rule" flags

- `edu-heating-duty-co`: the flagged sentence exists in `clauses/CO.csv`, and it states silence (state law sets no temperature). Trinidad's 68°F all year adds to it. The flag is right.
- `edu-no-sex-offender-occupancy-rule-co`: the sentence exists and states that the state has no such rule. Trinidad's one-offender limit for unrelated households adds to it. The flag is right and follows VERIFIED peers. Several VERIFIED peers flag the whole sentence; some narrow it with "Affects:", and either is acceptable.
- Both flags are proposed in notes only, as the routine requires.

## Short-term rental table and marijuana

- **Table 14-42:** see Integrity; it matches the page image.
- **Marijuana:**
  - Article 12 was read whole against the row, and it matches in substance apart from m4.
  - State law: the 12-plant limit per residence and the enclosed, locked space are in C.R.S. 18-18-406(3)(a)(II) and (3)(b). The row leaves them to Colorado's entry, so it adds nothing contrary.
  - 14-146.1's primary residence includes a rented one, as stated.

## Currency (all rows)

- The code pages carry ordinance notes through Ord. 4059 (eff. 10/16/26).
- From the agendas, January 2025 to December 7, 2026, two adopted actions are still missing from the pages:
  - an ordinance amending 10-5 "to adjust fines and fees associated with dog and cat violations" (second reading May 6, 2025);
  - the emergency Water Use Restriction Code (July 21, 2026).
- Pending for December 15, 2026: the electric rate (12-12), water rate, sewer rate and landfill and utility ordinances (first readings November 17 and 23).
- December 1, 2026: a resolution to "update the Level 3 Water Resolution" was on the agenda. That touches the watering row.
- The city posts no minutes or ordinance texts. The agenda gaps remain those named in the decision log (nine 404s).

## Closing test (after this round's fixes)

No row closes this round. Every row waits on the currency gap above, since later amendments can't be ruled out from city documents. Rows changed by the script also wait on the rule 80 read of their edited passages.

| Row | Could close after the fixes? | Waits on |
|---|---|---|
| property-maintenance-code | No | currency; rule 80 (m1, m5) |
| indoor-heat | No | currency; rule 80 (m5) |
| vacant-property-registration | No | currency; rule 80 (m5) |
| business-license | No | currency only |
| household-definition | No | currency only |
| registered-offenders | No | currency; rule 80 (m5) |
| short-term-rental | No | currency; the undated Res. 1683 fee ($400); the Land Use Code (June 2023, notes through Ord. 4008) against the agenda gaps; rule 80 (m2, m5) |
| accessory-dwelling | No | currency; Land Use Code as above; rule 80 (m5) |
| lodging-tax | No | currency (Ord. 4055 seen; 7-46/47 current) |
| utility-service | No | December 15 rate ordinances; currency; rule 80 (m7) |
| weeds | No | currency only |
| watering-rules | No | the unread Water Use Restriction Code and the December 1 Level 3 resolution |
| sidewalk-snow | No | currency; rule 80 (m5, m6) |
| trash | No | the December 15 landfill and utility ordinances; currency; rule 80 (S2) |
| pet-limits | No | the 2025 10-5 dog and cat fines ordinance; the undated Res. 1683 fees; currency |
| nuisance | No | currency; rule 80 (S3, m5, m8) |
| junk-vehicles-rv-parking | No | currency; rule 80 (m5, m9) |
| contractor-licensing | No | currency; any fee resolution (5-10(3)); rule 80 (S1, m3, m5) |
| home-marijuana-grow | No | currency; Land Use Code as above; rule 80 (m4, m5) |

## Passages for the rule 80 read (last edited by round 1)

1. `edu-contractor-licensing-trinidad`:
   - the title;
   - the exemption sentence after the 5-10(1) quote;
   - "unless the City Council amends them by resolution";
   - "workers' compensation coverage as required by state law";
   - the inserted Evans paragraph (copied; read it against Trinidad's context only);
   - the general penalty sentence.
2. `edu-trash-trinidad`: the inserted Westminster paragraph, and the new sentence "Use a licensed hauler … where they are kept."
3. `edu-nuisance-trinidad`:
   - the home rule sentence in "Your tenant's nuisance";
   - the new "Trees and shrubs" paragraph (19-4, 19-5, 19-7(3) to (6), 19-11);
   - the general penalty sentence.
4. `edu-junk-vehicles-rv-parking-trinidad`: the first two sentences of "Penalties" (20-2(2), 20-3(2)), and the general penalty sentence.
5. `edu-short-term-rental-trinidad`: the long-term rental sentence (14-13(79), 1-2(28)), and the general penalty sentence.
6. `edu-home-marijuana-grow-trinidad`: the 14-152(A) sentence, the four 14-146.2(A) cites, and the general penalty sentence.
7. `edu-sidewalk-snow-trinidad`: the sentence after the 17-10 quote, the new 17-10/17-12 sentence in "Penalties", and the general penalty sentence.
8. `edu-utility-service-trinidad`: the 12-69(5) clause.
9. `edu-property-maintenance-code-trinidad`: the 5-8 parenthetical, and the general penalty sentence.
10. `edu-indoor-heat-trinidad`, `edu-vacant-property-registration-trinidad`, `edu-registered-offenders-trinidad`, `edu-accessory-dwelling-trinidad`: the general penalty sentence.
11. Citation lines:
    - replaced: contractor 12-115-116 and 12-155-118 (READ); junk vehicles 20-2(2), 20-3;
    - inserted: trash state statutes; nuisance 19-4 to 19-11; short-term rental 14-13(79), (124), (133).

## Apply script

```
python3 -I /tmp/claude-1000/s/073765674145/scratchpad/tr2/tools/apply-trinidad-r1.py --dry-run
python3 -I /tmp/claude-1000/s/073765674145/scratchpad/tr2/tools/apply-trinidad-r1.py
```

- **What it edits.** It changes only named fields of rows found by id (bodyText, notes, title) and whole citation lines (replace, or insert after a named line).
- **Refusals.** It refuses, and writes nothing, if any of these happens:
  - an old text isn't found exactly once;
  - a VERIFIED source of copied text no longer matches;
  - anything other than the named fields would change;
  - row or line counts come out wrong;
  - an argument isn't recognized (`--root REPO` is accepted, for testing).
- **Byte-exact.** The clauses file is LF; the citations file is CRLF, so the brief's "both LF" is wrong for it, and the script keeps each file's ending.
- **Notes.** Each edited row's notes get a "Round 1 check 2026-12-10" sentence after "Drafted 2026-12-10 by Claude Code."
- **Tested on a scratch copy** with `check-local.py`, OK before and after. Only the 13 rows' bodyText, notes and title changed, and a second run refuses.
