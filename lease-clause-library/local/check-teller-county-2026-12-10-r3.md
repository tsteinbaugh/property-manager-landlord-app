# [Local law] Teller County, unincorporated (GEOID 08119): independent check, round 3 of 3 (2026-12-10; SOP rule 80)

*Checked 2026-12-10 by Claude Code, a fresh agent that didn't draft the rows or run rounds 1 and 2. Read-only on the repo apart from this report. Nothing was fetched from the web. Status and last_checked are left alone. The fixes are in an apply script in the checker's scratchpad (see the end); nothing has been applied.*

## Result
- **Serious findings: 0. Minor findings: 6** (m1 to m6). Five change body text by restoring a qualifier or exception the source has; one (m3) is notes only. Two citation lines gain a section.
- **Is the round clean?** Not quite. One finding changes what a row tells a landlord: **m4, the ADU row**. It now says a legal non-conforming ADU may continue, and that pre-May 22, 2008 ones are spared the 12-month discontinuance and replacement limits. That row waits on item 57 anyway.
  - For the four rows that can close, nothing changes what they tell a landlord:
    - m1 (STR) narrows a trust phrase, but the ordinance's "beneficial ownership unchanged" catch-all gives the same result;
    - m2 (junk) restores a tire exception for tires the state's solid waste law regulates;
    - m3 (septic) is notes only.
- **Can the four rows be VERIFIED now?** Yes, all four: short-term rentals, lodging tax, septic and junk.
  - Lodging tax has no edit.
  - STR and junk become VERIFIED once Claude Code applies m1 and m2 and reads them against the passages named below (rule 80).
  - Septic becomes VERIFIED with m3's corrected currency note.
- **The other five** (dogs, fire, camping, contractor, ADU) still wait on needs-taylor item 57. What that read must confirm is listed below.
- **Round 2's edits all hold as applied:**
  - the dogs vicious-dog sentence (apart from m6's "death");
  - the 10.5 clause;
  - the STR 4(2)(l) parenthesis;
  - the contractor currency note.
  - The septic currency note holds in its facts but names the wrong residual (m3).

## What was read
- `docs/local-law.md`.
- The decision log's three Teller County sections: drafting; round 1 applied; round 2 applied.
- Rounds 1 and 2's reports.
- For the closing test: Evans' round 3 report and how its rows were VERIFIED. The test: every rule rests on a dated county document printing the text whole, the county's own dated ordinance or resolution, or statutes read whole; the gap after the document is residual risk; a page's summary doesn't close a row.
- **Rows and citations:**
  - the 9 rows ending `-teller-county` in `local-clauses-CO.csv`, by id (808 records, LF, 20 fields);
  - their 33 citation lines (3571 to 3603 today; CRLF, 10 fields).
- **Corpus:** `~/local-corpus-build/CO/teller-county/`; `sha256sum -c MANIFEST.sha256` OK. Read afresh:
  - **Short-term rentals:** `ocr/str-ordinance-23.ocr.txt` whole (sections 1 to 19, certification, Appendix A).
  - **Junk:** `ocr/ord-21-junk-rubbish.ocr.txt` whole.
  - **Fire:** `ocr/fire-ordinance-17.ocr.txt` whole.
  - **Septic:**
    - `txt/owts-reg-802.txt`: the resolution and its adoption line, 43.2.D, 43.4.A.3, B.7, B.8, L whole, M whole, O.2 to O.6, P, 43.6.A.2.c to i, 43.14.A to D;
    - `txt/boh-minutes-2026-04-07.txt`, `txt/boh-agenda-2026-07-07.txt`, `txt/agendacenter-boh.txt` and `txt/owts-transfer-of-title.txt`.
  - **Dogs:** `txt/ord-14-animal-control.txt`: 2.18 to 2.28, 2.34, 3, 4, 5.5, 10, 13.3 and 16.
  - **Lodging tax:** `txt/sales-tax.txt`.
  - **Contractor:** `txt/building-code.txt` page 1 and Article II's 101 (Homeowner Builder and the two quoted sentences) and 102.a, b; `pdfinfo raw/building-code.pdf` (CreationDate November 29, 2023).
  - **ADU:** `txt/lur-ch02.txt` 2.5.B.4 to 8 (page 18 footer "Amended 09.12.24 – Amended 04.24.25"); `txt/lur-ch01.txt` 1.13 (footer "Amended 02.17.22").
  - **Kennels:** `txt/lur-ch08.txt` 8.3.S and `txt/lur-h-kennel.txt`.
- **State sources:**
  - DR 1003 transcript, July 2026 (37 county lodging districts, "1 - 37 / 37", no Teller County);
  - the July-December 2026 rate workbook (Teller rows read from the XML myself: unincorporated 430206 at 3.9 percent, 430208 in the Ute Pass HSD at 5.4, Woodland Park self-collected).
- **Statutes, read whole in the saved 2026 C.R.S.:**
  - 38-12-506 (1) to (3);
  - 25-10-113 (1) and (2);
  - 30-15-402 (1) to (3);
  - 39-26-704(3)(a), (b).

### Quote check
- **Tool:** `tc3/tools/qc3.py` (`python3 -I`). It compares lowercase letters and digits, with `$` and `%`, splits at ellipses, and searches `txt/`, `ocr/` and the DOR transcripts.
- **Result:** 21 quoted parts in the 9 titles and bodies; 20 found.
  - The 21st is the Building Code's "Owners or agents may not perform ..." sentence. It runs across the page 5 footer, and I read it whole at `txt/building-code.txt` lines 202 to 209.
- **Planted near-misses:** 15, all absent:
  - "Leased properties shall be eligible for an STR license"
  - "Leased properties shall not be ineligible"
  - "STRs are allowed in multi-family buildings"
  - "... contractually assigned to a landlord"
  - "The owner may be responsible for maintenance of an OWTS"
  - "any lessor, occupant, manager"
  - "within the 180 days prior to the application is exempt"
  - "... approved within the 365 days prior to the application is not exempt"
  - "apply within 30 days of closing"
  - "maximum period of six months, whichever comes first"
  - "renewed two times"
  - "transfer is being made to a trust that is in a different name"
  - "Charcoal and pellet grills are permitted"
  - "solely to include or exclude a child"
  - "1 - 36 / 36"
- **Positive controls:** three true phrases, all found:
  - 2.7's "any lessee, occupant, manager or person in control of the premises or property";
  - 43.4.D's "access to the property to make inspections, conduct required tests";
  - the sales tax page's "1.5% (if within UPRHS district)".

## Round 2's changes, read against the source
- **Dogs, the vicious-dog sentence:** holds against 2.34.1 to 2.34.7 and the closing sentence ("The exclusions provided for in Subsections 2.34.6 and 2.34.7 ... shall be affirmative defenses").
  - "Except for a rabid dog" is right, since both exclusions reach only 2.34.1 to 2.34.4.
  - 2.34.6's "qualified instructors" and the residential pet proviso are right.
  - 2.34.7 is right to cover the provoked episode rather than the dog.
  - One gap: both exclusions include a dog that "caused death" (2.34.6: "legally ATTACKED, BIT, injured or caused death"; 2.34.7: "caused death"), and the row stops at "injured" and "injury". See m6.
- **Dogs, the 10.5 clause:** holds.
  - 10.5 reads "For the purposes of this Section 10, each lot, parcel, or tract of land, whether platted or unplatted, and each separate townhouse, condominium, apartment, or other such dwelling unit within a multi-family development shall be considered a separate property".
  - Section 10.1 to 10.4 never use the word "property", so 10.5 works only through the kennel count. The row ties it to "the ordinance's kennel offense", which is fair, and "may need" keeps it hedged. No edit.
  - The kennel definition the row attributes to the Land Use Regulations is also the ordinance's own at 2.19, word for word, so nothing turns on which one is named.
- **STR, the 4(2)(l) parenthesis:** holds, against "An OWTS that was installed, inspected, and approved within the 365 days prior to the application is exempt from this requirement".
- **Septic notes:** the facts hold.
  - The BoH page lists 2026 meetings on January 6, April 7 and July 7.
  - The July 7 agenda has no regulation item and says "Next BoH Meeting: October 6, 2026".
  - 43.4.A.3.a, c and e give 30 days, 20 days and 45 days.
  - The conclusion is too narrow, though (m3).
- **Contractor notes:** hold.
  - The PDF's CreationDate is November 29, 2023, 14:44 MST.
  - Page 1's table shows "11-09-2023 ( )" and ends "- Section".

## Full pass over the four closing rows
**Short-term rentals (Ordinance No. 23, recorded September 14, 2026, reception 783739).** Every sentence was read against the OCR:
- **Scope:** 1(1), (4) and (5); 2(1) and (2).
- **The two quotes:** 7(1) and 7(3).
- **Owners only:** 3(17), 3(21) and 3(25). The FAQ is given as the county's reading only, and the long-term-lease question is for the courts, with the cautious course.
- **Eligibility:** 2(3)(a) to (f); 3(2), (6), (11), (19), (24), (29) to (31); 9(6) and (7). The covenants rule is 3(19), and section 16 is stated as written.
- **The cap:** 9(1) to (5), with the January 1 count; owner-occupied exempt under 2(5) with two documents.
- **The existing operator and the 60 days:**
  - 2(3)(e), 2(10) and 3(17) exempt the operator from the 365 days, with no time limit;
  - 8(2), 8(4) and 9(2) tie the cap exemption to the 60 days;
  - 8(5) makes unlicensed operation after the 60 days a violation.
- **The waitlist:** 11(1)(c).
- **Applying:** 4(2)(a) to (s), each item present, with (f) proof of residency for a cap-exempt license.
- **Self-certification:** 5(1)(a) to (l).
- **Fees:** 6(2) to (4).
- **Term and transfer:** 3(1), 7(4), 10(1) and (2). See m1.
- **Running one:** 2(8); 3(3), (4), (5), (7) to (9), (12) to (16), (22), (23), (26), (27) (quoted) and (28); 7(2).
- **Suspension and revocation:**
  - 14(2)(b): no less than 10 days' notice, before the Board of Adjustment;
  - 14(2)(e): 30 days, then until reinstated;
  - 10(3), 3(21) and 14(2)(g): two years.
- **Penalties:**
  - 14(3)(a) to (d) and 14(4)(a) and (b);
  - 30-15-402(1) and (2)(a) read whole;
  - 30-28-124's reach is left for the courts, as the ordinance rests on 30-15-401(1)(s) (1(2)).
- **Effective date:** section 18 and the certification give "the later of December 1, 2026, or thirty days after the publication of the adopted Ordinance". The second publication was September 23, 2026, so December 1, 2026 is right.
- **Basis:** every rule rests on the recorded ordinance itself, so nothing rests only on an undated page.
- **Finding:** m1 only.

**Lodging tax.**
- **No county lodging tax:** DR 1003 (July 2026) lists 37 county lodging districts, "1 - 37 / 37", with no Teller County.
- **Rates:** 3.9 and 5.4 percent, and the 1.5 percent health district tax, rest on the dated July-December 2026 workbook, which the county page agrees with.
- **Licenses:** "the State issues sales tax licenses ... except in Woodland Park" comes from the undated county page. The dated workbook supports it: Woodland Park's Teller row is "Self-collected" and no other Teller row is.
- **Statutes:** 39-26-704(3)(a) and (b) read whole. "If a natural person" is attached to the state exemption only, and "unless the local government expressly taxed such a sale" to (b) only, both correctly.
- **STR license item:** 4(2)(j) matches.
- **Finding:** none.
  - Noticed, not an edit: the workbook's Green Mountain Falls row (city 3, RTA 1, total 7.9) differs from the county page's (city 3, HSD 1.5, total 6.9 or 8.4). The row gives no town rate, so this belongs to the town's unit.

**Septic (Resolution 06-09-2026(20), effective July 24, 2026 by its own text).**
- **The three quotes and the coverage:**
  - 43.2.D (quoted with its ellipsis), 43.14.A and 43.4.D (quoted) match;
  - the higher level system label is 43.14.B;
  - the repair permit is B.7.a and b; change of use is B.8; permits for installing, altering or repairing are B.1;
  - contractor and cleaner licenses are K and 43.14.D;
  - sewage facilities are O.2.a, O.2.c and O.4;
  - cease and desist is P (48 hours, thirty days).
- **Bedroom sizing:** 43.6.A.2.d, e, f, h (new homes only) and i ("50 gal. per additional bed", aimed at STRs).
- **Transfer of title:** L.1, L.2.a to k (all eleven exemptions, each as stated), L.7, L.8, L.9.a, L.11 and M.1, all as stated.
- **Statutes:** 38-12-506 and 25-10-113(1)(a), (c), (g) and (2), read whole.
- **Basis:** every rule rests on the dated resolution's regulation text, and the Transfer of Title page is used only for the date, which the resolution itself also gives.
- **Finding:** m3 only, in the notes.

**Junk (Ordinance No. 21, recorded September 23, 2022, reception 754402, effective November 4, 2022).** Read whole on the OCR:
- **Scope:** 1.5.1 to 1.5.3.
- **Definitions:** 2.6 to 2.9.
- **Rules:** 3.1 (quoted), 3.2 to 3.4 and 3.6 (manure months and the agricultural exception).
- **Penalties and enforcement:** 4.1 (each day a separate offense), 4.2, 4.2.1 and 4.2.2; 5.2, 5.3 and 5.5; 6.1 and 6.2 (5 percent, lien priority, 30 days, 10 percent); 7.1.
- **Statutes:** 30-15-402(1) and (2)(a) read whole.
- **Finding:** m2 only.

## Spot-check: five high-stakes rules, each quoted against its source
1. **Short-term rental eligibility and "Leased properties shall not be eligible".**
   - 2(3): "(a) is assessed as residential by the County Assessor, (b) has a developed dwelling meeting the requirements of this Ordinance and has all required building permits, (c) has a valid Certificate of Occupancy ..., (d) is located within the following zoning districts: A-1, R-1, RR, R1M, (e) has been owned for a minimum of 365 days by the applicant for the STR immediately prior to the date the complete application is received by the County, except for Existing STR Operators, and (f) is not in violation of any other Teller County ordinance or regulations".
   - 3(17): "Except for Existing STR Operators, the applicant must show proof of ownership of the property for a minimum of 365 days immediately preceding the date of application. Leased properties shall not be eligible for an STR license."
   - 3(25): "The licensee must be the owner of the property upon which the STR is located or the duly authorized officer if the property is owned by a business entity."
   - **Matches.** The row's "So a tenant can't get a license" follows from 3(17) and 3(25). The second reading (an owner's home under a long-term lease) is left for the courts, with the course "not to apply for or hold a license for a home while it is leased to a long-term tenant", which is the cautious reading of the bare sentence.
2. **STR 4(2)(l), the septic inspection and its exemption.** "This inspection must have been performed within the past 365 days from the date of the submittal of the application for the STR. An OWTS that was installed, inspected, and approved within the 365 days prior to the application is exempt from this requirement." **Matches.**
3. **Septic transfer of title (43.4.L, M).**
   - L.1: "require a property owner of a residence or other building/facility served by an OWTS to have an inspection of that system to demonstrate that the system is functioning according to design prior to the sale or transfer of title (TOT) of the property".
   - L.2: "the property owner must submit an Exemption Request Form to TCPHE for approval".
   - L.7: "valid until the date of real estate closing or for a maximum period of twelve months, whichever comes first".
   - L.8.a: "renewed one time for a period of up to six months".
   - M.1: "The new owners are required to apply within 60 days of closing, or the permit will become invalid."
   - **Matches**, with all eleven exemptions (a to k) as stated: d, "a trust that is in the same name as the property owner"; i, "inspected, per plan requirement"; j, "if the system is functioning properly"; k, the LLC with the same owners as members.
4. **C.R.S. 38-12-506.**
   - (1): "For a single-family residence premises for which a landlord does not receive a subsidy from any governmental source, a landlord and tenant may agree in writing that the tenant is to perform specific repairs, maintenance tasks, alterations, and remodeling necessary to comply with section 38-12-503".
   - (1)(a): "entered into in good faith and is set forth in a writing that is separate from the rental agreement, signed by the parties, and supported by adequate consideration".
   - (1)(b): "The tenant has the requisite skills".
   - (3): "shall not enter into an agreement ... that would endanger the health or safety of the tenant".
   - **Matches.** The row's paraphrase keeps every condition.
5. **Junk 2.7's lessee, with 3.1.**
   - 2.7: "Owner. The owner of record, whether person, partnership, firm, corporation, governmental agency, or other association of persons, or any agent or representative of the owner of record including any lessee, occupant, manager or person in control of the premises or property."
   - 3.1: "It is unlawful for any owner, occupant or manager of any property to cause, allow or permit the accumulation of rubbish on any lot, parcel, or tract of land in the County under such owner's control, possession, or ownership."
   - **Matches.** "So both you and your tenant can be cited" follows.

## Lighter pass over the other five rows
- **Dogs:** see the round 2 reading above, and m6. I read 3.1, 3.2, 4.1, 4.2, 5.5, 13.3.1 to 13.3.4, 16.1 and 16.3.1.1 to 16.3.1.6 again, and all match.
  - Not stated, and fine to leave: 3.6's exception for dog types where vaccines have been found ineffective.
- **Fire:** Ordinance #17 read whole again.
  - Sections 1 to 4, 5.1, 5.4 to 5.6 and 7.1 to 7.5 match.
  - Section 3's exception for "commercial fireworks within city limits" isn't stated, which is right for a row covering only unincorporated land.
  - No finding.
- **Camping:** no new finding. The quotes match. The 30-28-124 paragraph is the VERIFIED Routt wording, and round 2 read it against the 2026 text.
- **Contractor:** m5. Section 102.a reads "without a license or registration except as allowed by this code", and it also refuses permits to a contractor "whose license or registration has been suspended or revoked by action of the Board of Review or Board of Health". The homeowner-builder exceptions match.
- **ADU:** m4. The rest matches 2.5.B.4 to 8 and 2.5.B.7(1) and (2).

## Findings (all minor)
**m1. Short-term rentals: 10(2)'s trust qualifier dropped (body, twice).**
- The source: "A transfer of title to a revocable trust of which the owner is a settlor and trustee, a transfer between spouses, or any other transfer in which beneficial ownership is unchanged".
- The row says "the owner's revocable trust", in both the ownership-period sentence and the license-expiry sentence.
- Fix: "a revocable trust of which the owner is a settlor and trustee" in both places, plus a notes sentence.
- Why minor: the catch-all, any transfer leaving beneficial ownership unchanged, gives the same result for an owner's revocable trust.

**m2. Junk: 2.8's tire exception dropped (body).**
- The source: "outside storage of used or waste tires (except as otherwise regulated pursuant to the Solid Wastes Disposal Sites and Facilities Act, part 1 of Article 20 of Title 30, C.R.S., and any rules and regulations promulgated thereunder)".
- Fix: "..., except as the state's Solid Wastes Disposal Sites and Facilities Act otherwise regulates (section 2.8).", plus a notes sentence.
- Why minor: it touches only tire storage the state regulates.

**m3. Septic: the currency note names the wrong residual (notes only).**
- The resolution's own adoption line says it "WAS ADOPTED AT A REGULAR MEETING OF THE TELLER COUNTY BOARD OF COUNTY [COMMISSIONERS] SERVING AS THE BOARD OF HEALTH ON THIS 9th DAY OF JUNE 2026". The OCR prints "FOREGONG" and "CON/MISIONERS", so the line is paraphrased in the fix, not quoted.
- June 9 isn't among the Board of Health's own listed 2026 meetings (January 6, April 7, July 7). So the October 6, 2026 Board of Health meeting isn't the only place an amendment could be adopted: any Board meeting could, and that record is on CivicClerk.
- The row still closes:
  - any amendment needs the Division's preliminary review at least 30 days before a hearing noticed at least 20 days ahead, and takes effect 45 days after final adoption (43.4.A.3.a, c, e);
  - the county posted the June 9 regulation, and its Transfer of Title page gave the July 24 date, when fetched 2026-12-10;
  - the regulation is five months old and was just adopted after a CDPHE review that took about two and a half months (approval March 23, adoption June 9).
- Fix: the "residual risk" clause is restated with a "Check round 3" sentence.

**m4. ADU: legal non-conforming ADUs left out (body).** This is the one finding that changes what a row tells a landlord.
- The row says "lots under 35 acres get only one dwelling unit".
- 1.13.A lets lawful uses existing at the regulations' effective date continue.
- 2.5.B.7.b ends: "The provisions of Section 1.13.B Discontinuance of these Regulations shall not apply to any legal non-conforming Accessory Dwelling Unit in existence prior to May 22, 2008. The provisions of Section 1.13.D Replacement of these Regulations shall not apply to any legal non-conforming Accessory Dwelling Unit in existence prior to May 22, 2008."
- So an owner with an older ADU on a small lot may be renting it lawfully. The row read alone could lead them to stop.
- Fix: a sentence after the 35-acre sentence. The notes quote 2.5.B.7.b, and the citation line adds 1.13.A, B, D.
- Why minor: the error points the cautious way (it never tells a landlord something unlawful is allowed), and the row waits on item 57 anyway.

**m5. Contractor: 102.a's "except as allowed by this code" and the suspended or revoked license (body).**
- Fix: "without a license or registration, except as the code allows, and no permit is issued to ... or one whose license or registration the Board of Review or Board of Health has suspended or revoked (section 102.a)", plus a notes sentence.
- Why minor: the owner exceptions are already in the row.

**m6. Dogs: "death" dropped from both vicious-dog exclusions (body).**
- 2.34.6 reads "legally ATTACKED, BIT, injured or caused death"; 2.34.7 reads "ATTACKED, BIT, caused BODILY INJURY, caused SERIOUS BODILY INJURY, or caused death".
- Fix: "attacked, bit, injured or killed lawfully" and "an attack, bite, injury or death that the person or animal provoked", plus a notes sentence.
- Why minor: the landlord's course (keep any dog that has attacked or bitten confined) is unchanged.

**Citation lines** (no line added or removed):
- 3585 (septic) adds "43.4.A.3".
- 3602 (ADU) adds "1.13.A, B, D".

## Can each row be VERIFIED?
| Row | VERIFIED now? | Why, or what it waits on |
|---|---|---|
| `edu-short-term-rental-teller-county` | **Yes**, once m1 is applied and read (rule 80) | Every rule rests on Ordinance No. 23, recorded and read whole; statutes read whole. Residual: a later ordinance (the Ordinances page listed No. 23 as the newest on 2026-12-10); fees adjustable by resolution (stated). |
| `edu-lodging-tax-teller-county` | **Yes** (no edit) | DR 1003, July 2026; the dated July-December 2026 workbook; 39-26-704(3) read whole; Ordinance No. 23 4(2)(j). The licensing sentence is backed by the workbook's "Self-collected" flag. Residual: the January 2027 rate and lodging publications. |
| `edu-septic-teller-county` | **Yes**, with m3's note (notes only) | The regulation adopted by the dated Resolution 06-09-2026(20), read for every stated section; 38-12-506 and 25-10-113 read whole. Residual: an amendment adopted at any Board meeting after June 9, 2026, constrained by 43.4.A.3's review, notice and 45-day effect; the graywater resolution stays LEAD (stated by reference only). |
| `edu-junk-rubbish-teller-county` | **Yes**, once m2 is applied and read (rule 80) | Ordinance No. 21, recorded and read whole; 30-15-402 read whole. Residual: a later ordinance (none listed, Nos. 14 to 23). |
| `edu-dogs-teller-county` | No: item 57 | See below. |
| `edu-fire-ban-teller-county` | No: item 57 | See below. |
| `edu-camping-rv-living-teller-county` | No: item 57 | See below. |
| `edu-contractor-license-teller-county` | No: item 57 | See below. |
| `edu-accessory-dwelling-teller-county` | No: item 57 | See below. |

## What item 57's read of the Board's minutes must confirm (CivicClerk, in Chrome)
- **Dogs:**
  - no Land Use Regulations amendment after April 24, 2025 touching 8.3.S (the kennel definition, the conditional use permit for six but less than 30 cats or dogs over four months, the special use permit for 30 or more), or Chapter 12's kennel terms;
  - no amendment or repeal of Ordinance #14 (the Ordinances page lists none).
- **Fire:**
  - no change to the Sheriff's Open Burning Permit Regulations after Resolution 09-28-2023(24) (Ordinance #17 5.6 lets the Sheriff amend them with the Board's approval "by motion or resolution", so a motion in the minutes counts);
  - no ordinance amending #17;
  - optionally, the newest fire ban resolution, to see whether bans have limited section 3's definition. The row holds either way.
- **Camping:**
  - no Land Use Regulations amendment after April 24, 2025 to 2.4 (Chapter 2) or to 1.8 and 1.15 (Chapter 1's footer is "Amended 02.17.22");
  - no ordinance amending or repealing Ordinance No. 20.
- **Contractor:**
  - any Building Code amendment after November 9, 2023 to Article II (sections 101 to 108: the two section 101 sentences, the homeowner-builder limits, 102.a and b, the 105 classes and fees), Article I (the Board of Review's power to interpret) or Article XVII;
  - the November 9, 2023 resolution's number and its last item, which the posted table cuts off at "- Section".
- **ADU:**
  - no Land Use Regulations amendment after April 24, 2025 to 2.5.B, 2.6.1, 2.6.5.A.1, Table 2-1, 8.3.M, Chapter 12 (Family; Boarding or Rooming House) or, after m4, 1.13 (Chapter 1 footer February 17, 2022).
- **Optional, septic:** any meeting of the Board sitting as the Board of Health after June 9, 2026 that amended the OWTS regulation. The row doesn't wait on it.

## Rule 80: passages for Claude Code to read after applying
- **m1, STR:** both new trust phrases, against 10(2) (`ocr/str-ordinance-23.ocr.txt`, page 13, the lines starting "(2) An STR license shall automatically expire").
- **m2, junk:** the tire clause, against 2.8 (`ocr/ord-21-junk-rubbish.ocr.txt`, page 3).
- **m3, septic notes:**
  - the adoption line (`txt/owts-reg-802.txt` lines 1 to 60, "ADOPTED AT A REGULAR MEETING ... SERVING AS THE BOARD OF HEALTH ON THIS 9 th DAY OF JUNE 2026");
  - `txt/agendacenter-boh.txt` (2026: Jul 7, Apr 7, Jan 6);
  - 43.4.A.3.a, c and e (`txt/owts-reg-802.txt` lines 1358 to 1395).
- **m4, ADU:** the new sentence, against `txt/lur-ch01.txt` 1.13.A, B, D (lines 998 to 1050) and `txt/lur-ch02.txt` 2.5.B.7.b (lines 1186 to 1207).
- **m5, contractor:** against `txt/building-code.txt` 102.a (lines 263 to 271).
- **m6, dogs:** against `txt/ord-14-animal-control.txt` 2.34.6 and 2.34.7 (lines 257 to 275).
- **The two citation lines**, 3585 and 3602.

## Script
- **Location:** `/tmp/claude-1000/s/073765674145/scratchpad/tc3/tools/apply_teller_county_r3.py` (SHA-256 `8d6a6b172ad34cfae48f0183e197430a36dfb2fe0ba61c2486607c7ae0ed15cb`).
- **Usage:** `python3 -I /tmp/claude-1000/s/073765674145/scratchpad/tc3/tools/apply_teller_county_r3.py --dry-run`, then the same without `--dry-run`. `--dir DIR` points it at a copy instead of the live `lease-clause-library/local`.
- **What it does:** 13 edits, 11 cells on 6 rows, and 2 citation-line edits, all by row id and exact old text. It refuses (exit 1, nothing written) if a row id isn't exactly one record or an old text isn't found exactly once. It refuses an unrecognized argument (argparse, exit 2), and it checks that no other field or row changed.
- **Tested on a scratch tree** holding `check-local.py` and the five CO files it reads:
  - every edit applied, and only the 11 named cells changed;
  - every byte before the first Teller County record is unchanged;
  - 808 records, 20 fields each, LF only, no CR;
  - the citations file has 3,603 CRLF line endings before and after, with only lines 3585 and 3602 changed;
  - `check-local.py`: OK;
  - the quote check still finds 20 of 21 (the same footer split);
  - a second run refuses (old text found 0 times); `--bogus` is refused;
  - a dry run against the live files passes.
