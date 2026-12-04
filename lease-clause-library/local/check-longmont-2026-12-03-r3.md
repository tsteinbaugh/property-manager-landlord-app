# Longmont local rows: independent check, round 3 (last round)

Checked 2026-12-04 by Claude Code, from disk only: the 20 `-longmont` rows in `local-clauses-CO.csv` and their 65 citation rows in `citations-local-CO.csv`. Sources: `~/local-corpus-build/CO/longmont/code-2026-12-03/` (the reading-order copy, with the layout text `code-of-ordinances.txt` for two-column pages: 9.04.100-.160, 9.16, 9.32, 9.60.060-.070, 11.12, 13.24, 14.12.110, 16.44, 7.04.130, 7.04.240), `~/local-corpus-build/CO/_state/statutes/` (C.R.S. 6-1-737, 18-18-406(3), 25-18.5-101 to -105, 29-20-111, 30-11-107.5, 31-15-401(1)(c), 38-12-801(3)(a)(VI), (8)), the 2024 IPMC transcripts in `~/local-corpus-build/CO/_model-codes-2026-12-02/chrome/`, and the parent rows in `lease-clauses.csv`.

Rounds 1 and 2's fixes hold. No serious findings. Three minor ones: two pin cites or citation notes that don't cover a section the row relies on, and one lien rule stated without its exception.

## FINDINGS

### edu-junk-rubbish-rats-longmont: MINOR (the notice and 14-day correction order are cited only to the emergency section)

Section 9.04.150(B) and (C) (layout text, CD9:7) set the ordinary notice: "B. Such notice prescribed in subsection A of this section shall: ... 4. Include a correction order allowing at least 14 days to make the repairs and improvements required to abate the nuisance." and "C. The authorized official shall promptly post a copy of the notice in a visible location on the property. Besides such posting, the authorized official shall, if practicable, provide a copy of the notice to the property owner". Section 9.04.160(A) only supplies the exception: "the officer may issue an emergency correction order, which shall comply with section 9.04.150, except that the emergency correction order shall: 1. Allow a time less than 14 days, as is reasonable in the circumstances". The row cites only 9.04.160 for the whole sentence, and the citation note gives 150 the 14-day order but never says what 160 adds.

Replace:
> correction order allowing at least 14 days, or less where the nuisance puts public health, safety or welfare in immediate danger (section 9.04.160).
with:
> correction order allowing at least 14 days, or less where the nuisance puts public health, safety or welfare in immediate danger (sections 9.04.150(B), (C), 9.04.160).

In `citations-local-CO.csv`, in `notes`, replace:
> notice, 14-day correction order, duty of owner, occupant or agent, city abatement, 20 percent lien, appeal, owner jointly and severally liable for abatement expenses (150).
with:
> notice, 14-day correction order, duty of owner, occupant or agent, city abatement, 20 percent lien, appeal, owner jointly and severally liable for abatement expenses (150); emergency correction order allowing less than 14 days where public health, safety or welfare is in immediate danger (160).

### edu-weeds-trees-longmont: MINOR (the tree chapter's citation note leaves out the penalty section the row states)

Section 13.24.190(A) (layout text, CD13:32): "It is unlawful and a strict liability offense for any person or business to violate any provision of this chapter or to permit or cause a violation of this chapter. Each offense is punishable by a fine of no more than $999.00 or imprisonment up to 180 days, or by both such fine and imprisonment." Round 1 added 13.24.190 to the row and to the citation column, but the citation row's note stops at 150 and 160.

In `citations-local-CO.csv`, in `notes`, replace:
> dead or unsafe trees (060); notice, city work, assessment and lien (150, 160).
with:
> dead or unsafe trees (060); notice, city work, assessment and lien (150, 160); strict liability offense, fine up to $999 or up to 180 days (190).

### edu-lodging-tax-longmont: MINOR (the lien's exception for earlier state tax liens is dropped)

Section 4.05.330: "the director of finance shall issue a notice stating ... that the city claims a first and prior lien therefore on the real and tangible personal property of the taxpayer except any preexisting liens for state sales or use taxes."

Replace:
> can become a first and prior lien on your real and personal property (section 4.05.330).
with:
> can become a first and prior lien on your real and tangible personal property, ahead of everything but an earlier lien for state sales or use taxes (section 4.05.330).

## OK

- edu-short-term-rental-longmont
- edu-home-marijuana-grow-longmont
- edu-registered-offenders-longmont
- edu-water-charges-tenants-longmont
- edu-electricity-resale-longmont
- edu-water-wastewater-owner-liable-longmont
- edu-utility-accounts-tenants-longmont
- edu-trash-recycling-longmont
- edu-property-maintenance-code-longmont
- edu-indoor-heat-longmont
- edu-meth-affected-property-longmont
- edu-sidewalk-snow-longmont
- edu-junked-vehicles-longmont
- edu-solid-fuel-high-pollution-days-longmont
- edu-household-definition-longmont
- edu-accessory-dwelling-longmont
- edu-backyard-hens-longmont

Also checked and left alone:
- The water row says the state's 2 percent or $10 allowance "doesn't apply" in an owner-occupied duplex, triplex or ADU. That matches the library's class decision C6: 38-12-801(8) lifts the lease-clause ban, but C.R.S. 6-1-737(4)(a) still allows a markup only "in accordance with" 801(3)(a)(VI).
- The junk row states C.R.S. 31-15-401(1)(c) without deciding whether it binds a home rule city. That matches the Fort Collins and Lakewood rows.
- The notes for `edu-household-definition-longmont` put "Boardinghouse, roominghouse" in 15.10.020. It is in 15.10.010 (line 20457 of `reading-order-joined.txt`, before 15.10.020 begins at line 20520). The bodyText cites both sections together and is right.
- The notes for `edu-accessory-dwelling-longmont` say the history line is cut at the page. In the reading-order copy it is printed whole: "Ord. No. O-2021-36 ... O-2023-10 ... O-2025-35 ... O-2025-83". This affects the notes only.
