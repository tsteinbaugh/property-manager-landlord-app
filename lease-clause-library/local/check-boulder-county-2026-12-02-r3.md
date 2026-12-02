# Boulder County (08013): independent check, round 3 (SOP rule 80, the last), 2026-12-02

Checker: Claude Code. I wrote none of the rows and did no earlier round. Read only; no row was edited. I read the three rows first. Then I read each cited section whole from the corpus. Only after that did I read round 2 (`check-boulder-county-2026-12-01-r2.md`) and the log section "Boulder County: round 2 fixes (2026-12-02)". In scope are the three rows edited after round 2.

Sources read (under `~/local-corpus-build/CO/`):
- Land Use Code (LUC), edition of Aug. 6, 2026, text layer: Art. 14 whole (14-100 to 14-600); 4-516(H) whole and (K) whole; 17-100 whole; 17-200; 17-300(A) to (G); 18-138 whole; 19-500 intro and (F)(1) to (2) whole, including (F)(2)(c).
- OWTS Regulations (adopted Aug. 10, 2026; eff. Sept. 24, 2026; text layer): cover page; Sections 1 and 2 whole; 4.1 to 4.7; 5.2; 6 whole; 7 whole; 8 whole; 9 whole; 10 whole; 12.1; NDDS (17.1(A)).
- C.R.S. (2026 text in `_state/statutes/`): 30-15-401(1)(a)(I)(A) and (B), (I.5)(A) to (C), (1)(q)(I) to (III); 30-15-402 whole; 31-15-402 whole; 25-10-113(1) to (3); 29-20-111 whole; 29-35-402(6), (21); 29-35-403(1) to (3).

Severity: **SERIOUS** = changes a duty, deadline, penalty or territory, or drops an exception; **MINOR** = everything else.

---

## 1. edu-rubbish-weeds-unsafe-structures-boulder-county: 1 SERIOUS, 1 MINOR

Round 2's fixes are right. LUC 4-516(K)(5)(e) keeps only "the prohibition on using vehicles or trailers for storage" for agricultural products and operable agricultural equipment. 14-200(A)(3)(a) and (b) exclude buildings on land subject to the Mined Land Reclamation Act and the Surface Coal Mining Reclamation Act. The new sentences match both.

**1a. SERIOUS (penalty): the code doesn't use 17-300's criminal penalty for Article 14.** LUC 17-100(A): "All provisions of the Code ... may be enforced as a violation of the county's zoning regulations (see 17-300, below ...), with the following additions or exceptions: ... 6. Article 14 (Rubbish) shall be enforced in accordance with the provisions specified in that Article." Article 14 has no fine or jail term. 14-100 mentions "the provision for criminal penalties", but no section of Art. 14 provides one. 14-600 keeps "other applicable regulations of the county or ... state or federal law" open, and 17-100(B) allows "any legal or equitable means recognized by the Colorado State Statutes". Neither one makes 17-300(F)(2) (a zoning penalty under C.R.S. 30-28-124) apply to a rubbish, weed or unsafe-structure violation. So the row gives a penalty for this article that the code carves out. Earlier rounds read 17-300 but not 17-100. (The 30-15-402 civil infraction question stays unstated, as the notes say.)
- Old: "The county may use its other remedies too (section 14-600), and the code punishes a criminal violation of it by a fine of up to $100, up to 10 days in jail, or both, each day a separate offense (section 17-300(F)(2))."
- New: "The county may also use its other remedies under its own rules and state or federal law, alone or together (section 14-600). The code says this article is enforced by its own terms rather than as a zoning violation, and the article sets no fine of its own (section 17-100(A)(6))."
- Follow-on (notes and citations, not bodyText): in the row's notes, replace "Art. 14 names no penalty although 14-100 mentions criminal penalties; the row uses the code-wide 17-300(F)(2)." with "Art. 14 names no penalty although 14-100 mentions criminal penalties; 17-100(A)(6) carves Art. 14 out of zoning enforcement (17-300), so no fine is stated (round 3)." In `citations-local-CO.csv` row 115, change "17-300(E), (F)" to "17-100(A); 17-300(E)". 17-300(E) stays because 14-500(A)(2) borrows its entry procedure.

**1b. MINOR: 31-15-402's own qualifiers.** C.R.S. 31-15-402(1) and (4) cover a nuisance "committed by a tenant", and they apply "Unless the lease provides otherwise". The row only describes the statute to say it doesn't name counties, so nothing turns on this. For accuracy:
- Old: "The state rule that makes a tenant liable for your abatement costs and fines after a city notifies you both is written for city nuisance ordinances"
- New: "The state rule that, unless the lease says otherwise, makes a tenant liable for your abatement costs and fines for a nuisance the tenant caused, after a city notifies you both, is written for city nuisance ordinances"

Checked OK, every other sentence: 14-100 and 14-300(A) and (B) (territory; the municipal-consent and special-district exceptions); 14-400(C), (E) and (G)(1) to (3) (definitions; the noxious weed carve-out); 14-200(A)(1) to (3) (exceptions); 14-500(B)(1) to (3) (notice to the owner of record at both addresses and to other known responsible parties; ordinarily 30 days; a written appeal within 30 days, plus three if mailed; a shorter appeal time only with abatement under 30 days); (C) and (D) (hearing with notice; entry and seizure warrant); (E)(3) and (4) (5% and 10% caps; 60 days; certified to the treasurer; 10% penalty); C.R.S. 30-15-401(1)(a)(I)(A) (rubbish lien ahead of all but general taxes and prior special assessments; tax-sale laws), (I.5)(A) and (B) (lien by recording date; tax-sale laws), (1)(q)(II) (lien until paid; no tax-sale sentence, so it's rightly left out); 4-516(K)(1) and (5)(a) to (e). Plain words; no team notes in bodyText.

## 2. edu-septic-permit-maintenance-boulder-county: OK (2 MINOR)

Round 2's fix is right. OWTS 6.1(C)(6): operating permits are not valid after a change of use needing a Section 7 permit "unless the Property Owner or occupant has obtained a change of use permit ... and/or repair permit pursuant to Section 4.4". The row's "until that permit (or a repair permit) is obtained" matches.

**2a. MINOR: who can call for more frequent inspection of a higher-level treatment system.** 9.2(C)(2) reads "BCPH or Division requirements". The Division is the state's Water Quality Control Division, not only the county health department.
- Old: "unless the manufacturer, the design or the health department calls for more often (section 9)."
- New: "unless the manufacturer, the design, the county health department or the state calls for more often (section 9)."

**2b. MINOR (no change proposed): 25-10-113(1).** The statute also makes it a civil infraction to "permit the use of any on-site wastewater treatment system without first applying for and receiving a permit as required under this article". The row gives only the county's $50-a-day penalty (6.2; 25-10-113(2)). The row doesn't say this is the only penalty. Whether the county's operating permit is a permit "required under this article" isn't settled by the text, so leaving it out is acceptable.

Checked OK: cover page (effective Sept. 24, 2026); 2.1(B), 2.3, 2.6(A)(1) and (2), 2.7; 6.1(C), (C)(1) to (6) (the three-part "none of these" test; use prohibited; verify or replace); 6.2 (NOV with 30 days or longer; Board hearing; up to $50 a day); 25-10-113(2); 8.2(A) to (F) and (H) (intervals; the "shorter intervals" qualifier; daily watching given as advice); 6.1(C)(4) records; 5.2(A); 4.1(A); 4.4(A) to (C) (two business days; emergency use); 7.1 ("may have to be modified or replaced" is fair, given 7.1's "unless it is determined by BCPH that the existing OWTS is adequately designed"); 12.1(D) and (E), given as design assumptions; LUC 18-138(B)(1); 4.7; 9.1(C) and (D), 9.2(B), 9.4 (same $50 a day after a 30-day NOV); 10.1 and 10.3. The last paragraph's pointers are plain.

## 3. edu-accessory-dwelling-boulder-county: 1 SERIOUS, 1 MINOR

Round 2's fixes, and the log's narrowing of 5a, are right. "Only as approved" is in 4-516(H)(5)(f) and (7)(e) only. A recorded notice is required for all three types ((5)(g), (6)(h), (7)(f)). The yearly report and the termination sentence are in (5)(e) and (6)(g). 19-500(F)(2)(b)(x) keeps the limits of earlier approvals and conservation easements. Each is now in its own sentence.

**3a. SERIOUS (drops an exception): the disaster recovery unit's 900 square foot limit has a conversion exception.** 19-500(F)(2)(c)(iv)(A): "An Accessory Dwelling may be developed by converting existing Floor Area on a Parcel into a Dwelling Unit. ... (2) In order to allow the reasonable reuse of an existing Structure, the Director may grant an exception to the size limitation if good cause is demonstrated." The row states the limit with no exception. Stakes are low for a landlord, but the exception is dropped.
- Old: "one accessory dwelling of up to 900 square feet on a property whose main home the Marshall Fire of December 2021 destroyed, or at the director's discretion damaged."
- New: "one accessory dwelling of up to 900 square feet on a property whose main home the Marshall Fire of December 2021 destroyed, or at the director's discretion damaged. Where the unit is made by converting existing floor area, the director may allow more for good cause."

**3b. MINOR: covered porches.** (5)(b) and (6)(e) let the Board approve covered porches beyond the 700 and 1,800 square foot limits, as long as no other floor area exceeds the limit and the porch is never enclosed. The living space limit the row states is right. Optional: add "(the county may approve a covered porch beyond that)" after "limited to 700 square feet" and after "limited to 1,800 square feet".

Also minor, and not in bodyText: `citations-local-CO.csv` row 123's summary still says "use only as approved" for all units. Optional: change it to "family care and historic units used only as approved".

Checked OK: 4-516(H)(1)(a) to (d), (2)(a) to (c), (5)(a), (b), (d) to (g), (6)(e) to (h), (7)(a), (b), (e), (f); 19-500(F)(2)(a), (b)(i), (iii), (viii), (x). "Can't be any kind of short-term or vacation rental" matches (b)(iii), which bars primary dwelling short-term, secondary short-term and vacation rentals. "Can't be rented to an ordinary tenant who isn't the family member or worker" follows from (1)(a) and (b). "No such occupant limit for a historic or disaster recovery unit" is right. C.R.S. 29-20-111(3) is quoted correctly, and the "for the courts" sentence is proper. C.R.S. 29-35-402(21)(b) and 403(2)(b): the county reading is right; "stops a local government" is qualified at once by the next sentence. The CDP size claim holds within the limits the notes state.

---

## Summary

| Row | Result |
|---|---|
| edu-rubbish-weeds-unsafe-structures-boulder-county | 1 SERIOUS (17-300(F)(2) penalty doesn't apply to Art. 14: 17-100(A)(6)); 1 MINOR (31-15-402 qualifiers) |
| edu-septic-permit-maintenance-boulder-county | OK; 2 MINOR (state Division in 9.2(C)(2); 25-10-113(1), no change) |
| edu-accessory-dwelling-boulder-county | 1 SERIOUS (disaster recovery unit conversion size exception, 19-500(F)(2)(c)(iv)(A)(2)); 1 MINOR (covered porches; citation summary) |

Round 2's five fixes are all correctly applied. This is the last round (rule 80), so the two SERIOUS fixes should be applied and read against 17-100(A)(6) and 19-500(F)(2)(c)(iv) at sync, and the rows listed in the log's §13.
