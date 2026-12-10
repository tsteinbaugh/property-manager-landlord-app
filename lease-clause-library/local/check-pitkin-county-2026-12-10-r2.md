# [Local law] Pitkin County, unincorporated (GEOID 08097): independent check, round 2 (2026-12-10)

Checker: a fresh Claude Code agent. It worked read-only from:
- the saved corpus, `~/local-corpus-build/CO/pitkin-county/`;
- the 2026 C.R.S. text in `~/local-corpus-build/CO/_state/statutes/` (titles 18, 25, 29, 30, 38);
- the joined library (`library.py join`; the scratch copy is deleted);
- the VERIFIED La Plata, Montrose, Adams and Summit County rows, for consistency.

Nothing was fetched. Status and last_checked are untouched.

## Counts
- **Rows checked:** all 11 `-pitkin-county` rows. Round 1's 21 field edits and 2 citation lines were each read in their sentence against the source.
- **Citation lines:** 34 (32 READ, 2 LEAD), 10 fields each, CRLF throughout. The clauses file is LF, 639 records, 20 fields each.
- **Findings: 0 serious, 9 minor.**
- **Rows with no finding:** caretaker, deed-restricted, noise, trash, weeds, household.
- **Fixes:** 17 field edits on 5 rows (one title, bodyText, notes) and 1 citation line. They are in `/tmp/claude-1000/s/073765674145/scratchpad/pk2/tools/apply_pitkin_county_r2.py`.
- **Script test:** run on a scratch tree holding check-local.py and the five CO files it reads.
  - 18 edits applied. Only the named cells changed: 5 records (STR bodyText and notes; CO detectors bodyText and notes; heating title, bodyText and notes; septic bodyText and notes; dogs bodyText and notes) and citation line 2478.
  - The clauses file kept 639 records, LF only (6,108 LF), 20 fields. The citations file kept 2,510 CRLF lines, 10 fields.
  - `check-local.py`: OK.
  - A second run refused and wrote nothing (old text found 0 times). `--bogus` was refused.
  - A `--dry-run` against the live files passes (18 edits). The scratch tree is deleted.
- **SHA-256:** all 69 `raw/` files match `SOURCES.txt`, and all 221 `MANIFEST.sha256` entries pass. The statute PDFs for titles 18, 25, 29, 30 and 38 pass their manifest. The `.txt` text layers that were read have no manifest of their own.
- **Quote check:** every double-quoted body passage of 12 characters or more was searched in the corpus texts, punctuation-folded. All 16 real quotes were found. The one "miss" was the text between the two quote marks of "quiet", not a quote.
- **Planted near misses:** all 13 absent:
  - "SHALL BE ACCEPTED, PROCESSED"
  - "in a vicious or threatening manner"
  - "within 72 hours after written notification"
  - "Install new batteries in every required CO detector"
  - "more than seven hundred dollars"
  - "three per bedroom"
  - "minimum of three (3) nights"
  - "rented for more than 150 nights"
  - "may be renewed once"
  - "contractually assigned to a tenant only"
  - "Unvented room heaters shall be installed"
  - "the most restrictive document will not prevail"
  - "Short-Term Rental Impact Study final report dated August 2026"

  The three true twins were found: "locating or retrieving wild game in season for a licensed hunter", "in a vicious or terrorizing manner" and "Rural and Remote Zone District SHALL NOT BE ACCEPTED".
- **Parents:** all 11 exist, are VERIFIED, are tagged CO and share the row's topic_key. Every row is ADDS, inactive, NEEDS_REVIEW, jurisdiction 08097. No title or body has research or process wording: a scan for search, corpus, check round, lead, unread, saved, fetched, row, Claude, Taylor and SOP found nothing.

## Round 1's edits, each read against its source
1. **Dogs penalties (S1).** C.R.S. 30-15-102(1) makes a part 1 resolution violation without bodily injury a "petty offense", and (2) makes a bodily-injury offense a class 2 misdemeanor punished under 18-1.3-501.
   - 18-1.3-503(1.5) caps a petty offense at $300, ten days in a county jail, or both.
   - The 18-1.3-501(1)(a.5) table gives class 2: 120 days, $750, or both.
   - Part 1 has no civil infraction, so 5.04.200(A)'s "Civil Infraction, more than six hundred dollars" is fairly left to the courts.
   - The wording matches the VERIFIED La Plata and Montrose rows. Correct.
2. **38-12-301(5) (S2).** The paragraph quotes the statute in substance. It narrows "any state agency, county, or municipality" to "a county's or city's", which fits APCHA, a city-county authority. Correct.
3. **Code currency (M1).**
   - LUC chapter 11's history ends "Ord. 019-2026, 03-25-2026; Ord. 033-2026, 09-23-2026' Ord. 034-2026, 09-23-2026".
   - Chapter 7 prints "Ord. 033-2006, 09-23-2026" twice (7-60-50, 7-60-60).
   - The Title 8 list's last entry is Ordinance 019-2026 (03-25-2026, effective 05-02-2026).
   - The notes state 020 to 034-2026 as leads. That wording sits only in notes, as it should; no body carries it.
4. **STR (M2, M3).**
   - "provide" is right: the code's word is "provision".
   - The RR ban checks out: 3-40-20(e)(7) is "Short-Term Rental"; 3-40-60(e)(1) and 3-40-70(g)(1) also check.
   - 6.50.055's "may be augmented by the Licensing Authority at any time" is right.
   - The Impact Study sentence goes one word beyond its page: see M1 below.
5. **CO detector hard-wiring (M4).** Now matches 11.48.050(A): "In interior alterations, repairs or additions requiring a permit, or when one or more sleeping rooms are added or created ..., detectors shall be hard wired ... where the alterations or repairs result in the removal of interior wall or ceiling finishes unless ...". Correct.
6. **Heating penalty sentence (M5).** "Sets no penalty of its own and doesn't say which applies" is right:
   - 6.12.010 cites the police powers and 25-7-128.
   - 6.12.030(G) has only the owner-liability sentence.

   The repair allowance needs a fix: see M7 below.
7. **Noise 80 dB(A) (M6).** Right. The text after the 6.36.040 table limits the construction-district level to "construction activities holding a valid building permit issued by Pitkin County", and "For construction activities not holding a valid building permit the land use district levels apply."
8. **Trash dumping (M7).** Matches 6.16.020(d): "other than at the Landfill ... excepting industrial tracts of ten (10) or more acres and agricultural lands currently in agricultural use". Correct.
9. **Septic L.3 and L.9 (M8).** Both are right in substance. The sentence's structure now misreads: see M8 below.
10. **Vicious dog and working dogs (M9).** The vicious-dog second prong drops "in a vicious or terrorizing manner". The working-dog exception is placed so it reads onto 5.04.100. See M4 and M5 below.
11. **Household (M10).** Matches the HOUSEHOLD definition's last sentence. Correct.
12. **Caretaker notes (M11).** The Norrie entry is correct.

## Minor findings

**M1. STR: "a final study" goes beyond the page.**
- The Impact Study page lists "Short-Term Rental Impact Study dated August 2026 (PDF)" under "Short-term Rental Impact Study, 08.18.2026 BOCC Work Session".
- "Final" appears only in the phase heading ("Phase 4: Final Short-term Rental Impact Study Report"). That phase's work session was to "finalize the report and implementation steps". Phase 5 reads "Implementation of Recommended Actions, to be determined by BOCC".
- Old: `lists a final study dated August 2026, reviewed at the Board's August 18, 2026 work session, with any recommended actions to be decided by the Board, so check`
- New: `lists a study dated August 2026 among the papers for the Board's August 18, 2026 work session, and says implementation of any recommended actions is to be determined by the Board, so check`

**M2. STR: the mailed-notice rule drops its renewal exception.** 6.50.051: "Mailed notifications are not required for renewal applications unless during the previous license term there have been violations of any County Codes, the terms of the previous license or unresolved complaints concerning the rental activities."
- Old: `adjoining property owners are mailed notice 15 days before an application is decided, and`
- New: `adjoining property owners are mailed notice 15 days before an application is decided (for a renewal, only if there were violations of county codes or the license, or unresolved complaints about the rental, during the previous term), and`
- **Citation line:** the body now cites 3-40-20(e) and RR, but the LUC line still reads `§§ 3-40-60(e), 3-40-70(g) (Short-Term Rental prohibited in TR-1, TR-2)`. It becomes `§§ 3-40-20(e), 3-40-60(e), 3-40-70(g) (Short-Term Rental prohibited in RR, TR-1, TR-2)`.
- Notes get a round 2 sentence.

**M3. Dogs: the body says something the library's pet clause doesn't.**
- "The library's pet clause can require the tenant to follow local animal rules" isn't supported.
- The CO-tagged `pet-policy` clause covers approved pets, pet rent or deposit, the tenant's responsibility for "damage, waste removal, odor, and disturbance", indemnity and revocation for a nuisance. It has no sentence on local laws, licensing or leashes. No VERIFIED county dog row uses this sentence.
- Old: `If you allow dogs, the library's pet clause can require the tenant to follow local animal rules; a fenced yard counts as positive control.`
- New: `If you allow dogs, the library's pet clause makes the tenant responsible for damage, waste removal and disturbance a pet causes and lets you revoke approval of a pet that becomes a nuisance; it doesn't mention licensing, rabies shots or the at-large rules, so if you want the lease to bind the tenant to them, add your own clause saying so. A fenced yard counts as positive control.`
- "A fenced yard counts as positive control" stands: 5.04.070(A)(1) defines it as "tethered, structural fencing of any size and/or invisible fencing system".

**M4. Dogs: the working-dog exception reaches further than 5.04.070(C), and loses "locating or".**
- 5.04.070(C) says: "The control provisions of this section shall not apply to dogs while actually working livestock, locating or retrieving wild game in season for a licensed hunter, or assisting law enforcement officers or while actually being trained for any of these pursuits."
- That exception covers 5.04.070 only. The body puts "These control rules" right after a sentence citing 5.04.070(B) and 5.04.100, and 5.04.100 has no exception.
- Old: `These control rules don't apply to a dog working livestock, retrieving game in season for a licensed hunter or assisting law enforcement, or being trained for that (section 5.04.070(C)).`
- New: `The at-large and harassment rules of section 5.04.070 don't apply to a dog actually working livestock, locating or retrieving game in season for a licensed hunter or assisting law enforcement officers, or being trained for any of these (section 5.04.070(C)).`

**M5. Dogs: the vicious-dog second prong drops its qualifier.**
- 5.04.090: "or which, in a vicious or terrorizing manner, approaches any person in apparent attitude of attack upon the streets, side roads, sidewalks or any public ground or place".
- Without "in a vicious or terrorizing manner", the definition is wider than the code.
- Old: `or that approaches a person in an apparent attitude of attack on a street, road, sidewalk or other public place (section 5.04.090).`
- New: `or that, in a vicious or terrorizing manner, approaches a person in an apparent attitude of attack on a street, side road, sidewalk or other public ground or place (section 5.04.090).`
- Dogs notes get a round 2 sentence covering M3 to M5.

**M6. Heating: the title, the bullet heading and the advice narrow "solid fuel burning device" to wood stoves.**
- 6.12.030(G) bars renting "if a solid fuel burning device is the sole source of heat". The row quotes this whole.
- 6.12.020 defines the term to include "solid fuel-fired stoves, wood stoves of any nature, fireplaces, pellet stoves, solid fuel-fired cooking stoves, combination fuel furnaces or boilers which burn solid fuel". It excludes "gas log fireplaces, decorative gas appliances or electrical appliances".
- The title ("Heated Only by a Wood Stove"), the bullet heading ("a wood stove") and the advice ("never a wood stove alone") could lead a landlord with a pellet stove or fireplace as the only heat to think the rule doesn't reach them.
- Title: `No Renting a Home Heated Only by a Wood Stove, and Limits on Wood Stoves and Fireplaces` becomes `No Renting a Home Heated Only by a Wood or Other Solid-Fuel Stove or Fireplace, and Limits on Stoves and Fireplaces`.
- Heading: `**Not the only heat: a wood stove.**` becomes `**Not the only heat: a wood stove or other solid fuel device.**`
- Before the 6.12.030(H) sentence, add: `A solid fuel burning device includes, among others, wood and pellet stoves, fireplaces, solid fuel-fired cooking stoves and combination fuel furnaces or boilers that burn solid fuel, but not gas log fireplaces, decorative gas appliances or electrical appliances (section 6.12.020).` The definition says "without limitation", so "among others" keeps it open.
- Advice: `never a wood stove alone,` becomes `never a wood stove, pellet stove, fireplace or other solid fuel burning device alone,`

**M7. Heating: round 1's repair allowance drops two limits.**
- 6.12.030(B): "Solid fuel burning devices lawfully existing and installed as of the date of enactment of the ordinance codified in this chapter may be repaired to the extent that such repair, in the reasonable judgment of the chief building inspector, is necessary to prevent the existence of an unsafe condition, and that such repair will not affect the fire box."
- Old: `(a lawfully existing device may still be repaired where the chief building inspector finds it necessary to prevent an unsafe condition and the repair won't affect the fire box)`
- New: `(a device lawfully installed when the chapter was enacted may still be repaired to the extent the chief building inspector reasonably finds necessary to prevent an unsafe condition, if the repair won't affect the fire box)`
- Heating notes get a round 2 sentence covering M6 and M7.

**M8. Septic: round 1's "unless" attaches to the wrong clause.**
- "... the acceptance document issues, which is valid for 12 months and can't be renewed, unless the county issues a conditional acceptance document ..." reads as an exception to non-renewal (L.8).
- L.9 is a different route: where the system doesn't meet the requirements, a conditional document may issue if the purchaser agrees to permit and repair within PCPH's time frame.
- Old: `Defects in the inspection report must be fixed before the acceptance document issues, which is valid for 12 months and can't be renewed, unless the county issues a conditional acceptance document because the buyer agrees to get a permit and make the repairs within the time it sets; the county may also waive a Use Permit where the facts warrant (section 43.4.L.1 to 3, 5 to 9).`
- New: `Defects in the inspection report must be fixed before the acceptance document issues, though where a system doesn't meet the requirements the county may instead issue a conditional acceptance document if the buyer agrees to get a permit and make the repairs within the time it sets; an acceptance document is valid for 12 months and can't be renewed, and the county may also waive a Use Permit where the facts warrant (section 43.4.L.1 to 3, 5 to 9).`
- Notes get a round 2 sentence.

**M9. CO detectors: the advice sentence weakens the battery duty.**
- 11.48.040(C)(2), quoted correctly in the bullet above it, has the owner "Install new batteries in any required CO detector at the beginning of a new lease or tenancy".
- The advice "Give your tenant the written notice and fresh batteries" suggests handing batteries over is enough. The library's `alarm-duties-co` clause also only promises "we will give you any batteries needed".
- Old: `Give your tenant the written notice and fresh batteries at the start of each new lease,`
- New: `At the start of each new lease, install new batteries in every required detector yourself and give your tenant the written notice,`
- The rest of the sentence stands: the alarm clause does put testing and battery replacement on the tenant ("keep, test and maintain every alarm ... including replacing batteries"), as 11.48.040(B)(2) and (D) allow.
- Notes get a round 2 sentence.

## Other checks, no finding
- **STR:** 6.50.010 to .090 match: two per bedroom; 4 and 2 nights; 120 and 180 nights; 15 and 10 days; 24 and 48 hours; 5 business days; $1,000 and $100/$500/$1,000; "SHALL NOT BE ACCEPTED, PROCESSED OR GRANTED"; the lease-content sentence of 6.50.055(12). So do the page's fee tiers (.07/.06/.05%). Penalties fit 30-15-402(1), (2)(a), read whole; (1) was amended by HB 26-1239, effective August 12, 2026.
- **Caretaker:** the LUC 4-30-50(e)(1)(a) to (h) and (2) zones, sizes, parking and deed restriction match, as do the sample covenant's ¶¶ 1, 3, 4, 7, 8 and APCHA III.1.D.1. 29-35-402(21)(b) and 403(2)(b) were read. LUC 10-40 is "as printed" (the $100 and ten days, and the 124.5 civil penalties). The 30-28-124 paragraph's figures ($100 to $2,650; presumptive $500/$1,000/$2,650; ten days; the lien; 10 percent; $3,000 civil infraction) are in the statute.
- **Deed-restricted:**
  - Part I 2.A, 2.B, 3.B; II 1.D, 2.A.1 to 5, 3.A.1.e; III 1.B, 1.D.3.d and e; IV 1.A.1 to 6, 1.C.1, 4.A, 5.B.1 to 4; VI 1.B, 1.D.2.a to c; and definition 67 all match.
  - Table III ($618; $3,686, the RO SF Detached cell) and its notes match: six months; most restrictive prevails; the barred and allowed charges.
  - The Stage 2 fine #3 ($400 to $480) matches.
- **CO detectors:** 11.48.010 to .090 match: both quoted (C) duties; the (B)(2) exception; 70 decibels; March 2, 2009; the class 2 petty offense with $1,000, 90 days, and $250/$500. The penalty paragraph leaves the authority to the courts, and the chapter names none, so that holds.
- **Heating:** IFGC 621.1, IRC G2445 and R1003.1.1, IECC R402.4.2, IBC 101.4.4 (deleted) and the adoption sections match. 30-28-201(1) and 30-28-209(1)(a), (b)(II), (d) were read and match.
- **Noise:** 6.36.030(A), (B)(2)(a), (4), (5)(a) to (e), (13); 6.36.040 (OCR table 50/55, 60/65, 60/65, Not Allowed/80); .060, .070, .110 ($600, ten days, and/or), .120. 30-15-401(1)(m)(II)(B) was read.
- **Trash:** 6.16.010(b), (g), (q); .020(a)(ii), (b), (d), (e); .050(a) to (c)(i), (e); .060(a), (b); 6.44.020 and .030 (48 hours, 6 a.m. and 6 p.m., $350/$500/$1,000, 10 days, the liability sentence).
- **Septic:** 43.2.D.1, 43.4.L.1 to 3 and 5 to 11, O.2.a, 4, 5, P, Q.1 and 2 (= 25-10-113(1), (2), read), 43.14.A, and D.2, 3 and 9 (D.3: operating-permit systems are exempt from L, which "instead" carries). Graywater 6.29.120(B)(3) matches.
- **Weeds:** 6.32.010 to .040 match, including the List A and B sentences and the landowner duty for additional weeds.
- **Household:** the LUC chapter 11 FAMILY, DWELLING UNIT, SINGLE-FAMILY, HOUSEHOLD, HOUSEHOLD LIVING, GROUP LIVING and DORMITORY HOUSING definitions (eight persons) match.
- **Home rule:** Pitkin County is a home rule county. 30-35-103(1) and (4) give it the powers of a statutory county, and part 2 of article 35 grants no separate penalty power. So testing penalties against 30-15-102, 30-15-402, 30-28-124 and 30-28-209 is right.
- **Court-only points:** each has a cautious course that answers it, or is a penalty-fit statement:
  - noise (treat the chapter as applying);
  - household (one lease of a month or longer);
  - deed-restricted (follow the restriction and APCHA's regulations);
  - CO detectors, dogs, trash, caretaker (penalty fit).
- **Other library-clause claims:** the subletting clause (bars short-term rental programs), the landscaping clause (reasonable upkeep unless you provide service; no weeds) and the disturbance clause all match the parent text. Only the pet claim (M3) didn't.
- **Flags:** the recycling flag on `edu-no-recycling-notice-rule-co` still fits, in round 1's wording. No new flag. The heating fix (M6) doesn't touch `edu-heating-duty-co`'s silence sentence on indoor temperature.

## Rule 80: passages edited after this round
After the script runs, these are the last-edited passages Claude Code reads against the source:
- **STR:** the Impact Study sentence (the county page), the mailed-notice parenthesis (6.50.051), and the LUC citation line (LUC 3-40-20(e)).
- **Dogs:** the 5.04.070(C) sentence, the 5.04.090 definition, and the pet clause sentence (against the `pet-policy` parent text).
- **Heating:** the title, the bullet heading, the 6.12.020 definition sentence, the advice clause, and the repair parenthesis (6.12.030(B)).
- **Septic:** the L.9 sentence (43.4.L.7 to 9).
- **CO detectors:** the advice sentence (11.48.040(C)(2)).

None of round 1's other passages need another read; each was read above.

## Leads (unchanged from round 1; for the next pass, not this unit's rows)
- Ordinances 020-2026 to 034-2026 and the August 2026 Impact Study PDF (BOCC records).
- Title 1 (a general penalty, if any).
- LUC 6-30-40(c) and (d) (employee dwelling units).
- Title 6 Appendix 1.
- The weed management plan.
- Title 9's address-change notice.
- 11.35 and 11.36.
- The VERIFIED Summit deed-restricted row's missing 38-12-301(5).

## Script
`python3 -I /tmp/claude-1000/s/073765674145/scratchpad/pk2/tools/apply_pitkin_county_r2.py [--dry-run] [--root REPO]` (default root: the repo).

It edits `lease-clause-library/local/local-clauses-CO.csv`, byte-exact: the named fields of 5 rows by id, 17 edits. It also edits `citations-local-CO.csv`: 1 line.

It refuses everything if:
- any old text isn't found exactly once in its record (or the citations file);
- the old text lies outside the named field;
- an edit would change any other field;
- it is given an unrecognized argument.

It doesn't touch status, last_checked or the log.
