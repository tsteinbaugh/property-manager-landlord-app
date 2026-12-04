# Independent check, round 3 (last): Douglas County snow row, 2026-12-03

Row: `edu-sidewalk-snow-douglas-county` (jurisdiction 08035), with its citation row in `citations-local-CO.csv`. This was checked from files on disk only. Nothing was fetched and no CSV was edited.

Read:
- Douglas County Ordinance O-007-003 (`~/local-corpus-build/CO/douglas-county/ord/o-007-003-removal-of-snow-and-ice-from-sidewalks.pdf`), sections 1 to 11, the adoption certificate and the clerk's certification. I read the OCR layer and checked it against the page images for pp. 2 and 3. Sections 1 to 6 match the images word for word.
- C.R.S. 30-15-401(1) (opening) and (1)(n); 30-15-402 whole (2026 C.R.S.; (1) amended by HB 26-1239, effective Aug. 12, 2026); 30-15-405 and 30-15-406 (`crs2026-title-30.txt`).
- The decision log's Douglas County sections (first read, round 1, round 2) and the closeout ledger line.

## FINDINGS

### edu-sidewalk-snow-douglas-county: MINOR (no citation row for the state statute the bodyText cites)

The bodyText cites "C.R.S. 30-15-402", but the row's only citation is the ordinance. The other county rows that cite this statute have their own row for it (Mesa, Jefferson, Boulder County). The statute, C.R.S. 30-15-402(1) and (2)(a), as quoted:

> "(1) Except for a traffic offense, any person who violates any county ordinance adopted by the board of county commissioners pursuant to this part 4 commits a civil infraction and, upon conviction of that infraction, shall be punished by a fine of not more than one thousand dollars for each separate violation." ... "(2) In addition to the penalties prescribed in subsection (1) of this section, persons convicted of a violation of any ordinance adopted pursuant to this part 4 are subject to: (a) A surcharge of ten dollars that shall be paid to the clerk of the court by the defendant."

O-007-003 rests on part 4 (its recital cites 30-15-401(1)(n), which reads "To provide for and compel the removal of snow on sidewalks within the county ..."), so the statute applies.

In `citations-local-CO.csv`, add:
> edu-sidewalk-snow-douglas-county,LANDLORD_EDUCATION,08035,"C.R.S. 30-15-401(1)(n); 30-15-402(1) and (2)(a)",READ,NEEDS_REVIEW,,2026-12-03,,"Read 2026-12-03 (2026 C.R.S. title 30; 30-15-402(1) amended by HB 26-1239, effective Aug. 12, 2026). 401(1)(n) authorizes the snow ordinance, county removal on the owner's failure, and assessment of the whole cost on the property. Violating a part 4 county ordinance is a civil infraction, fine up to $1,000 per violation, plus a $10 surcharge."

## OK

- **Quotes and paraphrases:** they match the ordinance's page images. This covers the definitions in section 1 ("Control", "Snow", "Sidewalk", "Douglas County" as unincorporated only), the duty in section 2 (fronting, abutting or containing; "remove and clear away, or cause to be removed"; 24 hours after snow stops falling), section 3 (no snow in the street), section 4 (posting an extension on the website; the posted 24-hour notice when no one can be found; no further action if the snow is cleared; the whole cost plus incidental costs as an assessment; collection in any lawful way, including a lien and with property taxes), section 6 (up to $50 for each separate violation; abatement doesn't preclude prosecution under sections 2 or 3) and section 7 (the Sheriff's Office).
- **Who and where:** the duty is on any person who controls the property, which can be the owner, the tenant or both, and the row says both. The assessment is against the property, so it falls on the owner, which the row infers correctly. The area is unincorporated Douglas County (sections 1 and 5), and the row says so.
- **Penalty and state law:** the row says a civil infraction with the ordinance's $50 cap, within the state's $1,000 limit, plus the $10 surcharge. That matches current 30-15-402(1) and (2)(a), and the ordinance's "class 2 petty offense" is correctly treated as superseded. Section 10 is an emergency clause, so under 30-15-405 the ordinance took effect on adoption. The citation's effective_from of 2007-11-21 (adoption on second reading) is therefore right. O-996-003 predates the ordinance, as rounds 1 and 2 found, so it doesn't change the $50.
- **Local law and state law:** nothing says local law overrides state law. The snow-clause paragraph matches the shared text in the Frederick, Denver and Boulder rows.
- **No team notes:** the title and bodyText carry no research or team notes. The text is plain and grammatical.
- **Unreadable scans:** no claim in the row rests on an unreadable scan. O-007-003 has a usable OCR layer, checked against the images. The row's currency still depends on the place-level items in the ledger: OCR of the other scanned ordinances and O-23-001, which returned 403. Neither affects the row's text as written.
