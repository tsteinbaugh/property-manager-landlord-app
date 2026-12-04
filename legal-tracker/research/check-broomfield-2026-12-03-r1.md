# Independent check, round 1: Broomfield rows (2026-12-03)

Rows: `legal-tracker/research/staging/court-broomfield.csv` (11 rows). Checked from disk only; no CSV edited.

What was done:
- Every quote piece (split on `[...]`) was machine-checked against the saved Broomfield texts, the Douglas e-filing page, the Lexis small claims rules and the official 2026 C.R.S. text (titles 0, 13, 30, 38): 0 missing.
- Read whole in the 2026 text:
  - C.R.S. 13-40-104(1) and (4), 106, 107, 108, 111, 112, 113.5, 115, 122;
  - 38-12-1302 and 1303;
  - 30-1-104, 105.5, 106 to 111, 116;
  - 38-20-102(3), 107, 109, 116(1)-(2);
  - 13-6-501;
  - Colo. Const. art. XX, sec. 11;
  - C.R.C.P. 507 and 515;
  - C.R.M. 8(b).
- Ordinance No. 2269 compared with its page image: 2-60-060 is unchanged existing text, neither bold nor struck, so "as set out in Ordinance No. 2269" is right.
- Zone map legend compared with the page image: Zone 1 $7, Zone 2 $3, Zone 3 $2, Zone 4 $4, Zone 5 $6, dated 6/5/2026. This matches the OCR and the schedules.
- Every related id named in a row exists. The only unmatched token is the host name `co-broomfield.civicplus.com` in notes, which is not an id.

Questions the drafting log put to the checker:
- **Writ fee, the $25 retention.** This is a real conflict. 30-1-106(1) bars a sheriff from charging, demanding or receiving "any greater sum" than the fees allowed by law. Under (gg) and (2), the fee allowed is actual expenses. Keeping any part of a deposit above actual expenses is receiving a greater sum (see also 30-1-111). Not calling the itemized charges a conflict is right: the guide bills extra only past two hours, and the schedule caps the writ at $200 within two hours.
- **Notices.** Rightly called a conflict, even though the guide calls itself general information. The 3-day, end-of-lease and posting points are each sized right against 1302(1), 1303(1)-(3) and (5), 104(1)(d)-(e), 106, 107 and 108. A 3-day notice is shown as lawful only where the statutes allow it (nonresidential or employer housing; a week-to-month or at-will exempt tenancy).
- **The 30-1-104 reach.** The civil-process row frames it in the rule text ("adopted by resolution 'pursuant to C.R.S. 30-1-104'"), but the writ-fee row's rule text doesn't say so (see M2). "No separate sheriff's office" is an inference, not a statement in anything read (see M1).

## SERIOUS

None.

## MINOR

**M1. `crt-co-broomfield-bpd-civil-process`: the authority claim is stated wider than what was read.**
- No saved source says Broomfield has "no separate sheriff's office". The ordinance says the police department "includes all municipal police functions and all county sheriff functions". Art. XX, sec. 11 also ends "as far as applicable", which the row drops.
- Source: "the ordinances shall designate the officers who shall perform the acts and duties required of county officers pursuant to this constitution or the general laws of the state of Colorado, as far as applicable."

Replace:
> Broomfield has no separate sheriff's office. Under the state constitution, Broomfield's ordinances designate the officers who perform the duties the constitution and general laws require of county officers (Colo. Const. art. XX, sec. 11),
with:
> Broomfield's county sheriff functions are carried out by its police department. Under the state constitution, Broomfield's ordinances designate the officers who perform the duties the constitution and general laws require of county officers, as far as applicable (Colo. Const. art. XX, sec. 11),

**M2. `crt-co-broomfield-bpd-writ-fee`: the rule text measures Broomfield against 30-1-104 and 106 without saying that the measure is the statute Broomfield itself cites.**
- The notes say whether 30-1-104 binds the police department isn't settled. The landlord-facing rule text should carry that framing too.
- Source (guide): "The $200 deposit is based on actual expenses for two officers for two hours and outlined in C.R.S. 30-1-104 (1)(gg)."

Replace:
> Where this doesn't mesh: for service and execution of a writ of restitution the officer may charge
with:
> Where this doesn't mesh with the statute the guide and schedule themselves cite: for service and execution of a writ of restitution the officer may charge

**M3. `crt-co-broomfield-bpd-civil-process`: in the rule's service sentence, "at least 7 days before the appearance date" reads as attached to the mailing.**
- Source (13-40-112(3)): "Personal service or service by posting shall be made at least seven days before the day for appearance specified in such summons".

Replace:
> For an eviction summons, service is statewide: personal service, or posting only after diligent effort at personal service, with the summons and complaint mailed first-class by the next business day after filing, at least 7 days before the appearance date (counting backward under C.R.C.P. 306(a)), and personal service only
with:
> For an eviction summons, service is statewide: personal service, or posting only after diligent effort at personal service, made at least 7 days before the appearance date (counting backward under C.R.C.P. 306(a)), with the summons and complaint also mailed first-class by the next business day after filing, and personal service only

**M4. `crt-co-broomfield-bpd-summons-guide`: the "For a landlord:" line contradicts itself.**
- It says "if the Civil Unit or a server posts, mail ... whichever way service is made".
- It also leaves the landlord without the practical consequence of 115(1), which the rule states.
- Source (13-40-112(2)): "In addition, the plaintiff shall mail, no later than the next business day following the day on which the plaintiff files the complaint, a copy of the summons".
- Source (115(1)): "if service was had only by posting ... the court shall enter judgment for the plaintiff to have restitution of the premises and shall issue a writ of restitution. The court may also continue the case ... until personal service upon the defendant is had."

Replace:
> For a landlord: count the service deadline back seven days from the appearance date on the summons; if the Civil Unit or a server posts, mail the summons and complaint yourself by the next business day after filing, whichever way service is made; and serve a victim-survivor tenant only in person.
with:
> For a landlord: count the service deadline back seven days from the appearance date on the summons; mail the summons and complaint yourself by the next business day after filing, whichever way service is made; serve a victim-survivor tenant only in person; and if you want a money judgment and not only possession, have the tenant served in person, since service by posting supports only a judgment for possession.

**M5. `crt-co-broomfield-bpd-writ-execution`: the guide's claim about "and all other occupants" is stated as fact.**
- The sentence comes after the "Its guide says:" list ends and isn't attributed. It reads as the law, but the row itself says who the writ reaches is for the court.
- Source (guide): "Including the phrase "and all other occupants" to the list of defendants on the submitted paperwork allows the property owner to evict all people at the real property, whether they are included by name or not."

Replace:
> Naming 'and all other occupants' among the defendants lets officers remove anyone else there; an eviction of one person or one room should say so in the paperwork.
with:
> The guide says naming 'and all other occupants' among the defendants lets officers remove anyone else there, and that an eviction of one person or one room should say so in the paperwork.

**M6. `crt-co-broomfield-bpd-property-pets`: the 72-hour warning is called "Broomfield's municipal code", but the code wasn't read.**
- The row's notes say: "Broomfield's code compliance rule behind the 72-hour warning wasn't read".
- Source (guide): "If the items remain for more than 72 hours, the property owner may be contacted by a Broomfield code compliance officer for a violation."

Replace:
> The 72-hour code compliance warning is Broomfield's municipal code, not the eviction statute.
with:
> The 72-hour warning is the guide's statement about Broomfield's code compliance officers; the eviction statute doesn't set it.

**M7. `crt-co-broomfield-bpd-property-pets`: the notes misread 38-20-107(1).**
- The thirty days is when a foreclosure action may be filed. The lien ends if no action is started "within sixty days" (ninety for 38-20-106 liens) "after charges become due and payable".
- Source: "If any such charges ... are not paid within thirty days after the same become due and payable, the ... person to whom such lien is given may file a foreclosure action ... In the event that the lienholder does not foreclose the lien by commencing a judicial action within sixty days and if, under section 38-20-106, within ninety days after charges become due and payable, the lien shall terminate."

In `notes`, replace:
> 38-20-107(1)'s period runs from charges unpaid thirty days after due; the row points to the subsection rather than restating its count.
with:
> 38-20-107(1) lets the lienholder sue once charges are unpaid thirty days after they're due and ends the lien unless the action is started within sixty days (ninety for a 38-20-106 lien) after the charges become due and payable; the row points to the subsection rather than restating its count.

**M8. `crt-co-broomfield-sc-not-published`: the default-judgment summary drops Rule 515(a)'s evidence clause, and the landlord line doesn't say to bring evidence.**
- Source (C.R.C.P. 515(a)): "the court shall be satisfied that venue of the action is proper pursuant to C.R.C.P. 503 and may require the plaintiff to present sufficient evidence to support the plaintiff's claim."

Replace:
> default judgment only if service was proved at least 15 days before trial and the court is satisfied venue is proper (C.R.C.P. 515(a); co-rule-515-a-small-claims-default-venue).
with:
> default judgment only if service was proved at least 15 days before trial and the court is satisfied venue is proper, and the court may require evidence supporting the claim (C.R.C.P. 515(a); co-rule-515-a-small-claims-default-venue).

Replace:
> serve at least 15 days before trial; and follow the court's notice of trial in your case.
with:
> serve at least 15 days before trial; bring your evidence to trial even if the tenant may not appear; and follow the court's notice of trial in your case.

## OK rows

- `crt-co-broomfield-courthouse`
- `crt-co-broomfield-court-resource-center`
- `crt-co-broomfield-virtual-prior-approval`: 113.5(1)(a) and (2) are stated with the 48-hour discretion and "to the extent practicable". The `[...]` after "conference," spans only a page header in the official text.
- `crt-co-broomfield-fed-returns`: 13-6-501(5) is right. C.R.M. 8(b)(1) lists no FED function that needs no consent.
- `crt-co-broomfield-bpd-notices`: all points are sized right (see above); the CARES pointer matches the VERIFIED row.
- Rows OK apart from the MINOR items above: `crt-co-broomfield-bpd-civil-process`, `crt-co-broomfield-bpd-summons-guide`, `crt-co-broomfield-bpd-writ-fee`, `crt-co-broomfield-bpd-writ-execution`, `crt-co-broomfield-bpd-property-pets`, `crt-co-broomfield-sc-not-published`.
  - In these rows, the 122(1)-(4), 38-20 lien limits, 30-1-104(1)(a.5), (b.5), (h.5)(II), 105.5, 109, 116(1), 13-40-111(1), 112 and 115 statements match the statutes.
  - The $265 arithmetic is correct.

Counts: 0 SERIOUS, 8 MINOR (in 7 rows); 5 rows fully OK.
