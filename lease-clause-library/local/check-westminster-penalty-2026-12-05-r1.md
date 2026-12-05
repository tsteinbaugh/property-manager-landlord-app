# Independent check, round 1 (SOP rule 80): Westminster general penalty (Ord. No. 4337) targeted fixes, 2026-12-05

Checker: a fresh agent that drafted none of these rows. It only read: no CSV edits, nothing fetched, no backend tests, no git. Rows were read fresh from `local-clauses-CO.csv`.

**Rows checked:**
- The 4 rows changed to NEEDS_REVIEW: `edu-nuisance-occupant-crimes-westminster`, `edu-sidewalk-snow-westminster`, `edu-weeds-turf-westminster` and `edu-trash-junk-westminster`.
- The notes-only additions on the 9 VERIFIED rows that name Ord. No. 4337: rental-license, rental-code, indoor-heat, smoke-co-alarms, rental-site-standards, rental-inspections, registered-offenders, bees-chickens and pet-limit.
- The "not in scope" rows, read against the new sentence too. One is a finding: smoking, see the last finding.

**Sources, all from disk:**
- `~/local-corpus-build/CO/westminster/municode-chrome-2026-12-05/1-8-1.txt`, read whole. SHA-256 recomputed here: c550b321b3f1ffe573be2332f65ed8ec04cc36bfdb860e2361c23d63cf5c774b, matching the README and the citation lines. README.txt was read too.
- The saved code (Supp. No. 12), `code-2026-12-03/code-of-ordinances.txt`:
  - the old 1-8-1 (A)-(D), for comparison;
  - 8-1-5, 8-1-10, 8-1-11(A), 8-1-13 and 8-1-16 whole;
  - 9-1-5 and 9-1-6;
  - 8-4-2(A)(4)(d)(i) and (B);
  - 5-12-7(C), 11-12-11(C) and 11-12-14(D);
  - 6-13-7.
- 2026 C.R.S., ANNOTATION blocks cut:
  - 18-7-204, 18-9-107, 18-13-106, 18-4-511 and 18-18-411;
  - 18-8-102 and 18-8-104 ((1), (1.5));
  - 18-1.3-501(1)(a.5) and (d) (the DM1 row), and 18-1.3-503(1.5), (1.6), (2);
  - 35-5.5-104, -104.5, -108(2), -118 and -118.5(1)-(3);
  - 38-45-101 to -106, searched for any penalty: none;
  - 25-14-204(1)(p), 25-14-208 and 25-14-208.5.
- Citation lines 731-790 (the 13 `§ 1-8-1` lines and the 4 new C.R.S. lines) and 792-794 (smoking). The decision log's section "Westminster: general penalty (Ord. No. 4337) targeted fixes (2026-12-05)" and its open points.

**Quotes, machine-checked.** Whitespace, quote marks and dashes were normalized.
- All 29 quoted passages in the 4 changed rows' bodies and notes match their sources. The cap quote "is identical to conduct regulated under a comparable state statute" was found only in 1-8-1.txt, as it should be.
- The added notes sentences on the 9 VERIFIED rows contain no quotes. Their facts were read against the statutes: 18-8-104(1.5)'s silence and verbal-opposition rule, 38-45's lack of any penalty, and 18-3-414.5.
- **17 planted near misses, all caught:**
  - "comparable state law" for "statute";
  - "the state statute" for "that state statute";
  - "similar" for "identical";
  - 365 days;
  - $2,500.00;
  - "no counterpart state statute" for "no counterpart state criminal statute";
  - "under the age of 16";
  - "3-23-2025";
  - "48 hours";
  - "regardless of the condition";
  - turf "eight inches";
  - "tight fitting lid";
  - "class 1 misdemeanor" (18-7-204);
  - "five hundred dollars" (503(1.5));
  - "two cubic feet";
  - "two thousand five hundred dollars" (118.5);
  - "provisions of this Section" for "of this Chapter".
- Three true controls were found.

**Pointer ids:** the changed sentences add no new pointer. The existing pointers are unchanged from the VERIFIED text: the entries on tenants' crimes, rental sites and municipal nuisance fines; the snow and landscaping clauses; Colorado's trash-receptacle and repair-duty entries.

**Result: 1 serious and 5 minor findings.**
- Serious: the smoking row, which is outside the four rows; the fix didn't reach it.
- Minor: sidewalk; trash; rental-license and rental-inspections, both on the same point; and a citation-note gap.
- The nuisance and weeds rows are OK.
- The other 7 VERIFIED rows' notes are OK.

## The drafter's open points, and the coordinator's questions

1. **"Identical": elements or charged facts?** 1-8-1(A) says "the conduct regulated by the ordinance is identical to conduct regulated under a comparable state statute". That phrasing is about what each law regulates, which favors comparing elements. But "any person convicted of an offense in which" ties it to a conviction, which supports reading it by the facts charged. Not settled by the words. Each row's call:
   - **Nuisance:** right to leave it open. 18-7-204(1)(b) ("should reasonably know") comes close to the city's notice limb. But 8-4-2(A)(4) also reaches reckless and negligent owners, a failure to take court action, and many crimes other than prostitution.
   - **Sidewalk:** right. 18-9-107 needs intent, knowledge or recklessness, plus an obstruction that makes passage impassable or unreasonably inconvenient or hazardous. 8-1-10(B) and 9-1-5(A) have neither element, and they reach curbs, gutters and anything under seven feet.
   - **Weeds:** right. 35-5.5-104.5(1)(a) needs "knowingly", and (1)(b) excepts properly managed weeds. 8-1-13(B)(2) applies "regardless of condition".
   - **Trash:** right. 18-13-106 needs abandonment, access by children, a compartment of 1.5 cubic feet or more and a door that can't easily be opened from inside (or an owner's knowing permission). 8-1-5(C) bars any such appliance outside. The row's description of the state offense is too narrow, though: finding 2.
   - **No row** among the four has a clearly identical counterpart, so none should state the lower cap as definite. **One row outside the four does:** smoking, whose city section copies the state act word for word (finding 5).
2. **Does "sentence" reach a civil fine?** Very likely yes, as to the city side.
   - 1-8-1(A) speaks of a person "convicted of a noncriminal civil matter" being "fined", so "convicted of an offense" isn't limited to crimes.
   - The state penalty statutes head their tables "Maximum Sentence" and list fines in them (18-1.3-501(1)(a.5), (d)).
   - 18-1.3-503(2) speaks of "every sentence entered under this section", which covers petty offenses and civil infractions.
   - On the state side, a commissioner's administrative civil penalty (35-5.5-118) is not naturally a sentence "prescribed by that state statute". A court's civil-infraction penalty (118.5(3)) more nearly is.
   The weeds row leaves the cap to the courts and names no state figure. That is right, and it is safe, because the landlord's course is to comply. The rows' phrase "the maximum sentence can't exceed that statute's" is fine for fine-only rows.
3. **A state statute that sets a duty and no penalty** (38-45 for CO alarms; the habitability warranty) caps nothing. The sentence limits a sentence to one "not exceeding that prescribed by that state statute", so where no sentence is prescribed there is nothing to compare against. Reading it as a cap of zero would void the city's penalty outright, and nothing in the text supports that. The notes on smoke-co-alarms, rental-code and indoor-heat are right. Article 45 has no penalty section at all (searched here).
4. **The civil-matter rule, (A) with (B), read against the new text:**
   - The relettering changed nothing of substance. (A)'s opening sentence still makes every violation a civil matter "except those violations that are expressly designated as criminal offenses or which are punishable by imprisonment under this Code or under any counterpart state statute". (B) (old (D)) makes a section civil only where there is "no counterpart state criminal statute".
   - "Counterpart" is not "identical", and it is likely the wider word. So where a state crime that can bring jail covers similar conduct, whether the city violation becomes criminal is open, apart from the new cap.
   - **Sidewalk (finding 1):**
     - 8-1-10(B) is punished under 8-1-16(A) "by a fine pursuant to Section 1-8-1". That limits the punishment to a fine whatever the class, so the row's fine figure holds for it.
     - The same obstruction rule is repeated in 9-1-5(A), and 9-1-6 punishes it "as provided in Section 1-8-1". If 18-9-107 is a counterpart, that violation is criminal. It could then bring up to 364 days in jail, or no more than the state's limits if identical. The row is too narrow there.
   - **Trash (finding 2):** 8-1-5(C) is punished only under 8-1-16(A), so the fine-only statement holds. Only the classification is open (notes).
   - **Weeds:** the state counterpart is a civil infraction (118.5(2)(a); 18-1.3-503(1.6): "A civil infraction constitutes a civil matter"). It is not a criminal statute, so the rule stays civil under (B). OK.
   - **Rental-license and rental-inspections (finding 3):** obstructing an inspection (5-12-7(C)) is punished "by Section 1-8-1" in full. 18-8-102 (obstructing government operations, a class 2 misdemeanor) may be a counterpart. The notes call it "no counterpart" outright.
5. **The obstruction reads** (18-8-102 and 18-8-104 need force, physical interference or an obstacle; 104(1.5)) are right as to "identical". As to "counterpart", see point 4.
6. **"No counterpart" rows**, read here, are right: registered offenders (no state crime of renting to a registrant), bees and chickens (35-25 is apiary inspection and disease), pet limit (no state cap), and rental-site standards. Indoor heat and rental code (38-12-503 and -505 are civil and prescribe no sentence) are right too. Smoke and CO alarms: smoke alarms have no state rental rule, and CO alarms are covered by 38-45, which has no penalty.

## FINDINGS

### edu-nuisance-occupant-crimes-westminster: OK

The cap sentence quotes 1-8-1(A) word for word. The comparison with 18-7-204 is right: control of a place, knowingly permitting, or (1)(b) permitting continued use after facts from which one should reasonably know. It is a class 2 misdemeanor, 120 days and $750 under 501(1)(a.5). The "for the courts" call is sized right.

The notes are also right: 18-18-411 (DM1, up to 18 months and $5,000 under 501(1)(d)) caps nothing, being above the city's limits, and the Public Nuisance Act is civil. 8-4-2(B) ("a fine or imprisonment or both, pursuant to Section 1-8-1") makes the stated 364 days right whatever the counterpart question. "Such as" keeps the example from reading as the only comparison. The cautious course (act on any notice at once) is unchanged and safe.

### edu-sidewalk-snow-westminster: MINOR (an obstruction under 9-1-5 may be criminal and bring jail; the row states only a fine)

The snow rule has no state counterpart, which is right. The 18-9-107 comparison and the "for the courts" call on "identical" are right too, and so is the fine for 8-1-10 under 8-1-16(A). But the row cites 9-1-5(A) as a source of the obstruction rule. 9-1-6 punishes it "as provided in Section 1-8-1", not by a fine alone. Under 1-8-1(A), a violation "punishable by imprisonment ... under any counterpart state statute" isn't a civil matter. Whether 18-9-107 is such a counterpart is open (point 4). If it is, an obstruction charged under 9-1-5 is criminal, with up to 364 days in jail, or no more than 10 days and $300 if the conduct is identical. The row's "the row still states only a fine" (notes) leaves a live reading unstated in the body. The course (clear the walk) is unchanged and safe.

Replace:
> is for the courts. The duty to keep the sidewalk clear is the same either way.
with:
> is for the courts. So is whether that state offense makes a sidewalk obstruction a criminal violation of the city code rather than a civil matter (section 1-8-1(A), (B)). If it does, an obstruction charged under section 9-1-5 could bring jail: up to 364 days under the general penalty, or no more than the state's limits if the conduct is identical (sections 9-1-6, 1-8-1(A)). The duty to keep the sidewalk clear is the same either way.

In `notes`, replace:
> Whether a counterpart also takes the rule out of 1-8-1(B)'s civil-matter rule isn't decided; the row still states only a fine.
with:
> Whether 18-9-107 is a counterpart state criminal statute that takes the obstruction rule out of 1-8-1(A), (B)'s civil-matter rule is for the courts (stated in the body). For 8-1-10(B), 8-1-16(A) limits the punishment to 'a fine pursuant to Section 1-8-1' whatever the class, so the fine figure stands; 9-1-5(A) is punished 'as provided in Section 1-8-1' (9-1-6), so if the violation is criminal, jail is possible there (up to 364 days, or the state's limits if identical).

### edu-trash-junk-westminster: MINOR (the state offense is described without its owner limb and its size condition; the class question isn't recorded)

The cap sentence, the "for the courts" call and the fine-only penalty are right. Because 8-1-16(A) punishes "by a fine pursuant to Section 1-8-1", the fine-only statement holds even if 18-13-106 makes 8-1-5(C) a criminal violation. The 18-4-511 comparison in the notes is right: littering is a civil infraction ((4)(a)), with the (2)(b), (c) defenses.

**2. The state offense is described too narrowly.** Source, 18-13-106: "Any person abandoning or discarding, in any public or private place accessible to children, any ... refrigerator, icebox, ... or other article, having a compartment of a capacity of one and one-half cubic feet or more and having a door or lid which when closed cannot be opened easily from the inside, or who, being the owner, lessee, or manager of such place, knowingly permits such abandoned or discarded article to remain in such condition commits a petty offense." The row leaves out the owner, lessee or manager limb. That is the limb a landlord would face, and the one closest to the city's "permit to remain". It also leaves out the size condition. The notes and citation line 790 have both.

Replace:
> the state offense of abandoning or discarding a refrigerator, icebox or similar article with a door that can't easily be opened from inside where children can get to it, a petty offense
with:
> the state offense of abandoning or discarding, where children can get to it, a refrigerator, icebox or similar article with a compartment of at least one and a half cubic feet and a door that can't easily be opened from inside, or of knowingly letting such an article stay there as the owner, lessee or manager of the place, a petty offense

In `notes`, replace:
> Containers, dumpsters and storage units: no state counterpart.
with:
> Containers, dumpsters and storage units: no state counterpart. Whether 18-13-106 is a counterpart state criminal statute that makes 8-1-5(C) a criminal violation under 1-8-1(A), (B) isn't decided; either way 8-1-16(A) limits the punishment to 'a fine pursuant to Section 1-8-1', so the row states only a fine.

### edu-weeds-turf-westminster: OK

The comparison with 35-5.5-104.5(1)(a), (b) is right, and so are the civil penalties (118(1)(a): up to $1,000, doubled for a repeat; 118.5(2)(a): a civil infraction; (3): $100 to $2,650 in court). Leaving both "identical" and the cap figure to the courts, without naming a state figure, is the right size (point 2). The state counterpart is civil, so the rule stays a civil matter under 1-8-1(B). Weeds over 12 inches, turf and dead plants have no counterpart. The 35-5.5-104 duty states no penalty. Plain words.

### edu-rental-license-westminster and edu-rental-inspections-westminster: MINOR (obstructing an inspection: whether 18-8-102 is a counterpart that makes it criminal isn't stated; the notes say "no counterpart" outright)

Both rows stay VERIFIED for everything else. Their 4337 notes are right on "identical": 18-8-102 and 18-8-104 need violence, force, physical interference or an obstacle, and 104(1.5) excludes silence and verbal opposition. 5-12-7(C) makes it unlawful "to obstruct an inspection", with no such element, and punishes it under "the penalties provided by Section 1-8-1" in full, not by a fine alone. Under 1-8-1(A), (B) (point 4), whether 18-8-102 (a class 2 misdemeanor, so punishable by jail) is a "counterpart" that makes obstruction criminal is open. If it does, obstruction could bring jail: up to 364 days, or 120 days if identical. The bodies state a fine only, as definite. Blocking an inspector with a locked gate is an "obstacle", so the two laws can overlap in ordinary facts. The course (don't obstruct) is unchanged and safe. These are VERIFIED rows, so the fix moves them to NEEDS_REVIEW. The coordinator may instead make it notes-only if it judges "counterpart" to mean the same offense.

In `edu-rental-license-westminster`, replace:
> punishable under the city's general penalty by a fine of up to $2,650 (sections 5-12-7(C), 1-8-1).
with:
> punishable under the city's general penalty by a fine of up to $2,650 (sections 5-12-7(C), 1-8-1). Whether the state crime of obstructing government operations, which needs force, physical interference or an obstacle (C.R.S. 18-8-102), makes obstructing an inspection a criminal violation that could also bring jail is for the courts (section 1-8-1(A), (B)).

In `edu-rental-license-westminster`'s `notes`, replace:
> no counterpart state criminal statute, so a civil fine up to $2,650 under 1-8-1(B) (lettered (D) before Ord. No. 4337); stated as a fine only.
with:
> whether C.R.S. 18-8-102 (a class 2 misdemeanor needing force, physical interference or an obstacle) is a counterpart state criminal statute that makes obstruction criminal under 1-8-1(A), (B) is for the courts (stated in the body); otherwise a civil fine up to $2,650 under 1-8-1(B) (lettered (D) before Ord. No. 4337).

In `edu-rental-inspections-westminster`, replace:
> Obstructing an inspection violates the city's licensing chapter, punishable by a fine of up to $2,650, each day a separate offense (sections 5-12-7(C), 1-8-1).
with:
> Obstructing an inspection violates the city's licensing chapter, punishable by a fine of up to $2,650, each day a separate offense (sections 5-12-7(C), 1-8-1). Whether the state crime of obstructing government operations, which needs force, physical interference or an obstacle (C.R.S. 18-8-102), makes it a criminal violation that could also bring jail is for the courts (section 1-8-1(A), (B)).

In `edu-rental-inspections-westminster`'s `notes`, replace:
> (18-8-104(1.5): silence or verbal opposition isn't enough). bodyText unchanged; stays VERIFIED.
with:
> (18-8-104(1.5): silence or verbal opposition isn't enough). Whether 18-8-102 is a counterpart state criminal statute that makes obstruction under 5-12-7(C) criminal under 1-8-1(A), (B) is a separate question, left to the courts in the body.

### The other 7 VERIFIED rows' notes: OK

- **rental-code and indoor-heat:** the habitability warranty is civil and prescribes no sentence, and 11-12-14(D) already allows jail.
- **smoke-co-alarms:** 38-45 has no penalty, and 105 allows stricter local rules.
- **rental-site-standards:** no counterpart.
- **registered-offenders:** 18-3-414.5 only makes the designation, and the state row says there is no renting offense.
- **bees-chickens and pet-limit:** no counterpart.

Each states the new lettering right and records the cap sentence accurately. None needs a body change.

### edu-smoking-common-areas-westminster (VERIFIED; outside the four rows): SERIOUS (identical state counterpart; the row's $500 top fine exceeds the cap)

The decision log put the smoking row "not in scope (no 1-8-1 penalty stated)". But the new sentence doesn't depend on a row citing 1-8-1:
- It applies "Notwithstanding any other provision herein" to "any person convicted of an offense".
- 1-8-1(C) makes (A) apply to "every section of this Code".

Westminster 6-13-7(A), (B) copy C.R.S. 25-14-208(1), (2) almost word for word. City: "It is unlawful for a person who owns, manages, operates, or otherwise controls the use of a premise subject to this chapter to violate any provision of this chapter"; "It is unlawful for a person to smoke in an area where smoking is prohibited pursuant to this chapter". The state has the same with "premises subject to this part 2" and "this part 2". The row itself says the state act "has the same common-area ban (C.R.S. 25-14-204(1)(p))". Under 25-14-208(3), a violation is a petty offense: up to $300, up to 10 days, or both (18-1.3-503(1.5)). 25-14-208.5 covers only signage and under-21 admission.

So for smoking in a multi-unit building's common areas, elevators and entryway (within the city's 15 feet, which the state's 25 feet includes), the conduct is identical on any reading. A conviction there can bring no more than a $300 fine. The row states "$500 for each later one" as the law, which it no longer is for that conduct. The landlord's course is unaffected; the stated penalty is wrong.

Replace:
> and $500 for each later one, and each day a violation continues is a separate violation (section 6-13-7).
with:
> and $500 for each later one, and each day a violation continues is a separate violation (section 6-13-7). But where the conduct "is identical to conduct regulated under a comparable state statute", the maximum sentence can't exceed that statute's (section 1-8-1(A)). Colorado's Clean Indoor Air Act makes the same acts unlawful in the same words and makes a violation a petty offense, punishable by a fine of up to $300, up to 10 days in jail, or both (C.R.S. 25-14-208, 18-1.3-503(1.5)). So for smoking in the common areas, elevators and entryways both laws ban, the fine can't exceed $300.

In `notes`, replace:
> Parent smoking-policy (library clause), as edu-smoking-common-areas-lakewood;
with:
> Ord. No. 4337 (3-23-2026) amended W.M.C. 1-8-1 (read whole 2026-12-05 in Taylor's Chrome, ~/local-corpus-build/CO/westminster/municode-chrome-2026-12-05/1-8-1.txt, SHA-256 matching the page): a new last sentence of (A) caps the sentence at a comparable state statute's maximum where the conduct is identical, and applies to every section (1-8-1(C)). 6-13-7(A), (B) copy C.R.S. 25-14-208(1), (2), and 6-13-3(A)(16) matches 25-14-204(1)(p); a violation of part 2 is a petty offense (25-14-208(3); 25-14-208.5 covers only signage and under-21 admission), up to $300, 10 days or both (18-1.3-503(1.5)). For common areas, elevators and entryways within 15 feet the conduct is identical on any reading, so the $500 tier is capped at $300 (stated in the body). Parent smoking-policy (library clause), as edu-smoking-common-areas-lakewood;

The coordinator should also check the same point in every place's smoking row whose general penalty has an "identical state statute" cap. This one is Westminster's.

## Citation edits

The 13 `§ 1-8-1 (general penalty; Ord. No. 4337, 3-23-2026)` lines (731, 734, 741, 745, 749, 754, 765, 768, 772, 775, 778, 783, 789) summarize the section correctly. Their identical text can't be edited line by line here. They don't repeat (A)'s exception for violations "punishable by imprisonment ... under any counterpart state statute". That is acceptable in a summary, because the bodies now carry the point where it matters.

The 4 C.R.S. lines are right:
- 769 (18-7-204; 501(1)(a.5));
- 779 (18-9-107; 503(1.5));
- 784 (35-5.5-104.5(1), -118(1)(a), -118.5(2), (3));
- 790 (18-13-106 with its owner limb and size; 503(1.5)).

In `citations-local-CO.csv`, line 792 (`edu-smoking-common-areas-westminster` / ch. 6-13), in `notes`, replace:
> unlawful for owner or manager to violate; fines $200/$300/$500 per calendar year, each day separate (7).
with:
> unlawful for owner or manager to violate; fines $200/$300/$500 per calendar year, each day separate (7). Under W.M.C. 1-8-1(A)'s last sentence (Ord. No. 4337, 3-23-2026; read 2026-12-05 in Taylor's Chrome, 1-8-1.txt), the fine for conduct identical to C.R.S. 25-14-208 can't exceed that statute's $300.

In `citations-local-CO.csv`, line 794 (`edu-smoking-common-areas-westminster` / C.R.S. 25-14-203(7), 204(1)(p), 207(2)(a)), in `notes`, replace:
> multiple-unit residential facilities (204(1)(p)); local rules may not be less stringent (207(2)(a)(I)).
with:
> multiple-unit residential facilities (204(1)(p)); local rules may not be less stringent (207(2)(a)(I)). 25-14-208 read 2026-12-05: the owner, manager or operator violating part 2, and smoking where prohibited, are unlawful (1), (2); a petty offense (3), up to $300, 10 days or both under 18-1.3-503(1.5); 208.5 covers only signage and under-21 admission. Compared against W.M.C. 1-8-1(A)'s comparable-statute cap.
