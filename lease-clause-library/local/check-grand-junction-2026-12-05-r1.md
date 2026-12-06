# Independent check, round 1 (SOP rule 80): 16 Grand Junction rows, 2026-12-05

Checker: a fresh agent that drafted none of the rows. Read only: no CSV edits, nothing fetched, no git. Sources, all from disk:
- `~/local-corpus-build/CO/grand-junction/chrome-2026-12-05/grand-junction-code-2026-12-05.txt` and `README.txt` (eCode360, current to 2026-09-02), and `grand-junction-section-key-2026-12-05.txt`. Read whole: 1.04 (incl. 1.04.020, 1.04.090), 1.12.010 to 1.12.140; Title 6 (6.04.010 to 6.04.380, definitions included); 8.04.010 to 8.04.100; ch. 8.08; ch. 8.10; 8.16.010; 8.28.010 to 8.28.170; 9.04.010 to 9.04.050; 10.12.010; 12.16.090; 13.04.310, 13.04.320; 13.08.070 to 13.08.150, 13.08.170, 13.08.220, 13.08.320 to 13.08.380; 15.08.020, 15.08.050, 15.12.020 (permits, 116.1 closure, ch. 30 elevators), 15.30.020(d), 15.36.020 (permits, R115, R319), 15.44.020, 15.44.100; 21.04.030(a), (b)(2)(ii)(A), (b)(3), (b)(5), (d)(5); 21.04.040(e)(1)(i), (iii), (e)(3)(ii), (iii); 21.13.010 to 21.13.090; 21.14.010(e) and the 21.14.020 definitions cited (short-term rental and its kinds, bed and breakfast, boarding or rooming house, household, group living, junk, junk vehicle, recreational vehicle).
- 2026 C.R.S. (`~/local-corpus-build/CO/_state/statutes/`), read whole: 18-13-107.3, 18-13-107.7; 29-20-111; 29-35-403(2), (3); 31-35-402(1)(f); 31-35-617. VERIFIED state rows compared: `edu-municipal-utility-lien-co`, `edu-utility-landlord-account-co` (and its notes on 31-35-617), `edu-no-utility-transfer-cutoff-rule-co`; local VERIFIED rows the drafter followed: `edu-trash-refuse-loveland`, `edu-sidewalk-snow-loveland`, `edu-criminal-nuisance-property-aurora`, `edu-assistance-animal-misrepresentation-aurora` (state paragraphs match them).
- **Quote check:** my own script (`python3 -I`, scratchpad, paths as arguments, whitespace, dashes and curly quotes normalized, quotes paired across the whole field so short quoted terms such as "Residential" don't break pairing) found all 27 double-quoted passages of 12 characters or more in the 16 titles and bodies in the capture. Ten planted negatives ("more than four dogs that are four months", "exceeding eight inches in height", "within 48 hours after every snowfall", "between the hours of 9:00 p.m. and 6:00 a.m.", "never exceeds 55 decibels", "longer than three weeks total", "may be issued only to the tenant of the property", "the occupant of property where water is used shall be liable", a fake motorcycle phrase, a nonsense control) were all reported missing. After applying every replacement below to a copy: each old text occurs exactly once in its field, and all quotes (now 28) still match.
- **Section numbers against the key:** every number the rows and citation lines give for ch. 1.04, 8.08, 8.10, Title 9 and Title 6 matches the key (1.04.020, 1.04.090; 8.08.010 to 8.08.100; 8.10.010 to 8.10.090 with 8.10.085; 9.04.010, 9.04.030; 6.04.040 to 6.04.350, including 6.04.290 to 6.04.350). The only mismatch is in the crime nuisance row's notes (.090/.100), fixed below. 8.10.060(d) is confirmed by 8.10.050's own reference to it.
- **Form:** all 16 rows are jurisdiction 0831660, ADDS, inactive, NEEDS_REVIEW, LANDLORD_EDUCATION. A scan of titles and bodies for process words (Chrome, capture, saved, row, research, lead, Claude, Taylor, citation, SOP, checker, drafter, statuses, corpus, search, eCode, "this entry", "ask/contact/call the city") found only ordinary uses (administrative "citation", lead service lines). No row sends the landlord to the city with questions; no row says a local rule makes a state row untrue.
- **Citations:** 65 lines, every one a valid 10-column CSV line (`csv` module; the whole file, 1,752 lines, parses with 10 columns), 16 clause ids, all READ / NEEDS_REVIEW / 2026-12-05. A script compared every city section and C.R.S. cite in each body with that row's lines (ranges expanded): gaps are 1.04.020 and 6.04.260 in the noise row and 21.04.030(d)(5)(vi) in the vehicles row; the water row's new sentence needs a 31-35-617 line. Three new lines below.

**Result: 0 serious, 8 minor, 8 OK, plus three new citation lines.**

## Answers to the drafter's questions

1. **Order-assigned numbers:** the key confirms all of them, 6.04.290 to 6.04.350 included (.290 humane care, .300 capturing animals, .310 feeding wild animals, .320 livestock, wild or exotic animals, .330 fees, .340 penalties, .350 fine schedule). The crime nuisance row's notes have the last two sections wrong: the key gives 8.10.085 Severability and 8.10.090 Administrative regulations, with no 8.10.100 (the citation range 8.10.010 to 8.10.090 is already right). Title 6's notes still call the later sections unconfirmed; both notes fixed below.
2. **Junk and nuisance sequences:** right. 8.04: $50/$100/$150 within five years plus 25 percent (8.04.060), owner's notice by mail (8.04.070), 20 days, personal liability, lien from the assessment, certification with a further 25 percent (8.04.080). 8.08.080: cost plus 15 percent, $100 minimum, certified mail to the owner and to the occupant too when someone else occupies, 30 days, lien priority, certification with 15 percent. Don't flag the 25 and 15 percent figures in the body: C.R.S. 31-15-401(1)(d) is a grant of power, the city is home rule, and the bodies state only the city's own figures (as Loveland r1 answer 2, Aurora r1 answer 7, Englewood r3). Keep the comparison in notes.
3. **Short-term rental row:** the caps in (iii)(A) to (D), the occupancy formula (two per bedroom plus two, operator included, Director may adjust), the local party (20 miles, 24 hours), revocation and appeal, and the 30-day and 28-day statement with the cautious course are all right. One dropped requirement ((vi)(H), food served to guests) is added below.
4. **Water rows:** "Where a rental gets city water" is a safe frame; 13.04.310's shutoff "if within the City's water system" (certification elsewhere in the 201 sewer service area) reads right; the C.R.S. 31-35-402(1)(f) sentence is accurate (consumer, owner or occupant; one percent a month; no lien clause in (1)(f)). But the VERIFIED state row `edu-utility-landlord-account-co` tells landlords "A city's sewer system can't disconnect a user inside the city's limits" (C.R.S. 31-35-617), while 13.04.310 and 13.04.320(a) shut off city water for unpaid sewer charges. The local row should say both and leave the meshing to the courts with the cautious course (fix below). Claude Code may want to consider the "Exception due to local rule" flag on `edu-utility-landlord-account-co` for this.
5. **Noise row:** yes. "Premises owned, possessed or under his management or control when it is in his power to prevent such an act": whether a landlord who has leased the home and is absent has that power is for the courts. Fix below.
6. **Living in RVs row:** yes. 21.13.030 makes a use "initiated or maintained" unlawful without naming who, and 21.13.060 reaches anyone who "aids or abets ... whether present or absent"; the body's "reaches whoever maintains" glosses that. Fix below.
7. **Pets row:** the limits are stated together correctly (6.04.100: three dogs and three cats four months or older per person per premises, one litter; 21.04.040(e)(1)(iii): three adults per species, six in all, small indoor animals excepted). The penalty assessment figures ($50/$100/$250/$500 within two years, $25 and $50 at-large surcharges) and the summons figures are right, except that the bodily injury penalty is "or ... or both", not "and". The microchip alternative still requires a current rabies tag. Fixes below.
8. **Building codes row:** right to state no fire code amendment. The row makes no claim that the attachment is silent and points to the state alarm rows.
9. **"May"/"must" and dropped exceptions:** apart from the fixes below, none found. Checked: 8.10.060's innocent owner defense ("may be", four conditions joined by "and"), 8.10.080's bond and stipulation, 8.08.050's seven-day limit and its two exceptions, 1.12.040's 10 days and the three service methods, 1.12.130's $1,000 cap, 8.28.160's 10 days and personal debt of the owner, 13.08.110's 45 days "without notice", 13.08.380's notice "at the premises, if occupied", 21.04.040(e)(3)(iii)(A) residential districts only, 10.12.010's "Subject to other provisions of law" proviso.

## Rows

### edu-short-term-rental-grand-junction: MINOR (one dropped requirement)
21.04.030(d)(5)(vi)(H) requires an owner who prepares and serves food to guests to show compliance with Mesa County Health Department regulations; the safety and posting bullet lists (A) to (G) only. "Every lot may have at least one" is read with (D) (the larger-building rule) and stays.

Replace (edu-short-term-rental-grand-junction, bodyText):
> and file a drawing of the unit with guest parking (section 21.04.030(d)(5)(vi)).
with:
> file a drawing of the unit with guest parking; and, where food is prepared and served to guests, show compliance with Mesa County Health Department regulations (section 21.04.030(d)(5)(vi)).

### edu-accessory-dwelling-grand-junction: OK
21.04.040(e)(1)(i)(A) to (C) and the cottage court bar match; no owner-occupancy rule in the saved Title 21 (a whole-text search for owner occupancy finds only the IRC scope amendment and home occupations). The state paragraph matches C.R.S. 29-35-403(2)(b)(I), (II) and (3)(g) and stays conditioned on the city's rules "as written".

### edu-household-rooms-grand-junction: OK
Household and 21.14.010(e) quoted exactly; boarding house (operator's primary residence, more than 30 days, two rooms one unit, 21.02.040 process unnamed); group living (five or more residents, four beds one unit, 500 square feet per resident as "lot area", 750 feet in the listed districts). C.R.S. 29-20-111(3) stated correctly.

### edu-junk-rubbish-weeds-grand-junction: OK
Duties of "each and every owner and each and every lessee" kept; inspection, notice, management plan (lessee signs if the owner isn't in possession), 30-day order, charges, 20 days, lien and the second 25 percent all match 8.04.020 to 8.04.090. 21.04.040(e)(3)(ii) stated with its all-districts and residential-only parts. Penalty and 1.12 paragraph match 1.04.090 and 1.12.030 to 1.12.140 (8.04 is in 1.12.010's list).

### edu-nuisances-grand-junction: MINOR (common law nuisances are proceeded against, not "prohibited")
8.08.020 prohibits every nuisance declared "by any ordinance of the City"; 8.08.010 says common law and statutory nuisances "may ... be treated as such and proceeded against". The rest (author rule, 8.08.100 list, 9.04.010's 1.5 cubic feet and "knowingly", enforcement, costs, penalties, home rule "for the courts") matches.

Replace (edu-nuisances-grand-junction, bodyText):
> Every nuisance an ordinance declares is prohibited, along with nuisances known to the common law and state statutes (sections 8.08.010, 8.08.020)
with:
> Every nuisance a city ordinance declares is prohibited, and nuisances known to the common law and state statutes may be proceeded against the same way (sections 8.08.010, 8.08.020)

### edu-crime-nuisance-property-grand-junction: MINOR (notes only: section numbers)
The body matches ch. 8.10 read whole: purpose quote, 8.10.030 quote, the list (non-exhaustive "including"; the 16-ounce exception kept on the controlled substance item; domestic violence excluded from violence), notice to owner, occupant and posting 10 days before, stipulation and stay, emergency relief without the 8.10.040 notice, preponderance, closure up to a year, penalty factors, securing costs as a lien, personal liability, owner's duties during closure (8.10.050) and remediation (8.10.060), the four-part innocent owner defense as "may be", relief by costs, bond and stipulation. Body cites are right under the key. Only the notes' section list is off.

Replace (edu-crime-nuisance-property-grand-junction, notes):
> .090 severability; .100 rules, renumbered from a second 8.10.080 per the editor's note)
with:
> .085 severability; .090 rules, renumbered from a second 8.10.080 per the editor's note; the section key read from the page's headings in Chrome 2026-12-05 confirms .010 to .085 and .090 and shows no 8.10.100)

### edu-noise-grand-junction: MINOR (question 5; citation)
8.16.010(a), (b), (d), 9.04.030 and 21.04.030(a)(2) match. The body cites 1.04.020 and 6.04.260 without a line (new line below).

Replace (edu-noise-grand-junction, bodyText):
> The rules reach anyone who permits a disturbance on premises they own or control when they could prevent it, and the decibel rule names the owner and the occupant.
with:
> The disturbing-the-peace rule reaches anyone who permits a disturbance on premises they own, possess, manage or control when it is in their power to prevent it, and the decibel rule names the owner and the occupant; whether a landlord who has leased the home and isn't there has that power is for the courts.

### edu-animals-grand-junction: MINOR ("and" for "or both"; the rabies tag with a microchip; notes)
6.04.340: a bodily injury violation is punished "by a fine of not less than $250 nor more than $1,000, or by imprisonment of not less than three months nor more than 364 days, or by both". 6.04.080(b)(2): the microchip alternative still requires "a valid current rabies tag". The rest matches (6.04.040 owner and harboring, 6.04.070's strict liability "unless the violation specifically provides otherwise", 6.04.090, .100, .110, .150, .170, .180, .200, .250, .320, .350).

Replace (edu-animals-grand-junction, bodyText):
> off the owner's premises it must wear identification and a rabies tag or be microchipped.
with:
> off the owner's premises it must wear identification and a current rabies tag, or be microchipped and still wear a current rabies tag.

Replace (edu-animals-grand-junction, bodyText):
> one involving bodily injury, $250 to $1,000 and three months to 364 days in jail;
with:
> one involving bodily injury, a fine of $250 to $1,000, three months to 364 days in jail, or both;

Replace (edu-animals-grand-junction, notes):
> The sections after cruelty run in an order the code doesn't confirm; the prohibited animals section is by count:
with:
> The sections after cruelty, confirmed by the section key read from the page's headings in Chrome 2026-12-05 (grand-junction-section-key-2026-12-05.txt), which also confirms every number above:

### edu-assistance-animal-misrepresentation-grand-junction: OK
6.04.240 quoted exactly; 6.04.040's service animal definition matches; C.R.S. 18-13-107.3(1)(b) and 18-13-107.7(1)(b) read: both require a prior written or verbal warning, so "no prior-warning element" is right. Penalty statement matches 6.04.340 and 6.04.350.

### edu-trash-grand-junction: OK
8.28.030(b) (April 9, 1994; annexed areas), 8.28.010 (eight or more units excluded), 8.28.170(a) quote and misdemeanor, 8.28.160 (10 days, water and sewer shutoff, personal debt of the owner, lien, 10 percent), 8.28.170(b) (owner and each adult occupant, 30 days), 8.28.060, 8.28.120 quote, 8.28.130, 8.28.150, 8.28.020 and 6.04.310 match. State paragraph matches `edu-trash-refuse-loveland`.

### edu-water-sewer-lien-grand-junction: MINOR (question 4: the state sewer disconnection rule; citation)
13.08.080(a) quoted exactly; 13.08.090, 13.08.110 to 13.08.130, 13.04.310, 13.04.320 match. C.R.S. 31-35-617 (read whole): a sewer user "shall not be disconnected from said sewerage system or refused the use of said sewer unless the user is outside the municipal limits", the charges instead certified as a lien; the VERIFIED row `edu-utility-landlord-account-co` tells landlords the same. The city shuts off water for unpaid sewer charges (13.04.310, 13.04.320(a)). The local row adds the city's rule; it should name the state rule and leave the meshing to the courts.

Replace (edu-water-sewer-lien-grand-junction, bodyText):
> with interest of up to one percent a month (C.R.S. 31-35-402(1)(f)).
with:
> with interest of up to one percent a month (C.R.S. 31-35-402(1)(f)). State law also says a user inside a city's limits isn't to be disconnected from its sewer system for unpaid sewer charges, which are instead certified as a lien (C.R.S. 31-35-617; see Colorado's entry on keeping utility accounts in your name); whether that limits a home rule city's shutting off water for unpaid sewer charges is for the courts, so the cautious course is to keep the whole bill paid.

### edu-water-service-pipes-grand-junction: OK
13.08.320 quoted exactly; 13.08.340, 13.08.360, 13.08.370, 13.08.380 (24 hours, notice at the premises if occupied, else to the owner or agent), 13.08.220 and 13.08.170 match.

### edu-sidewalk-snow-grand-junction: OK
12.16.090 quoted exactly (owner, agent or occupant); 12.16 is in 1.12.010's list; library paragraph matches `edu-sidewalk-snow-loveland`.

### edu-vehicles-rv-storage-grand-junction: MINOR (the recreational vehicle definition; citation)
21.14.020's "Recreational vehicle" requires living quarters with four or more listed permanent facilities and lists "all motorcycles, mini bikes, all-terrain vehicles (ATVs), go-carts and similar vehicles with motive power that are prohibited from operating on a public street by the State of Colorado"; "off-road vehicles such as ATVs and go-carts" drops motorcycles and mini bikes and decides how far the limiting clause reaches. Quoting the list leaves that to the reader. The body also cites 21.04.030(d)(5)(vi)(B) without a line (new line below). The rest (storage behind the front setback in residential districts, 72 hours, junk vehicle presumption with 60 days and its rebuttal, two repair vehicles, 10.12.010) matches.

Replace (edu-vehicles-rv-storage-grand-junction, bodyText):
> Recreational vehicles include vehicles built or used as temporary living quarters, registered watercraft, off-road vehicles such as ATVs and go-carts, and trailers, including utility trailers, loaded or empty (section 21.14.020).
with:
> Recreational vehicles include vehicles designed, converted or used as temporary living quarters with at least four of the permanent facilities the code lists (such as cooking, a toilet, heating or a water supply), watercraft subject to state registration, "all motorcycles, mini bikes, all-terrain vehicles (ATVs), go-carts and similar vehicles with motive power that are prohibited from operating on a public street by the State of Colorado", and trailers, including utility trailers, loaded or empty (section 21.14.020).

### edu-living-in-rv-grand-junction: MINOR (question 6)
21.04.040(e)(3)(iii)(B), (C) and 21.04.030(b)(2)(ii)(A) quoted and stated correctly.

Replace (edu-living-in-rv-grand-junction, bodyText):
> A zoning violation reaches whoever maintains an unlawful use, and the code's penalties apply to each person who commits or aids it, present or absent (sections 21.13.030, 21.13.060); the cautious course is
with:
> A use maintained out of compliance with the zoning code is unlawful, and each person who commits a violation or aids or abets it, whether present or absent, may be prosecuted as a principal (sections 21.13.030, 21.13.060); whether a landlord who allows it on the lot aids or abets it is for the courts, and the cautious course is

### edu-building-codes-grand-junction: OK
15.04.010, 15.08.020, 15.08.050, 15.12.020(b), (h), (m) (IBC 3010 to 3013), 15.30.020(d), 15.36.020(d), (k), (q), 15.44.020 match. The row makes no claim about the unsaved IFC amendments.

## New citation lines

```
edu-noise-grand-junction,LANDLORD_EDUCATION,0831660,"Grand Junction Municipal Code §§ 1.04.020 (Charter defined), 6.04.260 (home rule authority recited)",READ,NEEDS_REVIEW,,2026-12-05,,"Read whole 2026-12-05 from the Chrome text capture of the Grand Junction Municipal Code (General Code eCode360, ecode360.com/GR4464; current to 2026-09-02). Section numbers in this chapter are not in the capture; assigned by order and confirmed by the section key read from the page's headings in Chrome 2026-12-05."
edu-vehicles-rv-storage-grand-junction,LANDLORD_EDUCATION,0831660,Grand Junction Municipal Code § 21.04.030(d)(5)(vi)(B) (short-term rentals: posted notice that parking on lawns is not allowed),READ,NEEDS_REVIEW,,2026-12-05,,"Read whole 2026-12-05 from the Chrome text capture of the Grand Junction Municipal Code (General Code eCode360, ecode360.com/GR4464; current to 2026-09-02)."
edu-water-sewer-lien-grand-junction,LANDLORD_EDUCATION,0831660,"C.R.S. § 31-35-617 (no disconnection from a city sewer system inside the municipal limits for unpaid sewer charges; certification as a lien)",READ,NEEDS_REVIEW,,2026-12-05,,Read 2026-12-05 in the 2026 C.R.S. text (~/local-corpus-build/CO/_state/statutes/).
```

Optional, not a finding: the citation lines for ch. 1.04, 8.08, 8.10, Title 9 and Title 6 say the numbers were "assigned by order and checked against the code's cross-references"; the section key now confirms every one, and Claude Code may add that to those lines' notes at sync.
