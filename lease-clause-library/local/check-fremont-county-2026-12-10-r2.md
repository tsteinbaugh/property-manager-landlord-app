# [Local law] Fremont County, unincorporated (GEOID 08043): independent check, round 2 (2026-12-10)

Checker: a fresh Claude Code agent, read-only on the repo apart from this report. Worked from the saved corpus (`~/local-corpus-build/CO/fremont-county/`), the saved 2026 C.R.S. (`~/local-corpus-build/CO/_state/statutes/`), the census files, the lodging folder (`~/local-corpus-build/CO/county-lodging-2026-12-02/`) and the joined library (`library.py join`). Nothing was fetched from the web. Status and last_checked are not touched.

## Counts
- Rows checked: 8, the whole unit, not only round 1's edits. Citation lines checked: 31 (29 READ, 2 LEAD).
  - Every line has 10 fields and CRLF endings.
  - READ and LEAD are right on every line. The two LEAD lines are the lodging tax resolutions and 2015 result, and the Noxious Weed Management Plan.
- Findings: **0 serious, 5 minor.**
  - Rows with no finding: household/boarding, trailers (body), short-term rental, lodging tax, weeds, septic.
  - Findings are on the ADU row (2), the grow row (2) and the trailers citation line (1).
- Fixes: 9 field edits on 2 rows (bodyText, notes) and 2 citation-line edits, in `/tmp/claude-1000/s/073765674145/scratchpad/fr2/tools/apply_fremont_county_r2.py` (`--dry-run` supported).
  - Tested on a scratch tree (`/tmp/claude-1000/s/073765674145/scratchpad/fr2/tree/`). Only the two named rows changed, in only bodyText and notes, and only the two named citation lines changed.
  - Record counts are unchanged (local-clauses 589 records with the header, LF only; citations 2,315, all CRLF).
  - `check-local.py` in the scratch tree: OK.
  - A second run refuses (old text not found) and writes nothing.
- Round 1's edits are in place word for word. The round 1 commit's word diff (9105175) matches every "New" text in the round 1 report: F1 and M1 to M9, including the notes sentences.
  - They are also correct against the source. I re-read the General Information page, the B&B rows, b25003.dat, 29-35-403(2)(b), 5.02(a)(i)13, covenant item c, 3.08, definition 212(d), 8.01(h)-(i), Ordinance 8.D (page image, page 8) and weed procedures VI and VI.A.
  - The flag text now has "Affects:" and the before-the-building-permit trigger, in the same form as the VERIFIED Jefferson County flag.
- SHA-256:
  - All 91 entries in `SOURCES.txt` match their `raw/` files, and no raw file is unlisted.
  - All 26 hashed files in the lodging folder match.
- Quotes: the 5 double-quoted passages in the titles and bodies were found in the saved text:
  - definition 78;
  - Ordinance 6.I;
  - DR 1003's "Fremont County limits";
  - the 2015 ballot question;
  - OWTS 14.A.
- Near-miss check (`/tmp/claude-1000/s/073765674145/scratchpad/fr2/tools/nearmiss_r2.py`): 23 pairs of a true phrase and a planted near-miss. Every true phrase was found and every near-miss was absent:
  - 1,250 vs 1,200 sq ft; 10 vs 20 feet; 250 vs 300 sq ft minimum; parking "1 for ADU + 2" vs "2 + 2".
  - Five vs four lodgers; 30 vs 31 days; 10 vs 30 days after final inspection; three vs two tiny homes; five vs six B&B rooms.
  - 12 vs 16 plants; 6 vs 8 plants; 50% vs 25% ownership; $10 vs $5 surcharge; $500 vs $300 first fine.
  - 20% vs 25% fee; $500 vs $1,000 cost share; 30 vs 60 days; two vs five business days; 48 vs 72 hours; $50 vs $100 a day; 50 vs 75 gallons.
  - 2 vs 3 percent tax; "no charge" vs "a charge".
- Read again from the source:
  - **Zoning Resolution:** 1.05 definitions 33, 35, 71 (a-f), 78, 187, 206, 207, 212, 216; 1.06; 2.01; 2.02; 3.07; 3.08; 5.01(a); 5.02(a) whole; 5.05 preamble and (d); 8.01(h), (i); the HDR allowed-uses table; the ADU rows of the R1-HDR tables.
  - **Ordinance 2017-1:** read whole (text layer). 8.C and 8.D were also read on the page image.
  - **Weed Priorities and Procedures:** read whole.
  - **OWTS Regulations:** 2.D.1, 4.A.1.a, 4.B.8-9, 4.D.1, 4.L-M, 4.O.2 and 4.O.4, 4.R.1, 4.S, 6.A.2.g-h, Table 6-2, 14.A-B.
  - **Minutes:** April 14 and May 12, 2026 (OWTS).
  - **Lodging:** news releases of 2015 and 2006; DR 1003 transcript.
  - **C.R.S.:** 29-35-402(21) and 403(2); 30-11-107.5(1), (2)(c); 30-15-402(1), (2)(a); 30-28-124(1), (2), (3)(a); 18-18-406(3)(a)(II); 35-5.5-104, -109(1)-(5), -118.5(1)-(4) and its 2026 source note.
- Each row only adds and keeps its source's exceptions, apart from the findings below.
  - Each "for the courts" point has a cautious course: short-term rentals, room-by-room leases, 6.G, weed procedures as a "regulation", and the lodging tax exemption.
  - No research notes, process words or row ids appear in any title or body. The one scan hit was the word "verified" in the short-term rental row's sentence about the Zoning Verification Form, which is the form's name.
- Parent links, topic keys and rule_types match the VERIFIED county rows on the same topics, as round 1 found; nothing has changed since.

## Minor findings

**M1. ADU row: the older-unit item drops 5.02(a)(i)13's condition.** Section 13 says "Any pre-existing ADU shall conform to all applicable building and zoning codes" between the lawful-status sentence and the waiver. The row gives the lawful-status route and the waiver but not the condition.
- Old: `before the county's ADU rules were adopted, and on a showing of good cause`
- New: `before the county's ADU rules were adopted; such an ADU must conform to all applicable building and zoning codes, and on a showing of good cause`

**M2. ADU row: the minimum size and the parking table are missing.**
- **Size:** section 5.01(a)(i) sets an ADU's "minimum gross floor area of two hundred fifty (250) square feet".
- **Parking:** section 5.05(d)'s parking table (Residential) requires "1 for ADU + 2 for Primary", that is three off-street spaces, "unless an alternative parking plan is approved by the Board". The row gives only 5.02(a)(i)8's one designated ADU space.
- Body, old: `it may be no larger than 1,250 square feet,` / new: `it must have a gross floor area of at least 250 square feet and may be no larger than 1,250 square feet,`
- Body, old: `(section 5.02(a)(i)3, 7, 15, 16)` / new: `(sections 5.01(a)(i); 5.02(a)(i)3, 7, 15, 16)`
- Body, old: `The property needs one parking space set aside for the ADU;` / new: `The property needs one parking space set aside for the ADU, and the county's parking table calls for three off-street spaces in all, one for the ADU and two for the main home, unless the Board approves another parking plan;`
- Body, old: `(section 5.02(a)(i)6, 8, 10, 11, 14)` / new: `(sections 5.02(a)(i)6, 8, 10, 11, 14; 5.05(d))`
- Notes: a "Check round 2" sentence is added after `The county's ADU application form (ADU_0.pdf, saved) read as a cross-check, not cited.`. It records 5.01(a)(i), 5.05 and the 13 condition, and that definition 71(e) (ADU) was read. The notes list definition 71 as "a-d", but it runs a-f.
- Citation line, old: `§ 5.02(a) (accessory dwelling unit), § 1.05 (definitions 71, 206), use tables §§ 4.01-4.05` / new: `§ 5.02(a) (accessory dwelling unit), § 5.01(a)(i), § 5.05(d), § 1.05 (definitions 71, 206), use tables §§ 4.01-4.05`

**M3. Grow row: the multi-family list drops "attached residential developments".** Ordinance 3.G defines a multi-family dwelling as "a duplex, triplex, fourplex units, apartments, attached condominium units and attached residential developments". A townhome in an attached development is held to 6 plants, but a reader of the row's list could take it for a house (12).
- Old: `(a duplex, triplex, fourplex, apartment or attached condominium)`
- New: `(a duplex, triplex, fourplex, apartment, attached condominium or other attached residential development)`

**M4. Grow row: the 6.G cautious course covers short stays only (round 1's lead, taken up).** Section 6.G bars growing "on any property allowing or containing temporary residential uses by non-owners".
- A guest of the tenant staying in a trailer or tent within Zoning Resolution 3.07's yearly allowance is, on those plain words, a temporary residential use by a non-owner.
- Section 8.C (read on the page image, page 8) ties such "temporary dwelling accommodations, including travel trailers, recreational vehicles, tents and similar accommodations" to zoning.
- A landlord who has allowed a grow under 6.I could be cited ($500 a first offense under 12.C(2)) when a guest camps for a week.
- Old: `The ordinance doesn't define those uses; whether a short-term rental is one is for the courts, so the cautious course is no growing at a property you rent for short stays.`
- New: `The ordinance doesn't define those uses; whether a short-term rental, or a guest's stay in a trailer or tent within the zoning's yearly allowance, is one is for the courts, so the cautious course is no growing at a property you rent for short stays or where a tenant or guest stays in a trailer or tent.`
- Notes: a "Check round 2" sentence (3.G and 6.G/8.C) goes before `Parent edu-cannabis-co; no silence sentence affected; no flag.`

**M5. Trailers citation line: the use tables are missing.** Round 1 (M7) added "use tables in chapter 4" to the body for the special review rows, but the citation line wasn't updated.
- Old: `§ 8.01(h), (i), § 5.02(a)(i)5` / new: `§ 8.01(h), (i), § 5.02(a)(i)5, use tables ch. 4`

## Checked and left as is
- **Short-term rental cautious course (round 1's F1):** it matches the VERIFIED Parker row ("unless the town confirms in writing that its zoning allows it"). Section 2.02(b)(1)'s formal route for an unlisted similar use is a Planning Commission and Board finding by "resolution of record". The row already states that route in the sentence before, so no change.
- **Short-term rental septic sentence:** "for bedrooms with more than two beds". Section 6.A.2.g says "provisions for more than two occupants within a bedroom, such as bunk beds", and Table 6-2 is a design table ("For design purposes"). The wording matches the VERIFIED Garfield row's reading ("each bed beyond two in a bedroom"), so no change.
- **Grow row title, "12 Plants on a House":** this is the county's per-property cap. The body says the state's own personal limits still apply, and the parent row gives six plants per person, so no change.
- **Weeds row, "A notice goes to you":** the county procedures address only the landowner (V.C.2-3), while 35-5.5-109(3) allows the occupant too, and the body states both. This is consistent with the VERIFIED Garfield and La Plata rows, so no change.
- **Penalty paragraphs:** the 30-28-124 paragraph (zoning rows), 30-15-402 (grow) and 35-5.5-118.5 (weeds) read correctly against the 2026 text. 30-15-402 reaches ordinances "adopted ... pursuant to this part 4". Ordinance 2017-1 recites 30-11-101(2) authority but uses 30-15-402's penalty assessment (12.B), and the row's "like this one" is the VERIFIED Montrose wording.
- **ADU state-law sentence:** "apart from proof of residence when applying" condenses 403(2)(b)'s two application exceptions. The sentence concludes the law doesn't reach the county, so no change.

## Leads (not applied)
- **Round 1's leads still stand:** the lodging tax adopting resolutions and the 2015 result; the Noxious Weed Management Plan; Resolution 14-2026 (fire ban); the minutes from November 2024 to mid-December 2025; which towns keep their own public health agency; Resolution 10-2026's effective date.
- **For a round 3, if there is one:** read 5.02(a)(i)9's covenant against an older ADU given lawful status. The row now says such an ADU must conform to the zoning codes, and the cautious reading is that the covenant applies. The resolution doesn't say so expressly, and the title's "the Owner Must Live in One of the Two Homes" rests on it.

## Files
- Apply script: `/tmp/claude-1000/s/073765674145/scratchpad/fr2/tools/apply_fremont_county_r2.py`. Run it from the repo root as `python3 -I ... [--dry-run] [DIR]`; DIR defaults to `lease-clause-library/local`.
  - It edits only the named fields of the rows named by id, and only the citation field of the clause's lines.
  - It refuses the whole run if any old text isn't found exactly once, and works against the live files.
- Near-miss check: `/tmp/claude-1000/s/073765674145/scratchpad/fr2/tools/nearmiss_r2.py`.
- Page image read: `/tmp/claude-1000/s/073765674145/scratchpad/fr2/img/ord-08.png` (Ordinance 2017-1, page 8: 8.B-D, 9.A-F).
