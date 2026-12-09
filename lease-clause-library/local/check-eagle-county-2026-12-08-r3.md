# Independent check, round 3 (SOP rule 80, last round): 3 Eagle County rows, 2026-12-08

Checker: a fresh agent. I drafted none of the rows and checked neither earlier round. I worked read-only: nothing fetched, no git, no CSV edits. I read each row whole against its sources, then read the round 1 and round 2 reports and the log's "applied" sections and rechecked their edits against the text.

Sources, all from disk:
- Eagle County corpus (`~/local-corpus-build/CO/eagle-county/`). Building Resolution as amended October 28, 2025 (`raw/Eagle-County-Building-Resolution-October-28-2025-1-.pdf`), on my own pdftoppm renderings of PDF pp. 25, 26, 31, 32, 34, 40, 49, 54, 76, 77, and my own `pdftotext -layout` of the whole file (1.2, 1.11, 1.12 headings, R1004.1, IMC 901.5, Table 1). Ordinance 07-001 (`raw/Adopted-Bear-Ordinance.pdf`) on my own renderings of all 7 pages, and my own fresh 300 dpi tesseract OCR of all 7 pages, used only for the quote check. Ordinance 2022-01 read whole in my own `pdftotext -layout` (good text layer). County pages (`raw/code-enforcement.html`, `ordinances.html`, `air-quality-tobacco.html`, `building.html`, `ecg-bldg-resolutions.html`), converted to text by my own script. The 2009 copy of LUR 4-440, only to see whether it treats fireplaces as wood burning devices (it does: open-hearth fireplaces are dealt with).
- 2026 C.R.S. (`~/local-corpus-build/CO/_state/statutes/`): 18-1.3-503(1), (1.5), (1.6); 25-14-203(7), 25-14-204(1)(p), 25-14-205(1)(a), 25-14-208(1) to (4); 30-15-401(2)(a)(I); 30-15-402(1), (2); 30-28-201(1), (2); 30-28-209(1)(a) to (d).
- VERIFIED rows compared (`local-clauses-CO.csv`): Larimer County and Garfield County heater and code rows (30-28-209 paragraph), El Paso County `edu-rubbish-el-paso-county` and `edu-weeds-brush-el-paso-county` (30-15-402 sentence), Wheat Ridge, Thornton, Fort Collins and Greeley smoking rows, Broomfield and Centennial ("A lease can still ban smoking and vaping in the unit and on the property").

**Quote check.** My own script (`/tmp/claude-1000/s/247620952700/scratchpad/eagle-r3/tools/qc.py`, `python3 -I`, the rows CSV, a negatives file and the source texts as arguments; case, punctuation and spacing normalized to letters and digits) checked every double-quoted passage in the 3 rows' titles, bodies and notes and every single-quoted passage in the notes: 55 found, 10 not found. None of the 10 is a source quotation: the rows' own phrases ('No unvented room heaters' twice, 'replacing fuel-burning equipment', 'not inside its towns'); round 1's 'is not a designation'; the VERIFIED Broomfield phrase 'A lease can still ban smoking'; and four link names, each found once in the raw HTML ('07-001.pdf' and 'Bear-proofContainers.pdf' in `code-enforcement.html`, 'Adopted Bear Ordinance.pdf' in `ordinances.html`, 'SmokingOrdFinal.pdf' in `air-quality-tobacco.html`). Eight planted negatives were all reported missing: "Section 303.3 Prohibited Locations is amended to delete Prohibited Locations number 3 and number 4", "Combustion equipment shall be permitted to be installed to replace electric equipment", "put them out no earlier than 5:00 a.m. on pickup day", "repairs must be made within 48 hours after the damage is discovered", "A fine not exceeding three hundred dollars ($300) for a first Notice of Violation", "This Ordinance shall apply to all portions of Eagle County including its towns", "punishable by up to a fine of not more than five hundred dollars pursuant to C. R. S." and "These areas refer to residential and commercial development north of Interstate 70". Their four true counterparts (south of Interstate 70; 24 hours; $500 for each additional Notice; "delete Exceptions number 3 and number 4") were all found. A second script confirmed each old text below occurs exactly once in its row and field (and once across the 3 rows), and the citation old text once in the file.

**Field counts.** Every line of `citations-local-CO.csv` parses, one physical line at a time, to the header's 10 fields: 1,824 lines, CRLF throughout (1,824 CRLF of 1,824 line ends); a planted 11-field line was caught. Every record of `local-clauses-CO.csv` parses to the header's 20 fields: 468 records (header included), LF only. The 16 Eagle citation lines are 1809-1824, 14 READ and 2 LEAD; both LEAD lines stand (LUR 4-440: the row states only the Building Resolution; the wildlife ordinance's replacement: no body statement rests on it).

**Across the rows.**
- **Reused penalty wording.** By script, the heater row's 30-28-209 paragraph is identical (1,148 characters) to the VERIFIED Larimer County rows' and Garfield County's. The wildlife row's 30-15-402 sentence matches the VERIFIED El Paso County sentence except for one added word, "state" surcharge, which is accurate (30-15-402(2)(a): paid to the court for the judicial district's victims and witnesses fund); no edit. The smoking row's reused phrases are word for word: Wheat Ridge (entryway, child care), Fort Collins ("and their entryways"), Greeley (the balcony doubt's cautious course) and Broomfield and Centennial (the lease sentence).
- **Territory.** Heater: 30-28-201(1) ("not embraced within the limits of any incorporated city or town"). Wildlife: 30-15-401(2)(a)(I), read; the town election is stated as the statute words it. Smoking: sections 3 and 16 ("all portions of unincorporated Eagle County"; "throughout all of Unincorporated Eagle County").
- **State rows.** No row says a state row is untrue. Each only adds: the heater row points to Colorado's heat entry, the smoking row restates the CCIAA and adds the county's rules.
- **For the courts.** Each open question is "for the courts" with a cautious course: the reach of section 5 outside Exhibit A's areas; the 25-foot perimeter and a tenant's balcony, patio or door; a residents-only pool or playground; an apartment building as a 9.D "establishment".
- **Wording.** A script scan of the titles and bodies for process words (Chrome, PDF, research, lead, unread, citation, SOP, rule numbers, checker, drafter, statuses, row, corpus, page image, text layer, OCR, fetched, searched, round, enCodePlus, shell, Laserfiche, "not saved", "not read", asking or contacting the county) found nothing. The rows read clearly.

**Result: 0 serious, 2 minor (heater 1, wildlife 1, smoking 0), plus 1 citation line edit (smoking). Not a clean round.**

**Round 1's and round 2's edits, rechecked:**
- **Heater, "two exceptions to each code's rule on prohibited locations".** Right: IFGC 303.3 "is amended to delete Exceptions number 3 and number 4" (p. 31, image); IRC "Section G2406.2 (303.3) Prohibited Locations ... is amended to delete Items 3 and 4" (pp. 25-26, image), paired with 303.3 by its heading.
- **Heater, M1801.1.** The quotation matches p. 25 (image), and the amended text has no exception.
- **Heater, replacement bullet.** R202's definitions of combustion equipment and the bid (p. 49, image), R501.8 to R501.10 (p. 54, image), C501.8 and C503.3.3 (p. 40, image) match, including the unitary air conditioner and condensing unit case and round 2's "replacing fuel-burning equipment" (no "the").
- **Heater, penalty paragraph.** Round 2's 1.21.3 condition ("Where the violator fails to correct the violation within the ten (10) day period", p. 76, image) is right. 1.21.1, 1.21.4 and 1.21.6 match; one condition in the 1.21.5 sentence is still dropped (finding 1).
- **Wildlife.** The town election (30-15-401(2)(a)(I)), the testing wording (3.D, 3.E, 3.G, p. 2, image), the lure wording (4.A, p. 3), and round 2's "may take action to recover" (10.B, p. 5, image) are all right. Sections 5.A to D, 4.B, 9 and 11 match the images. Exhibit A's qualifier is missing (finding 2).
- **Smoking.** The state-law sentence matches 25-14-203(7), 204(1)(p), (ff) and 205(1)(a); the penalties match 11.C (18-1.3-503(1.5): "a fine of not more than three hundred dollars, imprisonment for not more than ten days in a county jail, or both"; 25-14-208(3): a petty offense, each day a separate violation), 11.D (civil infraction, $100), both 11.E's and 11.F. Section 8's sign duty, 11.A and 9.D match the text. Dropping "not inside its towns" is right.

## Rows

### edu-unvented-heaters-eagle-county: MINOR (1.21.5's lien conditions)

**Minor 1.** The penalty paragraph says "an unpaid court penalty is a lien on the property and may be collected, with a 10 percent collection penalty, like taxes". Building Resolution 1.21.5 (pp. 76-77, images): "Until paid, any civil penalty ordered by the county court and assessed under this subsection shall, as of recording, be a lien against the property on which the violation has been found to exist. In case the assessment is not paid within thirty days, it may be certified by the county attorney to the county treasurer, who shall collect the assessment, together with a ten percent penalty for the cost of collection, in the same manner as other taxes are collected." The row drops both conditions ("as of recording"; not paid "within thirty days"). The same paragraph's state-law half keeps "as of recording" (the VERIFIED wording), so the county half reads looser than the state half.

Replace (edu-unvented-heaters-eagle-county, bodyText):
> an unpaid court penalty is a lien on the property and may be collected, with a 10 percent collection penalty, like taxes

with:
> an unpaid court penalty is a lien on the property as of recording and, if not paid within 30 days, may be collected, with a 10 percent collection penalty, like taxes

Notes: after the Round 2 sentence ("... (1.21.3)."), add:
> Round 3 (checker, 2026-12-08): the 1.21.5 lien 'as of recording' and the 30-day wait before collection like taxes stated.

### edu-wildlife-trash-eagle-county: MINOR (Exhibit A's south-of-I-70 qualifier)

**Minor 2.** The "Where" bullet lists Exhibit A's areas without the exhibit's own limit. Exhibit A (p. 7, image): "Unless otherwise noted, these areas refer to residential and commercial development south of Interstate 70." Two entries are noted otherwise: "Eagle Vail business north of I-70 (Paddy's, the bakery, etc.)" and "Singletree (North of I-70)". As written, the row lists the areas more widely than the exhibit does (for example, all of "Lake Creek to Squaw Creek" or "Arrowhead to Lake Creek" on both sides of the highway). The cautious course that follows (use the containers anywhere in the unincorporated county) is unchanged, so this is minor.

Replace (edu-wildlife-trash-eagle-county, bodyText):
> Arrowhead to Lake Creek and Singletree), and

with:
> Arrowhead to Lake Creek and Singletree; development south of Interstate 70 unless the list says otherwise, as it does for Singletree and Eagle-Vail's businesses), and

Notes: after the Round 2 sentence ("... (10.B)."), add:
> Round 3 (checker, 2026-12-08): Exhibit A's 'Unless otherwise noted, these areas refer to residential and commercial development south of Interstate 70' stated, with its two north-of-I-70 entries.

### edu-smoking-public-places-eagle-county: OK

Everything stated matches Ordinance 2022-01 and the 2026 C.R.S. (above). "Restaurant or bar" for section 6's "Food Service Establishment or Bar" is a fair short form and no wider than the text. The perimeter sentence for indoor common areas follows from section 7 ("an enclosed area subject to the Colorado Clean Indoor Air Act") read with 25-14-204(1)(p), and its doubt is stated for the courts.

## Citations

All 16 lines (1809-1824) parse to 10 fields. One edit:

**Line 1823 (smoking).** The body cites "sections 3, 16" for the ordinance's territory, but the line lists "§§ 2-4, 5-9, 11", without section 16 (effective date; "This Ordinance shall apply throughout all of Unincorporated Eagle County all year round").

Replace (citations-local-CO.csv, line 1823, citation field):
> Eagle County Ordinance No. 2022-01 (smoking and electronic smoking devices) §§ 2-4, 5-9, 11

with:
> Eagle County Ordinance No. 2022-01 (smoking and electronic smoking devices) §§ 2-9, 11, 16

(Keep the file's CRLF line ending.) The other lines match what the bodies rely on: 1809 (1.2, 1.11), 1810 (M1801.1, G2406.2, G2425.8, G2445, R1004.1; pp. 25, 26), 1811 (IFGC; pp. 30-32), 1813 (IMC 901.5; pp. 33, 34), 1814 (1.21.1-1.21.6), 1815 (IECC), 1816 (30-28-201(1), 30-28-209), 1818-1819 (Ordinance 07-001 §§ 3, 4, 5, 7, 9, 10, 11, 14, Exhibit A), 1820-1821 (30-15-402, 30-15-401(2)(a)), 1824 (C.R.S. smoking and penalty sections).

## For the log (not findings)

- The wood-burning bullet's second sentence ("Every wood burning device must also conform to the state health department's list ...") states the IMC 901.5 amendment, whose text says "All wood burning devices"; R1004.1's amendment (cited with it) has only the new-technology rule. Whether the IMC's addition reaches homes built under the residential code turns on the base IMC's scope section, which wasn't saved. The row follows the amendment's own words, so no edit; a later reader with the 2021 IMC could confirm.
- Table 1 of the Building Resolution lists "Installation of Wood burning Stove or Fireplace" as needing a mechanical permit, which supports the row's "takes a permit"; the permit rule for gas heaters rests on the base codes (not saved), and the row states it only as advice ("get a permit when you add or replace a heater").
- The heater row's notes still say "read in the text layer (pp. 77)" (round 2's cosmetic point, not applied; notes only).
- Round 2's open points stand: whether Exhibit A's "West Vail" is inside the Town of Vail; the commercial thermostat rule (C501.7, p. 40) could be added with a later edit.
