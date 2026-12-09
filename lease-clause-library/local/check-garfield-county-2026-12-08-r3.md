# Independent check, round 3 (SOP rule 80, last round): 8 Garfield County rows, 2026-12-08

Checker: a fresh agent. I drafted none of the rows and checked neither earlier round. I worked read-only: nothing fetched, no git, no CSV edits. I read each row whole against its sections, then read the round 1 and round 2 reports and the log's "applied" sections and rechecked their edits against the sources.

Sources, all from disk:
- Garfield County corpus (`~/local-corpus-build/CO/garfield-county/`), `txt/Complete-Land-Use-and-Development-Code.txt`: 1-103; 6-401.A; Article 7, Division 4's opening and 7-401.C; 7-701 whole with its Workforce Housing note; 7-1201.C whole with Table 7-1201 C; 8-102; 8-301.A and B; 8A-106 whole; 8A-107; 12-101 to 12-104 whole; Article 15 (Cabin, Dwelling Unit Accessory and Secondary, Enclosed Locked Space, Lodging Facility, Short Term Rentals). Table 3-403 on the page images (`derived/ludc-p47.png`, `-p48.png`, `-p53.png`): Short Term Rentals P in every district and ● ("Exempt from County Review and Standards") in PL; Cabin P in R, RL-P, RL-GS only; Dwelling Unit, Accessory P in every district and ● in PL; Dwelling Unit, Secondary A in every district and ● in PL; the grow use P in every district, PL blank; the red column "Unless exempted, all uses must comply with Article 7 Standards".
- `txt/OWTS-Regulation-43-2026.txt`: the adopting resolution (April 13, 2026; "effective date of these regulations pending CDPHE approval shall be May 28, 2026"); 43.2.D; 43.4.A.1.a, B.7, B.8.a, D.1, O.2, O.4, P, Q; 43.6.A.2 (a to j; design flows in gallons per day); 43.14.A, B.
- `txt/noxious-weed-management-plan-2016.txt`: cover, 1.03, 1.04 opening, Section V whole (5.01.A to G, 5.02.A).
- Resolution 2017-23 on page images: p. 16 and p. 35 (`derived/res1723-p16.png`, `-p35.png`), and pp. 3, 5, 8, 31, which I rendered myself with pdftoppm (section IV, section V's April 1, 2017 effective date, R101.1, R108.6.1, IMC 903.3).
- `txt/planning-zoning.txt` (PUD paragraph).
- 2026 C.R.S. (`~/local-corpus-build/CO/_state/statutes/`): 18-18-406(3)(a), (b); 29-20-104(1)(e.5), (e.7); 29-35-402(21); 35-5.5-118.5 whole; 38-12-506 whole.
- Parents in `lease-clauses.csv`: all eight VERIFIED, active, tagged CO, with topics matching the rows.

**Quote check.** My own script (`python3 -I`, the rows CSV and the LUDC text and layout text, OWTS regulation, weed plan text and derived text, Resolution 2017-23 text and derived text, and Planning and Zoning page as arguments; case, punctuation and whitespace normalized, with a letters-only fallback) pulled all 8 double-quoted passages from the 8 titles and bodies. All 8 were found: 6 on normalized text, 2 by the letters-only fallback. One of those is the septic quotation, where a line-break hyphen splits "quasi-public". The other is the heater row's two Resolution 2017-23 quotes, which run together in the garbled text layer; I read both word for word on the page images ("Unvented heaters are not allowed.", p. 16, item 44; "Unvented room heaters are prohibited in Garfield County.", p. 35, item 9). Six planted negatives were all reported missing: "Unvented room heaters are permitted in Garfield County.", "rented for a period of two (2) years or less", "The owner must be responsible for maintenance of an OWTS in all cases", "The control of noxious weeds is the responsibility of the county", "shall not exceed the owner's costs plus ten percent" and "An ADU is restricted to fee simple interest". A second script confirmed that each old text below occurs exactly once in its row and field. The proposed edit adds no double-quoted passage, and the notes quotation it adds is in 43.2.D.1 word for word.

**Field counts.** Every line of `citations-local-CO.csv` parses, one physical line at a time, to the header's 10 fields: 1,807 lines, CRLF throughout (1,807 of 1,807 line ends). A planted 11-field line was caught. Every record of `local-clauses-CO.csv` parses to the header's 20 fields: 465 records, LF only. There are 51 lines for 08045: 44 drafted, 4 from round 1 and 3 from round 2. All are READ or LEAD. The two LEAD lines stand: Resolution 2015-68 (the "Since 2015" statement rests on the list of amendments) and Ordinance 2023-2 (no body statement rests on it). Every section the bodies cite is covered by a line, a range or a whole-section line. The one exception is the 43.2.D addition proposed below, which needs a new line. `check-local.py` OK.

**Across the rows.**
- **Penalty wording.** By script, the state-law sentences of the zoning paragraph (ADU, grow, cabins) are identical to the 30-28-124 text in the VERIFIED Pueblo County and Larimer County rows. The heater row's 30-28-209 paragraph is identical to the VERIFIED Larimer County rows' paragraph. The weed row's 35-5.5-118.5 sentences are the VERIFIED Pueblo County wording, widened only to the Act's own reach in 118.5(1) and (2)(a) ("this article 5.5, any rule ... or any county ordinance, resolution, rule, or other regulation implementing this article 5.5"). The county paragraph matches 12-102.A, B (with "and"), 12-102.G, 12-103.B (the 10-day cap and the immediate order), C, D, G, H, I and 12-104.A to C.
- **Territory.** The LUDC rows open with 1-103 ("all land within the unincorporated areas"). The heater row opens with R101.1 as amended ("all of the unincorporated area", p. 5) and 30-28-201(1). The weed row cites 1.03.B. The septic row is the one exception (below).
- **PUD guides.** The ADU, grow and cabin rows state 6-401.A.2. The short-term rental row points to the Planning and Zoning page's maps and guides.
- **State rows.** No row says a state row is untrue. The septic row's 38-12-506 sentence only adds the state's limits on shifting work to a tenant.
- **For the courts.** Each open question is "for the courts" with a cautious course: the 36-plant figure and the multi-home lot; cabins and "commercial purposes"; whether a mitigation unit's restriction or the guidelines' rent limit fits the 38-12-301(2) and 29-20-104(1)(e.5) exceptions; and whether the 2016 weed plan "implements" the Act.
- **Wording.** A script scan of the titles and bodies for process words (Chrome, PDF, research, lead, citation, SOP, rule numbers, checker, drafter, statuses, row, corpus, page image, text layer, OCR, fetched, searched, round, "not saved", "not read", asking or contacting the county) found only "year-round" in the cabin row. The rows read clearly.

**Result: 0 serious, 1 minor (septic row: GCPH's territory now readable from 43.2.D), 1 new citation line. Not a clean round only because of that one minor edit; every other row is OK.**

**Round 1's and round 2's edits, rechecked:**
- **Mitigation units.** The 38-12-301(2) sentence with the Loveland comma, the (e.5) and (e.7) half and "Such a land use rule never allows control of rent on existing units" are right. They match the statute ((e.5)'s last sentence; (e.7)'s steps "at the time it enacts" the regulation) and the VERIFIED Boulder and Loveland wording, with "county" for "city". The leave of absence matches 8A-106.D.3 ("The maximum initial term of absence is 1 year") and D.4. The grievance clock matches 8A-107, and "among the methods" matches 8-301.B.
- **PUD sentences (ADU, grow, cabins).** Right: 6-401.A.2 says "the uses that shall be permitted in any particular PUD shall be those permitted by the PUD Guide".
- **Noxious weeds.** Right. "Including up to 20 percent" matches 5.01.D.1.e. The unincorporated scope matches 1.03.B, and the towns' own plans match 1.03.C and 5.02.A. The 5-day case matches 5.01.C.2. Notice to the occupant "when the county knows" of one matches 5.01.E ("known to"). The notes no longer say the plan "isn't an ordinance".
- **Unvented heaters.** Right. 7-401.C is stated as a standard for divisions of land, per Division 4's opening ("The following standards apply to all divisions of land"). "Fuel-burning room heater" is right, and so is the stray comma's removal. IMC 903.3 (p. 31), R101.1 (p. 5), R108.6.1 (p. 8: "a fee or penalty equal to the permit fee ... in addition to the permit and plan check fees") and section V's effective date (p. 3) match the images.
- **Septic.** The 43.4.Q.1.a restatement matches ("Constructs, alters, installs, or permits the use of any OWTS without first applying for and receiving a permit"), as does Q.2's $50 a day.
- **Short-term rentals.** The PUD sentence matches the Planning and Zoning page ("A property may have ...", guides "if available to the county").
- **ADU.** The worker units and the extra-units formula match 7-701.A.4.b, c, and the density incentive's lot-size and UGA conditions match A.6.a, b.
- **Home grow.** The multi-home doubt in the VERIFIED Boulder County wording is right.
- **Citation repairs.** The two round 1 lines that round 2 quoted now parse to 10 fields.

## Rows

### edu-short-term-rental-garfield-county: OK

### edu-accessory-dwelling-garfield-county: OK

### edu-home-marijuana-grow-garfield-county: OK

### edu-cabins-garfield-county: OK

### edu-mitigation-units-garfield-county: OK

### edu-septic-garfield-county: MINOR (GCPH's territory is now readable from 43.2.D)

The row says the regulation governs septic systems "within Garfield County Public Health's jurisdiction" but never says what that covers. It is filed under the unincorporated county (08045), and the notes record that "whether the cities and towns are inside it wasn't checked". Section 43.2.D.1 of the saved regulation settles this: "The jurisdiction of Garfield County Public Health extends over all unincorporated areas and over all municipal corporations within the territorial limits of the county or the counties comprising the district public health agency, but not over the territory of any municipal corporation that maintains its own public health agency." Stating it tells a landlord in Glenwood Springs or Rifle that the county's septic rules can reach them too, which the other rows' opening sentences don't.

Replace (edu-septic-garfield-county, bodyText):
> within Garfield County Public Health's jurisdiction (Garfield County OWTS Regulation section 43.4.A.1.a).

with:
> within Garfield County Public Health's jurisdiction, which covers the unincorporated county and the cities and towns in it, except any city or town that maintains its own public health agency (Garfield County OWTS Regulation sections 43.2.D.1, 43.4.A.1.a).

Notes: replace
> 43.4.A.1.a's 'Within the jurisdiction of GCPH' is kept; whether the cities and towns are inside it wasn't checked (the row doesn't say unincorporated only).

with:
> 43.4.A.1.a's 'Within the jurisdiction of GCPH' is kept; 43.2.D.1 sets that jurisdiction ('extends over all unincorporated areas and over all municipal corporations within the territorial limits of the county ... but not over the territory of any municipal corporation that maintains its own public health agency'); which of the county's cities and towns maintain their own agency wasn't checked, so none is named.

And after the Round 1 sentence ("... 'Constructs, alters, installs, or permits the use of')."), add:
> Round 3 (checker, 2026-12-08): GCPH's jurisdiction stated from 43.2.D.1.

New citation line (CRLF, like the rest of the file):
```
edu-septic-garfield-county,LANDLORD_EDUCATION,08045,Garfield County OWTS Regulation § 43.2.D (jurisdiction of Garfield County Public Health),READ,NEEDS_REVIEW,,2026-12-08,,Read 2026-12-08.
```

### edu-noxious-weeds-garfield-county: OK

### edu-unvented-heaters-garfield-county: OK

## Citations

One new line (septic, above). No other edits. After it, 52 lines for 08045.

## Not raised

- **Short-term rental row, "50 gallons a day":** 43.6.A.2.i says "50 gal. per additional bed", and 43.6.A.2.a and Table 6-1 state design flows in gallons per day, so "a day" is right.
- **ADU row, "allowed by right in every zone district":** this matches Table 3-403. A Single-Unit Dwelling, to which an ADU is accessory, is blank in I, RL-E and RL-TS, but 7-701.A.4.b's worker units on business lots explain the P there. The row describes the table, not a promise that any lot qualifies.
- **Mitigation row title, "Leasing Needs the Housing Authority's Approval":** renting a room under 8A-106.F needs no separate approval. The body states the roommate conditions plainly, so the title doesn't mislead about them.
- **Zoning paragraph, "the county may then revoke ...":** round 2 left this unraised (12-103.C's removal order is in the notice itself, and 12-103.D.2's hearing condition limits the county, not the landlord). I agree.
- **Weed row:** it doesn't state the commissioner's own civil penalty under 35-5.5-118, which the Pueblo County row gives as its ordinance's fine. The row ties no county fine to it, so leaving it out narrows nothing a landlord relies on.

## Leads (no fix)

The drafter's and earlier rounds' leads stand. Add one: which of Garfield County's cities and towns, if any, maintain their own public health agency (43.2.D.1).
