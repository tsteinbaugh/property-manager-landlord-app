# Independent check, round 1 (SOP rule 80): Boulder batch 2 (23 rows), 2026-12-02

Checker: Claude Code, independent of the drafter. Read only; no CSV edits. Each row was read against the B.R.C. text in `~/local-corpus-build/CO/boulder/code/` (p2.txt, p3.txt, s10-2-2.txt), including 5-2-4 and each chapter's own penalty, enforcement and definition sections. State text came from `~/local-corpus-build/CO/_state/statutes/`, and parents from `lease-clauses.csv`. I formed my reading of each row before I read the log's reasoning.

**Result: 3 serious, 11 minor, 9 rows OK as drafted.** One lead needs Taylor's or a later check's attention: the federal opportunity zone end date.

Spot checks asked for:
- **10-5-3 is repealed.** p3.txt reads "10-5-3. Adoption of Uniform Code for Abatement of Dangerous Buildings With Modifications. Repealed. Ordinance Nos. 7925 (2013); 8684 (2025)". The decision is confirmed, and no row is needed.
- **Right to counsel.** It is OK; see its row below.
- **Condo conversion vs C.R.S. 38-33-112(6).** It is OK; see its row below.
- **Discrimination exemptions.** There is one serious error; see its row below.
- **Towing vs state law.** There is one serious error; see its row below.
- **Short-term rental license and tax.** Both are OK, with one minor addition to the tax row.
- **Smoke and CO alarms vs C.R.S. 38-45-104.** The row is OK, because C.R.S. 38-45-105 allows stricter local rules.
- **SmartRegs.** There is one minor error.
- **Nuisance fines.** There is one minor error.

---

## Serious

### S1. `edu-towing-signs-boulder`: "towed at once" misstates what state law allows
- **Old text (paragraph 3):** "Where the signs are up, a vehicle parked without consent may be towed at once under state law as an abandoned vehicle on private property. So may any vehicle left unattended for 24 hours or more without the consent of the owner or lessee or their agent (section 7-7-5(c))."
- **Sources:**
  - B.R.C. 7-7-5(c) says only that such a vehicle "is subject to immediate towing under state law as an abandoned vehicle on private property if the provisions of subsection (b) of this section are also met."
  - State law still governs the tow itself. C.R.S. 40-10.1-405(3)(a)(IV): a carrier "shall not nonconsensually tow a vehicle from private property unless ... The towing carrier has received documented permission, which must not be automated or preapproved, for each individual tow ... within the twenty-four hours immediately preceding the tow".
  - C.R.S. 40-10.1-405(3)(b)(I)-(II) also requires "twenty-four hours' written notice" on the windshield, with listed exceptions.
  - C.R.S. 42-4-2102(1)(a) does let a local ordinance set the abandonment period. That changes the definition, not the PUC tow conditions.
- **Why it matters:** the parent row (`edu-towing-co`) states the per-tow permission and windshield notice. A city rule can't allow what the state forbids (docs/local-law.md). "May be towed at once" reads as permission to skip both steps.
- **New text:** "The city's code says a vehicle parked against those signs, and any vehicle left unattended for 24 hours or more without the consent of the owner or lessee or their agent, is subject to towing under state law as an abandoned vehicle on private property (section 7-7-5(c)). The city's rule doesn't change when Colorado lets a tow happen: Colorado's per-tow written permission and its 24-hour windshield notice (outside the cases its entry lists) still apply."
- **Citation row:** add C.R.S. 40-10.1-405(3) as a mesh source in the notes of the 7-7-5 citation.

### S2. `edu-pesticide-outdoor-spills-boulder`: Colorado bars the city's notice rules from applying to commercial applicators
- **Old text (paragraph 1):** "These rules bind any user of pesticides, which the chapter defines to include property owners and anyone who hires an applicator (a contracting party), as well as commercial applicators (B.R.C. 1981 section 6-10-2)."
- **Source:** C.R.S. 35-10-112(3) says: "No county, city and county, municipality, home rule county, home rule city and county, or home rule municipality shall enact or impose any notification requirements upon commercial applicators which are more stringent than those imposed by this article; except that each ... shall retain the authority to impose any notification requirements upon private individuals, property owners, and the general public. Any such notification requirement imposed by any ... home rule municipality on private individuals, property owners, or the general public shall not be held to be applicable to any commercial applicator, nor shall any commercial applicator be exposed to any liability for a failure to comply with any such notification requirement."
- **Why it matters:** 6-10-11 (airborne pre-notice), 6-10-12 (signs) and 6-10-5 (notifying affected owners and tenants of a spill) are notification requirements. As applied to a hired company, they don't bind the company. They still bind the landlord as property owner and contracting party, which is the practical point for a landlord who hires out the work. The parent states this rule, so the local row must not contradict it.
- **New text for paragraph 1:** "These rules bind any user of pesticides, which the chapter defines to include property owners and anyone who hires an applicator (a contracting party) (B.R.C. 1981 section 6-10-2). Pesticides include herbicides, insecticides, fungicides and rodenticides. So they reach you when you treat the property yourself or have it treated. Colorado doesn't let a city's notification rules apply to a licensed commercial applicator (C.R.S. 35-10-112(3)). So when you hire a company, the city's sign, neighbor-notice and spill-notice duties below fall on you as the contracting party, and the company follows Colorado's own applicator rules. The city's notice to tenants before indoor applications is covered separately."
- **Two more fixes:**
  - In "Outdoor application signs", change "with your name and number or the applicator's" to "with your name and number (or the applicator's, if it agrees to post)".
  - Keep the 6-10-4(b) record sentence. It is a records duty, not a notification requirement.
- **Citations:** add a citation row: C.R.S. 35-10-112(3), READ, state limit on the city rule.

### S3. `edu-housing-discrimination-boulder`: wrong statement of Colorado's exemptions
- **Old text:** "These exceptions are only exceptions to the city's rule. Colorado's fair housing law and federal law still apply, and Colorado's own exceptions cover familial status only, so an owner who fits one of the city's exceptions can still break state or federal law."
- **Source:** C.R.S. 24-34-502 (read whole) has exceptions beyond familial status:
  - (3): religious organizations and private clubs.
  - (5): housing designed for persons with disabilities.
  - (7)(a): occupancy limits, and housing for older persons as to familial status.
  - (1.5)(a) and (1.7): source of income, for landlords with three or fewer units and for vouchers at small single-family landlords.
  - What Colorado lacks is an owner-occupied (live-in owner) exemption.
- **New text:** "These exceptions are only exceptions to the city's rule. Colorado's fair housing law and federal law still apply, and Colorado's law has no exception for an owner who lives in the unit or the building. So an owner who fits one of the city's owner-occupied exceptions can still break state or federal law."

---

## Minor

### M1. `edu-housing-discrimination-boulder`: conflict sentence and hearing trigger
1. **Old:** "The city's housing discrimination rules add to Colorado's and federal law; where they conflict, whichever protects the person more controls (B.R.C. 1981 sections 12-1-6, 12-1-14)."
   - **Source:** 12-1-14 reads "supplement those imposed by the laws and regulations of the State of Colorado. If there is a conflict between such requirements, those which provide more protection for protected individuals shall control." It names state law only. 12-1-6 is about other city code sections.
   - **New:** "The city's housing discrimination rules add to Colorado's (B.R.C. 1981 section 12-1-14)."
   - The city's own conflict rule isn't needed for a landlord. The paragraph on exceptions already gives the state-controls point.
2. **Old:** "The Human Relations Commission may hold a hearing and order you to stop..."
   - **Source:** 12-1-8(e) says the hearing is held when "a person who has filed a complaint ... is dissatisfied with a decision by the manager to dismiss the complaint ... or if conciliation attempts ... are unsuccessful."
   - **New:** "If the city dismisses the complaint or conciliation fails, the complainant may ask the Human Relations Commission for a hearing, and the commission may order you to stop, ..."

### M2. `edu-public-chronic-nuisance-boulder`: the disclosure sentence is wider than 12-2-4
- **Old:** "A nuisance notice you receive must also be listed in the disclosures you give new tenants for the next 24 months."
- **Source:** 12-2-4(a)(1)(G) requires "Notification to tenants of the date and nature of any violations of law during the preceding twenty-four months for which the owner, manager or operator has received written notice of violation pursuant to Section 10-2.5-6." That covers 10-2.5-6 (chronic nuisance) notices only. The duty is to list violations from the 24 months before the new tenant moves in, not a 24-month forward window.
- **New:** "Before a new tenant moves in, the written disclosures you give them must list the date and nature of any violations in the preceding 24 months for which you received a chronic nuisance warning or notice (sections 12-2-4(a)(1)(G), 10-2.5-6)."
- **Citations:** add 12-2-4(a)(1)(G) to this row's citations.
- **Separate item:** the existing disclosure row's reading (both -5 and -6) may be wider than the text. That is a separate targeted item for those rows (`edu-required-disclosures-boulder` / `city-rental-disclosures-boulder`), not fixed here.
- **Otherwise checked and OK:** chronic thresholds, administrative schedule, civil penalties, the 10-day pre-filing notice, the attorney-fee limits, the no-closure/receiver rule, 10-2.5-17 defenses, 10-2.5-20 and 10-2.5-21.
- **Mesh with C.R.S. 31-15-401(1)(c), read:** a municipal ordinance may impose liability on the owner for a tenant's nuisance "only if the municipality notifies the property owner and tenant of the nuisance before a fine or other liability is imposed." The body defers to the parent, which states this. That is acceptable. Optionally, add: "If a fine for a tenant's nuisance reaches you without the tenant having been notified, raise it (Colorado's entry explains why)."

### M3. `edu-permanently-affordable-units-boulder`: (e.5) conditions dropped (SOP rule 78)
- **Old:** "... or a land use rule restricting rents on newly built or redeveloped units that gives the owner a choice of options."
- **Source:** C.R.S. 29-20-104(1)(e.5) requires that the rule "provides a choice of options to the property owner or land developer and creates one or more alternatives to the construction of new affordable housing units on the building site." It also says nothing in it authorizes "controlling rent on any existing private residential housing unit." Section (1)(e.7) adds the local-government prerequisites.
- **New:** "... or a land use rule restricting rents on newly built or redeveloped units that gives the owner or developer a choice of options, including at least one alternative to building the affordable units on site, adopted after the city has taken steps the statute lists to add housing. It never allows control of rent on existing units."
- **Citations:** add C.R.S. 38-12-301 and 29-20-104(1)(e.5), (e.7) as mesh citations.

### M4. `edu-adu-second-kitchen-legal-units-boulder`: conditions of the pre-1963 defense dropped
- **Old:** "If the city says a unit or use is unauthorized and you rely on its having existed since before December 31, 1962, you must apply..."
- **Source:** 9-15-8(a) says the defense needs the building, use or alteration to have been "in existence on or before December 31, 1962, has remained continuously in existence since then, and met all applicable zoning and building requirements in effect at the time".
- **New:** "If the city says a unit or use is unauthorized and you rely on its having existed on or before December 31, 1962, continuously since then, and in compliance with the zoning and building rules in effect when it began, you must apply..."
- **Rest of the row:** OK. 9-6-3(n)(1)(A)(iii)-(v), (vii), 9-16-1 affordability standard (75 percent AMI) and 9-15-1, -3, -4, -5, -7 all match. There is no jail for an underlying Title 9 violation, which is correct under 9-15-4(b) and 5-2-4(a)(1).

### M5. `edu-smartregs-breakers-boulder`: exceptions paragraph
1. **Old:** "...and where upgrades are technically impractical. Then the owner makes the practical improvements and pays the energy impact offset fee..."
   - **Source:** C101.2(4) attaches the improvements-plus-fee rule to the technically impractical exception only.
   - **New:** "...and where upgrades are technically impractical. Where upgrades are technically impractical, the owner makes the practical improvements and pays the energy impact offset fee..."
2. **Old:** "for permanently affordable units being weatherized under a state or federal program (generally for one license cycle)".
   - **Source:** C101.2(3)(a) fully excepts units weatherized to program standards after September 1994. Parts (b) and (c) give one license cycle, which can be extended.
   - **New:** "for permanently affordable units weatherized under a state or federal program since September 1994, and one license cycle (which the city may extend) for other permanently affordable units working toward compliance".
- **Also checked:**
  - The HERS "120 or lower" reading is right.
  - Table 101.2 confirms the water points "Must Earn Two Points Regardless of Whether Performance or Prescriptive SmartRegs Pathway is Chosen."
- **Citations:** 4-20-18 is cited in the body but has no citation row; add it.

### M6. `edu-open-burning-outdoor-fireplaces-boulder`: fire pit sentence too wide
- **Old:** "A fire pit, chiminea or similar portable fireplace on a patio or in a yard is a portable outdoor fireplace, so a lease or house rule allowing one would allow what the city bans."
- **Source:** 307(2) bans "Mobile or portable type outdoor fireplaces" and has no definition in the amendments. The IFC base definition isn't in the corpus. As worded, the row reaches gas fire pits, which 307 doesn't name. 307(1) separately bans burning wood and other combustibles outside a habitable building or a code-built exterior fireplace.
- **New:** "A portable fire pit or chiminea that burns wood or other solid fuel is the kind of portable outdoor fireplace the city bans. A wood fire anywhere outside a code-built exterior fireplace is banned too. So a lease or house rule allowing either would allow what the city bans. Ask the fire department before allowing a gas fire table."
- **Penalties paragraph:** OK. 113.1(b) is $100/$300/$1,000 with revocation, 113.1(a)(6) is cost plus 15 percent, and 113.1(c) is 5-2-4.

### M7. `edu-trash-containers-bears-boulder`: defenses attached to the wrong rules
- **Old:** "Defenses include trash bundled or contained at the curb or alley for collection, an accumulation of 12 hours or less that is promptly cleaned up, prepaid hauler bags or set-out between 5 a.m. and 9 p.m. on collection day, and items set out under a city special collection (section 6-3-7)."
- **Source:** 6-3-7 attaches each defense to its own rules:
  - (a) bundled at curb or alley: 6-3-5(a)(1), (2), (6) (and 6-3-3).
  - (b) 12 hours or less: 6-3-3(a) only, which is the accumulation rule in batch 1's hauling row, not this row's storage rules.
  - (d) prepaid bags or set-out between 5 a.m. and 9 p.m.: 6-3-5(a)(3), plastic bags in alleys, only.
  - (f) special collection: 6-3-5(a)(8), (9).
- **New:** "It is a defense that trash was set out near the curb or alley for collection, securely bundled or contained (for the storage rules above). For trash in plastic bags in an alley, it is a defense that they were hauler prepaid bags, or set out between 5 a.m. and 9 p.m. on collection day. For the sidewalk and set-out time rules, it is a defense that items were set out under a city special collection, no more than a week early and contained (section 6-3-7)."
- **Rest of the row:** OK, including 6-3-12 (area, attended within 15 feet, 72 hours, $100/$250/$500), 6-3-8 and 6-3-18.

### M8. `edu-outdoor-lighting-boulder`: compliance-date qualifier dropped
- **Old:** "Since November 16, 2018, all existing outdoor lighting must comply (B.R.C. 1981 section 9-9-16(b), (c))."
- **Source:** 9-9-16(b) adds "unless this section expressly provides for a different compliance time line", and 9-9-16(k) has amortization carve-outs.
- **New:** "Since November 16, 2018, all existing outdoor lighting must comply, unless the section sets a different timeline for a fixture type (section 9-9-16(b), (c), (k))."
- **Rest of the row:** OK, including (d)(5)(A)-(B), (d)(7), (d)(13), (f), (g), (i), (j) and (l).

### M9. `edu-short-term-rental-tax-boulder`: interest rate is available
- **Source:** 3-17-13(j), read, says: "there shall be a one-time penalty of ten percent and interest of one percent per month on any tax deficiency from the date when return or payment was due until paid."
- **Old:** "A tax not paid by the 20th day after the end of the reporting period accrues interest."
- **New:** "A tax not paid by the 20th day after the end of the reporting period carries a one-time 10 percent penalty and interest of 1 percent a month (section 3-17-13(e), (j))."
- **Rest of the row:** OK, including 3-15-1 to -5 and 3-2-6(k), which exempts short-term rentals from sales tax.

### M10. `edu-inoperable-vehicles-boulder`: parent_row disagrees with the log
- The CSV has `parent_row` = `towing-co` (the lease clause). The log's batch 2 list says `edu-towing-co`. Pick one and make the log and CSV agree. I recommend `edu-towing-co`: it is the education row on the same topic, and the row's last paragraph can still point to the clause.
- **Body:** OK. 7-7-4(a)-(d), 7-7-3(b)-(c) and 7-1-1 all match. Joint and several expenses are stated as the notice's assessment, consistent with C.R.S. 31-15-401(1)(c), since owner and lessee are both noticed.

### M11. Citation gaps (no body change)
- `edu-short-term-rental-license-boulder`: 4-20-18 is cited in the body; add a citation row.
- `edu-water-lines-meters-backflow-boulder`: 11-1-45 is cited in the body; add it to the 11-1-49/-51/-60 citation row.
- The citation additions in S1, S2, M2, M3 and M5 above.

---

## Rows OK as drafted (read against the text; no change)

- **`edu-for-rent-signs-boulder`:** OK.
  - 9-9-21(c)(1)(G) matches: one sign per property or per dwelling-unit street frontage, an 18-inch setback, 6/12/4 in the listed zones and 16/32/7 elsewhere, and down within seven days.
  - (a)(1) and (t)(3)-(6) match: the 30-day order, one day after actual notice or five after mailing for (b)(2)/(b)(3) signs, certification, a $2,000 fine, and $4,000/90 days for a court order.
- **`edu-right-to-counsel-notice-boulder`:** OK.
  - It is a required written notice that goes "along with" every notice to quit, demand for compliance or possession under C.R.S. 13-40-101 et seq. or 38-12-202 et seq., and every Section 8 termination notice (12-2-9(a)(2)).
  - Its form is the 12-2-4(a)(1)(I) form: the city form's language plus the complete text of 12-2-9(a).
  - It is separate from the move-in disclosure.
  - 12-2-4(d)'s $500 cap reaches 12-2-4 violations only, so 5-2-4 is the right penalty.
  - The mesh with the state notice rules is right. It adds a paper and leaves state content, periods and grounds alone, and whether an omission voids a state notice is for the courts, with the cautious course stated. Colorado's language rule (parent) attaches to the notice itself.
  - 12-2-8 waiver void: OK.
- **`edu-condo-conversion-notice-boulder`:** OK.
  - 10-4-2 and 10-4-3(a)-(b) match, with the mandatory paragraph quoted verbatim.
  - C.R.S. 38-33-112 was read whole. Subsection (6) bars local rules that "conflict with" the notification procedure. 10-4-3 governs pre-sale transfers and adds a notice; it doesn't alter the state notice or its 90-day rule.
  - "For the courts", with the cautious course of giving both notices, is the right framing, and the state rules are restated accurately.
- **`edu-short-term-rental-license-boulder`:** OK.
  - Checked against 10-3-19(a)-(q), the 10-1-1 short-term rental and principal residence definitions (presumptions, rebuttable, not in criminal cases), 10-3-16(a), (f), (g) and 10-3-17(a) ($500 to $2,000, 90 days).
  - "An LLC can't be licensed" follows from (f).
  - The 5-6-4 paragraph is stated as written. Its reach to short-term rentals is not claimed.
- **`edu-smoke-co-alarms-boulder`:** OK.
  - IPMC 704.8-704.10, 705.3-705.5 and 107.1(a)-(c) match the text.
  - Against C.R.S. 38-45-104: (3)(b) frees the owner from upkeep "except as provided", but 38-45-105 preserves "more stringent" local "installation and maintenance" requirements. So the owner's yearly check is a lawful added duty, and the row says the tenant's state duties still apply.
  - The July 1, 2009 trigger is correctly placed at 705.4(2).
- **`edu-valet-trash-boulder`:** OK.
  - IFC 304.1.1 and 304.1.1.1 as amended, and Appendix O102.4.1, O102.6 and O104.4-O104.6 match.
  - The penalties match 113.1.
  - Not naming R-2 is fine (105.5.58's heading says R-2, but the scope text isn't in the corpus).
- **`edu-wildland-fences-junipers-boulder`:** OK.
  - 10-8.5-2(cc) 508.1, (dd)-(gg) 603.2, 603.2.4-603.2.6, (d) 102.4.1 and (k) 109.3.6 match, with penalties $100/$300/$1,000, revocation and 5-2-4.
  - The fence "reaches a fence you put up or replace" is stated as the heading's reach, without claiming existing fences are exempt.
- **`edu-owner-fees-stormwater-transportation-boulder`:** OK.
  - 8-2-26(c)-(h), 4-20-78 ($54/$42), 4-20-45 ($29.88/$36.15/$42.44; $4.79 + $0.010941, with the floor), 11-5-9(b), 11-5-12 to -16 (seven days, cost + $25, emergency), 11-5-22(b) ($100/$300/$1,000, each day) and 11-5-23 all match.
  - Pointing to the state row on pass-through is right.
- **`edu-graffiti-removal-boulder`:** OK.
  - 5-4-14(b), (d), (e)(1)-(4) and (f)(1)-(6) match: 72 hours, three working days, contrasting paint, visible areas only, 45 days or 30 days on personal service, hearing and certification.
  - 5-2-4 is the penalty for (d).
- **`edu-water-lines-meters-backflow-boulder`:** OK, apart from the M11 citation.
  - 11-1-21(a)-(d), 11-1-25(c), (g), 11-1-25.5(a)-(g), 11-1-36(b)-(f), 11-1-49, 11-1-51(a) (warning, $100, $300, $15 fee, 10 days), 11-1-13(a), 11-2-8(a), 10-10-3(a)-(e) (ends December 31, 2027) and 11-1-60 all match.
  - The shutoff pointer is fine as a pointer, and batch 1's mesh issue stays open.
- **`edu-landmark-opportunity-zone-upkeep-boulder`:** OK as text.
  - 9-11-20(a)-(c) and 9-3-12(b)-(f) match.
  - **Lead, unverified, not a primary source read:** as I recall it (training knowledge, no fetch), the 2025 federal tax act (Pub. L. 119-21) ends the first-round opportunity zone designations on December 31, 2026, with new designations from January 1, 2027. 9-3-12(b) also reaches "any successor legislation". The row's "while" keeps it true either way, but the overlay may lapse within weeks unless Tract 122.03 is designated again.
  - Recommend a dated backlog check in January 2027: read 26 U.S.C. 1400Z-1 as amended and the 2027 designation list, then keep or retire the row's second half.

---

## Not raised (checked, no issue)
- **Titles:** none names a jurisdiction or says "(Optional)".
- **Team notes:** no research or team notes in `bodyText`.
- **Fine wording:** each "$2,650 ... adjusted for inflation each January 1" plus the jail limits matches 5-2-4(a)(2)-(3) and (e).
- **Penalty schedules:** each chapter's own schedule (10-3-16, 9-15-3, IPMC 107.1, IFC 113.1, IWUIC 109.3.6, 6-3-12, 6-3-18, 11-5-22, 10-2.5-11) matches its section.
- **Flags:** no "Exception due to local rule" flag is proposed, and none is needed. No parent sentence touched by these rows states silence in a way a row contradicts.
