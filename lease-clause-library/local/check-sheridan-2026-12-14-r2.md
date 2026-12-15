# Sheridan city (GEOID 0869645): independent check, round 2 (2026-12-14)

Scope: the 6 Sheridan rows in `local-clauses-CO.csv` (ids ending `-sheridan`; all LANDLORD_EDUCATION, NEEDS_REVIEW, inactive, ADDS) and their 45 lines in `citations-local-CO.csv`, as they stand after round 1 was applied (commit 6045afd), with the log entries "Sheridan city: drafting (2026-12-14)" and "Sheridan city: round 1 applied (2026-12-14)" and the round 1 report `check-sheridan-2026-12-14-r1.md`. I didn't draft, edit or check these rows before. I edited no row, left status and last_checked alone, and made no web request.

**Result: 0 serious and 3 minor findings.** Every passage round 1 changed matches its source. The three findings are one sentence in the ADU row that states 402(18)(a) more widely than it reads, an ordering slip in the permits row, and the "penalties are in the Municipal Code" wording that round 1 fixed in the permits row (m8) but that is still in the rental license and short-term rental rows. Two rows can close now and four after their fixes. None needs a round 3 (see the closing list).

## Integrity

- **Hashes.** All `raw/` files in `SOURCES.txt` check out (`sha256sum -c`, run from `raw/`, 0 failures).
- **Round 1's write.** `git diff 31d2259 6045afd` touches only the 6 Sheridan rows in `local-clauses-CO.csv` and 4 Sheridan citation lines (8 diff lines) in `citations-local-CO.csv`, as the log says.
- **check-local.py:** `check-local: OK`.
- **Page images.** I rendered these myself (pdftoppm, 90 dpi, scratchpad) and read the images, not the text layer:
  - ADU Quick Facts, page 2.
  - The short-term rental handout (DocumentCenter 2473), its one page.
  - Ordinance No. 9-2026 packet, PDF page 2 (the staff memo) and page 3 (DOLA's June 16 e-mail).
  - Stormwater Billing FAQ, page 1.
  - Homeowner's Statement of Understanding, its one page.
  - I also read the packet's March 10, 2026 DOLA letter in `txt/ord09-2026-adu.txt`.
- **Statutes** (last heading match): 29-35-402(5), (9), (18), (19), (21); 29-35-403 whole (title 29 from line 37490); 39-26-704(3)(a) and (b) (title 39 from line 72835).
- **Pages checked for the lighter pass:** `txt/` 89 (Business Licenses), 172/95 (Finance and tax information), 286, 460, 503, 178/549 and `ord08-2026-wildfire.txt` (lines 16, 56, 102). I also checked the VERIFIED Rifle tax and ADU rows for wording.

## Findings

### Serious

None.

### Minor

**m1. ADU: the 402(18)(a) sentence is wider than the statute and falls outside "where the law applies"** (`edu-accessory-dwelling-sheridan`; question 4).

- 402(18)(a) makes a standard restrictive only if it "Requires an architectural style, building material, or landscaping that is more restrictive for an accessory dwelling unit than for a single-unit detached dwelling in the same zoning district". The row says the compatibility rule "can't be more restrictive than the rules for a single-unit home in the district", with no limit to style, material or landscaping. That reaches every part of the rule.
- The clause also hangs on "The ADU checklist dates from 2022, before the state law, so ...". But the compatibility rule is in 56-706(b)3, the code DOLA reviewed, not in the checklist. As written, the "where the law applies" condition plainly governs only the parking clause.
- The row's earlier sentence ("such as an architectural style or building material more restrictive than for a single-unit home in the district (402(18)(a), 403(2)(c))") is fine.
- **Fix:** replace "The ADU checklist dates from 2022, before the state law, so where the law applies its line "Off-street parking is required" may go beyond what the city can now require (403(2)(a), (3)), and the attached unit's architectural compatibility rule can't be more restrictive than the rules for a single-unit home in the district (402(18)(a)); ask the city's planners (planner@ci.sheridan.co.us) before you build." with "The ADU checklist dates from 2022, before the state law, so where the law applies its line "Off-street parking is required" may go beyond what the city can now require (403(2)(a), (3)). Where the law applies, the attached unit's architectural compatibility rule also can't require an architectural style, building material or landscaping more restrictive than for a single-unit detached home in the same district (402(18)(a), 403(2)(c)); ask the city's planners (planner@ci.sheridan.co.us) before you build."

**m2. Permits: the Homeowner's Statement is quoted before the row introduces it** (`edu-permits-contractors-sheridan`; from round 1's m8).

- The sentence round 1 added, "The Homeowner's Statement adds: ...", follows the Contractor License page's quote. The row introduces the form only two sentences later ("the Homeowner's Statement of Understanding the owner signs"), so a reader meets a form that hasn't been named yet.
- The quote itself matches the form's page image word for word. The ADU checklist ("Electrical permits are obtained through the State of Colorado") supports reading it beyond homeowner permits.
- **Fix:** replace "The Homeowner's Statement adds:" with "The city's homeowner permit form (the Homeowner's Statement of Understanding, below) adds:".

**m3. Rental license and short-term rentals: "their penalties are in the Sheridan Municipal Code" says what the unread code holds** (`edu-rental-license-sheridan`, `edu-short-term-rental-sheridan`).

- This is the same point as round 1's m8, which round 1 fixed only in the permits row. No city page gives the licensing penalties, and the code wasn't read.
- The VERIFIED Rifle ADU row and this ADU row use "The city's pages don't give the penalties; check the Municipal Code."
- **Fix, rental license:** replace "These are the city's handouts and fee schedules, not the code itself. The licensing rules and their penalties are in the Sheridan Municipal Code, published on Municode, which the city links from its pages; check the current sections there." with "These are the city's handouts and fee schedules, not the code itself, and the city's pages don't give the penalties. The Sheridan Municipal Code is published on Municode, which the city links from its pages; check the current licensing sections there."
- **Fix, short-term rentals:** replace "These are the city's summaries. The home-based business and licensing rules and their penalties are in the Sheridan Municipal Code, published on Municode, which the city links from its pages; check the current sections there." with "These are the city's summaries, and the city's pages don't give the penalties. The Sheridan Municipal Code is published on Municode, which the city links from its pages; check the current home-based business and licensing sections there."

## Round 1's 6 questions

1. **m2 (owner residence).** Yes, the condition is kept without becoming a rule.
   - **Title and caution.** Quick Facts (page 2 image) says "is allowed to conduct a single short-term rental on their property ... if they live on the property". The title's "the City's Summary Allows Them Where the Owner Lives on the Property" keeps the condition and names its source. "The 2023 handout doesn't mention that condition; the cautious course is to plan on short stays only at a property where you live" is advice, worded as a course, and the handout image indeed states no residence condition.
   - **The three consistency changes** are no wider than Quick Facts:
     - the bullet label "Where the owner lives";
     - the ADU row's "it allows short stays where the owner lives on the property, in the main home or the ADU but not both", where "it" is Quick Facts from the sentence before, and Quick Facts says "Either the single-family dwelling or the ADU may be rented—but not both";
     - the citation note "short-term allowed if the owner lives on the property".
2. **m3 (403(2)(b)(II) and (3)(g)).** Faithful.
   - 403(2)(b) bars requiring "an accessory dwelling unit, or any other dwelling on the same lot as an accessory dwelling unit, to be owner-occupied; except that a subject jurisdiction may require a property owner to demonstrate that the property owner resides on the parcel when an application is submitted: ... (II) For a license or permit for a short-term rental on the parcel".
   - (3)(g) says nothing in the section prevents "Enacting or applying a local law concerning the short-term rental of an accessory dwelling unit or any other dwelling on the same lot".
   - The row's "a city that may not require the owner to live on a lot with an accessory dwelling unit" is a fair plain rendering of "owner-occupied". "Such a lot" keeps (3)(g) to ADU lots.
   - "Where Colorado's accessory dwelling unit law applies" doesn't say Sheridan is a subject jurisdiction.
3. **m4 (the 30-day gap).** Fair.
   - The handout taxes a rental "less than 30 days" and says "For long-term rentals only a rental license is required." Quick Facts says terms "must exceed 30 days or they will be considered a short-term rental", and that sales tax is collected "for rentals under 30 days".
   - So a 30-day term is short-term under Quick Facts' license line but outside both tax lines. "Falls between them" is right, and "a term longer than 30 days" is the course that satisfies both.
4. **m6 (memo and DOLA e-mail).** Faithful, with one fix to the last sentence (m1).
   - The memo (page 2 image, "Date: July 13th, 2026") says HB24-1152 "set minimum standards for accessory dwelling units (ADUs) in certain municipalities, including the City of Sheridan" and that "all other concerns have been clarified with DOLA, except for the attached code amendment", which concerns attached ADUs' rear setback. The March 10 letter's one remaining comment is rear setbacks. So "had been clarified, leaving the rear setback the ordinance amends" is right.
   - DOLA's e-mail (page 3 image, "Sent: Tuesday, June 16, 2026 1:39 PM") says "I have reviewed the draft and found it to be compliant with HB24-1152". "Found the draft ordinance compliant" is right; the subject line is "Sheridan ADU Ordinance Review Request".
   - Both are reported as a staff memo and an agency e-mail, dated, and the paragraph keeps "where the law applies". Neither is stated as a finding that Sheridan is a subject jurisdiction.
   - On 402(18)(a): no. The statute lists only architectural style, building material or landscaping, and the row's "can't be more restrictive than the rules for a single-unit home" drops that limit (m1).
5. **m7 ($13.20).** Fair as arithmetic.
   - The Stormwater page's rule, quoted just above in the row, is "A late charge of 15% of the unpaid balance". 15 percent of the 2026 schedule's $88 residential fee is $13.20.
   - The sentence is framed as the computation ("15 percent is $13.20"), not as a city figure. The FAQ (page 1 image) confirms $12.00 / $19.95 against $80.00 / $133.00.
6. **The changed-from-the-checker wordings.** None narrows or widens.
   - **m4:** "The handout says" drops only the words the quote itself opens with, and "Its tax reaches" means the same as "The handout's tax reaches".
   - **m6:**
     - "had been clarified" is the memo's own word.
     - "the rear setback the ordinance amends" matches the memo's exception ("the attached code amendment" on the rear setback) and the March 10 letter's sole comment.
     - "the draft ordinance" is what the e-mail reviewed.
   - **m2's additions:** see question 1.

## Lighter pass over all 6 rows

- **Wording.** No may/must flip, no and/or change and no dropped exception found in any title or body. No research or team note, "wasn't read" or process word appears in a title or bodyText ("(council minutes)", "in the council packet" and "the city's pages don't say" are where-to-find and what-the-source-says wording, as VERIFIED rows use).
- **Rental license.**
  - The Business Licenses page (`txt/89`) gives no steps of its own, only "Follow the application process for short term rentals" with the handout's link, and the City Clerk at 303-438-3306. That supports "the only ones the city's pages give" and the phone number.
  - The handout image matches the four steps, the checklist, the inspection answer and "The business license is renewed every year."
- **Sales tax.** The 704(3)(a) and (b) sentences match title 39 (from line 72848) and the VERIFIED Rifle wording, including the "based on the state's or expressly taxes such stays" clause. The rates, the 20th due date and the ZIP sentence match `txt/286` and `txt/172`.
- **ADU.**
  - The state-law sentences match 403(1), (2)(a)-(c), (3)(a)-(b), (4) and 402(5), (9), (21).
  - "Administrative approval process with no public hearing" fits 402(5)(a)(II).
- **Stormwater.** The page's quotes (lien, 15 percent) match `txt/178` and `txt/549`, and the FAQ quotes match its page image.
- **Permits.**
  - The 460 and 503 quotes match.
  - The Homeowner's Statement quotes match its image ("principle residence", as printed).
  - Ord. 8-2026's "by July 1, 2026" (lines 16, 56) and "separate offense to the extent permitted by law" (line 102) match.
  - The sidebar link "Electrical Permit Applications" (/440, not saved) doesn't change the row. The row quotes the form and makes no claim of its own about who issues electrical permits.

## Closing list

| Row | Closes |
|---|---|
| `edu-rental-license-sheridan` | VERIFIED after m3's fix |
| `edu-short-term-rental-sheridan` | VERIFIED after m3's fix |
| `edu-sales-tax-sheridan` | VERIFIED now |
| `edu-accessory-dwelling-sheridan` | VERIFIED after m1's fix |
| `edu-stormwater-fee-sheridan` | VERIFIED now |
| `edu-permits-contractors-sheridan` | VERIFIED after m2's fix |

None stays NEEDS_REVIEW. Each fix is exact replacement text that narrows a claim or moves a reference, so it can be applied and read under rule 80 at sync without a round 3. The Municode chapters stay LEAD lines.
