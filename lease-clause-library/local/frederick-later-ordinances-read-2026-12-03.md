# Frederick (0828360): ordinances after Ord. 1410, read against the 22 rows, 2026-12-03

Scope: the 22 Frederick rows in `local-clauses-CO.csv` and their citations in `citations-local-CO.csv`. No CSV was edited and nothing was fetched from the web. Sources read:

- `~/local-corpus-build/CO/frederick/ordinances-2026-12-03/` (`SOURCES.txt`):
  - `ord-1425.docaccess.html`, read whole, with `<del>`/`<ins>` kept as `[[DEL:]]`/`{{INS:}}`.
  - `ord-1414.txt`, read whole.
  - `ord-1420.txt`, read whole.
  - `minutes-2026-08-05.txt` is empty (3 bytes), so the minutes add nothing.
- The code on disk: `f.txt` (through Ord. 1410) and `luc.txt` (2026 Land Use Code).
- `~/local-corpus-build/CO/_state/statutes/crs2026-title-31.txt` and `-title-38.txt`.

## 1. Result

| Result | Rows |
|---|---|
| (b) changed: citation only, from Ord. 1425 § 32 | `edu-right-of-way-landscaping-frederick`, `edu-historic-landmark-upkeep-frederick`, `edu-boarding-rooming-house-frederick` |
| (c) one sentence not settled: Ord. 1416's text isn't saved | `edu-water-leaks-frederick` (the 13-3-327 and 13-3-328 sentence) |
| (a) unchanged | the other 18 rows |

`edu-right-of-way-landscaping-frederick` also has a residual for Ord. 1417 (section 4). No later ordinance changes what any row claims: no figure, deadline, duty or penalty. Ord. 1425 only moves the administrative-citations paragraph within 16-6-180, so three rows' citations change.

## 2. The ordinances, and when they take effect

**Ord. 1425** (Land Use Code corrections). The portal records it as passed Oct. 21, 2026, 3-0.

Section 39 reads, verbatim: "This Ordinance shall take effect on according to law." The date was left out.

Frederick is a statutory town (ledger). For a statutory town, C.R.S. 31-16-105 sets the effective date:
- Ordinances "of a general or permanent nature and those imposing any fine, penalty, or forfeiture" must be published in a newspaper.
- Such ordinances "shall not take effect and be in force before thirty days after they have been so published."
- The only exceptions are ordinances calling special elections and emergency ordinances that state the reasons "in a separate section". Ord. 1425 is neither.

So Ord. 1425 takes effect 30 days after its publication. **The publication date isn't in the files.**
- The text says "ordered published in full", with the day left blank.
- The earliest possible effective date is **Nov. 21, 2026**, if it was published Oct. 22.
- It is in force on Dec. 3, 2026 only if it was published by Nov. 3.

Three caveats about the source, none of which changes a row:
1. The file is the agenda attachment, unsigned and undated. DocAccess marks it "generated using AI technology and may contain errors". If the board amended it at the hearing, the adopted text could differ.
2. A board of trustees has a quorum of four (C.R.S. 31-4-301(3)). Actions need "the concurrence of a majority of those present if a quorum exists" (31-16-103). The 3-0 tally doesn't show how many trustees were present.
3. Section 36 lets the codifier renumber. The new number in section 3 below is the ordinance's own: "new Section 16-6-180.C.3.g".

**Ord. 1414** (May 6, 2026, 6-0). It repeals and reenacts Chapter 2, Article IX, adding Division 4, the Historic Preservation Committee (2-9-400 to 2-9-430). Section 3: "published and become effective according to law" (the same 30-day rule).

**Ord. 1420** (first reading July 15, 2026; adopted Aug. 5, 2026, 6-0, "ordered published in full"). It adds section 12-6, adopting the Parks, Open Space, and Trails Design Standards by reference. The commission may amend the standards, and an amendment takes effect after 30 days posted on the town's website. Section 4: "take effect according to law."

**Ord. 1413** (adopted the 2026 Land Use Code, Apr. 1, 2026; text not saved). `luc.txt` doesn't name Ord. 1413 or any adopting ordinance, but everything else matches:
- 16-1-100 sets the effective date as "June 1, 2026", which matches 1425's recital.
- The PDF was created May 13, 2026, after Apr. 1.
- The text Ord. 1425 strikes is in `luc.txt` word for word:
  - "Proposed uses that combine more than one listed use" (16-2-30.C, line 520);
  - "and not to exceed one thousand (1,000) square feet" (ADU, line 1762);
  - "Bed and breakfast and other such transient lodging" (line 1886);
  - "painted murals" (line 4783);
  - "1 per XXX of indoor event" (line 5254);
  - 16-6-180(C)(8), "Administrative Citations" (line 10007).

So `luc.txt` is the code Ord. 1425 amends, and it is consistent with being the code Ord. 1413 adopted. Confirming that needs 1413's text.

**Titles only:** 1411, 1412, 1415, 1416, 1417, 1418, 1419, 1421, 1422, 1423, 1424, 1426 and 1427. No row is expected from these, apart from 1416 and 1417 (section 4). Numbers 1411 to 1427 are all accounted for. Whether anything after 1427 was adopted by Dec. 3 isn't in the files.

## 3. Row by row

Sections are those in each row's bodyText and its citation rows. "Amended" means amended by an ordinance above.

### edu-right-of-way-landscaping-frederick: (b), citation only; Ord. 1417 residual

Sections: LUC 16-4-80(B), (F)(2)(a)-(c); 16-6-180(C)(2), (C)(3)(a), (C)(3)(b), (C)(8); F.M.C. 11-54, 11-55(c), (d)(5), 11-56, 11-58(c), 1-71, 1-72(a), 10-7(b), (e); C.R.S. 31-15-401(1)(c).

Amended: only 16-6-180. Ord. 1425 § 32, verbatim: "Section 16-6-180.C.8, Town of Frederick Land Use Code, 'Administrative Citations,' shall be moved in its entirety to Section 16-6-180.C.3, 'Civil remedies and enforcement powers,' and included as new Section 16-6-180.C.3.g."

`luc.txt` shows (C)(3) runs a to f, so (C)(3)(a) and (C)(3)(b) keep their letters, and so does (C)(2). Ord. 1425 doesn't amend 16-4-80.

- Current: "An unpaid penalty can bring a $25 late fee and 10 percent yearly interest, and it is a lien on the property (section 16-6-180(C)(8))."
- Replacement: "An unpaid penalty can bring a $25 late fee and 10 percent yearly interest, and it is a lien on the property (section 16-6-180(C)(3)(g))."

Other things Ord. 1425 adds (leads, not changes):
- § 28 adds "g. Right-of-Way Tree Lawn Replacement" to 16-6-40.C.2's list of administrative applications. So replacing tree-lawn landscaping is now a listed application type. The ordinance says nothing about who must apply or when, so the row's sentences stay true.
- Ord. 1420's design standards (text not saved) may cover tree lawns. They govern park, open space and trail design, a development matter.

Ord. 1417 residual: see section 4.

### edu-historic-landmark-upkeep-frederick: (b), citation only

Sections: LUC 16-11-20, -40, -90(A), (B), -160(A)-(D), -170, -190(A), (B); 16-6-180(C)(2), (C)(3), (C)(8).

Amended:
- 16-6-180 (Ord. 1425 § 32, above).
- Ord. 1414's Division 4, compared below.

- Current: "and withhold permits for the property until the violation is corrected, whether or not the current owner caused it (section 16-6-180(C)(3) and (8))."
- Replacement: "and withhold permits for the property until the violation is corrected, whether or not the current owner caused it (section 16-6-180(C)(3))."

The row's three remedies are now all in (C)(3): the notice of violation is (a), withholding permits is (b), and citations are (g).

**Ord. 1414, Division 4 against the row.** Section 2-9-430: the committee is advisory, and the Board of Trustees "shall have final authority in the adoption of historic preservation plans and legislation, designation of historic landmarks and historic districts and alteration certificates according to Article 11 of the Land Use Code".

That matches LUC 16-11-30, which already points to "Division 4, Article IX of Chapter 2", and 16-11-40(A): the board designates "by adopting an ordinance after a recommendation by the Historic Preservation Committee". The row says "Designation is made by town ordinance" and doesn't say who issues alteration certificates. Nothing in the row changes.

Ord. 1414 also fills the ledger's place-wide gap (iii) for Chapter 2, Article IX: the article as reenacted on May 6, 2026 is now on file.

### edu-boarding-rooming-house-frederick: (b), citation only

Sections: LUC 16-13-30 ("Boarding and rooming houses"); 16-2-30 Table 2-1 and (F)(11); 16-4-130; 16-6-180(C)(2), (C)(3), (C)(8); C.R.S. 29-20-111(3).

Amended:
- **16-13-30 (§ 35).** The ordinance adds "Heavy commercial vehicle" and "Short-term rental". It changes "Industrial, light" and "Outdoor storage facility". The boarding definition isn't marked and falls under "***", which means unmodified.
- **16-2-30 (§§ 3-6).** These sections change:
  - (C), Multiple Uses;
  - Table 2-1: a new marijuana row, oil and gas, and Recreation Center;
  - Table 2-2;
  - (F)(31).

  The boarding row of Table 2-1 and (F)(11) aren't touched.
- **16-4-130 (§ 17).** Only B.10 (loading docks) is replaced. The multi-dwelling architecture standards the row relies on aren't touched. § 8 adds a pointer from 16-2-40.D.2 to 16-4-130's color and material provisions, which doesn't concern this row.
- **Table 3-1 notes (§ 12) and Table 4-5 (§ 16).** The boarding note and the boarding parking line both appear unmarked.
- **16-6-180 (§ 32).** Change the citation:
  - Current: "and withhold permits for the property until the violation is corrected, whether or not the current owner caused it (section 16-6-180(C)(3) and (8))."
  - Replacement: "and withhold permits for the property until the violation is corrected, whether or not the current owner caused it (section 16-6-180(C)(3))."

### edu-water-leaks-frederick: (c) for one sentence; the rest unchanged

Sections: F.M.C. 13-3-323, 13-3-325(e), 13-3-326(b)(1)-(3), 13-3-327, 13-3-328, 13-1-100, 1-71, 1-72, 1-74, 1-76, 10-7(b), (e); C.R.S. 31-15-401(1)(c). No ordinance whose text is on file amends any of these.

**Ord. 1416.** The brief gives its subject as "amends Municipal Code 13-2-230, the water shortage plan". In `f.txt`, 13-2-230 is "Dedications for infill or special circumstances", a cash-in-lieu allowance for water dedication (Ord. 1387, 2023). It isn't the shortage plan. The plan is in 13-3-326(a) and 13-3-327 to -329. No water row cites 13-2-230 (checked: this row, the two sub-billing rows, utility-lien, service-line-freeze and backflow).

So the title, as given, doesn't reach a row. Its "water shortage plan" description, though, points at sections this row states:
- Sentence at risk: "The board of trustees or the town manager may also impose mandatory water use restrictions from the town's Water Shortage Contingency Plan at any time (section 13-3-327). A water customer may appeal a surcharge for excessive use or for breaking those restrictions, in writing to the board of trustees, within 15 days of the bill (section 13-3-328)."
- Why it can't be settled: it depends on whether 1416 amends 13-3-327 to -329 or the plan itself. The plan is adopted by resolution (02-R-40), so a change to the plan leaves the sentence true. A change to 13-3-327 or -328 might not.
- What settles it: 1416's text (`frederickco.portal.civicclerk.com`, May or June 2026 meetings).

Citation rows are missing (section 5).

### Rows (a) unchanged

**edu-water-subbilling-frederick** and **water-subbilling-disclosure-frederick.** F.M.C. 13-3-319, plus C.R.S. 6-1-737 and 38-12-801. No ordinance on file amends chapter 13 article 3. Ord. 1416 is as described above, and 13-3-319 isn't 13-2-230.

**edu-furnished-heat-frederick.** F.M.C. 18-14-10, 18-14-20(f), 18-1-60(b) and (e), 1-72(a); the 2024 IPMC 602.3 and 602.5. No ordinance after 1410 touches chapter 18.

**edu-medical-marijuana-lease-frederick.** F.M.C. 10-303 to 10-311 and 1-72(b); LUC 16-2-40(F)(1) and (2).
- Ord. 1425 amends 16-2-40 only at D.1, D.2, D.7, E and Table 2-4. (F) isn't touched.
- § 4 adds a Table 2-1 row, "Marijuana retail sales, cultivation, manufacturing, medical, hospitality, testing, transport, and delivery", under Commercial. The transcript shows no P or C in any district for it. That row is about marijuana businesses ("Marijuana uses" in 16-13-30 means medical and retail marijuana businesses). The row's claims are about a patient's or caregiver's grow at home, so nothing changes.

**edu-sidewalk-snow-frederick.** F.M.C. 11-71 to 11-76, 1-71, 1-72(a), 10-7; C.R.S. 31-15-702. Not amended.

**edu-town-utility-lien-frederick.** F.M.C. 13-3-320 to -323, 13-200, 13-205, 13-300, 13-302, 1-76; C.R.S. 38-12-503, -505, -510. Not amended. 13-2-230 isn't cited.

**edu-weeds-rubbish-frederick.** F.M.C. 7-31 to 7-39, 10-7(c), 1-72(a) and (d), 1-76. Not amended.

**edu-graffiti-frederick.** F.M.C. 10-76 and 1-76; C.R.S. 31-15-401(1)(c). Not amended.

An observation for this row's still-owed round 3 (it isn't from a later ordinance): 10-76(k) reads "This Section is declared to be a noncriminal offense. Upon conviction, penalties set forth at Section 10-9 of this Code may be imposed". 10-9 points to 1-72 (up to $1,000). The row says "The code sets no specific fine for failing to remove graffiti after notice". Whether a failure to remove after notice is a violation of 10-76 that (k) reaches is the point for round 3 to settle.

**edu-water-service-line-freeze-frederick.** F.M.C. 13-3-302, 13-3-305, 13-3-309, 13-3-311, 13-1-100, 1-71, 1-72, 10-7; C.R.S. 12-155-118, 38-12-505 and -506. Not amended.

**edu-backflow-testing-frederick.** F.M.C. 13-4-400 to -411; LUC 16-4-80(B) and (G)(1)(a)(4); 5 CCR 1002-11; C.R.S. Ord. 1425 doesn't amend 16-4-80, and nothing amends 13-4.

**edu-dangerous-places-frederick.** F.M.C. 11-44, 1-21, 10-247; LUC 16-4-20(A), 16-4-90(E)(2)(c), (E)(7)(a) and (E)(8). Ord. 1425 amends 16-4-90 only at C.2 (loading areas) and C.3 (ground-mounted mechanical equipment). (E) (fencing and walls) isn't touched, and 16-4-20 isn't amended.

**edu-business-license-frederick.** F.M.C. 6-1 to 6-14 and 6-31. Not amended. Ord. 1425's home-occupation text ("hours stated in the business license") doesn't concern rentals.

**edu-junked-commercial-vehicles-frederick.** F.M.C. 8-22, 8-24 to 8-30, 8-41, 8-42, 10-248, 1-21, 1-71 to 1-75, 10-7; C.R.S. Not amended. Ord. 1425 § 9 strikes the home-occupation allowance for "one (1) commercial, non-passenger vehicle" of up to 25 feet, and § 35 adds a "Heavy commercial vehicle" definition. The row relies on F.M.C. 8-41, not the Land Use Code, so its sentences stand.

**edu-rodent-pests-frederick.** F.M.C. 7-120, 7-127, 1-72, 10-7; C.R.S. 35-7-203. Not amended.

**edu-solid-fuel-heat-frederick.** F.M.C. 7-141 to 7-149 and 1-72; C.R.S. 25-7-106.3. Not amended.

**edu-contractor-license-frederick.** F.M.C. 6-37-10 to -160, 6-14, 18-2-20(f), 18-3-20(i); C.R.S. Not amended.

**edu-outdoor-lighting-frederick.** LUC 16-4-140, 16-4-20(A), 16-6-180(C)(2), 16-2-60(A). None is amended. 16-6-180(C)(2) keeps its number, since only (C)(8) moves. The ledger's open item "(LUC effective June 1, 2026; ordinances after 1410)" is answered for the ordinances on file.

**edu-lodging-tax-frederick.** F.M.C. 4-91 to 4-96, 4-300 to 4-316, 1-72; C.R.S. 13-10-113. Nothing on file amends chapter 4. 1411 (sales tax reimbursement) and the budget ordinances are by title only and aren't code amendments.

Ord. 1425 § 35 adds a Land Use Code definition, verbatim: "Short-term rental means the rental of all or a portion of a residential dwelling unit for transient guest stays, lasting fewer than thirty (30) consecutive days." The row rests on the F.M.C. tax article, so it doesn't change (lead in section 6).

## 4. Ord. 1417: could any row rely on it?

Its title and its recital in Ord. 1420 say it "updated the Town's Municipal Code in relation to public use of parks and open space, and created Chapter 12 of the Municipal Code, 'Parks and Open Space.'" (June 3, 2026).

No row states a rule about the public's use of parks or open space. Three cited sections mention town parks or open space:
- **F.M.C. 11-58** (right-of-way row). It covers growth on private property that interferes with maintenance of "town parks, open space" and the strip next to the property. It is an owner's duty, not a rule on public use. It is the only cited section that a parks reorganization could plausibly move into chapter 12.
- **F.M.C. 10-308(a)(3)**, use of marijuana in a town park. The marijuana row cites only 10-308(a)(8).
- **F.M.C. 7-33(e)(2)**, the open space exemption. The weeds row doesn't state it.

So probably no row relies on 1417. The one cited section it could have moved or amended is 11-58, which the right-of-way row cites for the "public nuisance" sentence and the 11-58(c) collection sentence. That can't be excluded without 1417's text.

## 5. Rows with no citation rows, and proposed citations

Four rows have none. The ledger names three: medical-marijuana, weeds-rubbish and graffiti. The fourth is water-leaks, whose ledger entry also says "Citations missing".

Every section marked READ below was read whole on 2026-12-03 in `f.txt` or `luc.txt` (code through Ord. 1410; LUC effective June 1, 2026), or in the state corpus. Columns: clause_id, content_type, jurisdiction, citation, citation_status, verification_status, effective_from, last_checked, supersedes, notes.

```
edu-medical-marijuana-lease-frederick,LANDLORD_EDUCATION,0828360,"F.M.C. §§ 10-303 to 10-311 (medical marijuana; Ord. 1202, 2015)",READ,NEEDS_REVIEW,,2026-12-03,,"Read whole 2026-12-03 (f.txt). Landlord duty and access (10-303(a)(11)); grow limits, garage, common area and outdoor bans, extraction, 150/100 sq ft, locked area (10-303(a)(1)-(9)); six plants per dwelling unit, three mature (10-304(a), (b), 10-305); more than six only in the Industrial (I) district (10-304(d)); exterior impacts (10-306); owner or occupant chargeable for refused inspection (10-308(a)(8)); criminal violation under 1-72(b), each day separate, nuisance, injunction (10-309); warrant (10-310); most stringent law (10-311). 10-305(b) and (d) point to 10-304(c), which is Reserved; the district is in 10-304(d). Not amended by any ordinance on file after 1410."
edu-medical-marijuana-lease-frederick,LANDLORD_EDUCATION,0828360,"F.M.C. § 1-72 (fines and penalties)",READ,NEEDS_REVIEW,,2026-12-03,,"Read whole 2026-12-03. Criminal violation: up to 364 days, $2,650 or both (1-72(b))."
edu-medical-marijuana-lease-frederick,LANDLORD_EDUCATION,0828360,"Frederick Land Use Code § 16-2-40(F) (medical marijuana cultivation by caregivers and patients; effective June 1, 2026)",READ,NEEDS_REVIEW,,2026-12-03,,"Read whole 2026-12-03 (luc.txt). (F)(1) six plants per person, no more than 12 per dwelling unit; (F)(2) more than six, up to 99, only in an enclosed building in LI-Flex, 500 ft from residential districts and lot lines. Ord. 1425 (Oct. 21, 2026) amends 16-2-40 at D.1, D.2, D.7, E and Table 2-4 only, not (F)."
edu-weeds-rubbish-frederick,LANDLORD_EDUCATION,0828360,"F.M.C. §§ 7-31 to 7-39 (weeds, brush, rubbish; noxious weeds; Ords. 809, 2005; 1398, 2024)",READ,NEEDS_REVIEW,,2026-12-03,,"Read whole 2026-12-03 (f.txt). Definitions (7-31); containers (7-32); 8-inch weeds and brush, exemptions, agreements (7-33); rubbish (7-34); 10-day notice to owner and person in possession, abatement, joint and several costs with administrative fee, 30 days, certification (7-35); noncriminal, 1-72(a) (7-36); utility-bill evidence (7-38); noxious weeds, certified mail, 5 days, landowner bears cost, tax lien, civil penalty to $1,000 doubled, waiver, Town's own land first (7-39). Not amended by any ordinance on file after 1410."
edu-weeds-rubbish-frederick,LANDLORD_EDUCATION,0828360,"F.M.C. §§ 1-72, 1-76, 10-7 (penalties; lien; violation classes)",READ,NEEDS_REVIEW,,2026-12-03,,"Read whole 2026-12-03. Noncriminal fine to $1,000 (1-72(a)); each day separate (1-72(d), 10-7(b)); 7-Art II designated noncriminal (10-7(c)); prior perpetual lien from due date, certification, permits withheld (1-76)."
edu-weeds-rubbish-frederick,LANDLORD_EDUCATION,0828360,"C.R.S. § 31-15-401(1)(c)",READ,NEEDS_REVIEW,,2026-12-03,,"Read 2026-12-03 (crs2026-title-31.txt). Owner liable for a tenant's nuisance only if the municipality notifies owner and tenant first."
edu-graffiti-frederick,LANDLORD_EDUCATION,0828360,"F.M.C. § 10-76 (graffiti; Ords. 981, 2008; 1019, 1027, 2009; 1088, 2012)",READ,NEEDS_REVIEW,,2026-12-03,,"Read whole 2026-12-03 (f.txt). Owner includes anyone leasing, occupying or in control ((b)); visible graffiti a public nuisance ((e)); concurrent remedies ((f)); 7-day written notice ((g)); Town may enter and remove ((h)); actual cost plus 5 percent, joint and several, both notified, due 30 days, collections ((i)); noncriminal, penalties per 10-9 ((k)). 10-9: penalties as in 1-72 and 1-73. Not amended by any ordinance on file after 1410."
edu-graffiti-frederick,LANDLORD_EDUCATION,0828360,"F.M.C. §§ 1-76, 10-9",READ,NEEDS_REVIEW,,2026-12-03,,"Read whole 2026-12-03. Prior perpetual lien for charges owed the Town (1-76); penalties per 1-72 and 1-73 (10-9)."
edu-graffiti-frederick,LANDLORD_EDUCATION,0828360,"C.R.S. § 31-15-401(1)(c)",READ,NEEDS_REVIEW,,2026-12-03,,"Read 2026-12-03 (crs2026-title-31.txt). Notice to owner and tenant before liability for a tenant's nuisance."
edu-water-leaks-frederick,LANDLORD_EDUCATION,0828360,"F.M.C. §§ 13-3-323, 13-3-325, 13-3-326, 13-3-327, 13-3-328 (water liens, irrigation, wise water use, shortage plan; Ord. 1393, 2024)",READ,NEEDS_REVIEW,,2026-12-03,,"Read whole 2026-12-03 (f.txt; 13-3-329 too). Certification at 90 days with owner's name (323); irrigation fixes 7 days residential, 3 commercial (325(e)); leaks and water waste 10 days after notice, nuisance, flow restrictor or shutoff (326(b)); Board or Town Manager may impose plan restrictions (327); surcharge appeal 15 days (328). Ord. 1416 (2026, text not on file) is titled as amending 13-2-230; in the code through 1410, 13-2-230 is infill water dedications, not these sections."
edu-water-leaks-frederick,LANDLORD_EDUCATION,0828360,"F.M.C. § 13-1-100 (water definitions)",READ,NEEDS_REVIEW,,2026-12-03,,"Read whole 2026-12-03. 'Owner means any person or entity owning water-using property'; water-using property is property that uses or intends to use Town water."
edu-water-leaks-frederick,LANDLORD_EDUCATION,0828360,"F.M.C. §§ 1-71, 1-72, 1-74, 1-76, 10-7 (violations, penalties, lien)",READ,NEEDS_REVIEW,,2026-12-03,,"Read whole 2026-12-03. Forbidden act or failure to act a violation (1-71); noncriminal to $1,000, each continuing day separate (1-72(a), (d)); later ordinances punished under 1-72 (1-74); lien (1-76); undesignated presumed noncriminal absent a jailable state counterpart (10-7(e))."
edu-water-leaks-frederick,LANDLORD_EDUCATION,0828360,"C.R.S. §§ 31-15-401(1)(c), 38-12-505(1)(b)(IV), (4)(c)",READ,NEEDS_REVIEW,,2026-12-03,,"Read 2026-12-03 (crs2026-title-31.txt, -38.txt). Notice to owner and tenant before liability for a tenant's nuisance; uninhabitable without running water at all times; inadequate running water presumed to materially interfere, except temporary disruptions for necessary work or that the landlord couldn't prevent."
```

### Citation rows to add for the three changed rows

These record where the move comes from. Ord. 1425 was read whole, but it is a transcript of the agenda copy, so the status is READ with that caveat in the notes.

```
edu-right-of-way-landscaping-frederick,LANDLORD_EDUCATION,0828360,"Frederick Ord. 1425 (Land Use Code corrections; passed Oct. 21, 2026), § 32",READ,NEEDS_REVIEW,,2026-12-03,,"Read whole 2026-12-03 (DocAccess transcript of the agenda copy, unsigned; ~/local-corpus-build/CO/frederick/ordinances-2026-12-03/ord-1425.docaccess.html). § 32 moves 16-6-180.C.8 (Administrative Citations) in its entirety to new 16-6-180.C.3.g; no wording changed. Effective 30 days after publication (C.R.S. 31-16-105); publication date not on file, earliest Nov. 21, 2026. Does not amend 16-4-80. § 28 adds 'Right-of-Way Tree Lawn Replacement' to administrative applications (16-6-40.C.2.g)."
edu-historic-landmark-upkeep-frederick,LANDLORD_EDUCATION,0828360,"Frederick Ord. 1425 (Land Use Code corrections; passed Oct. 21, 2026), § 32",READ,NEEDS_REVIEW,,2026-12-03,,"Read whole 2026-12-03 (agenda-copy transcript). Moves 16-6-180.C.8 to 16-6-180.C.3.g unchanged; article 11 not amended. Effective 30 days after publication; date not on file."
edu-historic-landmark-upkeep-frederick,LANDLORD_EDUCATION,0828360,"F.M.C. §§ 2-9-400 to 2-9-430 (Historic Preservation Committee; Ord. 1414, May 6, 2026)",READ,NEEDS_REVIEW,,2026-12-03,,"Read whole 2026-12-03 (ord-1414.txt, unsigned copy; passed 6-0). Committee advisory; Board of Trustees has final authority over designation and alteration certificates under LUC article 11. Matches LUC 16-11-30 and 16-11-40(A)."
edu-boarding-rooming-house-frederick,LANDLORD_EDUCATION,0828360,"Frederick Ord. 1425 (Land Use Code corrections; passed Oct. 21, 2026), §§ 3-5, 12, 16, 17, 32, 35",READ,NEEDS_REVIEW,,2026-12-03,,"Read whole 2026-12-03 (agenda-copy transcript). Boarding definition (16-13-30), Table 2-1 boarding row, 16-2-30(F)(11), the Table 3-1 note and the Table 4-5 line unmarked; 16-4-130 amended only at B.10; § 32 moves 16-6-180.C.8 to C.3.g unchanged. Effective 30 days after publication; date not on file."
```

The notes on the existing LUC 16-6-180 citation rows say "C.1 to C.8" (historic and boarding rows) and "(C)(8)". At sync, add: "C.8 moved to C.3.g by Ord. 1425 § 32."

## 6. Leads from Ord. 1425 (not among the 22 rows)

- **Short-term rentals.** § 35 defines "Short-term rental", stays of fewer than 30 consecutive days. § 9 strikes "and other such transient lodging" from the home occupations that aren't allowed, leaving "Bed and breakfast". No Table 2-1 use is added for short-term rentals. The 2026-11-25 lead said "No short-term rental use found". Now there is a definition, but still no use rule in the amended text. Read the LUC for where the term is used once the codified version is posted.
- **ADUs (§ 7).** In the A, AOS and R-E districts, an ADU may now be 500 SF minimum and up to 800 SF or 50 percent of the principal building, "not to exceed one thousand five-hundred (1,500) SF". In all other districts the cap stays at 1,000 SF. § 12 adds that ADUs follow accessory building side and rear setbacks. No row covers ADUs. The 2026-11-25 lead's "500-1,000 sq ft cap" is now district-dependent.
- **Signs (§§ 18-26).** Permanent signs now mean more than 90 days (was 30). Long-term temporary signs are limited to 90 days (was 120). The open house sign rules are struck. There's no "for rent" sign row.
- **Home occupations (§ 9).** At most two customer passenger vehicles on site, no outdoor storage, and the commercial vehicle allowance is gone.

## 7. What's left for these 22 rows

1. Ord. 1425's publication date, which sets when the three citation changes take effect. The wording is the same either way.
2. Ord. 1416's text: one sentence in `edu-water-leaks-frederick`.
3. Ord. 1417's text: whether 11-58 moved (`edu-right-of-way-landscaping-frederick`).
4. Ord. 1413's text, to confirm `luc.txt` is the adopted code. Everything on file is consistent with it.
5. Whether anything after Ord. 1427 was adopted by Dec. 3, 2026.
