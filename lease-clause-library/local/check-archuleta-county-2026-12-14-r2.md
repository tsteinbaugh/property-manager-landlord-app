# Archuleta County, unincorporated (GEOID 08007): independent check, round 2 (2026-12-14)

Scope: the 13 Archuleta County rows in `local-clauses-CO.csv` and their 59 lines in `citations-local-CO.csv`. First, every passage round 1 changed: the 8 rows listed in the decision log's "round 1 applied (2026-12-14)" entry. Second, a lighter pass over all 13 rows. Sources were the saved corpus (`~/local-corpus-build/CO/archuleta-county/`) and the saved statutes (`~/local-corpus-build/CO/_state/read/30-15-402.txt`, `30-15-401.txt`). I edited no row and left status and last_checked alone.

**Result: 1 serious and 1 minor finding.** Round 1 introduced the serious one: Table 5-2 was read from its text layer, and the page image shows the Agricultural/Ranching district has no pet limit. A round 3 is needed for the dog row only.

## Integrity

- **One web request.** The Land Use Regulations book PDF isn't in `raw/` (deleted for size). Round 1's question 4 asked for Table 5-2 to be checked on the page image. I fetched it once with plain curl from the county site to scratch (2026-12-14T18:15:46Z, HTTP 200, logged in `fetch-log.tsv`). Its SHA-256 matches the one in `SOURCES.txt` and the notes (5ab1ac06…0e14). I viewed PDF page 193 (book page 5-45, Table 5-2) and PDF page 84 (book page 3-9, Table 4) as page images. The PDF was not kept.
- **Round 1's edited passages**, each read against the cited section:
  - LUR 3.2.7, 5.5.6 and 5.5.6.3(4)(a) with (a)(3)(iv); the Definitions (Vacation Rental; Rental, Short-Term, Medium Term, Long-Term); 3.2.4.3(2) and (3); 5.6.2.2 with Table 5-2 (page image) and 3.1.2.1 to 3.1.2.8.
  - Ordinance 23-2023 A&R: recitals, 2.9(c), 2.18, 6.3. Ordinance 9-2008: 7.0 to 7.03, 8.0 to 8.07, OCR text.
  - Ordinance 2024-002: §§ 1 to 3, I.6, II.1 to 5, III.2 to 6, IV.1 to 4, V.1 to 3, VI. Ordinance 18-2017 Second A&R: section 7 definitions and stages, 8.1 to 8.3, 9.2, 11, 12.1 to 12.9, 13.4.
  - `ballot-tourism-tax.txt`, recitals and sections 2 and 6, and its "APPROVED AND ADOPTED this 18th day of August 2026" with blank signature lines; `bocc-Agenda-12.txt`; `bocc-Agenda-December-8-2026.txt` lines 132-133.
  - C.R.S. 30-15-401(1)(e) and 30-15-402(1), (2)(a) as amended by HB 26-1239.
- **Quotes.** Every passage round 1 added inside quotation marks is in its source word for word ("for no more than thirty (30) days").
- **Flips.** None of round 1's edits flips a may/must or an and/or.
- **Territory.** Unchanged and correct: every row except septic is limited to the unincorporated county.

## Round 1 findings: resolved?

- **S1 (30-day line): resolved.** The three passages state 3.2.7 and 5.5.6 ("less than thirty (30) days at a time") and the Definitions' Vacation Rental ("for no more than thirty (30) days") as written. The medium-term range follows its own definition ("at least 30 days, but less than 180 days at a time").
  - The Definitions' Vacation Rental entry itself says "as a short-term rental accommodation", and the Definitions' Short-Term Rental is "less than 30 days at a time". So the Definitions can also be read to agree with 3.2.7.
  - That makes the conflict a reading for the courts, not a certain conflict. The row's sentence "put the line differently" plus "for the courts" with a 31-day cautious course is still the right treatment, and no change is needed.
  - The household parenthetical and the lodging addition are fair.
- **m1 (overflow guests): resolved.** The new sentence reconciles (a)'s "overflow guests may not be allowed (see Section a.3 below)" with (a)(3)(iv)'s "No overflow guests will be allowed unless the OWTS capacity supports such an addition ... and will never exceed two (2) guests".
- **m2 (lodging resolution): resolved.** "Unnumbered and unsigned" describes the posted copy exactly: "RESOLUTION NO. 2026 - ______" with blank signature and attest lines, despite its printed "APPROVED AND ADOPTED" line. "That resolution refers" is the right register.
  - Section 6 speaks of "a majority of registered electors of the unincorporated areas of the County at the November 3, 2026 election". The row's "a majority of the voters in the unincorporated county" is a fair plain reading.
- **m3 (camping): resolved.** Applying the Lodging Conditional Use Permit exception to short stays only is right. 5.5.6 says temporary structures "can be short-term rented with approval of a Lodging Conditional Use Permit", and nothing there reaches living in one. The septic clause matches 3.2.4.3(2) ("At any time when the local health department requires a septic system, the approved system shall be installed or RV removed").
- **m4 (pet numbers): not resolved correctly.** See S1 below. The "within sight" and bite-report edits are right (2.9(c), 6.3).
- **m5 (state penalty): resolved.** The recitals cite both 30-15-101 et seq. and 30-15-401(1)(e). 30-15-402(1) as amended reads "commits a civil infraction and, upon conviction of that infraction, shall be punished by a fine of not more than one thousand dollars for each separate violation". The sentence states it correctly, and the classification is left for the courts.
- **m6 (nuisance appeal): resolved, but the new sentence drops the extension.** See m1 below.
- **m7 (weeds): resolved.** II.2.c ("Notice to at least one Owner or Occupant is sufficient"), IV.1 and V.1 ("with the written authority of the Owner"), IV.2 (ten days "following the mailing, hand-delivery, or posting of the NOV") and V.2's stay are all stated as written.
- **m8 (open burning): resolved, and the narrowing is right.**
  - 8.2 bars "open burning of items that are prohibited in Vegetation Management Burning at any time".
  - Section 7 defines Open Burning as combustion of piles of "clean, dry natural vegetative material". It keeps fireplaces, fire pits and cooking fires using clean, dry, untreated wood or charcoal outside Vegetation Management Burning (exclusions 5 and 6).
  - So limiting the always-on bar to an open burn is correct. The checker's wider wording would have swept in a lawful fire pit.
  - 12.9 is stated as written.

## Findings

### Serious

**S1. Dogs: the pet limit is wrongly applied to the Agricultural/Ranching district** (`edu-dogs-archuleta-county`; this answers round 1's question 4).

- On the page image of Table 5-2 (book page 5-45), AF and AR share one row, and every cell in that row reads "No Limit". The "4 per dwelling. No limit on kittens and puppies up to 3 months old" cells begin with the AE row and run through AE, RR, R, MHP and C. Industrial is "Not Allowed".
- In the text layer, "AR" sits on the line above the first "4 per dwelling" cell, so the drafter, the round 1 checker and round 1's edit all put AR in the four-pet group.
- As written, the row tells an AR landlord the county caps pets at four, and its lease sentence ("require no more pets than the county allows") would carry that cap into the lease. It also says keeping more there is a nuisance under Ordinance 9-2008 section 3.13.1. That misstates the law in a district where much of the unincorporated county's rural rental housing sits.
- The row's notes repeat the error ("in AR, AE, RR, R, MHP and C, No Limit in AF"). Citation line 4490 says the table was read in the saved text.
- **Fix:**
  1. In the "How many" bullet, replace "in the Agricultural/Ranching, Agricultural Estate, Rural Residential, Residential, Mobile Home Park and Commercial districts, with no limit in the Agricultural/Forestry district and none allowed in the Industrial district;" with "in the Agricultural Estate, Rural Residential, Residential, Mobile Home Park and Commercial districts, with no limit in the Agricultural/Forestry and Agricultural/Ranching districts and none allowed in the Industrial district;".
  2. In the notes' round 1 entry, replace "in AR, AE, RR, R, MHP and C, No Limit in AF and Not Allowed in I" with "in AE, RR, R, MHP and C, No Limit in AF and AR (one shared row on the page image; the text layer misplaces AR) and Not Allowed in I". Add a round 2 note: "Round 2 (2026-12-14): Table 5-2 read on the page image (PDF page 193, book page 5-45; PDF re-fetched to scratch, SHA-256 5ab1ac06…0e14): AF and AR share the No Limit row."
  3. Citation line 4490 notes: change "LUR read 2026-12-14 in the saved text of the county PDF" to "LUR Table 5-2 read 2026-12-14 on the page image (book page 5-45; PDF re-fetched to scratch, not kept)".

### Minor

**m1. Nuisance: the 30-day sentence drops the officer's power to extend the time** (`edu-nuisance-rubbish-archuleta-county`).

- The sentence round 1 added says "an appeal or plan in process doesn't excuse failing to abate within the 30 days". That is 8.05's proviso.
- But the same appeal section lets the Enforcement Officer's response "extend the period allowed for abatement" (8.02.1). Extensions or abatement agreements granted in writing are recognized (8.06, 8.06.2), and 8.07 counts failure to adhere to "an abatement plan or extension granted in writing" as the failure to abate.
- As written, the row reads as if no plan could ever move the 30-day date.
- **Fix:** replace "but an appeal or plan in process doesn't excuse failing to abate within the 30 days, and each violation" with "but an appeal or plan in process doesn't excuse failing to abate within the 30 days unless the Enforcement Officer extends the time in writing, and each violation", and change "(sections 7.0, 8.05)" to "(sections 7.0, 8.02.1, 8.05, 8.06)". Add 8.06 to citation line 4493 ("8.0 to 8.06").

## Round 1's questions for round 2

1. **S1:** "for the courts" with a 31-day cautious course is right. See the note above: the Definitions can be read either way, which supports leaving it to the courts. The household parenthetical is fair.
2. **m1:** yes. The sentence follows (a)(3)(iv) and is consistent with (a)'s cross-reference to it.
3. **m3:** yes. The permit exception belongs to short stays only.
4. **m4:** no. AR is "No Limit" (S1 above). AE is "4 per dwelling" in its own row, not a shared cell. Industrial "Not Allowed" is confirmed.
5. **m8:** yes. The narrowing to "an open burn" is required by section 7's exclusions 5 and 6.
6. **m2:** yes.
7. **Flips:** none found.

## Lighter pass over all 13 rows

- **Table 4** (second-dwelling row) checked on the page image (book page 3-9): maximum density "2 DU/ Parcel*" in AR, AE and RR, "5 DU/ Ac." in R and "12 DU/Ac." in MH. That matches the row. LUR 2.1.2.4 to 2.1.2.6 match too, including the three-acre condition and the district lists.
- **Open burning:** Stage 1 and 2 definitions, the 9.2 exemption, the 11.2 rule that permits are invalid during restrictions or a red flag warning, and the 13.4 fines match.
- **Weeds:** "Occupant" (I.6, "owning, occupying or controlling any land") and the 10-day III.5 duty match.
- **Lodging:** sections 2 and 6 match the conditional statement.
- **Dogs:** 2.15, 2.14 and 2.9(a) to (c) match.
- **Short-term rental:** 5.5.6.1, 5.5.6.2 and 5.5.6.3(1), (4)(b), (c) match.
- **Septic, deed-restricted homes, noise, household and marijuana:** round 1 read these without findings, and they had no round 1 edits. Nothing new found on a reread of the bodies against round 1's integrity notes.

## Closing test

- **Can close as VERIFIED now (clean this round, dated adopted texts read in the sections cited):**
  - short-term rental
  - household
  - camping
  - open burning
  - second dwelling
  - noise
  - marijuana
- **Can close after m1's fix and its rule 80 read:** nuisance.
- **Needs S1's fix and a round 3:** dogs. The row is otherwise sound, so round 3 can be confined to the "How many" bullet and its note and citation lines.
- **Stay NEEDS_REVIEW on their leads, as the drafter listed** (no new findings in these rows):
  - lodging: the November 3, 2026 election result, the adopted numbered resolution and the January 2027 DR 1003
  - deed-restricted homes: the Residential Incentives Program Maximum Rents and the deed restriction agreement form are unread
  - septic: the Board of Health's decisions on the transfer of title program and the 2027 fees
  - weeds: Ordinance 2024-002's final adoption record (the posted copy shows only its introduction)
