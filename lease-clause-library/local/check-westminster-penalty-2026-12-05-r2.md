# Independent check, round 2 (SOP rule 80): Westminster general penalty (Ord. No. 4337), 7 rows, 2026-12-05

Checker: a fresh agent that drafted none of these rows and did not run round 1. It only read: no CSV edits, nothing fetched, no backend tests, no git. The rows were read fresh from `local-clauses-CO.csv` as they stand after round 1's fixes.

**Rows:**
- the four rows changed first: `edu-nuisance-occupant-crimes-westminster`, `edu-sidewalk-snow-westminster`, `edu-weeds-turf-westminster` and `edu-trash-junk-westminster`;
- the three moved to NEEDS_REVIEW by round 1: `edu-rental-license-westminster`, `edu-rental-inspections-westminster` and `edu-smoking-common-areas-westminster`.

**Sources, all from disk:**
- `~/local-corpus-build/CO/westminster/municode-chrome-2026-12-05/1-8-1.txt`, read whole (verbatim; Ord. No. 4337).
- The saved code (Supp. No. 12), `code-2026-12-03/code-of-ordinances.txt`:
  - ch. 6-13 whole (6-13-1 to 6-13-8);
  - 8-1-5, 8-1-10, 8-1-13 and 8-1-16 whole;
  - 9-1-5 and 9-1-6;
  - 5-12-7 whole.
- 2026 C.R.S., ANNOTATION blocks cut:
  - 25-14-203 (all definitions), 25-14-204, 25-14-205, 25-14-206, 25-14-207, 25-14-208 and 25-14-208.5;
  - 18-9-107, 18-13-106, 18-7-204 and 18-18-411;
  - 18-8-102 and 18-8-104 whole;
  - 35-5.5-104.5, 35-5.5-118 and 35-5.5-118.5(1)-(3);
  - 18-1.3-501(1)(a), (a.5), (d), and 18-1.3-503 whole.
- Citation lines 729-731, 751-755, 766-769, 776-794 of `citations-local-CO.csv`.
- The decision log's two 2026-12-05 Westminster sections, and round 1's report.

**Quotes, machine-checked.** Whitespace, quote marks and dashes were normalized, and a second copy of each source had line-end hyphens joined.
- 51 quoted passages were checked in the seven rows' titles, bodies and notes. A further two hits were the label "Exception due to local rule", not quotes.
- 49 match their sources directly. The other two are ellipsis quotes whose halves match separately:
  - 9-1-5(B)'s "as owner or tenant of property abutting ...";
  - the state inspection row's "Colorado has no statewide rental-inspection programme ... Nothing in Colorado law makes your rental subject to a periodic government inspection".
- The cap quote "is identical to conduct regulated under a comparable state statute" is found only in 1-8-1.txt.
- **17 planted near misses, all caught:**
  - "comparable state law";
  - "is similar to";
  - "the state statute" for "that state statute";
  - "no counterpart state statute" for "no counterpart state criminal statute";
  - 365 days;
  - "multiple-family residential facilities";
  - $250.00 for a first violation;
  - "or an obstacle" for "or obstacle" (18-8-102);
  - "five hundred dollars" (503(1.5));
  - "after 48 hours";
  - "on property owners" for "on private property owners";
  - "promptly" for "immediately";
  - turf "eight inches";
  - "tight-fitting lid";
  - "contains nicotine" in 6-13-2's Smoking;
  - "at least fifteen feet";
  - "class 1 misdemeanor" (18-7-204).
- **True controls:** the 1-8-1(A) cap sentence and 18-8-102(1)(a)'s "by using or threatening to use violence, force, or physical interference or obstacle" were found. A third control left out the quote marks around "Smoking" in 25-14-203(16) and so wasn't found. The text ('"Smoking" also includes the use of an ESD') was then confirmed at line 75122 of title 25.

**Pointer ids:** the round 1 fixes add none. The existing ones are unchanged:
- the entries on tenants' crimes, rental sites, rental inspections, the Rental Property Maintenance Code, municipal nuisance fines and landlord registration;
- the snow, landscaping and no-smoking clauses;
- Colorado's trash-receptacle and repair-duty entries.

**Result: 1 serious row and 3 minor rows, with 5 numbered findings (5 bodyText replacements, 4 notes replacements), plus 4 citation edits and 1 status change described below.**
- Serious: smoking. The cap is stated as definite, but "identical" is open.
- Minor: smoking's entryway exception, weeds, license and inspections.
- The nuisance, sidewalk and trash rows are OK.

## The points to judge

1. **Does 1-8-1(A)'s cap reach a chapter that sets its own penalty, such as 6-13-7(C)? Yes, and that part needs no "for the courts".**
   - The sentence opens "Notwithstanding any other provision herein".
   - (C) makes "The penalties provided in subsection (A) and (B) of this section ... applicable to every section of this Code the same as though it were a part of each and every separate section". So read as part of 6-13-7, "herein" takes in 6-13-7(C) whichever way "herein" is read.
   - (A)'s "unless otherwise provided by ordinance" qualifies only the civil-fine sentence, not the cap.
   - A cap on the maximum sentence doesn't conflict with a chapter's own schedule: both apply, and the lower one governs.
   - 6-13-7 dates from Ord. 3289; the cap from Ord. No. 4337 (2026).
2. **Is the smoking cap definite? No: "identical" is open there too.**
   - Round 1 relied on 6-13-7(A), (B) copying 25-14-208(1), (2). The two subsections do match almost word for word. But each offense takes its meaning from its own definitions, and those differ:
     - City 6-13-2: "Smoking shall mean the burning of a lighted cigarette, cigar, pipe, or any other matter or substance that contains tobacco or marijuana."
     - State 25-14-203(16): "inhaling, exhaling, burning, or carrying any lighted or heated cigar, cigarette, or pipe or any other lighted or heated tobacco or plant product intended for inhalation, including marijuana ..." and "'Smoking' also includes the use of an ESD."
   - The place lists also differ outside common areas. The state adds airports, hotel and motel rooms and assisted living (204(1)(cc)-(ee)). The city keeps a 25-percent hotel-room exception (6-13-4(A)(2)).
   - So "the same acts" in the body isn't accurate: the state's acts are wider.
   - Every city violation in a common area, elevator or entryway is also a state violation. That supports the cap on a reading that compares the conduct charged. A reading that compares the offenses as defined, as the other six rows treat it wherever the elements differ, does not.
   - The row must give it the same "for the courts" treatment. Stating "$300" as the law understates the city's schedule under that reading (finding 1).
3. **Does the smoking row keep every 25-14 exception it mentions? One is dropped.** 25-14-203(7) allows less than 25 feet where 207(2)(a)(II)(B) or (C) applies. The body names only (B), the pre-2019 local rule. (C) is the business-premises construction exception, and it is in the notes' quote and on citation line 794. The 25-foot course stays safe either way (finding 2). Two other exceptions don't need to be in the body:
   - 204(1)'s "Except as provided in section 25-14-205" doesn't reach common areas (205(1)(a) exempts private homes and residences, which the row already states for the city).
   - 208(3)'s "Except as otherwise provided in section 25-14-208.5" is only about cigar-bar and tobacco-shop signage and admission. The notes record it.
4. **Each row's "for the courts" calls:**
   - **Nuisance:** right. 18-7-204 needs control of a place offering seclusion for prostitution and knowing permission, or (1)(b) continued use after facts from which one "should reasonably know". 8-4-2(A)(4) reaches recklessness, criminal negligence and a failure to act, across 26 proscribed acts. 18-7-204 is a class 2 misdemeanor (120 days, $750; 501(1)(a.5)). 18-18-411 is a DM1, so it caps nothing.
   - **Sidewalk:** right. 18-9-107 needs "intentionally, knowingly, or recklessly", "without legal privilege", and an obstruction that makes passage impassable or unreasonably inconvenient or hazardous. 8-1-10(B) and 9-1-5(A) have none of these.
     - The counterpart question is right too, under 1-8-1(A)'s first sentence and (B).
     - 8-1-16(A) ("punished by a fine pursuant to Section 1-8-1") keeps 8-1-10 fine-only, and 9-1-6 ("as provided in Section 1-8-1") doesn't. So jail is possible only under 9-1-5, as the row says.
   - **Weeds:** right. 8-1-13(B)(2) applies "regardless of condition of said plant", with no mental state. The state penalties are civil: 118(1)(a), and 118.5(2)(a) "commits a civil infraction". The row also leaves to the courts which figure, if any, caps. But the state ban is described without its exceptions (finding 3).
   - **Trash:** right. 18-13-106 needs abandonment or discarding, a place accessible to children, a 1.5-cubic-foot compartment and a door that can't easily be opened, or the owner's knowing permission. 8-1-5(C) bars any such appliance outside. 8-1-16(A) keeps the fine-only statement true either way.
   - **License and inspections:** right to leave the counterpart question to the courts. But 18-8-102 is described as needing "force, physical interference or an obstacle". Its text is "by using or threatening to use violence, force, or physical interference or obstacle", so a threat is enough. The description is narrower than the statute (findings 4 and 5).
5. **Every course is safe under every reading:**
   - nuisance: act on any notice at once;
   - sidewalk: clear the walk;
   - weeds: replace or remove dead plants;
   - trash: arrange and pay for collection yourself;
   - inspections: ask, don't insist;
   - smoking: keep 25 feet smoke-free.
   None depends on the cap.

## FINDINGS

### edu-smoking-common-areas-westminster: SERIOUS (the $300 cap is stated as definite, but "identical" is open; "the same acts" isn't accurate; the entryway exception in 25-14-207(2)(a)(II)(C) is dropped)

The rest of the row is right against ch. 6-13 and 25-14:
- the three quoted or cited bans (6-13-3(A)(2), (16), (29));
- 6-13-2's Smoking and Entryway;
- the private-home exception and its child-care limit (6-13-4(A)(1));
- 6-13-5(A), with marijuana barred in designated areas;
- the 6-3-5(C)(5) proviso, left to the courts;
- 6-13-7(A), (B) and the $200/$300/$500 schedule, each day separate;
- 25-14-208(3) as a petty offense, and 503(1.5)'s $300, 10 days or both.

**1. The cap is stated as definite (see point 2 above).** The cap reaches 6-13-7(C), so the row is right to state it. But the row then says the Act "makes the same acts unlawful in the same words" and "the fine can't exceed $300". The words of 208(1), (2) match. The acts don't: the state's "smoking" is wider (heated products, carrying, ESDs). Whether the city's narrower offense is "identical" is the same open question the other six rows leave to the courts. Under the reading that compares offenses as defined, the city's $500 tier stands, and the row would understate it.

Replace:
> Colorado's Clean Indoor Air Act makes the same acts unlawful in the same words and makes a violation a petty offense, punishable by a fine of up to $300, up to 10 days in jail, or both (C.R.S. 25-14-208, 18-1.3-503(1.5)). So for smoking in the common areas, elevators and entryways both laws ban, the fine can't exceed $300.
with:
> Colorado's Clean Indoor Air Act makes the same two things unlawful in nearly the same words (an owner or manager violating it, and smoking where it is banned), and makes a violation a petty offense, punishable by a fine of up to $300, up to 10 days in jail, or both (C.R.S. 25-14-208, 18-1.3-503(1.5)). But the state's definition of smoking is wider than the city's: it also covers heated products and electronic smoking devices (C.R.S. 25-14-203(16)). So whether the city's offense is identical to the state's, which would keep the city's fine for smoking in a common area, elevator or entryway at $300 or less, is for the courts. Either way, the fine can't exceed the city's schedule above.

In `notes`, replace:
> For common areas, elevators and entryways within 15 feet the conduct is identical on any reading, so the $500 tier is capped at $300 (stated in the body).
with:
> 1-8-1(A)'s cap reaches 6-13-7(C) although the chapter sets its own fines: it applies 'Notwithstanding any other provision herein', 1-8-1(C) makes it part of every section, and a cap on the maximum sentence applies together with 6-13-7(C)'s schedule. Whether the conduct is 'identical' is open: the city's Smoking (6-13-2: burning a lighted product containing tobacco or marijuana) is narrower than the state's (25-14-203(16): inhaling, exhaling, burning or carrying lighted or heated products, marijuana included, and the use of an ESD), and the place lists differ outside common areas (25-14-204(1)(cc)-(ee); 6-13-4(A)(2)). Every city violation in a common area, elevator or entryway is also a state violation, which favors the cap on a reading that compares the conduct charged; a reading that compares the offenses as defined doesn't. Stated in the body as for the courts. 25-14-208 is a petty offense punishable by jail, so under 1-8-1(A)'s first sentence a 6-13-7 violation may not be a civil matter; 6-13-7(C) provides fines only, so the row states no jail.

**2. The entryway exception (C) is dropped.** Source, 25-14-203(7): the radius "must be at least twenty-five feet unless section 25-14-207 (2)(a)(II)(B) or (2)(a)(II)(C) applies". 207(2)(a)(II)(C) covers a person who owns or leases business premises that were under construction or renovation on July 1, 2019, complied with a shorter local radius, and had applied for or received a certificate of occupancy by then. The body keeps only (B). The cautious course (25 feet) is unchanged and safe.

Replace:
> State law sets at least 25 feet, unless a local rule adopted before January 1, 2019 set a shorter radius (C.R.S. 25-14-203(7), 25-14-207(2)(a)(II)).
with:
> State law sets at least 25 feet, unless a local rule adopted before January 1, 2019 set a shorter radius, or the building is business premises that were under construction or renovation on July 1, 2019, met such a local rule, and had applied for or received a certificate of occupancy by then (C.R.S. 25-14-203(7), 25-14-207(2)(a)(II)).

### edu-nuisance-occupant-crimes-westminster: OK

- The 8-4-2(A)(4) quote matches the code.
- The cap sentence quotes 1-8-1(A) word for word.
- The 18-7-204 comparison and its figures (120 days, $750, under 501(1)(a.5)) are right. "For the courts" is the right size (point 4).
- 8-4-2(B) ("a fine or imprisonment or both, pursuant to Section 1-8-1") supports the stated 364 days whatever the counterpart question.
- The notes on 18-18-411 (DM1, above the city's limits) and the Public Nuisance Act are right.
- The course and the 31-15-401(1)(c) home-rule call are unchanged and safe.

### edu-sidewalk-snow-westminster: OK

- **Quotes:** 8-1-10(A) and (C) match.
- **Obstructions:** paraphrased within 8-1-10(B) and 9-1-5(A).
- **Notice and cost:** 9-1-5(B)'s 24-hour notice and its cost plus 10 percent are right.
- **Fine and citations:** the fine is under 8-1-16(A). The administrative citations are limited to Title VIII ch. 1 by 1-23-1(B), and the row ties them to "a violation" of the property standards.
- **Round 1's two added sentences are right.**
  - The counterpart question is left to the courts.
  - Jail is possible only under 9-1-5, through 9-1-6's "as provided in Section 1-8-1": up to 364 days, or the state's 10 days and $300 if identical.
  - 8-1-16(A)'s "by a fine" keeps 8-1-10 fine-only, as the notes say.
- **Snow:** no state counterpart.

### edu-weeds-turf-westminster: MINOR (the state noxious weed ban is stated without its exceptions)

The rest is right against 8-1-13, 8-1-16, 8-4-6(A) and 35-5.5-118, -118.5:
- the four 8-1-13 rules, three of them quoted;
- the cautious course on dead plants;
- leaving to the courts both "identical" and which figure would cap.

**3. Exceptions dropped.** Source, 35-5.5-104.5(1)(a): it is unlawful to "intentionally introduce, cultivate, sell, offer for sale, or knowingly allow to grow in violation of this article or any rule promulgated hereunder" a designated noxious weed, "except that this prohibition shall not apply to" research, activities the commissioner permits and three kinds of reclamation plans. (1)(b): "It shall not be a violation of this section for a person to knowingly allow to grow a state noxious weed that is being properly managed in accordance with the rules promulgated by the commissioner." The body states the ban without them, so it reads wider and more like 8-1-13(B)(2)'s "regardless of condition" than it is. The notes and citation line 784 keep them.

Replace:
> the state Noxious Weed Act's ban on knowingly allowing a designated noxious weed to grow (C.R.S. 35-5.5-104.5(1)(a))
with:
> the state Noxious Weed Act's ban on knowingly allowing a designated noxious weed to grow, which doesn't reach a state noxious weed being properly managed under the state's rules and has a few other narrow exceptions (C.R.S. 35-5.5-104.5(1))

### edu-trash-junk-westminster: OK

- The 8-1-11(B) quote and the 8-1-4, 8-1-5, 8-1-11 and 5-7-2(B)(3) statements match the code.
- Round 1's description of 18-13-106 now has the owner, lessee or manager limb and the size condition, and matches the statute.
- The "for the courts" call is right, and 8-1-16(A) keeps the fine-only statement true either way (notes).
- The 18-4-511 note is right.
- The state-law paragraph (38-12-505(1)(b)(IX), 503(10), 506; 6-1-737(4)(f), with the cautious course) is unchanged from the VERIFIED text, and its course is safe.

### edu-rental-license-westminster: MINOR (18-8-102 described without "threatening to use" or "violence"; a notes sentence says the body is unchanged and the row VERIFIED)

The rest is right: ch. 5-12, 11-12-3, 11-12-9, 11-12-10, the 50-mile quote, the fees as printed, the term, and the penalty under 5-12-7(C) and 1-8-1.

**4. The state crime is described too narrowly, and the notes are stale.** Source, 18-8-102(1)(a): "A person commits obstructing government operations if the person intentionally obstructs, impairs, or hinders the performance of a governmental function by a public servant by using or threatening to use violence, force, or physical interference or obstacle." The body says it "needs force, physical interference or an obstacle", which leaves out a threat. A threat to block an inspector can meet the state crime without any physical act. The notes also still say "bodyText unchanged; stays VERIFIED". Round 1 changed the body, and the row is NEEDS_REVIEW.

Replace:
> Whether the state crime of obstructing government operations, which needs force, physical interference or an obstacle (C.R.S. 18-8-102), makes obstructing an inspection
with:
> Whether the state crime of obstructing government operations, which needs the use or threat of violence, force, physical interference or an obstacle (C.R.S. 18-8-102), makes obstructing an inspection

In `notes`, replace:
> (a class 2 misdemeanor needing force, physical interference or an obstacle)
with:
> (a class 2 misdemeanor needing the use or threat of violence, force, physical interference or an obstacle)

In `notes`, replace:
> both need violence, force, physical interference or an obstacle, which 5-12-7(C) doesn't; read as not identical. bodyText unchanged; stays VERIFIED.
with:
> both need the use or threat of violence, force, physical interference or an obstacle, which 5-12-7(C) doesn't; read as not identical.

### edu-rental-inspections-westminster: MINOR (18-8-102 described without "threatening to use" or "violence")

The rest is right:
- 11-12-11, 11-12-12 and 11-12-13;
- the 11-12-12(C) and 11-12-11(B) quotes;
- 11-12-14(D)'s fine, jail or both for denying entry under a court order. The notes read that as not identical to 18-8-102 or 18-8-104, which is right on the elements.
- The 38-12-503(6)(a)(III) sentence;
- the course (ask, don't insist).

**5. Same point as finding 4.** Source, 18-8-102(1)(a) and 18-8-104(1)(a) ("by using or threatening to use violence, force, physical interference, or an obstacle").

Replace:
> Whether the state crime of obstructing government operations, which needs force, physical interference or an obstacle (C.R.S. 18-8-102), makes it a criminal violation
with:
> Whether the state crime of obstructing government operations, which needs the use or threat of violence, force, physical interference or an obstacle (C.R.S. 18-8-102), makes it a criminal violation

In `notes`, replace:
> which both need violence, force, physical interference or an obstacle (18-8-104(1.5)
with:
> which both need the use or threat of violence, force, physical interference or an obstacle (18-8-104(1.5)

## Citation edits

**No citation line for 18-8-102.** The license and inspections bodies now cite C.R.S. 18-8-102, but neither row has a citation line for it. The coordinator may add a separate line for each row. Otherwise, append to the rows' own 5-12 lines as follows.

In `citations-local-CO.csv`, line 729 (`edu-rental-license-westminster` / ch. 5-12), in `notes`, replace:
> suspension, revocation, 30-day summary suspension (8).
with:
> suspension, revocation, 30-day summary suspension (8). C.R.S. 18-8-102 read 2026-12-05 (2026 C.R.S. title 18): obstructing government operations, intentionally obstructing a public servant's governmental function by using or threatening to use violence, force, or physical interference or obstacle ((1)(a)); affirmative defenses (2); class 2 misdemeanor (3), up to 120 days, $750 or both (18-1.3-501(1)(a.5)). Whether it is a counterpart state criminal statute under W.M.C. 1-8-1(A), (B) is left to the courts in the body.

In `citations-local-CO.csv`, line 752 (`edu-rental-inspections-westminster` / §§ 5-12-6(E), 5-12-7(C)), in `notes`, replace:
> unlawful to obstruct an inspection, 1-8-1, each day separate (7(C)).
with:
> unlawful to obstruct an inspection, 1-8-1, each day separate (7(C)). C.R.S. 18-8-102 read 2026-12-05 (2026 C.R.S. title 18): obstructing government operations, intentionally obstructing a public servant's governmental function by using or threatening to use violence, force, or physical interference or obstacle ((1)(a)); class 2 misdemeanor (3), up to 120 days, $750 or both (18-1.3-501(1)(a.5)). Whether it is a counterpart state criminal statute under W.M.C. 1-8-1(A), (B) is left to the courts in the body.

In `citations-local-CO.csv`, line 792 (`edu-smoking-common-areas-westminster` / ch. 6-13), in `notes`, replace:
> the fine for conduct identical to C.R.S. 25-14-208 can't exceed that statute's $300.
with:
> the fine for conduct identical to C.R.S. 25-14-208 can't exceed that statute's $300; whether the city's offense is identical is for the courts, since the state's smoking definition (25-14-203(16)) is wider than 6-13-2's.

In `citations-local-CO.csv`, line 794 (`edu-smoking-common-areas-westminster` / C.R.S. 25-14-203(7), 204(1)(p), 207(2)(a)), in `notes`, replace:
> 208.5 covers only signage and under-21 admission.
with:
> 208.5 covers only signage and under-21 admission. 203(16) read 2026-12-05: smoking means inhaling, exhaling, burning or carrying any lighted or heated cigar, cigarette, pipe or other tobacco or plant product intended for inhalation, marijuana included, and the use of an ESD, which is wider than W.M.C. 6-13-2.

**Status change, described here because its fields sit next to a double quote, so it can't be written as a Replace.** Lines 792 and 794 still read VERIFIED, last_checked 2026-12-04. Their notes say they were read and changed 2026-12-05, and the row is NEEDS_REVIEW. Set both to NEEDS_REVIEW, last_checked 2026-12-05, as round 1's other changed lines were.

The other lines are right:
- 769 (18-7-204; 501(1)(a.5)), 779 (18-9-107; 503(1.5)), 784 (35-5.5-104.5(1) with its exceptions, -118(1)(a), -118.5(2), (3)) and 790 (18-13-106 with its owner limb and size; 503(1.5)).
- The 1-8-1 lines (731, 754, 768, 778, 783, 789) summarize the current section correctly. They don't repeat (A)'s exception for violations punishable by imprisonment under a counterpart state statute, which is acceptable in a summary, as round 1 found.
