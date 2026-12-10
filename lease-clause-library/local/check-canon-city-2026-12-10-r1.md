# [Local law] Cañon City city (GEOID 0811810): independent check, round 1 of at most 3 (SOP rule 80)

*Checked 2026-12-10 by Claude Code, a fresh agent that didn't draft the rows. Read-only on the repo apart from this report. The fixes are in an apply script in the checker's scratchpad (see the end); nothing has been applied.*

## Result

- **Serious findings: 1.** The property maintenance code row still has the old, narrow repair-notice sentence that the 2026-12-10 targeted fix replaced in 11 other rows (s1).
- **Minor findings: 10** (m1 to m10). All of them change landlord-facing words. Three also widen a citation line, and one adds a line.
- **Is the round clean?** No. Round 2 is needed.
- **Flags:** the ADU row's proposed flag on `edu-no-single-family-zone-lease-limit-rule-co` holds. It follows Fremont County's VERIFIED precedent, "Affects:" included. I agree there should be no flag on `edu-municipal-utility-lien-co` or `edu-cannabis-co`.
- **Status:** every row stays NEEDS_REVIEW and inactive. Status and last_checked are left alone. Which rows can close without the code is set out below.

## What was checked

- **Rows:** the 11 rows ending `-canon-city` in `local-clauses-CO.csv`, found by id. All are LANDLORD_EDUCATION, NEEDS_REVIEW, inactive, ADDS, jurisdiction 0811810 and last_checked 2026-12-10. The file is LF.
- **Citation lines:** all 118 lines for those rows in `citations-local-CO.csv` (CRLF): 97 READ and 21 LEAD, all NEEDS_REVIEW.
- **Decision log:** "### Cañon City city: drafting (2026-12-10)", including its judgment calls, 6 questions, leads and the list of rows that can't close. Also "### Targeted fix: the repair-notice sentence (2026-12-10)".
- **Hashes:**
  - `sha256sum -c MANIFEST.sha256`: all OK.
  - The 259 entries in `SOURCES.txt` all match their files in `raw/`. For the `.html.gz` pages the hash is of the decompressed bytes, as the header says.
  - The deleted council packets, the December 7 one included, are listed in `derived/deleted-large-files.sha256`.
- **City sources read** (text in `txt/` and `ocr/`, with the raw HTML where the text layer dropped short list items):
  - **The UDC (dc-1970):**
    - 17.13: Dwelling Unit, Family, Boarding or Rooming House, Portable Outdoor Storage Device and Primary Residence;
    - 17.05.070.A.8, 9 and B;
    - 17.05.140.B (1) to (10) and D;
    - 17.05.150.F;
    - Table 17.03.040.B (the residential, accessory and temporary rows, against the column header);
    - a search for any dog limit ("dogs", "household pets", "animal", "kennel").
  - **Handouts:** landscape (dc-472), outside storage (dc-474), RV (dc-475), marijuana (dc-455), chickens (dc-467).
  - **Pages:** the FAQ, read for every answer the rows use; Code Enforcement; Sidewalks; Property Maintenance; Parking Enforcement; Animal Control Unit (raw HTML for the fee list); Building Department; 2018 International Codes; Contractor Licensing Information; Billing & Rate Changes; City Departments; Municipal Court.
  - **Forms and the fine schedule:** dog license form (dc-1314); Resolution No. 2, Series of 2022 (OCR); contractor application and renewal (dc-209, dc-211); Residential Alterations Application (dc-3498); the utility authorization form (dc-749); Ordinance No. 19, Series of 2025 (dc-4004); the fine schedule (p_330, a PDF dated February 25, 2020).
  - **Council packets** of November 2, November 16 and December 7, 2026: the Ordinance 19, Series 2026 bill, its agenda items and the draft minutes.
- **Saved 2026 C.R.S.** These sections were read whole:
  - 12-115-116;
  - 12-155-118;
  - 13-10-103 and 13-10-113;
  - 29-20-111;
  - 29-35-402 (9), (18), (21) and 29-35-403;
  - 31-15-401(1)(c), (d);
  - 38-12-103(1);
  - 38-12-503(1) to (4)(a);
  - 38-12-505(1)(b).
- **Parents** (`library.py join`, scratch copy): `permitted-occupants`, `edu-accessory-dwelling-unit-co`, `snow-removal`, `landscaping-irrigation`, `edu-nuisance-co`, `parking-vehicle-rules`, `pet-policy`, `edu-municipal-utility-lien-co`, `edu-habitability-operational-duties-co`, `landlord-maintenance`, `edu-cannabis-co` and `edu-no-single-family-zone-lease-limit-rule-co`.
- **Overlap:** Fremont County's VERIFIED rows are ADU, household and boarding, marijuana, and others. Each says it covers only the unincorporated county and names Cañon City as having its own rules.
- **Quotes:**
  - All 57 double-quoted passages of 12 characters or more in the 11 titles and bodies were found in `txt/`, `ocr/` or the saved statutes (lowercase alphanumerics).
  - The drafter's 13 near-miss negatives plus 7 of mine are absent, for example "no more than ten (10) chickens", "jointly liable" without "and severally", nine months for six, and "minimum of twelve (12) months".
  - Two of my probes matched, but neither is a fault:
    - "four hundred (400) square feet" appears in the UDC only for wireless and storage-shelter limits, not ADUs.
    - "2 tons" matched only because normalizing "1 1/2 tons" gives "112tons".
  - 6 planted positives were found.
- **Earlier reports read:** Alamosa r1 to r3, Louisville r1 to r3, Federal Heights r1, and the repair-notice fix rounds.

## Findings

### s1 (serious). Property maintenance code row: the old repair-notice sentence

`edu-property-maintenance-code-canon-city` says a city notice "about such a condition" starts the time to begin repairs. Here "such a condition" is only a code violation that makes the home uninhabitable under 38-12-505(1)(b)(XII). The course it gives is "act on it within the time it gives". This is the exact fault the 2026-12-10 targeted fix corrected in 11 rows:

- 38-12-503(2)(a) covers both conditions: uninhabitable, and materially interfering with life, health or safety.
- (2)(b)(I) gives 24 or 72 hours to begin.
- A city notice's own deadline can run past the state's time and past (3)(a)(II)'s 7- and 14-day presumption.

The drafting notes say the paragraph reuses the Montrose County sentences. Those sentences were themselves changed by the targeted fix after this row was drafted.

**Fix:**
- Use the applied wording, as in `edu-property-maintenance-code-alamosa`. The notice sentence names both conditions, with 24 and 72 hours. The course is: begin within the state's time, continue, and finish within a reasonable time and by the notice's deadline. Then comes the 7- and 14-day presumption and its rebuttal, then "Act on any other notice within the time it gives." The row's 505(1)(b)(XII) sentence stays.
- The citation line widens from 38-12-503(2)(b), (3)(e)(I), (4)(a)(II) to (2)(a), (b), (3)(a)(II), (b)(I), (e)(I), (4)(a)(II).

### m1. Household row: the boarding house course is an office question, not a course

**The fault:** the row ends "ask the city's Planning & Zoning office in writing how the code treats your plan". The local-law routine says that where only an office's reading would settle a point, the row states the published rule and the cautious course. The point matters (Q1):

- A boarding or rooming house is any residential structure where "five (5) or more rooms are available for rent".
- It is a conditional use in most residential districts.
- 17.05.070.B.4 caps any one stay at 30 days, so a long-term room lease can't fit.

**Fix:** say that whether a home with five or more rooms leased separately is a boarding or rooming house is for the courts, and what follows if it is. The cautious course is one lease for the whole home, signed by every adult who lives there as a single housekeeping unit. This matches the VERIFIED `edu-household-boarding-fremont-county` row.

### m2. ADU row: "only" dropped, and 29-35-403(4) left out

- **The water and sewer taps:** B.9.f says "Only one (1) water tap/meter and one (1) sewer tap shall be allowed to serve the combined principal dwelling unit and ADU". The row says one tap and one meter "serve" both. Fix: "only one ... may serve".
- **Exempt parcels:** the state paragraph says "Where it applies" but leaves out 29-35-403(4): the section applies only to a parcel that isn't an exempt parcel (29-35-402(9): no domestic water and sewer, a historic property outside a district, or a floodway or 100-year floodplain). Fix: add "on a parcel that isn't exempt (C.R.S. 29-35-403(4); see Colorado's entry ...)". Widen the citation line to (4).
- **The rest of 29-35-403, read whole:**
  - (1), administrative approval, and (2)(c), restrictive design or dimension standards, bear on building an ADU, not renting one. Leaving them to the parent is fine; the parent covers both.
  - The occupancy and parking sentences match (2)(a), (b)(I), (II) and (3)(a), (b), with (b)(I)'s exception for an ADU built with a new primary home kept.

### m3. Water row: Ordinance No. 19, Series of 2026 was adopted

The December 7, 2026 council packet (`txt/cc-agenda_12072026-1273.txt`) holds the draft minutes of November 16, 2026. They read: "On motion by Council Member Reeves and Second by Council Member McCullar, Council Adopted, by title only, ORDINANCE 19, SERIES 2026 ... REGARDING WATER RATES."

The row still says the bill was "set for second reading". The notes and needs-taylor item 54 say adoption wasn't confirmed because "no minutes are posted". Draft minutes do ride in the next meeting's packet: the November 16 packet also holds the November 2 minutes.

**Fix:**
- Say the ordinance was adopted on second reading on November 16, 2026, as the draft minutes in the December 7 packet record.
- Add the December 7 packet to the citation line.
- Item 54's last bullet can be struck at wrap-up.

**Also noted:** dc-4004 is the bill text ("A BILL FOR ORDINANCE NO. 19 SERIES OF 2025"). Its adoption rests on the Billing & Rate Changes page ("During the Regular City Council meeting on December 1, 2025, City Council approved a change to water billing and rates"), which links it. The notes now say so.

### m4. Water row title: wider than the source

**The fault:** the title says "Only the Owner Can Start or Stop Service". The authorization form lets the city release account information and take service orders from anyone the property or account owner names in writing; "Tenant" is one of the boxes. The body states this correctly, but the title drops it.

**Fix:** "City Water Stays in the Owner's Name: Monthly Bills, and No One Else Acts on the Account Without the Owner's Written Permission".

### m5. Dogs row: rules resting on the undated FAQ (Q3)

**The fault:** the title states "No More Than Four, and No Vicious Dogs" as rules, but both come only from the undated FAQ. Three sources point the other way:

- The FAQ calls the four dogs "an accessory use in any zone district". The 2021 UDC has no such rule: the search found only kennels (17.05.040.F) and ADU pets (17.05.140.B.7). The FAQ's wording fits the pre-2021 zoning, which other FAQ answers cite.
- The current Animal Control Unit page (raw HTML) and Resolution No. 2, Series of 2022 sell a "Dangerous Dog" license at $22.50. The resolution's recital says "the City has revised its dog regulations".

**Fix:**
- Title: "Dogs: A City License for Each Dog, and the City's FAQ on Four Dogs and Vicious Dogs".
- One sentence after the FAQ quote: the FAQ is undated, the 2021 zoning code has no four-dog rule, and the city now licenses a dangerous dog, so the FAQ's limits may be out of date.
- The lease advice (no more than four dogs; don't approve a dog known to attack) holds either way, since the lease's pet limit is the landlord's to set.

### m6. Marijuana row: the firewall rule is on the wrong item, and (m) is narrowed

- **The firewall:** (C)(2)(j) puts the firewall assembly on "Any secured area within a garage or accessory structure". The row attaches it only to a detached accessory structure, dropping garages, attached ones included.
- **The permit:** (n)'s permit is for "an accessory structure used for growing". It is kept, but now stands as its own clause.
- **The disposal duty:** (m)'s object is "all such materials, items and other substances", which the row rendered as "the grow's materials". Its antecedent is unclear (probably (l)'s escaping substances), so it is now quoted, not interpreted.
- **Joint and several liability:** the lessee sentence stays with (m), quoted whole. That is right: it is (m)'s second sentence, and "such conditions" isn't attached to (l) by the row.

### m7. Marijuana row: the tenant reading is stated as settled (Q4)

The reading that a tenant growing in their own rental falls under (C)(2)(c)'s first clause, with no owner's written permission needed under the code, is the natural one. UDC 17.13 defines "Primary Residence" by daily occupancy and says "A person shall have only one (1) primary residence". But (c) ends "used with the written permission of that owner", and no owner is named anywhere in the sentence. A court could read the permission words as reaching every case.

The row said flatly that the code "doesn't decide whether you consent". It also didn't say to put any permission in writing. That course doesn't hold if the stricter reading wins.

**Fix:** keep the reading as the natural one, say whether the permission words also reach a tenant is for the courts, and advise: "If you allow it, say so in writing in the lease."

### m8. Weeds row: "such as" for "i.e." (Q5)

"i.e." means "that is", so "such as" turns the handout's one stated method into an example. Fix: "that is, bagged and picked up with regular garbage collection".

**The 8-inch figure:** the handout's "should be" is quoted and attributed, so the 8 inches in the title stands as the handout's figure. I don't count it as wider than the source: the rule_type is REQUIRED, and Code Enforcement enforces weeds.

### m9. Vehicles row: "interior" dropped

17.06.010.I.2, as printed in the RV handout, says "In interior side or rear yards only" and "Outside of vision clearance areas". The bullet keeps both, but the title ("on a Paved Side or Rear Yard") and the advice sentence ("a paved surface in a side or rear yard") drop "interior". On a corner lot, the street side yard isn't allowed.

**Fix:** "Interior" in the title. The advice sentence becomes "a hard paved surface in an interior side or rear yard, outside vision clearance areas".

### m10. Outside storage row: an exception lost

**The fault:** the row states the handout's note that "mobile or modular storage units are not permitted as accessory structures in residential areas". It leaves out the zoning code's temporary-use allowance for a portable outdoor storage device, which is a container delivered, filled with household items and later hauled away. Under 17.05.150.F, as adopted August 16, 2021, it is allowed:

- one per lot;
- for no more than 30 days in any 12 months, unless the Zoning Administrator extends it;
- on an approved hard paved surface;
- with a site drawing submitted.

Table 17.03.040.B lists it as P in five residential columns, and the Supp. No. 13 printout (April 22, 2026 packet) still does. The drafter raised this for the checkers.

**Fix:** add one sentence stating the allowance, attributed. Add a READ citation line for 17.05.150.F, 17.13 and Table 17.03.040.B (2021 UDC).

## What holds

- **Household row:**
  - Both Family bullets are quoted whole, with "plus in either case, domestic help or caregiver" as printed. The Dwelling Unit and Boarding or Rooming House quotes are exact.
  - The 17.05.070.B standards are paraphrased whole, and the 30-day sentence is quoted.
  - The use table: Bed and breakfast and Boarding or rooming house read "C C C C P" under R-L, R-1, R-1A, R-2, R-3 in the 2021 text, with the columns aligned with the header on that page. "Conditional in some, permitted in another" is right.
  - 29-20-111(3), (4) were read whole (HB 24-1007, effective July 1, 2024). The row keeps "based only on", both (a) and (b), and home rule cities. The cap applies only to unrelated adults, so the state rule controls. That is the VERIFIED Lakewood reasoning, and it holds.
- **ADU row:**
  - B.4 to B.10 match.
  - The B.6 parking rule is stated over the parking table's "0": stricter, and noted.
  - "You can't rent both homes for the whole year" follows from B.5.
  - The state paragraph's subject jurisdiction test, 29-35-402(21)(a), is exact.
  - **The MPO question (Q2):** the cautious course of following B.5 and B.6 holds under both readings. If Cañon City is a subject jurisdiction, B.5 is barred, but living on the lot breaks nothing. If it isn't, B.5 binds. So the course holds for the stricter case. "Unless the city confirms in writing" is the VERIFIED Montrose wording.
  - **Lead:** Colorado's MPOs are listed by the state (CDOT). Reading that list from an official source would settle Q2. Fremont County isn't known to be in one, but nothing saved says so, so the row is right not to say it.
- **Snow row:**
  - The Sidewalks page sentence is exact: "property owners and tenants", ice, mud, dirt, rubbish and filth, "immediately".
  - The FAQ's 12.16.020 quote is exact, with "clear off" and "there from" as printed.
  - The Code Enforcement page's due-process paragraph matches: the warning to "the occupant and/or property owner", 7 to 10 days, the notice of violation to the owner, and a summons.
  - The FAQ's abatement costs and tax lien sentence matches. The FAQ also names an "Administrative Citation"; leaving it out isn't wrong, since the page names only the summons.
  - The parent snow clause is described rightly.
- **Weeds row:** apart from m8, the five "This includes" items match the handout, with the tree lawn as "the Property Owner's Responsibility".
- **Outside storage row:** apart from m10, every item and section number is as printed. The junkyard definition keeps "other than Industrial", the two-week period and the full list.
- **Vehicles row:**
  - The RV handout's 17.06.010.I.2, 3 and 12.26.030.C, D, E are paraphrased whole: two weeks, "proper health and safety precautions", 48 hours, and 25, 15 and 10 feet.
  - The inoperable vehicle definition is quoted whole.
  - The FAQ's 1 1/2 tons sentence is exact. Leaving out its hazardous-materials sentence is fine.
  - The Parking Enforcement list (education, fines, towing) is confirmed in the raw HTML.
- **Dogs row:** apart from m5, the license sentence, 6.08.040 and 6.08.050, the three fees (page and resolution agree), in-City residents only, cats, and the leash reminder (as a reminder) all match. The chickens bullet matches 17.05.140.D.1, 2 in both the handout and the UDC.
- **Water row:**
  - The FAQ answer is quoted whole.
  - Schedule D's "owner of each water service connection" is exact for 2026, and in the 2026 bill for 2027.
  - The monthly billing dates match the page.
  - The authorization form sentence is exact.
  - The sewer district sentence matches.
  - **38-12-103(1)(b)(II)** is "Nonpayment of utility charges", with no lease-listing condition; the listing condition is (III). The row doesn't misread it: "say in the lease which city charges the tenant pays" goes beyond (II), and that is the safe course where the account is the owner's.
  - No flag is right.
- **Property maintenance code row:** apart from s1, "utilizes" and the list of eight codes match the page, as do January 1, 2021, the complaints sentence and DORA. 505(1)(b)(XII) is read right.
- **Contractor row:**
  - The 5.12 sentence is exact.
  - The figures match: three $125 fees, the right-of-way trade license, the ICC exam "not required for Trades Licenses", the 10-day wait and December 31.
  - The subcontractor sentence is exact, and the hiring questions match.
  - The state paragraph (the VERIFIED Glendale wording) holds against 12-115-116(2), (4) and 12-155-118(2), (6)(a)(I), (II), read whole. Under (4), maintenance or repair of existing rental property is outside article 115. (6)(a) exempts its listed work for everyone, so "plumbing work the state law exempts for everyone" is right. The (6)(b) exclusions bear on city and district systems, not a landlord.
  - The row says nothing about an owner exemption in chapter 5.12, which is right while 5.12 is unread.
- **Marijuana row:** apart from m6 and m7:
  - (C)(2)(a) and (b) are exact, including "eighteen (18) years of age", not "or older".
  - (d) to (g), (k), (o), (q) and (l) are quoted rightly.
  - The penalty matches (C)(3)(a), (b): a misdemeanor, the $500 mandatory minimum up to 1.28.010's maximum, and each day of a nuisance a separate offense. The $500 sits within 13-10-113(1) for a court of record.
- **Penalty paragraphs (8 rows):**
  - The court of record sentence is from the court's own page: "Because we are a court of record, the judge must be a licensed Attorney at Law in Colorado."
  - Home rule is from the City Departments page.
  - 13-10-113(1) ($2,650, inflation-adjusted, 364 days) and 13-10-103 (supersession, with (1.5) among the exceptions) match.
  - The fine schedule's 1.28.010 sentence is exact, and no city figure is stated.
  - The 31-15-401(1)(c) sentence is the VERIFIED Montrose wording and matches the statute.
- **Citation lines:** each READ line's quote or summary matches its source. Each LEAD line names an unread Municode section. No line overstates what was read, apart from the three widened under s1, m2 and m3.

## Answers to the drafter's questions

1. **Household, five or more rooms (Q1):** no. Asking Planning & Zoning is an office's reading. State the course instead: whether separate room leases make a boarding house is for the courts, and the cautious course is one lease for the whole home (m1).
2. **ADU, the cautious course (Q2):** yes. It holds under either answer to the MPO question; see "What holds". Add 403(4) (m2).
3. **Dogs, the four-dog limit in the title (Q3):** not as a flat rule. Attribute it to the FAQ and note that it may be out of date (m5).
4. **Marijuana, (C)(2)(c) (Q4):** it's the natural reading, supported by the UDC's Primary Residence definition. It isn't settled ("that owner" names no one), so the row should say it's for the courts and advise written permission in the lease (m7).
5. **Weeds, "such as bagged" (Q5):** no. Use "that is" (m8).
6. **"may"/"must", "and"/"or", exceptions:**
   - Exceptions were found on the wrong item or dropped in m6 (firewall), m9 (interior) and m10 (the storage device). m2's "only" also changes meaning.
   - No "and"/"or" swap was found. The "and/or" phrases are kept as printed.
   - Every "may" and "must" checked matches its source's "may" or "shall".

## What each row waits on (needs-taylor item 54)

On precedent, a row can close with code sections unread when every statement is attributed to the dated city page or handout that makes it. Montrose's 8 VERIFIED rows (item 47) did this. Applying that test:

**Can't close without current code text:**
- **Household:** waits on the current 17.13 Family definition. HB 24-1007 (effective July 1, 2024) gave cities a reason to amend the eight-adult cap after the 2021 text, and amendments from August 2021 to December 2025 are unread. The current text of 17.05.070.B is needed too.
  - *A route besides Municode:* the city's Agenda Center packets of 2022 to 2025, on the city's own site, could show whether any ordinance amended 17.13 or 17.05.070 (or 17.05.140). If none did, the 2021 text plus the Supp. No. 13 table can close the row.
- **ADU:** waits on the current 17.05.140.B (the same amendment list or Municode). It also needs the MPO fact from an official state list, though the row can close without it, since the course holds either way.

**Can close on what was read, once the round's fixes hold:**
- **Water:** I agree with the drafter. The owner-pays rule is in dated ordinance text: 2025, adopted December 1, 2025 per the Billing page, and 2026, adopted November 16, 2026 per the draft minutes (m3). The billing page and the form are current. The undated FAQ sentence is attributed, and the form backs it ("the property owner, (the holder of the account)"). Chapter 13.08 stays a LEAD.
- **Marijuana:** the March 2025 handout prints 17.05.020(C) whole and matches the 2021 UDC. 15.56 stays a LEAD.
- **Snow, weeds, outside storage, vehicles:** every rule is attributed to the page or handout that states or prints it: the RV handout (modified February 2026), the 2023 handouts and the Sidewalks page. The code sections (Title 12, 12.16.020, 12.26.030; Title 8, 8.16.040, 8.18.010, 8.30, 8.34.010; 17.06.010.I) stay LEADs. The ADU sentence in the vehicles row (B.8.b) rests on the 2021 text. If the stricter view is taken, it waits with the ADU row.
- **Dogs:** after m5, the four-dog and vicious-dog sentences are attributed to the FAQ and caveated, so chapter 6.08 is a LEAD, not a blocker. The ADU pets bullet (B.7) waits with the ADU row under the stricter view.
- **Property maintenance code:** after s1, "utilizes" is the page's word and no amendment is stated. Title 15 stays a LEAD.
- **Contractor:** the 5.12 sentence is quoted from the city's own application. No owner exemption is claimed. 5.12 stays a LEAD.
- **Penalty paragraphs:** they state no city figure, so 1.28.010 isn't needed to close them.

*If the lead session prefers the drafter's stricter line* (every row waits on its named sections): what each waits on is the list in item 54, plus 17.05.150.F for the storage row's new sentence.

## Rule 80: passages edited after this check (read against the source after applying)

- **`edu-property-maintenance-code-canon-city`:** the whole habitability paragraph, against 38-12-503(2)(a), (b)(I) to (III), (3)(a)(II), (b)(I), (3)(e)(I), (4)(a)(II), and 38-12-505(1)(b)(XII). Also its 38-12-503 citation line.
- **`edu-household-definition-canon-city`:** the boarding house paragraph's last three sentences, against 17.13 and 17.05.070.B.4 (2021) and Table 17.03.040.B.
- **`edu-accessory-dwelling-canon-city`:** "The unit itself" bullet, against B.9.f. The state paragraph's second sentence, against 29-35-403(4) and 402(9). Also its 29-35-403 citation line.
- **`edu-water-billing-canon-city`:** the title, against dc-749. The second bullet's second sentence, against the December 7, 2026 packet's draft minutes. Also its council packet citation line.
- **`edu-dogs-canon-city`:** the title. The new sentences after the FAQ quote, against the Animal Control page, Resolution No. 2, Series of 2022 and the 2021 UDC.
- **`edu-home-marijuana-grow-canon-city`:** the "Size and rooms" bullet, against (C)(2)(d) to (g), (j), (n). The "Odors and the owner" bullet's (m) sentence, against (C)(2)(m). The tenant paragraph, against (C)(2)(c) and 17.13 "Primary Residence".
- **`edu-weeds-canon-city`:** the cuttings sentence, against dc-472.
- **`edu-vehicles-rv-canon-city`:** the title and the parking clause sentence, against 17.06.010.I.2 in dc-475.
- **`edu-outside-storage-canon-city`:** the new storage device paragraph, against 17.05.150.F, 17.13 and Table 17.03.040.B (2021). Also its new citation line.
- **Notes:** each edited row's notes get one dated "Check round 1 (2026-12-10, check-canon-city-2026-12-10-r1.md)" sentence. These mark the drafting notes they supersede: the Montrose County reuse note (s1) and "adoption itself not confirmed" (m3).

## Apply script

`/tmp/claude-1000/s/073765674145/scratchpad/cc1/tools/apply-canon-city-r1.py`

```
python3 -I /tmp/claude-1000/s/073765674145/scratchpad/cc1/tools/apply-canon-city-r1.py --dry-run
python3 -I /tmp/claude-1000/s/073765674145/scratchpad/cc1/tools/apply-canon-city-r1.py
```

`--dir DIR` points it at another copy of `lease-clause-library/local/`. The default is the live folder.

**How it works:**
- It finds each row by id, at a line start, exactly once.
- It proves that the row, or the citation line, re-serializes byte for byte before editing.
- It refuses any edit whose old text isn't found exactly once in its field.
- It keeps LF in `local-clauses-CO.csv` and CRLF in `citations-local-CO.csv`.
- Argparse refuses unrecognized arguments.
- It writes nothing on `--dry-run` or on any refusal.

**Edits (32):**
- 25 row field edits in 9 rows: 16 in titles and bodies, plus 9 notes sentences.
- 3 citation lines changed (6 field edits).
- 1 citation line added after the storage row's LEAD line.

It never touches status or last_checked. The row count stays the same.

**Tested on a scratch copy:**
- `check-local.py` was OK before and after.
- Only the 9 named rows and 4 citation lines differed.
- The quote check found 58 quotes in the edited bodies, all present.
- A second run refused: "old text found 0 times".
- The scratch copy was deleted.
