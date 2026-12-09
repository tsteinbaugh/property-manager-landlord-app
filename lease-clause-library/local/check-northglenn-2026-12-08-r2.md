# Independent check, round 2 (SOP rule 80): 19 Northglenn rows, 2026-12-08

Checker: a fresh agent that drafted none of the rows and didn't run round 1. Read only: I fetched nothing, didn't use Chrome, ran no git writes and edited no repo CSV. I read the rows and the sources first, then round 1's report, and rechecked its edits against the text.

## Sources (all from disk)
- **Northglenn code** (`~/local-corpus-build/CO/northglenn/txt/`). `sha256sum -c` against SOURCES.txt passes for all 243 hashed files. Read whole, or every section a row cites:
  - 1-1-10; 4-3; 5-2-8; 5-3 (3, 4(a)(1), "Engaged in Business", 5(c)(10), 6(d)(16), 7(a), 8, 24); 7-3-4, 7-3-5, 7-3-16;
  - 9-11 (3, 5 to 15.5, 22, 25.5, 27.5, 28.5, 30, 31, 31.5); 9-12; 9-14 (3(17), 4, 5, 6, 7, 8); 9-15; 9-17-3 to 9-17-11;
  - 10-5-2, 10-5-5(z), 10-5-6 to 10-5-8; 10-16; 10-19; 10-20;
  - 11-1-3, 11-1-6; 11-3-3(e)(20); 11-3-4(d); 11-7-2 (Household Living, Boarding or Rooming House, Short-Term Rental, Accessory Dwelling Unit); 11-7-6 (Family); 11-7-7;
  - 14-1-4, 14-1-5, 14-2-14 to 14-2-16, 14-3-11, 14-3-14, 14-3-18, 14-3-19; 16-7 (2, 3, 7, 9, 11, 15, 16, 20); 16-10-2, 16-10-6; 18-18; 19-1-1 to 19-1-4, 19-1-13, 19-1-14; 20-2.
- **Use Table 3-2-A** (`raw/images/11-3-2a` to `e.png`), read on the images. Single-family detached is allowed in RS-1, RS-2, RS-3, MN and AG; ADU A+ in RS-1, RS-2, RS-3, RM-1, RM-2, MN and AG; STR √+ in RS-1 to RM-2, MN, MC, MR and AG; boarding √ in RM-2, MN, MC and MR. All match the rows.
- **2026 C.R.S.** (`_state/statutes/`; MANIFEST passes): 13-10-113(1), (1.5); 18-1.3-501(1)(a.5); 18-1.3-503(1.5); 29-20-111 whole; 29-35-403(1), (2); 31-15-401(1)(c); 38-12-505(1)(b)(IX); 38-12-510; 38-45-104(1) to (5); 6-1-737(4)(f).
- **Parent rows**, from a joined library (`library.py join`): edu-alarm-duties-co, edu-cannabis-co, edu-heating-duty-co, edu-no-landlord-registration-rule-co, edu-rent-tax-co, edu-no-sex-offender-occupancy-rule-co, snow-removal, no-sublet-assign, permitted-occupants, edu-post-writ-possessions-co, edu-municipal-utility-lien-co, edu-towing-co and parking-vehicle-rules.
  - Every parent is VERIFIED and active.
  - No local row says a state row is untrue. Where the two differ (CO alarms, heat, registration, offenders, evicted property in the right-of-way, household, ADU owner occupancy), the local row adds to the state row or leaves the question to the courts.

## Checks
- **Quote check.** My own script (`/tmp/claude-1000/s/247620952700/scratchpad/northglenn-r2/tools/qc.py`, run with `python3 -I`; the rows CSV, the jurisdiction, a negatives file and the source paths are arguments). It lowercases the text, keeps only letters and digits, and splits quotes at "...".
  - All 52 double-quoted passages of 12 characters or more in the 19 titles and bodies were found, both before and after my edits.
  - I planted 20 near-miss negatives (`neg.txt`), and all were reported missing. Among them: the control `zzqqxx`; "preempted within the State"; "furnish heat to the tenants"; 70°F; a one-year limit in a court of record; the STR zoning quote with "owns" in place of "resides"; (20)(B) reworded to match (A)(ii); "a sales and use tax license" put into 11-3-3(e)(20)(A); the side yard "adjacent to a fence"; a five-foot fence; firewood "in front of" the building line; "No Vaping"; two-inch letters; "locked and partitioned"; "9-15-10. Penalties"; "civil infraction provision" in 9-11-31.5; the 14-day noxious weed deadline set as 10; a lien on "recording".
  - All 16 true twins were found.
- **Parse check.**
  - `local-clauses-CO.csv`: 517 records including the header, 20 fields each, LF only, and a csv round trip is byte-exact.
  - `citations-local-CO.csv`: 2,026 lines, 10 fields each, CRLF throughout. Northglenn has 96 lines.
  - `check-local.py` prints OK on the repo, and also on a scratch mirror holding my edited copies.
- **Form check.** All 19 rows are CO, jurisdiction 0854330, LANDLORD_EDUCATION, ADDS, inactive and NEEDS_REVIEW, with the parents the log names.
  - The other place names in titles and bodies are only Adams County, Denver and "the Denver region". Each is a Northglenn fact.
  - A scan for team and process words in titles and bodies is clean: no "read", "saved", "searched", rule numbers or row ids, and no research limit stated as a fact.
- **Citation coverage.** By script, every section a body cites has a line for that row. The only exceptions are section ranges the lines already cover and 20-2-1, which appears only inside quoted code text.

## Result
**Not clean: 0 serious and 7 minor findings.**
- 45 field edits on 16 rows:
  - 14 bodies have the same penalty sentence reworded;
  - 12 other title or body edits on 8 rows (nuisances, STR, property maintenance code, weeds, trash, smoking, vehicles, marijuana);
  - 19 notes edits on 16 rows: a round-2 line on every edited row, plus 3 corrections of stale or wrong notes.
- 5 citation lines edited and 6 added.
- 3 rows have no finding: nonresident-owner registration, evicted property, and water and sewer.

**The apply script.** `python3 -I /tmp/claude-1000/s/247620952700/scratchpad/northglenn-r2/tools/apply.py IN_DIR OUT_DIR` works on the files as they are when it runs, so lines that Eagle County or Parker append don't matter. It asserts:
- each old text occurs once in its field and once in its own Northglenn record;
- each citation edit hits exactly one Northglenn line of its row;
- each new line goes after that row's last line and isn't already present, so a second run is refused;
- the csv round trip holds;
- every record has 20 fields and every citation line has 10;
- the clauses file stays LF and the citations file stays CRLF;
- no non-Northglenn record or line changes.

Test run: `/tmp/claude-1000/s/247620952700/scratchpad/northglenn-r2/out/`. It produced 517 records (16 changed) and 2,032 lines.

## Minor findings

1. **The penalty paragraph's state-limit sentence is hard to follow (14 rows).**
   - **Rows:** STR, accommodations, property maintenance code, heat, CO alarm, nuisances, snow, trash, animals, offenders, household, ADU, marijuana, vehicles.
   - **The problem:** round 1's addition reads "..., the highest of which is 364 days in jail, a fine of up to $1,000, or both, or any other limit state law sets, such as its limit for a municipal court of record of 364 days ...". The two "or"s run together, and "its" has no clear antecedent.
   - **Fix** (once in each of the 14 bodies). Replace `petty offenses, the highest of which is 364 days in jail, a fine of up to $1,000, or both, or any other limit state law sets, such as its limit for a municipal court of record of 364 days in jail and a fine of up to $2,650, adjusted for inflation each January 1 (section 1-1-10(a);` with `petty offenses (the highest is 364 days in jail, a fine of up to $1,000, or both) or any other limit state law sets, such as the limit for a municipal court of record: 364 days in jail and a fine of up to $2,650, adjusted for inflation each January 1 (section 1-1-10(a);`.
   - **Effect:** same content, same citations.

2. **"Never by jail" is stated flatly in five rows, while the nuisance row leaves it to the courts.**
   - **Rows:** property maintenance code (9-12), weeds, trash (container storage), smoking, vehicles.
   - **The problem:**
     - Each row's article says a violation "of this section" is a civil infraction or a nuisance, "In no case ... punishable by jail time".
     - Each also makes the violation a nuisance: 9-12-6, 9-17-10, 9-15-5, 9-14-8(3), and 9-11-27.5 and 28.5 themselves. 9-11-31.5 makes permitting a public nuisance "a crime punishable under the general penalty provision of Section 1-1-10".
     - The nuisance row (round 1) already says "how those sections fit with the crime of permitting a nuisance is for the courts". These five rows say "never by jail" without that caveat.
     - Also, 9-15-10, which the weeds row relies on, is a "Procedures and remedies not exclusive" section like 9-17-11, not a penalty section as the weeds notes say (see 3).
   - **Fix:**
     - Append `; how that fits with the crime of permitting a nuisance is for the courts (section 9-11-31.5; see the entry on nuisances)` to the no-jail sentence in the property maintenance code, weeds, trash and smoking rows.
     - In the vehicles row, after "also apply (section 19-1-1(b)(1))", add `; how the no-jail rule fits with the crime of permitting a nuisance is for the courts (section 9-11-31.5; see the entry on nuisances)`.
     - Add a new READ line for 9-11-31.5 to each of the five rows.

3. **`edu-weeds-northglenn` notes are wrong in two places.**
   - Round 1's note calls 9-15-10 a "penalty section". It is "Procedures and remedies not exclusive". The note is corrected and records that the "this section" reading rests on the Ord. 1801 pattern.
   - "abbreviated to examples ('such as')" becomes "('including')", which is the word the body uses.

4. **`edu-nuisances-northglenn`: 9-11-14(b)'s exceptions are dropped.**
   - **The problem:** the body says no junk or litter may be kept outside enclosed structures. The section "shall not be interpreted to prevent" three things:
     - construction, building or landscape materials on a site while a project is under way;
     - storage in a zone where outdoor storage is allowed by right;
     - firewood for use on the site, behind the front building line, cut and neatly stacked.
   - **Fix:** add them to the body. The citation line note is updated.

5. **`edu-trash-northglenn`: a dropped condition.**
   - **The problem:** 9-17-8(b)(2)(C) allows storage in "the side yard of the primary residential structure adjacent to an exterior wall". The row says "in a side yard".
   - **Fix:** "in the side yard next to an exterior wall of the house". The citation note is updated.

6. **`edu-short-term-rental-northglenn`: two attributions wider than their sources.**
   - **(a) A quote is attributed to two sections.**
     - The body quotes "ADUs shall only be used as short-term rentals if the property owner resides on the Property" and cites both 11-3-3(e)(20)(B) and 11-3-4(d)(2)(A)(ii).
     - Only (d)(2)(A)(ii) has those words. (20)(B) reads "Accessory dwelling units occupied for the use of short-term rentals will require the property owner to reside on the property".
     - **Fix:** attribute the quote to (d)(2)(A)(ii) and state (20)(B) in plain words.
   - **(b) A requirement is attributed to the wrong section.**
     - The body cites 11-3-3(e)(20)(A) for "the city's sales and use tax license". (A) says only that "A city-issued license shall be obtained, and all applicable taxes and fees shall be paid, prior to operating". The tax license comes from 5-3-8(b): every "person, retailer or lessor" engaged in business in the City "shall obtain a Sales and Use Tax License".
     - **Fix:** state (A) as it reads, and cite the license to 5-3-8(b). New READ line for 5-3-8(b).

7. **Three smaller dropped items.**
   - **`edu-smoking-common-areas-northglenn`: an owner duty is left out.**
     - 9-14-7(1): "No proprietor or person in charge of any place specifically listed in Section 9-14-4 shall fail to post a sign using the words 'No Smoking' or the international no-smoking symbol ..." The common areas of multiple-unit residential facilities are a listed place (9-14-4(1)(o)). The notes said "9-14-7 (required signs) not stated".
     - **Fix:** add a bullet with the sign rule (letters 1 inch, symbols 5 inches, at eye level on public entrances or visible on entry), with the cautious course of a sign at each entrance to the common areas. The citation line adds 9-14-7(1).
   - **`edu-vehicles-northglenn`: a dropped condition.** 7-3-5(a)(3)'s fence exception needs the fence to keep the vehicle out of view "from any adjacent street or public way, or from abutting land". Added; the citation note is updated.
   - **`edu-home-marijuana-grow-northglenn`: the title says more than the source.** The title says "in a Locked Space Indoors", but 10-20-2(i) and 10-19-2(j) say "locked or partitioned off". The title becomes "in a Secure Space Indoors".

## Round 1's edits, rechecked (all right)
- **Household (S1).** These match the text:
  - 11-7-7(b): "expressly superseded and preempted within the City ... specifically at its definition of 'Family' in Section 11-7-6";
  - (a)(6), the limits based on familial relationship;
  - (a)(7), "purely local concern";
  - 29-20-111(2), "mixed statewide and local concern", (3) and (4).

  Leaving which law controls "for the courts", with the cautious course of following the city's limit or getting its written position, is the library's practice (the Jefferson County, Lakewood, Littleton, Broomfield and El Paso County VERIFIED rows). The row never says either rule is void. The Family definition sits in 11-7-6, as cited. The new 11-7-7 citation line is right.
- **Heat (S2).** These are right:
  - the 602.3 quote and its exception (Appendix D of the IPC);
  - both readings, with "for the courts";
  - the wider reading as the cautious course;
  - REQUIRED as the cautious rule type.

  The parent's statement that "Colorado sets no minimum indoor temperature" stays true at state level. The log's proposed flag 3 ("where the lease furnishes heat") should follow the two readings when the flag is written.
- **13-10-113(1).** The added clause matches (1)(a) and (1)(b)(I): 364 days and $2,650, adjusted each January 1. Whether Northglenn's court is a court of record isn't stated, and the row says "such as". Finding 1 only rewords the sentence.
- **Nuisances.** These all match: 9-11-22's conditions; 9-11-25.5's one cubic yard and active building permit; the closed list in 14-1-4(d); 9-11-7(d)'s deferred judgment or probation route; and the civil infraction sentence with "for the courts".
- **Weeds.** These match:
  - the criteria in 9-15-3 (the row omits "alien plant", which changes nothing for a landlord);
  - 9-15-8(a)'s 10 calendar days of receipt;
  - 9-15-9(a)'s 14 days of the notice with no written protest;
  - the cautious course.

  The 19-1-4(a) line is right.
- **CO alarm.** Cutting the example is right. The body now follows 605.10. The summary of the statute matches 38-45-104(3)(a), (b) and (4)(a), and "Notwithstanding any other provision of law" in (3)(a) and (4) doesn't settle a home rule fire code, so "for the courts" holds.
- **Accommodations tax.** 5-2-8(f) matches: 50 percent of the deficiency, with interest of 1.5 percent a month from the due date, for fraud or a failure to file. 5-3-3(a) sets "five percent (5%)" for accommodation services. The written-agreement course matches 5-3-6(d)(16) and 5-3-7(a).
- **Marijuana.** 10-19-2(b) matches: 12 per residence and the same rules, with no six-plant figure. The general penalty applies by default; neither article has a penalty section.
- **Registered offenders.** The bus-stop pointer matches 4-3-3(a)'s "adjacent to", with no distance given, and 4-3-4(c)'s "and is not replacing an existing" one. The general penalty applies by default.
- **Vehicles.** 7-3-16, the towing pointer (edu-towing-co: signs and notices), the owner-and-tenant sentence, 31-15-401(1)(c), 19-1-4(a) and the home rule sentence are all right. The new lines (1-1-10, the state limits, 31-15-401(1)(c), home rule) are READ and right.
- **STR and ADU** "unless the city has issued a short-term rental license for it" matches 18-18-1(a) and 18-18-3(a).
- **The 9 new citation lines** from round 1 are right: their sections, READ or LEAD, and notes. The 2021 IPMC chapter 4 line is a LEAD, and the body states no figure from it.

## Rows checked with no finding beyond the above
- **Registration** matches 20-2-1(a) to (d) and 20-2-2. "Natural person" and the entity question are for the courts. The penalty figures and the Manager's factors match. The 19-1 figures are right. The parent isn't contradicted.
- **Evicted property** matches 9-11-10(a) and (b)(1) to (4). The garbled (b)(3) is stated only as "if you don't pay within 30 days after billing". The cautious course fits the parent: no storage duty, and immunity.
- **Water and sewer** matches 16-10-2(e) and 16-10-6(a) to (e), (i) and (j). The 38-12-510 figures match. (Not raised: the 17-day notice also carries the hearing right, which changes nothing for a landlord.)
- **Snow** matches 9-11-15.5(a) to (c). The snow-clause paragraph matches the `snow-removal` clause.
- **Property maintenance code** matches 10-16-2, 10-16-5(b), (e) to (i), 10-16-6 and 10-16-7, and 9-12-4. (Not raised: 10-16-7's general-versus-specific sentence.)
- **Animals** matches 14-1-4(e), (f), 14-1-5, 14-2-14, 14-2-15, 14-2-16(f), 14-3-11, 14-3-14, 14-3-18 and 14-3-19.
- **ADU** matches 11-3-4(d)(1)(D), (d)(2)(A), (1) to (4), the 11-7-2 definition, 29-35-401(1)(b), 402(21)(a) and 403(1), (2)(b)(I), (II).
- **Trash** matches 16-7-2(b)(5), (6), 16-7-3(b), 16-7-7, 16-7-9, 16-7-11(a), 16-7-15, 16-7-16(b), 16-7-20 ($20, Res. 25-100) and 9-17-8. The habitability paragraph matches 38-12-505(1)(b)(IX) and 6-1-737(4)(f). The row doesn't tell the landlord to shift trash service by lease (the kind of error from Littleton round 3 is absent). "The lease can still say who takes the containers out and back" is the VERIFIED wording used in 10 places.

## For rule 80 reads (edited after the last check)
- **All 14 rows:** the penalty sentence (1-1-10(a)'s second "(3)"; 13-10-113(1)).
- **9-11-31.5:** the five no-jail sentences.
- **Nuisances:** 9-11-14(b)'s exceptions.
- **Trash:** 9-17-8(b)(2)(C).
- **STR:** 11-3-3(e)(20)(A), (B) and 5-3-8(b).
- **Smoking:** 9-14-7(1) with 9-14-4(1)(o).
- **Vehicles:** 7-3-5(a)(3).
- **Marijuana:** 10-20-2(i).

## For round 3
- **Weeds, 9-17-5(a)(2).** The right-of-way duty sits under (a), which is headed for zones other than single-family, agricultural and open. But its own exception for single-family homes on access-controlled arterials implies it reaches single-family homes. The row says "all property owners", which is the cautious reading, so I made no edit. Round 3 may decide whether a sentence is needed.
- **Household.** The general claim that the 2021 IPMC sets "minimum room areas and occupancy limits by floor area" rests on the adopted model code, which isn't on disk (the citation is LEAD). No figure is stated.
