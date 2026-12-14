# La Junta city (GEOID 0842110): independent check, round 2 (2026-12-14)

Scope: the 9 La Junta rows in `local-clauses-CO.csv` (ids ending `-la-junta`; all NEEDS_REVIEW, inactive, ADDS) and their 28 lines in `citations-local-CO.csv`, as left by "La Junta city: round 1 applied (2026-12-14)". I didn't draft these rows, run round 1 or apply it. Focus: every passage round 1 changed, read against its source, and the applier's 4 questions; then a lighter pass over all 9 rows, the lease clause included. I edited no row and made no web request.

**Result: 0 serious and 4 minor findings.** Five rows and the lease clause can close now; three rows close after their fixes (exact text below). Every round 1 fix was applied as written or as the log describes, and each changed passage matches its source.

## What I read

- **Page images** (pdftoppm, viewed): Zoning Ordinance PDF page 39, Table 17-B, my own 200 dpi render (residential rows: Accessory dwelling units C P P P C C N C; Single-family dwelling units P P P P C C N N; Rooming or boarding houses N N N C C C N N; Short-term rentals P P P P P P N N); Board of Utilities Commissioners Policies pages 12 (1.11), 14 (2.5), 60 (22.1(f)), my own 80 dpi renders, and `derived/img/ub-27.png` (4.3(b)(1) to (5), (c)); Vacant Building Registration Form `derived/img/vac-2.png`.
- **Text:** Zoning Ordinance (`txt/DC280_Zoning-Ordinance-PDF.txt`): 17.10.080 Boarding or Rooming House, Dwelling, Dwelling Unit Accessory, Family, Rooming House, Single-Family Dwelling ("a detached principal building"), Vacation rental; 17.20.060(D), (E); 17.30.020, 17.30.030; 17.40.150(A); Table 17-B notes; 17.40.190(C), (D). Policies (`txt/DC339.txt`): 1.11, 2.5, 2.9(a), 2.12, 2.13, 2.15, 4.2, 4.3, 22.1(f), 22.5, 28.3, 32.1, 32.2. Finance page, Streets page, the Stage 2 notice (DC319).
- **Statutes** (saved 2026 C.R.S., last match): 29-2-204(1) whole (title 29 line 7707); 39-26-704(3)(a), (b) (title 39); 29-35-402 and 403 whole (title 29 lines 37311 to 37600); 29-20-111 whole.
- **Models and parents:** Montrose's VERIFIED ADU row, Delta's VERIFIED household row, and `edu-rent-tax-co` (through `library.py join`).

## Findings

### Serious

None.

### Minor

**n1. Taxes on rent: 29-2-204(1) has two conditions; the row gives one** (`edu-lodging-tax-la-junta`; a passage round 1 rewrote).

- 29-2-204(1): the executive director shall collect a home rule jurisdiction's sales tax at its request "if: (a) The provisions of the sales tax ordinance ... correspond to the requirements of part 1 ...; and (b) No use tax is to be collected by the department except as provided in section 39-26-208." The rewritten sentence ("when the city's ordinance, apart from its local adoption procedures, corresponds ...") states (a) alone as the condition, which is wider than the statute. The row draws nothing from it, and the city's Finance page has the city collect its own use tax, so the fix changes no advice.
- **Fix:**
  1. Body: replace "corresponds to the state's requirements for the sales taxes of statutory local governments (C.R.S. 29-2-204(1))." with "corresponds to the state's requirements for the sales taxes of statutory local governments, and the state is to collect no use tax for the city except as C.R.S. 39-26-208 provides (C.R.S. 29-2-204(1))."
  2. Citation line "C.R.S. 29-2-204(1) (2026)": change its note to "State collects a home rule jurisdiction's sales tax at its request if its ordinance, apart from local adoption procedures, corresponds to part 1's requirements for statutory local governments (a) and the department collects no use tax for it except under 39-26-208 (b) (rounds 1 and 2)."

**n2. Accessory dwelling units: the C-1 and C-2 districts need their basis shown, and the floodplain is FEMA's** (`edu-accessory-dwelling-la-junta`; question 1).

- 403(1) reaches "any part of the subject jurisdiction where the jurisdiction allows single-unit detached dwellings". In R-1a single-family homes are permitted (P) and ADUs are conditional (C), so the sentence is plainly right there. In C-1 and C-2 single-family homes are themselves conditional. The ordinance's own words support naming those districts: "'C' indicates uses which are allowed, subject to conditional use review" (17.40.150(A)(2)). But whether a district where the home itself needs a hearing is one where the jurisdiction "allows" such homes is a reading the statute doesn't settle. The sentence puts all three districts on the same footing and should show the difference. (The city's "Single-Family Dwelling" is "a detached principal building", so it matches 402(20)'s "single-unit detached dwelling". I-1 has ADUs as C but single-family homes as N, so 403(1) doesn't reach it, and the row rightly leaves it out.)
- 402(9)(c) says a floodway or one hundred year floodplain "as identified by the federal emergency management agency"; the row drops who identifies it.
- **Fix:** replace "on a parcel it doesn't exempt (such as one in a floodway or a one hundred year floodplain), since June 30, 2025 a city must allow one ADU as an accessory use to a single-unit detached home, through an administrative approval process, anywhere it allows those homes, so the conditional use review the table requires in the R-1a, C-1 and C-2 districts, with its Planning Commission public hearing, may not hold (section 17.40.150(A)(2); C.R.S. 29-35-402(5), (9), 403(1), (4)); it may not require" with "on a parcel it doesn't exempt (such as one in a floodway or a one hundred year floodplain identified by the Federal Emergency Management Agency), since June 30, 2025 a city must allow one ADU as an accessory use to a single-unit detached home, through an administrative approval process with no public hearing, anywhere it allows those homes (C.R.S. 29-35-402(5), (9), 403(1), (4)). The table permits single-family homes in the R-1a district but makes an ADU there a conditional use, which goes to a Planning Commission public hearing (section 17.40.150(A)(2)), so that review may not hold in R-1a. In the C-1 and C-2 districts single-family homes are themselves a conditional use, which the ordinance calls "allowed, subject to conditional use review"; whether the state law reaches ADUs there is for the courts. Where the state law applies, a city also may not require". In the notes' Round 1 entry add: "Round 2 (n2): R-1a stated plainly; C-1 and C-2, where single-family homes are themselves conditional (17.40.150(A)(2): 'allowed, subject to conditional use review'), left to the courts; 402(9)(c)'s FEMA identification added."

**n3. City utilities: 1.11(b) applies only after a self-read meter, and lets the meter be moved** (`edu-city-utilities-la-junta`; a passage round 1 added).

- 1.11(b) (page 12 image): "If the previous owner or tenant was reading his/her own meter and using meter cards, and he/she sells or moves from the property, the new owner or tenant will have to relocate the meter or make the meter freely accessible before the City will grant new service to that customer." The row's "a new owner or tenant must make a meter freely accessible before the City grants new service" drops the condition and the choice to relocate. As written it reads as a rule for every new customer.
- **Fix:** replace "and a new owner or tenant must make a meter freely accessible before the City grants new service (1.11(a), (b))." with "and where the previous owner or tenant read their own meter, the new owner or tenant must relocate the meter or make it freely accessible before the City grants them new service (1.11(a), (b))."

**n4. City utilities: "Your lease can't change this: it binds your tenant, not the city." states a rule of contract law the Policies don't state** (`edu-city-utilities-la-junta`; question 3).

- 4.2 makes the owner jointly responsible "regardless of any change of tenancy or ownership", and 22.5 says "Delinquent bills shall be paid by the property owner". Neither speaks of leases binding only their parties. The point the landlord needs, that the lease's utility term doesn't move the owner's responsibility to the city, follows from 4.2 and 22.5 alone and can be put that way.
- **Fix:** replace "Your lease can't change this: it binds your tenant, not the city." with "Under the Policies this holds whatever your lease says about who pays the utilities." Notes: change "one sentence that a lease can't change 4.2 and 22.5" to "one sentence that 4.2 and 22.5 hold whatever the lease says about who pays (round 2, n4)".

## Questions for round 2

1. **ADU, C-1 and C-2.** R-1a is right as stated. For C-1 and C-2 the ordinance itself calls a conditional use "allowed, subject to conditional use review" (17.40.150(A)(2)), which supports naming them. But "where the jurisdiction allows single-unit detached dwellings" doesn't say whether a use needing its own hearing counts. Keep the districts, show that single-family homes are conditional there, and leave the reach to the courts (n2). That is no wider than the statute or Table 17-B. The row's cautious parking course works either way.
2. **"or have a disability".** It stays. The sentence is general fair housing guidance on applying the cap, not a statement about the ordinance. It is true (disability is a protected class under federal and Colorado fair housing law), it matches Delta's VERIFIED row word for word, and it points to Colorado's permitted-occupants entry. It doesn't claim the La Junta cap concerns disability.
3. **"Your lease can't change this".** Say only what the Policies support (n4).
4. **"hasn't reached".** It doesn't overstate. The sentence states the statute's rule for any local sales tax based on the state's, with "unless ... expressly subjected" as its exception. The next sentence says the city's pages don't say whether La Junta's chapter expressly taxes such stays and says where to check. So nothing is said about La Junta's own tax. The tense and the exception match the parent `edu-rent-tax-co` ("since January 1, 2021 that exemption also applies ... unless the local government expressly taxed it when it adopted or amended its ordinance"). 39-26-704(3)(b)'s "for the applicable period" is left out, which changes nothing a landlord would do. Clean.

## Round 1 fixes, passage by passage

- m1 (29-2-204, "shall ... if"): applied as written; one condition still missing (n1).
- m2 (39-26-704(3)(b)): matches title 39: the listed places (hotel, apartment hotel, lodging house "or one of the other places the statute lists"), "on or after January 1, 2021", "during the calendar year or preceding calendar year", adoption or amendment. Clean.
- m3 (six "wasn't read" passages): all six bodies now say what the page or form doesn't say and where to check; no research words remain in any bodyText. Clean.
- m4 ("commits"): matches 17.20.060(D)(1) in all three rows. Clean.
- m5 (household title; the dwelling definition): the title no longer reads as state law barring five unrelated people; "rental or lease on a monthly or longer basis" matches 17.10.080. Clean.
- m6 (state ADU law): 402(5), (9), (15), (21)(a), 403(1), (2)(b) ("or any other dwelling on the same lot"), (4) and "since June 30, 2025" all match the statute; 17.40.150(A)(2)'s hearing matches. Remaining: n2.
- m7 (fair housing pointer): fine (question 2).
- m8 (4.3(b)(5), "Requires"): matches the page 27 image, "should" kept as the Policies' word and "(pursuant to current ordinance)" quoted; 4.3(a) "shall be required" supports "Requires". Remaining: n4.
- m9 (2.5, 1.11, 22.1(f)): 2.5 and 22.1(f) match their page images; 1.11(a) matches; 1.11(b) needs n3.
- m10 (snow; vacant building): the Streets page sentence ("during/after", "Generally", "(in that order) as time allows") and the form (property types on vac-1; "Signature of Owner or Responsible Party" on vac-2) match. Clean.
- Citation lines changed in round 1: all match their rows; only the 29-2-204 note needs n1's change.

## Lighter pass over all 9 rows

- **Taxes on rent:** Finance page quotes match (4.5% lodging, 3% use, 4% sales tax, state-collected since July 1, 2022, the state license requirement); the 30-day form reading and the course for short stays are unchanged and fair. n1 only.
- **Short-term rentals:** the vacation rental definition, Table 17-B row, 17.40.190(D)(1) to (3) (with "undo" as printed), 17.40.190(C)(4), the F-P sentence (17.30.020's "permitted uses in the parent district") and the penalty paragraph match. Clean.
- **Household:** the family, dwelling, single-family and two rooming house definitions, the table row and 29-20-111(3), (4) match; the state-rule paragraph follows the VERIFIED models. Clean.
- **Accessory dwelling units:** 17.40.190(C)(1) to (6) and the ADU definition match; the parking, owner-occupancy, design and short-term rental sentences match 403(2), (3)(a), (b), (g) and 402(18)(b). n2 only.
- **City utilities:** 2.9(a), 2.12, 2.13(a), (c), 2.15(a), (c), (f), 4.2, 4.3, 22.5, 28.3, 32.1 and 32.2(a), (c) match. n3, n4.
- **Lease clause** `utility-billing-permission-la-junta`: grants exactly the permission in 4.3(b)(2), limited to the premises; no waiver, no variables; tag CONDITIONAL/CONSTRAINED and basis CONSTRAINED_TERM as for Frederick's water clause. Clean.
- **Watering restrictions:** every quoted bullet, the requests, the flower pot exemption and the council-rescission sentence match DC319. Clean.
- **Sidewalk snow:** clean (above).
- **Vacant building:** the Engineering page quote and the form's restoration paragraph, attestation and fields match the images. Clean.
- No may/must flip, no and/or change, no research notes in any bodyText.

## Closing list

| Row | Status |
|---|---|
| `edu-lodging-tax-la-junta` | VERIFIED after n1 |
| `edu-short-term-rental-la-junta` | VERIFIED now |
| `edu-household-definition-la-junta` | VERIFIED now |
| `edu-accessory-dwelling-la-junta` | VERIFIED after n2 (the metropolitan planning organization LEAD stays a lead; the row states the test with no conclusion) |
| `edu-city-utilities-la-junta` | VERIFIED after n3 and n4 |
| `utility-billing-permission-la-junta` | VERIFIED now |
| `edu-water-restrictions-la-junta` | VERIFIED now |
| `edu-sidewalk-snow-la-junta` | VERIFIED now |
| `edu-vacant-building-registration-la-junta` | VERIFIED now |

None must wait. The four fixes are exact text taken from sources read in this round. Once they're applied, the edited passages go to the rule 80 read at closing rather than to a round 3 (round 3 would be the last allowed in any case).
