# Independent check, round 1 (SOP rule 80): 23 Arvada rows, 2026-12-04

Checker: a fresh agent that drafted none of the rows. Read only: no CSV edits, nothing fetched. Sources, all from disk:
- Arvada City Code, Municode publication PDF (Supp. No. 67, through Ord. No. 4932), `~/local-corpus-build/CO/arvada/code-2026-12-03/`: the joined column copy `derived/columns-joined.txt`, read through a scratch section printer limited to pages 250 and up (so old supplement sheets don't shadow current text). Read whole: 1-5; 14-7, 14-42, 14-92, 14-93, 14-123, 14-126 and 14-3 "Owner"; 18-39, 18-71, 18-74 (Class H), 18-2 "Contractor"; 18-455, 18-463, 18-467, 18-468, 18-471, 18-472, 18-473, 18-474, 18-476, 18-477, 18-478, 18-481, 18-482, 18-486, 18-487; 38-61, 38-91, 38-122 to 38-125, 38-142, 38-161, 38-191 to 38-195, 38-211 to 38-214, 38-281 to 38-285, 38-302 to 38-307; 42-31, 42-41, 42-98; 53-62, 53-63, 53-73; 54-151, 54-155 to 54-158, 54-161, 54-170, 54-173 to 54-175, 54-177; 62-1-104, 62-1.3-501, 62-13-136, 62-18-406; 90-3, 90-5, 90-31 to 90-36, 90-51; 94-12 to 94-15, 94-31 to 94-38; 98-61 ("Business", "Engaged in business"), 98-63, 98-66(1)e, 98-69, 98-70, 98-76, 98-93, 98-243 to 98-247, 98-281; 102-39 to 102-41, 102-74, 102-76, 102-106, 102-405 to 102-410. LDC: 3-1-2-1, 3-1-3-3.A, 3-1-5-3 (all of A to X), 4-5-4-1, 5-1-5-2 (all), 10-1-2-1 to 10-1-3-4, 11-3-3-1 (STR, Ownership Interest, Accessory Dwelling Unit, Guest House, Boarding House, Dwelling, Large Social Gathering). Table 3-1-2-3 placed on the page image of p. 1570 (rendered for this check); Table 5-1-5-2 read in the layout text of p. 1760 (`pdftotext -layout`); p. 1761's image checked (it carries Table 5-1-5-3A, not 5-1-5-2).
- 2026 C.R.S. (`~/local-corpus-build/CO/_state/statutes/`): 6-1-737(4) (as cited), 18-1.3-503, 18-18-406(3), 24-33.5-2002, 24-33.5-2007, 24-33.5-2010, 25-1.5-106(8.5), 25-7-106.3, 25-7-405.5, 25-7-407, 25-14-204, 29-20-111, 29-35-402(18), (21), 29-35-403, 31-15-401(1)(c), (d), 38-12-503(10), 38-12-505(1)(b)(IX), 38-12-506, 42-4-304(20)(a). 2024 IPMC 601.2, 602.2, 602.3, 602.5 (`_model-codes-2026-12-02/chrome/`).
- Parent rows in `lease-clauses.csv` (all 20 exist, CO-tagged, active): read in full `edu-heating-duty-co`, `edu-municipal-utility-lien-co`, `edu-no-single-family-zone-lease-limit-rule-co`, `edu-no-landlord-registration-rule-co`, `edu-nuisance-co`; titles and topics of the rest. The decision log's Arvada sections, the Englewood rounds and "Pattern check pending: trash service and the lease".
- An automated pass of every double-quoted passage in the 23 bodies against the joined copy, the C.R.S. files and the IPMC copy: all match except the three the drafter flagged as crossing a page header (18-471's 302.3.3.1, 90-32, 38-282(a)), each confirmed in pieces in the column text. A planted negative was not found.

**Result: 2 serious and 9 minor findings in 10 rows plus the citation file (28 text replacements in rows, 2 citation-note replacements, 41 citation rows added); 13 rows OK in their text (`edu-short-term-rental-arvada`, `edu-property-maintenance-code-arvada`, `edu-indoor-heat-arvada`, `edu-lead-service-lines-arvada`, `edu-home-marijuana-grow-arvada`, `edu-sidewalk-snow-arvada`, `edu-trash-removal-arvada`, `edu-weeds-arvada`, `edu-pet-limits-arvada`, `edu-fire-alarms-apartments-arvada`, `edu-boarding-rooming-house-arvada`, `edu-nuisance-arvada`, `edu-business-license-arvada`), several of which get only citation rows (finding 11).**

- **Quotes** verbatim everywhere (above). No title names the jurisdiction; no research or team notes, process words, rule numbers or row ids in any title or bodyText ("the library's ... clause" points to a lease clause, as accepted in earlier places).
- **No row says local law overrides state law.** The ADU row says the state law controls where it applies; the smoking row says the state common-area ban controls the shared spaces; the trash row carries the state paragraph exactly as the targeted pattern fix left it (duty not shiftable, billing for the courts, cautious course). But the water row's closing line contradicts that paragraph (serious finding 1).
- **Penalties** matched to each chapter's own section: 18-463 (IPMC, 1-5 fine or jail), 90-5, 14-7(a), 38-125, 42-41 (each day after notice), 53-73, 98-93(d), 18-39(b), 3-1-5-3.U (counterpart rule and minimums, no suspension), LDC 10-1-2-3 (180 days, after notice), 38-285 and 38-307(h) (fine-only, the $100 infraction cap stated as for the courts), 54-177 (fine-only, noncriminal traffic offense), 62-18-406(g) (petty: 10 days, $300), 102-409 (civil). Two mismatches: 94-38 is fine-only (serious finding 2), and the parking division is wholly civil under 62-1-104(b)(2.5) (finding 6). 62-1-104(b)(1) and 62-1.3-501(a) are paraphrased correctly in the shared penalty paragraph; Arvada's home rule status and C.R.S. 13-10-103 support stating the code's own figures.
- **City rules against the state rule on the same subject:** trash (38-12-503(10), 505(1)(b)(IX), 506) stated in the trash row; ADU (29-35-402, -403) stated, with one gap (finding 4); smoking (25-14-204(1)(p), (ff), 207) stated; nuisance (31-15-401(1)(c)) stated in the nuisance and trash rows, and the snow and weed cost-plus-five-percent and lien rules match 401(1)(d); heat (state sets no indoor temperature; the parent's silence sentence is the right flag target); lodging tax (separate from the state tax, as said); marijuana (18-18-406(3), 25-1.5-106(8.5)(a.5)) stated with the cautious 12; woodburning (25-7-106.3(2), 407(8)) stated, one subsection missing (finding 8); fireworks: the state counterpart was not read (finding 5).
- **Use table columns** re-placed independently on the page image of p. 1570: Boarding, Lodging, or Rooming House blank in OS, RA, RN, R6, L in R13, A in R24, MX-N, MX-S, MX-U, MX-T and all seven OT columns, blank in CG, IL, IG; 3-1-2-1.B.4: a blank cell means prohibited. As the row says.
- **Proposed flags** (notes only) are sound: `edu-heating-duty-co`'s "Colorado sets no minimum indoor temperature..." is a silence sentence; the business license flag follows the Frederick precedent; the boarding house flag targets a silence sentence and may stand.

**Drafter's open points, settled where the saved text allows:**
- **Table 5-1-5-2's figures:** printed on p. 1760 (Ord. No. 4905): 600 sq ft for lots of 6,000 sq ft or less, 850 up to 12,499, 1,000 from 12,500 sq ft to one acre, 1,200 above. The 600 cap sits inside the state's 500-750 band, so the figures belong in the row next to the "for the courts" sentence (finding 4).
- **14-3 "owner" against a landlord:** "harbors such animal or allows such animal to remain about his premises" doesn't exclude a landlord and doesn't name one; the row's "for the courts" with the cautious course stands.
- **"Permanent resident":** appears only in 98-70(5) and 98-245(1) in the whole publication and is defined nowhere; the row's statement and cautious course stand.
- **54-156's police-notice duty:** no section names a penalty; 62-1-104(b)(2.5) makes every parking violation in that division civil, and 1-5(a) reaches any act the code requires "Except as ... otherwise stated"; whether either reaches the notice duty can't be settled from the text (finding 6).
- **Business license reach (98-61, 98-63):** not settled by the text. Read literally, item (4) ("Owns, leases, rents or otherwise exercises control over real or personal property") would reach every property owner, which shows the list can't be read on its own; the row's cautious course (get the free license) stands.
- **Contractor exemption's "owner's home":** partly settled. A "contractor" works "for a fee or value received" (18-2), so an owner doing their own work isn't one under 18-71(a); but 18-39(a)(2) separately makes it unlawful for anyone to repair or alter a building "without first obtaining a license in accordance with the provisions of article III". So the reach to a non-resident owner stays for the courts, with both sections stated (finding 9).

## FINDINGS

### edu-water-sewer-owner-liable-arvada: SERIOUS (says the lease can assign the trash bill, against the state rule the trash row and the 2026-12-04 pattern fix state)

Source, A.C.C. 90-35(a): waste services fees are "imposed on all city residents receiving city utility services, regardless of whether the city's residential waste collection services are actually utilized by such resident"; (b): the fee and the utility charge are "parts of one debt to the city insofar as the same relate to any one resident", collectible with the chapter 102 article II remedies, "except that water service shall not be disconnected for non-payment of the residential waste services fees".

Source, C.R.S. 38-12-505(1)(b)(IX): a home is uninhabitable without "An adequate number of appropriate exterior receptacles for garbage, waste, and rubbish, in good repair and scheduled to be serviced and emptied at sufficient intervals"; 38-12-503(10) voids waivers except as part 5 allows; 38-12-506 is the only route (separate signed writing, single-family, no subsidy, skilled tenant).

The row's closing line, "The lease can say who pays the water, sewer and trash bills", tells the landlord the trash bill can be put on the tenant by the lease. The trash row (and seven other places' rows after the 2026-12-04 targeted fix) say the receptacle duty can't be shifted by the lease and that billing the tenant for it is for the courts, with the cautious course to pay it or include it in the rent. Two Arvada rows would give opposite advice on the same bill. The title also states as settled that trash charges are the owner's; the code imposes the fee on residents, and whether the owner answers for it through 90-35(b)'s use of the chapter 102 remedies isn't stated anywhere in the row. Rated serious: it is the pattern already rated serious at Pueblo.

Replace:
> City Water, Sewer and Trash Charges Are the Owner's, Even if the Tenant Is Billed
with:
> City Water and Sewer Charges Are the Owner's, Even if the Tenant Is Billed

Replace:
> The lease can say who pays the water, sewer and trash bills and who reports leaks, but the city looks to the owner.
with:
> The lease can say who pays the water and sewer bills and who reports leaks, but the city looks to the owner. The city's trash fee is different: Colorado makes trash collection part of your habitability duty, and whether you may pass the fee on to a tenant is for the courts, so the cautious course is to pay it yourself or include it in the rent (see the entry on trash).

Replace:
> State check: C.R.S. 31-35-402(1)(f) not reread for this row (the parent states it).
with:
> State check: C.R.S. 31-35-402(1)(f) not reread for this row (the parent states it). Round 1: trash dropped from the title and from the lease sentence, which now points to the trash row's state paragraph (C.R.S. 38-12-503(10), 505(1)(b)(IX), 506, 6-1-737(4)(f)); 90-35(a) imposes the fee on residents, and the owner's liability for it through 90-35(b) is not stated.

### edu-sidewalk-repair-arvada: SERIOUS (jail stated where the section allows a fine only; the offense is narrower than "a violation")

Source, A.C.C. 94-38: "It shall be unlawful for any property owner to fail, neglect, or refuse to comply with the requirements of any such notice to reconstruct or repair ... within the time specified therein, and each day's neglect or refusal to comply with the terms of said notice shall constitute a separate offense. Each offense will be punishable by a fine, not to exceed the limits established in section 1-5 of the Arvada City Code."

Source, 62-1-104(b)(1)(iii): "An ordinance offense that carries the possibility of a fine only shall be classified a municipal infraction"; 62-1.3-501(a): municipal infraction, "Not more than a $100.00 fine". 94-36(b)(5): if the owner doesn't pay the entire balance, "the city may seek a lien against the property pursuant to chapter 59".

The row states the general penalty with "up to 364 days in jail" and the state-counterpart classes, as if the general penalty applied. 94-38 sets its own penalty, fine only, and the offense is failing to do the work a notice orders within its time, not any failure to maintain. Under ch. 62 a fine-only offense is a municipal infraction capped at $100, which sits against 94-38's "limits established in section 1-5" ($2,650) the same way the woodburning and smoking rows already treat as for the courts. Rated serious: the row states a jail term the code doesn't allow. The installment sentence also turns "may seek a lien" into an automatic one.

Replace:
> who may pay in up to twelve interest-free monthly installments before the charge becomes a lien on the property
with:
> who may pay in up to twelve interest-free monthly installments; if the balance isn't paid, the city may seek a lien on the property

Replace:
> Penalties. A violation is punished under the general penalty: a fine of up to $2,650 (a figure the city may adjust for inflation each January 1), up to 364 days in jail, or both, each day a separate offense (Arvada City Code section 1-5(a), (c), (d)), and each day the repair is neglected is a separate offense (section 94-38).
with:
> Penalties. Failing to do the work a city notice requires within its time is an offense, each day of neglect a separate one, punishable by a fine within the general penalty's limit (up to $2,650, a figure the city may adjust for inflation each January 1), with no jail term (Arvada City Code sections 94-38, 1-5(a), (c)).

Replace:
> The city's offense classes cap the penalty by the state counterpart: where the same conduct is a state offense, the fine and jail limits follow the state offense's class (for example up to $1,000 and 364 days for a class 1 misdemeanor counterpart), and an offense punishable by fine only is a municipal infraction with a fine of up to $100 (sections 62-1-104(b)(1), 62-1.3-501(a)).
with:
> The city's later rule caps an offense punishable by fine only at $100 (sections 62-1-104(b)(1)(iii), 62-1.3-501(a)); how the two fit is for the courts.

Replace:
> Parent landlord-maintenance: no flag. Ordinances after Ord. No. 4932 not checked.
with:
> Parent landlord-maintenance: no flag. Ordinances after Ord. No. 4932 not checked. Round 1: 94-38 is fine-only and reaches failure to comply with a notice; penalty paragraph changed to state that and the $100 municipal infraction cap (62-1-104(b)(1)(iii), 62-1.3-501(a)) as for the courts; 94-36(b)(5) 'may seek a lien' stated.

### edu-lodging-tax-arvada: MINOR (the lodging list ends in "and similar places", which the code doesn't say, and drops mobile homes and trailer courts, which also lack the 30-day proviso)

Source, A.C.C. 98-243 (and 98-66(1)e, the same list): "any room in a dwelling, dwelling unit, ADUR, hotel, motel, apartment hotel, boarding, lodging or rooming house, motor hotel, guest house, guest ranch, mobile homes, auto camps, trailer courts and parks, under any concession, permit, right of access, license or other agreement, within the city; provided however, that for a dwelling, dwelling unit or ADUR, such use is for less than 30 consecutive days". 98-247(b): a return "before the 20th day of each month".

The list is closed; "and similar places" widens it. Mobile homes and trailer courts and parks are in the list without the proviso, so a long-term mobile home rental falls on the same footing as a rooming house room (exempt only for a permanent resident with a written agreement of 30 days or more). That is the item most likely to matter to a landlord.

Replace:
> hotel, motel, apartment hotel, boarding, lodging or rooming house, guest house and similar places,
with:
> hotel, motel, apartment hotel, boarding, lodging or rooming house, motor hotel, guest house, guest ranch, mobile home, auto camp, or trailer court or park,

Replace:
> - **Rooms in a boarding or rooming house, or an apartment hotel.**
with:
> - **Rooms in a boarding or rooming house or an apartment hotel, and mobile homes.**

Replace:
> If you rent rooms in such a place,
with:
> If you rent rooms in such a place, or rent out a mobile home or a space in a trailer court or park,

Replace:
> file a return and pay by the 20th of the following month
with:
> file a return and pay before the 20th of the following month

Replace:
> (1) 'apartment hotel, boarding, lodging or rooming house' are in the lodging list without the 30-day proviso
with:
> (1) 'apartment hotel, boarding, lodging or rooming house' (and motor hotel, guest house, guest ranch, mobile homes, auto camps, trailer courts and parks; the full list stated in round 1) are in the lodging list without the 30-day proviso

### edu-accessory-dwelling-arvada: MINOR (the floor-area figures are left out though one sits inside the state's band, and the city's design rule isn't checked against the state's design bar)

Source, LDC Table 5-1-5-2 (p. 1760, Ord. No. 4905): "6,000 sf. or less 600 sf.; Greater than 6,000 sf. and up to 12,499 sf. 850 sf.; 12,500 sf. to 1 acre 1,000 sf.; Greater than 1 acre 1,200 sf." LDC 5-1-5-2.H.1.c: "Type A ADUs should be designed in a manner that is aesthetically consistent with the principal building in at least four of the following: i. Roof pitch; ii. Roof form; iii. Roofing materials; iv. Cladding materials; v. Window styles and window orientation; vi. Doors; and vii. Color palette."

Source, C.R.S. 29-35-402(18): a restrictive design or dimension standard includes one that "(a) Requires an architectural style, building material, or landscaping that is more restrictive for an accessory dwelling unit than for a single-unit detached dwelling in the same zoning district" and "(b) Does not allow for accessory dwelling unit sizes between five hundred and seven hundred fifty square feet"; 403(2)(c) bars applying one.

The row leaves the table "to the table" (drafter's open point). The smallest lots' 600 sq ft cap is the figure a landlord needs next to the 500-750 "for the courts" sentence. The row also checks only (18)(b); H's aesthetic-consistency rule for detached units is the city rule (18)(a) speaks to, and the row doesn't mention either. The doubt is for the courts ("should" in H, and whether matching the main home is "more restrictive ... than for a single-unit detached dwelling").

Replace:
> and to the floor area set by lot size in the code's table,
with:
> and to the floor area set by lot size in the code's table (600 square feet on lots of 6,000 square feet or less, 850 on lots up to 12,499, 1,000 from 12,500 square feet to an acre, and 1,200 above an acre),

Replace:
> Whether the city's 40 percent and floor-area limits are a standard that doesn't allow units between 500 and 750 square feet is for the courts.
with:
> The same law also bars requiring an architectural style, building material or landscaping for an accessory dwelling unit that is more restrictive than for a single-unit detached home in the same district (C.R.S. 29-35-402(18)(a)), while the city asks a detached unit to match the main home in at least four of seven design features, such as roof pitch, cladding and colors (section 5-1-5-2.H). Whether the city's 40 percent and floor-area limits (600 square feet on the smallest lots) are a standard that doesn't allow units between 500 and 750 square feet, and whether its design rule is more restrictive than the state allows, are for the courts.

Replace:
> read in the page image p-1761 but not stated (figures left to the table)
with:
> printed on p. 1760 (layout text; p. 1761 carries Table 5-1-5-3A); figures stated in round 1 (600, 850, 1,000, 1,200 sq ft by lot size); 5-1-5-2.H.1.c (Type A design consistency, 'should') stated against 402(18)(a) as for the courts (round 1)

In `citations-local-CO.csv`, in `notes`, replace:
> Restrictive design or dimension standard incl. not allowing 500 to 750 square feet (402(18)(b));
with:
> Restrictive design or dimension standard incl. a more restrictive architectural style, building material or landscaping than for a single-unit detached dwelling (402(18)(a)) and not allowing 500 to 750 square feet (402(18)(b));

### edu-fireworks-social-host-arvada: MINOR (the state counterpart wasn't read; the notes cite a repealed article)

Source, C.R.S. 24-33.5-2002(5): "Except as provided in this section and in section 24-33.5-2003, it shall be unlawful for any person to possess or discharge any fireworks, other than permissible fireworks, anywhere in this state." 24-33.5-2007(1): part 20 doesn't prohibit "further regulations and prohibitions upon the sale, use, and possession of fireworks, including permissible fireworks" by municipal ordinance. 24-33.5-2010: a violation "commits a petty offense and shall be punished as provided in section 18-1.3-503"; 18-1.3-503(1.5): up to $300, ten days, or both. (The fireworks article was relocated from 12-28 in 2017; editor's notes.)

Source, A.C.C. 62-1-104(b)(1)(ii)b): an ordinance offense whose state counterpart carries up to 10 days' imprisonment "shall be classified as a petty offense", "Notwithstanding any other provision of this Code"; 62-1.3-501(a): petty offense, 10 days, $300.

The state counterpart exists for possessing or discharging non-permissible fireworks; the city's ban on permissible fireworks and its social-host rule have none that was found. So where the conduct is also the state offense, ch. 62 would class it petty, with a $300 maximum below 62-13-136(e)'s $500 minimum. The row's "for the courts" is right, but it should name the statute and the conflict.

Replace:
> Whether a state law on fireworks makes this a class with a lower maximum is for the courts.
with:
> State law makes possessing or discharging fireworks other than permissible fireworks a petty offense, and lets cities add further limits (C.R.S. 24-33.5-2002(5), 24-33.5-2007(1), 24-33.5-2010). Where the conduct is also that state offense, the city's classes would make it a petty offense with a fine of up to $300 (sections 62-1-104(b)(1), 62-1.3-501(a)), below the $500 minimum; how the two fit is for the courts.

Replace:
> whether C.R.S. 12-28 (state fireworks law, not read this session) is a counterpart that changes the class is left to the courts, with the city's label stated
with:
> round 1 read C.R.S. 24-33.5-2002(5), 2007(1), 2010 (the fireworks article, relocated from 12-28 in 2017) and 18-1.3-503(1.5): possessing or discharging non-permissible fireworks is a state petty offense (10 days, $300), so a violation that is also that offense may be a petty offense under 62-1-104(b)(1)(ii), below the $500 minimum; permissible fireworks and the social-host rule have no state counterpart found; stated as for the courts, with the city's label

### edu-private-property-towing-arvada: MINOR (the civil classification is narrower than ch. 62's; the police-notice penalty sentence leaves out the general penalty)

Source, A.C.C. 62-1-104(b)(2.5): "Any parking violation found in division 1 of article IV, local parking regulations, of chapter 54, Motor Vehicles and Traffic, of the Arvada City Code shall be classified as a civil parking violation." 54-156 is in that division. 1-5(a): "Except as set forth below or as otherwise stated in a specific ordinance ... whenever in any section of this Code ... the doing of any act is required ... any person ... convicted of a violation of any such section shall, for each offense, be fined ... or ... imprisoned".

The row ties civil status only to sign-related citations (54-161(a)); ch. 62 makes every parking violation in the division civil. And "The code names no separate penalty" reads as if the notice duty has no consequence; 1-5's general penalty reaches required acts unless a section says otherwise, and whether it, or the civil class, reaches the notice duty can't be settled from the text.

Replace:
> Penalties. A parking citation under these rules that involves posted signs is a civil parking violation, not a crime (section 54-161(a)). The code names no separate penalty for an owner who doesn't notify the police.
with:
> Penalties. A parking violation under these rules is a civil parking violation, not a crime (sections 54-161(a), 62-1-104(b)(2.5)). The code names no separate penalty for an owner who doesn't notify the police; its general penalty reaches any act the code requires unless a section says otherwise (section 1-5(a)), and whether that reaches this duty is for the courts, so notify the police every time.

Replace:
> no penalty section names the police-notice duty;
with:
> no penalty section names the police-notice duty (round 1: 62-1-104(b)(2.5) classes every division 1 parking violation as civil; 1-5(a)'s reach to the notice duty stated as for the courts);

### edu-vehicles-parking-arvada: MINOR ("disrepair" dropped from 18-473; the large-vehicle permit is only for construction)

Source, A.C.C. 18-473: "no vehicle shall at any time be in a state of major disassembly, disrepair, or in the process of being stripped or dismantled". 54-173(d): the director "may issue a permit authorizing the parking of a large vehicle within a residential district for a fixed period of time where it is shown to be reasonably necessary in the course of a construction project"; (e): "This section shall not apply on any street or highway designated as a state highway".

Replace:
> no vehicle may be in a state of major disassembly or being stripped
with:
> no vehicle may be in a state of major disassembly or disrepair or being stripped or dismantled

Replace:
> except while loading or unloading, delivering or actively servicing a property within 200 feet, unless the city issues a permit.
with:
> except while loading or unloading, delivering or actively servicing a property within 200 feet, or under a city permit for a fixed period where it is reasonably necessary for a construction project; state highways are excepted.

Replace:
> (1) 54-173(d) permits and 54-176 not stated;
with:
> (1) 54-173(d) permits (construction projects only) and (e) (state highways) stated in round 1, with 18-473's 'disrepair'; 54-176 not stated;

### edu-solid-fuel-high-pollution-days-arvada: MINOR (25-7-407(9) left out of the fireplace doubt)

Source, C.R.S. 25-7-407(9): "No regulation promulgated by the commission in accordance with subsection (8) of this section shall apply to any municipality or a county in the AIR program that has in effect, on and after January 1, 1993, an ordinance or building code provision substantially equivalent to the requirement set forth in subsection (8) of this section, as determined by the commission."

A.C.C. 38-282(c) (new or remodeled fireplaces must meet the most stringent emission standards as of July 1, 1990, Ord. No. 2868 of 1992) is the kind of ordinance (9) speaks to. The row's doubt rests on (8)'s "area subject to" alone; (9) belongs beside it. The cautious course is unchanged.

Replace:
> Arvada's dates from 1987, so whether that rule reaches Arvada is for the courts
with:
> Arvada's dates from 1987, and no state commission rule under that fireplace section applies in a city with a substantially equivalent ordinance or building code provision, as the commission determines (C.R.S. 25-7-407(9)); so whether that rule reaches Arvada is for the courts

Replace:
> whether 25-7-407(8)'s 'area subject to' reaches it left to the courts.
with:
> whether 25-7-407(8)'s 'area subject to' reaches it left to the courts; 407(9) (no commission rule under (8) where a substantially equivalent ordinance or building code provision is in effect, as the commission determines) added in round 1, against 38-282(c).

In `citations-local-CO.csv`, in `notes`, replace:
> Read 2026-12-04 in the 2026 C.R.S. State no-burn limits and the exception for municipalities with an ordinance in effect January 1, 1990;
with:
> Read 2026-12-04 in the 2026 C.R.S. State no-burn limits and the exception for municipalities with an ordinance in effect January 1, 1990; no commission rule under 407(8) where a substantially equivalent ordinance or building code provision is in effect (407(9));

### edu-contractor-license-arvada: MINOR (the contractor definition, 18-39(a)(2), the owner definition and the homeowner's building license are left out)

Source, A.C.C. 18-2: "Contractor means any person, firm, partnership, corporation, or organization that, for a fee or value received, undertakes to perform any of the operations governed by the technical codes." 18-39(a)(2): "It shall be unlawful to erect, construct, enlarge, alter, repair, move, improve, remove, convert, or demolish any building, structure, utility, or public improvement in the city without first obtaining a license in accordance with the provisions of article III, contractor licensing." 18-71(a)(1): "Except as set forth in section 18-74(a)(5), Class H Homeowner's 'Limited' Building, an owner/occupant shall not be required ..."; (2): "For the purposes of this section, 'owner' includes individual owners noted on the property title, shareholders of a corporation, or trustees or beneficiaries of a trust." 18-74(a)(5): the homeowner's limited building license "is limited to the building of a single-family residence or accessory dwelling unit (ADU) to be owned and occupied by the licensee".

These settle part of the drafter's open point and change what a landlord reads: an owner working unpaid isn't a "contractor" under 18-71(a), but 18-39(a)(2) bars anyone from doing the work without a license under article III, so the doubt stands on both sections. The owner definition names shareholders and trust parties but not LLC members, which matters to landlords who hold rentals in an LLC; and building a whole home or ADU yourself takes the Class H license.

Replace:
> In Arvada, no contractor may do construction, alteration, repair or demolition work on a building governed by the building code without a city contractor's license (Arvada City Code section 18-71(a)).
with:
> In Arvada, no contractor, meaning anyone who does building work for a fee or other value, may do construction, alteration, repair or demolition work on a building governed by the building code without a city contractor's license (Arvada City Code sections 18-2, 18-71(a)), and it is unlawful for anyone to build, alter, repair or demolish a building in the city without first obtaining a license under the city's contractor licensing rules (section 18-39(a)(2)).

Replace:
> an owner still needs any required permit and must do the work to code (section 18-71(a)(1), (2)).
with:
> here an owner includes the individual owners on the title, a corporation's shareholders and a trust's trustees or beneficiaries; an owner still needs any required permit and must do the work to code (section 18-71(a)(1), (2)). Building a whole home or accessory dwelling unit yourself, to own and live in, takes the city's homeowner's limited building license (sections 18-71(a)(1), 18-74(a)(5)).

Replace:
> 18-2 Contractor definition read.
with:
> 18-2 Contractor definition read ('for a fee or value received'); round 1 stated it with 18-39(a)(2), 18-71(a)(2)'s owner definition (title owners, corporate shareholders, trustees or beneficiaries; LLC members not named) and 18-74(a)(5)'s homeowner's limited building license; the 'owner's home' doubt stays for the courts on 18-39(a)(2).

### edu-smoking-public-places-arvada: MINOR (notes say common areas aren't named; 38-302's statement of intent names them)

Source, A.C.C. 38-302: "The city council deems it necessary to prohibit smoking of traditional nicotine products and electronic smoking devices in common areas, public places, and work places except as otherwise permitted by this division. The provisions of this division shall not apply to a residential dwelling unit." 38-304: "It shall be unlawful for any person to smoke in any public place or sports arena as defined in this division or a cigar-tobacco bar".

The bodyText's "for the courts" sentence is right (the operative ban reaches public places and sports arenas; intent language alone doesn't make a ban), but the notes' premise is wrong and a later reader could rely on it.

Replace:
> (1) 38-302 excludes a residential dwelling unit; common areas are not named, so
with:
> (1) 38-302 excludes a residential dwelling unit; its statement of intent mentions 'common areas', but the operative ban (38-304) reaches only public places, sports arenas and cigar-tobacco bars (round 1 correction), so

### Citation rows: MINOR (penalty and other sources the bodies cite have no citation row in 20 rows)

Every Arvada body that states the general penalty cites 1-5, and most cite 62-1-104(b)(1) and 62-1.3-501(a), but only `edu-short-term-rental-arvada` has a 1-5 citation row and only `edu-fireworks-social-host-arvada` a ch. 62 row (Englewood and Pueblo rows each carry their own). Also uncited: 18-463 in four IPMC rows, 38-142 in the marijuana row, LDC 10-1-2-1 to 10-1-3-4 in the boarding row, 54-161 in the towing row, and the sources the fixes above add (C.R.S. 24-33.5 part 20, 62-1-104(b)(2.5), 18-74(a)(5)). The lines below copy the wording of the existing 1-5 and ch. 62 rows; the others were read for this check.

### edu-property-maintenance-code-arvada
In `citations-local-CO.csv`, add:
> edu-property-maintenance-code-arvada,LANDLORD_EDUCATION,0803455,Arvada City Code § 1-5 (general penalty),READ,NEEDS_REVIEW,,2026-12-04,,"Read whole 2026-12-04. Fine up to $2,650, imprisonment up to 364 days, or both (a); inflation adjustment each January 1 (c); each day a separate offense (d)."
In `citations-local-CO.csv`, add:
> edu-property-maintenance-code-arvada,LANDLORD_EDUCATION,0803455,"Arvada City Code §§ 62-1-104(b)(1), 62-1.3-501 (offense classes and maximum penalties)",READ,NEEDS_REVIEW,,2026-12-04,,Read whole 2026-12-04 (Ord. No. 4919). Classes by state counterpart; maximums by class; only the municipal offense maximum inflation-adjusted.

### edu-indoor-heat-arvada
In `citations-local-CO.csv`, add:
> edu-indoor-heat-arvada,LANDLORD_EDUCATION,0803455,Arvada City Code § 1-5 (general penalty),READ,NEEDS_REVIEW,,2026-12-04,,"Read whole 2026-12-04. Fine up to $2,650, imprisonment up to 364 days, or both (a); inflation adjustment each January 1 (c); each day a separate offense (d)."
In `citations-local-CO.csv`, add:
> edu-indoor-heat-arvada,LANDLORD_EDUCATION,0803455,Arvada City Code § 18-463 (IPMC 107.4 violation penalties),READ,NEEDS_REVIEW,,2026-12-04,,"Read whole 2026-12-04 (Ord. No. 4921; printed as '106.4'). Any IPMC violation punishable by fine, imprisonment or both within the limits of 1-5."
In `citations-local-CO.csv`, add:
> edu-indoor-heat-arvada,LANDLORD_EDUCATION,0803455,"Arvada City Code §§ 62-1-104(b)(1), 62-1.3-501 (offense classes and maximum penalties)",READ,NEEDS_REVIEW,,2026-12-04,,Read whole 2026-12-04 (Ord. No. 4919). Classes by state counterpart; maximums by class; only the municipal offense maximum inflation-adjusted.

### edu-home-marijuana-grow-arvada
In `citations-local-CO.csv`, add:
> edu-home-marijuana-grow-arvada,LANDLORD_EDUCATION,0803455,Arvada City Code § 1-5 (general penalty),READ,NEEDS_REVIEW,,2026-12-04,,"Read whole 2026-12-04. Fine up to $2,650, imprisonment up to 364 days, or both (a); inflation adjustment each January 1 (c); each day a separate offense (d)."
In `citations-local-CO.csv`, add:
> edu-home-marijuana-grow-arvada,LANDLORD_EDUCATION,0803455,"Arvada City Code §§ 62-1-104(b)(1), 62-1.3-501 (offense classes and maximum penalties)",READ,NEEDS_REVIEW,,2026-12-04,,Read whole 2026-12-04 (Ord. No. 4919). Classes by state counterpart; maximums by class; only the municipal offense maximum inflation-adjusted.
In `citations-local-CO.csv`, add:
> edu-home-marijuana-grow-arvada,LANDLORD_EDUCATION,0803455,Arvada City Code § 38-142 (marijuana nuisances),READ,NEEDS_REVIEW,,2026-12-04,,"Read whole 2026-12-04. Growing or processing marijuana plants not in compliance with chapter 53, article IV, the state constitution or state statutes is a nuisance and prohibited."

### edu-accessory-dwelling-arvada
In `citations-local-CO.csv`, add:
> edu-accessory-dwelling-arvada,LANDLORD_EDUCATION,0803455,Arvada City Code § 1-5 (general penalty),READ,NEEDS_REVIEW,,2026-12-04,,"Read whole 2026-12-04. Fine up to $2,650, imprisonment up to 364 days, or both (a); inflation adjustment each January 1 (c); each day a separate offense (d)."

### edu-fireworks-social-host-arvada
In `citations-local-CO.csv`, add:
> edu-fireworks-social-host-arvada,LANDLORD_EDUCATION,0803455,Arvada City Code § 1-5 (general penalty),READ,NEEDS_REVIEW,,2026-12-04,,"Read whole 2026-12-04. Fine up to $2,650, imprisonment up to 364 days, or both (a); inflation adjustment each January 1 (c); each day a separate offense (d)."
In `citations-local-CO.csv`, add:
> edu-fireworks-social-host-arvada,LANDLORD_EDUCATION,0803455,"C.R.S. 24-33.5-2002(5), 24-33.5-2007(1), 24-33.5-2010; 18-1.3-503(1.5) (state fireworks law)",READ,NEEDS_REVIEW,,2026-12-04,,"Read 2026-12-04 in the 2026 C.R.S. (round 1). Possessing or discharging fireworks other than permissible fireworks unlawful except as provided (2002(5)); municipalities may impose further regulations and prohibitions (2007(1)); a violation is a petty offense (2010), punishable by up to $300, ten days in jail, or both (18-1.3-503(1.5))."

### edu-sidewalk-snow-arvada
In `citations-local-CO.csv`, add:
> edu-sidewalk-snow-arvada,LANDLORD_EDUCATION,0803455,Arvada City Code § 1-5 (general penalty),READ,NEEDS_REVIEW,,2026-12-04,,"Read whole 2026-12-04. Fine up to $2,650, imprisonment up to 364 days, or both (a); inflation adjustment each January 1 (c); each day a separate offense (d)."
In `citations-local-CO.csv`, add:
> edu-sidewalk-snow-arvada,LANDLORD_EDUCATION,0803455,Arvada City Code § 18-463 (IPMC 107.4 violation penalties),READ,NEEDS_REVIEW,,2026-12-04,,"Read whole 2026-12-04 (Ord. No. 4921; printed as '106.4'). Any IPMC violation punishable by fine, imprisonment or both within the limits of 1-5."
In `citations-local-CO.csv`, add:
> edu-sidewalk-snow-arvada,LANDLORD_EDUCATION,0803455,"Arvada City Code §§ 62-1-104(b)(1), 62-1.3-501 (offense classes and maximum penalties)",READ,NEEDS_REVIEW,,2026-12-04,,Read whole 2026-12-04 (Ord. No. 4919). Classes by state counterpart; maximums by class; only the municipal offense maximum inflation-adjusted.

### edu-trash-removal-arvada
In `citations-local-CO.csv`, add:
> edu-trash-removal-arvada,LANDLORD_EDUCATION,0803455,Arvada City Code § 1-5 (general penalty),READ,NEEDS_REVIEW,,2026-12-04,,"Read whole 2026-12-04. Fine up to $2,650, imprisonment up to 364 days, or both (a); inflation adjustment each January 1 (c); each day a separate offense (d)."
In `citations-local-CO.csv`, add:
> edu-trash-removal-arvada,LANDLORD_EDUCATION,0803455,"Arvada City Code §§ 62-1-104(b)(1), 62-1.3-501 (offense classes and maximum penalties)",READ,NEEDS_REVIEW,,2026-12-04,,Read whole 2026-12-04 (Ord. No. 4919). Classes by state counterpart; maximums by class; only the municipal offense maximum inflation-adjusted.

### edu-weeds-arvada
In `citations-local-CO.csv`, add:
> edu-weeds-arvada,LANDLORD_EDUCATION,0803455,Arvada City Code § 1-5 (general penalty),READ,NEEDS_REVIEW,,2026-12-04,,"Read whole 2026-12-04. Fine up to $2,650, imprisonment up to 364 days, or both (a); inflation adjustment each January 1 (c); each day a separate offense (d)."
In `citations-local-CO.csv`, add:
> edu-weeds-arvada,LANDLORD_EDUCATION,0803455,Arvada City Code § 18-463 (IPMC 107.4 violation penalties),READ,NEEDS_REVIEW,,2026-12-04,,"Read whole 2026-12-04 (Ord. No. 4921; printed as '106.4'). Any IPMC violation punishable by fine, imprisonment or both within the limits of 1-5."
In `citations-local-CO.csv`, add:
> edu-weeds-arvada,LANDLORD_EDUCATION,0803455,"Arvada City Code §§ 62-1-104(b)(1), 62-1.3-501 (offense classes and maximum penalties)",READ,NEEDS_REVIEW,,2026-12-04,,Read whole 2026-12-04 (Ord. No. 4919). Classes by state counterpart; maximums by class; only the municipal offense maximum inflation-adjusted.

### edu-pet-limits-arvada
In `citations-local-CO.csv`, add:
> edu-pet-limits-arvada,LANDLORD_EDUCATION,0803455,Arvada City Code § 1-5 (general penalty),READ,NEEDS_REVIEW,,2026-12-04,,"Read whole 2026-12-04. Fine up to $2,650, imprisonment up to 364 days, or both (a); inflation adjustment each January 1 (c); each day a separate offense (d)."
In `citations-local-CO.csv`, add:
> edu-pet-limits-arvada,LANDLORD_EDUCATION,0803455,"Arvada City Code §§ 62-1-104(b)(1), 62-1.3-501 (offense classes and maximum penalties)",READ,NEEDS_REVIEW,,2026-12-04,,Read whole 2026-12-04 (Ord. No. 4919). Classes by state counterpart; maximums by class; only the municipal offense maximum inflation-adjusted.

### edu-vehicles-parking-arvada
In `citations-local-CO.csv`, add:
> edu-vehicles-parking-arvada,LANDLORD_EDUCATION,0803455,Arvada City Code § 1-5 (general penalty),READ,NEEDS_REVIEW,,2026-12-04,,"Read whole 2026-12-04. Fine up to $2,650, imprisonment up to 364 days, or both (a); inflation adjustment each January 1 (c); each day a separate offense (d)."
In `citations-local-CO.csv`, add:
> edu-vehicles-parking-arvada,LANDLORD_EDUCATION,0803455,Arvada City Code § 18-463 (IPMC 107.4 violation penalties),READ,NEEDS_REVIEW,,2026-12-04,,"Read whole 2026-12-04 (Ord. No. 4921; printed as '106.4'). Any IPMC violation punishable by fine, imprisonment or both within the limits of 1-5."
In `citations-local-CO.csv`, add:
> edu-vehicles-parking-arvada,LANDLORD_EDUCATION,0803455,"Arvada City Code §§ 62-1-104(b)(1), 62-1.3-501 (offense classes and maximum penalties)",READ,NEEDS_REVIEW,,2026-12-04,,Read whole 2026-12-04 (Ord. No. 4919). Classes by state counterpart; maximums by class; only the municipal offense maximum inflation-adjusted.

### edu-private-property-towing-arvada
In `citations-local-CO.csv`, add:
> edu-private-property-towing-arvada,LANDLORD_EDUCATION,0803455,Arvada City Code § 1-5 (general penalty),READ,NEEDS_REVIEW,,2026-12-04,,"Read whole 2026-12-04. Fine up to $2,650, imprisonment up to 364 days, or both (a); inflation adjustment each January 1 (c); each day a separate offense (d)."
In `citations-local-CO.csv`, add:
> edu-private-property-towing-arvada,LANDLORD_EDUCATION,0803455,Arvada City Code § 54-161; § 62-1-104(b)(2.5) (civil parking violations),READ,NEEDS_REVIEW,,2026-12-04,,"Read whole 2026-12-04. Sign-related parking citations under division 1 are civil and state the dispute process (54-161); every parking violation in division 1 of article IV of chapter 54 is a civil parking violation (62-1-104(b)(2.5), Ord. No. 4919)."

### edu-solid-fuel-high-pollution-days-arvada
In `citations-local-CO.csv`, add:
> edu-solid-fuel-high-pollution-days-arvada,LANDLORD_EDUCATION,0803455,C.R.S. 25-7-407(9) (substantially equivalent local fireplace rules),READ,NEEDS_REVIEW,,2026-12-04,,"Read 2026-12-04 in the 2026 C.R.S. (round 1). No commission regulation under 407(8) applies to a municipality or AIR program county with an ordinance or building code provision in effect on and after January 1, 1993 substantially equivalent to 407(8), as the commission determines. Arvada 38-282(c) read with it; the fit is for the courts."
In `citations-local-CO.csv`, add:
> edu-solid-fuel-high-pollution-days-arvada,LANDLORD_EDUCATION,0803455,"Arvada City Code §§ 62-1-104(b)(1), 62-1.3-501 (offense classes and maximum penalties)",READ,NEEDS_REVIEW,,2026-12-04,,Read whole 2026-12-04 (Ord. No. 4919). Classes by state counterpart; maximums by class; only the municipal offense maximum inflation-adjusted.

### edu-fire-alarms-apartments-arvada
In `citations-local-CO.csv`, add:
> edu-fire-alarms-apartments-arvada,LANDLORD_EDUCATION,0803455,Arvada City Code § 1-5 (general penalty),READ,NEEDS_REVIEW,,2026-12-04,,"Read whole 2026-12-04. Fine up to $2,650, imprisonment up to 364 days, or both (a); inflation adjustment each January 1 (c); each day a separate offense (d)."

### edu-smoking-public-places-arvada
In `citations-local-CO.csv`, add:
> edu-smoking-public-places-arvada,LANDLORD_EDUCATION,0803455,"Arvada City Code §§ 62-1-104(b)(1), 62-1.3-501 (offense classes and maximum penalties)",READ,NEEDS_REVIEW,,2026-12-04,,Read whole 2026-12-04 (Ord. No. 4919). Classes by state counterpart; maximums by class; only the municipal offense maximum inflation-adjusted.

### edu-boarding-rooming-house-arvada
In `citations-local-CO.csv`, add:
> edu-boarding-rooming-house-arvada,LANDLORD_EDUCATION,0803455,Arvada City Code § 1-5 (general penalty),READ,NEEDS_REVIEW,,2026-12-04,,"Read whole 2026-12-04. Fine up to $2,650, imprisonment up to 364 days, or both (a); inflation adjustment each January 1 (c); each day a separate offense (d)."
In `citations-local-CO.csv`, add:
> edu-boarding-rooming-house-arvada,LANDLORD_EDUCATION,0803455,Arvada Land Development Code §§ 10-1-2-1 to 10-1-3-4 (enforcement),READ,NEEDS_REVIEW,,2026-12-04,,"Read whole 2026-12-04. Violations incl. use in contravention of the LDC, each day after notice separate (10-1-2-1); remedies (10-1-2-2); misdemeanor after notice, fine within 1-5, up to 180 days (10-1-2-3); 14-day notice (10-1-3-2)."

### edu-nuisance-arvada
In `citations-local-CO.csv`, add:
> edu-nuisance-arvada,LANDLORD_EDUCATION,0803455,Arvada City Code § 1-5 (general penalty),READ,NEEDS_REVIEW,,2026-12-04,,"Read whole 2026-12-04. Fine up to $2,650, imprisonment up to 364 days, or both (a); inflation adjustment each January 1 (c); each day a separate offense (d)."
In `citations-local-CO.csv`, add:
> edu-nuisance-arvada,LANDLORD_EDUCATION,0803455,"Arvada City Code §§ 62-1-104(b)(1), 62-1.3-501 (offense classes and maximum penalties)",READ,NEEDS_REVIEW,,2026-12-04,,Read whole 2026-12-04 (Ord. No. 4919). Classes by state counterpart; maximums by class; only the municipal offense maximum inflation-adjusted.

### edu-sidewalk-repair-arvada
In `citations-local-CO.csv`, add:
> edu-sidewalk-repair-arvada,LANDLORD_EDUCATION,0803455,Arvada City Code § 1-5 (general penalty),READ,NEEDS_REVIEW,,2026-12-04,,"Read whole 2026-12-04. Fine up to $2,650, imprisonment up to 364 days, or both (a); inflation adjustment each January 1 (c); each day a separate offense (d)."
In `citations-local-CO.csv`, add:
> edu-sidewalk-repair-arvada,LANDLORD_EDUCATION,0803455,"Arvada City Code §§ 62-1-104(b)(1), 62-1.3-501 (offense classes and maximum penalties)",READ,NEEDS_REVIEW,,2026-12-04,,Read whole 2026-12-04 (Ord. No. 4919). Classes by state counterpart; maximums by class; only the municipal offense maximum inflation-adjusted.

### edu-business-license-arvada
In `citations-local-CO.csv`, add:
> edu-business-license-arvada,LANDLORD_EDUCATION,0803455,Arvada City Code § 1-5 (general penalty),READ,NEEDS_REVIEW,,2026-12-04,,"Read whole 2026-12-04. Fine up to $2,650, imprisonment up to 364 days, or both (a); inflation adjustment each January 1 (c); each day a separate offense (d)."
In `citations-local-CO.csv`, add:
> edu-business-license-arvada,LANDLORD_EDUCATION,0803455,"Arvada City Code §§ 62-1-104(b)(1), 62-1.3-501 (offense classes and maximum penalties)",READ,NEEDS_REVIEW,,2026-12-04,,Read whole 2026-12-04 (Ord. No. 4919). Classes by state counterpart; maximums by class; only the municipal offense maximum inflation-adjusted.

### edu-contractor-license-arvada
In `citations-local-CO.csv`, add:
> edu-contractor-license-arvada,LANDLORD_EDUCATION,0803455,Arvada City Code § 1-5 (general penalty),READ,NEEDS_REVIEW,,2026-12-04,,"Read whole 2026-12-04. Fine up to $2,650, imprisonment up to 364 days, or both (a); inflation adjustment each January 1 (c); each day a separate offense (d)."
In `citations-local-CO.csv`, add:
> edu-contractor-license-arvada,LANDLORD_EDUCATION,0803455,"Arvada City Code §§ 62-1-104(b)(1), 62-1.3-501 (offense classes and maximum penalties)",READ,NEEDS_REVIEW,,2026-12-04,,Read whole 2026-12-04 (Ord. No. 4919). Classes by state counterpart; maximums by class; only the municipal offense maximum inflation-adjusted.
In `citations-local-CO.csv`, add:
> edu-contractor-license-arvada,LANDLORD_EDUCATION,0803455,Arvada City Code § 18-74(a)(5) (Class H homeowner's limited building license),READ,NEEDS_REVIEW,,2026-12-04,,"Read 2026-12-04 (round 1). Issued to an individual, limited to building a single-family residence or ADU to be owned and occupied by the licensee; named as the exception in 18-71(a)(1)."

