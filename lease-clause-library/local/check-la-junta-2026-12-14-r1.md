# La Junta city (GEOID 0842110): independent check, round 1 (2026-12-14)

Scope: the 9 La Junta rows in `local-clauses-CO.csv` (ids ending `-la-junta`: 8 LANDLORD_EDUCATION and the lease clause `utility-billing-permission-la-junta`; all NEEDS_REVIEW, inactive, ADDS) and their 28 lines in `citations-local-CO.csv` (21 READ, 7 LEAD), as drafted in commit 37453e8, with the drafting record "La Junta city: drafting (2026-12-14)". I read them against the saved corpus (`~/local-corpus-build/CO/la-junta/`: `raw/`, `txt/`, `ocr/`, `derived/`), the DR 1003 transcript and the Department of Revenue's July-December 2026 rate workbook (`~/local-corpus-build/CO/county-lodging-2026-12-02/`), the saved 2026 C.R.S. (titles 29, 31 and 39, last table-of-contents match) and the parent rows (read through `library.py`). I edited no row, left status and last_checked alone, and made no web request.

**Result: 0 serious and 10 minor findings.** All nine rows can close after their fixes and a clean round 2 (rule 80: round 1 isn't clean). The lease clause is clean.

## Integrity

- **Hashes.** All 53 `raw/` files and all 5 `ocr/` files in `SOURCES.txt` check out (`sha256sum -c`, 0 failures).
- **Page images.** I read these on the image, not the text layer:
  - Zoning Ordinance Table 17-B, PDF page 39 (`derived/img/zo-39.png`, and my own 200 dpi render cropped to the residential rows, scratchpad): Accessory dwelling units C P P P C C N C (Sec. 17.40.190(c)); Single-family dwelling units P P P P C C N N; Rooming or boarding houses (note 2) N N N C C C N N; Short-term rentals P P P P P P N N (Sec. 17.40.190(d)); notes 1 to 3 and "Uses not listed are not permitted." Matches the transcription and the rows.
  - Lodging/Use Tax Form (`lodging-1.png`): "3B. LODGING OVER 30 DAYS", "3C. AMOUNT SUBJECT TO LODGING TAX (3A – 3B)", "3D. LODGING TAX DUE (3C * 4.5)", "5A. LATE FILE PENALTY (10% OF 4)", "5B. LATE FILING INTEREST (1.5 OF 4)". Matches.
  - Policies page 27 (`ub-27.png`): 4.3(b)(1) to (5) and (c) as transcribed.
  - 2026 rate flyer (`rates26-1.png`): residential deposit $300.00; "Additional deposits required if service terminated for non-payment"; "Penalties—10% service charge if account is paid after 5:00pm on the due date." Matches.
  - Vacant Building Registration Form (`vac-1.png`, `vac-2.png`): every quoted passage matches. The posted scan has "Commercial" ticked under Property Type; the form offers Residential, Commercial, Industrial and Mixed Use; it is signed by the "Owner or Responsible Party" (m10).
- **Quotes.** My own checker (scratchpad, not the repo) matched all 62 double-quoted passages in the 9 titles and bodies against `txt/`, `ocr/`, `derived/image-reads-2026-12-14.txt`, the DR 1003 transcript and C.R.S. titles 29, 31 and 39, with whitespace, quote marks, dashes and line-end hyphens normalized: 62 found. I planted 15 near-misses and all 15 were reported absent ("Lodging tax is 5.5%", "LODGING OVER 29 DAYS", "not more than three unrelated persons", "A maximum of three (3) related or unrelated people", "within 2 hours", "less than sixty (60) days", "$250.00" deposit, "Delinquent bills may be paid", a doubled "shall", "solely financially responsible", even addresses on "Monday, Wednesday, and Friday", "may not exceed 6 months", "a lien against all property of the owner", "require owners to remove snow", "since July 1, 2021"); three true controls were found.
- **check-local.py:** `check-local: OK`.
- **Figures.** Lodging 4.5 percent, use tax 3 percent, sales tax 4 percent, state-collected since July 1, 2022; the form's 10 percent and "1.5 OF 4"; 30 days (vacation rental, ADU, form); four unrelated persons; three boarders and "more than three persons"; one ADU per lot, 900 square feet, 7 feet of headroom, 50 square feet, one added space, two people; $300 fine, each day a separate offense; $300 deposit; 30-day bills, 10 percent, ten-day notice; 24 hours for totes; January 1, 2015 for master meters; Stage 2, Level A from June 1, 2026, notice of May 20, 2026; 12 months and one year on the vacant building form; Policies recodified August 12, 2025; Zoning Ordinance amended October 20, 2025 (Ordinance No. 1683 adopted on final reading that day, per its OCR). All match their sources.
- **County lodging tax.** DR 1003's County Lodging District table (37 rows, "1 - 37 / 37") has no Otero County. Right.
- **Parents and topics.** All 9 parent rows exist, are active and are tagged CO; each row's topic_key matches its parent's. No row says a state row is untrue, and no flag is needed.
- **Statutes read.** 29-2-204(1) (m1), 29-20-111 whole, 29-35-402 whole and 403 whole (m6), 31-35-401(4) and 402(1)(f) (for the lien question; no change), 39-26-102(11), 39-26-704(3)(a) and (b) (m2).
- **Home rule.** I agree with the drafter's call (see question answers).
- **Fair housing.** No definition is stated as a lease limit beyond its words; the family definition is stated with the state rule controlling; the rooming house definitions are quoted without becoming a limit on ordinary leases (one sentence firmed up in m5); the ADU two-person cap is stated as the city's rule with the state question left to the courts (a pointer added in m7).
- **Research notes in bodyText.** Six rows say a source "wasn't read" or that something "isn't known here" (m3). No VERIFIED local row uses either phrase.

## Findings

### Serious

None.

### Minor

**m1. Taxes on rent: C.R.S. 29-2-204(1) says "shall ... if", not "only if"** (`edu-lodging-tax-la-junta`; part of the drafter's question 1).

- 29-2-204(1): the executive director "shall, at no charge, administer, collect, enforce, and distribute the sales tax of any home rule jurisdiction upon request ... if" (a) its ordinance, "other than those provisions relating to local procedures followed in adopting the ordinance", corresponds to part 1's requirements "for sales taxes imposed by statutory local governments", and (b) no use tax is collected by the department except under 39-26-208. The row's "only if" turns a condition for the state's duty into the only route, and "statutory cities and towns" is narrower than "statutory local governments". The row draws nothing from it, so the error is in the paraphrase only.
- **Fix:**
  1. Replace "The state collects a home rule city's sales tax only if the city's sales tax ordinance corresponds to the requirements for sales taxes of statutory cities and towns (C.R.S. 29-2-204(1)(a))." with "The state collects a home rule city's sales tax at the city's request when the city's ordinance, apart from its local adoption procedures, corresponds to the state's requirements for the sales taxes of statutory local governments (C.R.S. 29-2-204(1))."
  2. In the notes, change "29-2-204(1)(a) is stated only as the condition for state collection" to "29-2-204(1) is stated as the condition on which the state collects at the city's request ('shall ... if', not 'only if'; check round 1, m1)".

**m2. Taxes on rent: the 39-26-704(3)(b) sentence drops the statute's places, its calendar-year limit and its timing** (`edu-lodging-tax-la-junta`; part of question 1; the same gap Firestone's round 1 fixed as its m2).

- 704(3)(b) reaches an occupant "who is a permanent resident of any hotel, apartment hotel, lodging house, motor hotel, guesthouse, guest ranch, trailer coach, mobile home, auto camp, or trailer court or park" with a written agreement for "at least thirty consecutive days during the calendar year or preceding calendar year", from January 1, 2021, "unless the local government ... expressly subjects such sale to its sales or use tax ... at the time of adoption of its initial sales or use tax ordinance or resolution or subsequent amendment thereto". The row's sentence keeps only the resident, the 30 days and "unless expressly".
- **Fix:** replace "A local sales tax based on the state's doesn't reach a permanent resident who has a written agreement for occupancy of at least thirty consecutive days, unless the local government expressly subjects that sale to its tax (C.R.S. 39-26-704(3)(b))." with "Since January 1, 2021, a local sales tax based on the state's hasn't reached a permanent resident of a hotel, apartment hotel, lodging house or one of the other places the statute lists who has a written agreement for occupancy of at least thirty consecutive days during the calendar year or the preceding calendar year, unless the local government expressly subjected that sale to its tax when it adopted or amended its sales tax ordinance (C.R.S. 39-26-704(3)(b))."

**m3. Six rows say what wasn't read** (`edu-lodging-tax-la-junta`, `edu-short-term-rental-la-junta`, `edu-city-utilities-la-junta`, `edu-water-restrictions-la-junta`, `edu-sidewalk-snow-la-junta`, `edu-vacant-building-registration-la-junta`).

- "wasn't read", "weren't read" and "isn't known here" / "aren't known here" describe the research, which belongs in notes (CLAUDE.md, 2026-11-27; Firestone r1 m4). VERIFIED rows say what the source doesn't say and where to check.
- **Fix:**
  1. Lodging: replace "The city's sales tax chapter is on Municode and wasn't read, so whether it expressly taxes such stays isn't known." with "The city's sales tax chapter is on Municode, and the city's pages don't say whether it expressly taxes such stays; check it there."
  2. Short stays: replace "The business license chapter is on Municode and wasn't read, so ask the city's Finance Department, which handles business licenses, what the license needs." with "The business license chapter is on Municode, and the city's pages don't say what the license needs, so ask the city's Finance Department, which handles business licenses."
  3. Utilities: replace "The Policies read don't say whether other unpaid utility charges become a lien on the property; the city's utility chapters are on Municode and weren't read (see Colorado's entry on unpaid municipal utility bills)." with "The Policies don't say whether other unpaid utility charges become a lien on the property; the city's utility chapters are on Municode, so check them there (see Colorado's entry on unpaid municipal utility bills)."
  4. Water: replace "The Stage I restrictions and sections 13.04.330 and 13.04.340 are on Municode and weren't read, so check them and whether the council has lifted Stage 2 before relying on these days." with "The notice doesn't print the Stage I restrictions or sections 13.04.330 and 13.04.340, which are on Municode, so check them there, and whether the council has lifted Stage 2, before relying on these days."
  5. Snow: replace "Section 12.04.361 is on Municode and wasn't read, so how soon the sidewalk must be cleared, who must clear it (owner, occupant or both) and the penalty aren't known here." with "The page doesn't say how soon the sidewalk must be cleared, who must clear it (owner, occupant or both) or the penalty; section 12.04.361 is on Municode, so check it there."
  6. Vacant building: replace "The ordinance itself, which says which buildings must register, when, and for what fee, is on Municode and wasn't read, so whether a rental home standing empty between tenants must be registered isn't known here." with "The ordinance itself, which says which buildings must register, when, and for what fee, is on Municode, and neither the page nor the form says whether a rental home standing empty between tenants must be registered."

**m4. Penalty paragraph: "commits" dropped** (`edu-short-term-rental-la-junta`, `edu-household-definition-la-junta`, `edu-accessory-dwelling-la-junta`; part of question 6).

- 17.20.060(D)(1) reaches "the agent, architect, building contractor or any other person who commits, takes part or assists in any violation". The rows say "anyone who takes part in or assists a violation". The rest of the paragraph is right (see question 6).
- **Fix:** in all three rows, replace "and anyone who takes part in or assists a violation" with "and anyone who commits, takes part in or assists a violation".

**m5. Household: the title can be misread, and one sentence states a reading as settled** (`edu-household-definition-la-junta`; part of question 2).

- The title's "Leaves Out Five or More Unrelated People, Which State Law Bars" can be read as state law barring five unrelated people (Firestone r1 m5).
- "Renting a whole home to one household under one lease of a month or longer is a dwelling use" is a fair reading of the ordinance's dwelling definition, but the second rooming house definition ("any dwelling in which more than three persons ... are housed or lodged for hire") could be read to reach it; the row should show where the reading comes from.
- **Fix:**
  1. Title: "The Zoning Ordinance's Family Definition Leaves Out Five or More Unrelated People; State Law Bars Limits Based on Family Relationship; Rooming Houses Aren't Allowed in the R-1a, R-1 and R-2 Districts".
  2. Replace "Renting a whole home to one household under one lease of a month or longer is a dwelling use;" with "The ordinance's definition of a dwelling includes one for "rental or lease on a monthly or longer basis", so renting a whole home to one household under one lease of a month or longer reads as a dwelling use, not a rooming house;".

**m6. Accessory dwelling units: "doesn't appear to reach" rests on silence, and the state paragraph leaves out 403(1) and the exempt parcels** (`edu-accessory-dwelling-la-junta`; this answers question 3 and the brief's "what settles it").

- "The sources read don't show La Junta within a metropolitan planning organization, so the state law doesn't appear to reach it" draws a conclusion from the absence of a source. Nothing saved names the organizations or their areas. 402(15) defines one as "a metropolitan planning organization under the 'Federal Transit Act of 1998', 49 U.S.C. sec. 5301 et seq."; what settles it is an official list of Colorado's metropolitan planning organizations with their planning areas (for example the Colorado Department of Transportation's list, or a Department of Local Affairs list of subject jurisdictions under HB 24-1152 if it publishes one), read and cited. The population test isn't the open point (the city has 1,113 renter homes alone, `places-CO.csv`). Montrose's VERIFIED row states the test conditionally, with no conclusion; this row should too, and can close that way, since its cautious course (provide the parking space) works either way.
- 403(1) is the core duty: a subject jurisdiction "shall allow, subject to an administrative approval process, one accessory dwelling unit as an accessory use to a single-unit detached dwelling in any part of the subject jurisdiction where the jurisdiction allows single-unit detached dwellings". Table 17-B allows single-family homes in R-1a (P) and in C-1 and C-2 (C) but makes ADUs conditional there, and a conditional use goes to a Planning Commission public hearing (17.40.150(A)(2)), which 402(5)(a)(II) rules out of an administrative approval process.
- 403(2)(b) says "an accessory dwelling unit, or any other dwelling on the same lot"; the row says "the main home". 403(4) limits the section to parcels that aren't exempt (402(9): among others, a parcel in a floodway or one hundred year floodplain), which matters with the F-P district.
- The 900 square foot cap allows 500 to 750, as the drafter says; no conflict with 402(18)(b). The 403(2)(b) exceptions and the 402(18) standard are otherwise stated exactly.
- **Fix:**
  1. Replace "The sources read don't show La Junta within a metropolitan planning organization, so the state law doesn't appear to reach it." with "The city's pages don't say whether La Junta is within one."
  2. Replace "Where the state law applies, a city may not require a new off-street parking space for an ADU," with "Where the state law applies, on a parcel it doesn't exempt (such as one in a one hundred year floodplain), a city must allow one ADU as an accessory use to a single-unit detached home, through an administrative approval process, anywhere it allows those homes, so the conditional use review the table requires in the R-1a, C-1 and C-2 districts may not hold (C.R.S. 29-35-402(5), (9), 403(1), (4)); it may not require a new off-street parking space for an ADU,".
  3. Replace "may not require the ADU or the main home to be owner-occupied" with "may not require the ADU, or any other dwelling on the same lot, to be owner-occupied".
  4. Citation line "C.R.S. 29-35-402(2), (18), (21) and 29-35-403": change to "C.R.S. 29-35-402(2), (5), (9), (15), (18), (21) and 29-35-403" and its note to "Subject jurisdiction test; administrative approval by right; exempt parcels; parking, owner-occupancy and design limits; short-term rental rules allowed." Keep the LEAD line, with its note changed to "Not saved: an official list of Colorado's metropolitan planning organizations and their areas (or a Department of Local Affairs list of subject jurisdictions), which settles whether La Junta is a subject jurisdiction under 29-35-402(21)(a)."
  5. Notes, drafting call (1): replace "so 'doesn't appear to reach' and the conditions" with "so the test is stated conditionally with no conclusion, as Montrose's row does (check round 1, m6); 403(1) and (4) added".

**m7. Accessory dwelling units: the two-person cap needs the fair housing pointer** (`edu-household-definition-la-junta`; part of question 2).

- The cautious course (no more than two people, or the city's written answer) is the city's own text and is right. The cap counts children too, and a landlord applying it should do so evenly; Delta's VERIFIED household row points to Colorado's entry on permitted occupants for this.
- **Fix:** at the end of the ADU bullet, after "(see the city's entry on accessory dwelling units)." add: "The cap counts everyone who lives in the unit, children included; apply it the same way to every applicant, and don't choose or turn away tenants because of whether they're related or have children (see Colorado's entry on permitted occupants)."

**m8. City utilities: 4.3(b)(5) left out, and the title says "Asks"** (`edu-city-utilities-la-junta`; part of question 4).

- 4.3(b)(5): "In the event of non-payment by the Tenant, the City should send confirmation to a respective landlord of the landlord's liability for unpaid water bills (pursuant to current ordinance)." It is the one part of 4.3 that speaks to the owner's liability, and it backs 4.2 and 22.5.
- 4.3(a) says every non-owner "shall be required" to provide the lease; the title's "Asks for" is softer.
- A landlord using the state clause `utility-shutoff-notice-authorization-co` reads "Landlord's receipt of a notice under this Section does not make Landlord responsible for Tenant's utility charges". That stays true as written, but a lease can't undo 4.2.
- **Fix:**
  1. Title: "City Utilities: The Owner Is Jointly Responsible for Every Bill at the Property, and the City Requires a Copy of the Lease Before Hooking Up a Tenant".
  2. After "(4.3(a), (b))." in the lease bullet add: "If the tenant doesn't pay, the Policies say the City should send the landlord confirmation of the landlord's liability for unpaid water bills "(pursuant to current ordinance)" (4.3(b)(5))."
  3. At the end of the owner bullet, after "(22.5)." add: "Your lease can't change this: it binds your tenant, not the city."

**m9. City utilities: three conditions trimmed** (`edu-city-utilities-la-junta`; part of question 4).

- 2.5 ends: "If a property owner has purchased a piece of property and has not had a tenant under his ownership, he will be required to pay the connect fee." The row drops it.
- 1.11(a): restricted access is "a violation of our terms for service calling for immediate correction by the occupant, or termination of services will result"; the row's "or service may be cut off" softens "will result" and leaves out who corrects it. 1.11(b): a new tenant must make a self-read meter freely accessible "before the City will grant new service".
- 22.1(f): besides master metering approved before January 1, 2015, "Where water was supplied through one meter to one or more premises prior to January 1, 2015, such service may be continued."
- 2.9(a), 2.15(a), (c), (d) and (f) are paraphrased faithfully (bills due within 30 days of the billing date; 10 percent on the delinquent part; the ten-day notice by first class mail; cut-off the next business day after the notice's final date; restoration on the bill, connect fees and added deposits). 22.5 is quoted exactly. The lien sentence says only what 28.3 says (an unpaid charge for capping an abandoned sewer line), and the closing sentence leaves every other lien to the parent and the code; I read 31-35-401(4) and 402(1)(f) and nothing in them needs adding here.
- **Fix:**
  1. Replace "and then only while no tenant lives there (2.5)." with "and then only while no tenant lives there; an owner who hasn't yet had a tenant there pays the connect fee (2.5)."
  2. Replace "Electric and water meters "must be freely accessible to City utility personnel", or service may be cut off (1.11(a))." with "Electric and water meters "must be freely accessible to City utility personnel"; anything that blocks access must be corrected at once by the occupant, or service will be cut off, and a new owner or tenant must make a meter freely accessible before the City grants new service (1.11(a), (b))."
  3. Replace "Each premise must have its own water meter unless a master meter was approved before January 1, 2015 (22.1(f))." with "Each premise must have its own water meter, unless a master meter was approved before January 1, 2015 or water was already supplied through one meter before that date (22.1(f))."

**m10. Snow and vacant building: a dropped hedge and two narrowed words** (`edu-sidewalk-snow-la-junta`, `edu-vacant-building-registration-la-junta`).

- Streets page: "Generally, emergency snow routes will be addressed first. The central business district, arterial and collector streets, and residential streets will be tended to (in that order) as time allows." The row drops "Generally" and attaches "as time allows" to residential streets alone.
- The vacant building form is signed by the "Owner or Responsible Party", not only the owner, and offers Residential among its property types (the posted scan has Commercial ticked).
- **Fix:**
  1. Snow: replace "The city plows public streets after snowstorms, emergency snow routes first, then the central business district, arterial and collector streets, and residential streets "as time allows."" with "The city plows public streets during and after snowstorms, generally emergency snow routes first, then, "as time allows", the central business district, arterial and collector streets, and residential streets, in that order."
  2. Vacant building: replace "The owner signs that they acknowledge receipt of Ordinance No. 1581" with "The owner or responsible party signs that they acknowledge receipt of Ordinance No. 1581", and in the first paragraph replace "The Vacant Building Registration Form (new or renewal) asks for the owners," with "The Vacant Building Registration Form (new or renewal; residential, commercial, industrial or mixed use) asks for the owners,".

## Drafter's questions

1. **Row 1.** 39-26-704(3)(b) is applied rightly, with "unless expressly" left open, and it reaches the city's tax whether the city is home rule or statutory; fix its paraphrase (m2). 29-2-204(1)(a) is stated wider than it says ("only if"; m1). Reading the form's "LODGING OVER 30 DAYS" as leaving out an ordinary lease of more than 30 days is fair, and the row names it as a form and leaves exactly 30 days open. Clean otherwise.
2. **Row 3.** The two rooming house definitions are quoted, not turned into a limit, and the whole-home sentence is the right answer to the second definition; show its source (m5). The ADU two-person cap is rightly left to the courts under 29-20-111(3): it doesn't turn on relationship, and whether it rests on "demonstrated health and safety standards" is a question of fact and law the sources don't settle. Add the fair housing pointer (m7).
3. **Row 4.** "Doesn't appear to reach" isn't supported; state the test with no conclusion (m6). What settles it is an official list of metropolitan planning organizations and their areas, or a Department of Local Affairs list of subject jurisdictions, read and cited. The 403(2)(b) exceptions and the 402(18) standard are stated exactly; add 403(1), (4) and "any other dwelling on the same lot" (m6).
4. **Row 5.** Faithful except 2.5's last sentence, 1.11 and 22.1(f) (m9); 2.15(c), the cut-off timing and 22.5 are right. The lien sentence is no wider than 28.3. Add 4.3(b)(5) (m8).
5. **Row 6.** Yes on both. Policy 4.3(b)(2) does require the grant "Within the lease", but it is a utility service policy of the Board of Utilities Commissioners, a condition on the tenant's hook-up, not a law the landlord breaks by leaving the text out, so REQUIRED fails rule 56's test. The text is needed only if the landlord has the tenant hold City accounts, a term the landlord chooses, so CONSTRAINED is right, and CONDITIONAL/CONSTRAINED matches Frederick's VERIFIED water clause. Basis CONSTRAINED_TERM, as Frederick's. `choice_group` and `is_default` blank are right: the clause has its own topic key beside the state companion, picks nothing against it, and as CONSTRAINED it isn't a default. The wording ("permission to send Landlord a copy of any cut-off notice the City sends about City utility service to the Premises, and any other billing information about that service") carries the policy's "a copy of any sent cut-off notice or other billing information to be sent to the landlord", limited to the premises, and adds nothing: no liability waiver, no variables. Clean.
6. **Rows 2 to 4.** A fair reading of 17.20.060(D) and (E): the fine reaches the owner or agent, the lessee or tenant of an entire building or entire premises (so a tenant renting a whole house, not one unit in a larger building except as someone who commits or assists), and anyone who commits, takes part or assists; each day is a separate offense; the city may also sue to stop the use or "prevent the occupancy". Add "commits" (m4).
7. **Wording flips.** No may/must flip and no and/or change in any quote. In paraphrase: "only if" for "shall ... if" (m1), "may be cut off" for "will result" (m9), "Generally" dropped (m10). Dropped conditions: m2 (places, calendar year, timing), m6 (403(1), exempt parcels), m9 (2.5's last sentence, 22.1(f)'s second alternative). Narrowed: "the main home" (m6), "The owner signs" (m10).

**Home rule against Ordinance No. 1683's "statutory City" recital.** Follow home rule, as the drafter did. The city's own History note says the April 30, 1968 election made it "a home rule city"; the City Clerk page links the "City Charter and Municipal Code"; the Utilities Board page links Municode's node `HORUCHLAJUCO_CHXIIUTFR_12.13UTBO` (Home Rule Charter, chapter XII, 12.13). A statutory city has no charter, so the recital reads as a drafting slip in a single ordinance. Nothing in the rows turns on it: 29-20-111(4), 29-35-402(16) and 39-26-704(3)(b) reach home rule and statutory cities alike, and the drafter rightly notes that 29-2-204 (home rule) and 29-2-105(1)(d)(I) (statutory) lead to the same course. Clean.

## Gaps searched

- Every landlord, tenant, lease and rental hit in the corpus outside the drafted sources: the Utilities Board's power to lease supplies, the budget's lines (the city's own rental housing, theater and airport rentals), the affordable housing ordinance's income terms, the sign code's leave for a nonresident owner to post a sale or lease sign (17.50.050, a permission, not a duty), and the Policies' 1.8 (renting rooms for sleeping in a home stays residential service) and 26.1(b) (a "Residential West Side" sewer rate for "residential units used as commercial rentals"; the drafter's call to state no rates from the Policies covers it). None needs a row.
- 17.20.060(B) (a certificate of occupancy before a change in the use or occupancy of a building, single-family exempt) is a development rule; I agree with leaving it out.
- I agree with the rest of the "Not drafted" list.

## Closing test

- **Can close after their fixes and a clean round 2** (a code, policy or notice read and stated with its date, or a page or form stated as what it is, each saying where the current text is):
  - taxes on rent (m1, m2, m3): the page, the form, DR 1003 and the statutes, with the city's tax chapters left open and the course given
  - short stays (m3, m4): the posted Zoning Ordinance
  - household (m4, m5, m7): the posted Zoning Ordinance and 29-20-111
  - accessory dwelling units (m4, m6): the posted Zoning Ordinance, with the state law stated conditionally (the LEAD stays a lead)
  - city utilities (m3, m8, m9): the August 12, 2025 Policies and the 2026 flyer, named as policies
  - lease clause: clean; it rests on Policy 4.3(b)(2)
  - watering restrictions (m3): the dated notice
  - sidewalk snow (m3, m10): the Streets page stated as a summary
  - vacant building (m3, m10): the page and the form stated as what they are; the row claims no coverage the form doesn't show
- **Must wait:** none.

A round 2 is needed because round 1 isn't clean.
