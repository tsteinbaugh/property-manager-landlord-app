# Independent check, round 2 (SOP rule 80): 23 Arvada rows, 2026-12-04

Checker: a fresh agent that drafted none of the rows and didn't run round 1. Read only: no CSV edits, nothing fetched. Sources, all from disk:
- Arvada City Code, Municode publication PDF (Supp. No. 67, through Ord. No. 4932), `~/local-corpus-build/CO/arvada/code-2026-12-03/`: the joined column copy `derived/columns-joined.txt`, printed section by section through a scratch section printer limited to pages 250 and up (`python3 -I`). Read whole: 1-5; 14-3 "Owner", 14-7, 14-42, 14-92, 14-93, 14-123, 14-126; 18-2 "Contractor", 18-39, 18-71, 18-74(a)(5), 18-455, 18-463, 18-467 (Weed, Inoperable motor vehicle), 18-468, 18-471, 18-472, 18-473, 18-476, 18-477, 18-478, 18-481, 18-482, 18-486, 18-487; 38-91, 38-122 to 38-125, 38-161, 38-192 to 38-195, 38-211 to 38-214, 38-281 to 38-283, 38-285, 38-302, 38-303 (Public place), 38-306, 38-307; 42-31, 42-41, 42-98; 53-62, 53-63, 53-73; 54-151, 54-156, 54-161, 54-170, 54-173 to 54-175, 54-177; 62-1-104, 62-1.3-501, 62-13-136, 62-18-406 ((b), (c), (g), the last read on pp. 837-839); 90-3, 90-5, 90-31, 90-33 to 90-36, 90-51(b); 94-11 to 94-15, 94-31 to 94-38; 98-61 (Business; Engaged in business in the city), 98-63, 98-69, 98-76, 98-93, 98-244 to 98-247, 98-281; 102-32 (User), 102-39 to 102-41, 102-74, 102-76, 102-106, 102-405 to 102-410. LDC: 3-1-5-3 (D, E, G, H, M, R.7, S, U), 5-1-5-2 (all), 10-1-2-3, 10-1-3-2, 11-3-3-1 (Boarding, Lodging, or Rooming House; Guest House).
- Table 5-1-5-2 checked on the rendered page image of p. 1760 (`pdftoppm -r 110`): "6,000 sf. or less 600 sf."; "Greater than 6,000 sf. and up to 12,499 sf. 850 sf."; "12,500 sf. to 1 acre 1,000 sf."; "Greater than 1 acre 1,200 sf." (Ord. No. 4905, § 61, 8-19-2025). The joined text splits the column (850 in the left column, 600/1,000/1,200 in the right), but the image matches the row's figures exactly.
- 2026 C.R.S. (`~/local-corpus-build/CO/_state/statutes/`): 12-115-116(2), (4); 12-155-118(2); 18-18-406(3)(a), (b); 25-1.5-106(8.5)(a.5); 25-7-106.3; 25-7-405.5; 25-7-407(8), (9); 25-14-204(1)(p), (ff); 25-14-207(2)(a); 29-20-111; 29-35-402(18), (21); 29-35-403; 31-15-401(1)(c), (d). 2024 IPMC 601.2, 602.2, 602.3, 602.5 (`_model-codes-2026-12-02/chrome/`).
- Round 1's report (`check-arvada-2026-12-04-r1.md`); the decision log's "Arvada: whole-code check", "Arvada: rows drafted", "Arvada: round 1", the Englewood and Thornton rounds and "Pattern check pending: trash service and the lease" (with its "Done" line); the 88 Arvada citation rows in `citations-local-CO.csv`.
- An automated pass of every double-quoted passage in the 23 bodies against the joined and column copies, the C.R.S. files and the IPMC copy: all match except the three the drafter flagged as crossing a page header (18-471's 302.3.3.1, 90-32, 38-282(a)), each confirmed in pieces in the column text, and one false hit from quote pairing in the pet row (14-3's "who harbors such animal or allows such animal to remain about his premises", which matches).

**Result: 1 serious and 5 minor findings in 6 rows (11 text replacements in rows, 2 citation-note replacements, 3 citation rows added); 17 rows OK (`edu-short-term-rental-arvada`, `edu-property-maintenance-code-arvada`, `edu-indoor-heat-arvada`, `edu-lead-service-lines-arvada`, `edu-home-marijuana-grow-arvada`, `edu-accessory-dwelling-arvada`, `edu-fireworks-social-host-arvada`, `edu-sidewalk-snow-arvada`, `edu-trash-removal-arvada`, `edu-weeds-arvada`, `edu-private-property-towing-arvada`, `edu-solid-fuel-high-pollution-days-arvada`, `edu-smoking-public-places-arvada`, `edu-boarding-rooming-house-arvada`, `edu-nuisance-arvada`, `edu-sidewalk-repair-arvada`, `edu-business-license-arvada`).**

- **Round 1's fixes** (28 replacements in 10 rows, 2 citation notes, 41 citation rows) are all in the rows and the citation file as written, and each matches its section:
  - Water and sewer: trash is out of the title, and the lease sentence now points to the trash row; the two rows agree, and both match the 2026-12-04 trash pattern fix.
  - Sidewalk repair: the penalty paragraph matches 94-38 (fine only, failure to obey a notice within its time, each day) and 94-36(b)(5) ("may seek a lien"); the $100 cap is stated as for the courts.
  - Lodging tax: the list matches 98-243 and 98-66(1)e item for item; "before the 20th" matches 98-247(b).
  - ADU: Table 5-1-5-2's figures match the page image (above). The 5-1-5-2.H.1.c sentence matches ("should", four of seven features) against 29-35-402(18)(a); it describes the detached (Type A) rule, and H.2 applies the same standards to a Type B unit's exterior changes, which the sentence doesn't need for its point.
  - Fireworks: 24-33.5-2002(5), 2007(1), 2010 and 18-1.3-503(1.5) as round 1 read them; 62-1-104(b)(1)(ii)b) and 62-1.3-501(a) give the petty offense $300 and 10 days.
  - Towing: 62-1-104(b)(2.5) matches; the 1-5(a) sentence states a doubt only courts could settle, with a cautious course.
  - Vehicles: "disrepair" and 54-173(d), (e) match. But the penalty paragraph left in place gives the wrong penalty for most of the chapter 54 rules (serious finding 1).
  - Woodburning: 25-7-407(9) is quoted correctly.
  - Contractor licensing: the section labels hold. The "owner" definition is the last sentence of 18-71(a)(2) ("For the purposes of this section, 'owner' includes individual owners noted on the property title, shareholders of a corporation, or trustees or beneficiaries of a trust"), and the row cites it as "section 18-71(a)(1), (2)". The owner-occupant exemption is 18-71(a)(1), cited the same way. "Contractor" is defined in 18-2, as the row says ("for a fee or value received"), and 18-39(a)(2) is quoted correctly. Round 1's "18-2" labels for the two definitions were only in its report's quote check; the row never used them. The Class H sentence matches 18-74(a)(5) ("limited to the building of a single-family residence or accessory dwelling unit (ADU) to be owned and occupied by the licensee"). One new point: the row leaves open work that state licensing law settles, as Englewood's round 2 found for its row (finding 3).
  - Smoking notes: the 38-302 correction matches.
  - Citation rows: the 41 added rows are present. I spot-read their wording against 1-5, 18-463 ("106.4" as printed), ch. 62, 38-142, 54-161, 62-1-104(b)(2.5), 10-1-2-1 to 10-1-3-4, 18-74(a)(5), and the round 1 C.R.S. reads.
- **Quotes** match everywhere (above).
- **No title names the jurisdiction.** No title or bodyText has research or team notes, process words, rule numbers or row ids.
- **No row says local law overrides state law.** The ADU row says the state law controls where it applies. The smoking row says the state common-area ban stands whatever the city's reach. The trash and water rows carry the pattern-fix wording. The marijuana row keeps the state's 12-plant limit, with the 24-plant exception's reach left to the courts.
- **Penalties** matched to each chapter's own section again: 1-5; 14-7(a); 18-39(b) (each day); 18-463; 38-125; 38-285 ($25-$500, fine only); 38-307(h) ("infraction", minimums); 42-41 (each day after notice); 53-73(a); 62-13-136(e); 62-18-406(g) ("A violation of this section is a petty offense"); 90-5; 94-38; 98-93(d) (each 24 hours); 102-409, 102-410 (civil); 3-1-5-3.U; LDC 10-1-2-3 (misdemeanor after notice, 180 days). 62-1.3-501(a)'s municipal offense maximum is "364 days imprisonment; not more than a $2,650.00 fine; or both", so the shared paragraph and the fireworks row read it correctly. One mismatch: 54-177 (finding 1).
- **City rules against the state rule on the same subject** (beyond round 1's list):
  - Weeds: 38-211 rests the weed process on C.R.S. 31-15-401(1)(d) (cost plus five percent, lien, county treasurer with ten percent), and 38-212 and 38-213 match it. 401(1)(c)'s two-party notice is for a tenant's nuisance generally, so its absence from the weed row isn't a finding.
  - Snow: no state rule; 94-12 to 94-15 mirror 401(1)(d)'s method.
  - Heat: the 2024 IPMC 602.2, 602.3 (both exceptions) and 602.5 match the row.
  - Marijuana: 18-18-406(3)(b)(II)(A) (the under-21 rule) matches. 25-1.5-106(8.5)(a.5)(I)'s three conditions are summarized; (C), notice where the locality requires it, is omitted, but that doesn't change the cautious 12.
  - Boarding house: 29-20-111(3) is quoted correctly ("based on familial relationship"), and the row's "for the courts" stands.
  - Contracting: the state's electrical and plumbing owner exemptions exclude rentals (finding 3).
- **Notes:** every row still ends "independent check pending (at most 3 rounds)". That is the standing line, kept the same way in the VERIFIED rows of other places, so it isn't stale.

## FINDINGS

### edu-vehicles-parking-arvada: SERIOUS (the penalty paragraph puts the large-vehicle and vehicle-for-sale rules under the jail-capable general penalty; 54-177 makes every rule in that division a fine-only noncriminal traffic offense, private property included; the Land Development Code's parking lot rule has its own penalty)

Source, A.C.C. 54-177: "(a) It shall be unlawful for any person to violate any of the provisions of this division, and any such violation shall be punishable by a fine not to exceed the limits established in section 1-5 of this Code. (b) Every day any violation of this division is committed or permitted to continue shall constitute a separate offense punishable as set forth herein. (c) A violation of any provision of this division shall constitute a noncriminal traffic offense." The division runs from 54-170 to 54-177. It includes 54-173 (large vehicles "within any residential district", not only on streets) and 54-175(c) (an owner who allows vehicles owned by others to be parked "on such property" for sale).

Source, LDC 10-1-2-3: "A person shall be guilty of a misdemeanor upon conviction in any case where a violation of this LDC exists, after notice of violation ... has been properly served, and such person fails to comply with such notice", punishable "by a fine not to exceed the limits established in Section 1-5 ... or by imprisonment for not more than 180 days, or by both".

The row's penalty paragraph opens "A violation is punished under the general penalty: ... up to 364 days in jail, or both". It then carves out only "The street parking rules". The large-vehicle rule and the cars-for-sale rule reach a driveway or yard, so a landlord reads them as carrying the general penalty, jail included. That is the same error round 1 rated serious for sidewalk repair. The LDC 4-5-4-1 parking lot rules are LDC violations. Those become a misdemeanor only after an unheeded notice, with at most 180 days, and the row doesn't say so.

Replace:
> Penalties. A violation is punished under the general penalty:
with:
> Penalties. A violation of the property maintenance code's vehicle rules is punished under the general penalty:

Replace:
> The street parking rules are noncriminal traffic offenses, punished by a fine within the general penalty's limit, each day a separate offense (section 54-177); whether the city's $100 cap for fine-only offenses applies to them is for the courts.
with:
> The large vehicle, recreational vehicle and vehicle-for-sale rules, on private property as well as on the street, are instead noncriminal traffic offenses punishable by a fine only, within the general penalty's limit, with no jail term, each day a separate offense (sections 54-173 to 54-175, 54-177); whether the city's $100 cap for fine-only offenses applies to them is for the courts. A violation of the Land Development Code's parking lot rules becomes a misdemeanor only if a notice of violation is served and not complied with, punishable by a fine within the general penalty's limit, up to 180 days in jail, or both (Land Development Code sections 10-1-2-3, 10-1-3-2).

Replace:
> (2) 54-177's 'fine not to exceed
with:
> (2) round 2: 54-177 covers the whole division (54-173 to 54-175 on private property too), fine only, noncriminal traffic offense; the general penalty paragraph limited to the IPMC rules, and LDC 4-5-4-1 stated under LDC 10-1-2-3 (misdemeanor after notice, 180 days); 54-177's 'fine not to exceed

In `citations-local-CO.csv`, add:
> edu-vehicles-parking-arvada,LANDLORD_EDUCATION,0803455,Arvada Land Development Code §§ 10-1-2-1 to 10-1-3-4 (enforcement),READ,NEEDS_REVIEW,,2026-12-04,,"Read whole 2026-12-04 (round 2). Violations incl. use in contravention of the LDC, each day after notice separate (10-1-2-1); remedies (10-1-2-2); misdemeanor after notice, fine within 1-5, up to 180 days (10-1-2-3); written notice to owner, agent or occupant (10-1-3-2)."

### edu-water-sewer-owner-liable-arvada: MINOR (102-76 says the city isn't liable for damage to private piping, not that the user answers for leak damage)

Source, A.C.C. 102-76: "The maintenance and protection of privately owned piping, including service line and fittings, ... are the sole responsibility of the user, except as otherwise set forth below. The city is not responsible or liable for damage from any cause whatsoever to such piping, fixtures, appurtenances and water-using appliances". 102-76(10): where the city does work on a service line "and any such work or expense is the responsibility by either the user or the owner, the city is authorized to recover the actual cost of such work or expense as provided in section 102-41."

"The user is responsible for damage from leaks in it" makes a liability rule the section doesn't contain. The section disclaims the city's liability. The cost-recovery sentence in (10), which ties service line work to the lien in 102-41, is the part a landlord needs.

Replace:
> is the user's to maintain, and the user is responsible for damage from leaks in it (section 102-76).
with:
> is the user's to maintain, and the city isn't liable for damage to it from any cause; if the city does work on a service line that is the user's or the owner's responsibility, it may recover the cost as it recovers other charges, lien included (sections 102-76, 102-41).

In `citations-local-CO.csv`, in `notes`, replace:
> user maintains private piping and answers for leak damage (102-76)
with:
> user maintains private piping, the city not liable for damage to it, and the city's cost of service line work that is the user's or owner's responsibility recoverable under 102-41 (102-76, round 2 correction)

### edu-contractor-license-arvada: MINOR (state electrical and plumbing licensing reaches rentals, which the row leaves open; the doubt is stated for both exemptions though the first is plainly for an owner-occupant)

Source, C.R.S. 12-115-116(2): no license is required for "electrical work on his or her own property or residence ...; if, however, the property or residence ... is rental property that is occupied or is to be occupied by tenants for lodging, either transient or permanent, ... the owner shall be responsible for, and the property shall be subject to, all of the provisions of this article 115 pertaining to inspection and licensing, unless specifically exempted therein." (4): such property "is subject to all the provisions of this article 115 pertaining to inspection and licensing; except that the maintenance or repair of existing property specified in this subsection (4) is not subject to this article 115." C.R.S. 12-155-118(2): the same rental exception to the own-property plumbing exemption, "the owner is responsible for and the property is subject to the provisions of this article 155 pertaining to licensing, unless specifically exempted therein."

Source, A.C.C. 18-71(a)(1): "an owner/occupant shall not be required to apply for a contractor's license to perform work at the owner's home"; (a)(2): "Owners of single-family homes, duplexes, and townhomes ... shall not be required to apply for a contractor's license to install fencing, decks or retaining walls or to perform re-roofing, siding, window replacement work at the owner's home."

State law already settles the electrical and plumbing part of the row's open question against an owner working on a tenant-occupied rental. This is the same point Englewood's round 2 added. The row's "for the courts" sentence also covers both exemptions. (a)(1) is written for an "owner/occupant", which a non-resident owner isn't (the notes say so: "'owner/occupant' in (1) is clear"). Only (a)(2)'s "at the owner's home" is open.

Replace:
> Whether "the owner's home" reaches a house you rent out and don't live in is for the courts.
with:
> The first exemption is only for an owner who lives there; whether the second one's "at the owner's home" reaches a house you rent out and don't live in is for the courts.

Replace:
> or ask the city's building division before doing it yourself.
with:
> or ask the city's building division before doing it yourself. State law separately settles part of the question for electrical and plumbing work: an owner's exemption from state electrical and plumbing licensing doesn't cover rental property occupied or to be occupied by tenants, so apart from maintenance or repair of existing electrical facilities and plumbing work the state law exempts for everyone, that work on a rental is subject to the state's licensing rules, and electrical work to its inspection rules too (C.R.S. 12-115-116(2), (4), 12-155-118(2)).

Replace:
> the 'owner's home' doubt stays for the courts on 18-39(a)(2).
with:
> the 'owner's home' doubt stays for the courts on 18-39(a)(2). Round 2: the doubt in the text limited to 18-71(a)(2) ((a)(1) is for an owner-occupant); C.R.S. 12-115-116(2), (4) and 12-155-118(2) read and stated (the own-property electrical and plumbing exemptions don't reach tenant-occupied rental property; as for Englewood).

In `citations-local-CO.csv`, add:
> edu-contractor-license-arvada,LANDLORD_EDUCATION,0803455,"C.R.S. 12-115-116(2), (4), 12-155-118(2) (owner exemptions from state electrical and plumbing licensing; rental property)",READ,NEEDS_REVIEW,,2026-12-04,,"Read 2026-12-04 in the 2026 C.R.S. title 12 (state corpus; round 2). The own-property electrical exemption doesn't reach rental property occupied or to be occupied by tenants, which is subject to the article's inspection and licensing provisions, except maintenance or repair of existing facilities (116(2), (4)); the own-property plumbing exemption doesn't reach such rental property, which is subject to the article's licensing provisions unless specifically exempted (118(2)). Other plumbing exemptions in 118(6) not stated."

### edu-fire-alarms-apartments-arvada: MINOR (the only row with the general penalty that leaves out ch. 62's classes, against the drafting call; no ch. 62 citation row)

Source, A.C.C. 62-1-104(b)(1): "Notwithstanding any other provision of this Code, for offenses committed on or after the effective date of this ordinance, ordinance violations are divided into either municipal offenses, misdemeanor offenses, petty offenses, or municipal infractions", by state counterpart; 62-1.3-501(a): the maximums by class. 42-41 punishes a fire code violation "by a fine, or by imprisonment or both, not to exceed the limits established in Section 1-5".

The drafting log says "Every row with the general penalty also states ch. 62's state-counterpart classes and the $100 municipal infraction cap". This row states 1-5's figures without them. Round 1 added a 1-5 citation row here but no ch. 62 row.

Replace:
> each day after notice a separate offense (sections 42-41, 1-5(a), (c)).
with:
> each day after notice a separate offense (sections 42-41, 1-5(a), (c)). The city's offense classes cap the penalty by the state counterpart: where the same conduct is a state offense, the fine and jail limits follow the state offense's class (for example up to $1,000 and 364 days for a class 1 misdemeanor counterpart), and an offense punishable by fine only is a municipal infraction with a fine of up to $100 (sections 62-1-104(b)(1), 62-1.3-501(a)).

Replace:
> (2) 1103.7.6's base exceptions replaced in full by the amendment.
with:
> (2) 1103.7.6's base exceptions replaced in full by the amendment. Round 2: ch. 62's classes sentence added, as in the other general-penalty rows.

In `citations-local-CO.csv`, add:
> edu-fire-alarms-apartments-arvada,LANDLORD_EDUCATION,0803455,"Arvada City Code §§ 62-1-104(b)(1), 62-1.3-501 (offense classes and maximum penalties)",READ,NEEDS_REVIEW,,2026-12-04,,Read whole 2026-12-04 (Ord. No. 4919). Classes by state counterpart; maximums by class; only the municipal offense maximum inflation-adjusted.

### edu-pet-limits-arvada: MINOR (the hog ban is cited to 14-93(b), which holds only the pot-bellied pig rules; 14-93(c)'s 70-pound limit is left out)

Source, A.C.C. 14-93(a): "It is hereby declared to be a nuisance and shall be unlawful for any person to keep, pasture, house, or maintain in the city any hogs, pigs, or swine, except pot-bellied pigs as set forth below." (c): "It is hereby declared to be a nuisance, and it shall be unlawful for any person to keep, pasture, or maintain in the city any pot-bellied pig weighing more than 70 pounds."

Replace:
> tagged and tattooed (section 14-93(b)). Other hogs aren't allowed.
with:
> tagged and tattooed (section 14-93(b)). A pot-bellied pig weighing more than 70 pounds isn't allowed, nor are other hogs, pigs or swine (section 14-93(a), (c)).

### edu-lodging-tax-arvada: MINOR (the one-license-per-location rule is 98-281(b), cited as (a))

Source, A.C.C. 98-281: "(a) It shall be unlawful for any person to engage in the business of furnishing lodging without having first obtained a business license therefore under this article. (b) In any instance wherein a vendor is in the business of furnishing lodging at two or more separate locations within the city, separate business licenses for each location shall be required."

Replace:
> (sections 98-281(a), 98-246, 98-247, 98-69)
with:
> (sections 98-281(a), (b), 98-246, 98-247, 98-69)

In `citations-local-CO.csv`, in `notes`, replace:
> separate per location (98-281(a))
with:
> separate per location (98-281(a), (b))
