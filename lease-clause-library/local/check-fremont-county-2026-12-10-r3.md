# [Local law] Fremont County, unincorporated (GEOID 08043): independent check, round 3 (2026-12-10)

Checker: a fresh Claude Code agent, round 3 (the last, SOP rule 80). Read-only on the repo apart from this report. Worked from the saved corpus (`~/local-corpus-build/CO/fremont-county/`), the saved 2026 C.R.S. (`~/local-corpus-build/CO/_state/statutes/`), the lodging folder (`~/local-corpus-build/CO/county-lodging-2026-12-02/`) and the joined library (`library.py join`). Nothing was fetched from the web. Status and last_checked are not touched.

## Counts
- Rows checked: 8, the whole unit. Citation lines checked: 31 (29 READ, 2 LEAD).
  - Every line has 10 fields and CRLF endings.
  - READ and LEAD are right on every line. The two LEAD lines are the lodging tax resolutions and 2015 result, and the Noxious Weed Management Plan.
- Findings: **0 serious, 1 minor** (the ADU row, the open lead from round 2). The other 7 rows have no finding.
- Fixes: 2 field edits on 1 row (bodyText, notes) and no citation-line edits, in `/tmp/claude-1000/s/073765674145/scratchpad/fr3/tools/apply_fremont_county_r3.py` (`--dry-run` supported).
  - Tested on a scratch tree (`/tmp/claude-1000/s/073765674145/scratchpad/fr3/tree/`). Only `edu-accessory-dwelling-fremont-county` changed, in only bodyText and notes.
  - The file still has 588 rows and is LF only; the citations file is byte-identical. `check-local.py` in the scratch tree: OK.
  - A second run refuses (the new text is already there) and writes nothing.
  - A dry run against the live files finds each old text exactly once.
- Round 2's edits are in place word for word (commit 9fdb3f1, word diff against the round 2 report): M1 to M5, including the notes sentences and both citation lines.
- SHA-256:
  - All 91 entries in `SOURCES.txt` match their `raw/` files, and no raw file is unlisted.
  - All 26 hashed files in the lodging folder match.
- Near-miss check (`/tmp/claude-1000/s/073765674145/scratchpad/fr3/tools/nearmiss_r3.py`): 24 pairs of a true phrase and a planted near-miss, aimed at round 2's edits and the passages they sit beside. Every true phrase was found and every near-miss was absent:
  - 250 vs 300 sq ft minimum; "1 for ADU + 2" vs "2 + 2"; the alternative parking plan approved "by the Board" vs "by the Commission"; "shall conform" vs "need not conform"; the waiver for older "and for any proposed ADU"; "live in one of the dwelling units" vs "live on the property"; "building permit" vs "certificate of occupancy"; 1,250 vs 1,200 sq ft; 10 vs 20 feet.
  - R3 three months vs R2; 10 vs 30 days after final inspection; Building vs Planning Department; five vs four lodgers; five vs six B&B rooms; 30 vs 31 days.
  - "attached" vs "detached residential developments"; "by non-owners" vs "by owners"; 12 vs 16 plants; 6 vs 8 plants; 50% vs 25% ownership; "shall strictly comply".
  - "no charge" vs "a charge"; septic sized for "bedrooms" vs "persons"; 50 vs 75 gallons per added bed.
  - The nonsense control ("zzqqxx") is absent.
- Page images, where the text layer is doubtful: Ordinance 2017-1 is a recorded scan with run-together words. I read 3.G (page 3) and 6.G and 6.H (page 5) on the page images, and they match the row word for word. The Zoning Resolution is a born-digital PDF with a clean text layer; 5.01, 5.02(a), 5.05 and the residential parking table were read there.

## Round 2's edits, read against the source
- **5.02(a)(i)13:** "Any pre-existing ADU shall conform to all applicable building and zoning codes, and applicable federal, state, and local laws and regulations." The row's "such an ADU must conform to all applicable building and zoning codes" is correct. Dropping the federal, state and local laws clause narrows nothing a landlord relies on.
- **The 250 sq ft minimum:** 5.01(a)(i), "Accessory Dwelling Unit: Shall have a minimum gross floor area of two hundred fifty (250) square feet." Correct, and the cite is right.
- **5.05(d) parking:** the table (Residential) reads "Accessory Dwelling Unit | 1 for ADU + 2 for Primary". (d) adds "unless an alternative parking plan is approved by the Board", and 5.05 is "OFF STREET PARKING REQUIREMENTS". The row's "three off-street spaces in all ... unless the Board approves another parking plan" is correct.
- **3.G attached residential developments:** "a duplex, triplex, fourplex units, apartments, attached condominium units and attached residential developments" (page image). Correct.
- **6.G temporary residential uses:** "Medical or personal use marijuana cultivation is prohibited within a Travel Trailer Park, Campground, or on any property allowing or containing temporary residential uses by non-owners" (page image). 8.C ties temporary dwelling accommodations (travel trailers, recreational vehicles, tents) to zoning. The extended "for the courts" sentence and its cautious course are a fair reading, and they say nothing the source doesn't.
- **The trailers citation line:** "use tables ch. 4" now matches the body's cite. Correct.

## Minor finding

**M1. ADU row: whether the owner-occupancy covenant reaches an older ADU with lawful status (round 2's open lead).**
- **What the source says:**
  - 5.02(a)(i)9 requires the Declaration of Covenant and Restriction, including c "Requires the property/landowner to live in one of the dwelling units", "Prior to issuance of a building permit for the ADU". (ii)3 lists the signed covenant among the application requirements.
  - 13 lets an owner apply for "lawful status" for an ADU built or placed before the rules were adopted. It says only that such an ADU "shall conform to all applicable building and zoning codes".
  - Nothing says whether an older ADU given lawful status needs the covenant.
- **Two readings, both plausible:**
  - Conforming to the zoning code includes 9, so the covenant applies.
  - 9 is triggered only by a building permit, so it doesn't.
- **The gap in the row:** as written, it states the covenant only with its building-permit trigger. An owner of an older ADU could take the row to mean the covenant doesn't apply to them.
- **The fix:** state the open point with a cautious course. The Board of Zoning Adjustment's good-cause waiver in 13 reaches "any ADU in existence prior to the adoption of these regulations", so the waiver route is in the source.
- **Title and flag:** neither says more than the resolution. No change.
  - The flag already names the building-permit trigger.
  - The title ("the Owner Must Live in One of the Two Homes") states the rule for an ADU approved under these rules. The older-unit case is now in the body, with the same cautious course as the title.
  - The flag is consistent with the VERIFIED Jefferson County flag on the same state sentence: a silence sentence, marked by a local requirement.

The edits:
- bodyText, old: `may waive requirements for such an ADU or for a proposed one (section 5.02(a)(i)13).`
- bodyText, new: `may waive requirements for such an ADU or for a proposed one (section 5.02(a)(i)13). The resolution ties the owner-occupancy covenant to the ADU's building permit and doesn't say whether an older ADU given lawful status needs one; that is for the courts, and since such an ADU must conform to the zoning code, the cautious course is to live in one of the two homes while you rent the other, unless the Board of Zoning Adjustment waives that requirement for your ADU.`
- notes, old: `Definition 71(e) (ADU) read; not restated.`
- notes, new: `Definition 71(e) (ADU) read; not restated. Check round 3: 5.02(a)(i)9 ties the covenant to 'issuance of a building permit for the ADU' and (ii)3 lists it among the application requirements, while 13 says only that a pre-existing ADU 'shall conform to all applicable building and zoning codes'; whether the covenant reaches an older ADU given lawful status isn't stated, so the older-units item now says it is for the courts, with the cautious course of living in one of the homes unless the Board of Zoning Adjustment waives it under 13. Title and flag kept: the flag names the building-permit trigger, and the title states the rule for an ADU approved under these rules, the older-unit case being in the body.`

## Checked and left as is
- **Each row only adds and keeps its source's exceptions.**
  - Read again: the ADU general provisions 1-16 and (ii) 1-6; 3.07 and 3.08; definitions 33, 35, 71, 78 and 187; 2.01 and 2.02(b)(1); the General Information page; Ordinance 2017-1 3.G, 6.G-H, 7.A-D and 8.A-D; weed procedures VI (preamble, A and B); OWTS 6.A.2.g-h.
  - Leaving out 5.02(a)(i)12 (a CDOT access permit near a state highway) drops a requirement, not an exception. Leaving out 3.07's "children's play or picnics" proviso drops nothing about habitation. Neither needs adding.
- **Statutes read again:**
  - C.R.S. 29-35-402(21)(b) and 403(2)(b): "apart from proof of residence when applying" condenses the exception. The row concludes the law doesn't reach the county, and the hedge matches the VERIFIED Garfield and Montrose rows.
  - C.R.S. 30-11-107.5(1): the municipal exception is stated.
- **Points only the courts could settle each carry a cautious course:** short stays under zoning, room-by-room leases, 6.G, weed procedures as a "regulation", the lodging tax's permanent-resident exemption, and now the older-ADU covenant.
- **Plain text:** a scan of titles and bodies for process words, row ids, statuses and research terms found none. Its only hits were "row" inside "arrow" and "share", and "verified" in the Zoning Verification Form sentence, which is the form's name.
- **Parent links, topic keys, groups, rule_types, relation (ADDS) and jurisdiction (08043):** unchanged since round 1, every parent present in the joined library, and they match the VERIFIED county rows on the same topics.
- **Notes nit, no edit:** the ADU notes list definition 71 as "a-d" (what the drafter read) and round 2 added 71(e). Round 2's report said 71 "runs a-f", but it runs further: g Farm & Ranch Hand Quarters, h Manufactured Home, i Mobile Home, j Cabin and on. This is backend only and nothing in the row turns on it.

## Rule 80 list (last-edited passages and the source to read each against)
1. **ADU bodyText, "One per lot, and its size" item** (round 2): "it must have a gross floor area of at least 250 square feet ... (sections 5.01(a)(i); 5.02(a)(i)3, 7, 15, 16)". Read against Zoning Resolution 5.01(a)(i) and 5.02(a)(i)3, 7, 15, 16 (`txt/zoning-resolution.txt`, printed pages 107-108).
2. **ADU bodyText, "Parking, address and utilities" item** (round 2): "and the county's parking table calls for three off-street spaces in all ... unless the Board approves another parking plan" and the cite "(sections 5.02(a)(i)6, 8, 10, 11, 14; 5.05(d))". Read against 5.05 preamble, (d) and the Residential table (printed pages 117 and 121).
3. **ADU bodyText, "Older units and waivers" item:** round 2's "such an ADU must conform to all applicable building and zoning codes", and round 3's new sentence ("The resolution ties the owner-occupancy covenant ... waives that requirement for your ADU."). Read against 5.02(a)(i)9, 13 and (ii)3.
4. **ADU notes:** round 2's and round 3's "Check round" sentences, against the same sections.
5. **ADU citation line** (round 2): "§ 5.01(a)(i), § 5.05(d)" added. Read against the same.
6. **Grow bodyText, "Plant limits" item** (round 2): "(a duplex, triplex, fourplex, apartment, attached condominium or other attached residential development)". Read against Ordinance 2017-1 3.G, on page 3's image (`raw/ordinance-2017-1.pdf`).
7. **Grow bodyText, "No growing where others stay temporarily" item** (round 2): the "for the courts" sentence and its cautious course. Read against Ordinance 6.G (page 5 image) and 8.C (page 8 image), and Zoning Resolution 3.07.
8. **Grow notes** (round 2): the "Check round 2" sentence, against the same.
9. **Trailers citation line** (round 2): "use tables ch. 4". Read against the trailers body's cite and the chapter 4 tables.

## Leads (not applied)
- **Round 1's and round 2's leads still stand:**
  - the lodging tax adopting resolutions and the 2015 result;
  - the Noxious Weed Management Plan;
  - Resolution 14-2026 (fire ban);
  - the minutes from November 2024 to mid-December 2025, which could hold an ADU or lawful-status amendment;
  - which towns keep their own public health agency;
  - Resolution 10-2026's effective date.
- **The ADU application packet (revised 8/19/2024, before the November 2024 resolution) lists two covenant items the resolution lacks:** "Prohibits modification of the size of the ADU, without approval from the Department" and "Creates and grants a private cause of action for enforcement". The row rightly follows the resolution. If the county's current covenant form still carries those items, a later pass could say that a neighbor may be able to enforce the covenant. That needs the recorded form, which isn't saved.

## Files
- Apply script: `/tmp/claude-1000/s/073765674145/scratchpad/fr3/tools/apply_fremont_county_r3.py`. Run it from the repo root as `python3 -I ... [--dry-run] [DIR]`; DIR defaults to `lease-clause-library/local`.
  - It edits only the named fields of the row named by id.
  - It refuses the whole run if any old text isn't found exactly once, or if the new text is already there, and it works against the live files.
- Near-miss check: `/tmp/claude-1000/s/073765674145/scratchpad/fr3/tools/nearmiss_r3.py`.
- Page images read: `/tmp/claude-1000/s/073765674145/scratchpad/fr3/img/ord-03.png` (3.G) and `ord-05.png` (6.G-H).
