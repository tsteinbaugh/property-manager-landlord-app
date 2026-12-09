# Independent check, round 1 (SOP rule 80): 19 Northglenn rows, 2026-12-08

Checker: a fresh agent that drafted none of the rows. I worked read-only: I edited no repo CSV, fetched nothing, did not use Chrome and ran no git commands.

## Sources (all from disk)
- **Northglenn code** (`~/local-corpus-build/CO/northglenn/txt/`), every article the rows cite, read whole:
  - 1-1-10; 4-3; 5-2-8; 5-3; 7-3 (including 7-3-16);
  - 9-11; 9-12; 9-14; 9-15; 9-17;
  - 10-16; 10-19; 10-20;
  - 11-1-3; 11-1-6; 11-3-3; 11-3-4; 11-7-2; 11-7-6; 11-7-7;
  - 14-1 to 14-3; 16-7; 16-10; 18-18; 19-1; 20-2.
- **Use Table 3-2-A images.** The rows for single-family detached, ADU, short-term rental and boarding house, read on the image.
- **2026 C.R.S.** (`_state/statutes/`):
  - 1-1-10's state limits: 18-1.3-501(1)(a.5), 18-1.3-503(1.5), 13-10-113(1);
  - 29-20-111 whole; 29-35-401 to 403; 31-15-401(1)(c);
  - 38-12-510; 25-14-204(1)(p).
- **Parent rows**, from a joined copy of the library. All are VERIFIED and active.
- **VERIFIED sibling wording**, compared sentence by sentence by script: Thornton, Littleton, Englewood, Lakewood, Wheat Ridge, Longmont, Greeley and Fort Collins. Every reused sentence is either word for word or fitted to Northglenn's own section. No other place's facts were left behind.

## Checks
- **Quote check.** My script (`/tmp/claude-1000/s/247620952700/scratchpad/northglenn-r1/tools/qc.py`, run with `python3 -I`) normalizes text to lowercase letters and digits.
  - It found 48 of the 49 double-quoted passages in titles and bodies. The miss is not a quotation: it is the row's own words between two quoted words ("family").
  - 18 planted near-miss negatives were all reported missing, and their 18 true counterparts were all found.
  - The notes strings it didn't find are the rows' own phrases or app phrases, not source quotations.
- **Parse check.**
  - `local-clauses-CO.csv`: 517 records including the header, 20 fields each, LF throughout, and a csv round trip is byte-identical.
  - `citations-local-CO.csv`: 2,017 lines at the time of the run, 10 fields each, CRLF throughout.
- **Form check.** All 19 rows are CO, jurisdiction 0854330, LANDLORD_EDUCATION, ADDS, inactive and NEEDS_REVIEW, and each has an existing parent.
  - A scan for other places' names and for process words found only Northglenn's own facts: Adams County and Denver in the registration and lien rows, and "the Denver region" in the ADU row.
  - Every row names Northglenn's code, which states the city's territory.

## Result
**Not clean: 2 serious and 10 minor findings.**
- 51 field edits on 15 rows.
- 40 citation line edits and 9 new citation lines.
- 4 rows have no finding: nonresident-owner registration, water and sewer, smoking, and evicted property.

**The apply script.** `python3 -I /tmp/claude-1000/s/247620952700/scratchpad/northglenn-r1/tools/apply.py IN_DIR OUT_DIR` applies the edits to the repo files as they are when it runs. It asserts:
- each old text occurs once in its field and once in its own Northglenn record or line;
- the csv round trip holds before and after;
- every record has 20 fields and every citation line 10;
- the clauses file stays LF and the citations file CRLF;
- only Northglenn records and lines change.

Test run: `/tmp/claude-1000/s/247620952700/scratchpad/northglenn-r1/out/`.
- `local-clauses-CO.csv`: 517 records, all 20 fields.
- `citations-local-CO.csv`: 2,026 CRLF lines.
- Diff: no line from another jurisdiction changed.

The exact old and new strings are in `apply.py`. They are summarized below.

## Serious

1. **`edu-household-definition-northglenn`: the city's own preemption section is left out, and a doubt is stated as settled.**
   - The body says: "The state rule controls: a city limit based on family relationship isn't a reason to turn away or limit a group of unrelated renters."
   - UDO 11-7-7 (Ord. 1867, 2024) says otherwise:
     - (b): the City "rejects the assertion that the subject matter of C.R.S. § 29-20-111 is a matter of mixed statewide and local concern and determines that C.R.S. § 29-20-111 is expressly superseded and preempted within the City by this Unified Development Ordinance, specifically at its definition of 'Family'";
     - (a)(7): the limit furthers "health, safety and welfare ... on a matter of purely local concern".
   - 29-20-111(2) declares the subject "matters of mixed statewide and local concern".
   - Which law controls is for the courts. Stating that the state rule controls invites a landlord to break a city ordinance that is in force.
   - **Fix:**
     - Replace the sentence with both declarations. Say which controls "is for the courts", with the cautious course: keep unrelated renters within two per bedroom plus two, or get the city's written position first.
     - New title: "The City's Definition of a Family, and the State Law It Says It Overrides".
     - Update the notes.
     - New READ citation line for 11-7-7.

2. **`edu-indoor-heat-northglenn`: only the narrow reading of the city's heat sentence is given.**
   - Northglenn's 602.3 reads: "...on terms, either expressed or implied, **is required to furnish heat** to the occupants thereof and shall supply heat to maintain ... 68°F".
   - The model text and the VERIFIED Wheat Ridge, Englewood and Littleton versions read "to furnish heat ... shall supply heat".
   - Northglenn's words can be read as making every renting owner furnish heat. The row gives only the narrow reading ("where the lease has you furnish heat"), and its title says "Heat Where the Lease Furnishes It". This is the log's Q2: yes.
   - **Fix:**
     - Body: state both readings, leave which is right "for the courts", and give the wider reading as the cautious course in every home rented, including checking that service stays on where the tenant pays for fuel.
     - New title: "Heat in Rented Homes: At Least 68 Degrees, With No Season Named".
     - rule_type: CONDITIONAL/REQUIRED becomes REQUIRED.
     - Update the notes. The wording of the log's proposed flag should follow this at wrap-up.

## Minor

1. **General penalty paragraph, in 13 rows** (STR, accommodations, property maintenance code, heat, CO alarm, nuisances, snow, trash, animals, offenders, household, ADU, marijuana). This is the log's Q1.
   - The second "(3)" of 1-1-10 caps penalties at the 18-1.3-501/503 maximums "or any such applicable limitation otherwise set by state law".
   - The rows say "the highest of those is 364 days ... $1,000", which treats the 18-1.3 figures as the whole set. 13-10-113(1) is another state limit, for a municipal court of record: 364 days and $2,650, inflation-adjusted.
   - Old: `...or any other limit state law sets; the highest of those is 364 days in jail, a fine of up to $1,000, or both (section 1-1-10(a); C.R.S. 18-1.3-501(1)(a.5), 18-1.3-503(1.5)).`
   - New: `...the highest of which is 364 days in jail, a fine of up to $1,000, or both, or any other limit state law sets, such as its limit for a municipal court of record of 364 days in jail and a fine of up to $2,650, adjusted for inflation each January 1 (section 1-1-10(a); C.R.S. 18-1.3-501(1)(a.5), 18-1.3-503(1.5), 13-10-113(1)).`
   - The "for the courts" sentence stays.
   - Citation lines: each of the 13 rows' 18-1.3-501 lines adds 13-10-113(1) to its citation and a "read at check, round 1" note.

2. **`edu-nuisances-northglenn`: dropped conditions, and a penalty overstated.**
   - "Stagnant ponds and pools are nuisances" is wider than 9-11-22: the place must be noxious, offensive or injurious through foul water, or breed mosquitoes.
   - The 60-day container rule leaves out 9-11-25.5's "one cubic yard or more" and its active building permit exception.
   - The rodents list ends "and similar animals", but 14-1-4(d)'s list is closed: mice, rats, squirrels, skunks, rabbits, prairie dogs, gophers or groundhogs.
   - The chronic violator rule leaves out its second route, a deferred judgment or probation agreement.
   - The penalty paragraph gives only 9-11-31.5. Sections 9-11-14(c), 9-11-22 and 9-11-25.5 make their own violations civil infractions or nuisances with no jail.
   - **Fix:** a sentence saying so, with how they fit 9-11-31.5 left to the courts, plus notes.

3. **`edu-weeds-northglenn`.**
   - The noxious weed definition drops 9-15-3's criteria.
   - The body implies the city may act once the 10 days run out, but 9-15-9(a) lets it act only after 14 days from the notice with no written protest.
   - **Fix:**
     - Body: give both deadlines, with removal within 10 days of receipt as the cautious course.
     - Notes: record that Q8 is upheld.
     - New citation line: 19-1-4(a).

4. **`edu-co-alarm-maintenance-northglenn`** (Q3: cut).
   - Cut the app's own example, "for example at each turnover and at regular visits with notice".
   - Follow 605.10: maintain, inspect and test per "the manufacturer's instructions or nationally recognized standards".
   - Update the notes.

5. **`edu-accommodations-tax-northglenn`.**
   - The penalty sentence leaves out 5-2-8(f): 50 percent, with interest of 1.5 percent a month, for fraud or a failure to file.
   - **Fix:** add it, and add (f) to the citation line.
   - Q7 is upheld: 5-3-3(a) sets 5% as the rate for accommodation services, and (e) speaks of other taxes. The written-agreement course is upheld too: 5-3-6(d)(16) needs a written agreement.

6. **`edu-home-marijuana-grow-northglenn`.** "The city sets the same limits for medical marijuana (section 10-19-2)" is wrong.
   - 10-19-2 has no six-plant or three-mature limit. It has 12 plants per residence and the same rules on location, space, perceptibility, common areas and inspection.
   - **Fix:** correct the body and the notes, and update the citation note.
   - No penalty section exists in 10-19 or 10-20, so the general penalty is right.

7. **`edu-registered-offenders-northglenn`** (Q6).
   - "Because school bus stops are covered, most homes in the city may be within reach of the rule" is an inference the code doesn't support. The code says "adjacent to" a designated bus stop and gives no distance.
   - **Fix:** replace it with a plain pointer to check for an adjacent bus stop.
   - 4-3-4(c)'s exception drops its condition. **Fix:** add "unless it replaced an existing one".
   - Chapter 4 has no chapter-wide penalty section (only 4-1-12(c) and article 4-6 set their own), so the general penalty is right.

8. **`edu-vehicles-northglenn`** (Q9).
   - 7-3-16 makes article 7-3, including 7-3-5(a)'s ban on abandoning a vehicle, punishable under 1-1-10(a)(2). The row's penalty paragraph covered only the civil infractions.
   - **Fixes:**
     - Add the abandonment penalty, with the full general-penalty paragraph in its new form.
     - After the towing sentence, add the VERIFIED pointer: "Colorado's own towing rules, including signs and notices for private lots, still apply (see Colorado's entry on towing)".
     - Add the owner-as-well-as-tenant sentence, the 31-15-401(1)(c) and 19-1-4(a) sentence and the home rule sentence, used in the other nuisance rows. The parking and vehicle-living rules are nuisances under 9-11.
   - **Citations:**
     - Edit line 7-3: add 7-3-16.
     - Edit line 19-1-1(b)(1): add 19-1-4(a).
     - New lines: 1-1-10; 18-1.3-501, 18-1.3-503 and 13-10-113; 31-15-401(1)(c); home rule.

9. **`edu-short-term-rental-northglenn` and `edu-accessory-dwelling-northglenn`.**
   - "without the city's written approval" becomes "unless the city has issued a short-term rental license for it", which is what 18-18 actually requires.
   - ADU notes: record Q4's answers.

10. **`edu-household-definition-northglenn`, small items.**
    - "(sections 10-16-2;" becomes "(section 10-16-2;".
    - The 2021 IPMC chapter 4 occupancy limits rest on text not saved on disk. New citation lines: 10-16-2 (READ), and the 2021 IPMC chapter 4 (LEAD, to be read before any figure is stated).
    - The home rule citation line (§§ 11-1-3, 16-10-1) in the CO alarm, nuisances, weeds and trash rows adds 11-7-7(a)(1), "the City is a Colorado home rule municipality", read at check.

## Upheld (no edit)
- **Use Table 3-2-A** (read on the image):
  - Detached houses are allowed by right only in RS-1, RS-2, RS-3, MN and AG, and all of them allow ADUs (A+).
  - STR √+ in RS-1, RS-2, RS-3, RM-1, RM-2, MN, MC, MR and AG.
  - Boarding √ in RM-2, MN, MC and MR.
  - All match the rows.
- **Registration** matches 20-2-1 and 20-2-2:
  - 25 miles, Adams County or Denver;
  - the 19-1 citation figures of $150, $500 and $999;
  - the $25 late fee and 10 percent a year;
  - the lien.
- **Trash** matches 16-7-2(b)(5), (6), 16-7-3(b), 7, 9, 11(a), 15, 16(b) and 20, and 9-17-8. The habitability paragraph invites no void term.
- **Water and sewer** matches 16-10-2(e) and 16-10-6(a)-(e), (i), (j). The 38-12-510 figures match the statute.
- **Property maintenance code** matches 10-16-2, 10-16-5 and 10-16-6/7, and 9-12-4, 9-12-6 and 9-12-11.
- **Snow** matches 9-11-15.5. **Evicted property** matches 9-11-10 and doesn't contradict its parent.
- **Animals** matches 14-1-4(e), (f), 14-1-5, 14-2-14/15/16(f) and 14-3-11/14/18/19.
- **Smoking** matches 9-14-3(17), 9-14-4(1)(b), (o), 9-14-5(1)(a), 9-14-6(1), 9-14-8 and 25-14-204(1)(p).
- **ADU** matches 11-3-4(d)(1), (2) and 29-35-401(1)(b), 402(21)(a) and 403(1), (2)(b).
- **STR** matches 18-18-1 to 18-18-12, 11-7-2 and 11-3-3(e)(20). The call that an ADU counts for STR is upheld.
- **Q8:** 9-17-11's "this section" reaches the article. It is the Ord. 1801 sentence that also sits in the penalty sections 9-12-11 and 9-15-10.

## Answers to the log's questions
1. **Q1, penalty paragraph.** The treatment of "one year" ("as the code prints it", with the state cap and "for the courts") is right. Yes, add 13-10-113 (minor 1).
2. **Q2, heat row.** Yes, and the cautious course should follow the wider reading (serious 2).
3. **Q3, CO alarm row.** Cut the example (minor 4).
4. **Q4, ADU row.**
   - No gap: every district with detached houses allows ADUs.
   - The HUD-Code exclusion needs no sentence. An outright exclusion isn't an aesthetic or dimensional standard under 402(18)(f), and the row's "for the courts" sentence covers the pre-approved-design question.
5. **Q5, household row.** It is for the courts. The city calls its limit a health, safety and welfare measure (11-7-7(a)(7)), but the cap applies only to unrelated people. The answer folds into serious 1.
6. **Q6, registered offender row.** The bus-stop inference isn't fair, so narrow it. There is no chapter-wide penalty section (minor 7).
7. **Q7, accommodations row.** 5% alone, and the written-agreement course stands (minor 5).
8. **Q8, weeds row.** Upheld.
9. **Q9, vehicles row.** 7-3-16 read: the general penalty applies. Yes, point to Colorado's towing entry (minor 8).
10. **Q10, may/must, and/or, dropped exceptions.** No may/must or and/or flips found. Dropped exceptions and conditions were found in:
    - 4-3-4(c) (minor 7);
    - 9-11-22, 9-11-25.5, 14-1-4(d) and 9-11-7(d) (minor 2);
    - 9-15-3 and 9-15-9(a) (minor 3);
    - 5-2-8(f) (minor 5).
