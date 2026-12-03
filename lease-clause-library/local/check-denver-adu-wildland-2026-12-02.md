# Independent check: `edu-accessory-dwelling-denver` (round 1) and `edu-wildland-fences-junipers-boulder` (round 3), 2026-12-02

Results: Denver ADU has **0 serious and 3 minor** findings. Boulder wildland has **0 serious and 1 minor**.

## 1. `edu-accessory-dwelling-denver`, round 1

Sources read:
- Denver Zoning Code Article 11 (`dzc-article11-2026-12-02.pdf`, read as `pdftotext -layout`; footer "Republished February 25, 2025"; PDF created May 3, 2026; SHA-256 matches SOURCES.txt). I read these parts whole: Division 11.7 (11.7.1.1 to 11.7.1.3); Division 11.8's lead-in; 11.8.2.1 to 11.8.2.3; 11.8.3; 11.8.10.1 (already in the STR row); 11.2.7; 11.12.2.1 (Household Living, Dwelling Unit, Household); 11.12.7.1 and 11.12.7.2.
- C.R.S. 29-35-402 whole and 29-35-403 whole (`crs2026-title-29.txt`).
- D.R.M.C. 27-192 and 27-193(a), (b) (`denver/code/ch27-lic.txt`).
- Parent row `edu-accessory-dwelling-unit-co`, plus `edu-short-term-rental-denver` and `edu-rental-license-denver`.

### The question you asked: is the "renting both" inference supported?
Yes, as far as Article 11 goes, and Article 11 supports it better than the sources the row cites.
- **11.7.1.2.A.4** is the general accessory-use rule. It says an accessory use "shall not include residential occupancy in a detached accessory structure offered for rent". Read alone, that would bar renting a detached ADU. But 11.7.1.2.A's lead-in excepts ADUs from all of A: "Accessory Dwelling Units uses, where permitted, shall comply with the specific limitations stated in Section 11.8.2 ... instead of these general limitations in Section 11.7.1.2.A". So A.4 doesn't reach an ADU. The same lead-in also displaces A.3 (same ownership, same lot). 11.8.2.1.A.3 adds that 11.8.2.1 wins over Division 11.7 in a conflict.
- **11.7.1.1.A** ("incidental, subordinate, customary") still applies to all accessory uses. It's a standard about the nature of the use, not a limit on renting, and the 11.8.2.1.A.3 conflict rule covers it.
- **11.8.2.2.A** (same ownership as the primary unit) limits who owns and operates the ADU, not who lives in it. Leasing either unit doesn't change ownership. Selling the ADU separately would.
- **11.8.2.2.B** applies only at the time of the permit application. Nothing in 11.8.2 asks for occupancy later. Outside SU districts, 11.8.2 has no owner-occupancy rule at all.
- **11.12.2.1.A**: Household Living is tenancy "on a month-to-month or longer basis". That fits "long-term tenants".
- State law (403(2)(b)) independently bars a continuing owner-occupancy requirement on non-exempt parcels. On an exempt parcel, Denver's own text still has no continuing requirement, so the inference holds there too.

The weak point is how the claim is framed (finding 2 below). The sentence says "the zoning code" as a whole, but its "So" rests on 11.8.2.2 and state law alone. The provision that actually answers the renting question (11.7.1.2.A and A.4) isn't cited. Articles 3 to 9 weren't read; they decide where an ADU is permitted at all, not whether it can be rented.

### Finding 1 (minor): the state-law exception drops 403(2)(b)(I)'s new-construction carve-out
403(2)(b)(I) lets a jurisdiction require proof of residence on an application "to construct or convert an accessory dwelling unit", but "This exception does not apply for an accessory dwelling unit that is being constructed simultaneously with a new primary dwelling unit." The row states the exception without that limit, so it is wider than the source. The zoning paragraph states Denver's matching carve-out, but the state-law sentence doesn't.
- Old: `except for showing that the owner lives on the parcel when applying to build or convert one or when applying for a short-term rental license, and apart from the parcels the state law exempts`
- New: `except for showing that the owner lives on the parcel when applying to build or convert one (not when it is built at the same time as a new house) or when applying for a short-term rental license, and apart from the parcels the state law exempts`

### Finding 2 (minor): the "renting both" conclusion is wider than its cited basis
See the analysis above. The fix keeps the conclusion, cites the provision that supports it, and scopes it to the part of the code that was read.
- Old: `So the zoning code doesn't stop you from renting out both the house and the accessory unit to long-term tenants once the unit is permitted.`
- New: `So the zoning code's use limitations don't stop you from renting out both the house and the accessory unit to long-term tenants once the unit is permitted: the general rule that an accessory use can't include renting out living space in a detached accessory structure doesn't apply to an accessory dwelling unit, which follows section 11.8.2 instead (sections 11.7.1.2.A, 11.8.2).`
- Citations file: add 11.7.1.2.A (and A.4) to the zoning code citation row (line 382).

### Finding 3 (minor): "apply to each rental" can be read as one license per unit
Under D.R.M.C. 27-192(6), a "residential rental property" includes an "accessory dwelling unit". Under 27-192(3), "dwelling unit" has the zoning code's meaning, and 11.12.2.1.B.1 says a dwelling unit may be primary or accessory. Under 27-193(a), a property of "two (2) or more dwelling units on a parcel" needs "a license for that residential rental property". So a house and an ADU rented on one parcel are one two-unit license, not two licenses; that matches the fee tiers in the rental-license row. The notes say this point wasn't checked. It has now been read.
- Old: `The city's rental license and other rental rules still apply to each rental, and short-term rental of either follows the city's short-term rental rules.`
- New: `The city's rental license covers the accessory unit too (a house and an accessory unit rented on one parcel are two dwelling units under one license, D.R.M.C. sections 27-192(6), 27-193(a)), the city's other rental rules still apply, and short-term rental of either follows the city's short-term rental rules.`

### Checked, no issue
- 11.8.2.2.B.1: the DHA exception is stated accurately, including entities DHA controls "to carry out public housing authority functions or policies". 11.8.2.2.B.2.a: "at least one owner", the "existing Primary Dwelling Unit" (a house, in SU), and "primary residence". B.2.b: simultaneous construction. B.2.c: the "at least two" documents, and only one primary residence.
- 11.8.2.2.A: same ownership, stated as SU-only. That's correct, since 11.8.2.2 opens "In all SU zone districts".
- The application-time framing ("doesn't require you to keep living there afterward") follows the subsection heading and text.
- 403(2)(b) covers "or any other dwelling on the same lot". 403(4) excludes exempt parcels, and the exempt-parcel list is 402(9). Denver is a subject jurisdiction (402(16), (21)(a); the note's DRCOG reasoning).
- Consistency with the STR row: 11.8.10.1 (a host may rent an ADU on the lot of their primary residence; an ADU resident can't host) and 403(3)(g) (local STR law for ADUs survives) agree with "short-term rental of either follows the city's short-term rental rules".
- Parent row: the Denver row restates the same state rule and adds Denver's text. Nothing in it says the state row is untrue. (When both units are rented, the parent's owner-occupied-lot exemptions are lost. The Denver row doesn't suggest otherwise.)
- Format: the title names no jurisdiction and has no "(Optional)". `bodyText` has no team notes.
- Date note: the PDF footer reads "Republished February 25, 2025". The city's page says the complete code is "as amended through May 7, 2026". The notes in the ADU row and the STR row each give one of these, and both are true of the source.

Observation, not a finding: 11.12.2.1.B.2.a says a household's members are chosen "by the members of such household rather than by a landlord". That bears on renting rooms of an ADU to separate tenants, which this row doesn't address.

## 2. `edu-wildland-fences-junipers-boulder`, round 3 (last)

Sources read: B.R.C. 10-8.5-1 and 10-8.5-2(a) to (hh) whole (p3.txt, lines 42603 to 42870), including (k) 109.3.6(a) to (e) as amended; 5-2-4(a) to (e) (p2.txt). Both round 2 fixes are in the row and match the source: the 603.2.5 area for existing plants, and "the use of" in 109.3.6(b)(1)(B).

### Finding 1 (minor): the existing-plant rules say "new building" where the source says "new buildings and new structures"
603.2.5(1) opens "For new buildings and new structures:", and (C) to (E) (existing junipers, limbing, clearances) sit under it. The row narrows this to a new building. A new detached structure, such as a garage or shed, would also trigger these rules. The bullet's first sentence already says "A new building or structure".
- Old: `For a new building, in that same area existing junipers must be removed,`
- New: `For a new building or structure, in that same area existing junipers must be removed,`

### Checked, no issue
- **Scope:** 10-8.5-1 ("within the defined wildland-urban interface areas") and 10-8.5-2(a). Sending the landlord to the city about the map is right.
- **Fences:** (cc) 508.1, with its text and heading reported accurately. The row makes no claim about existing fences.
- **Junipers:** (gg) 603.2.6.
- **Noncombustible zone:** (n) 202 definition and (ee) 603.2.4 (new buildings and structures, additions of 200 square feet or more, new and expanded decks).
- **Plants and trees:** (ff) 603.2.5(1)(A), (B) and (2)(A), (B): the approved list, 10-foot spacing between mature canopies, and the 5-foot to lot line band, no more than 30 feet wide. (1)(D), (E) are fairly summarized.
- **Conflicts:** (d) 102.4.1, most restrictive governs.
- **Liability and days:** 109.3.6(a)(2) and (a)(3).
- **Hearing and remedies:** (b)(1)(A), (B), (D): notice and an opportunity for a hearing; $100, $300 and $1,000 for the same provision; revocation for a violation concerning "the use of" a residential building under a rental license; a compliance order.
- **Cost recovery:** (a)(5), (6): cost plus up to 15 percent, charged to the owner and certified to the county treasurer. It correctly sits outside the hearing sentence. The source's "as authorized by this code" is implied by the context.
- **General penalty:** (c) and 5-2-4(a), (a)(2), (a)(3), (e): $2,650 as printed, the inflation adjustment each January 1, 90 days, and the jail limits.
- **Pinpoints and citation row 201:** correct.
- **Format:** clean.

With the one-phrase fix above, this row is done. No further round is needed.
