# Blind full pass: unincorporated Boulder County (GEOID 08013)

Started 2026-12-01 22:58 MST; finished 2026-12-01 23:13 MST (about 15 minutes).
Blind: did not read the local decision log, local-clauses-CO.csv, citations-local-CO.csv or pilot-report-CO.md; blind-pass-boulder.csv read only for its header row.
Output: blind-pass-boulder-county.csv, 374 rows (372 topics + 2 NEW). YES 6, UNSURE 21, NO 347.

Corpus: /home/tsteinbaugh/local-corpus-build/CO/boulder-county/

## Inventory (word counts of extracted text)
PDF .txt (all over 20 words, so no file is a blank scan): land-use-code 302,613 (LUC, version Aug. 6, 2026); building-code-amendments 79,888 (eff. July 1, 2026); owts-regulations-2026 18,489 (adopted Aug. 10, 2026, eff. Sept. 24, 2026); ordinance-2022-08-animal-control 10,985; ordinance-2024-1 traffic/parking signed 10,280 and text-only 5,135; rules-and-regulations (Parks & Open Space) 5,142; ordinance-2019-3 waste hauler 4,716; ordinance-construction-storm-water-removal 4,688; Ord-2023-2 short-term dwelling licensing 4,453; ordinance-illicit-stormwater-discharge 3,189; Ordinance-2021-1 smoking 3,102; ordinance-2022-5 assault weapons 2,910; ordinance-2023-1 fire bans 2,179; ordinance-noise 1,869; ordinance-2022-4 sensitive places 1,722; Minimum-Wage 2023 1,709; ordinance-2022-3 waiting period 1,546; Ordinance-2025-1 minimum wage 1,328; ordinance-adult-entertainment 1,112; ordinance-2022-6 ghost guns 1,048; ordinance-2008-2 mosquito 914; ordinance-2022-2 under 21 746; ordinance-false-alarm-repeal 335.
Text quality: several ordinances are recorded scans whose text layer is OCR-quality (smoking, minimum wage, under-21, STR, animal control). Animal control and the signed traffic ordinance have a duplicated text layer (each word twice); readable for search, quotes avoided. The smoking quote was checked against the page image (p. 3).
HTML (main text): pages/bca 1,305 words; boh 2,538; h_healthy-home 1,435; h_public-health 686; property-and-land_land-use_building_ 878; hh/ carbon-monoxide, lead, mold, radon, septic, s-forms-and-applications, s-property-transfer, tobacco, water (725-2,500 each); hh.html, home.html, index.html (County Ordinances list).
Not usable: four pages are "Page not found" (pages/environment_hazardous-materials_meth-labs_, h_board-of-health, property-and-land_land-use_building_building-codes_, property-and-land_land-use_planning_short-term-rentals_). The STR and building content they point to is covered by the ordinance and code PDFs; meth covered by the fetched ordinance. boh/ folder is empty; boh.html lists Board of Health resolutions (budgets, OWTS fees, proclamations) and expired COVID orders, no rental regulations. img/str-01..11.png not OCR'd (STR web page screenshots; STR ordinance text is in the PDF).

## OCR
The two earlier ocr/ outputs were empty ("=== PAGE 1 ===" only). Redone with pdftoppm -r 300 + tesseract into ocr/: Minimum-Wage-Ordinance-2023-11-07.txt 1,737 words; ordinance-2022-2-under-the-age-of-twenty-one.txt 767 words. Both have real text; neither touches housing (searched landlord|tenant|lease|rent: only "current"). Their pdf/.txt text layers were already readable.

## Fetched (bouldercounty.gov only; see SOURCES.txt in the corpus)
The meth ordinance 2019-2 listed in urls.txt was missing from pdf/; its old URL now 404s. Found via the county site search and the Healthy Homes meth page; saved the 2026/05 accessible copy to fetched-2026-12-01/ with SHA-256. No blocks, CAPTCHAs or sign-ins met.

## Searches run (regex, case-insensitive, all text files)
Control: "zzqqxx" = 0 hits. Known positive in county text: STR license ("It is a violation of this Ordinance to offer, provide, or operate a Short-Term Rental ... without a current Short-Term Rental License", Ord. 2023-2 §2(A)); also LUC Art. 14 weeds/rubbish.
Per subject: landlord|tenant|tenanc|lessee|lessor|lease|rental agreement|evict|security deposit (81 hits, none a landlord-tenant rule); rent(al) forms; unrelated|family|owner-occup|occupancy limit|rooming|group home; household; home occupation|child care; accessory dwelling; snow|sidewalk; recycl|trash|garbage|refuse; noise; smok|tobacco|marijuana; dog|pet|animal|barking; parking|tow|inoperable|abandoned vehicle|EV/EVSE; smoke alarm|carbon monoxide|sprinkler|radon|pool|heating|property maintenance|existing building; meth; flood|firearm|foreclos|sex offender|condominium conversion|translat|discriminat|source of income|bed bug|asbestos|rodent|pesticide|mold; affordable|deed restrict; utility|lien|fee|tax; OWTS owner/occupant/tenant/transfer/change of use.
Rules read in full or in their operative parts: Ord. 2023-2 (STR), LUC 4-507, 4-511, 4-516 (H, K, R, S, T, X, Y), Art. 14, 17-300, 18-170A, Art. 19-500; Ord. 2019-2 (meth); Ord. 2021-1 (smoking); noise ordinance; Ord. 2023-1 (fire bans); Ord. 2024-1 (public-property parking); Ord. 2019-3 (haulers); Ord. 2008-2 (mosquito); OWTS Regs §§2.3, 4.4, 4.7, 6, 7, 8.2, 10; Building Code Amendments 101.4.x, R303.10, R313, Appendix AF, Appendix RD.

## Calls worth a second look
- County rules mostly reach unincorporated land only; OWTS regs and the meth ordinance also reach towns without their own health agency (or with an IGA).
- No county landlord-tenant ordinance, no rental licensing for leases of 30+ days, no property maintenance code (IPMC "not adopted", 101.4.5), no county fire code (IFC not adopted; fire districts may adopt).
- UNSURE used for rules that bind occupants generally (noise, pets per parcel, marijuana grows, home occupations, fire bans), construction-triggered code rules (sprinklers, heating, radon, pools, alarms), STR-only rules touching lease topics (seasonal, rent tax, sublet), the smoking ordinance's unclear reach to apartment common areas, and deed-restricted affordable units (standards not in corpus).
- Model codes adopted by reference (IRC, IEBC, ISPSC, Appendix AF) are not in the corpus; their content was not read.

## Unreadable files
None of the law files. Four web pages are 404 "Page not found" captures (listed above); no subject depends on them alone.
