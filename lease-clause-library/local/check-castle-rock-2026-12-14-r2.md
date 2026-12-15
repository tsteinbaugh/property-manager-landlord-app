# Castle Rock town (GEOID 0812415): independent check, round 2 (2026-12-14)

Scope: the 14 Castle Rock rows in `local-clauses-CO.csv` (ids ending `-castle-rock`; all LANDLORD_EDUCATION, NEEDS_REVIEW, inactive, ADDS), with the new `edu-open-burning-castle-rock` checked at round 1 depth, and their 68 lines in `citations-local-CO.csv` (5268-5335). I read them against the section "Castle Rock town: round 1 applied, with the Chrome pass 2 reads (2026-12-14)" and its old → new list, the drafting section of the same day, and `check-castle-rock-2026-12-14-r1.md`. Sources: the 30 files in `~/local-corpus-build/CO/castle-rock/chrome/` (first pass and `*-p2.txt`), `SOURCES.txt`, `fetch-log.tsv`, the saved 2026 C.R.S. (titles 29, 31, 38, 39; last heading match), the parent rows through `library.py join`, and today's VERIFIED Fruita, Lamar and La Junta rows for wording. I did not draft, edit or apply round 1 on these rows. I edited no row, made no web or browser request and ran no backend tests.

**Result: 0 serious and 8 minor findings.** The round isn't clean. Every round 1 change was applied as the record says and reads true to its source; none of the findings undoes one. The findings are one actor slip (r2-m1), two provisions the pass 2 reads brought in that the household and ADU rows should state (r2-m2, r2-m3: 17.01.020(C) and 17.62), a scope point and the one transcribed quote in the parking row (r2-m4), a "shall" made "may" in the noise variance (r2-m5), three noise rules worth adding (r2-m6, question c), and two fixes to the new open burning row (r2-m7, r2-m8: the 21-year-old supervisor, and Stage 1's welding and spark arrester rules). With the fixes applied as given, 13 rows can close as VERIFIED; the noise row stays NEEDS_REVIEW on Ordinance No. 2026-031.

## Integrity

- **Hashes.** All 30 `chrome/` files match `SOURCES.txt` (`sha256sum -c`: 30 OK).
- **Transcribed files.** Eight pass 2 files say "SCREEN TRANSCRIPTION" in their headers: 9.16 from (B)(8), 6.02.240-.350, Title 8 from 8.24.100, Title 10 from 10.12.020, 3.04 from (UU), 3.05 after 3.05.250(A)(2), 15.22 and 15.28. The exact (get_page_text) pass 2 files are 17.54, 17.26, 17.01, 17.62, 17.52, 13.14 whole, 13.12 and 15.06.
- **Marking of transcribed sources:**
  - **Rows:** the notes of every row that takes anything from a transcribed file say so: noise, parking, pets, building codes, open burning, and taxes (3.04 from (UU) and 3.05, which the tax body doesn't use).
  - **Citations:** every citation line for a transcribed file says "transcribed from the screen in Chrome": 5311 (9.16), 5317 (10.16, 10.20), 5322 (6.02.240-.350), 5330 (15.22, 15.28; 15.06 marked exact), 5331 (8.26 LEAD on the nuisance row) and 5332 (8.26).
  - **The one quote in a body that rests on transcription** is 10.20.010's "does not display current, valid license plates or tags" (parking row). It is marked in the row's notes and on line 5317. It matters to the landlord because the lease advice rests on it, so r2-m4 rewords it as a paraphrase; a Chrome confirmation is also listed below. No other body quotes a transcribed file: the open burning, pets (6.02.340), noise (9.16.050-.110) and building (15.22, 15.28) passages are paraphrases.
- **The four uncodified ordinances** are titled correctly against the home page (`crmc-home-2026-12-14.txt` lines 19-43), and no caveat says what an unread ordinance contains:
  - **2026-044 (tax row).** It amends Chapters 3.04 and 3.05, "to eliminate the cigarette exemption and to further clarify definitions and processes". This matches "TO ELIMINATE THE SALES TAX EXEMPTION FOR CIGARETTES ... AND TO FURTHER CLARIFY DEFINITIONS AND PROCESSES". The row says "may have changed".
  - **2026-037 (utilities row).** It "changes the water, wastewater and stormwater rates and surcharges (amending Chapters 3.16, 4.04, 13.12, 13.15 and 13.30)". This is a fair shortening of the title, which also names development and renewable water fees. The rates belong to 13.12; the row's own figures ($5.00 and $100 per SFE) are 13.14's, which 2026-037's title doesn't name.
  - **2026-035 (open burning row).** It "amends Chapters 8.24 and 8.26 on fireworks and open fire and open burning restrictions", matching "AMENDING VARIOUS PROVISIONS OF CHAPTERS 8.24 AND 8.26 ... REGARDING FIREWORKS AND OPEN FIRE AND OPEN BURNING RESTRICTIONS". The row says "may have changed".
  - **2026-031 (noise row).** It "repeals and reenacts all of Title 9 ... and amends other related sections". The title reads "AUTHORIZING THE REPEAL AND REENACTMENT OF TITLE 9 ... AND THE AMENDMENT OF OTHER RELATED SECTIONS". "Repeals and reenacts" is a fair reading of an adopted ordinance that authorizes it, and "may have been replaced" keeps it a possibility.
  - **LEAD lines:** each of the four is a LEAD line saying the PDF couldn't be read (5272, 5292, 5314, 5334).
- **Quote check (my own, `scratchpad/cr-r2/qc.py`, `python3 -I`):**
  - **Method:** every double-quoted passage of 8 or more characters in the 14 titles and bodies, split at ellipses and normalized for quote marks, dashes and whitespace. I searched for each against the 30 Chrome files, C.R.S. titles 29, 31, 38 and 39 (page numbers stripped) and the DR 1003 transcript. Each hit is flagged when it is found only in a transcribed file.
  - **Result:** 87 passages, 86 found. The one miss is the 3.04.040 exclusion sentence, where the row prints the code's inner "Lodging" in single quotes. Read by hand (`crmc-ch3.04-2026-12-14.txt`), it is exact, as at round 1. One passage is found only in a transcribed file: 10.20.010's, above.
  - **Near-misses:** I planted 16, kept in a scratchpad file outside the corpus. All 16 were absent:
    - "does not display current, valid license plates and tags"
    - "Parking is permitted only on the driveway or other paved surfaces on a property"
    - "2 spaces per bedroom"
    - "One single-family manufactured home per parcel"
    - "a detached building with one or more dwelling units on a single lot"
    - "together with late charges, collection costs and other assessments or charges imposed pursuant to this Title"
    - "annoys or disturbs a reasonable person of ordinary sensitivities"
    - "Any noise level measuring in excess of fifty (50) decibels at the property line"
    - "It is unlawful to knowingly commit disorderly conduct"
    - "supervised by a responsible party at least eighteen (18) years of age"
    - a 8.24.110-style "$750.00 ... ninety (90) days"
    - "A variance may be granted after application is made if the Town Council finds"
    - "fined fifty dollars ($50.00) for the first offense; one hundred dollars ($100.00) for the second offense"
    - the IRC adoption with "detached one-family dwellings"
    - "shall apply only to newly constructed buildings and parking areas"
    - "for a period of time longer than forty-eight (48) hours in any seven-day period"
  - **True control:** found ("It is unlawful to keep a dog which, individually or in combination with another dog").
- **`check-local.py`:** `check-local: OK`.
- **Parents:** every `parent_row` exists in the library and is VERIFIED. `edu-open-burning-castle-rock` takes topic `fire-safety-grilling` under `edu-fire-code-standard-co`, as 19 VERIFIED local rows do (Boulder, Grand County, Archuleta County, Park County and others).
- **Landlord-facing text:** no research words in any title or body, and no body states that unread code says anything. 15.18.030.T is named only as the exception 8.26.050 itself names (question f).

## Round 1 changes read against their sources

Each change in the record's old → new list was read at the file and line it gives. All match, apart from what the findings say:
- **m1 (taxes).** `crmc-ch3.04-2026-12-14.txt` line 970 ((JJ)) and 3.04.040's "any natural person who is a permanent resident" are exact, and the company sentence is no wider than the exclusion.
- **m2 (business license).** 5.05.010(I) ("or such shorter term as necessary to reflect the particular nature of the business and/or compliance with other Town regulations"; "a transfer of ownership") is fairly given.
- **m3 (ADU).** 17.61.020(B) (line 20) and (C)(7)'s last sentence (line 162) are exact in substance; 17.26.040(A) and 402(20) are exact. The 17.54 sentence is r2-m3.
- **m4 (utilities).**
  - 13.14.040(D)'s payment order supports "covers water, sewer, nonpotable irrigation and stormwater charges and surcharges".
  - 13.14.060(B)'s "provided that notice of lien shall not be recorded until all administrative appeals ... have concluded" is fairly given.
  - 13.14.080(A) supports "ask Castle Rock Water", and 13.14.080(B)'s prior-dispute condition is fairly given.
  - The SFE wording is question g. The lien actor slip is r2-m1.
- **m5 (utilities pointer).** C.R.S. 38-12-510(1): "Unlawful removal or exclusion includes the willful termination of utilities". The pointer is no wider than that.
- **m6 (nuisance, weeds).** `crmc-title8-2026-12-14.txt` lines 388-396: the statement, the lien, the copy "deposited in the United States mail or personally hand delivered to the owner", and the 30-day written request. Both rows are exact in order and substance.
- **m7 (trash).** 8.20.040(C) (line 982): "no refuse container shall be so placed for a period greater than twenty-four (24) hours". 8.12.040(C) (line 774). Because 8.20.040(C)'s "Notwithstanding any provision of this Chapter" reaches only Chapter 8.20, "Both apply ... whichever comes first" is right.
- **m8 (snow).** 12.16.030(B)(1) (the written notice within ten days, and the owner's choice) and 12.16.120's responsible-party sentence are exact in substance.
- **m9 (noise).** "willfully" is restored.
- **m10 (parking).** 10.10.050's citation condition and 10.08.010's permit areas are as read. The new passages are r2-m4.
- **m11 (pets).** 6.02.070(A)(1) "whichever occurs last" is restated as "the later of". (B)(1) "any dog that must be licensed" and 6.02.080(C) "shall be worn ... at all times" are given fairly. 6.02.110(D) is fairly given.
- **m12 (building codes).**
  - 15.06.010(A) is exact (exact file, line 24). 15.06.040(A), (B) are given fairly.
  - 15.22.010(A), 15.22.030(A) and 15.22.040 match the transcription in substance, paraphrased.
  - 15.28.010(A) lists elevators and escalators, platform lifts and stairway chairlifts, existing elevators, automated people movers and ANSI A117.1 accessibility, so "the ... standards it lists" covers it.
  - The table of contents sentence is a fair subset of the list in the first-pass file's header.
  - Question e: nothing is overstated.
- **m13 (citations).** The four LEAD lines made READ each rest on a saved pass 2 file, and every added line names its file. 5287 (the first-pass 13.14 excerpt) still says "sections 13.14.010 to 13.14.140", though that excerpt left out 13.14.010. Line 5289, the whole chapter, now covers it, so this is a nit and not a finding.
- **m14 (record).** The tax notes and line 5268 now say "about 65,600 characters ... ending at 3.04.090(VV)". The node-id correction is recorded in the round 1 section. Nothing further.

## Findings

### Serious

None.

### Minor

**r2-m1. Utilities: the certification given to the Town Clerk** (`edu-town-water-utilities-castle-rock`).

- 13.14.060(B) has the Town Clerk file the notice of lien. Certification to the County Treasurer is (C)'s: "In addition, the Assistant Town Manager or designee may certify the utility charges ..." (`crmc-ch13.14-whole-2026-12-14-p2.txt`, the (C) paragraph after line 250; exact file).
- The row's lien bullet runs both under one subject: "The Town Clerk is to file ... mailing a copy ..., and "may certify ..."".
- **Fix:** replace `mailing a copy to the owner's billing address, and "may certify the utility charges` with `mailing a copy to the owner's billing address, and the Assistant Town Manager or designee "may certify the utility charges`.

**r2-m2. Household: the zoning code's own consistency clause, and group homes, not stated** (`edu-household-definition-castle-rock`).

- **17.01.020(C).** It was amended by the same Ord. 2026-029 that last amended the family definition (`crmc-ch17.01-2026-12-14-p2.txt` line 81, exact). It says that to the extent any provision of Title 17 "is inconsistent with any federal or state legal requirement", the Title is "intended to be and shall be interpreted to be consistent with such Controlling Legal Requirement". It adds "The Director has the authority to interpret provisions of this Title ... to be consistent with all Controlling Legal Requirements by administrative decision", and gives the Director authority to grant reasonable accommodation requests. "Director" is the Director of Development Services (line 123).
  - This bears directly on the row's 29-20-111 paragraph. The town's own code tells its Director to read the family definition consistently with state law, and gives the landlord a named route to the "written confirmation" the cautious course asks for.
  - The row was drafted with 17.01 unread. Pass 2 read it, but the round 1 record notes only 17.01.030.
- **17.62.030(A).** A group home "for persons with one or more disabilities ... acting as a single dwelling unit" (17.62.010) is a "principal permitted use" in all residential zone districts and residential PDs. It may house no more than nine residents, not counting resident staff, is at least 750 feet from another group home, and is licensed by the state, with the count and the spacing each "except in accordance with the provisions of Section 17.01.020.C" (`crmc-ch17.62-2026-12-14-p2.txt`, exact).
  - The row's cautious course (more than five unrelated people only with written confirmation) would otherwise read as reaching a licensed group home that the code expressly allows.
- **Fix:**
  1. After "So it limits occupancy based on family relationship, and whether it can still be applied to a group of renters is for the courts." insert: " The zoning code itself says that where any of its provisions is inconsistent with a federal or state legal requirement, it "shall be interpreted to be consistent with such Controlling Legal Requirement", and that the Director of Development Services may interpret it that way by administrative decision and may grant reasonable accommodation requests (section 17.01.020(C))."
  2. Replace "only with the town's written confirmation that it won't apply the limit, and" with "only with the town's written confirmation that it won't apply the limit, such as the Director's administrative decision under that section, and".
  3. After that paragraph's last sentence ("Name every occupant in the lease (see Colorado's entry on permitted occupants).") add a new paragraph: "A group home for people with one or more disabilities, acting as a single dwelling unit, is a permitted use in every residential zone district: it may house up to nine residents, not counting resident staff, must be licensed by the state, and may not be within 750 feet of another group home, the count and the spacing each except as section 17.01.020(C) provides (sections 17.62.010, 17.62.030(A))."
  4. Citation line 5286: citation "section 17.01.030, and Chapter 17.62 (Group Homes)" → "sections 17.01.020(C), 17.01.030, and Chapter 17.62 (Group Homes), sections 17.62.010, 17.62.030(A)". Add to its note: "17.01.020(C) 'shall be interpreted to be consistent with such Controlling Legal Requirement'; the Director's administrative decision and reasonable accommodations (line 81); 17.62.030(A) group homes a principal permitted use, nine residents, 750 feet, state license (check round 2, r2-m2)."
  5. Notes: replace "17.62 (group homes) isn't stated in the row" with "17.01.020(C) and 17.62.030(A) are stated in the row (check round 2, r2-m2)".

**r2-m3. ADU: the parking chapter's reach narrowed, and 17.01.020(C) not stated** (`edu-accessory-dwelling-castle-rock`; question a).

- 17.54.020(A): "The off-street parking requirements of this Chapter shall apply to newly constructed buildings and parking areas, for new uses on previously vacant land, for all uses in an expanded building and for enlarged parking areas" (`crmc-ch17.54-2026-12-14-p2.txt` line 54, exact). The row's "applies to newly constructed buildings" drops the expanded building, which is how an attached ADU would be built.
- 17.01.020(C) (r2-m2) is the town's own answer to the state-law paragraph's "may not hold". It belongs beside "Ask Development Services which standards it applies".
- **Fix:**
  1. Replace "The town's parking chapter applies to newly constructed buildings, and" with "The town's parking requirements apply to newly constructed buildings and parking areas, new uses on previously vacant land, all uses in an expanded building and enlarged parking areas, and".
  2. Before "Ask Development Services which standards it applies before you plan a unit" insert: "The zoning code says that where any of its provisions is inconsistent with a state legal requirement, it "shall be interpreted to be consistent with such Controlling Legal Requirement", and the Director of Development Services may so interpret it by administrative decision (section 17.01.020(C)). "
  3. Add a citation line (CRLF, 10 fields, READ, NEEDS_REVIEW, last_checked 2026-12-14): `edu-accessory-dwelling-castle-rock`, "Castle Rock Municipal Code, Title 17, Chapter 17.01 (General Provisions), section 17.01.020(C), https://library.municode.com/co/castle_rock/codes/municipal_code?nodeId=TIT17ZO_CH17.01GEPR, read 2026-12-14 in Taylor's local Chrome (Windows) through Claude in Chrome (pass 2)". Note: "Saved as chrome/crmc-ch17.01-2026-12-14-p2.txt (exact). Line 81: 'shall be interpreted to be consistent with such Controlling Legal Requirement'; the Director's administrative decision. Check round 2, r2-m3."
  4. On line 5281's note, replace "17.54.020(A) applies to newly constructed buildings" with "17.54.020(A) applies to newly constructed buildings and parking areas, new uses on vacant land, expanded buildings and enlarged parking areas".

**r2-m4. Parking: the paved-surface rule's reach, the one transcribed quote, the tow sentence, and inoperable against junked** (`edu-parking-vehicles-castle-rock`; question b).

- **Reach of 17.54.070(A).** The row states it as a rule for every residential lot. The chapter's requirements apply only as 17.54.020(A) says (r2-m3). Whether the paved-surface sentence reaches the existing parking at an older home isn't settled by the text.
- **Transcribed quote.** "does not display current, valid license plates or tags" (10.20.010, `crmc-title10-from-10.12.020-2026-12-14-p2.txt` line 73) can't be confirmed from text. The lease advice rests on it, so it should be a paraphrase, and a Chrome confirmation is recommended (below).
- **Tow sentence.** 10.20.050: "the operator shall use and employ those procedures for removal, notification and sale". "a towing operator removes it under state law's procedures" reads as though removal follows by rule; the section only governs how an operator who removes it must proceed.
- **Inoperable against junked.** 8.01.100(I)'s screened side or rear yard and its one-vehicle, 30-day allowance are in the nuisance chapter only. A vehicle that is wrecked, partly dismantled, missing a part needed on the street, or without current plates is also a junked vehicle, and 10.20.030 allows it on private property only in an enclosed building or under its other exceptions (a properly zoned business, an impound lot, a Council permit). 17.54.020(B)(3) sends junked vehicle storage to 10.20.030. As written, the first bullet can lead a landlord to think a screened yard is enough for a dismantled car.
- **Question b.** "vehicles without current, valid plates must be kept in the garage or removed" is fair lease advice under 10.20.010 and 10.20.030 (a garage is an enclosed building). The other exceptions don't fit a home lease.
- **Fix:**
  1. Replace `or "does not display current, valid license plates or tags";` with `or doesn't display current, valid license plates or tags;`.
  2. Replace "and a towing operator removes it under state law's procedures (sections 10.20.010, 10.20.050)." with "and a towing operator who removes it must follow state law's procedures (sections 10.20.010, 10.20.050)."
  3. After "a violation is also a nuisance (section 10.20.070)." add: " The screened-yard and 30-day allowances above are in the nuisance chapter only; a vehicle that is also a junked vehicle may stay outside an enclosed building only under one of section 10.20.030's other exceptions (see also section 17.54.020(B)(3))."
  4. After `"Parking is permitted only on the driveway, parking lot or other paved surfaces on a property" (section 17.54.070(A)).` add: " The parking chapter's requirements apply to newly constructed buildings and parking areas, new uses on previously vacant land, all uses in an expanded building and enlarged parking areas (section 17.54.020(A)); ask Development Services whether the paved-surface rule reaches the existing parking at an older home before letting a tenant park on gravel or grass."
  5. Line 5320's citation: "sections 17.54.020(B), (C), 17.54.070(A), 17.54.130" → "sections 17.54.020(A), (B), (C), 17.54.070(A), 17.54.130". Line 5317's note: after "'does not display current, valid license plates or tags'" add "(paraphrased in the body, check round 2, r2-m4)".
  6. Notes: in the round 1 paragraph, after "(the one quote, 'does not display current, valid license plates or tags', line 73, rests on the transcription)" add "; check round 2, r2-m4: reworded as a paraphrase without quotation marks".

**r2-m5. Noise: the variance "shall" made "may", and its findings run together** (`edu-noise-castle-rock`; question c).

- 9.16.070(E) as transcribed (line 45): "A variance shall be granted after application is made if the Town Council finds that compliance will cause any undue hardship and further finds that: 1. ... or 2. ... In either case, the Town Council must also find that no reasonable alternative is available".
- The row says "the Council may grant a variance where compliance would cause undue hardship, the applicant needs more time ... or the activity is temporary ..., and no reasonable alternative is available". That changes "shall" to "may". Its comma list also reads as three alternatives, where undue hardship and no reasonable alternative are both required, with one of the two others.
- **Fix:** replace "the Council may grant a variance where compliance would cause undue hardship, the applicant needs more time to comply or the activity is temporary and can't comply even with the best available control technology, and no reasonable alternative is available, with conditions such as dates, times and sound levels (section 9.16.070)." with "a variance is to be granted if the Council finds that compliance would cause undue hardship, that either the applicant needs more time to comply or the activity is temporary and can't comply even with the best available control technology, and that no reasonable alternative is available; the Council then sets conditions such as dates, times and sound levels (section 9.16.070)."
- The rest of the paragraph is faithful to the transcription:
  - 9.16.050's exemptions;
  - 9.16.070(B)'s parade, fireworks display and temporary street closure permits;
  - 9.16.110(A)'s special event permits;
  - 9.16.060's $950 and 180 days.

**r2-m6. Noise: three nearby prohibitions that reach a rental, read but left out** (`edu-noise-castle-rock`; question c).

- 9.16.030(B)(9) (gas-powered yard equipment, 10 p.m. to 7 a.m., in any residential area) bears on whoever mows under the lease. (B)(10) (live music audible at a residential boundary, midnight to 7 a.m.) is tenant conduct. (B)(11) (permissible fireworks) ties to the open burning row.
- They are on lines 12-14 of the transcribed file, so they are paraphrased, nothing quoted. The row's "The specific prohibitions include:" leaves room for them, and they should be added.
- **Fix:** after the bullet "- repairing, rebuilding or testing a vehicle so as to cause a noise disturbance across a residential property boundary (section 9.16.030(B)(6))." add:
  - "- operating, or letting someone operate, lawnmowers, weed trimmers, chain saws, compressors, pumps or other internal combustion equipment between 10:00 p.m. and 7:00 a.m. in any residential area (section 9.16.030(B)(9));"
  - "- playing or performing live music audible at a residential property boundary between midnight and 7:00 a.m. (section 9.16.030(B)(10));"
  - "- using permissible fireworks while Stage 2 fire restrictions are in effect, other than in professional commercial displays, or, with no fire restrictions declared, on any day but the Fourth of July between 8:00 a.m. and 10:00 p.m. (section 9.16.030(B)(11); see the town's entry on open fires)."
- Line 5311's note: add "9.16.030(B)(9)-(11) (lines 12-14) stated, paraphrased (check round 2, r2-m6)". Row notes: a dated round 2 sentence saying the same.
- On (B)(11)'s reach: it speaks only of Stage 2 and of times "with no fire restrictions declared". The bullet leaves Stage 1 unstated, as the code does.

**r2-m7. Open burning: the supervisor's age widened to "an adult"** (`edu-open-burning-castle-rock`; question f).

- 8.26.040, allowable activity 5 (line 40, transcribed): "so long as said fires are supervised by a responsible party at least twenty-one (21) years of age". The body says this correctly. The title ("With an Adult Supervising in Stage 1") and the lease sentence ("used only under an adult's supervision") widen it: an 18-year-old is an adult. The lease sentence also drops that the condition holds only while restrictions are in effect.
- **Fix:**
  1. Title: replace "With an Adult Supervising in Stage 1" with "With a Supervisor 21 or Older in Stage 1".
  2. Body: replace "say in the lease that it is used only under an adult's supervision as the restrictions require, and not at all in Stage 2." with "say in the lease that while Stage 1 restrictions are in effect it may be used only under the supervision of a responsible person at least 21 years old, and not at all in Stage 2."

**r2-m8. Open burning: Stage 1's welding and spark arrester rules left out as "not residential"** (`edu-open-burning-castle-rock`; question f).

- 8.26.040, Stage 1 items 3 and 4 (lines 33-34, transcribed): "Prohibiting welding or the operation of torches with open flame in outdoor areas ... without a permit", and "Prohibiting the operation or use of any internal or external combustion engine without a spark-arresting device properly installed, maintained and in effective working order".
- Item 4 has no residential exception, so it reaches a tenant's or contractor's gas yard equipment at a home. Item 3 reaches repair work outdoors at a rental. Drafting call (3) leaves both out as "not residential". That makes Stage 1 narrower than the code, and Stage 2 ("Everything in Stage 1, plus") inherits the gap.
- **Fix:**
  1. Body, Stage 1 bullet: after "fireplaces inside buildings and wood-burning stoves are allowed." insert " Welding or using an open-flame torch outdoors needs a permit, and no internal or external combustion engine may be operated or used without a spark arrester that is properly installed, maintained and working; check that gas-powered yard equipment at the rental has one."
  2. Notes: replace "(3) Stage 1 items 3 and 4 (welding, spark arresters) and allowable activities 3 and 4 (explosive waste, firefighters) left out as not residential." with "(3) Stage 1 items 3 and 4 (welding and torches outdoors without a permit; engines without a working spark arrester) stated, since both reach work and yard equipment at a home (check round 2, r2-m8); allowable activities 3 and 4 (explosive waste, firefighters) left out as not residential."
  3. Line 5332's note: after "Stage 1 and Stage 2 restrictions;" add " Stage 1 items 3 and 4 (welding, spark arresters);".

## Answers to the round 2 questions

- **(a) ADU.**
  - **The MH sentence's conditional is right.** 17.26.040(A) permits "One single-family manufactured home per lot", and 402(20) defines a single-unit detached dwelling as "a detached building with a single dwelling unit on a single lot". Whether a manufactured home on its own lot is such a dwelling isn't settled by either text, and 17.26.060's park standards don't settle it. "may not ... if such a home is" says no more than that.
  - **The 17.54 sentence is neutral.** It claims no fit or misfit, but narrows 17.54.020(A) (r2-m3). 17.01.020(C) should sit beside it (r2-m3).
- **(b) Parking.**
  - Reword the quote as a paraphrase (r2-m4, item 1). A Chrome confirmation of 10.20.010's junked vehicle definition is also worth doing, since the lease advice rests on it.
  - "vehicles without current, valid plates" is a fair use of 10.20.030, with the junked-against-inoperable sentence added (r2-m4, item 3).
- **(c) Noise.**
  - The paragraph is faithful to the transcription, apart from the variance's "shall" and its findings (r2-m5).
  - Add (B)(9)-(11), paraphrased (r2-m6).
- **(d) Pets.** Yes. 6.02.340(B) and (C) are fixed fines of $50, $75 and at least $100 within two-year periods, with a mandatory court appearance, for 6.02.070, .080, .090, .100, .110 and .120. The row's "license, rabies, number limit, running at large, barking or animal waste" matches the section titles at `crmc-title6-2026-12-14.txt` lines 316-513. (D) is a range of $100 to $499 and lists 6.02.230 among others. (A) is "may recommend", and the court may impose (the code says "in lieu of or in addition to"; "may add" is a fair short form). (E) is 1.08.010 "Unless the penalty is specifically set forth herein". No change.
- **(e) Building.** No overstatement. The title names only codes the body states from read chapters. The table of contents sentence lists chapters without saying what they adopt, and points to the Building Division.
- **(f) Open burning.**
  - Every passage matches the transcription in substance, apart from r2-m7 and r2-m8.
  - Naming 15.18.030.T is right: the body names it only as 8.26.050's own exception, without stating what it allows, and line 5335 is a LEAD.
  - The lease sentence doesn't follow the 21-year-old condition (r2-m7).
  - 8.28 (no new solid fuel-burning device or wood-burning fireplace, 8.28.030) and the fireworks chapter are fair leads. 8.28.030 reaches "existing dwellings" and could later go in the building codes row as a rule on replacing a fireplace or stove at a rental. It isn't needed to close these rows.
- **(g) Utilities.** Yes. 13.14 uses SFE as the unit for the late charge (13.14.040(C)), the deposit (13.14.030(C)) and the "erroneous SFE assessment" a bill can be corrected for (13.14.080(A)). 13.12 uses it in its fee tables and reservations, and neither chapter defines it. "the billing unit the code uses" claims no more than that. Dropping 13.14.010 from the body is right.

## Lighter pass over all 14 rows

Besides the passages above, I reread each body against its first-pass sources and found nothing further for these rows:
- taxes;
- business license;
- nuisance;
- weeds;
- trash;
- snow;
- pets;
- building codes.

Wording matches the VERIFIED models:
- the 31-15-401(1)(c) home rule paragraph (Fruita, from Rifle);
- the 704(3)(a)/(b) paragraph and "for the courts";
- the conditional state ADU paragraph with 402(5) and 402(18)(a)-(d) "in the same zoning district";
- the 29-20-111(3), (4) paragraph;
- the code-currency paragraph.

The utilities pointer follows the parent row's subject.

## Per-row closing list

- **VERIFIED now:**
  - `edu-sales-lodging-tax-castle-rock`;
  - `edu-business-license-castle-rock`;
  - `edu-nuisance-castle-rock`;
  - `edu-weeds-castle-rock`;
  - `edu-trash-castle-rock`;
  - `edu-sidewalk-snow-castle-rock`;
  - `edu-pets-castle-rock`;
  - `edu-building-codes-castle-rock`.
- **VERIFIED after the stated fix:**
  - `edu-town-water-utilities-castle-rock` (r2-m1);
  - `edu-household-definition-castle-rock` (r2-m2);
  - `edu-accessory-dwelling-castle-rock` (r2-m3);
  - `edu-parking-vehicles-castle-rock` (r2-m4, with the quote made a paraphrase);
  - `edu-open-burning-castle-rock` (r2-m7, r2-m8).
- **Stays NEEDS_REVIEW:** `edu-noise-castle-rock`, on Ordinance No. 2026-031 (the reenacted Title 9). Apply r2-m5 and r2-m6 meanwhile. The ordinance opened in pass 2 as an embedded PDF that get_page_text couldn't read. It is published, so it isn't an unreachable source yet. If a Chrome read of the PDF (or the Town Clerk's posted copy) also fails, close the row on its caveat, as round 1 said.
- **No round 3 needed** if the fixes are applied as given: nothing is serious, and each fix is exact source text from an exact file (r2-m1 to r2-m4) or a paraphrase of the transcribed text already cited (r2-m5 to r2-m8). The new passages should get the rule 80 read at sync.

## Worth a Chrome confirmation (transcribed text a row relies on)

Claude Code can do these page by page on the Municode pages already used (each loads the whole title; `find` the heading, then read on screen):

1. **10.20.010, the junked vehicle definition's last clause** ("or any vehicle that does not display current, valid license plates or tags"). The parking row's lease advice rests on it. Needed only if the quote is kept; recommended either way.
2. **8.26.040, Stage 1 allowable activity 5's "at least twenty-one (21) years of age"**, and Stage 1 items 3 and 4. The open burning row's title and lease advice rest on the age.
3. **9.16.070(E)'s "A variance shall be granted"**, which r2-m5 restates.
4. **10.16.010(B)'s "seventy-two (72) hours in any seven-day period" and 10.16.030's $100, $250 and $500.** These are figures in the parking row's title and body.
5. **6.02.340(B)-(D)'s figures** ($50, $75, $100; $100 to $499). The pets row states them.

None of these needs a new download. The headers of the transcribed files already warn that "a transcription slip is possible". The rows paraphrase, so a confirmed read would change only a figure if one was mistyped.

## Reproduction

`scratchpad/cr-r2/qc.py` (quote check; `python3 -I qc.py` for the rows, `python3 -I qc.py FILE` for a list of planted strings), `scratchpad/cr-r2/near.txt` (16 near-misses), `scratchpad/cr-r2/ctrl.txt` (control).
