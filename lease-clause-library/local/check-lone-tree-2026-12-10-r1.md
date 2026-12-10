# [Local law] Lone Tree (city, Douglas County, GEOID 0845955): independent check, round 1 (2026-12-10)

Checker: a fresh agent that drafted none of the rows. Read only from disk: nothing fetched, no Chrome, no git writes, no repo CSV, log or corpus file edited. Status and last_checked left alone.

## What was read
- `docs/local-law.md`; the 9 rows whose id ends `-lone-tree` in `local-clauses-CO.csv` and their 73 lines in `citations-local-CO.csv`; the log section "Lone Tree: drafting (2026-12-10)" and its five questions; `needs-taylor.md` item 46.
- Corpus `~/local-corpus-build/CO/lone-tree/`: SOURCES.txt, MANIFEST.sha256, fetch-log.tsv, raw/, txt/. Read whole: the Short-Term Rentals, Taxing & Business Licensing, Addressing, Code Enforcement, Forestry and Landscaping, watering, Utility Providers, Snow and Ice, Trash and Recycling, Wildlife - Bears, Fire Restrictions, Fireworks, Colorado Wildfire Resiliency Code, Home Rule, City History and What to Expect at Court pages; the business license application and the tax return; both 2026 fee schedules; the July 2, 2026 press release; adopted Ordinance 26-02 (whole); the 26-02 second-reading packet's code printouts (pdf pages 77-81); Ordinances 26-04 and 26-05 and their staff reports as presented; Resolution 25-50 with its staff report; the 27 saved agendas (for ordinance numbers and 25-50, 26-04, 26-05).
- Page images read myself: packet pdf pages 78 (7-1-50(8)(e) to (k)) and 80 (16-2-125, 16-3-10): no strike or underline. Images deleted.
- Saved 2026 C.R.S.: 13-10-113(1), (1.5); 24-33.5-2001(11); 29-20-111; 29-35-401(1)(b), 402(16), (21), 403; 31-15-401(1)(c), (d); 38-12-505(1)(b)(IX); 39-26-704(3).
- Parents (from `library.py join` into the scratchpad): `no-sublet-assign`, `edu-rent-tax-co`, `edu-nuisance-co`, `landscaping-irrigation`, `snow-removal`, `edu-no-recycling-notice-rule-co`, `edu-fire-code-standard-co`, `edu-accessory-dwelling-unit-co`, and the flag candidate `edu-no-single-family-zone-lease-limit-rule-co`. All exist.
- For consistency: the VERIFIED Golden, Thornton and Lafayette ADU rows, the Englewood and Lafayette nuisance and snow wording, and the Golden, Durango, Brighton and Lafayette round reports of today.

## Counts
- SHA-256: all 379 files listed in SOURCES.txt match; `sha256sum -c MANIFEST.sha256` passes (780 entries, 0 failures). fetch-log.tsv has 381 requests: 379 HTTP 200, one 403 (Municode), one 404 (sitemap_index.xml), as logged.
- Quotes: all 16 double-quoted passages in the bodies are in the saved text (whitespace, typographic quotes and the "single-" line break normalized). 12 planted near-miss negatives absent: "less than sixty (60)", "6.5% lodging", "over eight (8) inches", "within forty-eight", "maximum of 10 occupants", "3 adults per bedroom", "$750 per violation if found guilty", "anywhere in Douglas", "within twelve (12) hours", "fifty percent (50%) or more of the plant", "monthly during times of flood", "will apply those laws".
- Figures checked: 30 and 60 days; 6.0%, 2.5%, 2.5%; $10, $15, December 31 of odd years; $100, $50, $75; $500, $750, $1,000; 2 adults per bedroom, 8 occupants, children under 5; March 8, May 7 and February 7, 2023; six inches; 40 percent; 24 hours; three containers, $4, five; 7:00 a.m.; June 29, July 2, August 25 and September 14, 2026; May 17, 2022; 3 feet by 2 feet; 500 square feet, 25 percent, 10 feet, 120 square feet, 8 feet; July 1, 2026; April 21, 2026; $2,650, one year, 364 days, $499; May 5, 1998; 1,000 people.
- Citation lines: 73, each 10 fields, CRLF, 64 READ and 9 LEAD, all NEEDS_REVIEW, jurisdiction 0845955. Rows: 20 fields, LF. `check-local.py` OK before and after the script (scratch copy).
- Title and body scan for process words (Municode, lead, saved, row, research, corpus, fetch, draft, verified, unread, PDF, page image, shell, OCR, printout, packet, attachment): none. "presented" appears only in the 26-05 sentence, which M2 rewrites.
- Every row ADDS, keeps its parent's topic_key, and its rule_type matches the comparable rows (24 rent-tax, 24 snow, 24 recycling-notice and 5 fire-safety-grilling rows use the same pairs).

**Findings: 1 serious, 14 minor** (13 with text edits; M14 also has a log fix the drafter must make). Edits: 18 fields on 9 rows (9 bodyText, 9 notes, every notes field recording round 1), 8 citation lines edited, 9 added. Apply script: `/tmp/claude-1000/s/073765674145/scratchpad/lt1/tools/apply-lone-tree-r1.py`. It was tested on a scratch copy and `check-local.py` was OK afterwards; a second run refuses, since the old text is gone.

## Serious

**S1. `edu-short-term-rental-lone-tree`: the "Your tenant can't host" bullet gives an exception the sources don't.**
- The draft says no one can start an STR "Unless the home already holds a permit for an existing short-term rental". That reads as if a tenant (or a new host) may run one in a permitted home.
- The STR page lets only "Short-term rentals that were established prior to March 8, 2023 ... continue their operations, provided they operate with a city business license". The tax page says "Licenses are nontransferable". The license terms (who holds the permit, any transfer rule) are in the unread Ordinance 23-02. A landlord who lets a tenant host under the landlord's permit risks the $500 to $1,000 citations.
- Old: `- **Your tenant can't host.** Unless the home already holds a permit for an existing short-term rental, no one can start one there, you or your tenant.`
- New: `- **Your tenant can't host.** No one can start a new short-term rental, you or your tenant; only rentals already permitted may continue, on the terms of their license, and the city's business licenses are nontransferable (Taxing & Business Licensing page).`
- A citation line for the tax page's "Licenses are nontransferable" is added to the row.

## Minor

**M1. Court of record (7 rows: STR, nuisance, yards, snow, trash, fire, wildfire). Answers question 5.**
- The bodies cite 2-2-50 "as Ordinance 26-04 prints it", but the corpus doesn't show 26-04 adopted. Only the June 2 (first reading) and June 16 (second reading) agendas list it. No later agenda, minutes or signed copy was saved.
- The city's What to Expect at Court page (saved, hash in SOURCES.txt) says "The Lone Tree Municipal Court is a 'court of record.'", which settles the point without 26-04.
- Old: `(section 2-2-50, as Ordinance 26-04 prints it)` (the STR row: `(Lone Tree Municipal Code section 2-2-50, as Ordinance 26-04 prints it)`).
- New: `(City of Lone Tree, What to Expect at Court page)`.
- A READ line for the court page is added to each of the 7 rows. The 26-04 lines stay as background.
- With this change no body relies on 26-04's adoption. The 1-4-20(a) and (c) text comes from the adopted, certified 26-02, so it stands.

**M2. 26-05 sentence (nuisance, yards, snow, trash). Answers question 5.**
- "Ordinance 26-05, presented for second reading June 16, 2026, adds" states the change as law, but its adoption isn't shown. 26-05's staff report says "The Municipal Judge is aware of this ruling and has implemented these limitations practically".
- Old: `Ordinance 26-05, presented for second reading June 16, 2026, adds that no penalty under section 1-4-20 may exceed the maximum the state sets for a state statute that prohibits identical conduct.`
- New: `The city has also moved to add to section 1-4-20 that no penalty may exceed the maximum the state sets for a state statute that prohibits identical conduct (Ordinance 26-05, on the City Council's June 16, 2026 agenda for adoption); the city's staff report says its municipal judge already applies that limit, after a 2025 Colorado Supreme Court ruling.`
- Question 5 answer: rely on neither presented text as law. Use the court page for the court of record and say what 26-05 is. Nothing else in the rows waits on 26-04 or 26-05.

**M3. 80134 (STR and lodging bodies).** The Addressing page says 80134 "is shared by Lone Tree and Parker. It also includes areas of unincorporated Douglas County". The draft keeps only Parker.
- Old: `and 80134 is shared with Parker (`
- New: `and 80134 is shared with Parker and also includes unincorporated land (`

**M4. Lodging tax: "for the courts" isn't right here.**
- Whether a residential lease under 60 days is "lodging accommodations" depends first on the city's tax code definitions (Municode, needs-taylor item 46), not only on case law. The rule reserves "for the courts" for questions only courts settle.
- The cautious course stays the same.
- Old: `Whether an ordinary residential lease for a term of under 60 days is a rental of lodging accommodations is for the courts, so the cautious course is to get the city's written position before such a lease starts.`
- New: `Whether an ordinary residential lease for a term of under 60 days is a rental of lodging accommodations turns on the city's tax code, so the cautious course is to get the city's written position before such a lease starts.`
- Upheld: 6.0% for "less than sixty consecutive days" against the state's line. The state's 30 days is the permanent-resident exemption, which needs a written agreement for at least 30 consecutive days (C.R.S. 39-26-704(3)(a)). Its 2021 extension to local taxes, (3)(b), reaches only taxes based on the state's. So "the city's period is 60 days, not the state's 30" and "don't rely on it for the city's lodging tax" are right. The row also keeps the parent's pointer.

**M5. Nuisance row: 7-1-50(8)(b) not kept whole. Answers question 4.**
- (8)(b) is "A defect or condition of disrepair that diminishes the value of surrounding property or is otherwise detrimental to surrounding properties". It includes three items, and the draft drops item 3 ("Any device, decoration, design or improvement which is unsightly by reason of its condition or its inappropriate location, which is no longer in its original or upright position, or which has deteriorated due to lack of maintenance") and the "otherwise detrimental" limb.
- The second paragraph says "The list also includes", so readers take the list as complete.
- Old: `- keeping, disposing or scattering junk, trash, litter or debris, or abandoned, discarded or unusable objects or equipment such as furniture, appliances or mechanical components, on or over the property (7-1-50(8)(b));`
- New: `- keeping, disposing or scattering junk, trash, litter or debris, abandoned, discarded or unusable objects or equipment such as furniture, appliances or mechanical components, or any device, decoration, design or improvement that is unsightly because of its condition or inappropriate location, is no longer in its original or upright position, or has deteriorated for lack of maintenance, on or over the property (7-1-50(8)(b));`
- Old: `disrepair that diminishes the value of surrounding property;`
- New: `a defect or condition of disrepair that diminishes the value of surrounding property or is otherwise detrimental to it;`
- Question 4 answer: keep the list whole. 7-1-50 is a definition, and a landlord can't tell which items are "rental-relevant" (the device, pool, fence and exterior items all reach a rented home). Every other item, (1) to (8)(k), checks against pdf pages 77-78; (e) and (h) to (j) are pointed to the yard row.

**M6. Nuisance row: 16-3-10(1) and (3) shortened.**
- (1)'s closed list also has "refuse of any kind, remnants of wood, metal or plastic" and "whether or not the same could be put to any reasonable use".
- (3) adds "as approved by the building permit and Site Improvement Plan (SIP), if applicable".
- Old: `junk, trash, rubbish, refuse, discarded materials, inoperative vehicles or dismantled machinery, unless`
- New: `junk, trash, rubbish, refuse of any kind, remnants of wood, metal or plastic, discarded materials, inoperative vehicles or dismantled machinery, whether or not they could be put to any reasonable use, unless`
- Old: `swimming pools and pool barriers kept in a safe condition;`
- New: `swimming pools and pool barriers kept in a safe condition, as approved by the building permit and any Site Improvement Plan;`
- Upheld: 16-3-10(4)'s "The landowner is responsible for the repair" and the fence-duty sentence. 16-3-10 "apply to all properties in the City" (pdf page 80).

**M7. Fire row: the fireworks definition is the city's gloss, credited to the statute.**
- "but don't leave the ground" is the city page's wording. 24-33.5-2001(11) (read in the saved title 24) lists devices "designed to produce audible or visual effects by combustion", within composition limits, and (11)(b) excludes "aerial devices or audible ground devices, including ... firecrackers".
- The notes say the statute wasn't read.
- Old: `Fireworks. Only permissible fireworks as defined by state law (small devices that produce an audible or visual effect but don't leave the ground, such as fountains, ground spinners and sparklers) are allowed in the city, and no personal fireworks are allowed when fire restrictions are in place (City of Lone Tree, Fireworks in Lone Tree City Limits page; C.R.S. 24-33.5-2001(11)).`
- New: `Fireworks. Only permissible fireworks as defined by state law are allowed in the city, and no personal fireworks are allowed when fire restrictions are in place (City of Lone Tree, Fireworks in Lone Tree City Limits page). State law defines them as small devices designed to produce audible or visual effects by combustion, such as fountains, wheels, ground spinners, illuminating torches and sparklers within set limits, and excludes aerial devices and audible ground devices such as firecrackers (C.R.S. 24-33.5-2001(11)); the city's page describes them as devices that don't leave the ground.`
- The script also fixes the notes and adds a READ line for the statute.

**M8. Fire row: the two penalties. Answers question 2.**
- As drafted, a reader gets $2,650 and $499 with no way to place them. The code's own words settle the relation: 1-4-20(a) applies "for which a different penalty is not specifically provided", and (c) specifically makes 10-4-100 (Fireworks) a $499 petty offense.
- This doesn't decide which section a fire-restriction charge is brought under (chapter 7, article V is unread), so the page's statement stays.
- Old: `The code itself lists section 10-4-100, Fireworks, among petty offenses with a fine of no more than $499 (Lone Tree Municipal Code section 1-4-20(c), as Ordinance 26-02, adopted April 21, 2026, prints it).`
- New: `The code itself makes a violation of its fireworks section (10-4-100) a petty offense with a fine of no more than $499; the $2,650 and one-year figures are the code's general penalty, for violations it gives no different penalty (Lone Tree Municipal Code section 1-4-20(a), (c), as Ordinance 26-02, adopted April 21, 2026, prints it).`
- Upheld: both stage lists against the page, word for word in substance. Stage 2's allowed list rightly has no tiki torches and no permitted-fire item, matching the page. The 2026 dates and the open burning sentence are also upheld.

**M9. Wildfire row: the nonconforming-structure rule left out.**
- Adopted 26-02, Article 6, sections 5 and 6, makes reconstruction of a nonconforming use (16-20-20(5)) and alteration, restoration, and "repair or maintenance" of nonconforming structures in the district (16-20-30(a)(1), (2), (4)) "comply with the applicable processes and standards identified in Chapter 19". Ordinary repair of an older rental can bring in the code, which a landlord needs to know.
- The notes list it as "not stated".
- Added after the "Exempt work" bullet: `- **Older structures.** Where a structure or use doesn't conform to the zoning code, rebuilding or restoring it after damage, altering it, and repairing or maintaining it in the district must comply with chapter 19's processes and standards (sections 16-20-20(5), 16-20-30(a)(1), (2), (4), as amended by Ordinance 26-02).`
- The 26-02 citation line now names 16-20-20(5) and 16-20-30(a).
- Upheld: 19-1-10 to 19-1-30, 504.1, the WUI footnote ("Wildfire" in the adopted text), 16-2-120(c)(4) "regardless of height", 16-2-125, and 16-3-10(5) "to prevent safety hazards" (adopted wording; the printout differs). Also upheld: the city page's six improvements and four exemptions, and the fence cautious course.

**M10. ADU row: Resolution 25-50 called adopted; HB24-1007 unexplained.**
- The only sources are the September 2, 2025 agenda (item 9.1) and an unsigned attachment. The September 16 agenda lists the minutes, which weren't saved. "adopted September 2, 2025" and "found" go beyond the sources.
- As drafted, "HB24-1007 and HB24-1152 (the accessory dwelling unit law)" can read as two ADU laws. HB24-1007 is the occupancy-limits law (C.R.S. 29-20-111, source note "HB 24-1007").
- Old: `In Resolution 25-50, adopted September 2, 2025, the City Council found that the state's "Strategic Growth Laws", which the resolution lists as including HB24-1007 and HB24-1152 (the accessory dwelling unit law), "encroach on the City's home rule authority to determine land use and zoning policies best suited for the City", and supported other home rule cities' lawsuit`
- New: `In Resolution 25-50, on its September 2, 2025 agenda for adoption, the City Council finds that the state's "Strategic Growth Laws", which the resolution lists as including HB24-1007 (local occupancy limits) and HB24-1152 (the accessory dwelling unit law), "encroach on the City's home rule authority to determine land use and zoning policies best suited for the City", and supports other home rule cities' lawsuit`

**M11. ADU row: unsourced sentence.**
- "The city's own accessory dwelling unit rules are in its zoning code (chapter 16 ...)" has no source. Nothing in the corpus mentions city ADU rules except Resolution 25-50's recital: "experiencing significant growth in the supply of ... accessory dwelling units (ADU's)".
- Old: `The city's own accessory dwelling unit rules are in its zoning code (chapter 16 of the Lone Tree Municipal Code).`
- New: `The resolution also notes growth in accessory dwelling units in the city.`
- With M12, "So the city's rules for an accessory dwelling unit" becomes "So any city rule for an accessory dwelling unit".

**M12. ADU row: the home rule question. Answers the brief's ADU question.**
- Two lines of title 29 bear directly on it and were missing: the act declares ADUs "a matter of mixed statewide and local concern" (29-35-401(1)(b)), and "Municipality" means "a home rule or statutory city or town" (402(16)).
- "For the courts" stays right: the city formally disputes the act, and a legislative declaration of concern doesn't bind the courts. This is a constitutional question only a court settles.
- Golden's and Thornton's VERIFIED rows say the state law controls. The difference here is the city's stated refusal (Home Rule page: "will not apply those laws where they conflict"), which Golden's and Thornton's rows don't record for those cities, so the two treatments are consistent.
- The cautious course answers the question: get the city's written approval of the unit and its written position on owner occupancy, and don't rent an unapproved unit.
- Inserted before "So any city rule": `The state law declares accessory dwelling units a matter of mixed statewide and local concern and defines a municipality to include a home rule city (C.R.S. 29-35-401(1)(b), 402(16)).`
- The C.R.S. citation line now names 401(1)(b), 402(16) and 29-20-111.
- Not stated, correctly: 26-06's November 3, 2026 charter question (no result in the corpus; recheck next pass).

**M13. Citation lines.**
- (a) Five lines say "§ 1-4-20(a), as amended by Ordinance 26-02". 26-02 doesn't amend 1-4-20: its penalty article (the second "Article 6", "Penalty for Article 4") prints it. Changed to "§ 1-4-20(a), (c), as printed in Ordinance 26-02 (adopted April 21, 2026), its penalty article".
- (b) The ADU history line, and the ADU notes, say "about 8,000 residents when the police department started". Neither the text nor the HTML of the City History page has that. The page says "approximately 15,000 residents" today, which supports "far more than 1,000" better. Fixed in both.

**M14. Notes: agenda count (all 9 rows; also the log).**
- The notes say "the 25 City Council regular-meeting agendas"; the log says 27. The corpus has 27 agendas: 26 City Council regular meetings (September 2, 2025 to December 1, 2026) and one Planning Commission meeting (agenda-217, November 24, 2026).
- The notes are corrected to 26. The log's "27 City Council regular-meeting agendas" is for the drafter to fix; this checker doesn't edit logs.

## Observations (no edit)
- **Currency.** No regular-meeting agenda is saved for October 7, 2025, or for March 17, July 7, August 4 and October 20, 2026. The ordinance numbers are still continuous (25-03 to 25-07, 26-01 to 26-09), each with its readings on saved agendas, so no ordinance through December 1, 2026 is missed. Rows that rest on the code printouts are current through Supp. No. 20, Update 2, plus adopted 26-02. The printouts carry 26-02's changes, including (8)(k) "Wildland", so they're staff working copies; the rows rightly prefer the adopted text where they differ.
- **Fines and the court.** Every fine stated is within 13-10-113(1) for a court of record. The city's 1-4-20(a) "one (1) year" exceeds the state's 364 days, and the rows state both.
- **Background lines.** The fire row has a 26-05 citation line, but its body (like the wildfire row's) doesn't mention 26-05. This is harmless (the limit only narrows) and left as background.
- **Undated lines.** The trash row's 38-12-505 line and the ADU row's C.R.S. line (before M12) carry no read date. 505(1)(b)(IX) checks.
- **License renewal.** The application says the combined license renews "in even number years"; the tax page says it expires December 31 of odd years. The row states the page's version and attributes it to the page.
- **Snow.** Upheld: the detached-home duty is stated from the Snow and Ice page only, with no code section claimed. 16-3-20(6) covers commercial, multi-family and single-family attached homes (the "adjoining property owner or managing entity"). The Lafayette snow-clause paragraph matches `snow-removal`.
- **Trash.** Upheld: page figures, the bear tip attributed to the police department, and 16-3-20(8) whole in substance.

## Flags
- **STR "primary residence" and `edu-no-single-family-zone-lease-limit-rule-co` (question 1): no flag, agreed.** The flagged sentence states silence ("No Colorado statute ... makes your right to let conditional on living on the lot yourself"). Lone Tree's definition makes no ordinary letting conditional on owner occupancy: the ban on new STRs applies whoever lives there, and the state row itself allows a residence showing for an STR license. This is the same result as Lafayette M6 and Boulder County round 1.
- **ADU and occupancy.** No flag now, agreed. Recheck when chapter 16 (ADU rules, family definition) is read. Note that the city lists HB24-1007 (29-20-111, occupancy limits) among the laws it says it won't apply where they conflict. 29-20-111(3) is a prohibition, so it can't be flagged, but a future occupancy row should state the conflict as the ADU row does.
- **Recycling.** No flag, agreed. The city provides the service itself, and 16-3-20(8) sets enclosure and lid duties, not a landlord recycling duty.

## Parents and topic keys
- `no-sublet-assign` / `sublet-assign` is the right parent for the STR row: 38 STR rows across the Colorado units use the same pair, and its clause bars "any short-term rental program such as Airbnb, VRBO". The row's "The library's subletting clause already bars short-term rental programs" is accurate.
- The other parent and key pairs match the other units (rent-tax, nuisance, landscaping-irrigation, snow-removal, recycling-notice, fire-safety-grilling, fire-code-standard, accessory-dwelling-unit).

## The drafter's questions
1. No flag on "primary residence": agreed (Flags).
2. The two penalties: not quite clear. M8 adds the code's own relation without deciding the charge.
3. "Renting out a home on an ordinary long-term lease may count as operating a business for this rule": clear of research wording, and "hold the $10 business license" answers it. The page's "All businesses ..." and the application's LEASING COMPANY and REAL ESTATE support it as a cautious course; the license is one-time, with no renewal. Upheld.
4. Keep the nuisance list whole (M5), with the missing (8)(b) item restored.
5. Don't rely on 26-04 or 26-05 as adopted. M1 swaps to the court page; M2 rewrites the 26-05 sentence.

## Which rows can be VERIFIED after these fixes
- **Can close after round 2 and the rule 80 reads**, on adopted, printed or city-stated text: `edu-lodging-tax-lone-tree` (rates from the city's own statements, as in Lafayette M7), `edu-nuisance-property-lone-tree`, `edu-yards-landscaping-lone-tree`, `edu-trash-lone-tree`, `edu-wildfire-code-lone-tree`, `edu-accessory-dwelling-lone-tree` (states no city code rule).
- **Should wait for Municode or CivicWeb (needs-taylor item 46):**
  - `edu-short-term-rental-lone-tree`: its operating rules are the city page's summary of the unread Ordinances 23-01 and 23-02. Rule 12 applies, as Lafayette M5 held.
  - `edu-sidewalk-snow-lone-tree`: the detached-home duty is page-only, as Parker's snow row was held.
  - `edu-fire-restrictions-lone-tree`: the stage lists are the page's summary of chapter 7, article V, and 10-4-100 is unread.
- None depends on 26-04, 26-05 or 26-06 any longer.

## Rule 80: passages last edited (read against the source at sync)
- STR: the "Your tenant can't host" bullet (tax page; STR page); the court page cite; the 80134 clause.
- Lodging: the "turns on the city's tax code" sentence; the 80134 clause.
- Nuisance: the (8)(b) bullet and the "a defect or condition of disrepair" item (pdf page 77); 16-3-10(1) and (3) (pdf page 80); the court cite; the 26-05 sentence (att-ord-26-05-2nd.html).
- Yards, snow, trash: the court cite; the 26-05 sentence.
- Fire: the Fireworks paragraph (title 24, (11)); the petty-offense sentence (26-02, 1-4-20(a), (c)); the court cite.
- Wildfire: the "Older structures" bullet (26-02 Article 6, sections 5 and 6); the court cite.
- ADU: the Resolution 25-50 sentence; "The resolution also notes growth ..." (recital); the 401(1)(b) and 402(16) sentence; "So any city rule".
- Citation lines: the five 1-4-20 lines, the ADU C.R.S. and history lines, the wildfire 26-02 line, and the 9 added lines (7 court page, the STR tax page, the fire 24-33.5-2001(11)).

## Apply script
`python3 -I /tmp/claude-1000/s/073765674145/scratchpad/lt1/tools/apply-lone-tree-r1.py [--dry-run] [--root REPO]`
- Works against the live files by default (REPO = `/home/tsteinbaugh/property-manager-landlord-app`).
- Finds rows by id and citation lines by clause id plus a unique substring. Edits only bodyText and notes and the named lines, and inserts added lines after each row's last line. LF and CRLF are kept.
- Refuses, with nothing written, if any old text isn't found exactly once, an added line already exists, a citation record isn't 10 fields, or an argument isn't recognized. Status and last_checked are untouched.
- Dry run against the live files: "clauses: 18 fields changed on 9 rows (44 edits); citations: 8 lines edited, 9 lines added; 2646 records".
