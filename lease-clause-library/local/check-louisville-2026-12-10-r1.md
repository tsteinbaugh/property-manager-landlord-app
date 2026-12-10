# [Local law] Louisville city (GEOID 0846355): independent check, round 1 of at most 3 (SOP rule 80)

*Checked 2026-12-10 by Claude Code, a fresh agent that didn't draft the rows. Read-only on the repo apart from this report. The fixes are in an apply script in the checker's scratchpad (see the end); nothing has been applied.*

## What was checked

- **Rows:** all 8 rows ending `-louisville` in `local-clauses-CO.csv` (20 fields each, LF file; all LANDLORD_EDUCATION, NEEDS_REVIEW, inactive, ADDS, jurisdiction 0846355, last_checked 2026-12-10), and their 77 lines in `citations-local-CO.csv` (62 READ, 15 LEAD; 10 fields each; CRLF, no bare LF; all NEEDS_REVIEW).
- **Decision log:** "Louisville city: drafting (2026-12-10)", with its 6 questions, judgment calls and leads.
- **Corpus:** `~/local-corpus-build/CO/louisville/`.
  - `MANIFEST.sha256` passes in full; all 413 saved files in `SOURCES.txt` match their SHA-256 (the 2 unsaved 403s are listed as such).
  - `fetch-log.tsv`: 415 lines, 413 HTTP 200, 2 HTTP 403 (Municode 17:00:14Z, Laserfiche 17:05:26Z), as the log says.
- **City sources read whole:**
  - Ordinance 1921 (all 10 pages; page 7 on the image: "Lodging" unmarked, item "1." is its number); Resolution 41; the Short term rentals page; the three affidavit forms (14, 10 and 9 certifications, none on residence).
  - The ADU page; Ordinance 1892's 17.16.035 (PDF pages 5 to 7 on the images).
  - The Sales tax rates, Get a sales tax license and tax guide pages (Apartment Buildings and Lodging Industry).
  - The Using the Utility Billing Portal, Learn about utility bills and Trash pages.
  - Ordinance 1907, sections 10 and 11 (pages 55 to 58 on the images); the Building codes page.
  - The Snow removal, Trees on private property and City-licensed arborists pages.
  - The Fire hardening code page; Ordinance 1913 (pages 2 to 4 on the images); Ordinance 1916; Ordinance 1918's recitals, 15.80.020 (pages 2 to 4 on the images) and signature pages; the WUI page.
  - The five Municipal Court pages; the Public notices and Home Rule Charter pages; the Dog parks page's 1.28.010 line; the Get a contractor license and Understanding permit requirements pages.
- **Saved 2026 C.R.S., whole sections:** 13-10-103, 13-10-113; 29-35-402(21), 29-35-403; 31-15-401(1)(c); 38-12-103(1); 38-12-503(1) to (4)(b).
- **Parents and topic keys:** read in a scratch join (`library.py join`, deleted): `no-sublet-assign`, `edu-rent-tax-co`, `edu-accessory-dwelling-unit-co`, `edu-municipal-utility-lien-co`, `edu-habitability-operational-duties-co`, `snow-removal`, `edu-fire-code-standard-co`, `landscaping-irrigation`. Each parent exists with the row's topic key. The subletting, snow and landscaping clause sentences match the clauses, and the utility lien sentence matches its parent.
- **Boulder County's VERIFIED rows (8):** no topic clashes, but see m18 on the overlap sentence.
- **Quote check:** my own (`tools/qc.py`, `python3 -I`, lowercase alphanumerics, over the Louisville `txt/` and `ocr/` and the saved C.R.S.).
  - 47 double-quoted passages in titles and bodies: 46 found, plus 3.22.020's "Lodging means ..." once the item number "1." is allowed for (confirmed on the page image).
  - The same 47 after the fixes, all found the same way.
  - 25 planted near-misses, all absent: 48 hours; 4%; $300 for a first violation; February 11; 50 percent; ten feet; a $10 license fee; "in the name of the tenant"; junipers "allowed"; "any lessee"; 10 feet of clearance; December 31, 2027; $500,000 insurance; 24 hours before revocation; "Third violation"; residence "in Boulder County"; 60 days; January 1, 2026; 0 to 10 feet; 50 percent of the roof; "whichever is greater"; responsibility "of the tenant"; a $15 reconnect; $2,500; one year in jail.
  - 5 planted positives, all found.
  - Every single-quoted source passage the fixes add to notes and citation lines was found too.
- **Guard:** `check-local.py` passes on the live files, and on a scratch copy after the apply script.
- **Background work:** none was started.

## Result

- **Serious findings: 0.**
- **Minor findings: 18.**
  - Sixteen are fixed by the apply script (8 rows, 28 field edits; 3 citation lines edited, 6 added).
  - Two are for the lead session: a missing contractor licensing and permit row (m17), and the overlap sentence in the log (m18).
- **No research or process wording** in any body or title. A scan for LEAD, Municode, 403, unread, corpus, shell, OCR, SOP, rule 80, Claude, drafted, saved, research, Cloudflare, fetched and "not read" found only the statute number 29-35-403.
- **No flag is needed.** The drafter's reasoning holds.
- **Status:** every row stays NEEDS_REVIEW (see "Which rows can be VERIFIED").

## What holds (row by row)

- **Short-term rentals:**
  - The recital, the 5.28.020 definition, 5.28.030(A) to (D), 5.28.040, .050, .060(B) to (E), .070, .080 and .090(B), (E), (F) all match Ordinance 1921, including the eviction injunction.
  - The fee ($200, $100) and the 2027 window match Resolution 41.
  - The page's 60-minute contact, 30 to 45 days, 14-day review, sales tax license and "a renter with owner permission, or a property manager" all match.
  - The three forms do leave out the residence certification.
  - The subletting clause sentence matches `no-sublet-assign`.
- **Lodging tax:**
  - 3.775 and 9.110 percent, and the 3% sentence, are exact.
  - 3.22.020's "Lodging" definition is quoted whole, exclusion included, and is unmarked existing text (page image).
  - The guide's residential sentence, the "long-term written agreement" exclusion and the sales tax on lodging match the guide.
  - The license page's rule, January 1 renewal, no sharing, a license per location and $25 all match.
  - 5.28.080 and the platform-return sentence match.
- **ADU:**
  - The 75 percent sentence is right (drafter's question 5). On the image, "49" is struck and "75" added; "or the maximum square footage in this subsection, whichever is less" is added; and "between ... and 750 square feet" is struck for "at least" 500. The page prints the result word for word.
  - The 800 and 1,000 limits, the basement exclusion, 25 feet, the 10-foot rear setback, the front-yard rule with its Old Town exception and the three incentives (with their "one of the following" limit) match.
  - 17.16.035(G)(1) and (2) match, including December 31, 2026, "subject to the same requirements and limitations as a nonconforming use" and the enforcement sentence.
  - The page's $200, checklist, site plan, floor plan, both quotes ("or ADUs" sic) and the guest house definition match.
  - The state paragraph matches 29-35-403(2)(b), (3)(g) and 402(21)(a). The cautious course (apply by December 31, 2026; no lease without the certificate) holds for the stricter reading, since the page says such a unit "will continue to be illegal" without one.
- **Utility:**
  - 13.12.100 is quoted exactly as the portal page prints it.
  - The third-party and login sentences, every fee (delinquent $5 plus 1%, red tag $15 at 60 days, reconnects $25, $50 and $75 within 12 months, rejected payment $25, voluntary $25 and $25, transfer $25, card 2.5%) and Republic and the $4 tag all match.
  - The 38-12-103(1)(b)(II) sentence is right: (1)(b) was read whole, and "listed in the lease" qualifies only (III). It is the VERIFIED Montrose wording. The parent's lien sentence matches.
- **Property maintenance:**
  - "In full" with no appendices, the 101.1 title, "existing buildings", the UHC purpose quote, "The Code Official will be considered the health officer" and the 15.21.040 and 15.23.040 unlawful sentences match.
  - Ordinance 1907 was adopted November 3, 2025 (page 58 image) and is effective 12/6/25 (Building codes page). Chapters 15.21 and 15.23 carry no second-reading marks (pages 55 and 56 on the images).
  - The only amendments are 101.1 (IPMC) and 101 (UHC).
  - The habitability paragraph matches 38-12-503(2)(b), (3)(e)(I) and (4)(a)(II).
- **Snow:**
  - The 24-hour quote, the "Never plow" quote, the violations number, the storm inlet and hydrant asks and Snow Busters all match the page.
  - The snow clause and 31-15-401(1)(c) sentences match the clause, the statute and VERIFIED Montrose.
- **Fire hardening:**
  - The page's triggers and fence rule, 15.70.030(A) and "exemptions are from the construction standards only" (the image shows "this chapter 15.70" struck for "Section 15.70.020") all match.
  - 15.70.040 is exact, and the 1916 quote and (B), (C) match.
  - 15.80.020(A), (C), (E), (F), (J) and the supersession sentence match. The page images show no second-reading marks in 15.80.020; the drafter hadn't recorded reading them.
- **Trees:** every sentence matches the two pages ("should" for the arborist is kept). The landscaping clause sentence matches `landscaping-irrigation`. No change but the notes.
- **Penalty paragraph (6 rows):** matches Ordinance 1921 Section 6 ("as may be amended but which currently provides ... $2,650.00 ... 364 days ... or by both") and 13-10-113(1)(a), (b), (1.5) and 13-10-103 (2026 text; (1.5) is in the list a home rule city can't supersede).
  - "Unless the code provides another penalty" is fair: Section 6 opens "Except as otherwise set forth herein", and chapter 5.28 sets its own civil fines.
  - Ordinance 1907's 15.21.040 and 15.23.040 point to 1.28.010, and so does the Dog parks page.
- **Citation lines:** all 77 have 10 fields, CRLF, jurisdiction 0846355. Each READ note matches its source, and each LEAD line names the Municode refusal (and Laserfiche where relevant).

## Minor findings

Fixed by the apply script:

**m1. Short-term rentals: "An ordinary lease of a month or more isn't a short-term rental."**
- 5.28.020 counts "less than thirty (30) consecutive days"; a calendar month can be shorter.
- Fix: "of 30 consecutive days or more".

**m2. Short-term rentals: the principal-residence course doesn't hold for the stricter reading, and the definition is cut (drafter's question 1).**
- Following 5.28.030(B)(2) over the forms is right. (B) says "For new licenses and renewals, the temporary short-term rental owner shall file an application ... accompanied by" the affidavit certifying "that the owner's principal place of residence is in the City", and the forms aren't law.
- But "ask the city in writing before you apply" gives no course if the city reads its code as written. A non-resident owner would be signing an application the code says needs a sworn certification the owner can't make.
- 5.28.020 defines the term ("the home or place in which one's habitation is fixed and to which one has a present intention of returning").
- Fix: the sentence gives the definition and says that every application, new or renewal, needs the owner's affidavit (sections 5.28.020, 5.28.030(B)). The course becomes: if you live outside Louisville, don't apply, or authorize anyone to apply, for your home unless the city confirms in writing that it can be licensed.

**m3. Short-term rentals: the standards list drops two of 5.28.060(A)'s seven.**
- The list leaves out (A)(2), structural parts "kept in sound condition and in good repair". It also turns (A)(3)'s "operable" fixtures in rooms "completely enclosed ... [for] sufficient privacy" into "a toilet, sink and bathtub or shower in the building".
- Fix: both added.

**m4. Short-term rentals: the enforcement bullet presents civil citation as the only first step.**
- 5.28.090(C)(1) reads "If the City chooses civil enforcement", and (D) reads "If City chooses criminal enforcement or a protest is filed".
- (C)(3): "If the civil violation is paid, there shall be no opportunity to challenge or otherwise appeal the violation."
- Fix: "The city may choose civil or criminal enforcement." is added, and "and paying it ends any chance to challenge it".

**m5. Lodging tax: "So put every lease in writing, for at least a month or 30 days."**
- 3.22.020 says "at least one month or 30 days", but the guide's residential sentence says "at least 30 consecutive days or more". The course should hold under both.
- Fix: "for at least 30 consecutive days".

**m6. Lodging tax: the license course (drafter's question 3).**
- "Get the license" doesn't overstate. The city's own guide says owners of rental properties "are required" to hold one. The license page's "physical location" rule is the general rule, and its next sentence (left out of the row) covers businesses "not located in Louisville but do business in the city", which reaches an owner living elsewhere.
- But "ask the city in writing whether each rental property needs its own" has no course if the answer is yes, and the page says "If a business has more than one location, it must get a separate license for each one."
- Fix: the bullet adds the out-of-town sentence. The course becomes: get the license whether or not you live in Louisville, renew it by January 1, and get one for each rental property unless the city confirms in writing that one covers them. The license page's citation note adds the quote.

**m7. ADU: "Guest houses aren't rentals."**
- The definition is "intended for occupancy only by guests of the family residing in the single-family dwelling". A guest house leased with the home, for the tenant household's guests, isn't barred.
- Fix: heading "A guest house isn't a separate rental." The bullet's "Don't lease one as a separate home" stays.

**m8. ADU: "and not at the same time as the main home" misstates 5.28.060(D), and the notes misstate the parking comparison.**
- (D)(1) bars "Multiple temporary short-term rentals on the same lot", including "within a dwelling unit and an accessory dwelling unit at the same time". It doesn't bar short-term renting an ADU while the main home is under an ordinary lease. The row's words can be read either way.
- Fix: "never at the same time as a short-term rental of the main home: multiple temporary short-term rentals on the same lot are prohibited".
- The notes say the parking figure matches the ordinance's text. The posted second-reading copy reads "if on street parking is prohibited on the subject block and parking is not available on the subject lot" (no "only", no "excess"). The body quotes the page as the page, which is right. Fix: the notes record the difference.

**m9. Utility: the title says more than the source.**
- "Accounts Stay in the Owner's Name" covers sewer and trash and drops the exception. 13.12.100, as the page quotes it, speaks of "accounts for water" and lets the city keep an account in a lessee's name.
- Fix: "Water Accounts Kept in the Owner's Name". The body is right as is.

**m10. Property maintenance: "where the city's codes 'specify different requirements, the most restrictive shall apply'".**
- In 15.21.010 "the codes" are the IPMC and the Colorado electric- and solar-ready, plumbing, fuel gas and electrical codes the city has adopted, not the city's codes generally.
- Fix: the sentence names them. Also, the copies sentence now says "for public inspection", and "free" is sourced to the Building codes page ("Get Free Access to These Codes"), not to 15.23.030, which has no online copy.

**m11. Snow: the title states the street reminder as a rule.**
- The page gives "Never plow or shovel snow into any street or alleyway" in its Reminders. Under Windrows it says "the City recommends that homeowners not shovel or blow snow into the street", because a plow pushes it back. Only the sidewalk sentence is said to be "City code".
- Fix: title "Clearing Snow and Ice From the Sidewalk Within 24 Hours of the Last Accumulated Snowfall". The body keeps the quote as the city's words.

**m12. Fire hardening: the title's "Defensible Space Near the House" reads as citywide.**
- It applies only in the 1916 subdivisions and, on wall replacement, in WUI areas.
- Fix: "and in Some Areas Defensible Space Near the House".

**m13. Fire hardening: the fence bullet drops "new or replacement".**
- 15.70.020(D): "New construction and all replacement fences within five feet of the structure". As worded, the bullet tells a landlord every existing fence near the house must be Class A.
- Fix: "A new or replacement fence ...", cited to 15.70.020(D) as well as the page.

**m14. Fire hardening: the subdivision list is partial and names one filing wrongly.**
- "the Sundance Second ... Filings": 15.70.050(D) lists only "Sundance Second Filing Partial Replat". "Among them" leaves out Centennial 6, Centennial 8, Centennial 8 Replat A, A Replat of Centennial 7, the two Enclave replats and Coal Creek Ranch Filing No. 3 Replat A.
- A landlord needs the whole list to know whether the rule applies.
- Fix: all 16 entries, as (D) gives them.

**m15. Fire hardening: the WUI summary (drafter's question 4).**
- The juniper sentence is supported, and more strongly than the notes say. On the page 2 image, Ordinance 1913 strikes 15.70.010's sentence limiting the chapter to "new construction, additions, and replacement of building materials" and adds those words to 15.70.020 only. So 15.70.040's ban isn't tied to construction work, and "applies citywide, to existing homes too" holds (the page says the same). The notes and the 1913 citation line now say so.
- The WUI summary needs (D) and (L). (D): an addition or alteration that increases the footprint by 500 square feet or more must meet the rules for a new building. (L): the exemptions, among them interior alterations, painting, small sheds within size and distance limits, and fences more than 8 feet from a habitable structure; without them the 0-to-5-foot fence advice reads wider than the chapter. (E) and (F) also trigger on work that "effectively replaces" the roof or wall material.
- Fix: all three added, with the exemptions worded as a partial list ("Its listed exemptions include ..."). The notes and the 1918 citation line record that pages 2 to 4 were read on the images (no second-reading marks in 15.80.020).

**m16. Penalty paragraph (6 rows): the court-of-record question has a lead the notes miss (drafter's question 2).**
- Keep the paragraph as written: stating (1), (1.5) and 13-10-103 without knowing the court's status is right, not too much.
- But a saved page bears on it. The Municipal Court's Paying a fine or ticket page says, for unregistered vehicle tickets, "$500.00 fines will be reduced to $100.00". That is above the $300 that 13-10-113(1.5) allows a court not of record. It points to a court of record but doesn't settle it: these are traffic tickets, and no page shows a jail sentence.
- Unlike Greenwood Village, there is no jail line, so the paragraph shouldn't drop (1.5).
- Fix: the six rows' notes record the reading, and one READ line per row cites the page.

For the lead session (not in the script):

**m17. A contractor licensing and building permit row is missing.**
- The Get a contractor license page says "Contractors working in Louisville must have a City of Louisville contractor license before they can be listed on a building permit". It gives the license classes and documents, and says Ordinance 1895 (June 23, 2025) "is not yet incorporated into the Louisville Municipal Code".
- The Understanding permit requirements page says "Most projects require a permit". It lists, with a permit needed: a deck, fence or shed; replacing an A/C, furnace or water heater; re-roofing or re-siding; finishing a basement; standalone electrical and plumbing work. It lists, with no permit: exterior painting, a same-size window and landscaping. The fire hardening page's "Have your contractor pull the permit" points the same way.
- The log's "Considered, no row" names only Ordinance 1895 (scanned, unread).
- Draft `edu-contractor-license-louisville` (topic and parent `landlord-maintenance`, as at Englewood, Arvada, Loveland, Frederick) from the two pages before round 2. Whether an owner may pull their own permit isn't on the saved pages, so leave it out. Or record why no row.

**m18. The overlap sentence in the log is wrong for two county rows.**
- The log says "Boulder County's rows (unincorporated land) don't reach the city."
- The VERIFIED `edu-meth-affected-property-boulder-county` says the ordinance applies "in any town or city in the county that has no public health agency of its own or has an agreement with the county health department". `edu-septic-permit-maintenance-boulder-county` likewise applies "in any town or city in the county that doesn't have its own public health agency".
- No Louisville page shows a city health agency (the mosquito page names Boulder County Public Health), so both likely reach Louisville properties.
- Correct the log's sentence at the next edit, and record for the app layer that these two county rows apply in Louisville. No row text changes.

## The drafter's questions

1. **5.28.030(B)(2) over the forms.** Right: the code governs, and its words answer the question. But "ask the city in writing" isn't enough by itself; the course must hold if the city applies its code as written: don't apply or authorize unless the city confirms in writing (m2).
2. **(1.5) and 13-10-103 without knowing the court's status.** Right, not too much. Add the $500-fine lead to the notes; it points to a court of record without settling it (m16).
3. **"Get the license."** Not an overstatement: the guide says owners "are required", and the license page also reaches businesses not located in the city. Fix the per-property part so the course holds (m6).
4. **Junipers and the WUI summary.** The juniper sentence holds, and the strike of 15.70.010's limit makes it firmer. The WUI summary needs (D), (L) and the "effectively replaces" triggers (m15).
5. **The 75 percent sentence.** Right as the page states it, and it matches the ordinance's marked text on the image.
6. **May/must, and/or, exceptions.** Checked in every row. Found:
   - "a month" for 30 days (m1, m5);
   - dropped standards and enforcement options (m3, m4);
   - an STR rule stated wider than 5.28.060(D) (m8);
   - a title wider than 13.12.100 (m9);
   - "the city's codes" for the named codes (m10);
   - a recommendation in a title (m11);
   - "new or replacement" dropped (m13);
   - a misnamed filing (m14).

   Kept right:
   - "whichever is less" and "provided all other requirements are met" (ADU);
   - "only for" with (3.5)(a)(IV) (utility);
   - "unless expressly exempt" and "distinct danger" (WUI);
   - "may be maintained but may not be replanted" (junipers);
   - "when required by the City Forester" (trees);
   - "should" (arborists).

## Which rows can be VERIFIED

- **None yet; the drafter's log agrees.** Every row rests on posted ordinance copies or city pages, and later amendments can't be ruled out. The newest posted ordinances are 1938 to 1940, but nothing posted covers 1922 to 1937, which would show amendments since April 2026. Two of the ordinances are second-reading or first-reading copies.
- **What closes them:** each row can close once the Louisville Municipal Code on Municode (library.municode.com/co/louisville; refuses the shell; Chrome not tried) is read in Taylor's Chrome, one page at a time, together with the council's 2026 ordinance list (Laserfiche or CivicClerk) where the table says so.

| Row | What it waits on |
|---|---|
| All six with the penalty paragraph (STR, ADU, maintenance, snow, fire, trees) | 1.28.010 itself and the municipal court chapter (court of record or not; if of record, the paragraph can drop (1.5) and 13-10-103). |
| Short-term rentals | Chapter 5.28 as codified (any amendment since April 21, 2026); 17.08.130 (dwelling unit); Ordinance 1939's text (hearing officer for licensing determinations, effective January 3, 2027: whether it changes 5.28.030(D)'s hearing). |
| Lodging tax | Chapter 3.22 (the 3% rate, the 3.22.020 exclusion as codified, any exemption) and chapter 3.20 (who needs a sales/use tax license; whether residential rent of 30 days or more is excluded). |
| ADU | 17.16.035 as codified (the posted copy is the second-reading text; the parking sentence differs from the page) and 17.08.011 to .013 and .130. |
| Utility | 13.12.100 itself; the Title 13 sections on delinquency, red tags, shut-off and liens; the fee schedule's source. |
| Property maintenance | Chapters 15.21 and 15.23 as codified, with any amendment since Ordinance 1907. (The UHC's standards aren't stated, so its unread pages don't hold the row.) |
| Snow | The code's sidewalk snow and ice section: the 24 hours, and who it names (owner, occupant or both). |
| Fire hardening | Chapter 15.70 as codified (and Ordinance 1891); chapter 15.80 as codified, or Ordinance 1918's adoption record and final text (Laserfiche or CivicClerk). |
| Trees | The code's tree and forestry sections: the owner's duty, the 8 and 16 feet, and Forester orders. |

A row can be VERIFIED when its sections say what the row says, or the row is narrowed to them. If Municode stays unreadable in Chrome too, the rows stay NEEDS_REVIEW and inactive.

## Rule 80: passages edited this round (read against their sources at the next round)

- **`edu-short-term-rental-louisville`:**
  - "An ordinary lease of 30 consecutive days or more ...";
  - the two principal-residence sentences ("... but the code requires every application, new or renewal, ..." and "So if you live outside Louisville, ...");
  - the standards list ("roofs, floors, walls, stairs, railings ... in rooms enclosed for privacy;");
  - "The city may choose civil or criminal enforcement." and "..., and paying it ends any chance to challenge it".
- **`edu-lodging-tax-louisville`:**
  - "So put every lease in writing, for at least 30 consecutive days.";
  - "..., and businesses not located in Louisville that do business in the city need one too";
  - the cautious-course sentence ("... whether or not you live in Louisville, ... unless the city confirms in writing that one license covers them.").
- **`edu-accessory-dwelling-louisville`:**
  - the heading "A guest house isn't a separate rental.";
  - "... and never at the same time as a short-term rental of the main home: multiple temporary short-term rentals on the same lot are prohibited";
  - the notes' parking sentences.
- **`edu-utility-billing-louisville`:** the title.
- **`edu-property-maintenance-code-louisville`:**
  - "It governs existing buildings; buildings under it must also comply with ... the most restrictive shall apply";
  - the copies sentence.
- **`edu-sidewalk-snow-louisville`:** the title.
- **`edu-fire-hardening-louisville`:**
  - the title;
  - the fence bullet's first words and its closing citation;
  - the subdivision list;
  - the WUI bullet from "An addition or alteration ..." through "... (section 15.80.020).";
  - the notes' juniper sentence.
- **Notes in all 8 rows:** after "Home Rule Charter adopted 2001.":
  - the six penalty rows get the court-of-record sentence ("Court of record (check round 1): ...");
  - all eight get "Check round 1 (2026-12-10) applied: <what>. Check rounds 2 and 3 (at most) pending, then rule 80 reads and the place spot-check."
- **Citation lines:**
  - edited (notes field only): the lodging row's Get a sales tax license page; the fire row's Ordinance 1913 and Ordinance 1918 lines;
  - added (READ), one per penalty row after its C.R.S. 13-10-103 line: the Municipal Court's Paying a fine or ticket page.
- **Not changed:** status and last_checked, in every row and line; topic keys, parents, ids; the trees row's title and body.

## Apply script

- **Location:** `/tmp/claude-1000/s/073765674145/scratchpad/lv1/tools/apply-louisville-r1.py`. The quote check is `tools/qc.py` in the same folder.
- **What it does:** edits named fields (title, bodyText, notes only) by row id in `local-clauses-CO.csv`. It edits the notes field of named citation lines and inserts new lines in `citations-local-CO.csv`. It works against the live files.
- **Safeguards:**
  - Byte-exact, keeping LF in `local-clauses-CO.csv` and CRLF in `citations-local-CO.csv`. It refuses a file with the wrong line endings.
  - It refuses:
    - any field edit whose old text isn't found exactly once (in the field and in the record), or that changes more than its field;
    - a row outside jurisdiction 0846355;
    - any citation line not found exactly once by its prefix;
    - any line edit whose old text isn't found exactly once in the line, or that changes more than the notes field;
    - any new line already present or not 10 fields;
    - any unrecognized argument.
  - It never edits status, last_checked, topic_key, parent_row or id, and writes nothing unless everything applies.
- **Tested on a scratch copy (since deleted):**
  - Applied: 28 field edits, 3 line edits and 6 insertions.
  - Only the 8 named records changed (759 rows; every other row identical, field by field). Only the named citation lines changed (12 diff lines: 3 edits and 6 insertions), with CRLF kept and no bare LF. `local-clauses-CO.csv` stays LF with the same line count.
  - `check-local.py` passes.
  - Quote check: 47 quotes, all found (the "Lodging" quote with its item number), and all 25 negatives absent.
  - A second run refuses (old text no longer found).
  - `--dry-run` against the live files passes.

Usage (from any folder):

```
python3 -I /tmp/claude-1000/s/073765674145/scratchpad/lv1/tools/apply-louisville-r1.py --dry-run
python3 -I /tmp/claude-1000/s/073765674145/scratchpad/lv1/tools/apply-louisville-r1.py
```

(`--root DIR` points it at another copy of the repo; it defaults to /home/tsteinbaugh/property-manager-landlord-app.)
