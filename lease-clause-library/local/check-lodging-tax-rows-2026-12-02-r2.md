# Independent check, round 2: lodging tax rows (2026-12-02)

Rows: `edu-lodgers-tax-denver`, `edu-lodging-tax-frederick` (local-clauses-CO.csv, both NEEDS_REVIEW, inactive). Parent: `edu-rent-tax-co` (relation ADDS).

Sources read (saved text only, no web): Denver D.R.M.C. 53-150 to 53-174 (reassembled; the 53-153 "Lodging" list continuation at line 222207 joined), 53-5, 53-7, 53-9, 53-16, 53-17, 53-19, 53-20, 53-32, 1-13 (read whole at line 49888; it isn't interleaved there), 1-14 headings, 33-47, 33-48(a); Frederick F.M.C. 4-300 to 4-316, 4-91 to 4-98; C.R.S. 13-10-113 whole; C.R.S. 6-1-737(1), (2)(a), (2)(b) (crs2026-title-06.txt, from line 9103), read because round 1's D3 fix relies on it.

Research or process notes in bodyText: none in either row.

Totals: Denver 1 serious, 4 minor. Frederick 0 serious, 1 minor.

---

## edu-lodgers-tax-denver

### Round 1 fixes

- D1 (place list): correct. The row's list matches 53-153 exactly, with "or hotel" at the end dropped as a duplicate. "Under any lease, permit, license or similar arrangement" fairly shortens "concession, permit, lease, contract, license to use or other similar arrangement".
- D2 (natural person; company bookings): correct against 53-155(a)(1). The title isn't, though. See R2-D2.
- D3 (total price): wrong. See R2-D1.
- D4 (liable whether or not collected): correct (53-157(a)).
- D5 (records): mostly correct. See R2-D3.
- D6 (assessment and petition): correct against 53-19(a) to (c) and 53-20(a), (b).
- D7 (criminal): correct as far as it goes. 1-13 now reads cleanly, and the figures can be stated. See R2-D4.

### R2-D1 (serious): Colorado's total-price rule doesn't require the tax in the advertised price

The row says: "Colorado's rule that the price you advertise be one total figure still applies (see Colorado's entry on taxes on rent), so advertise the total with the tax included and itemize the tax on the record of the stay."

C.R.S. 6-1-737(1)(m)(III): "'Total price' does not include a government charge or shipping charge unless included at the option of the person offering, displaying, or advertising the good, service, or property." A "government charge" includes "taxes or fees that are imposed by, paid to, or passed on to a government, including a local government entity" (6-1-737(1)(f)). The single-number rule in (2)(a) therefore doesn't require a lodging tax to be built into the advertised price. Including it is the advertiser's choice. As written, the row tells a landlord that the state requires something it doesn't, and it sends them to a parent sentence that is itself wrong (see the note below). Advertising an all-in figure is lawful, so the advice itself is harmless. The row is still wrong about what the law requires.

The error came from the parent row. `edu-rent-tax-co` says: "if you do have to collect a lodging or sales tax, it must be built into the single total price you advertise, not added on afterwards". That sentence conflicts with 6-1-737(1)(m)(III). Since a local row must not contradict its parent, the clean fix is to take the sentence out of the Denver row now and fix the parent separately.

Replacement in the Denver row. Delete the sentence "Colorado's rule that the price you advertise be one total figure still applies (see Colorado's entry on taxes on rent), so advertise the total with the tax included and itemize the tax on the record of the stay." Nothing replaces it. The 53-156(c) sentence before it already covers the bill or receipt.

Proposed targeted fix to the parent `edu-rent-tax-co` (a state row; read 6-1-737 against it before changing it). Replace "And if you do have to collect a lodging or sales tax, it must be built into the single total price you advertise, not added on afterwards, and it cannot be labelled or collected as \"rent\"." with:

> And if you do have to collect a lodging or sales tax, it cannot be labelled or collected as "rent". Colorado's rule that an advertised price be one total figure doesn't require you to include a government tax in that figure, though you may (C.R.S. 6-1-737(1)(f), (1)(m)(III)); your own mandatory fees must be included.

The parent's notes line "Total-price disclosure applies to any tax you do collect (§ 6-1-737(2)(a))" needs the same correction.

Once the parent is fixed, the Denver row may add, if wanted: "Colorado's total-price rule lets you leave the tax out of the price you advertise or include it (C.R.S. 6-1-737(1)(m)(III)); either way, show it separately on the bill or receipt."

### R2-D2 (minor): the title says "Stays Under 30 Days", but the body now taxes 30-day-plus company stays

Title: "The 10.75 Percent Lodger's Tax on Stays Under 30 Days". After D2, the body correctly says a stay of 30 days or more booked by a company isn't exempt (53-155(a)(1) exempts only a natural person). The title now says the opposite.

Proposed title: **The 10.75 Percent Lodger's Tax on Short Stays**

### R2-D3 (minor): which date starts the four years for records

Row: "for four years after the return or payment was due". 53-9: "for a period of four (4) years following the due date of the return or the payment of the tax". The second limb can be read as the date the tax was actually paid, which for a late payment falls after the due date. The row reads both limbs as due dates.

Proposed: "Keep the books, invoices and other records that show the tax for four years after the return was due or the tax was paid, whichever is later, and make them available for audit (sections 53-9, 53-19(a))."

### R2-D4 (minor): the chapter's own penalty section, and the figures

The chapter-53 penalty section is 53-32(a): a violation "shall be unlawful and subject to the penalties imposed by section 1-13 of the Code", and "Each and every twenty-four (24) hours continuous of any violation shall constitute a distinct and separate violation". 1-13(b): where no definite fine or penalty is provided, and except as 1-14 provides, the penalty for each offense is a fine of up to $999, jail of up to 300 days, or both. 1-14's class 1 and class 2 lists don't include chapter 53. 1-13(c) and (d) (separate days; minors) don't change this. The 300 days is under the state's 364-day cap. The row cites only 1-13(a) and gives no figures. Add 53-32 to the citations row.

Proposed replacement for the last sentence of "Penalties":

> Failing to file a return, filing a false return or failing to pay is a criminal violation of the city code, punishable by a fine of up to $999, up to 300 days in jail, or both, and each 24 hours it continues is a separate violation (sections 53-7(d), 53-32, 1-13(a), (b)).

### R2-D5 (minor): which governments are exempt

Row: "Stays billed to and paid directly by a government or charitable organization for its own use are exempt too (section 53-155)." 53-155(a)(2) covers only "the United States government; ... the State of Colorado, its departments or institutions, and the political subdivisions thereof". Another state's government, or a foreign government, isn't within it. Round 1 checked the billing conditions, not which governments are covered.

Proposed:

> Stays billed to and paid directly by the U.S. government, the State of Colorado or a Colorado local government, or by a charitable organization, and used for its own governmental or charitable purposes, are exempt too (section 53-155).

### Checked and correct (new or changed text)

- 10.75 percent of the purchase price (53-156(a)). Collected from the purchaser and stated separately on any record (53-156(b), (c)).
- 53-158: assume, absorb, not added, refunded. All four limbs are present.
- 33-48(a)(4): the application needs a valid city lodger's tax account number. The row's wording is fair.
- Third-party collector: joint liability (53-5(b), (c)).
- 53-7(b)(3): by the 20th for the preceding month.
- 53-16(a), 53-17, 53-19, 53-20: as stated.

---

## edu-lodging-tax-frederick

### Round 1 fixes

All seven are applied correctly:

- F1: zero returns as the safe course; the platform "whether or not" wording kept with 4-301(7).
- F2: the $10,000 CPA statement within 180 days (4-305(a)).
- F3: due in 10 days, petition within 15, in writing, figures under penalty of perjury (4-310(b), (c)); 4-307's 15 days after notice.
- F4: 4-96 license from the Town Clerk, one per place of business.
- F5: softened correctly. 4-301(7) shows the code expects the tax on platform-booked homes. It doesn't define a home as lodging.
- F6: 4-304(c), (d) and 4-306(b), fairly put.
- F7: (1.5) added, but with one limb missing (below).

### R2-F1 (minor): a court not of record also can't fine more than $300

Row: "but state law caps a municipal jail sentence at 364 days, and a municipal court that isn't of record can't jail at all (C.R.S. 13-10-113(1)(a), (1.5))". Subsection (1.5) says such a court shall not incarcerate "or fine the person in an amount that exceeds three hundred dollars". The row now cites (1.5) but drops its fine limb, and that limb limits the $1,000 the code states. The citations row's note already has it.

Proposed:

> ... but state law caps a municipal jail sentence at 364 days, and a municipal court that isn't of record can't jail at all or fine more than $300 (C.R.S. 13-10-113(1)(a), (1.5)).

### Checked and correct

Every other sentence, read against 4-300 to 4-316, 4-91 to 4-96 and 13-10-113:

- The rate and definition (4-301(1), (2), 4-302).
- The exemptions (4-303) and the burden of proof (4-306(f)).
- Registration (4-304(a), (c) to (f)).
- Returns and payment (4-305(a), (b)), penalty and interest (4-305(c), (d)), records and inspection (4-306).
- Liens and certification to the County Treasurer (4-311, 4-312).
- The offense with each day separate (4-310(a)).
- Limitations (4-316(a), (b)).
- The 2.5 percent state-collected sales tax and its license (4-93, 4-95, 4-96).

No contradiction with the parent row. The row doesn't touch advertised pricing, so R2-D1 doesn't affect it.
