# Round 3 (last) check: Boulder disclosure rows (2026-12-03)

Rows: `edu-required-disclosures-boulder` (LANDLORD_EDUCATION) and `city-rental-disclosures-boulder` (LEASE_CLAUSE, LEGAL_DUTY), as they stand in `local-clauses-CO.csv` today. No CSV was edited.

Sources read from disk:
- B.R.C. 12-2-1 to 12-2-9 whole (`code/p3.txt` 48311-48520), 1-2-1 "rental property" (`p1.txt` 4575).
- 10-2.5-1 to 10-2.5-11 whole, including 10-2.5-2's definitions (`p3.txt` 39924-40245).
- 5-10-6 (Reserved; repealed by Ord. 8393), 5-11-1 to 5-11-3 (`p2.txt` 20654-20735).
- 6-14-13(a), 6-16-13(a) (`p2.txt` 25426, 27040), 6-3-3 (a)-(d) (`p2.txt` 22299), 5-4-12, 5-4-16 (a)-(e), 7-6-13(a)(1).
- Ord. 8780's text for 5-4-16, 6-2-3, 6-3-3, 6-3-12, 8-2-13 (`ord-8780.txt` 2540-2920) and `boulder-ord-8780-read-2026-12-03.md`.
- City form m16435 (`m16435.txt`) whole.
- IPMC 2024 404 transcript and `s10-2-2.txt` (101.3, 404 "No changes").
- C.R.S. 38-12-1303(1)-(2).

Result: **0 serious, 5 minor.**

## 1. 12-2-4 sentence by sentence

Both rows match (a)(1)(A)-(I), (b), (c), (d) and (e), apart from the findings below. Notes:
- The clause relies on the city form for (B), (C) and (I). The form m16435 covers every section (B) and (C) name: 5-3-11, 5-6-6, 5-4-12, 5-4-16, chapter 5-9 (as 5-9-3, -5, -6), 6-2-3, 6-3-3(a) and (b), 6-3-12, 8-2-13 and 7-6-13(a)(1). It also prints 12-2-9(a) in full and has the every-tenant signature line. Items 1-5 cover (A), (D), (E), (F), (G) and (H). Every required item is present.
- Edu row's 12-2-4(c), (d), (e), 12-2-8, 12-2-9(a)(2) and 1-2-1 sentences: correct.
- Edu row's IPMC sentences match the 2024 transcript: 404.4.1, 404.4.4, Table 404.5 (living room 120/120/150; dining none/80/100), 404.5.1, 404.5.2 and 404.6. The 101.3 sentence matches s10-2-2.txt.

## 2. Sections named, and the renumbering notes

All correct:
- 5-10-6 is "Reserved" (repealed by Ord. 8393, 2020). The odor rule is 5-11-3, "Cannabis Odor Emissions", and the row's summary of (a) and (c) is right.
- The six-plant limit is 6-14-13(a)(6) (medical) and 6-16-13(a)(5) (recreational). 6-16-13(a)(4) is now the under-the-influence item, so 12-2-4's cite is stale, as both rows say.
- 6-3-3(b) now binds "every owner of any property" and covers recyclables and compostables. It keeps the biweekly rule for rental properties.
- 10-2.5-5 is "Notices for Public Nuisance" (notice to abate) and 10-2.5-6 is "Notices for Chronic Nuisance Property" (warning notice (a), notice (b)). Both were enacted by Ord. 8637 (2024).

## 3. The (G) fix

Accurate in both rows. One further support, not an error: 10-2.5-2 defines "Notice of violation" as a written notice that the parcel may face proceedings "if the remaining number of public nuisance violations needed to declare the parcel a chronic nuisance property ... occur". That is the 10-2.5-6(a) warning notice. It supports reading (G) as written: 10-2.5-6 notices for certain, with 10-2.5-5 notices "for the courts".

The clause discloses both kinds, so it works under either reading of which notices count. It does not yet work under every reading of which property counts (finding m1).

## 4. Findings

### m1 (MINOR), clause item 4: "concerning the Premises" narrows (G)

Source, 12-2-4(a)(1)(G): "Notification to tenants of the date and nature of any violations of law during the preceding twenty-four months for which the owner, manager or operator has received written notice of violation pursuant to Section 10-2.5-6".

There is no "Premises" limit in (G). The notices are issued per parcel:
- 10-2.5-2: "Parcel or property means any lot or other unit of real property, including, without limitation, individual dwelling units or any combination of contiguous lots or units owned by the same person or persons."
- 10-2.5-6(d)(1): in a multi-unit building, the notice names "the unit or units involved, where known".

The Lease's "Premises" is the unit. So a notice on the building, or on another unit of the same parcel, could fall outside item 4 and go undisclosed.

Current: "4. Violations of law concerning the Premises during the 24 months before the date of this Lease for which"

Replace with: "4. Violations of law concerning the Premises, or the building or parcel that includes them, during the 24 months before the date of this Lease for which"

(The education row already states (G) without a Premises limit; no change there.)

### m2 (MINOR), clause item 5: the odor rule is narrowed to the unit and drops "person"

Source, 5-11-3(a): "No person, tenant, occupant, or property owner shall permit the emission of cannabis odor from any source to result in detectable odors that leave the premises upon which they originated and interfere with the reasonable and comfortable use and enjoyment of another's property."

Source, 5-11-3(c): "... if cannabis odor is detectable outside the premises."

The code's "premises" is the premises where the odor originated, not the Lease's defined "Premises" (the unit). Stated as the city's rule, the capitalized term may overstate it, since odor reaching a shared hallway would count, and it drops "person" (guests).

Current: "5. No tenant, occupant or owner may let cannabis odor leave the Premises and interfere with the reasonable and comfortable use and enjoyment of another's property; cannabis odor detectable outside the Premises is deemed to interfere (Boulder Revised Code section 5-11-3; section 12-2-4 cites it as former section 5-10-6)."

Replace with: "5. No person, tenant, occupant or property owner may permit cannabis odor to leave the premises where it originates and interfere with the reasonable and comfortable use and enjoyment of another's property; cannabis odor detectable outside those premises is deemed to interfere (Boulder Revised Code section 5-11-3; section 12-2-4 cites it as former section 5-10-6)."

### m3 (MINOR), clause variables not yet defined

`{{nuisance_notices_received}}` (used as `{{#nuisance_notices_received:no}}` / `:yes}}`) and `{{nuisance_violation_notices}}` have no field in `backend/src/lib/clauseFields.js` and no SOURCE in `clauseVariables.js`. The other three variables exist: `max_occupants` (clauseFields.js:213), and `tenant_names` and `occupant_names` (clauseVariables.js:1155, 1161; occupant_names prints "no additional occupants identified in this Lease" when none, which reads correctly in item 1).

Before activation, add two fields at place `lease.clause`:
- A `pickOne` field `nuisance_notices_received` with choices `no` / `yes`. Unpicked, it holds the PDF, matching the row's note.
- A text field `nuisance_violation_notices`, labeled "Date and nature of each violation", shown only when the answer is `yes` and warning if blank.

Also list both in backlog M.14.

### m4 (MINOR), education row: 5-4-12 paraphrase

Source, 5-4-12(a)-(b): "No person shall deposit ... any trash ... in any receptacle designated or designed for the deposit of such materials without the express or implied consent of the owner ... there is no such consent when the deposit contravenes a sign that is posted on or near the receptacle".

Current: "trash left against a sign (5-4-12)"

Replace with: "putting trash in someone else's container against a posted sign (5-4-12)"

The current words read as trash physically left against a sign.

### m5 (MINOR), education row citation gap

The row cites "IPMC 404.4.1, 404.4.4, 404.5, 404.5.1, 404.5.2, 404.6". Its citation row (citations-local-CO.csv line 378) lists "404.4.1, 404.4.4, 404.5, 404.5.1, 404.6" and omits 404.5.2.

Current: "2024 International Property Maintenance Code § 404 (404.4.1, 404.4.4, 404.5, 404.5.1, 404.6)"

Replace with: "2024 International Property Maintenance Code § 404 (404.4.1, 404.4.4, 404.5, 404.5.1, 404.5.2, 404.6)"

That is its only citation row. The B.R.C. sections the row rests on (12-2-4, 12-2-8, 12-2-9(a), 1-2-1, 10-2.5-5, 10-2.5-6, 10-2-2) have no rows under its clause_id. The rows below can be copied with clause_id `edu-required-disclosures-boulder` and content_type LANDLORD_EDUCATION.

## 5. Ord. 8780

No sentence in either row relies on anything 8780 changed:
- 8780 adds or removes civil-penalty subsections in 5-4-16 (new (h)), 6-2-3 ((b) struck), 6-3-3 ((e) struck) and 6-3-12 ((e) struck), and reletters what follows.
- It raises 8-2-13(d)'s administrative charge.
- 6-3-3(b) isn't reprinted, so it is unchanged, and the struck subsections don't touch (b)'s letter.
- Neither row states a penalty or administrative figure from those sections.
- The city form's own penalty text (the "*" note, $100/$250/$500 after a Notice of Agency Action) now misdescribes 6-2-3, 6-3-3 and 6-3-12, whose schedules 8780 struck. The clause attaches the form unaltered (as (I) requires) and the rows don't repeat its penalty text, so this is not a row error. Recheck the city's current form before activation, as the clause's notes already say.

## 6. Citation rows for `city-rental-disclosures-boulder`

Format: clause_id,content_type,jurisdiction,citation,citation_status,verification_status,effective_from,last_checked,supersedes,notes

```
city-rental-disclosures-boulder,LEASE_CLAUSE,0807850,B.R.C. 1981 § 12-2-4 (Written Disclosures Required),READ,NEEDS_REVIEW,,2026-12-03,,"Read whole 2026-12-03 (p3.txt). (a)(1)(A)-(I) nine items in a lease or other signed instrument before occupancy; (b) city form optional; (c) occupant list; (d) $500 cap per proceeding; (e) no change to rights beyond disclosure. (G) cites 10-2.5-6 by its pre-2024 title; (H) cites repealed 5-10-6 and 6-16-13(a)(4) (now (a)(5)). Not amended by Ord. 8780."
city-rental-disclosures-boulder,LEASE_CLAUSE,0807850,"B.R.C. 1981 §§ 12-2-2 (Definitions), 12-2-6 (Return of Accrued Interest), 12-2-7 (Interest Rate on Security Deposits)",READ,NEEDS_REVIEW,,2026-12-03,,"Read whole 2026-12-03 (p3.txt). Simple interest on the full deposit; rate set each Dec. 15 for deposits given the next calendar year, multi-year tenancies by year (12-2-7(a), (c)); return within one month per state law (12-2-6(a))."
city-rental-disclosures-boulder,LEASE_CLAUSE,0807850,B.R.C. 1981 § 12-2-9 (Eviction Prevention and Rental Assistance Services),READ,NEEDS_REVIEW,,2026-12-03,,"Read whole 2026-12-03 (p3.txt). (a)'s text is printed in full in city form m16435, which the clause attaches for 12-2-4(a)(1)(I)."
city-rental-disclosures-boulder,LEASE_CLAUSE,0807850,B.R.C. 1981 § 12-2-8 (Waiver Void),READ,NEEDS_REVIEW,,2026-12-03,,Read whole 2026-12-03 (p3.txt).
city-rental-disclosures-boulder,LEASE_CLAUSE,0807850,"B.R.C. 1981 §§ 10-2.5-2 (Definitions), 10-2.5-5 (Notices for Public Nuisance), 10-2.5-6 (Notices for Chronic Nuisance Property)",READ,NEEDS_REVIEW,,2026-12-03,,"Read whole 2026-12-03 (p3.txt; Ord. 8637, 2024). 10-2.5-2 defines notice of violation (the 10-2.5-6(a) warning) and parcel (units or contiguous lots of one owner). Item 4 discloses both kinds of notice; reach to 10-2.5-5 is for the courts."
city-rental-disclosures-boulder,LEASE_CLAUSE,0807850,B.R.C. 1981 § 5-11-3 (Cannabis Odor Emissions),READ,NEEDS_REVIEW,,2026-12-03,,"Read whole 2026-12-03 (p2.txt; Ord. 8393, 2020). Replaces 5-10-6 (Reserved), which 12-2-4(a)(1)(H) still cites."
city-rental-disclosures-boulder,LEASE_CLAUSE,0807850,"B.R.C. 1981 §§ 6-14-13(a)(6), 6-16-13(a)(5) (six-plant limit)",READ,NEEDS_REVIEW,,2026-12-03,,"Paragraphs read 2026-12-03 (p2.txt), with each subsection (a) whole. 6-14-13(a)(6) has an affirmative defense for plants in a licensed medical marijuana business. 12-2-4 cites 6-16-13(a)(4), now the under-the-influence item."
city-rental-disclosures-boulder,LEASE_CLAUSE,0807850,"City of Boulder, Rental Unit Lease Disclosure (form m16435, bouldercolorado.gov/media/16435)",READ,NEEDS_REVIEW,,2026-12-03,,"Saved copy read whole 2026-12-03 (~/local-corpus-build/CO/boulder/m16435.txt). Covers 12-2-4(a)(1)(A)-(F), (I); lacks (G) and the odor rule; its penalty note predates Ord. 8780's removal of the 6-2-3, 6-3-3 and 6-3-12 schedules. Recheck the city's current version before activation."
city-rental-disclosures-boulder,LEASE_CLAUSE,0807850,C.R.S. § 38-12-1303(1)-(2),READ,NEEDS_REVIEW,,2026-12-03,,"Subsections (1) and (2) read 2026-12-03 (crs2026-title-38.txt): cause only as listed, including 13-40-104(1)(e) material violation and (1)(j) nuisance or disturbance. Rest of the section not read."
city-rental-disclosures-boulder,LEASE_CLAUSE,0807850,C.R.S. § 13-40-104,LEAD,NEEDS_REVIEW,,2026-12-03,,Cited by the clause's limiting sentence; not read in this check (only reached through 38-12-1303(2)).
```
