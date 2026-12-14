# Archuleta County, unincorporated (GEOID 08007): independent check, round 3 (2026-12-14)

Scope (narrow, as round 2 asked): two rows in `local-clauses-CO.csv` and their citation lines in `citations-local-CO.csv`.

- `edu-dogs-archuleta-county`: the "How many" bullet, the lease sentence, the notes and citation line 4490 (LUR 5.6.2.2, Table 5-2; Ord. 9-2008 3.13.1).
- `edu-nuisance-rubbish-archuleta-county`: the Notice bullet's appeal and 30-day/extension sentences, their section cites and citation line 4493.

Sources were the page images saved in the corpus (`~/local-corpus-build/CO/archuleta-county/derived/table-5-2-page.png`, `ord-9-2008-s8-p8.png`, `ord-9-2008-s8-p9.png`) and the OCR text of Ordinance 9-2008 (`txt/ord-9-2008-nuisance.txt`, for 3.13.1). No web request. I edited no row and left status and last_checked alone.

**Result: 0 serious and 1 minor finding.** The dog row is clean. The minor finding is in the nuisance row's appeal sentence, next to the 30-day sentence round 2 changed; the 30-day sentence itself is clean.

## Integrity

- **Table 5-2 on the page image** (book page 5-45; footnotes 37, Res. 2024-36, and 38, Res 2016-62, on the R row):
  - AF and AR share one row, "No Limit" in every column, cats, dogs and potbellied (miniature) pigs included.
  - AE, RR, R, MHP and C each have their own cell: "4 per dwelling. No limit on kittens and puppies up to 3 months old".
  - I: "Not Allowed".
  - The "#" on the table title: "Exempt: In Platted subdivisions in existence as of the effective date of these Regulations (May 23, 2006) recorded covenants addressing animals take precedence."
  - The boxed note ("Agricultural Uses may also be exempt, except for Commercial Stables and Horse Boarding, or Commercial Kennels which require a Land Use Permit") speaks of uses, not a household's pets. Leaving it out, as round 2's sync decided, is right.
- **Ordinance 9-2008, pages 8 and 9 on the images:** 8.0, 8.01 (20 days after service of the NOV on the Owner; hand delivery or Registered Mail), 8.02 (written response within 10 days), 8.02.1, 8.03 (14 days of receiving the written rejection), 8.04, 8.05, 8.06, 8.06.1, 8.06.2 and 8.07 read in full.
- **3.13.1** (OCR, pages 3 and 4): "Any condition in violation of the County's Animal Control or applicable zoning and land use laws regulating the permissibility and number of animals allowed is a nuisance". This supports the row's "Keeping more than the limit is also a nuisance".
- **Flips:** none. No may/must or and/or is flipped in either passage, and neither passage claims more than its source.

## Dogs row (`edu-dogs-archuleta-county`): clean

- **District list:** matches the image. The bullet puts AE, RR, R, MHP and C under the four-per-dwelling limit, AF and AR under no limit, and I under none allowed.
- **(a) The "#" exemption:** handled. "in platted subdivisions in existence as of May 23, 2006, recorded covenants addressing animals take precedence" matches the footnote. Dropping "the effective date of these Regulations" loses nothing, since the date given is that date. The clause follows the district list after a semicolon, so it reads as applying to the whole table, as the "#" on the table title does.
- **(b) Kittens and puppies:** handled. "not counting puppies and kittens up to 3 months old" is a fair plain reading of "No limit on kittens and puppies up to 3 months old" inside the four-per-dwelling cell. It is attached only to the limited districts, which is the only place it appears.
- **Four in total:** "no more than four cats, dogs and potbellied pigs per dwelling" reads the column as one combined limit. That is the plain reading of one cell under a header that lists the three together. No change.
- **(c) AR anywhere else:**
  - The body and the notes (round 1 entry as corrected, round 2 entry) now put AR with AF.
  - Citation line 4490 makes no district claim. Its notes ("LUR Table 5-2 read 2026-12-14 on the page image (book page 5-45; PDF re-fetched to scratch, not kept)") are accurate.
  - The second-dwelling row's "AR, AE, RR" comes from Table 4 (density) and was checked on its own page image in round 2. It has nothing to do with pets.
  - The decision log's round 1 applied entry still records "in AR, AE, RR, R, MHP and C; no limit in AF". That is a dated history entry of what was applied then, and the round 2 applied entry records the correction. No change: the log isn't rewritten.
  - The drafting entry's "4 per dwelling outside AF/AR" is correct.
- **Lease sentence:** "have the lease require no more pets than the county allows" is true in every district. In a pre-2006 platted subdivision, the covenants govern, and the sentence doesn't contradict them.
- **"Amended through December 2025" on line 4490:** the cover reads "Amended through April 2025" and "Amended December 2025" (drafting entry), so the line's wording is supported.

## Nuisance row (`edu-nuisance-rubbish-archuleta-county`)

- **The 30-day/extension sentence: clean.** The sentence reads "no action is taken on the notice while an appeal is decided, but an appeal or plan in process doesn't excuse failing to abate within the 30 days unless the Enforcement Officer extends the time in writing".
  - "No action shall be taken regarding the NOV during any period between the filing of an appeal and service of the determination of the appeal" (8.05).
  - The proviso is 8.05's second sentence.
  - The written extension rests on 8.02.1 (the officer's response may extend the period allowed for abatement), 8.06.1 (only the officer signing the NOV, or a replacement), 8.06.2 ("All stays or extensions ... must be in writing to be valid") and 8.07 (failure to adhere to an extension "granted in writing by the Enforcement Officer" is failure to abate).
  - "Each violation more than 24 hours after the notice is served is a separate one" is 7.0, as round 1 read it.
  - The cite "(sections 7.0, 8.02.1, 8.05, 8.06)" covers the sentence, and 8.06 includes 8.06.1 and 8.06.2.
  - 8.06's discretion to reinstate the original timeframe when an extension's terms aren't met is not stated. Nothing in the sentence contradicts it, and it adds nothing the landlord needs. No change.
- **Citation line 4493: clean.** "8.0 to 8.06" covers every section the body cites. The notes' "8.02.1 and 8.05 to 8.07 on the page images of pages 8 and 9" is accurate.

## Findings

### Minor

**m1. Nuisance: the appeal to the County Administrator drops its condition and its 14-day deadline** (`edu-nuisance-rubbish-archuleta-county`, Notice bullet).

- The row says "The owner may answer in writing, or propose a plan, within 20 days, and then appeal to the County Administrator (sections 8.0 to 8.04)".
- 8.03 allows that appeal only "If the Owner receiving the NOV is unable to reach a resolution with the Enforcement Officer after filing an explanation or remedial plan for abatement". The appeal must be filed "within fourteen (14) days of receiving the written rejection by the Enforcement Officer".
- "And then" reads as a second step open to every owner, and an owner who reads the row has no warning that the second appeal has its own short deadline.
- Rounds 1 and 2 read 8.0 to 8.04 and found the figures right. This is a dropped condition and deadline, not a wrong figure.
- **Fix:** replace "The owner may answer in writing, or propose a plan, within 20 days, and then appeal to the County Administrator (sections 8.0 to 8.04);" with "The owner may answer in writing, or propose a plan, within 20 days, and if that doesn't resolve it, appeal in writing to the County Administrator within 14 days of receiving the Enforcement Officer's written rejection (sections 8.0 to 8.04);". The citation line needs no change.

## Closing test

- **Dogs: can close as VERIFIED.** This round read round 2's edited passage on the page image and found it clean. The row rests on dated adopted texts read in the sections cited (Ordinance 23-2023 as amended and restated, finally adopted April 16, 2024; LUR 5.6.2.2, Table 5-2, Res. 2024-36; Ordinance 9-2008 3.13.1).
- **Nuisance: can close as VERIFIED after m1's fix and its rule 80 read** (8.03 on `derived/ord-9-2008-s8-p8.png`). This is the last round allowed, so the fix is applied at sync and read there.
