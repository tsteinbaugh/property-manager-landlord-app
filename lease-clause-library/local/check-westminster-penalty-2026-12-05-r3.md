# Independent check, round 3 (SOP rule 80, final round): Westminster general penalty (Ord. No. 4337), 7 rows, 2026-12-05

Checker: a fresh agent. It drafted none of these rows and ran neither round 1 nor round 2. It worked read-only: no CSV edits, nothing fetched, no backend tests, no git. The rows were read fresh from `local-clauses-CO.csv` with the fixes from rounds 1 and 2 applied.

**Rows:** `edu-nuisance-occupant-crimes-westminster`, `edu-sidewalk-snow-westminster`, `edu-weeds-turf-westminster`, `edu-trash-junk-westminster`, `edu-rental-license-westminster`, `edu-rental-inspections-westminster`, `edu-smoking-common-areas-westminster`.

**Sources, all from disk:**
- `~/local-corpus-build/CO/westminster/municode-chrome-2026-12-05/1-8-1.txt`, verbatim, read whole, and `README.txt`.
- The saved code (Supp. No. 12), `code-2026-12-03/code-of-ordinances.txt`, read whole:
  - 1-23-1, 1-23-3 and 1-23-13;
  - 5-7-2, and 5-12-1 to 5-12-8;
  - 6-13-1 to 6-13-8, and 6-3-5(C)(5);
  - 8-1-3 to 8-1-5, 8-1-10, 8-1-11, 8-1-13 and 8-1-16;
  - 8-4-1, 8-4-2, 8-4-4, 8-4-5 and 8-4-6;
  - 9-1-5 and 9-1-6;
  - 11-12-3 (Agent, Owner, Rental dwelling, Rental property), 11-12-7(D), and 11-12-9 to 11-12-14.
- The 2026 C.R.S., with annotations cut:
  - 25-14-203 whole, 25-14-204, 25-14-205, 25-14-207 and 25-14-208;
  - 18-1.3-501(1)(a.5), and 18-1.3-503 whole;
  - 18-7-204, 18-8-101, 18-8-102 and 18-8-104 whole;
  - 18-9-107, 18-10-107, 18-13-106 and 18-4-511;
  - 35-5.5-103(16), (18.5), 35-5.5-104.5, 35-5.5-108(2), 35-5.5-118 and 35-5.5-118.5(1)-(3);
  - 38-12-503(6), 38-12-505(1)(b)(IX), 38-12-506 and 6-1-737(4);
  - 31-15-401(1)(c).
- Citation lines 729-731, 751-755, 766-769 and 776-794, and the round 1 and round 2 reports.

**Quotes, machine-checked.** Whitespace, quote marks and ligatures were normalized, and quotes were split at "...".
- **Result:** 44 quoted pieces in the seven titles, bodies and notes, plus 7 re-checked by hand where the pairing script misread a short quote. All matched their sources.
- **Not misquotes:** two hits are the label "Exception due to local rule" and the row's own words "lease a home". The state-row quote in the inspections notes ("Colorado has no statewide rental-inspection programme ... Nothing in Colorado law makes your rental subject to a periodic government inspection") matches `lease-clauses.csv`.
- **20 planted near misses, all caught:**
  - 1-8-1: "comparable state law"; "substantially identical"; "the state statute" for "that state statute"; "no counterpart state statute" for "no counterpart state criminal statute"; 365 days;
  - 18-8-102: "or an obstacle" for "or obstacle";
  - 25-14-203: "lighted cigar" without "or heated"; "at least fifteen feet"; "before January 1, 2020";
  - 18-1.3-503(1.5): "five hundred dollars";
  - 18-1.3-501: a class 2 misdemeanor with "one thousand dollar fine";
  - 8-1-10(A): "after 48 hours";
  - 18-9-107(2): "reasonably inconvenient";
  - 8-1-13(C): turf "eight inches";
  - 8-1-11(B): "tight-fitting lid";
  - 18-13-106: "two cubic feet";
  - 35-5.5-104.5(1)(b): "a noxious weed" for "a state noxious weed";
  - 8-4-2(A)(4)(c): "promptly" for "immediately";
  - 5-12-5(A)(10): "60 miles";
  - 11-12-12(C): "such permission" without "express".
- **Controls:** all 15 true texts were found.

**Pointer ids:** all exist with matching topic keys.
- Parents: `edu-nuisance-co`, `snow-removal`, `landscaping-irrigation`, `edu-no-recycling-notice-rule-co`, `edu-no-landlord-registration-rule-co`, `edu-rental-inspection-co`, `smoking-policy`.
- Notes: `landlords-access-co`, `edu-public-chronic-nuisance-fort-collins`, `edu-public-nuisance-denver`, `edu-smoking-common-areas-lakewood`.
- "The entry on" pointers: `edu-rental-inspections-westminster`, `edu-rental-code-westminster`, `edu-rental-site-standards-westminster`, `edu-nuisance-occupant-crimes-westminster`.

**Result: 0 serious and 6 minor rows, with 10 findings, numbered 1 and 3-11 (8 bodyText or title replacements, 4 notes replacements), plus 7 citation edits and 1 status change described below. The sidewalk row is OK.**

## Definitions compared before any "identical" point
1-8-1(A)'s last sentence applies "Notwithstanding any other provision herein" to an "offense in which the conduct regulated by the ordinance is identical to conduct regulated under a comparable state statute". Each comparison below sets the city's definitions against the state's, not just the two offense sections.
- **Smoking.**
  - The common-area texts match word for word: 6-13-3(A)(16) and 25-14-204(1)(p). So do the unlawful-act sentences: 6-13-7(A), (B) and 25-14-208(1), (2).
  - Both bans are limited to an "indoor area", defined the same way: 6-13-2 and 25-14-203(10).
  - "Smoking" differs. City (6-13-2): "the burning of a lighted cigarette, cigar, pipe, or any other matter or substance that contains tobacco or marijuana". State (25-14-203(16)): "inhaling, exhaling, burning, or carrying any lighted or heated ... including marijuana ... also includes the use of an ESD".
  - "Entryway" differs too: city 15 feet, state at least 25 feet unless 207(2)(a)(II)(B) or (C) applies.
  - Round 2's "for the courts" is right. But the row's first paragraph still says the state "has the same common-area ban", which the Penalties paragraph now contradicts (finding 11).
  - 25-14-208(3) still reads "is guilty of a petty offense", with no fine schedule of its own since SB 21-271, so 18-1.3-503(1.5) ($300, 10 days) gives the limits, as the row says.
- **Sidewalk.** 8-1-10(B) and 9-1-5(A) define an obstruction as any "physical object located within the width of the sidewalk, curb or gutter" or under seven feet, with no mental state. 18-9-107(2): "'obstruct' means to render impassable or to render passage unreasonably inconvenient or hazardous", committed "intentionally, knowingly, or recklessly" and "without legal privilege". The definitions differ, so "for the courts" is right. Snow left on a walk is not an obstruction "from his acts" under 18-9-107(1)(a), so no counterpart.
- **Weeds.** 8-1-13(B)(1) covers "any plant species designated or identified as noxious weeds pursuant to Title 35, Article 5.5". That includes a local advisory board's declaration (35-5.5-103(16)). 104.5(1)(a) reaches only "any noxious weed designated pursuant to section 35-5.5-108 (2)(a)" (the state lists), and only growth "in violation of this article or any rule"; List C control is "recommended but not required by the state" (108(2)(a)(III)). This is another reason "identical" is open. The notes compare only the offense sections (finding 5).
  - 8-1-13(A)(1)'s own Weed definition is "any useless, troublesome or injurious plant, including all vegetation that has grown to maturity or to a height in excess of 12 inches". The 12 inches is part of what the definition includes, not a threshold. The row's title and its lease sentence use it as one (findings 3 and 4).
- **Trash.** 8-1-5(C) covers "any icebox, refrigerator, freezer, or self-locking container" left outside a "building/garage" (8-1-3: four solid walls and a roof). 18-13-106 covers "any chest, closet, piece of furniture, refrigerator, icebox, motor vehicle, or other article, having a compartment of a capacity of one and one-half cubic feet or more and having a door or lid which when closed cannot be opened easily from the inside", abandoned or discarded "in any public or private place accessible to children". The definitions differ, so "for the courts" is right. But the row's description drops "or lid", and a chest freezer has a lid (finding 7).
  - 8-1-11(C), (D) against 18-4-511: littering is now a civil infraction ((4)(a)), with its own "litter" definition and receptacle and owner defenses ((2)(b), (c)). Not identical, as the notes say.
- **Nuisance.** 8-4-2(A)(4)(d) gives each proscribed act "the same meaning or definition as contained within the C.R.S.", so the acts match the state's definitions. The owner's offense differs: it adds "recklessly, or through criminal negligence" and the failure-to-act limb (c).
  - C.R.S. 18-10-107 (maintaining gambling premises: "Whoever as owner, lessee, agent, employee, operator, or occupant knowingly maintains, aids, or permits") is a closer owner-level counterpart for (d)(ii) than 18-7-204 is for (d)(i).
  - It is also a class 2 misdemeanor, so the row's example figures (120 days, $750) hold. Notes only (finding 1).
- **License and inspections.**
  - 5-12-7(C) ("obstruct an inspection") and 11-12-11(C) ("deny entry of an inspector acting pursuant to a court order") have no force element.
  - 18-8-102(1)(a) needs an intent to obstruct "a governmental function by a public servant" (18-8-101(2), (3)) "by using or threatening to use violence, force, or physical interference or obstacle". 18-8-104 needs a "peace officer" as 16-2.5-101 defines one (18-8-101(2.5)). 11-12-14(C) deems the inspector "a peace officer for the limited purpose of enforcing the provisions of this Rental Code", but that doesn't obviously carry into the state definition.
  - So they are not identical on their elements. But they overlap wherever a tenant or owner blocks the door physically or by a threat.
  - By the convention the other five rows follow, recorded in the decision log ("The rows read it as open wherever the elements overlap but differ"), that is a question for the courts. These two rows state the code's limits ($2,650; 364 days for 11-12-14(D)) with no cap sentence, and their notes call them "not identical" (findings 8-10).

## FINDINGS

### edu-nuisance-occupant-crimes-westminster: MINOR (notes: the definitions comparison and 18-10-107 not recorded)

Everything in the body matches its text:
- the 8-4-2(A)(4)(c) quote;
- the mental states and the (a)-(b) summary ("promotes" is left out, which is fine);
- the list of proscribed acts, given as "include";
- 8-4-4(A)-(C), 8-4-5 and 8-4-2(B) ("fine or imprisonment or both");
- the 1-8-1(A) cap sentence;
- 18-7-204 (class 2 misdemeanor) and 18-1.3-501(1)(a.5) (120 days, $750);
- 31-15-401(1)(c), with home rule left to the courts.

The course (act on any notice at once) is safe under every reading.

**1. Notes: record the definitions comparison and the gambling-premises counterpart.**

In `notes`, replace:
> The state Public Nuisance Act (C.R.S. 16-13-301 to -309) is civil abatement with no sentence.
with:
> The state Public Nuisance Act (C.R.S. 16-13-301 to -309) is civil abatement with no sentence. Definitions compared 2026-12-05: 8-4-2(A)(4)(d) gives each proscribed act 'the same meaning or definition as contained within the C.R.S.', so the acts match; the owner's offense differs in its mental states (reckless and criminally negligent included) and its failure-to-act limb (c). C.R.S. 18-10-107 (maintaining gambling premises: 'as owner, lessee, agent, employee, operator, or occupant knowingly maintains, aids, or permits'; class 2 misdemeanor, the same 120 days and $750) read 2026-12-05: the closest owner-level counterpart, to (d)(ii); knowing only, so 'identical' is open on the same ground; not named in the row.

### edu-sidewalk-snow-westminster: OK
- The 8-1-10(A) and (C) quotes match. The obstruction summary combines 8-1-10(B) ("or obstructions located less than seven feet above") and 9-1-5(A) correctly.
- 8-1-3's Person matches. So do 8-1-16(C)(1)(b), (c) and (2) (notice by person, mail or posting; a first and prior lien), and 9-1-5(B) (24 hours; cost plus 10 percent).
- The fine under 8-1-16(A) and the citations under 1-23-1(B) and 1-23-13 match.
- The cap sentence is right. Its 18-9-107 description matches (1)(a), (2) and (3), and its figures match 503(1.5). The definitions, compared above, support "for the courts".
- The 1-8-1(A), (B) counterpart question and the 9-1-6 jail sentence match: 9-1-6 reads "as provided in Section 1-8-1", while 8-1-16(A) reads "by a fine pursuant to Section 1-8-1".
- The course is safe.

### edu-weeds-turf-westminster: MINOR (the title and the lease sentence treat 12 inches as the weed threshold; notes don't compare the noxious-weed definitions)

The rest matches: the body's Weeds bullet states 8-1-13(A)(1) correctly. The 8-1-13(A)(2), (C) and (D) quotes match. So do 8-4-6(A), 8-1-16(C)(1)(d), (2), the citations, the cap sentence, and the 35-5.5-104.5(1), -118 and -118.5 description.

**3. The title treats 12 inches as the threshold.** 8-1-13(A)(1): a weed is "any useless, troublesome or injurious plant, including all vegetation that has grown to maturity or to a height in excess of 12 inches", and (A)(2) bars "any accumulation of weeds". A short weed is still a weed, so "Weeds Over 12 Inches" is narrower than the text.

In `title`, replace:
> Weeds Over 12 Inches, Turf Over Six Inches
with:
> Weeds, Turf Over Six Inches

**4. The lease sentence uses the same threshold.** The sentence is the row's advice on what the lease should require. A tenant held only to "under 12 inches" can let short weeds accumulate while the landlord stays responsible (8-1-3, "Person").

Replace:
> If the tenant is to keep weeds under 12 inches and turf under six, including the strip along the street or alley, say so
with:
> If the tenant is to keep the property and the strip along the street or alley free of weeds, with turf under six inches, say so

**5. Notes: record the noxious-weed definitions comparison.**

In `notes`, replace:
> 35-5.5-104 (duty to manage where likely materially damaging to neighbors) states no penalty of its own.
with:
> 35-5.5-104 (duty to manage where likely materially damaging to neighbors) states no penalty of its own. Definitions compared 2026-12-05: 8-1-13(B)(1) takes in any species 'designated or identified as noxious weeds pursuant to Title 35, Article 5.5', which includes a local advisory board's declaration (35-5.5-103(16)); 104.5(1)(a) reaches only 'any noxious weed designated pursuant to section 35-5.5-108 (2)(a)' (the state lists), and only growth 'in violation of this article or any rule' (List C control is 'recommended but not required by the state', 108(2)(a)(III)); another reason 'identical' is open. 8-1-13(A)(1): a weed is any useless, troublesome or injurious plant, and the definition also includes all vegetation grown to maturity or over 12 inches; the 12 inches is not a threshold.

### edu-trash-junk-westminster: MINOR (compost rules stated narrower in one place and wider in another; the state appliance offense described without "or lid")

The rest matches the code:
- 8-1-11(A)(2), (B), (C), (D), with the 8-1-11(B)(1) quote;
- 8-1-5(A)-(C);
- 5-7-2(B)(3);
- 8-1-16(B), (C);
- 8-4-2(A)(4)(d)(xxiii);
- 11-12-7(D) ("All trash shall be kept inside the enclosure");
- the cap sentence;
- the habitability paragraph (38-12-505(1)(b)(IX), 503(10), 506(1), (3), 6-1-737(4)(f)), with a course that is safe.

**6. Compost.** 8-1-4(B)(4): the unit "Shall be located in the backyard, and shall be screened or fenced so that it is not visible from a public right-of-way". (5): "Shall be maintained to minimize odors". (6): "Shall not be allowed to attract rodents". (7): "a minimum of three feet from any adjoining property line".
- "Screened from the street" is narrower: it leaves out alleys and other rights-of-way.
- "Kept free of odors" is wider than "minimize odors".

Replace:
> in the backyard, screened from the street, at least three feet from the property line and kept free of odors and rodents
with:
> in the backyard, screened or fenced so it can't be seen from a street, alley or other public right-of-way, at least three feet from any adjoining property line, and kept so it minimizes odors and doesn't attract rodents

**7. 18-13-106 described without "or lid" and "when closed".** The statute: "having a door or lid which when closed cannot be opened easily from the inside". A chest freezer has a lid, so the description is narrower than the statute on the very appliance the comparison is about. Citation line 790 already says "a door or lid".

Replace:
> and a door that can't easily be opened from inside
with:
> and a door or lid that, when closed, can't easily be opened from inside

### edu-rental-license-westminster: MINOR (the 1-8-1(A) cap isn't stated for obstructing an inspection; notes call it "not identical" although the elements overlap)

The rest matches:
- 5-12-1, 5-12-3(B), (C), 5-12-4(B), 5-12-5(A)-(E), 5-12-6(B), (E), 5-12-7(A), (B) and 5-12-8(C);
- 11-12-3 (Rental dwelling: "no more than three units"; Rental property: "more than three units"; the exclusions; Agent);
- the 50-mile quote, the fees as printed, the term, and the Colorado landlord-registration pointer;
- the 18-8-102 description, now with "use or threat ... violence".

**8. The cap isn't stated.**
- The body states a fine of up to $2,650 and leaves to the courts only whether 18-8-102 makes obstruction criminal. It never says whether the cap could apply.
- If the conduct is identical to 18-8-102's, 1-8-1(A)'s last sentence holds the penalty to that crime's limits: 120 days, $750 (18-1.3-501(1)(a.5)). That is below the stated $2,650.
- The elements overlap but differ (above), the same footing on which the sidewalk, weeds, trash, nuisance and smoking rows state the cap and leave it to the courts.

Replace:
> makes obstructing an inspection a criminal violation that could also bring jail is for the courts (section 1-8-1(A), (B)).
with:
> makes obstructing an inspection a criminal violation that could also bring jail is for the courts (section 1-8-1(A), (B)). So is whether obstructing an inspection is identical to that crime, a class 2 misdemeanor punishable by up to 120 days in jail, a fine of up to $750, or both; if it is, the city's penalty can't exceed those limits (section 1-8-1(A); C.R.S. 18-1.3-501(1)(a.5)).

In `notes`, replace:
> which 5-12-7(C) doesn't; read as not identical.
with:
> which 5-12-7(C) doesn't; not identical on their elements, but they overlap where an obstruction uses force, a threat or an obstacle, so under a reading that compares the conduct charged the cap could apply; stated in the body as for the courts, with 18-8-102's limits. 18-8-101(2.5) takes 'peace officer' from 16-2.5-101, so 11-12-14(C)'s deeming the inspector a peace officer for enforcing the Rental Code doesn't obviously make 18-8-104 a counterpart; not stated.

### edu-rental-inspections-westminster: MINOR (the 364-day penalty for denying entry under a court order is stated without the cap, though the elements overlap with 18-8-102)

The rest matches:
- 11-12-11(A), (B)(1)(a)-(b), (B)(2), (C);
- 11-12-12(B), (C)(1)-(2), (D), with the (C) duty quote and the "express permission" quote;
- 11-12-13(B), (F), (H);
- 5-12-7(C);
- 38-12-503(6)(a)(III), with its two exceptions;
- the pointers.

The course (ask, don't insist; no lease clause admitting the inspector) is safe.

**9. Denying entry: the cap isn't stated.**
- 11-12-14(D) punishes a Rental Code violation "by a fine or imprisonment or both", so denying entry under a court order (11-12-11(C)) is criminal under 1-8-1(A), and the row's 364 days is the code's limit.
- But 1-8-1(A)'s last sentence caps it where the conduct is identical to a comparable state statute's.
- A tenant who blocks the door against an inspector holding a court order commits conduct both 11-12-11(C) and 18-8-102 reach. Their elements differ: no force, threat or obstacle is needed for the first, and 18-8-104(1.5) shows that silence or verbal opposition alone doesn't make the state crime.
- So, by the rows' convention, whether the 120-day and $750 limits apply is for the courts, and the row states the code's 364 days as settled.

Replace:
> and is punishable as a Rental Code violation by a fine of up to $2,650, up to 364 days in jail, or both, each day a separate violation (sections 11-12-11(C), 11-12-14(D), 1-8-1).
with:
> and is punishable as a Rental Code violation by a fine of up to $2,650, up to 364 days in jail, or both, each day a separate violation (sections 11-12-11(C), 11-12-14(D), 1-8-1). Where the conduct "is identical to conduct regulated under a comparable state statute", the maximum sentence can't exceed that statute's (section 1-8-1(A)); whether denying entry is identical to the state crime of obstructing government operations, a class 2 misdemeanor punishable by up to 120 days in jail, a fine of up to $750, or both (C.R.S. 18-8-102, 18-1.3-501(1)(a.5)), is for the courts.

**10. Obstructing an inspection under 5-12-7(C): the same point, in the last paragraph.**

Replace:
> makes it a criminal violation that could also bring jail is for the courts (section 1-8-1(A), (B)).
with:
> makes it a criminal violation that could also bring jail is for the courts, and so is whether it is identical to that crime, which would hold the penalty to that crime's limits (section 1-8-1(A), (B)).

In `notes`, replace:
> (18-8-104(1.5): silence or verbal opposition isn't enough).
with:
> (18-8-104(1.5): silence or verbal opposition isn't enough). They overlap where a denial or obstruction uses force, a threat or an obstacle, so under a reading that compares the conduct charged 18-8-102's limits (120 days, $750; 18-1.3-501(1)(a.5)) could cap the penalty; stated in the body as for the courts, for both 11-12-11(C) and 5-12-7(C).

### edu-smoking-common-areas-westminster: MINOR (the first paragraph still says the state ban is "the same")

The rest matches:
- 6-13-3(A)(2), (16), (29), with the (16) quote;
- 6-13-2 (Smoking; Entryway, 15 feet);
- 6-13-4(A)(1) and its 6-3-5(C)(5) proviso, left to the courts;
- 6-13-5(A);
- 6-13-7(A)-(C) ($200/$300/$500, each day separate);
- the cap paragraph as fixed in round 2 (25-14-208(1)-(3); 503(1.5); 203(16));
- the entryway paragraph (203(7); 207(2)(a)(II)(B), (C)). Ord. No. 3977 is dated 3-25-2019, after the January 1, 2019 cut-off, so the 25-foot course is the right one whatever that ordinance did.

Every course is safe.

**11. "The same common-area ban" contradicts the Penalties paragraph.** The words of 25-14-204(1)(p) and 6-13-3(A)(16) match. But the two bans cover different acts, because "smoking" is defined differently (25-14-203(16) against 6-13-2). That is what the row's Penalties paragraph says, and what makes "identical" open there.

Replace:
> Colorado's Clean Indoor Air Act has the same common-area ban (C.R.S. 25-14-204(1)(p)).
with:
> Colorado's Clean Indoor Air Act bans smoking in the same common areas, in the same words, under its own wider definition of smoking (C.R.S. 25-14-204(1)(p), 25-14-203(16); see Penalties below).

## Citation edits

Line 729 (`edu-rental-license-westminster`, ch. 5-12), for finding 8.

Replace:
> affirmative defenses (2); class 2 misdemeanor (3), up to 120 days, $750 or both (18-1.3-501(1)(a.5)).
with:
> affirmative defenses (2); class 2 misdemeanor (3), up to 120 days, $750 or both (18-1.3-501(1)(a.5)); whether obstructing an inspection is identical to it, which would cap the city's penalty at those limits (W.M.C. 1-8-1(A), last sentence), is also left to the courts.

Line 752 (`edu-rental-inspections-westminster`, 5-12-6(E), 5-12-7(C)), for finding 10.

Replace:
> obstacle ((1)(a)); class 2 misdemeanor (3), up to 120 days, $750 or both (18-1.3-501(1)(a.5)).
with:
> obstacle ((1)(a)); class 2 misdemeanor (3), up to 120 days, $750 or both (18-1.3-501(1)(a.5)); whether obstructing an inspection is identical to it, which would cap the city's penalty at those limits (W.M.C. 1-8-1(A), last sentence), is also left to the courts.

Line 755 (`edu-rental-inspections-westminster`, 11-12-14(D)), for finding 9.

Replace:
> Any Rental Code violation, including denying an inspector entry under a court order (11-12-11(C)), is punished by a fine or imprisonment or both under 1-8-1, each day separate (D).
with:
> Any Rental Code violation, including denying an inspector entry under a court order (11-12-11(C)), is punished by a fine or imprisonment or both under 1-8-1, each day separate (D). Whether denying entry is identical to C.R.S. 18-8-102 (class 2 misdemeanor; 120 days, $750), which would cap the penalty under 1-8-1(A)'s last sentence, is left to the courts in the body.

Line 781 (`edu-weeds-turf-westminster`, 8-1-3, 8-1-13, 8-1-16), for findings 3 and 4.

Replace:
> weeds over 12 inches on the premises, along sidewalk, street or alley
with:
> weeds (any useless, troublesome or injurious plant, including vegetation grown to maturity or over 12 inches) on the premises, along sidewalk, street or alley

Line 784 (`edu-weeds-turf-westminster`, 35-5.5), for finding 5.

Replace:
> presumptive maximums $500, $1,000, $2,650 (118.5(2), (3)).
with:
> presumptive maximums $500, $1,000, $2,650 (118.5(2), (3)). 104.5(1)(a) reaches only weeds designated under 108(2)(a) (the state lists); W.M.C. 8-1-13(B)(1) also takes in a local advisory board's designation (103(16)).

Line 786 (`edu-trash-junk-westminster`, 8-1-3 to 8-1-5), for finding 6.

Replace:
> compost (4);
with:
> compost: no household trash; yard waste in a unit no more than five feet in any dimension, in the backyard, not visible from a public right-of-way, three feet from adjoining lines, odors minimized, no rodents (4);

Line 769 (`edu-nuisance-occupant-crimes-westminster`, 18-7-204), for finding 1.

Replace:
> class 2 misdemeanor (2); class 2 misdemeanor on or after March 1, 2022
with:
> class 2 misdemeanor (2) (C.R.S. 18-10-107, maintaining gambling premises by an owner, lessee or occupant who knowingly permits it, is also a class 2 misdemeanor, read 2026-12-05); class 2 misdemeanor on or after March 1, 2022

**Status change, described here because its fields sit next to a double quote and can't be written as a Replace.** Lines 729 and 752 still read VERIFIED, last_checked 2026-12-04. Their notes now hold a C.R.S. 18-8-102 sentence "read 2026-12-05", added in round 2, and with the edits above they change again. Set both to last_checked 2026-12-05. The status stays NEEDS_REVIEW until the rule 80 reads close the round, as for lines 792 and 794.

The other lines are right:
- 731, 754, 768, 778, 783 and 789: the 1-8-1 summaries, current;
- 779: 18-9-107 and 503(1.5);
- 790: 18-13-106, "door or lid";
- 792 and 794: smoking, now NEEDS_REVIEW 2026-12-05, with 203(16);
- 793: 6-3-5(C)(5).

## Spot-check
Five high-stakes rules, read against the official text on disk:
1. **W.M.C. 1-8-1(A)-(D)** (`1-8-1.txt`, Ord. No. 4337): a civil matter is fined up to $2,650 and never jailed; a criminal violation brings up to 364 days, up to $2,650, or both. A violation is criminal if expressly designated or "punishable by imprisonment under this Code or under any counterpart state statute". The cap reads "Notwithstanding any other provision herein, any person convicted of an offense in which the conduct regulated by the ordinance is identical to conduct regulated under a comparable state statute shall be subject to a maximum sentence not exceeding that prescribed by that state statute". (B) is the no-counterpart civil rule; (C) applies the section to every section; (D) makes each day a separate offense. **The rows match**, apart from the missing cap in findings 8 and 9.
2. **C.R.S. 25-14-203(16), 25-14-208(1)-(3) and 18-1.3-503(1.5)** against **W.M.C. 6-13-2 and 6-13-7**:
   - the state's smoking definition is wider;
   - 208(3) makes a violation a petty offense, with no schedule of its own;
   - a petty offense carries up to $300, 10 days or both;
   - the city's schedule is $200/$300/$500.
   **Matches the smoking row**, apart from finding 11.
3. **C.R.S. 18-9-107(1)-(3)** against **W.M.C. 8-1-10(B), 9-1-5(A), 9-1-6 and 8-1-16(A)**: the state offense needs a mental state, "without legal privilege", and an obstruction that makes passage impassable or unreasonably inconvenient or hazardous, and is a petty offense. The city's rule reaches any object, fine only under 8-1-16(A), and punishable "as provided in Section 1-8-1" under 9-1-6. **Matches the sidewalk row.**
4. **C.R.S. 18-13-106** against **W.M.C. 8-1-5(C)**: the state offense requires abandonment or discarding, access by children, 1.5 cubic feet, and a door or lid that can't be opened from inside when closed, or knowing permission by an owner, lessee or manager. It is a petty offense. **Matches the trash row**, apart from finding 7.
5. **C.R.S. 18-8-102(1)(a), (3) and 18-1.3-501(1)(a.5)** against **W.M.C. 11-12-11(C), 11-12-14(D) and 5-12-7(C)**: the state crime needs intent and the use or threat of violence, force, or physical interference or obstacle, and is a class 2 misdemeanor (120 days, $750). The city rules punish any denial of entry under a court order (fine, jail or both) and any obstruction (1-8-1). **The license and inspections rows match**, apart from the missing cap in findings 8-10.
