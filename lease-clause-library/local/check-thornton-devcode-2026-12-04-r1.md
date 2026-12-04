# Independent check, round 1 (SOP rule 80): 7 Thornton rows redrafted or added against the 2025 Development Code, 2026-12-04

Checker: a fresh agent that drafted none of the rows. Read only: no CSV edits, nothing fetched. Sources, all from disk:
- 2025 Development Code (Ord. No. 3742, effective September 1, 2025), `~/local-corpus-build/CO/thornton/devcode-2026-12-04/development-code.txt`, sections printed with `tools/devsec.py`; use-table cells placed by `pdftotext -layout` and, for Table 18-168.7, by `pdftotext -bbox` word boxes (p. 179). Sections read whole: 18-18; 18-19; 18-42; 18-46; 18-162; 18-167; 18-271; 18-272; 18-273; 18-286; 18-333; 18-335; 18-339; 18-352; 18-648; Table 18-168.5 (p. 177); Table 18-168.7 (pp. 179-180); Tables 18-334.1 (pp. 274-275); Table 18-650.1 (ADU, lodging rows); 18-831(ff); 18-839(v). Whole-text searches for "guest room", "lodging use", "habitation", "rooming", "boarding", "DRCOG".
- City Code (Municode, Supp. No. 65), `code-2026-12-03/derived/columns.txt` with `tools/sec.py`: 1-8; 1-13 to 1-19; 26-466 to 26-468; 38-972; 10-236 and 10-262 (South Thornton URA non-residential code, not applicable to homes).
- 2026 C.R.S. (`~/local-corpus-build/CO/_state/statutes/`): 29-20-111 (whole); 29-35-402 (whole); 29-35-403 (whole).
- The 12 VERIFIED Thornton rows (titles; `edu-vehicles-parking-thornton` and `edu-nuisance-property-thornton` read whole); the decision log's "Thornton: 2025 Development Code, held rows redrafted (2026-12-04)"; `thornton-devcode-2025-findings-2026-12-04.md`; the 37 citation rows for the 7 rows.

**Result: 2 serious and 4 minor findings in 5 rows (10 bodyText or title replacements, 3 row-notes replacements, 5 citation-note replacements, 3 citation rows added); 2 rows OK (`edu-lodging-tax-thornton`, `edu-household-definition-thornton`).**

- **Quotes** match the saved text in every row: 18-272(a), 18-339(l), 18-339(n)(1)c, 18-648(b)(3)a.1, 18-831(ff), 38-972(d)(2), (d)(3), 26-467's conditions (paraphrased, matching).
- **Use-table columns:** Table 18-334.1 prints "blank" in each empty cell, so the layout copy places them exactly: Short-Term Rental P in RE, RL, RM, ER, AG, SFD-L, S in MH-L, RH, MU, TOD; Accessory Dwelling Unit P in RE, RL, RM, RH, AG, SFD-L. Table 18-168.5: Boarding / Rooming House S under RH, MU, TOD only. All as the rows say. Table 18-168.7 (word boxes): Dwelling, 1 Unit Detached is P in RE, RL, RM, ER, AG, SFD-L and L in TOD (used in the ADU finding).
- **Penalties** match each section's own penalty: 18-352(b) names 1-8(a) (fine only); 26-468(c) names 1-8(a); 38-972 sets none, so 1-8(c) gives 1-8(b); 1-15(a)(3) (up to ten days), 1-16(d) (each day), 1-18(a) ($150/$500/$1,000), 1-19(c) (lien); 18-19(b), (c); 18-42(c). 18-168, 18-272, 18-339 and 18-352 all sit between the Article IV and Article V headings, so 1-13(b)(3) reaches 18-272, 18-339 and 18-352 (and 18-168's tables); 18-648 is in Article IX and isn't listed.
- **Drafter's open points:**
  - 18-19(c) against 1-8(c) and 1-13(b): the "for the courts" sentences may stay. 1-13(c) and 1-18(d) make the remedies cumulative, and 18-18(b) keeps "the remedies and penalties provided by this Code and State law", so the cautious reading (1-8(b) may also apply) is the one the rows give. For 18-648 the mismatch is real: 1-14 defines a "code violation" as one listed in 1-13(b). The parking row states it that way.
  - "Guest room" is undefined, but the code's use categories bear on the question the boarding row calls open (serious finding below).
  - "Permanent habitation": undefined. The only other uses of "habitation" are 18-162(b)(5), (7) and a manufactured-home definition. The row's cautious course is right.
  - Subject jurisdiction: nothing on disk settles the state demography office's figure or MPO membership. The Development Code names DRCOG only as the source of a regional trail plan. "Appears to be one" stays.
  - Household row: keep it. The Municode publication still prints the 2011 four-person cap, and the row is accurate. Also checked: Chapter 10's occupancy limits (10-262) are part of the South Thornton URA non-residential code (10-236(b)), so they don't apply to homes.
  - 18-335(c)'s five-percent limit against a whole-home short-term rental: agreed, not stated. 18-335(c) opens "Except as otherwise provided in this chapter", and 18-352(f)(1) permits "All or a portion" of the listed dwellings.
  - IBC Table 1004.1 is quoted only: fine.
- **City exceptions against the state rule on the same subject:**
  - Owner occupancy for ADUs (stated; 29-35-403(2)(b)).
  - ADU districts and ADU parking (not stated; serious finding below).
  - An STR rule for an ADU lot: 403(3)(g) allows it, so 18-352(f)(2) stands.
  - Household limits: 29-20-111(3) is stated.
  - Sexually violent predator distances: no state rule on the subject.
  - Lodging tax: a home-rule city tax, separate from the state's.
- **No contradiction with the VERIFIED rows,** but one needs tying together. Chapter 38's 38-430 (in `edu-vehicles-parking-thornton`) allows RVs "in the driveway, or in the side or rear yard on a durable, drainable surface". 18-648(b)(3) is narrower. The parking row's "still apply" should say to follow both (minor finding below).
- **No row says local law overrides state law.** No title or bodyText carries research notes, process words, rule numbers or row ids. Each source a bodyText cites has a citation row, except those the fixes below add.

## FINDINGS

### edu-accessory-dwelling-thornton: SERIOUS (state law also controls over the city's ADU district list and its ADU parking minimum; the row states only owner occupancy)

Source, C.R.S. 29-35-403(1): "On or after June 30, 2025, a subject jurisdiction shall allow, subject to an administrative approval process, one accessory dwelling unit as an accessory use to a single-unit detached dwelling in any part of the subject jurisdiction where the jurisdiction allows single-unit detached dwellings."

Source, C.R.S. 29-35-403(2)(a): a subject jurisdiction shall not "Require the construction of a new off-street parking space in connection with the construction or conversion of an accessory dwelling unit, except as described in subsections (3)(a) and (3)(b) of this section".

Source, Table 18-168.7 (word boxes, p. 179): Dwelling, 1 Unit Detached is P in RE, RL, RM, ER, AG and SFD-L and L in TOD. Table 18-334.1: Accessory Dwelling Unit is blank in ER and TOD.

Source, Table 18-650.1: "Accessory Dwelling Unit 1/accessory dwelling unit".

Source, T.C.C. 18-333(7): "The POS, PD-L, NW-O, DR, MC-L, and PD-O Districts are not included in Table 18-334.1."

The row says the city allows ADUs only in six districts and requires "its parking on the same lot". It says the state law controls only over owner occupancy. In ER and TOD, where the city allows detached houses but not ADUs, the state requires an ADU to be allowed. The state also bars a new-space parking minimum except in 403(3)(a), (b)'s cases. These are city rules the state bars, and this round is told to treat that the same way as owner occupancy. The drafter's note calls the district question "not a landlord's question". But an owner in the ER district deciding whether an ADU can be built and rented is exactly the landlord's question. Rated serious under the "state rule controls" rule. The row also says "only ... in" six districts, but the planned development districts aren't in the table at all.

Replace:
> in the RE, RL, RM, RH, AG and SFD-L districts (Thornton City Code sections 18-339(c), (e), 18-334, Table 18-334.1).
with:
> in the RE, RL, RM, RH, AG and SFD-L districts; planned development (PD) districts and a few others aren't in the table and follow their own approvals or sections (Thornton City Code sections 18-339(c), (e), 18-333(7), 18-334, Table 18-334.1).

Replace:
> Where the state law applies, it controls over the city's continuing owner-occupancy rule and the deed restriction's occupancy condition, unless
with:
> The same law requires a subject jurisdiction to allow one accessory dwelling unit, subject to an administrative approval process, as an accessory use to a detached house anywhere it allows detached houses. It also bars requiring a new off-street parking space for the unit, except designating an existing space or, on some parcels without one, one new space (C.R.S. 29-35-403(1), (2)(a), (3)(a), (b)). Thornton's use tables allow detached houses in the ER district, and as a limited use in the TOD district, where its accessory use table doesn't list accessory dwelling units, and its parking table calls for one space per accessory dwelling unit (sections 18-168, Table 18-168.7, 18-650, Table 18-650.1). Where the state law applies, it controls over the city's continuing owner-occupancy rule, the deed restriction's occupancy condition, the district list and the parking requirement, to the extent they conflict with it, unless

Replace:
> 403(1) (a subject jurisdiction must allow one ADU wherever it allows single-unit detached dwellings) is left to the state entry; whether Thornton's district list (ADU in six districts; Dwelling, 1 Unit Detached is listed in more) meets it is not a landlord's question and not stated.
with:
> 403(1) and 403(2)(a) stated (round 1): Dwelling, 1 Unit Detached is P in ER and L in TOD (Table 18-168.7, word boxes p. 179) where Table 18-334.1 leaves ADU blank, and Table 18-650.1 requires 1 space per ADU; the row says the state law controls to the extent of conflict. PD and other districts outside the table noted (18-333(7)).

In `citations-local-CO.csv`, in `notes`, replace:
> P in RE, RL, RM, RH, AG, SFD-L; blank elsewhere.
with:
> P in RE, RL, RM, RH, AG, SFD-L; blank elsewhere. POS, PD-L, NW-O, DR, MC-L and PD-O are not in the table; their uses follow 18-111, 18-113, 18-62, 18-131 and 18-125 (18-333(7)).

In `citations-local-CO.csv`, in `notes`, replace:
> except proof of residence at application to build or convert or for an STR license.
with:
> except proof of residence at application to build or convert or for an STR license (403(2)(b)); one ADU allowed, by administrative approval, wherever single-unit detached dwellings are allowed (403(1)); no new off-street parking space required except as 403(3)(a), (b) allow (403(2)(a)); local STR rules for an ADU lot allowed (403(3)(g)); exempt parcels excluded (403(4)).

In `citations-local-CO.csv`, add:
> edu-accessory-dwelling-thornton,LANDLORD_EDUCATION,0877290,"Thornton City Code § 18-168 (Table 18-168.7, residential uses)",READ,NEEDS_REVIEW,,2026-12-04,,"Read 2026-12-04 in the 2025 Development Code (Ord. No. 3742); columns checked against pdftotext word boxes (p. 179). Dwelling, 1 Unit Detached: P in RE, RL, RM, ER, AG, SFD-L; L in TOD; blank elsewhere."

In `citations-local-CO.csv`, add:
> edu-accessory-dwelling-thornton,LANDLORD_EDUCATION,0877290,"Thornton City Code § 18-650 (Table 18-650.1, required vehicle parking)",READ,NEEDS_REVIEW,,2026-12-04,,"Read 2026-12-04 in the 2025 Development Code (Ord. No. 3742), table row for Accessory Dwelling Unit: 1 per accessory dwelling unit."

### edu-boarding-rooming-house-thornton: SERIOUS (the code isn't silent on length of stay: it places boarding houses among lodging uses, "short-term human habitation", against residential uses' "long-term human habitation by means of ownership or rental")

Source, T.C.C. 18-162(b)(5): "Lodging. Premises for short-term human habitation, including daily and weekly rental."

Source, T.C.C. 18-162(b)(7): "Residential. Premises for long-term human habitation by means of ownership or rental."

Source, T.C.C. 18-839(v): "Lodging Uses. Those uses listed in Division 6 of Article IV of this chapter." (18-272 is in Division 6.)

The row's central sentence says the code doesn't "say whether long-term leases of individual rooms count". It also says that "On its words" renting two or more rooms separately "could make the home a boarding or rooming house". The code's own use categories point the other way. Lodging is for short-term habitation, and long-term rental is a residential use. The definition in 18-272(a) still names no length of stay, so the question stays open. But the row states the rule wider than the code and leaves out the text that cuts against it. The title states the wide reading as settled. The cautious course can stay.

Replace:
> Renting Two to Five Rooms Separately Is a Boarding House, Allowed Only in Three Districts With a Special Use Permit
with:
> Boarding and Rooming Houses (Two to Five Rooms Rented Separately): Only in Three Districts, With a Special Use Permit

Replace:
> The code doesn't define a guest room or say whether long-term leases of individual rooms count. On its words, renting two or more rooms in one home separately to different occupants could make the home a boarding or rooming house.
with:
> The code doesn't define a guest room. It lists boarding and rooming houses among its lodging uses, which it describes as "Premises for short-term human habitation, including daily and weekly rental", while residential uses are "Premises for long-term human habitation by means of ownership or rental" (sections 18-162(b)(5), (7), 18-839(v)). So long-term leases of separate rooms look more like a residential use. But the boarding house definition itself sets no length of stay, so whether long-term leases of two or more rooms in one home to different tenants can make it a boarding or rooming house is for the courts.

Replace:
> and the use sits among lodging uses;
with:
> and the use sits among lodging uses, which 18-162(b)(5) describes as 'Premises for short-term human habitation, including daily and weekly rental' (residential: long-term habitation by ownership or rental, (b)(7)); round 1 states both and leaves long-term room leases for the courts;

In `citations-local-CO.csv`, add:
> edu-boarding-rooming-house-thornton,LANDLORD_EDUCATION,0877290,"Thornton City Code §§ 18-162(b), 18-839(v) (use categories; lodging uses)",READ,NEEDS_REVIEW,,2026-12-04,,"Read 2026-12-04 in the 2025 Development Code (Ord. No. 3742). Lodging: premises for short-term human habitation, including daily and weekly rental (18-162(b)(5)); residential: premises for long-term human habitation by means of ownership or rental (18-162(b)(7)); lodging uses are those in Article IV, Division 6 (18-839(v))."

Minor, same row: the row says the use "isn't allowed in any other district", but the tables leave out six districts, among them the planned development districts, whose uses are set by their own approvals (18-167(a)(7)).

Replace:
> it isn't allowed in any other district (sections 18-167(a), 18-168, Table 18-168.5).
with:
> it isn't allowed in any other district the table lists (sections 18-167(a), 18-168, Table 18-168.5). Planned development (PD) districts and a few others aren't in the table and follow their own approvals or sections (section 18-167(a)(7)).

In `citations-local-CO.csv`, in `notes`, replace:
> S (special use permit, 18-59) in RH, MU, TOD; blank (not permitted) elsewhere.
with:
> S (special use permit, 18-59) in RH, MU, TOD; blank (not permitted) elsewhere. DR, MC-L, POS, PD-L, NW-O and PD-O are not in the tables; their uses follow 18-111, 18-125, 18-113, 18-62 and 18-131 (18-167(a)(7)).

### edu-short-term-rental-thornton: MINOR (districts outside the table)

Source, T.C.C. 18-333(7): "The POS, PD-L, NW-O, DR, MC-L, and PD-O Districts are not included in Table 18-334.1. The allowed uses in these districts shall be as detailed below". PD-L and PD-O uses are set "through the PD approval process", and NW-O uses are "the uses allowed in the underlying base district".

"And not in any other district" goes further than the table. Everything else in the row matches 18-46 and 18-352, including the 2/3/4 renewal rule, the 14-day cure, the hearing grounds, the two-year and five-year bars, and the occupancy, safety, insurance and posting rules.

Replace:
> and not in any other district (sections 18-333, 18-334, Table 18-334.1).
with:
> and not in any other district the table lists (sections 18-333, 18-334, Table 18-334.1). Planned development (PD) districts and a few others aren't in the table and follow their own approvals or sections (section 18-333(7)).

In `citations-local-CO.csv`, in `notes`, replace:
> S in MH-L, RH, MU, TOD; blank elsewhere.
with:
> S in MH-L, RH, MU, TOD; blank elsewhere. POS, PD-L, NW-O, DR, MC-L and PD-O are not in the table; their uses follow 18-111, 18-113, 18-62, 18-131 and 18-125 (18-333(7)).

### edu-yard-parking-rv-living-thornton: MINOR (exceptions and the Eastlake table left out; tie to the verified vehicles row)

Source, T.C.C. 18-648(b): parking "shall be limited in location as detailed in this subsection and Table 18-648.1 unless otherwise approved as an Administrative Adjustment in accordance with Section 18-36 due to lack of feasible vehicular access to allowed locations"; (c) has the same exception.

Source, 18-648(d), Table 18-648.3: in ER, outdoor parking in every yard is "allowed on a driveway or parking pad only".

Source, 18-648(b)(3)a.3: "When not stored on the primary driveway, a second access shall be required to obtain approval of a secondary driveway."

Source, 18-648(b)(3)c: "RVs, trailers, boats, and motor homes shall adhere to applicable standards in Chapter 38."

The row leaves out the exception and the Eastlake residential district. Its "still apply" sits beside the verified row's wider "in the driveway, or in the side or rear yard on a durable, drainable surface" (38-430). A landlord reading both should know to meet both. The Category 1 and Category 3 bullets, the RV storage list and the penalty paragraph otherwise match.

Replace:
> (Thornton City Code section 18-648(b), Table 18-648.1):
with:
> (Thornton City Code section 18-648(b), Table 18-648.1), unless the city approves an administrative adjustment because no allowed location has feasible vehicle access (section 18-648(b), (c)):

Replace:
> follow similar limits (section 18-648(c), Table 18-648.2).
with:
> follow similar limits (section 18-648(c), Table 18-648.2). The Eastlake districts have their own table; in the ER district, parking in every yard is on a driveway or parking pad only (section 18-648(d), Table 18-648.3).

Replace:
> leading to a parking pad, second driveway, drive aisle or alley,
with:
> leading to a parking pad, second driveway, drive aisle or alley (a second driveway needs its own approved access),

Replace:
> The city's other vehicle rules still apply (section 18-648(b)(3); see the entry on vehicles, RVs and trailers).
with:
> The city's other vehicle rules still apply, so follow both: these storage places are narrower than the driveway or durable side or rear yard surface those rules allow (section 18-648(b)(3); see the entry on vehicles, RVs and trailers).

In `citations-local-CO.csv`, in `notes`, replace:
> RV, trailer, boat and motor home storage, no permanent habitation, 30 by 10 ft, not blocking access, Chapter 38 standards (b)(3);
with:
> RV, trailer, boat and motor home storage, no permanent habitation, 30 by 10 ft, not blocking access, Chapter 38 standards (b)(3); second access needed for a secondary driveway ((b)(3)a.3); administrative adjustment under 18-36 where no allowed location has feasible vehicle access ((b), (c)); Eastlake districts, Table 18-648.3 (d);

### edu-registered-offenders-thornton: MINOR (stray fragment in the row notes)

The bodyText matches 38-972(c), (d), (e)(2), (f) and 18-286(a), (b). The notes carry a leftover fragment from the removed 18-901 sentence.

Replace:
> or of a second registrant.(3), which is current, Ord. No. 3753.) Penalties:
with:
> or of a second registrant. Penalties:

### edu-lodging-tax-thornton: OK

26-466(1) to (4), 26-467 (written agreement before occupancy, at least 30 consecutive days), 26-468(a) to (c) (10 percent, interest, 1-8(a)) match. The 18-46(c)(4)c and 18-352(k) sentences match the 2025 text.

### edu-household-definition-thornton: OK

No family or household definition is in Article XIII. 18-831(ff) is quoted exactly. 29-20-111(3), (4) are stated as read. The pointers to the boarding house, offender and short-term rental entries are accurate.
