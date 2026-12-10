# [Local law] Greenwood Village city (GEOID 0833035): independent check, round 1 of at most 3 (SOP rule 80)

*Checked 2026-12-10 by Claude Code, a fresh agent that didn't draft the rows. Read-only on the repo apart from this report. The fixes are in an apply script in the checker's scratchpad (see the end); nothing has been applied.*

## What was checked

- **Rows:** all 9 rows ending `-greenwood-village` in `local-clauses-CO.csv` (20 fields each, LF file; all LANDLORD_EDUCATION, NEEDS_REVIEW, inactive, ADDS, jurisdiction 0833035, last_checked 2026-12-10), and their 54 lines in `citations-local-CO.csv` (44 READ, 10 LEAD; 10 fields each; CRLF, no bare LF; all NEEDS_REVIEW, last_checked 2026-12-10).
- **Decision log:** "Greenwood Village city: drafting (2026-12-10)", with its 5 questions, its judgment calls and its leads.
- **Corpus:** `~/local-corpus-build/CO/greenwood-village/`.
  - `MANIFEST.sha256` passes in full; all 251 files in `SOURCES.txt` match their SHA-256.
  - `fetch-log.tsv`: 279 lines, 252 HTTP 200 (one an unsaved timing probe), 9 HTTP 403, 18 HTTP 500, as the log says.
- **City sources read whole:** Code Enforcement; the all-FAQs page (every answer a row uses, plus a scan for rental, landlord, tenant and occupancy answers); Lodging Tax; Sales Tax; Business Tax Licensing; Occupational Privilege Tax; Trash & Recycling; Large Item Pickup; Animal Control & Code Enforcement; Fireworks Safety & Regulations; Permit Parking Districts; the Mayor's Message (parking, and the municipal court ruling); the News Flash page (the November 24 parking post and the September 2 bear post); Adopted Codes & Manuals; About Us; Home Rule; Municipal Court, Pay Your Court Fine, What to Expect at Court and Contact the Municipal Court; Contractor Licensing; Building Permits & Inspections; Elevator Program. Ordinance No. 12, Series 2026: the home rule, sales tax and lodging tax passages.
- **Saved 2026 C.R.S., whole sections:** 13-10-103, 13-10-113; 24-33.5-2001, 2002, 2003, 2007; 29-20-111; 31-15-401(1)(c), (d)(I); 39-26-704(3)(a), (b).
- **Parents and topic keys:** read in a scratch join (`library.py join`): `no-sublet-assign`, `edu-rent-tax-co`, `edu-nuisance-co`, `landscaping-irrigation`, `snow-removal`, `edu-no-recycling-notice-rule-co`, `parking-vehicle-rules`, `pet-policy`, `edu-fire-code-standard-co`. Every pairing matches the VERIFIED municipal rows (Centennial, Lone Tree, Parker, Montrose; nuisance and pet rows elsewhere). The fireworks row's `fire-safety-grilling` under `edu-fire-code-standard-co` matches the seven VERIFIED fire rows (Adams County, Durango, Montrose County and others); Arvada's fireworks row sits under `prohibited-acts-renter` only because it is a social host row.
- **Quote check:** my own (`python3 -I`, lowercase alphanumerics, over the Greenwood Village `txt/` and the saved C.R.S.).
  - All 33 double-quoted passages in the 9 titles and bodies were found (36 after the fixes, all found).
  - 20 planted near-misses, all absent: six inches; 24 hours; four unrelated persons; a 4% lodging charge; $999 and $500 a day; a 12-month repeat period; 6 a.m.; 48 consecutive hours; three (6) months; dogs leashed "at all times"; "does not apply to waterfowl"; "no later than noon"; the primary dwelling "of the property's owner" with the leaseholder and accessory structure dropped; the fireworks exception without "fly through the air"; "Street parking is permitted unless"; one decal "per household"; five visitor permits; 29-20-111 "based on income"; "sixty consecutive days". Four planted positives found.
  - Every single-quoted passage the fixes add to notes and citation lines was found too.
- **Guard:** `check-local.py` passes on the live files, and on a scratch copy after the apply script.
- **Background work:** none was started.

## Result

- **Serious findings: 0.**
- **Minor findings: 13.** Eleven are fixed by the apply script (8 rows, 29 field edits; 2 citation lines edited, 1 removed, 4 added). Two are for the lead session: a missing contractor licensing row (m12) and a count in the log (m13).
- **No research or process wording** in any body or title (a scan for LEAD, Municode, 403, unread, corpus, fetched, shell, OCR, row, rule 80, SOP, Claude, drafted, saved, research, Cloudflare, "not read" found nothing). One body sentence speaks for the unread code ("the city's code sets that"); fixed in m2.
- **No flag is needed.** The drafter's reasoning holds: no state silence sentence is made untrue.
- **Status:** every row stays NEEDS_REVIEW (see "Which rows can be VERIFIED").

## What holds (row by row)

- **Short-term rentals:** the FAQ answer is quoted whole and exactly; the subletting clause sentence matches `no-sublet-assign` ("any short-term rental program such as Airbnb, VRBO"); the Englewood mailing-city sentence and the Street Boundary Guide match the Sales Tax page. "Even between leases" is supported for a home the landlord doesn't live in: between leases it is no one's primary dwelling, so the answer bars offering it (m1 keeps the accessory-structure case open).
- **Lodging tax:** 3% and 3% are right (Lodging Tax page; the Business Tax Licensing page and Ordinance No. 12 say the same). The single room rate, the three exemptions with their limits ("only", "in their governmental capacities only", "including the City"), no application fee and no renewal, monthly remitting, the $10 sales tax license and the no-sales returns all match. The 39-26-704(3)(b) paragraph is right: it quotes "based on the sales or use tax levied by the state", keeps the "expressly subjects" exception, and its cautious course holds for the stricter reading (a self-collected home rule tax that isn't "based on" the state's). Home rule is sourced to Ordinance No. 12 ("As a home-rule municipality") in the body and the About Us page in the citations.
- **Property maintenance:** every list item matches the page's residential list, including "This is not a complete list"; the construction hours match the Code Enforcement page, the FAQ and Adopted Codes (which lists the holidays). "Neighborhood Services Officer" for the page's "NSO" is supported by the Animal Control page. The enforcement sentence keeps both proactive triggers and drops the commercial section's "without an initial fine", rightly. $499 "each day the violation persists" and the judge's discretion are exact. The 31-15-401(1)(c) sentence matches the statute and the VERIFIED Montrose wording, and says Greenwood Village is a home rule city (About Us line in the row).
- **Weeds:** the eight-inch quote with its rural exception is exact; 7-4-10, the five weeds and "not a complete list" match; the dead or overgrown landscaping quote is exact; the landscaping clause sentence matches `landscaping-irrigation`.
- **Snow:** the quote is exact, including "(or front/side of a corner lot)"; the page's commercial list names "Snow Removal, Chapter 11, Article 1"; the snow clause paragraph matches `snow-removal`. Treating the owner as bound follows the page's "Owners, occupants, lessees, or any person in possession".
- **Trash:** Waste Connections, eligible residential properties, the every-other-week recycling, both container quotes (garage or screened location; not more than one day before, removed by midnight after), the FAQ's screening quote, the large item and hazardous waste lines and the bear post (Police News, September 2, 2026, stated as advice) all match. The habitability sentence matches `edu-no-recycling-notice-rule-co`.
- **Vehicles:** both Code Enforcement quotes are exact; the 72-hour limit is kept to an RV or trailer used as a dwelling and not owned by the property owner. Decals, visitor and temporary permits, no charge, the documents, non-transferable, revocation or citation, the August 3 emergency ordinances and the November 24 post ("remain in effect") all match. The parking clause sentence matches `parking-vehicle-rules`. The utility-bill course is a fair inference from "a utility bill showing the residence address".
- **Pets and wildlife:** every quote is exact (leash, barking with 7-8-100, rabies "three (3) months"); no breed rule, no dog registration, pet waste "ticket and a fine", the wildlife list "includes but is not limited to" with the bird exception, and the FAQ's chickens and bees. No penalty figure is stated, as the pages give none. No change.
- **Fireworks:** the use sentence is exact; sales, parks and open spaces and the fire ban match; 24-33.5-2007(1) is right ("within the corporate limits of any city or town"; "including permissible fireworks"; "no city or town shall permit or authorize"). The page's examples (sparklers, snakes, cones, fountains) are all on the state's list in 24-33.5-2001(11)(a)(I), (II), (VI), (VIII), and (11)(b) excludes aerial and audible ground devices, so the city's exception and the state's limit agree.
- **Citation lines:** all 54 have 10 fields, CRLF, jurisdiction 0833035; each READ note matches its source; each LEAD line names the Municode challenge or the unposted council records.

## Minor findings

Fixed by the apply script:

**m1. Short-term rentals: the title and first bullet drop the answer's "habitable accessory structure".**
- The FAQ bars offering property that "is not the primary dwelling unit or habitable accessory structure of the property's owner or leaseholder". The title ("Only at the Owner's or Leaseholder's Primary Residence") says only, which the answer doesn't.
- The bullet's "A home you lease to a tenant isn't your primary dwelling" misses the landlord who lives on the lot and rents out an accessory unit, which the answer may allow.
- Fix: title "Short-Term Rentals Only at an Owner's or Leaseholder's Primary Dwelling or Habitable Accessory Structure"; the bullet says "A home you lease to a tenant, and don't live in yourself" and adds that the answer names the "habitable accessory structure" without saying what it covers, so for a unit on the lot where you live, get the city's answer in writing first.

**m2. Short-term rentals: "allows" and "the city's code sets that".**
- The answer says what is unlawful; it doesn't "allow" a leaseholder's short-term rental (the code may set other conditions). Fix: "doesn't bar".
- "The city's code sets that" states what the unread code contains. Fix: dropped.

**m3. Short-term rentals: C.R.S. 29-20-111(3) read only in part (drafter's question 2).**
- The bullet quotes (3)'s first sentence but not its second: local governments keep occupancy limits "based only on" demonstrated health and safety standards or affordable housing program guidelines. It also doesn't say the rule reaches a home rule city ((4)), the very point for Greenwood Village. VERIFIED Mesa County states both.
- "For the courts" was framed too widely: a cap counting unrelated persons limits occupancy based on familial relationship on its face. What the text doesn't settle is only whether short-term guests "live together in a single dwelling".
- Fix: the bullet adds the retained limits and "(3), (4)", names home rule cities, and leaves for the courts only whether short-term guests "live together" in the home. The cautious course (keep each stay within the city's limit) holds for the stricter reading and stays.
- The row's C.R.S. 31-15-401(1)(c) citation line is removed: the body never uses it. The About Us line now supports the home rule words.

**m4. Lodging: the occupational privilege tax course (drafter's question 3).**
- Keep the bullet. The Business Tax Licensing page words the rule as "All businesses with a physical City of Greenwood Village address", and the OPT page gives a one-time $10 fee, no renewal, and "obtain an Occupational Privilege Tax License and file returns". "Ask the Tax Department" alone doesn't give a course that holds if the answer is yes.
- Fix: the bullet adds the Business Tax Licensing page's wording and the $10 fee, and the course becomes "get it and file the returns it calls for, or get the city Tax Department's answer in writing before deciding you don't need it". The OPT and Business Tax Licensing citation notes are updated.

**m5. Penalty paragraph (4 rows: maintenance, weeds, snow, vehicles): the abatement trigger is stated as a condition the page doesn't set.**
- The page: "In certain situations, it might be deemed necessary to mandate the abatement of a property, mainly if a risk to the surrounding environment, safety, or health exists"; then the city's expenses "would be levied as a municipal lien". The row's "Where a violation risks ..., the city may abate it" turns "mainly if" into the trigger.
- Fix: "In certain situations, mainly where a violation risks the surrounding environment, safety or health, abatement of the property may be ordered, and all the city's expenses in correcting the violation, administrative costs included, would be levied as a municipal lien against the property (same page)."

**m6. Property maintenance: noise complaints "by the ... Officer and police".**
- The page: "investigated by the NSO and GVPD, depending on the nature of the complaint". Fix: "Neighborhood Services Officer or police, depending on the complaint".

**m7. Property maintenance notes: the court-of-record question isn't unreadable (drafter's question 1).**
- The notes say no saved page shows whether the court is of record. Two saved pages point to it: Pay Your Court Fine lists "Maximum Penalty - Class 1 and 2 traffic offenses" of "$2,650 and/or 180 days in jail", and What to Expect at Court says "If the Judge imposes a jail sentence". Under 13-10-113(1.5) a court not of record may not jail anyone or fine over $300, a limit a home rule city can't supersede (13-10-103). So the court acts as a court of record, whose (1)(a) cap ($2,650, adjusted each January 1) is above $499.
- The body is right as worded: it states the page's figure and no state rule, so it needs no home rule sentence and no cap. Don't add (1.5).
- Fix: the notes sentence is rewritten with this reading (and records the Mayor's Message on the Supreme Court ruling as about theft and petty offense penalties, not stated); three READ lines are added to the maintenance row (the two court pages and C.R.S. 13-10-113(1), (1.5); 13-10-103). The weeds, snow and vehicles notes point to it.

**m8. Snow: no course for other property.**
- "For other property, read the code itself" leaves a duplex or apartment landlord without a course, and the page's commercial list also names "Snow Removal, Chapter 11, Article 1", so the code reaches beyond single-family homes.
- Fix: "The page states this rule for single-family residential property; it also lists snow removal (chapter 11, article 1) among the code sections for commercial property, so for any other property the cautious course is to clear an abutting sidewalk within the same 48 hours." The title ("Single-Family Homes: ...") says what the page says and stays.

**m9. Trash: the 7 a.m. curb time is given as a rule.**
- The Trash & Recycling page says "Please place your containers at the curb by 7 a.m. ... or you may risk missing your pickup": a service instruction. The title lists it beside the Code Enforcement page's rules.
- Fix: title "Trash and Recycling: Containers Kept Screened, Out No More Than a Day Before Pickup, and Back by Midnight"; the bullet becomes "The city asks that containers be ... , or the pickup may be missed". The lease course (out by 7 a.m., back by midnight) stays.

**m10. Vehicles: "unplated", and the permit district split (drafter's question 4).**
- The page's rule is "vehicles that do not display a valid license plate"; "unplated" drops the expired-plate case. Fix in the title and the course.
- The split isn't a fair reading. The page says the two emergency districts "will operate like the existing ones in Cherry Creek Village South and the southern portion of Cherry Creek North", then "Street parking is prohibited unless a valid permit is displayed on the vehicle". The row limited the ban to the two new districts, implying the existing ones are only time-limited.
- Fix: "The page says the Village on the Lake and Cherry Creek Village North districts operate like the existing ones, and that street parking is prohibited unless a valid permit is displayed on the vehicle." The course (tell the tenant if the home is in a district) holds either way.

**m11. Fireworks: "the state's limits apply" without saying what they are.**
- 24-33.5-2002(5) bars possessing or discharging any fireworks other than permissible fireworks anywhere in the state, except as 2002 and 2003 (permits, displays) provide; 2001(11)(b) excludes aerial devices and audible ground devices such as firecrackers.
- Fix: the sentence names that limit, cited to 24-33.5-2001(11) and 24-33.5-2002(5); the notes record the comparison; one READ line added. The title and the lease course stay.

For the lead session (not in the script):

**m12. A contractor licensing and building permit row is missing.** The Contractor Licensing page (saved, raw/p_2811_Contractor-Licensing.html) requires contractors to hold a city license "before starting work" (Level B residential $200, Level D individual trades including "house repair", roofing, fences, plumbing and mechanical work, $50 per activity; insurance minimums), and the Building Permits & Inspections page lists residential projects needing a permit (water heater replacement, window replacement, fences, decks, re-roofs and repairs over a certain size, electrical and plumbing work). Five places have a VERIFIED or drafted contractor row (Englewood, Arvada, Loveland, Frederick; Glendale in review) under `landlord-maintenance`. The log's "Considered, no row" names only construction site rules and building codes. Draft `edu-contractor-license-greenwood-village` (topic and parent `landlord-maintenance`) from those two pages before round 2, or record why not.

**m13. Log count.** The decision log and SOURCES.txt say /1323/Municipal-Code was challenged twice (16:26:50Z and 16:28:50Z). `fetch-log.tsv` has three 403s for it (16:19:20Z, 16:26:50Z, 16:28:50Z). The totals (9 403s) are right. Correct the log's sentence at the next edit; no row says it.

## The drafter's questions

1. **$499 a day without a state cap.** Right as worded. The question isn't unreadable: the court pages show jail sentences and a $2,650 maximum, which only a court of record may impose, so (1)(a)'s cap applies and $499 is under it (m7). Keep the body as it is; the general penalty section on Municode will confirm.
2. **"For the courts" on 29-20-111(3).** Keep it, narrowed: the text settles that a cap on unrelated persons is based on familial relationship; only whether short-term guests "live together" in a dwelling is open. State (3) whole, with (4)'s home rule reach (m3).
3. **The OPT bullet.** Keep it, with a course that holds if the license is required (m4). Dropping it would hide a published "all businesses" rule from a landlord who runs rentals through a business.
4. **The permit parking split.** Not quite: the page ties the street ban to districts that "operate like the existing ones" (m10).
5. **May/must, and/or, exceptions.** Checked in every row. Found: "mainly if" stated as the trigger (m5); "and" for "depending on" (m6); "allows" for "doesn't bar" (m2); a service instruction given as a rule (m9); "unplated" for "valid license plate" (m10). Kept right: the rural exception (weeds), "with permission of the property owner or occupant" and "not owned by the property owner" (RVs), "includes but is not limited to" and the bird exception (wildlife), the exemptions' "only" clauses (lodging), "This is not a complete list" (maintenance).

## Which rows can be VERIFIED

None yet: the drafter's log agrees, and so does Glendale's round 1. Every row rests on undated city pages that summarize a code no one has read, and four rows carry a penalty paragraph whose code section is unread. The dated pages (the November 24 post, Ordinance No. 12) don't carry a whole row. Each row can close once the Greenwood Village Municipal Code on Municode (library.municode.com/co/greenwood_village; refuses the shell, Chrome not tried) is read in Taylor's Chrome, one page at a time, and checked against the row:

| Row | Sections to read |
|---|---|
| Maintenance, weeds, snow, vehicles | The general penalty section and the municipal court chapter (court of record; $499; abatement and lien procedure) |
| Short-term rentals | The short-term rental definition (days), any license and penalty, and the "three unrelated persons" section with its history (amended after July 1, 2024?) and any household definition in chapter 16 |
| Lodging tax | The sales, use, lodging and occupational privilege tax chapter: "lodging services", any day threshold, whether residential rent is taxed, who is a business for the OPT |
| Property maintenance | Chapter 7 (articles 2, 6, 7; 7-2-210, 7-5-30) and 16-24-40 |
| Weeds | 7-4-10 and 16-21-2 |
| Snow | Chapter 11, article 1: the deadline and who it names for multi-family and commercial property |
| Trash | 7-2-210 (placement and screening) |
| Vehicles | Chapter 8, article 3 (districts, hours, street ban) and the inoperable vehicle and RV sections; the August 3, 2026 ordinances and the October 19 vote (CivicClerk) |
| Pets and wildlife | Chapter 7, article 8 (7-8-90 at large, 7-8-100, the wildlife feeding section, any chicken or bee rule) |
| Fireworks | Chapter 9, article 18 (9-18-20) |

A row can be VERIFIED when its sections say what the row says (or the row is narrowed to them). If Municode stays unreadable in Chrome too, the rows stay NEEDS_REVIEW and inactive.

## Rule 80: passages edited this round (read against their sources at the next round)

- **`edu-short-term-rental-greenwood-village`:** the title; "The answer doesn't say how short a stay must be to count."; the first bullet's two sentences ("A home you lease to a tenant, and don't live in yourself, ..." and "The answer also names the "habitable accessory structure" ..."); the tenant bullet's first sentence ("doesn't bar"); the 29-20-111 bullet through "... is for the courts;".
- **`edu-lodging-tax-greenwood-village`:** the Occupational privilege tax bullet.
- **`edu-property-maintenance-greenwood-village`, `edu-weeds-landscaping-greenwood-village`, `edu-sidewalk-snow-greenwood-village`, `edu-vehicles-parking-greenwood-village`:** the abatement sentence ("In certain situations, mainly where ...").
- **`edu-property-maintenance-greenwood-village`:** "... Neighborhood Services Officer or police, depending on the complaint."; the notes' court-of-record sentences.
- **`edu-sidewalk-snow-greenwood-village`:** "The page states this rule for single-family residential property; ... within the same 48 hours."
- **`edu-trash-containers-greenwood-village`:** the title; the Collection day bullet's first sentence.
- **`edu-vehicles-parking-greenwood-village`:** the title; "The page says the Village on the Lake and Cherry Creek Village North districts operate like the existing ones, ..."; "act promptly on an inoperable vehicle, or one without a valid license plate, ...".
- **`edu-fireworks-greenwood-village`:** "... so the state's limits apply in the city too: apart from the statute's exceptions, ..." through "(C.R.S. 24-33.5-2001(11), 24-33.5-2002(5))."; the notes' comparison sentence.
- **Notes in 8 rows** (all but pets): "Drafted ...; independent check pending ..." becomes "Drafted ... Check round 1 (2026-12-10) applied: <what>. Check rounds 2 and 3 (at most) pending, then rule 80 reads and the place spot-check." The snow row's "the row says the page covers single-family property only" is updated too.
- **Citation lines:** edited, the lodging row's Occupational Privilege Tax and Business Tax Licensing notes; removed, the short-term rental row's C.R.S. 31-15-401(1)(c) line; added (READ), the maintenance row's Pay Your Court Fine page, What to Expect at Court page and C.R.S. 13-10-113(1), (1.5); 13-10-103, and the fireworks row's C.R.S. 24-33.5-2001(11), 24-33.5-2002(5), 24-33.5-2003.
- **Not changed:** status and last_checked, in every row and line; topic keys and parents; the pets row.

## Apply script

- **Location:** `/tmp/claude-1000/s/073765674145/scratchpad/gv1/tools/apply-greenwood-village-r1.py`.
- **What it does:** edits named fields (title, bodyText, notes only) by row id in `local-clauses-CO.csv`, and edits, removes and inserts named citation lines in `citations-local-CO.csv`, against the live files.
- **Safeguards:**
  - Byte-exact, keeping LF in `local-clauses-CO.csv` and CRLF in `citations-local-CO.csv`; refuses a file with the wrong line endings.
  - Refuses any field edit whose old text isn't found exactly once (in the record and in the field), any edit that changes more than its field, any citation line not found exactly once by its prefix, any line edit whose old text isn't found exactly once in the line or that touches more than the notes field, any new line already present or not 10 fields.
  - Never edits status, last_checked, topic_key, parent_row or id. Writes nothing unless everything applies; refuses unrecognized arguments.
- **Tested on a scratch copy:**
  - 29 field edits, 2 line edits, 1 line removed and 4 lines inserted applied.
  - Only the 8 named records changed (739 rows, every other row identical); only the named citation lines changed (3,042 to 3,045 lines, no bare LF).
  - `check-local.py` passes. Quote check: 36 quotes, 36 found; every single-quoted passage added to notes and lines found.
  - A second run refuses (old text no longer found).

Usage (from any folder):

```
python3 -I /tmp/claude-1000/s/073765674145/scratchpad/gv1/tools/apply-greenwood-village-r1.py --dry-run
python3 -I /tmp/claude-1000/s/073765674145/scratchpad/gv1/tools/apply-greenwood-village-r1.py
```

(`--root DIR` points it at another copy of the repo; it defaults to /home/tsteinbaugh/property-manager-landlord-app.)
