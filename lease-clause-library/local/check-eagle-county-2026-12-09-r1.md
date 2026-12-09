# Independent check, round 1 (SOP rule 80): 4 new Eagle County rows, 2026-12-09

Checker: a fresh agent that drafted none of the rows. Read only from disk: nothing fetched, no Chrome, no git writes, no repo CSV edited. Rows: `edu-accessory-dwelling-eagle-county`, `edu-household-definition-eagle-county`, `edu-deed-restricted-rentals-eagle-county`, `edu-septic-eagle-county` (all NEEDS_REVIEW, inactive) and their 28 citation lines (`citations-local-CO.csv` lines 2069-2096). Eagle's 3 VERIFIED rows were not touched.

Sources:
- `~/local-corpus-build/CO/eagle-county/chrome-2026-12-08/`: all 14 extracts and the search CSV re-hashed against `SOURCES.txt` (all OK) and read whole; the earlier `txt/` files (the 2019 Article 3 extract for the 3-350 lead).
- 2026 C.R.S. (`_state/statutes/`): 29-35-402 whole, 29-35-403, 29-35-404; 29-20-111; 29-20-104(1)(e.5), (e.7) located; 38-12-301 whole; 38-12-506; 25-10-113; 30-28-124 whole with its source note (L. 2026, HB 26-1239, effective August 12) and 30-28-124.5 (repealed).
- Parent rows (joined library): `edu-accessory-dwelling-unit-co`, `permitted-occupants`, `edu-rent-control-co`, `edu-habitability-operational-duties-co` (all VERIFIED). Each Eagle row only adds; none says a state row is untrue.
- **Quote check:** my own script (`/tmp/claude-1000/s/247620952700/scratchpad/eagle-r1b/tools/qc.py`, `python3 -I`, CSV, negatives file and sources as arguments; case, punctuation and spacing normalized): every double-quoted passage in the 4 titles and bodies found (10 of 10), and every single-quoted source quotation in the notes found; the 3 not found are the rows' own phrases ('home rule cities included', the La Plata wording the notes contrast; 'for the courts'; 'exceptions the regulation lists'). 13 planted negatives (14 and 30 days swapped, "by the owner of said property", five persons, 200 square feet, a six-month lease, "excludes all municipal corporations", "assigned in the lease", "pet fees", "without exception", "fourteen (14) days" for the 30-day definition, 24 hours, one hundred dollars, the control) all missing. The edited copies re-check the same (the new notes phrases 'where requested', 'No paid stays', 'among other events' are the rows' own).
- **Reused wording** (script, sentence substring of a VERIFIED local row): the 38-12-506 sentence (Garfield septic), the 29-35-402(21)(b) sentence (Garfield ADU), the presumptive-maximum and $3,000 civil-infraction sentences (Garfield ADU), the 29-20-111 "occupancy limits may rest only on" clause (La Plata household), the 38-12-301 paragraph's first two sentences (Garfield mitigation units, word for word, "county"), the habitability cross-reference (Garfield septic). Each re-read against the 2026 statute: right. The Eagle 30-28-124 sentence drops Garfield's "After a county zoning official gives written notice to correct a violation within ten days": right as written, since 124(1)(a) imposes the court's penalty without that step and the row states the county's own 7-130 notice separately.
- **Form:** 08037, ADDS, inactive, LANDLORD_EDUCATION, ASCII titles and bodies; groups, rule types and parents match the VERIFIED Garfield, Mesa and La Plata rows on the same topics. A scan of titles and bodies for process words (Chrome, PDF, research, lead, read, saved, SOP, rule numbers, checker, drafter, statuses, row, corpus, OCR, fetch, searched, enCodePlus, secid, Claude, Taylor) found none.
- **Parse check:** `local-clauses-CO.csv` 528 records when run, 20 fields each, LF, round-trips through Python's csv writer byte for byte before and after the edits; `citations-local-CO.csv` 2,096 lines, CRLF throughout, every line 10 fields (no citation edit).

**Result: 0 serious, 11 minor (every row has at least one), 3 notes edits, no citation edits; one gap lead (LUR 3-350's floodplain notice to a lessee).**

## Questions and judgment calls

- **Territory.** LUR 1.11 ("all lands within the unincorporated territory of Eagle County"), 5-240.H.1 (PUD guide controls on conflict, regulations where it is silent) and the June 1, 2027 change (new 1.3.2.4 repealer; 1.3.1.2 approved PUDs "may be developed in accordance with those approvals during the term") are stated rightly. 1.11 doesn't name the seven towns; the row names them as the consequence, the pattern of the VERIFIED Garfield and La Plata rows: upheld. The deed-restricted row scopes itself by Guidelines 1.03 (unincorporated) and the septic row by OWTS 2.D.1 ("over all municipal corporations"): both right.
- **Current versus new regulations.** Each LUR row says what holds until May 31, 2027, what the new text read says, and only that the new sections read don't repeat the rule (ADU: 2.1.6.1 and the A definition; household: definitions D, F, H have no Family, Household or Housekeeping entry, confirmed in the extract). Upheld; no claim about unread new sections.
- **ADU occupancy definition.** "designed and intended for occupancy by the caretaker ..., persons who live and work in Eagle County, or relatives and guests" sits in a definition, not a use standard; "for the courts" with the cautious course of renting within those groups is right, and "and" is kept. Upheld. The cautious course invites no void lease term (it is tenant choice, not a protected class).
- **The under-14-day bar's reach.** 3-310.A.3's "nor shall short term rentals (less than 14 days) be allowed" follows "Accessory dwelling units are not allowed in conjunction with duplex or multi-family units" under the ADU's "Size and Use"; it can be read as the ADU only, or as a condition on any parcel with an ADU. The row states it for the ADU only without saying the main home is open, so a landlord could take the main home as free. Minor finding below: state the doubt with a cautious course.
- **29-35-404 sentence.** "The county states its intent to be certified" is exactly 2.1.6.1.A; the certification steps (a report showing compliance with 29-35-403 "as if" a subject jurisdiction, 404(1)(a)(I), (1)(c), and a strategy) needn't be stated: nothing in the row turns on certification. Upheld. Observation: certification would keep the county from an owner-occupancy requirement but leaves short-term rental rules open (29-35-403(2)(b), (3)(g)); neither the current nor the new text read has an owner-occupancy rule, so nothing to add.
- **Household: four-person cap and 300 square feet versus 29-20-111.** The cap reaches groups that "do not act as a single housekeeping unit", and a housekeeping unit "usually [is], but need not be," related; so on its face it isn't drawn by relationship, unlike Mesa County's. "For the courts" with the cautious course (300 square feet; more than four only in an approved multi-housekeeping-unit dwelling) is the right call, and the 300-square-foot limit may be a "demonstrated health and safety" standard under (3)(a): for the courts too. Upheld. But the title still says "Unrelated Housemates", which contradicts the body's own point, and "applies to every household" is wider than "a family" (minor findings below). Observation, no edit: the housekeeping unit is "manifested by, at a minimum, ... single lease -- with a minimum duration of one year"; the row rightly doesn't say a one-year lease makes a group a housekeeping unit.
- **Deed-restricted row: reused rent-control paragraph.** Word for word the VERIFIED Garfield paragraph; 38-12-301(2) speaks of an agreement "between a county or municipality and a permit applicant or property owner", while 3.2.2.6 lets the agreement run to ECHDA, CHFA or HUD, and 301(5) keeps control "through a housing authority or similar agency": leaving that inside "for the courts" is right. Upheld.
- **Deed-restricted row: no penalty paragraph.** No recorded restriction and none of Guidelines 6.03-6.10 saved; a penalty paragraph would rest on unsaved text. Upheld. Observation: a later read of a recorded restriction or Guidelines chapter 6 could add the remedies, as Littleton's row has.
- **4.0.1 summary ("for example") and the leave-of-absence sentence against 4.1.4.** The 4.0.1 summary is faithful (a, c, d; "section 4.0.1 lists the other routes"). The 4.1.4 sentence drops "sole discretion" and "clear and convincing", and the for-sale bullet's "You may rent it only on" rests on 4.1.2 and 4.1.3, which were read but not saved (minor findings below).
- **Septic: 14.A versus 38-12-506.** The 38-12-506 sentence and "A clause in the lease isn't enough" keep the row from inviting a void lease term. Upheld.
- **Septic: higher level treatment summary against 14.D.2, 14.D.5 and 4.M.** Right on the schedule ("the most frequent of", so "at least"), the service contract and the 30-day copy, the label (14.B) and the operating permit at transfer (4.M.2.c). It drops 14.D.2's opening "Unless otherwise required as a condition of approval or set forth in an operating permit" (minor below).
- **Septic: the OAR sale exceptions.** The body says only "with exceptions the regulation lists", which rests on the saved "excluding the following:"; it names none of the unsaved items. Upheld. But the body reads as if transfers and the four building-permit cases were the whole list; 4.L.2.c (land use referral) and d (special conditions) also need one (minor below). The notes' list of the exclusions is flagged as not saved: fine as notes.
- **Penalties.** LUR 1.14.01, 7-100.B.1, 7-120.B.1, D, E, 7-130, 7-140.A.2, C; 30-28-124(1)(a), (d), (3)(a) as amended effective August 12, 2026; OWTS 4.L.12.b, 4.Q and 25-10-113(1)(a), (c), (g), (2), (3): all right.
- **Gap: LUR 3-350 floodplain notice.** The 2019 Article 3 extract (`txt/Article-3---Zone-Districts-Final.txt`) has, under the floodplain development permit, "6. Notice to Purchaser or Lessee. ... the terms of the permit shall require notice that the structure is being located in a floodplain and must be disclosed to the purchaser or lessee in the purchase contract, deed or lease." If the current 3-350 (and the new regulations' floodplain section) keeps it, a row should cover it: a structure built under such a permit would need the notice in the lease itself, which under rule 56 is a Required local clause (or a REQUIRED/CONDITIONAL education row), and the state row `edu-no-flood-disclosure-rule-co` ("No Flood Disclosure Duty in Colorado") states silence, so it would be the place for an "Exception due to local rule" flag for Eagle County properties. Not drafted now: the current text isn't saved. Recommend reading current LUR 3-350 and the new regulations' floodplain section in Chrome next, as the log's lead says.

## Rows

### edu-accessory-dwelling-eagle-county: MINOR (2), notes

**Minor (PUD wording).** 3-310.A.1: "Upon specific request at the time of subdivision application, accessory dwelling units may also be allowed in Planned Unit Developments." "only if" is narrower than "may also be allowed" and ignores 5-240.H.1 (a PUD guide controls). Replace (bodyText):
> and in a planned unit development only if requested at the time of subdivision application.

with:
> and in a planned unit development where requested at the time of subdivision application.

**Minor (reach of the under-14-day bar).** Replace (bodyText):
> So don't rent the unit for less than 14 days at a time.

with:
> So don't rent the unit for less than 14 days at a time. Whether the bar also reaches the main home on a parcel with an accessory dwelling unit is for the courts; the cautious course is not to rent either home for less than 14 days at a time.

**Notes.** Replace:
> and the row states it for the ADU only;

with:
> and the row states it for the ADU and, from check round 1, calls the main home for the courts with the cautious course of no rentals under 14 days of either home; PUD: 3-310.A.1 says ADUs 'may also be allowed' on request at subdivision, so 'where requested' (round 1), not 'only if';

Checked and right: Table 3-300's Accessory Dwelling row (R by right; L in RL, AR, AL, RR, RSL; note 3 on RSL, RR, AL; the note's own text is general, so the row's cluster parenthetical stands), A.2, A.3's floor areas 600 to 1,800, A.6 parking, A.7 quoted exactly, 2-110 Caretaker, new 2.1.6.1.A, B.1, E and the A definition, 2.1.7.3 "[Reserved]", 4.0.6 (Aid For ADU Loan), the CDP and household figures, the penalty paragraph.

### edu-household-definition-eagle-county: MINOR (2)

**Minor (title contradicts the body).** The body's point is that the cap "turns on whether people act as a single housekeeping unit, not on whether they are related"; a title starting "Unrelated Housemates" says the opposite. Replace (title):
> Unrelated Housemates: Up to Four Who Don't Live as One Household, and One Person per 300 Square Feet

with:
> Housemates Who Don't Live as One Household: No More Than Four; and One Person per 300 Square Feet

**Minor (300 square feet).** The rule is "In no event shall a family occupying one dwelling unit exceed ..."; "household" isn't a term of the current regulations, and occupants of a multi-housekeeping-unit dwelling aren't a "family". What the sentence means is that the limit doesn't depend on relationship. Replace (bodyText):
> and its 300-square-foot limit applies to every household;

with:
> and its 300-square-foot limit applies whether or not the people are related;

Checked and right: the Family quotes, Dwelling Unit, Housekeeping Unit (quote exact; the garbled tail left out), Multi-Housekeeping-Unit Dwelling Unit, Table 3-300 (N L L L in FH, RMF, RSM, RSL), 3-310.Z, the 29-20-111 paragraph ("counties included": (4) "home rule or statutory county"), the new definitions sentence, the penalty paragraph.

### edu-deed-restricted-rentals-eagle-county: MINOR (4), notes

**Minor (short-term rental is a paid stay).** The definition: "a non-owner providing compensation to lodge in another owner's property for periods less than thirty (30) days"; "No stays" would also bar an unpaid guest. Replace (title):
> No Stays Under 30 Days

with:
> No Rentals Under 30 Days

Replace (bodyText):
> **No short-term rentals.** No stays under 30 days, and

with:
> **No short-term rentals.** No paid stays of less than 30 days, and

**Minor ("in favor of" rests on the rental sections).** 6.01 records every restriction; "in favor of ECHDA or other acceptable agency" is in 4.02 and 4.04 (rental housing) and 3.2.2.6, 3.2.3.5; 4.01 and 4.03 (for-sale) weren't saved. Replace (bodyText):
> recorded with the county clerk and recorder, in favor of the Eagle County Housing and Development Authority (ECHDA) or another agency

with:
> recorded with the county clerk and recorder, a rental unit's in favor of the Eagle County Housing and Development Authority (ECHDA) or another agency

**Minor (the yearly statement's qualifier).** 5.1: "certifying that such information is true and correct to the best of the Owner's knowledge and belief". Replace (bodyText):
> in a written statement you certify as true and correct,

with:
> in a written statement you certify as true and correct to the best of your knowledge and belief,

**Minor (for-sale rentals: "only" rests on unsaved 4.1.2-4.1.3; 4.1.4's qualifiers).** 4.1.2 and 4.1.3 were read on screen but not saved, so the saved text can't show that the leave of absence and the listed-for-sale rental are the only ways to rent (a room rental while the owner lives there, for one, isn't ruled out by anything saved). 4.1.4: the leave "may be granted at the sole discretion of the Program Administrator, subject to clear and convincing evidence". Replace (bodyText):
> You may rent it only on a leave of absence the Program Administrator grants before you leave, on written evidence of the reason and your commitment to return (one year, extendable to two at most),

with:
> The procedures let you rent it out on a leave of absence, which the Program Administrator may grant at their sole discretion before you leave, on clear and convincing written evidence of the reason and your commitment to return (one year, extendable to two at most),

(The sentence then continues unchanged: "or, with the Program Administrator's approval, while it is listed for sale after you've moved out of Eagle County; either way only to an Eligible Household.")

**Notes.** Replace:
> ECHDA Resolution 2021-043 (raw/) read at the first pass

with:
> (7) Administrative Procedures 4.1.2 and 4.1.3 were read on screen but not saved, so from check round 1 the for-sale bullet no longer says the leave of absence and the listed-for-sale rental are the only ways to rent; the leave of absence keeps 4.1.4's 'sole discretion' and 'clear and convincing evidence'; the yearly statement keeps 5.1's 'to the best of the Owner's knowledge and belief'; 'No paid stays' follows the Short Term Rental definition ('a non-owner providing compensation'); 'in favor of' rests on 4.02 and 4.04 (rental housing), so it is said of a rental unit's restriction. ECHDA Resolution 2021-043 (raw/) read at the first pass

Checked and right: 1.03, 1.04, the Household and Maximum Rental Rate definitions, 3.2.1 (quote exact), 3.2.2, 3.2.3, Table 8.2 ($2,601 one-bedroom, $3,122 two-bedroom at 100%; "CHFA release date updated 5/1/26"), 4.04, 5.0 (quote exact), 4.0.1 a, c, d, 4.0.1.2.b, 4.0.5, 4.1.1, 4.1.5, 5.1's three items and inspection, the rent-control paragraph.

### edu-septic-eagle-county: MINOR (3), notes

**Minor (14.D.2's opening qualifier).** 14.D.2: "Unless otherwise required as a condition of approval or set forth in an operating permit, the following requirements ... At a minimum:". Replace (bodyText):
> or an NDDS must be inspected and maintained on a schedule (for

with:
> or an NDDS must, unless its approval or operating permit provides otherwise, be inspected and maintained on a schedule (for

**Minor (4.O.3.a's second condition).** "'Adequate facilities' do not include OWTS that are deemed to be failed, or any such condition that ECPHE determines to be a public health and/or safety concern." Replace (bodyText):
> and a failed system isn't adequate (section 4.O.3.a)

with:
> and a failed system, or a condition ECPHE finds to be a public health or safety concern, isn't adequate (section 4.O.3.a)

**Minor (the OAR list isn't complete).** 4.L.2.c (land use referral) and d (continuous operation under special conditions) also need an OAR Permit; the body reads as the whole list. Replace (bodyText):
> must get an OWTS Adequacy Review (OAR) Permit before a transfer of title,

with:
> must get an OWTS Adequacy Review (OAR) Permit before, among other events, a transfer of title,

**Notes.** Replace:
> 4.L.2.c (land use referral) and d (special conditions) not stated;

with:
> 4.L.2.c (land use referral) and d (special conditions) not named (from check round 1 the body says 'among other events'); 14.D.2's 'Unless otherwise required as a condition of approval or set forth in an operating permit' and 4.O.3.a's public health and safety condition stated at round 1;

Checked and right: 1.B, 2.D.1 (quote exact), 4.A.1, 14.A (quote exact), 14.B, 14.D.2.b(3), 14.D.5, 4.M.1-2, 4.O.5, 4.O.6, 4.O.8, 4.P (48 hours, thirty days, ten days), 4.L's January 1, 2027 date and 4.L.2.b(1)-(4), 4.L.12.b, 4.Q against 25-10-113, the 38-12-506 sentence.

## Citations

All 28 lines checked against the bodies: every section a body cites has a line, READ where the extract holds it, the one LEAD (OWTS sections 3, 5-13, 15-16) right as LEAD. No edit. Observation: the household row's notes call the septic design-flow sections "LEAD"; the LEAD line sits under the septic row, which is enough.

## Apply

`/tmp/claude-1000/s/247620952700/scratchpad/eagle-r1b/tools/apply_r1.py IN_DIR OUT_DIR` (`python3 -I`; IN_DIR = OUT_DIR edits in place). It reads `local-clauses-CO.csv` and `citations-local-CO.csv` as they are when run, refuses unless each old text occurs exactly once in its own field of its own row and nowhere else among the 4 rows' fields, checks the parse (20 fields), the byte-for-byte csv round trip (LF, no CR) before and after, that only the 4 rows' title, bodyText and notes change, and that the citations file is CRLF with 10 fields on every line; it writes the citations file unchanged. Dry run on the files as of this check: 15 edits on 4 rows, OK.

## Log notes (not findings)

- Before VERIFIED: read current LUR 3-350 (floodplain notice to a purchaser or lessee) and the new regulations' floodplain section; see the gap above.
- Table 3-300 note 3 is marked on the RSL, RR and AL cells only, while its text is general; the ADU row's cluster parenthetical follows the text.
- A recorded Eagle deed restriction or Guidelines chapter 6 (6.03-6.10) would let the deed-restricted row state remedies.
