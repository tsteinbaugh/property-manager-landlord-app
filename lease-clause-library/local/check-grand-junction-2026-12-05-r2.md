# Independent check, round 2 (SOP rule 80): 16 Grand Junction rows, 2026-12-05

Checker: a fresh agent that drafted none of the rows and did not check round 1. Read only: nothing fetched, no git, no CSV edits, no backend tests. I read every row whole and checked it against the sections it cites before I opened round 1's report. I then re-read round 1's changed passages against their sources.

Sources, all from disk:
- `~/local-corpus-build/CO/grand-junction/chrome-2026-12-05/grand-junction-code-2026-12-05.txt`, `README.txt` (eCode360, current to 2026-09-02) and `grand-junction-section-key-2026-12-05.txt`. Read whole: 1.04 (1.04.020, 1.04.090); 1.12.010 to 1.12.140; Title 6 (6.04.010 to 6.04.350, definitions included); 8.04.010 to 8.04.100; ch. 8.08; ch. 8.10; 8.16.010; Title 9, 9.04.010 to 9.04.120; 8.28.010 to 8.28.170; 10.12.010; 12.16.090; 13.04.260, 13.04.270, 13.04.310, 13.04.320; 13.08.070 to 13.08.430; 15.08.010 to 15.08.070; 15.12.020 (105.1, 116.1, ch. 30 sections 3010 to 3013); 15.30.020; 15.36.020 (a) to (w); 21.04.030(a), (b)(3) to (5), (d)(5); 21.04.040(e)(1)(i), (iii), (e)(3)(ii), (iii); 21.13.010 to 21.13.090; 21.14.010(e); and the 21.14.020 definitions the rows cite.
- 2026 C.R.S. (`~/local-corpus-build/CO/_state/statutes/`), read whole: 13-10-113(1); 29-20-111; 29-35-403; 31-15-401(1)(c), (d); 31-35-402(1)(f); 31-35-601, 31-35-614 to 31-35-617 (part 6 context for 617); 38-12-402(1); 38-12-503(10); 38-12-505(1)(b)(IX); 38-12-506.
- VERIFIED state rows compared: `edu-municipal-utility-lien-co`, `edu-utility-landlord-account-co`, `edu-utility-shutoff-statute-co`.
- **Quote check:** my own script (`python3 -I`, scratchpad, CSV and capture as arguments; whitespace and curly quotes normalized) found all 28 double-quoted passages of 15 characters or more in the 16 bodies in the capture. Two apparent misses were pairing artifacts around the short quoted word "Residential" in the trash row; I checked both quotes there by hand ("Residential", and the 8.28.170(a) passage), and both are exact. Planted negatives ("the owner shall never be liable for the payment of rent for all water", "between the hours of 9:00 p.m. and 6:00 a.m.", "more than four dogs that are four months") were all reported missing. After I applied every replacement below to a scratch copy, each old text occurred exactly once in its field, and every quote still matched.
- **Section numbers against the key:** every number for ch. 1.04, 8.08, 8.10, Title 9 and Title 6 matches the key, including the new 9.04.120 below. The 6.04.290 to 6.04.350 count also matches each section's own "(Ord. 5336, 8/5/2026)" line. 6.04.070 is headed "Prosecution" in the key; its text carries the strict liability rule the pets row cites.
- **Form:** all 16 rows are jurisdiction 0831660, ADDS, inactive, NEEDS_REVIEW, LANDLORD_EDUCATION. Titles and bodies hold no process or research words, no row sends the landlord to the city with questions, and no row says a local rule makes a state row untrue.
- **Citations:** all 1,755 lines of `citations-local-CO.csv` parse as 10 columns with the `csv` module. The 68 Grand Junction lines (65 plus round 1's three) cover the 16 clause ids and every section the bodies cite. The new 9.04.120 sentence needs one line (below).

**Result: 0 serious, 10 minor (one of them notes only), 6 OK, and one new citation line.**

## Round 1's edits, re-read

- **Water and sewer, C.R.S. 31-35-617 (the "for the courts" sentence): the doubt is real, the course is safe, and the row only adds.** 31-35-617 says a sewer user "shall not be disconnected from said sewerage system or refused the use of said sewer unless the user is outside the municipal limits". It then says the charges "may be certified" and "shall become a lien". It says nothing about water service. The city calls shutting off the water a disconnection of sewer service: 13.04.270(a) ("If the sewer service is disconnected by shutting off the water supply"), 13.04.310 ("such service, if within the City's water system, may be disconnected ... by shutting off the water supply") and 13.04.320(a) ("including the discontinuance of water service for nonpayment of sewer charges"). Three questions are open:
  - whether the statute's bar reaches a water shutoff aimed at a sewer debt;
  - whether part 6 binds a home rule city at all;
  - whether, under 31-35-614, part 6 only adds powers.

  The row's sentence ("whether that limits a home rule city's shutting off water for unpaid sewer charges is for the courts") covers all three. "Keep the whole bill paid" is safe under every reading. The row contradicts nothing in the VERIFIED state rows: `edu-utility-landlord-account-co` and `edu-utility-shutoff-statute-co` say a city sewer system can't disconnect a user inside its limits, and that city water service has no such bar. The local row leaves alone both what the state rows say about water charges and what they say about the sewer bar. One word goes further than the statute: "are instead certified" should be "may instead be certified" (fix below). The water row's notes still don't record the reading (fix below). Round 1 suggested the "Exception due to local rule" flag on `edu-utility-landlord-account-co`. The flag is reasonable, because this is exactly where the two don't easily mesh, but the row is safe without it. That call belongs to Claude Code at sync.
- **Noise, "for the courts":** right. 9.04.030(3) reaches someone who "Permits another to commit an act of disturbing the peace ... in or upon any premises owned, possessed or under his management or control when it is in his power to prevent such an act". The sentence keeps every one of those words. 21.04.030(a)(2) names "The owner and occupant" without a power condition, and the row leaves that rule outside the courts question, which is right. The notes still call this an open question for the checkers (fix below). I add 9.04.120 (disorderly house), which reaches a structure "owned" by the person, with its intent words.
- **Living in an RV, "for the courts":** right. 21.13.060 reaches each person "whether the person directly commits the act or aids or abets the same, whether present or absent". 21.13.030 makes a use "initiated or maintained" unlawful without naming who. The course (a lease rule plus the guest clause) is safe. The notes still pose the question (fix below).
- **Pets:** "or both" matches 6.04.340 ("or by imprisonment ..., or by both such fine and imprisonment"). The microchip option still needing a current rabies tag is a fair reading of 6.04.080(b)(2). It is also independently safe, because 6.04.090 says a current rabies tag "shall be worn by the vaccinated dog or cat at all times". The row should say that last rule too (fix below).
- **Short-term rentals, Mesa County food rule:** matches 21.04.030(d)(5)(vi)(H) ("Where food is prepared and served to guests/lodgers on the premises").
- **Vehicles, RV definition:** quoted exactly from 21.14.020, motorcycles included. Quoting it leaves to the reader how far "that are prohibited from operating on a public street" reaches, which is right.
- **Nuisances, common-law nuisances:** "may be proceeded against the same way" is right for 8.08.010. The sentence still drops 8.08.010's two conditions: "where no provision is made defining what are nuisances", and "within the City limits or within a mile thereof" (fix below).
- **Title 6 and 8.10 notes:** both now match the key (6.04.290 to 6.04.350; 8.10.085 severability, 8.10.090 rules, no 8.10.100).

## Rows

### edu-short-term-rental-grand-junction: OK
21.04.030(d)(5)(ii) to (vii) and 21.14.020 match: the permit quote; one year with annual review; a permit per unit, primary or secondary; owner only and not transferable; the caps in (iii)(A) to (D); two per bedroom plus two, operator included, with the Director able to adjust; the local party within 20 miles with a 24-hour number; the (vi)(A) to (H) duties; revocation reasons, 10 days to respond and 10 days to appeal; covenants. The 30-day and 28-day statement and its cautious course are right. The penalties match 21.13.050(c) and 21.13.060, and the 364-day line matches C.R.S. 13-10-113(1)(a).

### edu-accessory-dwelling-grand-junction: OK
21.04.040(e)(1)(i)(A) to (C) and the cottage court bar match. The state paragraph matches C.R.S. 29-35-403(2)(b)(I), (II) and (3)(g), and is still conditioned on the city's rules "as written".

### edu-household-rooms-grand-junction: OK
The 21.14.020 "Household" and 21.14.010(e) quotes are exact. The boarding or rooming house statement (more than 30 days, the operator's primary residence, two rooms count as one unit, the 21.02.040 process), group living (five or more residents, four beds count as one unit, 500 square feet per resident, 750 feet in the listed districts) and C.R.S. 29-20-111(3) are right.

### edu-junk-rubbish-weeds-grand-junction: MINOR (the seven-day step is dropped, so the row reads as if the city always waits 30 days)
8.04.050(a): "If such election is not made within seven calendar days from the date of the notice, or the land owner or occupant otherwise fails to comply with the notice, the City may then proceed to enforce a management plan, which may include, but not be limited to, cutting of such weeds and brush or removal of junk and/or rubbish." The 30 days in 8.04.050(c) apply only to an order the City Manager issues after a hearing, and that order "may only be appealed to the district court". As written, the row tells a landlord the city waits 30 days, when it may act after seven. The rest matches 8.04.010 to 8.04.090, 21.04.040(e)(3)(ii), 1.04.090 and 1.12.

Replace (edu-junk-rubbish-weeds-grand-junction, bodyText):
> An order not obeyed within 30 days may be carried out by the city, and anyone who fails to comply pays the costs, including legal and administrative fees (section 8.04.050(c)).

with:
> If no choice is made within the seven days, or the notice isn't followed, the city may go ahead under a management plan, which may include cutting the weeds or removing the junk and rubbish (section 8.04.050(a)). After a hearing, the City Manager's order may be appealed only to the district court; an order not obeyed within 30 days may be carried out by the city, and anyone who fails to comply with an order pays the costs, including legal and administrative fees (section 8.04.050(c)).

### edu-nuisances-grand-junction: MINOR (8.08.010's two conditions)
8.08.010: "In all cases where no provision is made defining what are nuisances and how the same may be removed, abated or prevented, ... those offenses which are known to the common law of the land and State statutes as nuisances may, in case such nuisances exist within the City limits or within a mile thereof, be treated as such and proceeded against". The row drops both conditions. The rest matches 8.08.040, 8.08.050 to 8.08.080 and 8.08.100, 9.04.010, 8.28.130(a)(1), 1.12, and C.R.S. 31-15-401(1)(c) with its home rule "for the courts" and course.

Replace (edu-nuisances-grand-junction, bodyText):
> and nuisances known to the common law and state statutes may be proceeded against the same way (sections 8.08.010, 8.08.020)

with:
> and, where the code doesn't define a nuisance, nuisances known to the common law and state statutes, in the city or within a mile of it, may be proceeded against the same way (sections 8.08.010, 8.08.020)

### edu-crime-nuisance-property-grand-junction: MINOR (the 16-ounce exception moves onto the marijuana item)
In 8.10.020, unlawful marijuana activity is its own item ("The unlawful manufacture, cultivation, growth, production, processing, or possession of marijuana within the meaning of GJMC; and/or within the meaning of C.R.S. § 18-18-405"), with no exception. The "except for possession of less than 16 ounces of marijuana" clause closes the next item, on controlled substances. The row merges the two items, so the exception reads as covering unlawful marijuana possession too. Everything else matches 8.10.010 to 8.10.080 and C.R.S. 38-12-402(1).

Replace (edu-crime-nuisance-property-grand-junction, bodyText):
> unlawful marijuana or controlled substance manufacture, cultivation, sale, storage or possession (except possession of less than 16 ounces of marijuana)

with:
> unlawful marijuana manufacture, cultivation, processing or possession; unlawful controlled substance manufacture, sale, distribution, storage, use or possession (that item excepting possession of less than 16 ounces of marijuana)

### edu-noise-grand-junction: MINOR (disorderly house; stale notes)
9.04.120 (key: "Keeping disorderly house"): "It shall be unlawful for any person to knowingly, intentionally, or recklessly keep any disorderly house, which term is defined as any structure and/or adjoining property or both which is used, owned, kept or controlled by such person within this City upon or within which any drinking of alcohol by a person under the age of 21, quarrelling, fighting or riotous or disorderly conduct is permitted, allowed, occasioned, encouraged or suffered." This rule reaches an owner and belongs beside 9.04.030. 9.04 is in 1.12.010's list, and the row's penalty paragraph already covers it. The rest matches 8.16.010(a), (b), (d), 9.04.030, 21.04.030(a)(2), 8.10.020 and the round 1 sentence.

Replace (edu-noise-grand-junction, bodyText):
> at any point on the property line." (section 21.04.030(a)(2)).

with:
> at any point on the property line." (section 21.04.030(a)(2)).
> - **A disorderly house.** It is unlawful to knowingly, intentionally or recklessly keep a disorderly house: a structure or its adjoining property, used, owned, kept or controlled by that person, where drinking by anyone under 21, quarreling, fighting or riotous or disorderly conduct is permitted, allowed, occasioned, encouraged or suffered (section 9.04.120).

(The second line of the new text is a new bullet, on its own line after the decibel bullet.)

Replace (edu-noise-grand-junction, notes):
> 'Within his power to prevent' read as reaching a landlord only where the landlord could prevent the act; no 'for the courts' sentence (question for the checkers).

with:
> 9.04.030's 'when it is in his power to prevent such an act': whether a landlord who has leased the home and is absent has that power is stated as for the courts (round 1); 21.04.030(a)(2) names the owner without that condition. 9.04.120 (disorderly house: 'knowingly, intentionally, or recklessly'; a structure 'used, owned, kept or controlled' by the person) added in round 2; its number is from the section key.

### edu-animals-grand-junction: MINOR (strict liability is a prosecution rule; keeping; the rabies tag at all times; 6.04.170's permit duty)
- 6.04.070 ("Prosecution") says: "it shall not be necessary in order to obtain a conviction to prove knowledge or notice ... The purpose of this section is to impose strict liability upon the owner ... for the actions, conduct and condition of such animal, unless the violation specifically provides otherwise." On its own, "Owners are strictly liable for their animals' conduct" reads like civil liability for damages.
- 6.04.040's definition of keeping (its term is lost in the capture, but its place between the harboring and keeper definitions identifies it) includes "to own, harbor or allow an animal to remain about any premises within the City". That bears directly on the landlord "for the courts" sentence.
- 6.04.090: a current rabies tag "shall be worn by the vaccinated dog or cat at all times", and a veterinarian's affidavit can support a medical exemption.
- 6.04.170 makes it unlawful "to cause or constitute a public nuisance or to knowingly permit, encourage or unreasonably fail to prevent such nuisances", and it reaches "any person", not only owners.

The rest matches 6.04.080, .100, .110, .150, .180, .200, .250, .320, .340, .350 and 21.04.040(e)(1)(iii).

Replace (edu-animals-grand-junction, bodyText):
> Dogs and cats must be vaccinated against rabies at four months, and someone moving into the city has 30 days to comply (sections 6.04.080, 6.04.090).

with:
> Dogs and cats must be vaccinated against rabies at four months (a veterinarian's affidavit can support a medical exemption), a vaccinated dog or cat must wear a current rabies tag at all times, and someone moving into the city has 30 days to comply (sections 6.04.080, 6.04.090).

Replace (edu-animals-grand-junction, bodyText):
> Continuous violations and putrid accumulations of animal waste are public nuisances (section 6.04.170).

with:
> Continuous and habitual violations and putrid accumulations of animal waste are public nuisances, and it is unlawful for any person to cause one or to knowingly permit, encourage or unreasonably fail to prevent one (section 6.04.170).

Replace (edu-animals-grand-junction, bodyText):
> An animal's owner includes anyone who owns, keeps, harbors or has control or custody of it, and harboring means providing care or premises for more than three consecutive days (section 6.04.040).

with:
> An animal's owner includes anyone who owns, keeps, harbors or has control or custody of it; keeping includes allowing an animal to remain about any premises in the city, and harboring means providing care or premises for more than three consecutive days (section 6.04.040).

Replace (edu-animals-grand-junction, bodyText):
> Owners are strictly liable for their animals' conduct (section 6.04.070).

with:
> In a prosecution under the Animal Code, an owner's knowledge needn't be proved: owners are strictly liable for their animals' actions, conduct and condition unless a section says otherwise (section 6.04.070).

Replace (edu-animals-grand-junction, notes):
> 'owner' and 'harboring' identified by content.

with:
> 'owner', 'harboring' and 'keep' (the definition between harboring and keeper: 'allow an animal to remain about any premises within the City') identified by content and place.

### edu-assistance-animal-misrepresentation-grand-junction: OK
The 6.04.240 quotes are exact. The 6.04.040 service animal definition matches. The state offenses' prior-warning element is right, and the penalty statement matches 6.04.340 and 6.04.350.

### edu-trash-grand-junction: OK
8.28.010, .020, .030(b), .060, .080, .100, .120, .130, .150, .160, .170 and 6.04.310 match. The "Residential" and 8.28.170(a) quotes are exact. The state paragraph matches C.R.S. 38-12-503(10), 505(1)(b)(IX) and 506, with every condition of 506 kept.

### edu-water-sewer-lien-grand-junction: MINOR ("may" in the 31-35-617 sentence; notes)
See round 1's edits above. The 13.08.080(a) quote and 13.08.090, .110 to .130, 13.04.310 and 13.04.320 match. 13.04.310 adds 10 percent and interest only "in other areas of the 201 sewer service area". But 13.04.320(a) applies the delinquent water bill rules, which include 13.08.090's 10 percent and interest, to sewer bills "in all respects", so the combined sentence holds. C.R.S. 31-35-402(1)(f) is right.

Replace (edu-water-sewer-lien-grand-junction, bodyText):
> which are instead certified as a lien (C.R.S. 31-35-617;

with:
> which may instead be certified as a lien on the property (C.R.S. 31-35-617;

Replace (edu-water-sewer-lien-grand-junction, notes):
> No deposit or termination-notice rule for residential water in the saved chapters ('may be shut off without notice', 13.08.110).

with:
> No deposit or termination-notice rule for residential water in the saved chapters ('may be shut off without notice', 13.08.110). C.R.S. 31-35-617 read whole 2026-12-05: no disconnection from the sewer system of a user inside the municipal limits, the charges 'may be certified' and become a lien; it doesn't mention water service. The city shuts off water for unpaid sewer charges and calls that disconnecting sewer service (13.04.270(a), 13.04.310, 13.04.320(a)). Whether 617 reaches that, and whether it binds a home rule city (31-35-614: part 6 adds powers), is stated as for the courts with the cautious course (round 1). The VERIFIED state rows edu-utility-landlord-account-co and edu-utility-shutoff-statute-co (city sewer can't disconnect; city water has no such bar) aren't contradicted.

### edu-water-service-pipes-grand-junction: MINOR (13.08.360 and 13.08.220 narrowed; 13.08.380's immediate shutoff for waste)
- 13.08.360 reaches anyone who uses or permits water use "on their premises, or premises occupied by them". The row says only "premises you occupy", which leaves out a landlord's own premises.
- 13.08.220 allows another premises' use only "by special permission from the utilities department". The row's "without permission" could be read as the customer's own permission.
- 13.08.380 also turns the water off when water "is wasted on account of negligence or for want of repairs" and "is not immediately remedied", with no 24-hour wait.

The rest matches 13.08.170, 13.08.320, 13.08.340 and 13.08.370.

Replace (edu-water-service-pipes-grand-junction, bodyText):
> City utility employees may enter at all reasonable hours to check pipes and fixtures. If they find

with:
> City utility employees may enter at all reasonable hours to check pipes and fixtures, and water wasted through negligence or want of repairs that isn't fixed at once is turned off. If they find

Replace (edu-water-service-pipes-grand-junction, bodyText):
> using or permitting water use on premises you occupy outside them is a misdemeanor; a customer may not let the owner or occupant of other premises use water from the customer's service without permission;

with:
> using or permitting water use on your premises, or premises you occupy, outside them is a misdemeanor; a customer may not let the owner or occupant of other premises use water from the customer's service without the utilities department's special permission;

### edu-sidewalk-snow-grand-junction: OK
The 12.16.090 quote is exact (owner, agent or occupant). 12.16 is in 1.12.010's list, and the library snow clause paragraph is unchanged.

### edu-vehicles-rv-storage-grand-junction: MINOR (the lawn rule is a posting duty)
21.04.030(d)(5)(vi)(B), item d.3, requires the owner to post "Parking areas and parking restrictions, including a notice that parking on lawns is not allowed". It is a notice requirement on the owner, not a stated ban addressed to guests. The rest matches 21.04.040(e)(3)(ii)(A), (iii)(A), (D), 21.14.020 ("Recreational vehicle", "Junk vehicle", with its rebuttal), 8.04.010, 8.04.020 and 10.12.010(a), (b).

Replace (edu-vehicles-rv-storage-grand-junction, bodyText):
> Short-term rental guests may not park on lawns (section 21.04.030(d)(5)(vi)(B)).

with:
> A short-term rental must post a notice that parking on lawns isn't allowed (section 21.04.030(d)(5)(vi)(B)).

### edu-living-in-rv-grand-junction: MINOR (notes only: stale question)
The body matches 21.04.040(e)(3)(iii)(B), (C), 21.04.030(b)(2)(ii)(A), 21.13.030, 21.13.050(c) and 21.13.060 (see round 1's edits above). The notes still ask the checkers a question that round 1 already answered.

Replace (edu-living-in-rv-grand-junction, notes):
> the body paraphrases without saying a landlord who merely owns the lot is liable (checkers: should a 'for the courts' sentence be added?).

with:
> whether a landlord who allows RV living on the lot aids or abets it is stated as for the courts, with the cautious course (round 1).

### edu-building-codes-grand-junction: MINOR (escape-opening exceptions)
15.04.010, 15.08.020, 15.08.050, 15.12.020(b), (h), (m), 15.30.020(d), 15.36.020(d), (k) and 15.44.020 match. 15.36.020(q) amends only R319.1's first sentence, and (r) adds an exception ("5. Storage rooms located above a garage and accessed only through the garage"), so the code's exceptions survive. The row states the rule without them. That narrows the rule on the safe side, but the exceptions should be mentioned.

Replace (edu-building-codes-grand-junction, bodyText):
> and every sleeping room need at least one operable emergency escape and rescue opening (section 15.36.020(q)).

with:
> and every sleeping room need at least one operable emergency escape and rescue opening, subject to the code's exceptions, to which the city adds storage rooms above a garage reached only through it (section 15.36.020(q), (r)).

## New citation line

```
edu-noise-grand-junction,LANDLORD_EDUCATION,0831660,Grand Junction Municipal Code § 9.04.120 (keeping a disorderly house: a structure used or owned by the person where disorderly conduct is permitted),READ,NEEDS_REVIEW,,2026-12-05,,"Read whole 2026-12-05 from the Chrome text capture of the Grand Junction Municipal Code (General Code eCode360, ecode360.com/GR4464; current to 2026-09-02). Section numbers in this chapter are not in the capture; assigned by order and confirmed by the section key read from the page's headings in Chrome 2026-12-05."
```

(The line parses as 10 columns with the `csv` module. `citations-local-CO.csv` is CRLF; add the line with a CRLF ending.)
