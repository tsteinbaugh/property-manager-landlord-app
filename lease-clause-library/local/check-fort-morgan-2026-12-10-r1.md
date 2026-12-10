# [Local law] Fort Morgan city (GEOID 0827810, Morgan County, home rule): independent check, round 1 (2026-12-10)

Checker: a fresh Claude Code agent, read-only on the repo apart from this report.

What I read:
- The saved corpus (`~/local-corpus-build/CO/fort-morgan/`: `raw/`, `txt/`, `derived/ocr/`, `SOURCES.txt`, `MANIFEST.sha256`, `derived/deleted-large-files.sha256`).
- Ordinances No. 1281 (11 pages), No. 1320 (6) and No. 1331 (3) on their page images, struck and underlined text included.
- Ordinance No. 1337 read whole (16 pages) on its page images. The drafter read only its title and pages 1 to 3.
- The saved 2026 C.R.S., read whole where the rows rest on them: 13-10-103, 13-10-113, 31-15-401(1), 38-12-103(1), 38-12-503 (1) to (4), and 12-115-116 and 12-155-118 (2), (4), (6).
- The decision log's "Fort Morgan city: drafting (2026-12-10)" section, the parent rows and the rows the reused wording came from.

Nothing was fetched from the web. Page images were rendered to scratch and deleted. Status and last_checked are not touched.

## Counts
- **Rows checked:** 9, all `-fort-morgan`.
  - Every row is LANDLORD_EDUCATION, NEEDS_REVIEW and inactive, with relation ADDS, jurisdiction 0827810 and 20 fields.
  - The clauses file is LF only.
- **Citation lines checked:** 69 (60 READ, 9 LEAD). All have 10 fields, CRLF, NEEDS_REVIEW and 2026-12-10.
- **Findings:** **3 serious, 12 minor.**
- **Fixes:** 32 field edits in 9 rows (bodies and notes; no title changed), 1 citation-line edit and 6 inserted citation lines.
  - Script: `/tmp/claude-1000/s/073765674145/scratchpad/fm1/tools/apply-fort-morgan-r1.py`.
  - It was tested on a scratch copy of the two CSV files, with `places-CO.csv`, `topics-CO.csv` and `subjects-CO.csv` alongside. There `check-local.py` gave OK, the 9 rows were the only records changed, the citation file stayed CRLF with 6 lines added, and a second run refused.
  - A dry run against the live files applies cleanly.
- **Hashes:**
  - All 187 `raw/` files match `SOURCES.txt`.
  - All 448 `MANIFEST.sha256` lines pass, including the line for `derived/deleted-large-files.sha256` itself.
  - None of the 44 deleted files is still present, and each has its fetch-log lines and a `txt/` copy.
  - The deleted files' hashes can't be checked against `SOURCES.txt`, because SOURCES was rewritten without their lines and now lists only the 187 kept files. Their only record is the deleted-files list, which MANIFEST protects (minor M12).
- **Quotes:** `fm1/tools/qc.py` (`python3 -I`) pairs quotation marks in order and compares lowercase alphanumerics against `txt/`, `derived/ocr/` and C.R.S. titles 12, 13, 31 and 38.
  - Before the fixes: 80 double-quoted passages of 12 or more characters, 80 found.
  - After the fixes (scratch copy): 81 passages, 81 found.
  - A first pass that paired quotes with a regex reported 14 misses. All were artifacts of short quotes such as "A," "B" or "C", not real misses.
- **Planted near-miss negatives:** 12 were tested. Of these, 10 were absent:
  - "three hundred thirty five pounds"
  - "first offense $250"
  - "not later than 9:00 p.m."
  - "shut off on the 25th"
  - "$20.00 per service"
  - "within forty-eight hours" (this hits only the C.R.S.)
  - and four others.

  The other two hit only files no row cites for that point: "eight (8) inches" (the sidewalk program) and "forty-eight (48) hours" (dc-9236). True positives: "six (6) inches in height" in Nos. 1281 and 1320, and "must both own and reside" on the Building Department pages.
- **Figures read against the source:** all match unless a finding below says otherwise.
  - **Weeds:** six inches; 24 hours or ten days.
  - **Abatement fees:** $200, $500, $1,000.
  - **Sidewalks:** 24 hours; 10 percent; thirty days; three and thirty days.
  - **Trash:** 4:00 p.m., 6:00 a.m., 8:00 p.m.; three and four feet; 45 degrees; 335 pounds; Tuesday and Friday; handout dated December 4, 2025.
  - **Pets:** four months; 30 days; January 1; July 1 half fee; $15, $30, $15, $5.
  - **Utilities:**
    - $25 per service;
    - 6 bills;
    - the 10th, 15th, 16th and 26th;
    - $15, $50, $50 and $100 after 4 PM.
  - **Contractors:** $50, $37.50, $25, $12.50; December 31; $40 gas appliance; $150 or 25 percent, $75, $50.
  - **Penalty paragraph:** $2,650 and 364 days.
- **Ordinance status and dates:** amendment status was read on the page images. No. 1320's new 6-1-100, 6-1-170, 6-2-30 and 6-2-40 are underlined and the 2023 text is struck. In No. 1281's 11-1-10 and 11-1-40, "Chief of Police" is underlined in place of "City Manager".
  - **No. 1281:** first reading May 2, 2023, adopted May 16, 2023.
  - **No. 1320:** first reading October 21, 2025, adopted November 4, 2025.
  - **No. 1331:** first reading February 3, 2026, adopted February 17, 2026.
  - **No. 1337:** adopted June 16, 2026.

  All four are signed and certified on their last pages.
- **Penalty paragraph and its sources:**
  - 13-10-113(1)(a) and (b) are the $2,650 fine, adjusted each January 1, and 364 days. (1.5) covers a court not of record, and 13-10-103 lists only (1.5), not (1), among the limits a home rule city can't supersede.
  - Home rule: the recitals of No. 1320 (the quote, verbatim on the image), No. 1281 ("a Colorado home rule municipality"), No. 1331 and No. 1337, and the In Brief page ("a home-rule municipality").
  - Court of record: the Municipal Court Authority page ("Fort Morgan Municipal Court is a court of record"), quoted with attribution.
  - The wording matches the one VERIFIED use (`edu-secondary-unit-steamboat-springs`) and the Evans and Sterling form.
- **31-15-401(1)(c):** the sentence matches the statute and the VERIFIED Brighton and Montrose wording.
- **Parents:** all 9 exist and are VERIFIED, active, tagged CO, with matching topic keys.
- **ADDS only:** no row contradicts a state sentence that states silence. No recycling rule exists anywhere in the corpus (only Christmas-tree recycling, recycling trailers in the minutes and the Spring Cleanup's electronics line), so no flag is needed on `edu-no-recycling-notice-rule-co`.
- **Reused wording:**
  - The habitability paragraph is byte for byte as in `edu-property-maintenance-code-alamosa`, which is in review; the notes say so. I read it against 38-12-503 whole (below).
  - The electrical and plumbing paragraph and the 38-12-503(6) entry paragraph match `edu-contractor-license-evans` (VERIFIED).
  - The snow clause sentences are VERIFIED in Frederick, Boulder and ten other places. The notes call `edu-sidewalk-snow-evans` "the VERIFIED Frederick and Boulder wording". Evans itself is NEEDS_REVIEW, but the sentences copied are the VERIFIED ones, so this is accurate.
  - The utility deposit and transfer sentences match `edu-utility-billing-montrose` (VERIFIED).

## Serious findings
**S1. Building maintenance: "the city's published standards for the inside of an occupied rental are the ones above and in the building codes for work that needs a permit" is wider than the source, and No. 1337, read whole, contradicts it.**
- Section 21-2-10, as No. 1337 amends it (page 2), adopts the 2024 IBC "for regulating and governing the conditions and maintenance of all property, buildings and structures; by providing the standards for supplied utilities and facilities and other physical things and conditions essential to ensure that structures are safe, sanitary and fit for occupation and use; and the condemnation of buildings and structures unfit for human occupancy and use".
- Section 21-7-10 (page 8) adopts the 2024 IFC for, among other things, "conditions hazardous to life or property in the occupancy of buildings and premises".
- No. 1337 also adopts the 2024 IEBC (21-9-10). Its amendment 21-9-20(c) exempts one- and two-family dwellings and townhouses from IEBC 1502.
- So the city's codes are not limited to exterior standards and permit work. The sentence was an "only" that the source doesn't support. The narrow statement before it ("Neither the page nor the ordinance's title names a property maintenance code") was true, but the conclusion drawn from it was not.
- Also, "These are exterior standards" covered both bullets, but 6-1-130 (defective buildings) isn't limited to the outside.
- Smaller point in the same paragraph: 21-11-10 says the 2024 IECC "will be fully enforced July 01, 2026", while the page says the 2018 code is enforced during a phase-in. The phase-in is now attributed to the page.
- **Fix:** replace the paragraph. It now narrows the exterior sentence to 6-1-140, keeps the list of adopted codes, says neither source names a property maintenance code, paraphrases 21-2-10 and 21-7-10, and ends "So the city's codes can reach the inside of an occupied rental too, not only work that needs a permit."
  - The paraphrase quotes nothing, because the corpus has no OCR text of No. 1337 to quote-check against.
  - Notes and citation line 3827 now record the whole read.

**S2. Four rows (weeds, nuisances, vehicles, building maintenance): the home rule sentence says the notice to abate goes to "the owner and the occupant", dropping 6-2-30(a)'s alternative.**
- The ordinance (No. 1320, underlined text, page 4) sends the notice "to the owner and the occupant of the private property where the public nuisance exists or to the person causing, permitting or maintaining such nuisance".
- The written abatement notice in the next paragraph goes to "the owner, occupant, or person causing or maintaining the nuisance".
- So the notice may reach only the tenant who caused the nuisance. The paragraph turns on whether you and the tenant are both notified (31-15-401(1)(c)), and in its stricter case you get no notice at all. Each day a violation continues becomes a separate offense once notice has been given under Article 2 (6-1-170(b)), whoever received it.
- The same rows' notice paragraph states the "or" correctly. Only the home rule sentence drops it.
- The cautious course (act at once; ask the tenant to pass on any notice) already holds in the stricter case.
- **Fix:** add "or to the person causing, permitting or maintaining the nuisance ..., so it may reach only your tenant". The rest is unchanged.

**S3. Code currency: the 2027 Schedule of Fees was missed. It changes Building Department fees from January 1, 2027.**
- The November 3, 2026 minutes (`txt/min_11032026-498.txt`, lines 95 to 101) record that the council adopted the 2027 Schedule of Fees. They say "the only changes in the Building Department" and that the fees "would not go into effect until Jan. 1".
- The drafting log calls the 2026 schedule "current". The 2026 Resolutions page (`Archive.aspx?AMID=261`) and the 2027 schedule were not fetched.
- **Contractor row:** its registration fees, permit fees and fines are Building Department lines and may change in three weeks.
- **Nuisance abatement fees** ($200, $500, $1,000): they also appear on the Building Department Fees & Fine Schedule (`dc-6377`, lines 232 to 238), so they may change too. They are quoted in the weeds, nuisance, vehicle, building maintenance and snow rows.
- **Fix:**
  - The five rows with abatement fees and the contractor row now say the council adopted a 2027 Schedule of Fees on November 3, 2026, effective January 1, 2027, with changes to Building Department fees, so check the current figures.
  - One citation line (the November 3 minutes) is added to each of those six rows.
  - The figures themselves stay as the 2026 schedule states them.
- **Next pass:** fetch the 2027 schedule and the 2026 Resolutions page, then restate the figures. This is a recheck, not a question for anyone.

## Minor findings
- **M1. Weeds:** the body says the Weeds page and the FAQ "Both cite the code's older numbering". Only the Weeds page cites a section (6-1-20). The FAQ answer cites none and links to the Weeds page (`raw/faq.html`, question 94).
  - "Older numbering" is also an inference. Since No. 1281 (2023), 6-1-20 defines a public nuisance.
  - **Fix:** the body now says exactly that, and the weeds notes are corrected the same way.
- **M2. Vehicles:** the lease advice says a vehicle that doesn't run or isn't registered "can't be stored outside", which drops 6-1-150(a)'s exception for one "evidencing signs of an intent to repair". **Fix:** name the exception and keep the cautious lease rule.
- **M3. Snow, obstructions (11-1-10(c)):**
  - The row's "An obstruction the owner places or installs" narrows the rule. The section reaches any obstruction "so placed or installed upon the sidewalk" and makes the owner of the adjacent premises remove it.
  - The row also dropped the revocable permit exception.
  - **Fix:** restate both.
- **M4. Snow, sidewalk program:** the reimbursement limit (125 lineal feet or 500 square feet per location a year, whichever is less) and the approval-before-work condition were dropped. **Fix:** stated, and the notes' "not stated" changed to match.
- **M5. Trash, 6-1-160:**
  - The row dropped the exception "unless the dumpster is owned, leased or under the control of the City", plus "trash container stands" and "by a trash hauler".
  - Without that exception, the city's own alley dumpsters, and the handout's night-before placement, would read as violations.
  - **Fix:** restated whole.
- **M6. Pets:**
  - The lease advice ("licensed ... within 30 days of moving in") dropped 7-4-10(a)'s age limit (over four months) and the acquisition date ("whichever occurs last").
  - "The pages read ... chapter 7 and the land use code would" is research wording plus a guess.
  - **Fix:** the advice follows 7-4-10(a), and the second sentence now reads "The city's pages give no limit on how many pets a home may keep."
- **M7. Utilities, billing attribution:** the mailing date (the last working day) is the FAQ's, not the Customer Information sheet's. **Fix:** credited to "FAQ and Customer Information sheet".
- **M8. Utilities, the renters question:** "the 'leave utilities turned on between renters' answer decides whether service stays on" goes beyond the form, which only asks the question. **Fix:** "answer the ... question".
- **M9. Utilities, deposit:** the fee schedule's parenthetical on when the $25 deposit applies ("Opening a new account or been shut off several times in a row") was dropped. **Fix:** stated.
- **M10. Contractor fine:** "The FAQ's older answer" calls the FAQ older, but nothing dates it. **Fix:** "The city's undated FAQ gives ...".
- **M11. Pet notes:** they cite No. 1328 (read on its definitions page), but `derived/deleted-large-files.sha256` marks its file "not used by any row". The same applies to the two deleted Water Conservation Plan copies, while every row's notes cite "the 2008 Water Conservation Plan" for the Charter. A third copy (`raw/pg-524-...`) is kept, so the claim stands.
  - **Fix:** recorded in the pet notes. The corpus file is left alone.
- **M12. Hash record:** the deleted files' hashes appear only in `derived/deleted-large-files.sha256`. `SOURCES.txt` no longer lists them, so they can't be cross-checked as in other places, where SOURCES kept those lines.
  - The list is itself hashed in MANIFEST, which passes.
  - **For the drafter's tools:** keep deleted files' SOURCES lines in future builds. No row change.

## Not changed (checked and right)
- **Weeds:**
  - 6-1-100 is paraphrased whole from No. 1320's underlined text: the six kinds of vegetation, presumptions A and B, the right-of-way rule C and exception D.
  - The noxious weed definition (6-1-10, "as amended").
  - The notice paragraph: 6-2-30(a) to (c) as amended. The (b) and (c) labels stand and only the old text after them is struck.
  - 6-2-40 as amended (cost charged; deemed consent).
  - 6-2-50 and 6-2-60 as enacted in 2023.
  - 6-1-170(b) as amended.
  - The fee schedule's "properly notified" condition.
  - "may allow ten days" for "may require abatement within ten (10) days instead of twenty-four" reads the same.
- **Nuisances:**
  - 6-1-30(a) as amended.
  - 6-1-40 and the junk definition, quoted whole.
  - 6-1-70(a) to (c), 6-1-80(a), 6-1-90 and 6-1-120.
  - The refuse definition, with "among much else" kept.
  - The Nuisance page's advice, attributed to the page. ("Or at the curb" is the page's, for those without dumpsters; it is advice and attributed.)
- **Vehicles:**
  - 6-1-150(a) and (b) and the inoperable-vehicle definition, quoted whole.
  - The Abandoned Vehicles page's signs, all five.
  - The parking clause sentence, VERIFIED wording.
- **Building maintenance:**
  - 6-1-140 is paraphrased whole.
  - 6-1-130's list is paraphrased with its closing "and", as printed (see question 3).
  - The habitability paragraph, read against 38-12-503 whole:
    - The 24 and 72 hours ((2)(b)(I)).
    - Written notice from a governmental entity ((3)(e)(I)).
    - The comparable unit or hotel room within 24 hours of the tenant's request ((4)(a)(II)). That subsection also reaches a 38-12-505(4)(l) condition, which isn't stated, but nothing in a city nuisance notice turns on it.
    - The 7 and 14 calendar days, the rebuttal reasons, continuing and finishing ((2)(b)(II), (III)).
    - Accurate.
    - "And by the time the notice gives" is advice, not a statute claim, and reads as one.
- **Snow:**
  - The FAQ's duty, quoted and attributed.
  - 11-1-40(c) and (d) as amended, read on the page image.
  - "Due within thirty days after the city mails the owner notice" (the Chief of Police mails it, and payment goes "to the City"; "Manager" is struck).
  - The sidewalk repair duty, as the program names the sections.
- **Trash:**
  - 15-1-60(b)2.a to h as the dated handout prints them, the "two (3) feet" choice, and the handout's own "Violations" paragraph, attributed.
  - The FAQ's dumpster rule, attributed.
- **Pets:**
  - 7-4-10(a) quoted whole, and (b) to (e) and (g) paraphrased. On the image: the Police Department replaces the Humane Society, and in (g) the half-fee discretion belongs to "The City or the Fort Morgan Animal Shelter".
  - The page's 7-2-20 and 7-2-410, attributed.
  - The FAQ's at-large and vicious-dog answers, attributed, with the at-large answer's cut-off noted.
- **Utilities:**
  - The In Brief quote.
  - The application's questions, certification, tenant release, 18-or-older and no electronic signatures (all verbatim).
  - The Home Owners Statement, the Property Disclosure form's "may be lienable", and the shut-off quote.
  - The FAQ's move-out answer.
  - 38-12-103(1)(b)(II) read whole: "only for ... (II) Nonpayment of utility charges", with the (3.5)(a)(IV) exception not relevant here.
- **Contractors:**
  - Registration page: the sentence quoted, the eight classes and Class 6's limit.
  - FAQ: register and submit for permits before work; at least one inspection.
  - Gas appliance permits and the $40 fee.
  - Building page: electrical permits from the State, for homeowners "who must both own and reside".
  - Fee schedule: quarterly fees, December 31 expiry and fines. These match `dc-6377`, which also cites 21-12-20 and 21-1-90.
  - The state paragraph: 12-115-116(2) and (4) and 12-155-118(2) and (6)(a) read again, matching.
- **Penalty paragraph (8 rows):** right, as above. The utility row has none and says why in its notes.
- **Titles:** none is wider than its body.
  - The weeds title's "a 24-Hour Notice to Abate" is the abatement notice's own period. The body gives the ten-day alternative.
  - The building title's "No Dilapidated Buildings" tracks 6-1-130's heading. The body gives the full, cumulative list.

## The drafter's questions
1. **Weeds, owner or tenant:**
   - The code text (6-1-100 as of 2025) says "any property owner".
   - The Weeds page says owner, tenant or agent, citing 6-1-20. The FAQ says the same without a citation.
   - 6-1-30(a) ("any person ... permit any public nuisance") and 6-2-30's notice to the occupant or person causing it can reach a tenant, but 6-1-100 doesn't put the vegetation duty on one.
   - Putting the duty on the landlord, the person the code names, and having the lease make the tenant mow is right: it holds under every reading.
   - The only fix is M1 (what the FAQ cites).
2. **Notice and "for the courts":**
   - Stating 6-2-30(a)'s notice beside 6-1-170(a)'s "No notice shall be required for summons or complaint" is right. On the image, that sentence is new underlined text in 6-1-170(a), so the summons route needs no prior notice.
   - But the sentence must keep 6-2-30(a)'s "or to the person causing" (S2).
   - "For the courts" stays right. No. 1281's recitals name C.R.S. 31-15-401 as the council's authority for the chapter 6 rewrite (noted in the weeds notes), but that doesn't settle whether (1)(c)'s notice condition binds a home rule city's own ordinance.
   - The cautious course holds in the stricter case: no notice to you at all.
3. **6-1-130's "and" and "names no property maintenance code":**
   - Keeping "and" as printed is right. The row reproduces the list without declaring it cumulative or alternative, and the landlord-facing course doesn't depend on the reading.
   - No. 1337 is now read whole. It names no International Property Maintenance Code, so "Neither ... names a property maintenance code" is accurate.
   - But the conclusion drawn from it was too narrow, because 21-2-10 adopts the IBC for "the conditions and maintenance of all property" and for condemning buildings unfit for occupancy (S1).
4. **Contractors:**
   - **The cautious course for owner work** (a registered contractor, or the Building Department's written answer before doing permit work yourself) is right and holds for the stricter case.
   - The pages are silent on owner registration. The Building Department page mentions "the contractor or homeowner" applying for a building permit (use tax), which suggests homeowners can pull permits, but it doesn't speak to a landlord's rental.
   - On rentals, the state paragraph already covers what state law takes away: the owner's electrical and plumbing licensing exemptions don't cover tenant-occupied property, including a rented unit in an owner-occupied building.
   - **The fine figure:** $150 or 25 percent is right. The 2026 schedule (Resolution No. 2025-10-02, amended March 17, 2026) and the December 31, 2025 Building PDF agree, and the FAQ is undated (M10). These figures may change on January 1, 2027 (S3).
5. **May/must flips and page advice:**
   - No may/must flip found. "May allow ten days" matches "may require"; "must be removed" matches "shall be removed"; the licensing "must" matches "shall".
   - Page and FAQ statements are attributed throughout: Abandoned Vehicles, Nuisance, Weeds, FAQ, Animals and Fowl, and the handout's "Violations".
   - Exceptions and conditions were dropped in M2, M3, M5, M6 and M9.

## Closing test (after this round's fixes)
A row closes only when every rule in it rests on one of these:
- code printed whole in a dated city document;
- the city's own dated ordinance, form, handout or minutes;
- statutes read whole.

| Row | Could close? | What it waits on |
|---|---|---|
| `edu-weeds-fort-morgan` | **Yes** | 6-1-100, Article 2 and 6-1-170 printed whole in Nos. 1281 and 1320. The posted ordinance list shows no later chapter 6 amendment. The Weeds page and FAQ are attributed statements; the duty rests on the code. |
| `edu-nuisances-junk-fort-morgan` | **Yes** | Nos. 1281 and 1320. The Nuisance page advice is attributed. |
| `edu-vehicles-fort-morgan` | **Yes** | No. 1281. The pages are attributed. |
| `edu-building-maintenance-fort-morgan` | **Yes** | Nos. 1281 and 1337, read whole, and 38-12-503 read whole. The habitability paragraph's source row (Alamosa) is in review; this check read it independently against the statute. |
| `edu-trash-rollouts-fort-morgan` | **Yes** | The dated handout (December 4, 2025) prints 15-1-60(b); 6-1-70 and 6-1-160 come from No. 1281. The FAQ's dumpster sentence is attributed and cites no section. |
| `edu-utility-billing-fort-morgan` | **Yes, if** the city's own forms are accepted as dated by their PDF dates | It states no code rule, only the city's forms, the dated fee schedule and the FAQ, each attributed. Otherwise it waits on item 60 (the utility sections on Municode). |
| `edu-sidewalk-snow-fort-morgan` | **No** | The duty itself rests on the undated FAQ; 11-1-40(a) and (b) aren't printed in any dated document. Waits on needs-taylor item 60 (chapter 11 on Municode). |
| `edu-pet-licenses-fort-morgan` | **No** | The license rule rests on No. 1331, but the at-large and rabies sentences rest on the Animals and Fowl page and the undated FAQ (7-2-20, 7-2-410 LEAD). Waits on item 60 (chapter 7). |
| `edu-contractor-registration-fort-morgan` | **No** | Registration rests on a page, with no adopting ordinance or resolution found. 21-12-20 and 21-1-90 are unread, and the 2027 fee schedule hasn't been fetched (S3). Waits on item 60 (chapter 21) and on fetching the 2027 schedule and the 2026 Resolutions page. |

## Rule 80: passages edited in this round (read them against the source after applying)
- **Weeds, nuisances, vehicles, building maintenance:**
  - the home rule sentence ("or to the person causing, permitting or maintaining the nuisance ..., so it may reach only your tenant"), against No. 1320 page 4;
  - the 2027 Schedule of Fees sentence after the abatement fees, against `txt/min_11032026-498.txt` lines 95 to 101.
- **Weeds:** the sentence on what the Weeds page and FAQ cite.
- **Vehicles:** the repair-exception parenthesis, against No. 1281 page 5.
- **Building maintenance:** the replaced paragraph from "Section 6-1-140's standards are for the outside of buildings." to "not only work that needs a permit.", against No. 1337 pages 2, 8, 11 and 13 on the images. It is a paraphrase only; the corpus has no OCR text of No. 1337.
- **Snow:**
  - the sidewalk program sentence's limit, against `dc-824` section 2;
  - the obstruction sentence, against No. 1281 page 9;
  - the 2027 fee sentence.
- **Trash:** the 6-1-160 sentence, against No. 1281 page 5.
- **Pets:** the lease sentence, against No. 1331 7-4-10(a); the number-of-pets sentence.
- **Utilities:** the deposit parenthetical (`dc-7327` line 2753), the "FAQ and Customer Information sheet" attribution, and the renters-question sentence.
- **Contractors:** "The city's undated FAQ gives ..." and the 2027 fee sentence.
- **All 9 rows:** the notes ending ("Check round 1 (2026-12-10): ...").
- **Citation lines:** line 3827 (No. 1337 read whole) and the 6 new lines for the November 3, 2026 minutes.

## Not for this round
The decision log isn't edited by this check (read-only). Its "Code currency" bullet should mention the 2027 Schedule of Fees, and its question-3 lead should say No. 1337 is read whole.

## Script
`python3 -I /tmp/claude-1000/s/073765674145/scratchpad/fm1/tools/apply-fort-morgan-r1.py [--dry-run] [--root REPO_ROOT]`

The script:
- edits only the named fields of the 9 `-fort-morgan` rows (LF) and one named citation line, and inserts 6 lines (CRLF);
- checks that every record round-trips byte for byte before editing;
- refuses if any old text isn't found exactly once, and refuses unrecognized arguments.

Status and last_checked are left alone.
