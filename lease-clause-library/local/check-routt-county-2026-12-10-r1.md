# [Local law] Routt County (08107, unincorporated): independent check, round 1 (2026-12-10)

Checker: a fresh Claude Code agent with no part in the drafting. Read-only on the repo apart from this report; nothing applied. Status and last_checked are left alone.

## Counts
- Rows checked: **14** (every row ending `-routt-county`, found by id). All are LANDLORD_EDUCATION, ADDS, inactive, NEEDS_REVIEW, jurisdiction 08107.
- Citation lines checked: **49** (47 READ, 2 LEAD). Every line has 10 fields, CRLF, jurisdiction 08107 and NEEDS_REVIEW.
- Findings: **3 serious, 9 minor**.
- Rows with no finding: lodging tax, registered offenders, deed-restricted rentals, septic, bear-resistant trash.
- Apply script: `/tmp/claude-1000/s/073765674145/scratchpad/rt1/tools/apply-routt-r1.py`.
  - It makes 23 edits to 16 fields in 9 rows and inserts 1 citation line.
  - It was tested on a scratch copy: `check-local.py: OK`, only the named fields changed, the clauses file is still LF and the citations file still CRLF. A second run refuses, because the old text is no longer found.

## What was read
- `docs/local-law.md`, the decision log section "Routt County: drafting (2026-12-10)", the 14 rows and their 49 citation lines.
- The Alamosa County round 1 to 3 reports, and the VERIFIED county rows used for comparison: the Montezuma and Alamosa household, dog and septic rows; Pitkin's deed-restricted row; Summit's heater row; Jefferson County's ADU and registrant rows; El Paso's registrant row; the Delta septic row; and the RV rows of other counties.
- **Parents**, from a joined copy (`library.py join`; the copy is deleted):
  - All 13 parents exist, are tagged CO, active and VERIFIED, and share each row's topic_key.
  - The one exception is the fire row: its topic is `fire-safety-grilling` under `edu-fire-code-standard-co`, the same pairing as the VERIFIED Alamosa fire row.
- **Hashes:**
  - `sha256sum -c MANIFEST.sha256` passes for every file in the corpus.
  - All 80 `raw/` files match their SHA-256 in `SOURCES.txt`.
  - `fetch-log.tsv` has 81 lines: 80 HTTP 200 and one 404 (View/6884).
  - Department of Revenue files: the xlsx, the DR 1003 transcript and the rate-changes page match `county-lodging-2026-12-02/SOURCES.txt`.
  - Regulation 43's PDF matches the hash in its `SOURCES.txt`.
  - The statutes pass `MANIFEST.sha256`.
- **County sources, read against the saved text:**
  - Ordinance 2024-001, read whole.
  - Unified Development Code (UDC): 2.22.G.2 (the use table key), 2.32, 2.33 to 2.35, 2.43, 2.44, 2.80, 2.97, 3.1 (whole), 3.12, 3.21 (whole), 4.53.B.5, Chapter 5 (5.1, 5.2), 6.1, 6.2, and definitions 46, 47, 51 and 126 in 9.3.
  - The use table, read on the page images at PDF pp. 39 and 40 (Bed and Breakfast, Dwelling Unit Secondary, and the three camping lines; the Bed and Breakfast line also at 250 dpi).
  - Community Housing Guidelines, read whole.
  - Resolution 07-026, read whole, with Appendix A.
  - Ordinance 2026-001: the OCR of pages 1 to 5, and Exhibit A in the text layer.
  - The Fire Restrictions and Open Burning pages.
  - Ordinance 2024-002, read whole.
  - OWTS Regulations, read whole. Appendix A's checkboxes were read on the page images (PDF pp. 9, 10).
  - Regulation 43, sections 43.4.O.2 and 43.14.A.
  - Resolutions 2025-070 and 2025-103, read whole.
  - The Jurisdiction Codes and Rates xlsx (the ROUTT UNINCORPORATED row: 3.9, State 2.9, County 1).
  - Resolution 2024-120: the OCR of every heating amendment, sections 1.D, 2 and 3, and recitals A. Section 1.D was read on the page image (p. 13).
  - The 584 Permitting Process page.
  - The minutes of July 28, 2026, and the agenda list in `agendacenter.html`.
- **State sources, read in the saved 2026 C.R.S.:**
  - 30-28-124 (whole, as amended by HB 26-1239) and 30-28-124.5 (repealed).
  - 30-15-402, including its 2026 source note, and 30-15-102.
  - 18-1.3-503(1.5).
  - 35-5.5-118.5(1) to (3).
  - 30-28-209(1).
  - 29-20-111 (whole).
  - 38-12-301 (whole).
  - 30-11-107.5(1) to (3)(b).
  - 25-10-113(1), (2).
- **Quote check:** every double-quoted passage in the 14 bodies was matched against the corpus with alphanumerics only.
  - All are found except two. The Department's "Routt County CLD (Hayden and Steamboat Springs Omitted)" is found in its rate-changes page. The IPMC purpose clause, whose OCR reads "eccupants", was confirmed on the page image.
  - The drafter's seven planted near-miss negatives correctly fail.

## Serious findings (applied by the script)

**S1. Short-term rental row: the Bed and Breakfast zones are misread.**
- The use table on the page image (p. 39) reads: AF C, MRE S, **C R**, SOR C, SMR C, HT C.
- The notes say "C in AF, SOR, SMR, HT and C". The body says a bed and breakfast needs "a conditional or special use permit in the zones that allow it", which is untrue for the Commercial zone, where it is by right.
- Hatching marks the C zone for site plan review (2.22.G.2.g).
- New body text: `four guest bedrooms, allowed by right, with a site plan review, in the Commercial (C) zone and needing a conditional or special use permit in the other zones that allow it;`
- The citation becomes `(sections 2.22.G.2.g, 2.32.C.1 to C.5; use table)`, and the notes are corrected.
- 2.80 still says short-term rentals need a special or conditional use permit "for a land use expressly authorized by this Code (ex. Bed and Breakfast)". The row quotes that as written, so the tension between a by-right B&B and 2.80 is left visible. No further change.

**S2. Household row: the closing sentence stops at the relationship prong of 29-20-111(3).**
- 29-20-111(3) does two things. It bars limits "based on familial relationship". It also says local governments "retain the authority to implement residential occupancy limits based only on" (a) demonstrated health and safety standards or (b) affordable housing program guidelines.
- A per-bedroom limit is not relationship-based, but it is still an occupancy limit that must rest on (a) or (b). The UDC doesn't say what 3.12.A rests on.
- The sentence "The county's limit counts people per bedroom, not relationships." reads as if the statute had nothing more to say.
- New text: `The county's limit counts people per bedroom, not relationships, but the statute also lets a local government set occupancy limits only on those grounds; the code doesn't say what the limit rests on, so whether it meets that test is for the courts, and the cautious course is to follow it.` This follows the VERIFIED Jefferson County ADU row.
- The notes are updated.

**S3. Dog row: the cautious course doesn't hold for a dangerous or vicious dog.**
- The row's course is "keep dogs under control in any shared areas".
- Under 2(i)(ii), "control" includes a dog merely confined "within the boundaries of the real property of its owner". But 7(b)(i) requires a dangerous or vicious dog to be kept on the premises "in a secure enclosure which has secure sides and a secure base". 7(a)(i) allows it off the premises only "under leash control".
- A lease following the row's course would let a vicious dog loose in a shared yard.
- New text: `keep each dog and cat vaccinated, keep dogs under control in any shared areas, and keep any dangerous or vicious dog in a secure enclosure on the premises and under leash control whenever it is off them.`

## Minor findings (applied by the script)

**M1. Household row: the septic comparison.**
- The septic figure is lower than the zoning limit at every size: 1 bedroom 2 against 4, 2 bedrooms 4 against 6, 3 bedrooms 6 against 8, 4 bedrooms 7 against 10.
- "for a home with four or more bedrooms" implies it isn't lower for smaller homes.
- It becomes `for any number of bedrooms`, which answers the drafter's question 2. The notes' arithmetic is restated.

**M2. Dog row: the provocation defense drops its limit.**
- 7(a)(iii) makes provocation by a person, or an actual or threatened attack by an animal, a defense only "if the actions ... provoke the dog to such an extent that a dog of normal temperament would react viciously". The body said only "provocation is an affirmative defense".
- The limit is restored, as the VERIFIED Alamosa dog row has it.

**M3. Dog row title.**
- "Yearly Rabies Shots" overstates: 4(a) allows every three years for dogs on a veterinarian's recommendation, as the body says.
- The title becomes `Dogs and Cats: Dog Licenses, Rabies Shots, No Dogs at Large, and Barking`.

**M4. Fire row: an item dropped from Stage Two, and the permit point.**
- Stage Two item 3 (chainsaws without a spark arrester, extinguisher and shovel) was missing from the Stage Two list. It is added.
- "a fire protection district's recreational fire permit isn't among the Stage Two exemptions" reads as if no permit could allow a fire pit at Stage Two. Stage Two exemption 1 still covers "a valid written permit which specifically authorizes the prohibited act" from the district chief or the Emergency Operations Manager, subject to note 9.
- New text: `the Stage One exemption for recreational fires at private residences with a district permit isn't repeated, so a fire pit needs a written permit that specifically authorizes it`.
- The title's "Fire Pits Need a District Permit or Are Banned" becomes `Fire Pits Only With a Permit`.
- On the drafter's question 7: the shortened Stage One list ("trash, debris or vegetation") follows "This includes" after "All open fires and campfires", so the ban itself is whole and the shortening drops no exception. No change.

**M5. Weed row: three wording points.**
- II.5 requires the owner to pass on "all notices of inspection and eradication efforts as soon as practicable". The body's "pass on any county notice at once" widens and hardens it. It becomes `pass on notices of inspection and eradication efforts as soon as practicable, as section II.5 requires,`.
- The title's "Pass On County Notices" becomes `Pass On Inspection and Eradication Notices`.
- IV.2 says appeals "must be either hand delivered ... or sent to that office by Certified Mail, within ten (10) days". "must reach" changes when the deadline is met. It becomes `must be hand-delivered to the county weed department, or sent to it by certified mail, within ten days`.

**M6. Camping row: the zones, and the title.**
- 2.22.G.2.f says "A blank cell means the Use is Not Permitted". Private camping is R only in AF, and extended camping M only in AF.
- "allowed by right in the Agriculture and Forestry (AF) zone" doesn't tell a landlord in a residential zone that guest camping isn't permitted there. The new text says `only`, adds `in the AF zone` to extended camping, and cites 2.22.G.2.f.
- The title "Camping Is for the Owner and Non-Paying Guests, Up to 60 Days a Year" fits neither commercial camping nor the 180-day permit. It becomes `Private Camping Is for the Owner and Non-Paying Guests, 60 Days a Year or 180 With a Permit; an RV or Tent Is Never a Dwelling Unit`.

**M7. Secondary unit row title.**
- "One Secondary Unit of Up to 850 or 1,000 Square Feet" says more than the source:
  - 2.43.C allows secondary units (plural, one dwelling per 35 acres) on parcels of 70 acres or more.
  - 2.43.D allows 2,000 square feet in a historic building.
- New title: `A Secondary Unit of Up to 850 or 1,000 Square Feet With a Single-Family Home, With Separate Large-Lot and Historic Rules; No Owner-Occupancy Rule`.

**M8. Property maintenance code and heater rows rest a sentence on unread ICC text.**
- "Those chapters hold the model code's maintenance standards ..." rests on the 2021 IPMC chapter titles, which the citation line marks LEAD (not read). This answers the drafter's question 5: the titles the notes give are the familiar ones, but they aren't in the corpus.
- The resolution's own purpose clause, read on the page image, carries the point: the code is adopted "for the purpose of providing a just, equitable and practicable method to require the repair, vacation, or demolition of buildings or structures which ... endanger ...".
- PMC body, new text: `The resolution adopts what remains only for the purpose it states: acting against a building that is dangerous to the public or to the people living there.`
- Heater body, new text: `The county adopts its property maintenance code only to act against dangerous buildings (see the county's entry on the property maintenance code),`
- The PMC notes are updated. The heater notes' "no flag (... the IPMC's Chapter 6 is deleted)" is left as a notes-only reason.

**M9. Property maintenance code row: a page cited in the body has no citation line.**
- The body cites the "Unincorporated Routt County Permitting Process page". One READ line is inserted after the Resolution 2024-120 line.

## Confirmed without change
- **Short-term rental:**
  - Paragraphs 2 to 5, 6 to 8 and 10 to 12 match.
  - The two definitions are stated as each source words them.
  - Paragraph 11's $1,000 fine is the platform's only.
  - 6.1 and 6.2, including the notice to the owner of record and the occupant, and the ten days.
  - 30-28-124(1), (2)(c) and (3) as amended; 30-28-124.5 repealed August 12, 2026; 30-15-402(1) as amended and (2)(a).
- **Lodging tax:**
  - Section 1's "as included in the definition of sale in C.R.S. § 39-26-102(11)".
  - The start date of January 1, 2026; the ballot's "FOR A SHORT-TERM PERIOD (A PERIOD OF LESS THAN 30 CONSECUTIVE DAYS)"; section 6.
  - Resolution 2025-103's recital of Ballot Issue 1B.
  - The Department's July 1, 2026 list and DR 1003's 6%.
  - 30-11-107.5(1) and (2)(c); 3.9 = 2.9 + 1.
  - The county's own 1072 page swaps the titles of 2025-070 and 2025-103. The row cites them correctly by their own text.
- **Household:**
  - 3.12.A quoted exactly; the Family (a) definition quoted whole.
  - The dwelling-unit summary is fair. Its last sentence, which excludes tents and RVs, is in the camping row.
  - Room-by-room "for the courts", with one lease as the cautious course; consistent with Montezuma and Alamosa.
- **Registered offenders:**
  - 9.3 Family (b) is quoted exactly. "Over 18" and "all other occupants" are kept.
  - The cautious course (any home with more than one adult registrant) covers the stricter reading.
  - The 29-20-111(3) "for the courts" wording matches the VERIFIED Jefferson and El Paso rows. Here the rule turns on relationship, so the relationship prong is the right one.
- **Proposed flag:** it marks the parent's silence clause ("no limit on how many registrants may share a dwelling"). That is a statement of silence, not a requirement, prohibition, deadline or penalty, so it meets the flag rule. It is the same flag as Jefferson County's and Lakewood's. Agreed as a lead for wrap-up.
- **Secondary unit:**
  - 2.43.B.1 to B.5 match, and the use table line was read on the page image: R in AF, HDR, LDR, MR, MRE, SOR, SMR, HT; blank elsewhere.
  - No owner-occupancy term. Phippsburg is the only CDP in the 2020 place file.
- **Deed-restricted rentals:**
  - 2.97.B.3 and B.4 match, and so do 3.21.C, E.2.a and F.2 and 4.53.B.5.
  - Guidelines Part II sections 2 to 5 and 8 match. Each category keeps its own terms: five or four years for retirees, and no income limit or county-employer rule for employee housing.
  - The 38-12-301 paragraph is word for word the VERIFIED Pitkin row and keeps (5), which matches the statute.
  - 38-12-301(4) (no denial of a permit for declining a rent agreement) concerns permit applicants, not a landlord leasing a restricted unit, so its omission is right.
- **Dogs:**
  - Sections 2(i), (y) and (bb), and sections 3 to 9: the licence of $25 or $5 by March 1, the residency of 30 days, the rabies schedule, the barking procedure, cruelty at 70 degrees and 15 minutes, and impound at $35 plus $15 a day.
  - Sections 12 and 13. The Appendix A ranges ($25 to $100 first, $300 to $1,000 maximum) are right.
  - The resolution's $1,000 and 90 days against 30-15-102 and 18-1.3-503(1.5) ($300, ten days), left "for the courts" (the Alamosa wording).
- **Fire:**
  - Sections 1, 2, 6, 7, 8 (quoted exactly) and 9 ($100, $500 and $1,000, within 30-15-402's $1,000).
  - Stage One exemptions 3 and 4 are quoted exactly. The Fire Restrictions page quotes match.
- **Weeds:**
  - Paragraph 3 is quoted exactly: owner and occupant both, the duty as the source puts it.
  - II.1 to II.4, III.2, III.3, III.5, IV.1, V.1, VI.1.c, VI.1.d(2), VI.4 and VI.5 match.
  - 35-5.5-118.5(2) and (3) match the penalty paragraph.
- **Septic:**
  - 1.0.A, 2.0.B and C, 3.0.A, 4.0.A.1 and A.5, 5.0.A.1 (quoted exactly) and A.2, 5.0.H, 6.0.B.1, 8.0.A.1 and C.1 match.
  - Appendix A, on the page images: occupancy is 2 per bedroom for bedrooms 1 to 3 and 1 for each additional; unfinished area at 150 square feet is checked; transfer of title is "Not required".
  - 43.14.A and 43.4.O.2.a are quoted exactly. 25-10-113(1) and (2) match the VERIFIED Delta wording.
- **Trash:**
  - 3.1.A and 3.1.J are quoted exactly.
  - Who has the duty: 3.1.J names no one, and the body says so.
- **Property maintenance code:** Resolution 2024-120 section 1.D ("Chapters 3, 4, 5, 6, 7, 8, and Chapter Appendix A are hereby deleted"), section 3 (effective January 1, 2025) and the signature date of December 10, 2024 all match. 30-28-209(1) as amended matches the penalty paragraph.
- **Heaters:**
  - G2445.2 and IFGC 621.2 are quoted exactly.
  - Every deleted section listed is in the OCR: R1004.4, G2433, G2445.7, G2445.7.1, IMC 903.3, IFGC 603, 621.7 and 621.7.1.
  - R1001.1.2, IMC 902.2.1 and 903.1.1 are as added; only the IRC version carries the Steamboat Springs fireplace-rights exception.
  - Section 2 keeps Resolution 91-032 in force.
- **Local never overrides state:**
  - Every row is ADDS.
  - Each penalty is set against the right state law:
    - zoning rows: 30-28-124;
    - ordinances under part 4: 30-15-402;
    - weeds: 35-5.5-118.5 and 30-15-402;
    - dogs: 30-15-102;
    - building codes: 30-28-209;
    - septic: 25-10-113.
  - No row says a local rule makes a state row untrue.
- **No research or process words** appear in any title or body. "Question for the checkers" appears only in notes.
- **Parent for the camping and RV row:** `edu-no-single-family-zone-lease-limit-rule-co` is the right parent. It is the parent of the VERIFIED RV rows of Alamosa, El Paso, Pueblo, Larimer, Montrose and Fremont Counties and Jefferson County. Alamosa's RV row has the same topic and parent.

## Answers to the drafter's questions
1. **Lodging tax start date and the ballot wording.**
   - The sources conflict, and the row states each as it says. That is right, because the Department collects the tax (section 6), so its July 1, 2026 list is the best published evidence of when collection began. The resolution's January 1, 2026 is the date the voters approved.
   - Whether the ballot's "short-term period" limits a tax levied by section 1's wider words isn't settled by the text. The ballot wording is what the voters approved under article X, section 20, which favours the narrower reading.
   - The row's cautious course (a written lease of at least 30 consecutive days) works on either reading. No change.
2. **Septic comparison:** yes, say it for any home (M1).
3. **Does 3.1.J bind an existing home's trash?** On its text, yes.
   - 3.1.A says the standards "apply to all development and land uses", and a residence is a land use.
   - 6.1.B forbids using land "unless in conformity with this UDC", and 6.1.C makes it unlawful to "use ... any land in violation of any provision".
   - Chapter 5's non-conformities cover uses, structures, lots and site improvements, not an ongoing practice like keeping garbage.
   - The row's wording and penalty paragraph stand.
4. **Heater deletions:** the ICC text isn't in the corpus, so what the deletions leave allowed can't be read. With 621.2 as amended ("Unvented room heaters are not to be installed in dwelling units"), the row's cautious course (none without the building department's written approval) is right. No change.
5. **IPMC chapter titles:** see M8. The point now rests on the resolution's purpose clause.
6. **Housing Guidelines adoption:** no adopting resolution is in the corpus, and the posted copy is still headed as an updated draft.
   - The row tells the landlord so and to check which version applies, and its cautious course is the recorded restriction, whose own terms govern. That is enough for VERIFIED.
   - The adoption stays a lead for the next pass.
7. **"Open burn" and the Stage One list:**
   - "Open burn" is undefined. The ordinance's recitals speak of "agricultural burning" and "open burning", and section 7 includes "an agricultural burn and a burn that requires and received a permit". Whether a backyard fire pit is an open burn is for the courts, and the call to dispatch is the right cautious course.
   - The shortened Stage One list drops no exception (see M4).
8. **Dogs:**
   - 2(bb)'s premises are land "owned, occupied or under the control of the owner of the dog". Whether a shared yard is "occupied" by one tenant is unsettled, and "may not count" is a fair hedge. The new S3 course covers the stricter case.
   - No later amending resolution is listed. The page warns "Not all such resolutions are listed below", which is the same basis earlier units closed on.
9. **May and must, and and or, exceptions:** the dropped or changed items are S3, M2, M4 and M5. No other flip was found.

## Code currency
- **UDC rows** (short-term rental, household, offenders, secondary unit, deed-restricted, camping, trash) rest on V5 (July 28, 2026).
  - Minutes of June 30 to August 25, and every Tuesday regular-meeting agenda from September 1 to December 8, were read.
  - The Agenda Center list shows no December 1 regular meeting; December 2 is the tourism panel.
  - None adopts a UDC text amendment or a new ordinance.
  - Monday work sessions weren't read. The UDC changes found (Text Amendment #4 on June 30, the EV section on July 28, Resolution 2026-P-059 on August 11) were all acted on at Tuesday regular meetings, so the regular agendas are the right record.
  - These rows can be VERIFIED after this round's fixes and the rule 80 reads, on the same basis as Montezuma and Alamosa.
- **Resolution 07-026, Ordinances 2024-001, 2024-002 and 2026-001, Resolutions 2024-120, 2025-070 and 2025-103, and the OWTS Regulations:** each is the version the county posts, and no amendment appears in the minutes or agendas read. All can be VERIFIED.
- **No row must wait.** The open items (Guidelines adoption, 91-032, the Milner and Phippsburg rules, the Wildfire Resiliency Code, minutes after August 25) are leads. None changes what a row now says.

## Rule 80 reads (passages last edited by this round)
- **Short-term rental:**
  - the bed and breakfast bullet ("allowed by right, with a site plan review, in the Commercial (C) zone ...") and its citation;
  - the notes' use-table sentence.
- **Household:**
  - the closing 29-20-111 sentence;
  - the septic sentence ("for any number of bedrooms");
  - the two notes sentences.
- **Dogs:**
  - the dangerous and vicious dogs bullet (the provocation clause);
  - the cautious course sentence;
  - the title.
- **Fire:**
  - the title;
  - the Stage Two "Banned" list (chainsaws);
  - the Stage Two "Allowed" sentence (the permit clause).
- **Weeds:**
  - the title;
  - the appeal sentence in the notice of violation bullet;
  - the closing paragraph's II.5 clause.
- **Camping:**
  - the title;
  - the private camping bullet ("only in ... AF", the extended camping sentence, 2.22.G.2.f).
- **Secondary unit:** the title.
- **Property maintenance code:** the body's sentence after the 1.D quote, and the notes sentence on the chapter titles.
- **Heaters:** the closing paragraph's first clause.
- **Citations:** the new citation line for the 584 page.

## For the log (not applied)
- **Short-term rental platform bullet:** paragraph 8's trigger is notice "that the Owner of the listed Lodging Unit has been issued a notice for not possessing a permit or approval". The body says "that the owner has no permit or approval". It is a duty of the platform, not the landlord, and the meaning is close. Left for the drafter.
- **Open Burning page:** it describes a county open burn permit application and says to contact the fire district and dispatch before burning. It is information only, with no rule text. Lead.

## Leads (no row change proposed)
- The adoption of the Housing Guidelines.
- Resolution 91-032 (air pollution, possibly wood burning).
- The adoption dates of the Milner and Phippsburg utility rules.
- The Wildfire Resiliency Code.
- Minutes after August 25, 2026, when posted.
- The wood burning policy (404).

## Apply script
`/tmp/claude-1000/s/073765674145/scratchpad/rt1/tools/apply-routt-r1.py`
- What it changes:
  - It edits named fields of named rows by id in `local-clauses-CO.csv` (LF), and inserts one line in `citations-local-CO.csv` (CRLF), against the live files.
  - It is byte-exact: only the matched text changes.
- What it refuses:
  - An edit whose old text isn't found exactly once in its field and in its row (or a citation line that isn't found exactly once, or a new line already present).
  - Any edit that would change another field or the field count.
  - Unrecognized arguments.
- It writes nothing unless every edit applies.
- Usage:
  - `python3 -I /tmp/claude-1000/s/073765674145/scratchpad/rt1/tools/apply-routt-r1.py --dry-run`
  - `python3 -I /tmp/claude-1000/s/073765674145/scratchpad/rt1/tools/apply-routt-r1.py`
  - `--root DIR` points it at a copy holding `lease-clause-library/local/`; the default is the project folder.
