# Independent check, round 1 (SOP rule 80): 14 Centennial rows, 2026-12-05

Checker: a fresh agent that drafted none of the rows. Read only: no CSV edits, nothing fetched, no git. Sources, all from disk:
- Home Rule Charter and Code of the City of Centennial, Municode publication PDF (Supp. No. 26, through Ord. No. 2026-O-13), `~/local-corpus-build/CO/centennial/code-2026-12-03/municipal-code.pdf`, re-extracted for this check into the scratchpad (`pdftotext -layout` and `pdftotext` reading order), plus the drafter's `derived/columns-joined.txt`. Where the column text drops lines (it does at 7-1-20, 7-1-40(a)(4), 7-1-50(c)(3), 6-9-20, 6-9-70(15), 7-2-60(c)(4), 11-9-20 and 18-14-20), the whole page was read in the layout text. Read whole: 1-4-10; 2-3-20; 2-3-720; 2-9-10 to 2-9-40, 2-9-110, 2-9-120, 2-9-210; 4-1-30 (Lodging Services), 4-1-40, 4-1-200, 4-1-210(5); 6-1-20 to 6-1-80, 6-1-160; 6-5-210 to 6-5-240, 6-5-510 to 6-5-550; 6-6-210 to 6-6-250; 6-9-10 to 6-9-100; 6-10-10 to 6-10-240; 7-1-10 to 7-1-140; 7-2-10 to 7-2-90; 7-4-40, 7-4-50; 7-5-40, 7-5-50; 7-6-10 to 7-6-70; 7-7-30, 7-7-170, 7-7-320, 7-7-340, 7-7-350; 8-1-30 (incl. (2), (3) and (5), Model Traffic Code 1214); 8-2 (permit term); 10-1-20; 10-4-10 to 10-4-60; 10-6-10 to 10-6-50; 10-8-120, 10-8-130; 10-12-10 to 10-12-50; 11-9-10 to 11-9-50 (definitions on the 11-8-40 page); 18-13-10 to 18-13-40; 18-14-10 to 18-14-50; LDC 12-3-603(E)(3)-(4), (F), (G), (H); 12-3-608; 12-5-401 to 12-5-403; 12-8-604; 12-15-201.
- City website copies (`site-2026-12-05/`): the 2024 Centennial Property Maintenance Code (`cpmc-2024.txt`: 101-108, 301-304), Ord. 2026-O-20 (`ord-2026-O-20.txt`, all 23 pages; its 7-7-350(f)-(i) set-out compared word by word with the code), and the Legal Notices page (`legal-notices.html`).
- 2026 C.R.S. (`~/local-corpus-build/CO/_state/statutes/`): 6-1-730 (opening), 6-1-735; 18-18-406(3); 29-35-402 (whole), 29-35-403 (whole); 31-15-401(1)(c), (d); 38-12-503 (subsection list, (10)), 38-12-505(1)(b)(IX), 38-12-506 (the two state paragraphs the drafter reused without rereading).
- Parent rows in `lease-clause-library/lease-clauses.csv`: all 14 `parent_row` values exist; `edu-rent-control-co`, `edu-no-landlord-registration-rule-co` and `edu-cannabis-co` read. No row says a local rule makes a state row untrue, and no flag is needed (the price gouging row leaves its reach to rent for the courts).
- **Quote check:** my own script (`python3 -I`, paths as arguments) extracted every double-quoted passage from the 14 bodies (20) and searched them, punctuation- and space-normalized, in the layout text, the reading-order text, the column text, the CPMC text and Ord. 2026-O-20: 20 of 20 found. Three planted near misses ("owner of the premises shall maintain the structures and interior property", "no more than five regulated pets", "within forty-eight (48) hours after snowfall has ended") were reported missing. After applying every replacement below to a copy, the 20 still match; the new quoted passages in the proposed notes were checked the same way and all found ("with or without also filing a complaint in the Municipal Court" is split by a page footer in the PDF text, and was read on the page); three planted negatives ("a fifteen-percent penalty for the cost of collection", "Upon a finding of a weed nuisance", "APPROVED WITHOUT AMENDMENTS") were reported missing. Every replacement's old text was checked by script to occur exactly once in its row and field.

**Result: 1 serious and 9 minor findings, 4 rows OK, plus citation-file corrections. Counts by row: OK 4 / MINOR 9 / SERIOUS 1.**

- **Territory and form:** every row is jurisdiction 0812815, ADDS, inactive, NEEDS_REVIEW, LANDLORD_EDUCATION, and says "In Centennial" (or "Centennial's") in the body, not the title. No title names the place; no research or process words, rule numbers or row ids in any title or body (scanned again after the replacements).
- **Penalties matched to each chapter (the Broomfield and Westminster lessons):** Centennial's scheme differs from Broomfield's. 1-4-10(a) (fine up to $2,650, up to 364 days, or both) reaches only an ordinance "designed as a major offense"; 1-4-10(b) is a civil penalty up to $2,650 for a minor offense or civil infraction; 2-3-20 makes an offense major only where the code says so or allows imprisonment, and a minor offense "a civil matter and not a criminal violation". No row gives jail for a fine-only offense. Each chapter's own penalty was checked: 6-5-510, 6-6-310, 6-10-210, 6-9-90 (administrative only, no court penalty stated), 6-1-160 (points to 1-4-10 without a class: "for the courts" stands), 7-1-50(c) (Article 2 nuisances), 7-4-50, 7-5-50, 7-7-170, 10-1-20 with 10-4-60, 10-6-50, 10-8-130 and 10-12-40, 11-9-50, 18-13-30/40 with CPMC 106.3, LDC 12-15-201. The one misapplied chapter penalty is the weed row (serious finding 1).
- **Administrative citations:** 2-9-10 reaches only Articles 1 to 6 of chapter 7 (nuisances, portable toilets, storage pods, dumpsters, weeds), chapter 12 (the LDC) and chapter 18 (building regulations, which include the CPMC: 18-14-20's "Building Codes" lists it). The rows' sentence is scoped correctly and appears only where those rules are in the row; it is missing in the pet row for the LDC beekeeping rule (finding 5). It doesn't reach the animal article, smoking, noise, graffiti, snow, marijuana, short-term rentals or business registration, and no row says it does.
- **ADU row against C.R.S. 29-35-402 and 403:** complete: 402(16) (home rule city a municipality), (18)(b), (21)(a); 403(2)(a), (2)(b) with both exceptions, (2)(c), (3)(a)-(c) (including the cap at the main home's size), (3)(g). "Appears to be one" is the right wording (MPO membership isn't on disk).
- **Amending ordinance:** Ord. 2026-O-20's set-out 7-7-350(f)-(i) matches the code except where capitals mark a change; 7-7-340 isn't amended; its 7-7-10 also renames "Regulated pets" to "Regulated HOUSEHOLD pets" while 7-7-340(a)(1) keeps "regulated pets" (no effect on the row). The posted copy is the unsigned version, its certificate "APPROVED WITH AMENDMENTS, IF ANY", and it takes effect 30 days after publication (published December 2, 2026), so the row now says so (finding 5).
- **Definitions compared:** no row calls a local offense identical to a state one. The home-grow row's state paragraph (18-18-406(3)(a)(II)(A), (3)(b)) and the trash row's (38-12-505(1)(b)(IX), 503(10), 506) were reread and are accurate, including 506(3).
- **"For the courts" calls:** sound in the nuisance, weeds and trash rows (31-15-401(1)(c) against a home rule city), the smoking row (entryways of a building whose listed part is its common areas), the price gouging row (whether "housing" in 10-4-10 reaches rent; 10-4-20 is about a "commodity or necessity", whose definitions don't name housing), the ADU row and the business registration row. The STR row's notes leave the court penalty open, and the body states none: correct.

## FINDINGS

### 1. edu-weeds-centennial: SERIOUS (the nuisance chapter's mandatory minimum fines stated as the weed penalty, though that chapter's "nuisance" doesn't include weeds; collection and street tree rules shortened)

Source, 7-1-20: "Nuisance means any nuisance as identified or defined in Article 2 of this Chapter." "Applicable sections means those sections in the Code contained within Articles 1 through 6 of Chapter 7." 7-1-50(c): "Upon a finding of a nuisance and violation of any provision of this Chapter by any responsible party, the court shall impose fine ... (1) For a first finding ... not less than two hundred fifty dollars". 7-6-30(a) makes weeds "unlawful"; Article 6 (7-6-10 to 7-6-70) has no penalty section and never calls weeds a nuisance; 7-6-70: "The City may pursue the remedies set forth herein with or without also filing a complaint in the Municipal Court". 7-6-50(c)-(d): statement of costs to the owner of record, due in 30 days, interest, a recorded lien. 7-6-60: certification to the County Treasurer, "together with a ten-percent penalty for the cost of collection". 12-8-604(A): street trees "planted between the edge of pavement and private property lines shall be cared for by: 1. The adjacent property owner; or 2. A property owners' association, if" membership is mandatory and the covenants unambiguously include them.

The row tells landlords "Weeds are enforced as a nuisance: a court must impose at least $250 ...". The drafter's notes rest this on weeds being within "applicable sections"; but that term governs notice and demand (7-1-40) and administrative citations (2-9-10), while the minimum fines turn on "a finding of a nuisance", which 7-1-20 confines to Article 2. Weeds are in Article 6. A mandatory minimum stated as certain, from a section whose own definition doesn't reach the offense, is the "general penalty where a title has its own" pattern in reverse, and is rated serious. The replacement states what the text supports: no court penalty in the article, no jail (the offense isn't designated major and attaches no imprisonment, 2-3-20), the minor-offense civil penalty, and the minimums' reach as a question for the courts. The administrative citation sentence stays (2-9-10 lists Article 6).

Replace (edu-weeds-centennial, bodyText):
> assesses the whole cost plus 5 percent against the property; unpaid, it becomes a lien collected with the property taxes (sections 7-6-40(c), 7-6-50).

with:
> assesses the whole cost, including 5 percent for inspection and incidental costs, against the property. The bill goes to the owner of record and is due in 30 days, with interest after that; unpaid, it may be recorded as a lien and certified to the county treasurer for collection with the property taxes, plus a 10 percent collection penalty (sections 7-6-40(c), 7-6-50, 7-6-60).

Replace (edu-weeds-centennial, bodyText):
> The adjacent owner cares for trees in the street right-of-way next to the property (Centennial Land Development Code section 12-8-604(A)).

with:
> Street trees planted between the edge of the pavement and the property line are cared for by the adjacent owner, unless a property owners' association with mandatory membership, whose covenants clearly include them, does (Centennial Land Development Code section 12-8-604(A)).

Replace (edu-weeds-centennial, bodyText):
> Penalties. Weeds are enforced as a nuisance: a court must impose at least $250 for a first finding and $400 for a second within 12 months, up to $2,650 a count plus court costs (Centennial Municipal Code section 7-1-50(c)); a minor offense is a civil matter, not a criminal violation, with a civil penalty or fine of up to $2,650 plus costs, damages and expenses, and each day is a separate offense (Centennial Municipal Code sections 1-4-10(b), (c), 2-3-20).

with:
> Penalties. The weed article sets no court penalty of its own and doesn't mention jail; the city may cut and bill with or without also filing a complaint in municipal court (Centennial Municipal Code section 7-6-70). A violation the code doesn't make a major offense or punishable by jail isn't a major offense, and a minor offense is a civil matter, not a criminal violation, with a civil penalty or fine of up to $2,650 plus costs, damages and expenses, each day a separate offense (Centennial Municipal Code sections 1-4-10(b), (c), 2-3-20). The nuisance chapter's minimum fines ($250 for a first finding, $400 for a second within 12 months) apply on a finding of a nuisance, which that chapter defines as one listed in its nuisances article, and weeds aren't listed there, so whether those minimums apply to weeds is for the courts (sections 7-1-20, 7-1-50(c)).

Replace (edu-weeds-centennial, notes):
> Penalty via chapter 7 article 1 (7-6 is within 'applicable sections', 7-1-20).

with:
> Round 1 (checker, 2026-12-05): penalty corrected. 7-1-20 defines 'Nuisance means any nuisance as identified or defined in Article 2 of this Chapter'; 'applicable sections' (Articles 1 to 6) governs notice and demand (7-1-40) and administrative citations (2-9-10), but 7-1-50(c)'s minimums apply 'Upon a finding of a nuisance', so their reach to weeds (Article 6) is for the courts. Article 6 has no penalty section; 7-6-70 lets the city act 'with or without also filing a complaint in the Municipal Court'. 7-6-50(c)-(d) (statement to the owner of record, 30 days, interest, lien) and 7-6-60 (certification to the County Treasurer with 'a ten-percent penalty for the cost of collection') now stated; 12-8-604(A)(2)'s association alternative stated.

Citation rows: see finding 11.

### 2. edu-vehicles-parking-centennial: MINOR (wrong pinpoints for the street parking rules)

Source, 8-1-30(2): "Repeal and replace Section 110.5. Section 110.5 of the Model Traffic Code, concerning automated vehicle identification systems". 8-1-30(5): "Addition of a new Section 1214. The Model Traffic Code is amended by the addition of a new Section 1214, entitled "Parking restrictions"". The RV and trailer rule (48 hours, next to the registered owner's home, 24-hour break, no sleeping), the inoperable vehicle ban, the commercial vehicle and semitrailer limits and the 14-day rule are 1214(2) to (6), read whole; the row's text about them is accurate, only the section numbers are wrong. The rest checks out: 7-2-40 (visibility, side or rear yard behind a solid fence, tarps and covers), 12-5-401(B)(1), 12-5-403(B)-(C), the permit district term ("shall immediately expire once the owner, lessor or operator of the vehicle no longer resides within the District"), 2-3-20's traffic infraction.

Replace (edu-vehicles-parking-centennial, bodyText):
> (section 8-1-30(2)).

with:
> (Model Traffic Code section 1214(2), added by Centennial Municipal Code section 8-1-30(5)).

Replace (edu-vehicles-parking-centennial, bodyText):
> (section 8-1-30(6)).

with:
> (section 1214(6)).

Replace (edu-vehicles-parking-centennial, bodyText):
> (section 8-1-30(3) to (5)).

with:
> (section 1214(3) to (5)).

Replace (edu-vehicles-parking-centennial, notes):
> 8-1-30(2) also has a 4-hour loading exception (not stated).

with:
> Round 1 (checker, 2026-12-05): the street parking rules are Model Traffic Code section 1214 ('Parking restrictions'), added by 8-1-30(5); 8-1-30(2) replaces section 110.5 (automated vehicle identification), so the body's pinpoints are corrected to 1214(2) to (6). 1214(2)(b) also has a 4-hour emergency exception (not stated).

Replace (citations-local-CO.csv, `edu-vehicles-parking-centennial` § 8-1-30 line, citation):
> Centennial Municipal Code § 8-1-30(2)-(6) (Model Traffic Code amendments: RVs, trailers, inoperable and commercial vehicles, 14-day limit)

with:
> Centennial Municipal Code § 8-1-30(5) (Model Traffic Code section 1214(2)-(6) added: RVs, trailers, inoperable and commercial vehicles, 14-day limit)

### 3. edu-nuisance-centennial: MINOR (third-finding minimum left vague though the code states it; pods and dumpsters stated without their exceptions or their own penalty)

Source, 7-1-50(c)(3), at the top of the right column of PDF p. 526 (the column text loses it): "For a third and each subsequent violation for the same nuisance by a responsible party in a twelve-month period, an amount not less than five hundred dollars ($500.00) nor more than the maximum fine amount authorized in Section 1-4-10 of this Code for each count, plus court costs". 7-4-40(a)(2) and 7-5-40(a)(2): for work without a building permit, no more than seven consecutive days "unless it is located behind the principal building and screened from view from the public right-of-way in which case [it] may be located on the property for one (1) year"; 7-5-40(a)(3): a dumpster on "property used for a multi-family residential use for the ongoing and permanent use of the residents for daily trash and solid waste disposal". 7-4-50 and 7-5-50: a minor offense, fine up to the 1-4-10 maximum. Pods and dumpsters are Articles 4 and 5, not Article 2 nuisances, so the row's nuisance fines don't cover them; and a landlord of an apartment property reading the row as written would think the residents' dumpster unlawful. The rest checks out: 7-1-140 as quoted, 7-1-20's owner definition ("may include: (1) a tenant or lessee ... by written lease or other agreement"), 7-1-40(a)(1) (72 hours) and (a)(3)-(4) (seven days; personal service, certified mail or posting; (e) a mailed copy to the owner), 7-1-60, 7-1-70(a), 2-3-720(d), 7-2-20 to 7-2-90, 10-12-20 to 10-12-50, 10-8-120(c), 10-8-130, 31-15-401(1)(c).

Replace (edu-nuisance-centennial, bodyText):
> within 12 months and more after that,

with:
> within 12 months and $500 for a third or later finding within 12 months,

Replace (edu-nuisance-centennial, bodyText):
> A storage container (pod) or dumpster needs a building permit or is limited to seven days for other work (sections 7-4-40, 7-5-40).

with:
> On residential property, a storage container (pod) or dumpster is allowed only for work under a building permit (removed within seven days after the work or permit ends) or for other work for up to seven days, or a year if it is behind the main building and screened from the street; a dumpster kept for the residents' daily trash at a multifamily property is also allowed. A violation is a minor offense with a fine of up to $2,650 (sections 7-4-40, 7-4-50, 7-5-40, 7-5-50).

Replace (edu-nuisance-centennial, notes):
> Third-finding minimum not stated in the body ('more after that'); read in 7-1-50(c)(3) (the text breaks at the column).

with:
> Round 1 (checker, 2026-12-05): 7-1-50(c)(3)'s third-finding minimum, 'not less than five hundred dollars ($500.00)' (top of the right column, PDF p. 526), now stated; the pod and dumpster exceptions (7-4-40(a)(2), 7-5-40(a)(3)) and those articles' own minor-offense penalties (7-4-50, 7-5-50) stated.

### 4. edu-property-maintenance-code-centennial: MINOR ("not the inside of homes" is too broad)

Source, CPMC 304.1: "Every exterior and interior flight of stairs having more than four risers shall have a handrail on one side of the stair and every open portion of a stair, landing, balcony, porch, deck, ramp or other walking surface that is more than 30 inches ... above the floor or grade below shall have guards." 102.2 (no shutting off required services) also applies inside an occupied dwelling, and the row itself lists it. The rest checks out against the CPMC text: 101.2, 102.2, 104.3, 106.3 to 106.5, 107.5 (lease under an order only with a true copy to the lessee and a notarized acceptance to the code official), 108.5, 301.2 as quoted, 302 to 304 (address numbers 4 inches), 18-13-10 to 18-13-40, 18-14-20 (the CPMC is one of the "Building Codes", so 18-14-30 and 18-14-50 reach it).

Replace (edu-property-maintenance-code-centennial, bodyText):
> It covers the outside of buildings and the property, not the inside of homes:

with:
> It deals mainly with the outside of buildings and the property; inside homes it reaches stair handrails and guards and the rule against shutting off required services:

Replace (edu-property-maintenance-code-centennial, notes):
> Its chapters are 1 (administration) and 3 (exterior) only;

with:
> Its chapters are 1 (administration) and 3 (exterior) only, though 304.1 reaches 'Every exterior and interior flight of stairs having more than four risers' (round 1, checker 2026-12-05: body corrected);

### 5. edu-pet-limits-centennial: MINOR (the ordinance's change stated without its effective date or its narrowing of the neighbor notice; the beekeeping rules' penalty and administrative citation missing)

Source, Ord. 2026-O-20 § 13 (7-7-350(f), (g)): notice to "all CITY property owners contiguous to the applicant's property"; "Animal Services SHALL PERFORM AN INITIAL INSPECTION OF THE PREMISES FOR WHICH THE PERMIT WILL BE MAINTAINED PRIOR TO THE ISSUANCE OF THE PET FANCIER'S PERMIT"; § 25: effective "thirty (30) days after publication following final passage"; the Legal Notices page: passed on second reading December 1, published December 2, 2026. LDC 12-15-201(A): LDC violations by an owner or tenant are minor offenses; 2-9-10 lists chapter 12. The row's bee bullet points to the LDC, but its penalty paragraph covers only the animal article (7-7-170). The rest checks out: 7-7-340(a)-(c), 7-7-350(a), (f), (g), 7-7-30(a), 7-7-320(a), 7-7-170(c), (d), (i), 12-3-603(E)(4).

Replace (edu-pet-limits-centennial, bodyText):
> An ordinance passed December 1, 2026 (No. 2026-O-20) adds an inspection before the permit is issued.

with:
> An ordinance passed December 1, 2026 (No. 2026-O-20), in effect 30 days after its publication, adds an inspection of the premises before the permit is issued and limits the notice to contiguous owners within the city.

Replace (edu-pet-limits-centennial, bodyText):
> a minor offense is a civil matter, not a criminal violation, and each day is a separate offense (sections 2-3-20, 1-4-10(c)).

with:
> a minor offense is a civil matter, not a criminal violation, and each day is a separate offense (sections 2-3-20, 1-4-10(c)). A violation of the land development code's beekeeping rules is also a minor offense, and may instead bring an administrative citation, after a notice and demand giving at least seven days to comply: $150, then $300, then $500 for the same violation within 12 months (Centennial Land Development Code section 12-15-201(A); Centennial Municipal Code sections 2-9-10, 2-9-30, 2-9-110).

Replace (edu-pet-limits-centennial, notes):
> its posted copy has blank adoption dates.

with:
> its posted copy has blank adoption dates. Round 1 (checker, 2026-12-05): the set-out 7-7-350(f)-(i) compared word by word with the code: every change is in capitals (CITY contiguous owners; the initial inspection; 'two (2) OR MORE'; 'keeping OF'; 'REGULATED pets'); the posted copy's certificate reads 'APPROVED WITH AMENDMENTS, IF ANY', so the adopted text may differ (recheck when codified). Bee penalty (LDC 12-15-201(A); 2-9-10 lists chapter 12) added.

Citation rows: see finding 11.

### 6. edu-home-grow-centennial: MINOR (a maximum the code states left out on a misread cross-reference; natural medicine's exterior rule missing)

Source, 6-5-510(a)(2) (layout text, PDF p. 478): "such fine shall be not less than five hundred dollars ($500.00) and not more than the general penalty for violation provided by Section 1- / 4-10 of this Code"; the drafter read the line break as a stale "Section 14-10". (b): each day a separate offense. 6-10-120: unlawful to grow natural medicine "in such a manner as to be perceptible from the exterior of the private property" by sight or smell. The drafter's open items are settled: 6-5-530 ("a violation of this Article is declared to be a public nuisance that may be abated as provided in Chapter 7, Article 1") and 6-5-540 (most stringent law applies) are the right sections. The rest checks out: 6-5-210(b) as quoted, (e)-(i), 6-5-220, 6-5-230, 6-6-220(4), 6-10-110(a)-(e), 6-10-210, 6-10-230, and the state paragraph against 18-18-406(3)(a)(II)(A) and (3)(b)(II).

Replace (edu-home-grow-centennial, bodyText):
> and other violations at least $500 (Centennial Municipal Code section 6-5-510(a));

with:
> and other violations at least $500 and up to $2,650, each day a separate offense (Centennial Municipal Code sections 6-5-510(a), (b), 1-4-10);

Replace (edu-home-grow-centennial, bodyText):
> (Centennial Municipal Code section 6-10-110).

with:
> (Centennial Municipal Code section 6-10-110), and growing it may not be perceptible from outside the property by sight or smell (section 6-10-120).

Replace (edu-home-grow-centennial, notes):
> 6-5-510(a)(2) caps the 'other violation' fine by reference to 'Section 14-10' (stale; 1-4-10 intended), so no maximum is stated.

with:
> 6-5-510(a)(2) caps the 'other violation' fine at 'the general penalty for violation provided by Section 1-4-10' (the layout text breaks it as '1-' / '4-10'; round 1, checker 2026-12-05: not a stale reference; the fine-only maximum of $2,650 now stated).

Replace (edu-home-grow-centennial, notes):
> Nuisance section number 6-5-530 and most-stringent 6-5-540 from the summary reading; check in round 1.

with:
> 6-5-530 (a violation is a public nuisance abated under chapter 7, article 1) and 6-5-540 (the most stringent law applies) read whole in round 1 (checker, 2026-12-05); 6-10-120 (natural medicine exterior impacts) added.

Citation rows: see finding 11.

### 7. edu-short-term-rental-centennial: MINOR (an unclear sentence about the owner; the parking requirement is a minimum shown on a plan)

Source, 6-9-30(d): "no person shall exercise any of the privileges granted under any license other than that which he holds." 6-9-50(2)a: a scale plan identifying "the minimum of two (2) off-street parking spaces". The sentence "and neither can you while it is under a long-term lease, unless the license is in your name" reads as if the lease, not the license, were the bar, and doesn't say why a tenant can't operate under the owner's license; 6-9-30(d) does. The rest checks out: the definition in 6-9-20 (less than 30 days; hotels, motels and bed and breakfasts excluded), the owner-only applicant and licensee, 6-9-30(d), (f), (g), 6-9-50, 6-9-70(1)-(15), including (15)d on guests' offenses, 6-9-80(a) as quoted, 6-9-90 ($150, $300, $500; 5 percent a month; suspension up to six months; revocation), 6-9-100 (20 days), LDC 12-3-603(H)(2)(e).

Replace (edu-short-term-rental-centennial, bodyText):
> A tenant can't get one, so a tenant can't lawfully rent your home out for less than 30 days, and neither can you while it is under a long-term lease, unless the license is in your name.

with:
> A tenant can't get one, and no one may use a license other than their own (section 6-9-30(d)), so a tenant can't lawfully rent your home out for less than 30 days, even with your permission.

Replace (edu-short-term-rental-centennial, bodyText):
> **What the application needs.** Two off-street parking spaces,

with:
> **What the application needs.** A site plan showing at least two off-street parking spaces,

Replace (edu-short-term-rental-centennial, notes):
> Parent no-sublet-assign is a lease clause; no flag.

with:
> Round 1 (checker, 2026-12-05): the tenant sentence restated from 6-9-30(d) ('no person shall exercise any of the privileges granted under any license other than that which he holds'); 6-9-50(2)a 'minimum of two (2) off-street parking spaces' on the scale plan. Parent no-sublet-assign is a lease clause; no flag.

### 8. edu-lodging-tax-centennial: MINOR (the marketplace exemption stated more broadly than the code)

Source, 6-9-50(7)a: "licensees who operate as marketplace sellers by providing lodging in the form of short-term rentals solely through one (1) or more hosting platform(s) that meet the requirements of a marketplace facilitator may be exempt from this requirement". The rest checks out: 4-1-30's Lodging Services definition (including an apartment, single family residence, condominium and "any portion of a dwelling unit", less than thirty consecutive days), 4-1-200 (2.5 percent), 4-1-210(5) and 4-1-40(a) as quoted, (d).

Replace (edu-lodging-tax-centennial, bodyText):
> its license requires a sales tax license unless a marketplace facilitator collects the tax (section 6-9-50).

with:
> its license requires a city sales tax license, though an owner who rents only through booking platforms that act as marketplace facilitators may be exempt (section 6-9-50(7)).

Replace (edu-lodging-tax-centennial, notes):
> 'Marketplace' exemption from 6-9-50 stated in our words.

with:
> 'Marketplace' exemption from 6-9-50(7)a stated in our words (round 1, checker 2026-12-05: 'may be exempt', and only for sales 'solely through' qualifying hosting platforms).

Citation rows: see finding 11.

### 9. edu-emergency-price-gouging-centennial: MINOR (the cost carve-out stated too broadly)

Source, 10-4-10 (Overcharging): the presumption "shall not include increases in costs to the supplier directly attributable to higher costs of materials, supplies and labor costs resulting from the emergency". "Increases in the supplier's own costs" drops both limits. The rest checks out: 10-4-20 as quoted, the recovery period (up to six months after termination unless the council extends it), 10-4-30, 10-4-50, 10-4-60, 10-1-20, and the state statutes 6-1-730 and 6-1-735.

Replace (edu-emergency-price-gouging-centennial, bodyText):
> but increases in the supplier's own costs aren't counted (section 10-4-10).

with:
> but increases in the supplier's costs of materials, supplies and labor caused by the emergency aren't counted (section 10-4-10).

### 10. edu-trash-containers-centennial: MINOR (a statement of fact the code doesn't support)

"Each property arranges its own collection" goes beyond the code, which only lacks a city service, hauler licensing or fee (the drafter's search record); collection may be by an association or a district. The rest checks out: 12-3-608(A), (B) as quoted, 7-2-60(c)(4)b ("by the owner or lawful tenant ... not on a sidewalk or pedestrian way and does not exceed twenty-four (24) hours"), 12-3-603(H)(6), 12-15-201(A), 7-1-50(c) with 7-2-10 (7-2-60 is an Article 2 nuisance, so the minimums apply here), and the reread state paragraph (38-12-505(1)(b)(IX), 503(10), 506(1)-(3)).

Replace (edu-trash-containers-centennial, bodyText):
> Centennial doesn't run a city trash service; each property arranges its own collection.

with:
> Centennial's code doesn't set up a city trash service or a trash fee.

### 11. Citation file (MINOR)

The § 7-1-50(c) line for the weed row needs its reach stated:

Replace (citations-local-CO.csv, `edu-weeds-centennial` § 7-1-50(c) line, notes):
> Read 2026-12-05.

with:
> Read 2026-12-05. Minimums apply on a finding of a nuisance, which 7-1-20 confines to Article 2; their reach to weeds is for the courts (round 1).

New rows:

```
edu-weeds-centennial,LANDLORD_EDUCATION,0812815,"Centennial Municipal Code §§ 7-6-60, 7-6-70 (certification to the County Treasurer; alternative enforcement)",READ,NEEDS_REVIEW,,2026-12-05,,"Read whole 2026-12-05 (round 1; Ord. 2007-O-27). Ten-percent collection penalty; a court complaint is optional."
edu-weeds-centennial,LANDLORD_EDUCATION,0812815,Centennial Municipal Code § 7-1-20 (definitions: nuisance; applicable sections; owner),READ,NEEDS_REVIEW,,2026-12-05,,"Read whole 2026-12-05 (round 1; Ord. 2018-O-18). Nuisance means one identified or defined in Article 2."
edu-weeds-centennial,LANDLORD_EDUCATION,0812815,"Centennial Municipal Code §§ 1-4-10, 2-3-20 (general penalty; offense classes)",READ,NEEDS_REVIEW,,2026-12-05,,"Read whole 2026-12-05 (round 1; Ord. 2021-O-01)."
edu-pet-limits-centennial,LANDLORD_EDUCATION,0812815,Centennial Land Development Code § 12-15-201 (violations; minor offenses),READ,NEEDS_REVIEW,,2026-12-05,,"Read whole 2026-12-05 (round 1; Ord. 2021-O-13) (p1238). Applied to the beekeeping rules in 12-3-603(E)(4)."
edu-pet-limits-centennial,LANDLORD_EDUCATION,0812815,"Centennial Municipal Code §§ 2-9-10, 2-9-30, 2-9-110 (administrative citations)",READ,NEEDS_REVIEW,,2026-12-05,,"Read whole 2026-12-05 (round 1; Ord. 2018-O-18). 2-9-10 lists chapter 12; not the animal article."
edu-home-grow-centennial,LANDLORD_EDUCATION,0812815,Centennial Municipal Code § 1-4-10 (general penalty),READ,NEEDS_REVIEW,,2026-12-05,,"Read whole 2026-12-05 (round 1; Ord. 2021-O-01). The cap in 6-5-510(a)(2)."
edu-lodging-tax-centennial,LANDLORD_EDUCATION,0812815,Centennial Municipal Code § 6-9-50(7) (sales tax license; marketplace sellers),READ,NEEDS_REVIEW,,2026-12-05,,"Read 2026-12-05 (round 1; Ord. 2021-O-14). Marketplace sellers renting solely through qualifying hosting platforms may be exempt."
```

(The PDF page cited for 12-15-201 follows the existing line's "(p1238)"; the layout text has it on PDF p. 1238.)

## OK rows (text checked; no change)

### edu-sidewalk-snow-centennial
11-9-30 as quoted; 11-9-20's definitions (printed on the 11-8-40 page): residential use is single-family, single-family attached, single-family cluster or manufactured home dwelling units and "does not include multifamily or live-work units"; the responsible party is "the owner, occupant, or tenant". 11-9-40 (the map doesn't control) and 11-9-50 ((a) a nuisance; (b) a minor offense "Notwithstanding any provision in this Code to the contrary"; (c) $200/$300/$400) check out.

### edu-smoking-public-places-centennial
10-6-10 (smoking includes marijuana and ESDs; entryway, 25-foot radius), 10-6-20(a)(16) and 10-6-50(a) as quoted ("multipleunit" as printed), (a)(20), (31), 10-6-30(1), 10-6-40, 10-6-50(c) ($200/$300/$500 within a calendar year, each day separate), 10-1-20.

### edu-accessory-dwelling-centennial
12-3-603(G) and (H)(2), (4)-(6), (8) read whole (PDF pp. 816-819): one ADU per lot with one single-family detached dwelling, PUDs, permanent structure, no subdivision or separate sale, 50 percent of the footprint or the whole attic or basement, setbacks and coverage, 17 feet detached, three of seven design elements, separate entrance, parking by Table 12-5-202A, trash and recycling, registration for a non-resident owner (a corporation or trust through a majority holder), annual renewal by certified mail, the three violations. The state paragraph is complete against 29-35-402 and 403 (see above); 12-15-201 and 2-9 apply.

### edu-business-registration-centennial
6-1-20 (Business; Location), 6-1-30(a)-(c) as quoted, 6-1-60, 6-1-160. The fixed-location exception and the sales tax license exception are stated; "which applies here is for the courts" is right, since 6-1-160 points to 1-4-10 without naming a class and 2-3-20 defines neither class by that reference alone.

## For round 2
- Apply findings 1 to 11. Then re-read the weed row's new penalty paragraph against 7-1-20, 7-1-50(c), 7-6-70, 1-4-10 and 2-3-20, and confirm the vehicle row's pinpoints against 8-1-30(5).
- Leads not checked here (on disk, nothing more): ordinances 2026-O-14 to 2026-O-16 (not on the Legal Notices page); the adopted text of Ord. 2026-O-20 (the posted copy is unsigned); the right-of-way regulations adopted by reference in chapter 11, article 6 (the drafter's lead for a sidewalk repair duty).
