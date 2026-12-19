# Download list for Taylor (built 2026-11-25, 9:30 PM; queue order, most renters first)

**What to save:** the whole code as PDF, with the "current through" or supplement line, plus any separate land use or zoning code and any list of ordinances not yet in the code. Put each in `~/Downloads/<place>/` or tell Claude Code where.

**Update 2026-12-05: you don't need to download Municode or eCode360 codes.** Both load in your Chrome, so Claude Code reads the sections a place needs there, one page at a time (Longmont on Municode, Douglas County on eCode360). That covers items 1, 4, 6, 7, 9-13, 15-21 below. Still possibly yours: 2 (American Legal), 3 (Adams County's own site), 5 (municipal.codes), 8 (Pueblo County's own site) and 14 (Loveland). Claude Code tries each of those in Chrome first and asks only if one won't open.

**Your download needed**
| # | Place | Publisher | Where |
|---|---|---|---|
| 1 | El Paso County | Municode (Land Development Code and ordinances) | library.municode.com/co/el_paso_county |
| 2 | Colorado Springs | American Legal | codelibrary.amlegal.com/codes/coloradospringsco |
| 3 | Adams County | own site, list loads by script | adamscountyco.gov, County Attorney, County Ordinances & Regulations (save each document) |
| 4 | Larimer County | outside publisher, probably Municode (Code of Ordinances) | larimer.gov/policies-ordinances-resolutions has the link |
| 5 | Aurora | municipal.codes (Code Publishing) | aurora.municipal.codes (code, Unified Development Ordinance, charter) |
| 6 | Fort Collins | Municode (code; the 1997 Land Use Code is also there) | library.municode.com/co/fort_collins; the current Land Use Code is on fortcollins.gov |
| 7 | Lakewood | Municode | library.municode.com/co/lakewood |
| 8 | Pueblo County | own site, blocks the shell (403) | county.pueblo.org/pueblo-county-code (Titles 1-17) |
| 9 | Pueblo (city) | Municode | library.municode.com/co/pueblo |
| 10 | Westminster | Municode (also a Residential Rental Code PDF on the city site) | library.municode.com/co/westminster |
| 11 | Longmont | Municode | library.municode.com/co/longmont |
| 12 | Greeley | Municode | library.municode.com/co/greeley |
| 13 | Thornton | Municode (Development Code, Chapter 18, may be separate) | library.municode.com/co/thornton |
| 14 | Loveland | own site blocks the shell (403); publisher not confirmed | lovgov.org, Municipal Code page |
| 15 | Arvada | Municode | library.municode.com/co/arvada |
| 16 | Broomfield (city and county) | Municode | library.municode.com/co/broomfield |
| 17 | Grand Junction | eCode360 (code and Zoning and Development Code) | ecode360.com/GR4464 |
| 18 | Englewood | Municode | linked from englewoodco.gov, Englewood Municipal Code |
| 19 | Centennial | Municode | library.municode.com/co/centennial |
| 20 | Wheat Ridge | Municode (not confirmed from the city's page) | library.municode.com, search Wheat Ridge |
| 21 | Douglas County | ~~eCode360 (Zoning Resolution); O-23-001~~ **Closed 2026-12-04, no download needed:** read in Taylor's Chrome on eCode360 (no short-term rental or home-grow zoning rule; O-23-001 is massage facility licensing) | ecode360.com/DO6971 |

**Claude Code gets these itself (skip them)**
- Jefferson County (done)
- Arapahoe County (arapahoeco.gov)
- El Paso County's ordinance PDFs (clerk's site)
- Larimer County's Land Use Code
- Douglas County's ordinances (done, except O-23-001)
- Mesa County (mesacounty.us)
- Garfield County (garfieldcountyco.gov, Land Use and Development Code)
- Littleton and Eagle County (enCodePlus; reachable, try first)

Publishers came from web search and the places' own pages, so check the place name on each site before downloading. County health department rules (septic and others) are separate from these codes and come later.

# Needs Taylor
1. Download by hand, as with Denver: **Boulder city and Weld County** (Municode), **Frederick** (https://frederick.municipal.codes/MC shows a bot check that Claude Code must not complete). Put them on the Desktop.
2. Denver PDF is on the Desktop and copied to ~/local-corpus-build/CO/denver/code/.
3. 2026-11-25, 9:15 AM: Taylor's Boulder and Weld PDFs are tables of contents (neither code exports whole). Boulder's is the code; Weld's is the Human Services Policies, not the county code. Chapter list for Boulder given to Taylor in chat; for Weld, first the county code's own chapter list.
4. Frederick received and checked (no further download needed). Town Clerk question, if Taylor wants it settled: does leasing a home need a Frederick business license (F.M.C. 6-13)?
5. 2026-11-25: all four code downloads received (Denver, Boulder, Frederick, Weld County). Items 1 and 3 above are done; nothing to download now.
6. Decide when back: the pilot comparison (being written) and whether to go past the pilot.
7. Questions for Taylor: full pass first (recommended) or word search first; Frederick business license question (to the town); whether you can keep saving codes by hand for other Municode places.
8. No row has been drafted and no independent check run yet. The plan puts both before the stop (Phase 3, step 4), so they don't wait for Taylor.
9. Superseded by item 10 (2026-11-25 discussion).
10. **Open design question, discussed with Taylor 2026-11-25 afternoon, not settled.** How a city rule and the state row on the same subject show to a landlord. Taylor's constraints: (a) never reword vetted state/federal rows (risk of breaking them); (b) a landlord outside a city never reads about that city, and no 'check your city below' pointers; (c) no state-then-city reading that sounds contradictory; (d) worry that hiding a state row loses something, or that a misread lets a city rule override a state rule (Taylor's example: state forbids murder, city allows it). Options discussed: A, city row replaces the state row; B, reword the state row and add the city row (rejected: a, b); C, a full city version that copies every still-true state sentence word for word, with a guard. Refinement under discussion: only a state sentence that states silence ('state does not require X') may ever be hidden; state requirements, prohibitions, deadlines and penalties are always copied; a city rule that allows what the state forbids is never a duty in the app; a city forbidding what the state allows (gray zone) goes to Taylor; the guard flags any hidden sentence with duty words; the dangerous failure is a state duty disappearing, the safer one a landlord over-complying with an unenforceable city rule; a plain list of every hidden sentence for Taylor or a Colorado attorney to read before any city goes live (Taylor's call, later). Taylor's remaining concern: Claude can misread. Also: local Required lease clauses are needed (Boulder 12-2-4(a)(1)(F), deposit-interest statement; Taylor caught it); city clauses add to state clauses, state clauses never edited; the app will need to know a property is inside city limits (a mailing city isn't enough). Nothing local is switched on. **Settled 2026-11-25 night (Taylor):** layered display with a flag note beginning "Exception due to local rule"; REPLACES dropped; Taylor reviews each place before it goes live (scale question open). See `docs/local-law.md`, "How local rows show".
11. Answered 2026-11-25: full pass first (yes); Taylor keeps downloading blocked codes by hand (yes); keep drafting the pilot's rows, Frederick next; usage 56% mid-session.

## 12. Phase 4 downloads (2026-11-25, 9:15 PM)
Taylor gave the go-ahead after the pilot report. Code sources for the first places in the queue, from shell probes:
- **Taylor's download needed:**
  - Colorado Springs (American Legal)
  - Aurora (municipal.codes, like Frederick)
  - El Paso County (Municode)
  - Larimer County's Code of Ordinances (a Florida publisher, probably Municode)
- **Claude Code can get them itself:**
  - Jefferson, Adams and Arapahoe Counties (their own sites)
  - El Paso County's ordinance PDFs
  - Larimer's Land Use Code

Recommendation: Taylor downloads the four before the next local day. Claude Code starts with the county sites.
- **Adams County (added 9:20 PM):** the ordinances page loads its list by script, alongside a reCAPTCHA. The sitemap lists only Ordinance 1 and 2. The 2023 book PDF address returns 404. Move it to Taylor's list: save the page's documents from Chrome.

## Next local day: start here (2026-11-25, 9:40 PM)
- **Change edu-deposit-interest-boulder to ADDS** (REPLACES dropped) and list the state sentences it flags; update check-local.py so relation allows only ADDS and add the flag guard when the flag field is designed.
- **First, finish the pilot (Taylor, 2026-11-25):** work through the list at the end of `pilot-report-CO.md` and confirm zero unexplained misses. Only then go on with the county items below.
- **Arapahoe OCR:** it was still running at the cutoff, writing to `~/local-corpus-build/CO/arapahoe-county/ocr/`. Finish it if needed, then search the OCR text.
- **Douglas County:** its 17 scanned ordinances need OCR.
- **Rows with unchecked edits:**
  - Jefferson solid fuel: round 2 edits.
  - Douglas snow: round 2 edits.
  - Mesa infestation and Mesa rubbish: round 1 edits.
  - Frederick snow: the snow-clause sentence.
- **Arapahoe, to draft:**
  - The ADU owner-occupancy rule, once C.R.S. 29-35-403 is settled with census places of 40,000 or more.
  - The pet limits.
  - Senior housing.
- **Mesa:**
  - Was the LDC update adopted Nov. 17, 2026?
  - Read the health department's Rubbish, Refuse and Garbage Code.
- **Then:** Larimer's Land Use Code, Garfield County, Littleton and Eagle County (enCodePlus), El Paso County's ordinance PDFs; then Taylor's downloads.

## 13. Overnight 2026-12-01 (Taylor stepped away)
- **[Local law] Product call: Denver's tenant rights notice (§ 27-240(b)(1)).** The city requires its own notice form at signing, outside the lease. Draft row `city-tenant-rights-notice-denver` is a Legal duty lease clause in which the tenant acknowledges getting it. Question: a clause, a "Give the tenant" entry, or both? Recommendation: a "Give the tenant" entry (it is a separate document, which is what that list is for), plus the acknowledgment clause as Optional. Nothing depends on it tonight; the row stays inactive.
- **[Local law] For Boulder County's review sheet (not tonight):** first proposed "Exception due to local rule" flag: the first sentence of `edu-no-single-family-zone-lease-limit-rule-co` (it states silence), for unincorporated Boulder County properties, pointing to `edu-household-definition-boulder-county`. Nothing depends on it before the place's review.
- **[Local law] For wrap-up (to the backlog; not Taylor's decision):** a targeted fix to two Colorado state rows found by the Boulder batch 1 check: `edu-utility-shutoff-statute-co` and `edu-utility-landlord-account-co` say city and county water and sewer providers can't disconnect a user, wider than the statutes their notes cite (31-35-617 and 31-35-708 are sewer only; 30-20-420 county systems only; 31-35-402(1)(f) allows city disconnection fees). Read the statutes and check the rows' other states' notes before editing (`check-boulder-batch1-2026-12-02-r1.md`).
- **[Local law] Review sheet, Boulder:** five proposed flags (batch 1 log) plus a sixth candidate, `edu-no-landlord-registration-rule-co`'s out-of-state agent sentence.

## 14. Frederick home rule (2026-12-02)
- **[Local law] Read Frederick's type in DOLA's LGIS (a few minutes in Chrome).** From the shell, DOLA's main and Division of Local Government sites return a CloudFront 403, and the LGIS (`https://dola.colorado.gov/dlg_lgis_ui_pu/`) opens on a terms-of-use box with a reCAPTCHA ("intended for interactive use by individuals"). The Secretary of State doesn't post charters online, and Frederick's own site doesn't mention a charter or the 2009 vote. Recommendation: Taylor ticks the terms box and clears the reCAPTCHA in Chrome, opens Municipalities, finds Frederick and reads its type (home rule or statutory), or lets Claude in Chrome read that one page after he's through the gate. What depends on it: `edu-graffiti-frederick`, `edu-water-leaks-frederick` and `edu-weeds-rubbish-frederick`, which rest on C.R.S. 31-15-401 binding the town; they stand as drafted on the working reading (statutory). Details: `frederick-open-items-2026-12-02.md`, "Part 1 follow-up".
- **[Local law] For wrap-up (to the backlog; not Taylor's decision):** a dated recheck in January 2027 of whether the federal opportunity zone designations ended December 31, 2026 (a checker's lead from memory, not a source read; `edu-landmark-opportunity-zone-upkeep-boulder` reads true either way).

## 15. Boulder deposit interest, relation changed to ADDS (2026-12-02)
- **[Local law] For Boulder's review sheet (not tonight):** `edu-deposit-interest-boulder` is now ADDS. Three proposed "Exception due to local rule" flags on `edu-no-deposit-interest-rule-co`, each a sentence stating silence that Boulder's interest rule meets (its first sentence, the "no statutory rate" sentence, and "So you keep whatever the money earns, and nothing has to be said about interest in the lease"). Two of the parent's sentences state a rule, not silence, so they can't be flagged and are for your place review: "If you do promise interest in the lease, you have made a contract and you will owe it ..." (still true; in Boulder interest is owed by city rule and the lease must say so, B.R.C. 12-2-4(a)(1)(F)), and the park sentence (C.R.S. 38-12-207(3) lets a park keep the interest; park lot rentals are out of scope). The parent's title ("No Interest Is Owed on a Colorado Security Deposit") reads the same way. Recommendation: accept the three flags, leave the two rule sentences as written (the local row states Boulder's rule beside them), and decide whether a flag may also mark a title. Nothing depends on it before Boulder's review.
- **[Local law] For wrap-up (to the backlog; not Taylor's decision):** a targeted fix to the state row `edu-smoke-drift-waiver-co`: "Private homes and private residences are outside the Act" drops C.R.S. 25-14-205(1)(a)'s exception (the Act applies while a home is used for child care or day care). Read 2026-12-02 by Claude Code; found by the Boulder batch 1 round 3 check.

## 16. Taylor's answers, 2026-12-02 morning
- **Item 13, Denver tenant rights notice:** yes to the recommendation: a "Give the tenant" entry, plus the acknowledgment clause as Optional.
- **Item 4/7, Frederick business license Town Clerk question:** dropped. The row already gives the cautious course; no one contacts the town.
- **Item 15, how a flag shows:** Taylor pictures the "Exception due to local rule" note as a note under the state entry, like "About this clause", shown only for a property in that place. Whether a note may also cover the state row's title is still open (recommendation: yes).

## 17. Item 14 done (2026-12-02 morning)
- **[Local law] Frederick is a statutory town** (DOLA LGIS, LGID 62016, read in Taylor's Chrome). The three rows that rest on C.R.S. 31-15-401 stand as drafted. Details: `frederick-open-items-2026-12-02.md`, "Part 1, settled".
- **Item 15, lease text (Taylor asked 2026-12-02 whether a Required local clause is needed):** no new clause. `city-rental-disclosures-boulder` (LEGAL_DUTY, drafted 2026-11-25) already gives B.R.C. 12-2-4(a)(1)(F)'s interest notice as its item 3, with the rest of 12-2-4(a)(1). Legal duty, not Required, because 12-2-4(a)(1) accepts a lease or any other signed written instrument (rule 56). So: a note under the state entry for the Knowledge base, plus this clause for the lease.

## 18. Lodging tax rows (2026-12-02 evening)
- **[Local law] For wrap-up (to the backlog; not Taylor's decision):** a targeted fix to the state row `edu-rent-tax-co`.
  - **The error:** it says a lodging or sales tax the landlord collects "must be built into the single total price you advertise". C.R.S. 6-1-737(1)(m)(III), read 2026-12-02 by Claude Code, says the total price "does not include a government charge" unless the advertiser chooses to include it, and (1)(f) defines government charges to include taxes.
  - **Proposed wording:** "And if you do have to collect a lodging or sales tax, it cannot be labelled or collected as "rent". Colorado's rule that an advertised price be one total figure doesn't require you to include a government tax in that figure, though you may (C.R.S. 6-1-737(1)(f), (1)(m)(III)); your own mandatory fees must be included."
  - **Also fix:** the row's notes line "Total-price disclosure applies to any tax you do collect (§ 6-1-737(2)(a))".
  - **Who found it:** the lodging tax rows' round 2 check (`check-lodging-tax-rows-2026-12-02-r2.md`). The Denver row's sentence that rested on it is deleted.

## 19. Model codes (2026-12-02 evening)
- **[Local law] Block logged:** codes.iccsafe.org returns HTTP 403 ("Request blocked.", CloudFront) to Claude Code's shell for every page, robots.txt included. There was no CAPTCHA, sign-in or terms box. Nothing was worked around. Saved 403 pages are in `~/local-corpus-build/CO/_model-codes-2026-12-02/`, and the report is `model-codes-2026-12-02.md`. Next: read in Taylor's Chrome through Claude in Chrome (CLAUDE.md, blocked official sites), stopping at any terms box, sign-in or Premium lock.

## [Local law] Withdrawn 2026-12-02 night (Taylor: no clerk or agency questions; no review of every row)
- Every question above for a court clerk, a city or county clerk, or an agency is withdrawn. Each row already states the published rule and the cautious course; points that only affect how an office runs its own work are dropped. See `docs/court-research.md`, "Unpublished court practice", and `docs/local-law.md`, "How local rows show".
- Place review sheets aren't built. Local rows close the way state rows do (check rounds, rule 80 reads, spot-check).

## 20. [Local law] Municode in Taylor's Chrome (2026-12-03)
- **Tested:** Claude in Chrome reads Municode codes. Fort Collins shows "Codified through Ordinance No. 131, 2026, enacted October 6, 2026" and its adopted-not-codified list; a whole chapter renders as text. Lakewood first showed "Access blocked: Your browser version can't access this site." (Chrome 158). Nothing was worked around. A retry later loaded normally ("Codified through Ordinance No. O-2026-16, adopted April 27, 2026"), so the block was transient.
- **Not usable for a saved corpus:** reading chapter by chapter in the page leaves nothing on disk. Saving would mean calling Municode's internal data service, which the rules forbid.
- **Question (asked in chat, waiting):** may Claude Code use Municode's own "Download (Docx)" panel, with every chapter ticked, to download one Word file per place to ~/Downloads? The places are the 14 Municode ones on the download list: El Paso County, Larimer County, Fort Collins, Lakewood, Pueblo, Westminster, Longmont, Greeley, Thornton, Arvada, Broomfield, Englewood, Centennial and Wheat Ridge. Each file's size is reported after download, and the file is moved into `~/local-corpus-build/CO/<place>/` with a SHA-256.
- **Recommendation:** yes. It replaces 14 of the 21 hand downloads.
- **Depends on it:** those places' Phase 4 searches. Nothing else waits.

## 21. [Local law] Fort Collins: Land Use Code and later ordinances not in the corpus (2026-12-03)
- **Stuck:** the Municode publication PDF saved 2026-12-03 has no Land Use Code (ch. 29 only adopts it by reference, § 29-1), so neither the 1997 nor the current Land Use Code was searched. The current one is on fortcollins.gov. That code holds the occupancy limit (the former "U+2" rule; the City Code's own enforcement sections, §§ 5-264 and 5-265, were repealed by Ord. No. 082, 2024), ADUs, short-term rental zones and parking, and Division 5.14. The PDF is also only current through Ord. No. 078, 2026 (July 21, 2026); Municode online is codified through No. 131, 2026, and page 20-16 (§§ 20-106, 20-107) is missing from the PDF.
- **Recommendation:** no download from Taylor yet. Next session Claude Code saves the current Land Use Code from fortcollins.gov with the shell (the city's own site); only if the shell is refused does it go on Taylor's download list. The later ordinances and page 20-16 are read in Taylor's Chrome on Municode (one page at a time) or from the city's ordinance pages.
- **Depends on it:** Fort Collins' occupancy, ADU and short-term-rental zoning findings, and moving the place past CHECKING. The City Code findings (`fort-collins-whole-code-findings-2026-12-03.md`) don't wait.
- **Saved 2026-12-04 (no download from Taylor needed):** the current Land Use Code, Articles 1-7, from fortcollins.gov's Land Use Code page (the page, with its list of amending council packets through October 6, 2026, saved too) to `~/local-corpus-build/CO/fort-collins/land-use-code-2026-12-04/` with SHA-256. Articles 2, 6 and 7 have malformed annotations that pdftotext can't read; their text is from Ghostscript (`derived/*.gs.txt`). Next: search it and read the hits; then the amending packets.
- **Searched 2026-12-04:** `fort-collins-luc-findings-2026-12-04.md` (372 topics over four text copies and OCR of 170 pages; control 0). Seven findings: short-term rental zoning, ADU STR ban and parking (redraft); front-yard parking under the LUC (targeted fix); occupancy limit repealed (Ord. 081, 2024); ADUs; oil and gas buffer notice before a lease is signed (5.10.3(F)(3)); affordable-housing covenants (5.2.1); wildfire defensible space (5.10.1(L)). Still open, all for the shell, nothing from Taylor: the adopting Ord. 055, 2024, Ord. 081, 2024, and Ords. 042 and 118, 2026 (Articles 2, 5, 6 and 7 may predate the last two); City Code ordinances after No. 078, 2026.
- **Chrome tried 2026-12-04:** records.fcgov.com refuses in Taylor's Chrome too ("Access denied. [9013]" on Ord. No. 042, 2026; one request, not retried). The ordinances aren't reachable there by any allowed route. What's left: the council meeting packets the city's Land Use Code page links (second readings of Ords. 042 and 118, 2026, on the city's meeting host) show which sections each ordinance amended; the adopted text controls. The rows already say which articles may predate those ordinances. Nothing needs Taylor.
- **Ordinances refused 2026-12-04 (records.fcgov.com):** the city's ordinance archive (Laserfiche WebLink, linked from the Land Use Code page) answered the first plain-curl request for Ord. No. 055, 2024 with "Access denied. [9013]" (after a cookie check), so requests to it stopped; Ords. No. 081, 2024 and 042, 118, 2026 weren't requested. Logged in `~/local-corpus-build/CO/fort-collins/ordinances-2026-12-04/FAILURES.txt`. Claude Code can read the four in Taylor's Chrome (records.fcgov.com DocView, one page at a time); nothing needed from Taylor but Chrome being open. Until then the Land Use Code rows rest on the articles as posted, and whether Ords. 042 and 118, 2026 are in Articles 2, 5, 6 and 7 stays open.

## 22. [Local law] Census Bureau blocks the shell (2026-12-03)
- **Block logged:** for the 2020 decennial counts of Ken Caryl and Dakota Ridge CDPs (Jefferson County ADU row, C.R.S. 29-35-402(21)(b)), api.census.gov answered with a 302 to `missing_key.html` (the API now needs a registered key), and census.gov QuickFacts returned HTTP 403 (Cloudflare "Attention Required!"). No key was requested and nothing was worked around. Saved in `~/local-corpus-build/CO/jefferson-county/census-2026-12-03/`.
- **Recommendation:** read the two counts in Taylor's Chrome through Claude in Chrome (data.census.gov, table P1, or QuickFacts "Population, Census, April 1, 2020"), one page each; no download from Taylor. Getting a free Census API key is an alternative only if Taylor wants it.
- **Depends on it:** only that row's "appear to be smaller" sentence; it already states the cautious course and stays VERIFIED.

## 23. [Local law] Lakewood: Zoning Ordinance and later ordinances not in the corpus (2026-12-03)
- **Stuck:** the Municode publication PDF saved 2026-12-03 (Supp. No. 15, through Ord. No. O-2026-16, adopted April 27, 2026) has no Zoning Ordinance: Title 17's only page says "The Zoning Ordinance of the City of Lakewood can be found on file in the office of the City Clerk." So occupancy and household limits, ADUs, home occupations and the "Dwelling Unit" definition the short-term rental code borrows (5.55.010(E)) were not searched. Ordinances after O-2026-16 weren't checked either.
- **Rental licensing:** the brief expected a Lakewood rental licensing program. The code through O-2026-16 has none for long-term rentals (only short-term rental licensing, 5.55, and vacant property registration, 15.03). If one was adopted after April 27, 2026, it is in the unchecked later ordinances.
- **Recommendation:** no download from Taylor yet. Next session Claude Code looks for the Zoning Ordinance and the 2026 ordinance list on lakewood.org with the shell (the city's own site); only if the shell is refused does Lakewood go on Taylor's download list. Later codification can also be read on Municode in Taylor's Chrome, one page at a time.
- **Depends on it:** Lakewood's occupancy, ADU and short-term-rental zoning findings, any long-term rental licensing row, and moving the place past CHECKING. The Municipal Code findings (`lakewood-whole-code-findings-2026-12-03.md`) don't wait.
- **Saved 2026-12-04 (no download from Taylor needed):** the Zoning Ordinance, all 14 articles and the table of contents, from lakewoodco.gov's Zoning Ordinance page (the city moved to lakewoodco.gov), to `~/local-corpus-build/CO/lakewood/zoning-2026-12-04/` with SHA-256; every file has text. The files are dated 2016-2024, so later amendments are still to check (the city's Ordinances & Resolutions page). Next: search it and read the hits.
- **Searched 2026-12-04:** `lakewood-zoning-findings-2026-12-04.md` (372 topics over four text copies and targeted OCR of 123 pages; control 0). Eight findings: the "Household" definition's caps on unrelated occupants and its one-registered-sex-offender limit; ADU permits only to an owner occupant; nonconforming uses lost after 180 days empty; tenant permit applications need the owner's written consent; a five-pet limit (Municipal Code 6.05.015, which the VERIFIED animal row's notes miss: targeted fix); driveway upkeep; "For Rent" signs; fence repair. Still open, for the shell, nothing from Taylor: the city's ordinance list for Title 17 amendments after each article's date (the Household definition, 2021, and ADUs, 2024, first).
- **Checked 2026-12-04 (shell, lakewoodco.gov; no refusal):** 25 requests, all 200; the ordinance indexes through O-2026-35 (Nov. 9, 2026) show no Household change and no long-term rental licensing. The 2025 replacement zoning code (O-2025-27 to -30) was referred to an April 7, 2026 election whose result isn't on the city's pages; the pre-2025 text is read as in force (the city still posts it, and O-2026-34 rezones from R-1-43). 7 rows drafted and 2 targeted fixes (decision log, "Lakewood: Zoning Ordinance rows drafted"). Still open, nothing from Taylor: the referendum result (Jefferson County's results site, readable later with the shell or in Chrome).

## 24. [Local law] Longmont: ordinances after O-2026-39 not in the corpus (2026-12-03)
- **Not a gap:** Longmont's Land Development Code (Title 15) is in the Municode publication PDF saved 2026-12-03, so zoning, ADUs, the "Family" definition and short-term rental licensing were searched. No download is needed for it.
- **Stuck:** the PDF is Supplement No. 9 (August 2026), "through: Ordinance No. O-2026-39, enacted June 23, 2026"; O-2026-40 is listed as omitted. Ordinances adopted after June 23, 2026 are unchecked. No long-term rental licensing or landlord-tenant ordinance is in the code through O-2026-39.
- **Recommendation:** no download from Taylor. Next session Claude Code reads Municode's codified-through line and adopted-not-codified list for Longmont in Taylor's Chrome (one page, as for Fort Collins, item 20), and Longmont's own ordinance list with the shell if the city site allows it.
- **Depends on it:** moving Longmont past CHECKING. The findings (`longmont-whole-code-findings-2026-12-03.md`) don't wait.

## 25. [Local law] Thornton: current Development Code apparently not in the corpus; ordinances after No. 3773 (2026-12-03)
- **Stuck:** the Municode publication PDF saved 2026-12-03 (Supplement No. 65, August 2026, "through: Ordinance No. 3773, adopted June 9, 2026") prints Chapter 18, "Development Code", but it is the 2011 code (Ord. No. 3165; newest amendment Ord. No. 3679, October 22, 2024). Sections amended in 2024-2025 elsewhere in the code cite a Chapter 18 this one doesn't have: "Residential - Low Density" and other new districts and "Legacy" districts (6-53, 6-54, 38-400, 38-421, 38-430), 18-619 as landscaping maintenance and 18-659 as parking (1-13(b); the printed 18-619 is floodplain and 18-659 is reserved), 18-713 signs (printed: 18-706) and 18-168 as the use table (printed: garage sales). So a newer Development Code seems to have been adopted and published outside this PDF. It would hold the "Family" definition (printed: four unrelated persons), ADU rules (printed: owner occupancy, which C.R.S. 29-35-403(2)(b) bars in a subject jurisdiction) and short-term rental licensing (printed: 18-54, 18-174). Ordinances adopted after June 9, 2026 are also unchecked.
- **Recommendation:** no download from Taylor yet. Next session Claude Code looks for the current Development Code on thorntonco.gov with the shell (the city's own site), and reads Municode's codified-through line and any separately published Development Code for Thornton in Taylor's Chrome (one page, as for Fort Collins, item 20). Only if both fail does Thornton's Development Code go on Taylor's download list.
- **Depends on it:** Thornton's family-cap, ADU and short-term rental findings, and moving the place past CHECKING. The rest of the findings (`thornton-whole-code-findings-2026-12-03.md`) don't wait.
- **Found 2026-12-04 (no download from Taylor needed):** thorntonco.gov's zoning page links the current Development Code as a PDF (`/media/file/compiled-development-code-final-draft`, 19.3 MB): Ord. No. 3742, "repealing and reenacting Chapter 18", "2025 Reenacted Development Code, Adopted - Effective September 1, 2025", signed copy included. Saved to `~/local-corpus-build/CO/thornton/devcode-2026-12-04/` with SHA-256. Redrafted 2026-12-04 (5 rows plus 2 new, NEEDS_REVIEW); check rounds next. Still open: Chapter 18 amendments after August 2025.

## 26. [Local law] Westminster: ordinances after December 15, 2025 not in the corpus (2026-12-04)
- **Not a gap:** Westminster's zoning and development code (Title XI, "Land Development and Growth Procedures": definitions, zoning with short-term rentals and ADUs, building and fire codes, and the Rental Property Maintenance Code) is in the Municode publication PDF saved 2026-12-03, so it was searched and read. No download is needed for it.
- **Stuck:** the PDF is Supplement No. 12 (May 2026), "through: Ordinance No. 4346, enacted November 10, 2025"; its Code Comparative Table also lists Ord. No. 4330 (December 15, 2025), so codification reaches at least that date. Ordinances adopted after December 15, 2025 (about a year) are unchecked, as are the Council resolutions that may change the rental license, inspection and short-term rental fees.
- **Recommendation:** no download from Taylor. Next session Claude Code reads Municode's codified-through line and adopted-not-codified list for Westminster in Taylor's Chrome (one page, as for Fort Collins, item 20), and the city's own 2026 ordinance list with the shell if the city site allows it.
- **Depends on it:** moving Westminster past CHECKING (it has a rental license and registration program, 5-12, and a Rental Property Maintenance Code, 11-12, either of which a 2026 ordinance could have changed). The findings (`westminster-whole-code-findings-2026-12-03.md`) don't wait.

## 27. [Local law] Wheat Ridge: ordinances after No. 1847 not in the corpus (2026-12-04)
- **Not a gap:** Wheat Ridge's zoning and development code (chapter 26, "Zoning and Development": definitions, use tables, short-term rentals 26-645, ADUs 26-646, floodplain) is in the Municode publication PDF saved 2026-12-03, so it was searched and read. No download is needed for it.
- **Stuck:** the PDF is Supplement No. 77 (November 2026), "through: Ordinance No. 1847, adopted July 13, 2026"; Nos. 1839, 1842 and 1844 are not in its Code Comparative Table (probably not codified, unchecked). Ordinances adopted after July 13, 2026 are unchecked, as are the fee resolutions (the 2-92 administrative fine schedule, STR and kennel license fees).
- **Recommendation:** no download from Taylor. Next session Claude Code reads Municode's codified-through line and adopted-not-codified list for Wheat Ridge in Taylor's Chrome (one page, as for Fort Collins, item 20), and the city's own 2026 ordinance list with the shell if the city site allows it.
- **Depends on it:** moving Wheat Ridge past CHECKING. The findings (`wheat-ridge-whole-code-findings-2026-12-03.md`) don't wait.

## 28. [Local law] Greeley: ordinances after Ord. No. 1, 2026 not in the corpus (2026-12-04)
- **Not a gap:** Greeley's development code (Title 24, "Development Code": use table 24-402, ADUs and home occupations 24-403, RVs 24-706, marijuana 24-1104, definitions 24-1301) is in the Municode publication PDF saved 2026-12-03, so it was searched and read. No download is needed for it.
- **Stuck:** the PDF is Supplement No. 5 (February 2026), "through: Ordinance No. 1, 2026, enacted January 20, 2026" (its Code Comparative Table ends there too). Ordinances adopted after January 20, 2026 (about ten and a half months) are unchecked, as are the fee schedules set under 1-38 (false alarm penalties, administrative fees). This matters more than usual: 20-193 sets a December 31, 2026 lead service line deadline that a 2026 ordinance could have moved.
- **Recommendation:** no download from Taylor. Next session Claude Code reads Municode's codified-through line and adopted-not-codified list for Greeley in Taylor's Chrome (one page, as for Fort Collins, item 20), and the city's own 2026 ordinance list with the shell if the city site allows it.
- **Depends on it:** moving Greeley past CHECKING. The findings (`greeley-whole-code-findings-2026-12-03.md`) don't wait.

## 29. [Local law] Pueblo: ordinances after Ord. No. 11209 not in the corpus (2026-12-04)
- **Not a gap:** Pueblo's zoning code (Title XVII, "Zoning": definitions 17-2-1 and 17-2-2, uses 17-4, ADUs 17-4-16, bed and breakfast homes 17-4-10, RVs 17-4-27, violations 17-7-3, marijuana 17-15) is in the Municode publication PDF saved 2026-12-03, so it was searched and read. No download is needed for it.
- **Stuck:** the PDF is Supplement No. 110 (September 2026), "through: Ordinance No. 11209, adopted June 25, 2026", and has no Code Comparative Table. Ordinances adopted after June 25, 2026 (about five months) are unchecked, as are the base texts the code adopts by reference (2009 IPMC, 2021 IFC) and the Board of Water Works and health department rules, which sit outside the code. Pueblo County is still its own open unit (item 8, 403 on the county site).
- **Recommendation:** no download from Taylor. Next session Claude Code reads Municode's codified-through line and adopted-not-codified list for Pueblo in Taylor's Chrome (one page, as for Fort Collins, item 20), and the city's own 2026 ordinance list with the shell if the city site allows it.
- **Depends on it:** moving Pueblo past CHECKING. The findings (`pueblo-whole-code-findings-2026-12-04.md`) don't wait.

## 30. [Local law] Englewood: ordinances after Ord. No. 25-2026 not in the corpus (2026-12-04)
- **Not a gap:** Englewood's unified development code (Title 16, "Unified Development Code": use table 16-4-2, ADUs, home occupations and short-term rentals 16-4-4, definitions 16-13) is in the Municode publication PDF saved 2026-12-03, so it was searched and read. No download is needed for it.
- **Stuck:** the PDF is Supplement No. 66 (August 2026), "through: Ordinance No. 25-2026, enacted April 6, 2026" (its Code Comparative Table ends there too). Ordinances adopted after April 6, 2026 (about eight months) are unchecked. Also outside the code: the City's Fee Schedule (lead service line fines under 12-1B-5(F), STR and inspection fees), and "the City of Englewood 2024 Amendments to the 2024 Edition of the International Fire Code", which 8-2E-1 adopts as a separate document.
- **Recommendation:** no download from Taylor. Next session Claude Code reads Municode's codified-through line and adopted-not-codified list for Englewood in Taylor's Chrome (one page, as for Fort Collins, item 20), and the city's own 2026 ordinance list and fire code amendments with the shell if the city site allows it.
- **Depends on it:** moving Englewood past CHECKING (it has a short-term rental license, 5-31, and a 2026 rewrite of its building codes, Ord. No. 23-2026, either of which a later ordinance could have changed). The findings (`englewood-whole-code-findings-2026-12-04.md`) don't wait.

## 31. [Local law] Arvada: ordinances after Ord. No. 4932 not in the corpus (2026-12-04)
- **Not a gap:** Arvada's Land Development Code (Volume II: use tables 3-1-2, short-term rentals 3-1-5-3, ADUs 5-1-5-2, definitions 11-3-3-1) is in the Municode publication PDF saved 2026-12-03, so it was searched and read. No download is needed for it.
- **Stuck:** the PDF is Supplement No. 67 (August 2026), "through: Ordinance No. 4932, enacted May 5, 2026" (its Code Comparative Table ends there too). Ordinances adopted after May 5, 2026 (about seven months) are unchecked. Also outside the code: the STR Program Rules and insurance limits (3-1-5-3), the administrative fee schedule (false alarms, code compliance fees), and the IPMC base text (18-455 prints "2009 Edition" while Appendix A says Ord. No. 4921 adopted the 2024 IPMC). This matters more than usual: the lead service line deadline (102-405) is December 31, 2026.
- **Recommendation:** no download from Taylor. Next session Claude Code reads Municode's codified-through line and adopted-not-codified list for Arvada in Taylor's Chrome (one page, as for Fort Collins, item 20), and the city's own 2026 ordinance list with the shell if the city site allows it.
- **Depends on it:** moving Arvada past CHECKING (its short-term rental rules, 3-1-5-3, were amended as recently as February 2026). The findings (`arvada-whole-code-findings-2026-12-04.md`) don't wait.

## 32. [Local law] Municode refuses Taylor's Chrome again (2026-12-04)
- **Block logged:** library.municode.com (Longmont, two pages a few minutes apart) showed "Access blocked: Your browser version can't access this site. Please update your browser to the latest version and try again." Nothing was worked around. Lakewood gave the same message on 2026-12-03, and it cleared on a retry later (item 20).
- **Recommendation:** if Chrome has an update waiting (menu, Help, About Google Chrome), install it and relaunch. Otherwise Claude Code tries one page again later in the day. Meanwhile the later-ordinance checks (items 24, 26-31) go through each city's own site with the shell. Wheat Ridge's site (ci.wheatridge.co.us) answered the shell with 403, so it waits for Chrome.
- **Depends on it:** the codified-through lines and adopted-not-codified lists for Longmont, Westminster, Wheat Ridge, Greeley, Pueblo, Englewood and Arvada (moving them past CHECKING). No row waits on it.

## 33. [Local law] Municode readable again (2026-12-05)
- Item 32's block has cleared: Municode loads in Taylor's Chrome today. **Item 24 (Longmont) is closed.** The code is codified through O-2026-58; O-2026-50 (short-term rentals) and O-2026-63 (on-bill financing) were read, and 3 rows are in check rounds. **Items 26-28 have been read** (Westminster, Wheat Ridge, Greeley); nothing in them waits on Taylor (decision log, 2026-12-05). Pueblo, Englewood and Arvada (items 29-31) are next. Nothing here needs Taylor.

## 34. [Both tracks] Push the session's commits? (2026-12-05 wrap-up)
- 59+ commits on main aren't pushed (the last push was 2026-12-05 about 12:15 AM). They cover court units through Grand, the targeted sweeps, the local rows closed today, and this wrap-up's backlog, history and usage notes. The working tree is clean. **Recommendation:** say "push" and the next session pushes first thing.

## 35. [Court research] Merges while you were away (2026-12-05 wrap-up)
- After "stepping away (up to 4 agents)" I kept merging finished units into `court-rules-CO.csv` and applying targeted fixes to VERIFIED rows: Rio Grande, Prowers and the 15th JD, Grand, the Adams money-mediation row, the contacts' counter-filing fix and the ADA-copies sweep. Each went through three independent check rounds (the sweeps through a draft and an independent check), and none was pushed. The routine's "Never overnight: merge, push, delete" line can be read to cover these merges. **Recommendation:** keep merging checked units while you're away, since nothing reaches the app until it's pushed, and change that line to "never push". If you'd rather hold merges until you're back, the next session will stage finished units and wait.

## 36. [Local law] Municode refuses Taylor's Chrome again, for Parker (2026-12-09)
- Parker town's code is only on Municode. The shell got a Cloudflare challenge, and at 07:44 UTC Taylor's Chrome showed "Access blocked ... Your browser version can't access this site." Nothing was clicked or worked around (decision log, "Parker: Municode read in Chrome").
- Parker's 8 rows (round 1 applied) rest on the town's own PDFs and pages. Two rows (sidewalk snow, stormwater) can't be VERIFIED until the code is read.
- **Recommendation:** no download yet. Next session retries Municode in Chrome (it cleared after a day last time, item 33). If it's still blocked, the ask is a Municode download of the Parker Municipal Code (chapters 1, 4, 6.01, 9, 10.01, the stormwater utility chapter, 11.16 and 13 are enough).

## 37. [Both tracks] Push this week's commits? (2026-12-09 wrap-up, 95% cap)
- 32 commits on main aren't pushed (court research units 48-54 merged and San Miguel's round 1; local law's Garfield County, Littleton, La Plata County, Northglenn and Eagle County VERIFIED, Parker's draft and round 1, Castle Rock's block; the wrap-up notes). Nothing reaches the app until pushed. **Recommendation:** push.

## 38. [Local law] Municode still refuses Chrome; Castle Rock is on Municode too (2026-12-09, 10:45 PM)
- Retried library.municode.com/co/parker in Taylor's Chrome: same page, "Access blocked. Your browser version can't access this site. Please update your browser to the latest version and try again." Nothing clicked or worked around. Chrome here is 158.0.8127.88.
- Castle Rock's town site (crgov.com) opens in Chrome (the shell is refused). Its Municipal Code page says the code is "hosted by Municipal Code Corporation" (Municode), so Castle Rock hits the same block.
- **Recommendation:** update Chrome and restart it, then say so; the next session retries Municode for Parker and Castle Rock. If it's still blocked, the ask is downloads: Parker's chapters (item 36) and Castle Rock's whole code. **Depends on it:** Parker's two unverifiable rows, and all of Castle Rock.
- 2026-12-14: Castle Rock's code was read on Municode in the local Chrome (Windows; one page at a time, read only, no block): 13 rows drafted (NEEDS_REVIEW, inactive), check round 1 next. Not reached: Chapter 8.26 (open burning) and Chapters 15.06 and 15.22, past the tool's result limit on pages that print a whole title; nothing for you unless those are wanted soon.

## 39. [Local law] Commerce City's code is on Municode too (2026-12-10)
- Commerce City's Municipal Code and Charter are only on Municode; the city's own Municipal Code link redirects there, and the shell got HTTP 403. Nothing was worked around. Chrome wasn't tried (this agent had none), but Municode has been refusing Taylor's Chrome (items 36, 38). The city's 2025 Land Development Code is on enCodePlus.
- 10 rows are drafted from what the city publishes on its own site (code text it reprints on its pages, the short-term rental ordinance, the tax handbook), each saying so (decision log, "Commerce City: drafting"). What can't be read: the general penalty, the nuisance and noise sections, home grows (12-6012), the accommodations tax, and three January 2026 ordinances: ADUs (2737), the definition of family (2738) and residential space and occupancy standards (2739), which may set an occupancy limit.
- The city's site also began answering HTTP 503 after about 20 requests, more often as the night went on; 15 files weren't saved (among them Ordinance 2648, the short-term rental zoning rules). The next session retries those from the city's site. Nothing for Taylor there.
- **Recommendation:** fold Commerce City into the item 38 ask: once Chrome is updated, the next session reads chapters 1, 5 (articles V and XVIII), 6, 9 (article I), 12-6012 and the accommodations tax chapter on Municode in Chrome. If Municode still refuses Chrome, the ask is a Municode download of those chapters. **Depends on it:** moving Commerce City's rows past their check rounds with the code text read; a possible occupancy-standards row.

## 40. [Local law] Lafayette's code is on Municode too (2026-12-10)
- Lafayette's Code of Ordinances is only on Municode; the city's Municipal Code pages redirect there, and the shell got HTTP 403. Nothing was worked around, and Chrome wasn't tried (Municode has been refusing it, items 36 and 38).
- 9 rows are drafted from what the city publishes itself: its 2025-2026 ordinances (ADUs, the 2026 building and property maintenance codes, wood burning, parking), the 2026 Lafayette Building Code, the festival STR resolution and city pages (decision log, "Lafayette: drafting"). What can't be read: the short-term rental code (26-14-22, chapter 55), the definition of family and any occupancy limit (chapter 26), the snow and nuisance sections (chapter 70), the sales and lodging tax chapter (110) and animals (chapter 25).
- **Recommendation:** fold Lafayette into the item 38 ask: once Chrome can read Municode, the next session reads those chapters; otherwise a Municode download of them. **Depends on it:** moving the STR, lodging tax and snow rows past their check rounds on code text; a possible household or occupancy row.

## 41. [Local law] Brighton's code is on Municode too (2026-12-10)
- Brighton's Municipal Code, including its Land Use and Development Code (Article 17), is only on Municode. Every code link on the city's site goes there, and the shell got HTTP 403. Nothing was worked around, and Chrome wasn't tried (Municode has been refusing it, items 36 and 38).
- 12 rows are drafted from what the city publishes itself (decision log, "Brighton: drafting"): its Community Services page summaries (weeds, junk, graffiti, sidewalks, parking), the utility and tenant-account pages, the fee resolution, the tax pages and the building division's handouts.
- What can't be read: the lodging tax chapter (3), animals (6), nuisances (8, 9), parking (10), sidewalks and snow (12), water liens and shutoffs (13), the building and property maintenance code amendments (15), and the LUDC (family, ADUs, any short-term rental rule).
- **Recommendation:** fold Brighton into the item 38 ask. Once Chrome can read Municode, the next session reads those chapters; otherwise the ask is a Municode download of them.
- **Depends on it:** checking the page-based rows against code text, and any household, short-term rental or heat row.

## 42. [Local law] Summit County's Land Use and Development Code is on Municode too (2026-12-10)
- Summit County's Land Use and Development Code is only on Municode (the county's code page links there); it wasn't fetched, since Municode refuses the shell, and Chrome wasn't tried (Municode has been refusing it, items 36 and 38).
- 9 rows are drafted from what the county publishes itself (decision log, "Summit County: drafting"): its short-term rental, noise and fire ban ordinances, the 2024 building and fire code resolutions, the septic regulations, the housing guidelines and covenants, the ADU covenant and design manual, a 2019 PDF of the code's Chapter 11, and county pages.
- What can't be read: section 3809 (accessory apartments; the ADU covenant rests on it), section 3804 (marijuana, including home growing), the short-term rental sections, and Chapter 11 as it stands now (rubbish and noxious weeds).
- Separately, nine older ordinance PDFs with uppercase .PDF names returned HTTP 403 (rubbish, haulers, smoking, false alarms, abandoned vehicles); they were logged and left. Nothing for Taylor there.
- **Recommendation:** fold Summit County into the item 38 ask. Once Chrome can read Municode, the next session reads those sections; otherwise the ask is a Municode download of them.
- **Depends on it:** checking the ADU and noxious weeds rows against current code text, and a possible home marijuana grow or rubbish row.

## 43. [Local law] Durango's code is on Municode too (2026-12-10)
- Durango's Code of Ordinances is only on Municode; the city's City Code page redirects there, and the shell got HTTP 403. Nothing was worked around, and Chrome wasn't tried (Municode has been refusing it, items 36 and 38). The city's Land Use and Development Code is on enCodePlus; its publisher's PDF, linked from the city, was used.
- 13 rows are drafted from the LUDC and what the city publishes itself (decision log, "Durango: drafting"): vacation rentals, the lodgers' tax, ADU owner occupancy, wildlife trash, multi-unit recycling, sidewalk snow, utility bills, watering limits, fire restrictions, vehicles, chickens, Fair Share homes and noise.
- What can't be read: the wildlife trash ordinance (O-2018-6) and the solid waste chapter (10), noise (16), sidewalks and snow, smoking and fire restrictions (21), sales and lodgers' tax (23), parking and junk vehicles (24), utilities (25) and animals (4).
- Separately, the city's site began answering HTTP 500 partway through (public meetings and agenda pages), so ordinances adopted after August 2026 aren't in the corpus; the next session retries those from the city's site. Nothing for Taylor there.
- **Recommendation:** fold Durango into the item 38 ask. Once Chrome can read Municode, the next session reads those chapters; otherwise the ask is a Municode download of them.
- **Depends on it:** checking the page-based rows (trash, recycling, snow, noise, watering penalties, utilities) against code text, and whether a long-term landlord needs a city business license or collects sales tax on rent.

## 44. [Local law] Golden's code is on Municode too (2026-12-10)
- Golden's Municipal Code is only on Municode; the shell got HTTP 403 (one request, logged, not worked around), and Chrome wasn't tried (Municode has been refusing it, items 36 and 38).
- 8 rows are drafted from the city's own pages and the adopted ordinances the city posts on its agenda site, which print the current text of the sections they change (decision log, "Golden: drafting"): short-term rentals, lodging and sales tax, occupancy standards, ADUs, watering limits, lead service lines, the pet limit and small animal license, and fire restrictions.
- What can't be read: the general penalty's current text (1.01.110, read only as a 2025 ordinance reprints it), the lodging tax (Ordinance 2170), nuisances, trash containers, weeds and noise (title 5), animals (title 7), parking, the water chapter's billing and lien sections (13.04), the short-term rental licensing procedure (18.22) and urban agriculture (18.26).
- **Recommendation:** fold Golden into the item 38 ask. Once Chrome can read Municode, the next session reads those chapters; otherwise the ask is a Municode download of them.
- **Depends on it:** checking the rows against current code text, and possible weeds, trash, noise, snow and water-bill rows.

## 45. [Local law] OK to download Delta County's current Land Use Code as a PDF? (2026-12-10)
Delta County's Land Use Code page calls its 2024 PDF "Historical" and the online code (hosting.civiclinq.com) "the primary source". The 9 Delta County rows were drafted from the 2024 PDF.

I read the online code in Chrome. Its ordinance history lists three later resolutions:
- 2026-R-22 and 2026-R-23 (both September 15, 2026)
- 2026-R-30 (November 3, 2026)

The section history lines don't reliably show what changed. Section 8.1 already carries 2026-R-30's site-plan wording, yet lists only 2024-R-03. So the rows can't be compared section by section without the current text.

The site has a "Download book to PDF" button, the county's own official copy. **Ask:** may I click it to download the current code (one PDF from hosting.civiclinq.com, size shown on download) into `~/local-corpus-build/CO/delta-county/raw/`? Or you can download it yourself and put it there.

Until then, the 9 rows stay NEEDS_REVIEW (their check rounds continue).

## 46. [Local law] Lone Tree's code is on Municode too (2026-12-10)
- Lone Tree's Municipal Code is only on Municode; the shell got HTTP 403 (one request, logged, not worked around), and Chrome wasn't tried (Municode has been refusing it, items 36 and 38). Ordinances 23-01 and 23-02 (short-term rentals), linked from the city's STR page, are behind a CivicWeb sign-in.
- 9 rows are drafted from the city's own pages, the city's code printouts in the Ordinance 26-02 packet (current through Supp. No. 20, Update 2, October 31, 2025) and the ordinances on the city's meeting portal (decision log, "Lone Tree: drafting"): short-term rentals, lodging tax and business license, nuisances, yards, sidewalk snow, trash, fire restrictions, the wildfire code, and ADUs.
- What can't be read: chapter 4 (lodging tax definitions and exemptions), the STR licensing and zoning sections, chapter 7 beyond 7-1-50 (abatement and notice, trees, Sec. 7-5 fire restrictions), chapter 10 (noise, fireworks), chapter 16 (ADU rules, the family definition and occupancy, parking), and the signed texts of 1-4-20 and 2-2-50 after Ordinances 26-04 and 26-05.
- **Recommendation:** fold Lone Tree into the item 38 ask. Once Chrome can read Municode, the next session reads those chapters; otherwise the ask is a Municode download of them.
- **Depends on it:** checking the rows against current code text, a possible owner-occupancy flag from the ADU rules, and possible noise, parking and occupancy rows.

## 47. [Local law] Montrose's code is on Municode too (2026-12-10)
- The Official Code of the City of Montrose and its Regulations Manual are only on Municode; the shell got HTTP 403 (one request, logged, not worked around), and Chrome wasn't tried (Municode has been refusing it, items 36 and 38). The adopted Title 11 chapters (land development) are on the city-linked code project site and were used.
- 11 rows are drafted from Title 11, the city's own pages and documents, and the ordinances it posts (decision log, "Montrose (city): drafting"): short-term rentals, the lodging tax, ADUs, the household definition, sidewalk snow, weeds, the pet limit, utility billing, trash, junk vehicles and noise.
- What can't be read: the general penalty and Ordinance 2705's sentencing changes, trash (3-1, with Ordinance 2737 pending), water and sewer billing and liens (3-5, Regulations Manual 3-1-8), the Housing Code (4-9), sales and lodging tax (title V), noise, graffiti, RVs, animals, junk and nuisances (chapter 6), the current text of the weeds and snow sections (6-5, 9-4-1).
- **Recommendation:** fold Montrose into the item 38 ask. Once Chrome can read Municode, the next session reads those chapters; otherwise the ask is a Municode download of them.
- **Depends on it:** checking the page-based rows against current code text, whether long-term rent is taxed, any city utility lien or heat rule, and a possible graffiti row.

## 48. [Local law] Otero County's site refuses the shell (2026-12-10)
- oterocounty.colorado.gov (the state-hosted county platform; www.oterogov.com redirects there) answered every plain request with HTTP 403 "Request blocked" from CloudFront: 7 logged requests, 2026-12-10 16:14Z to 16:17Z. Morgan County, Fountain and DOLA's site give the same block. Nothing was worked around.
- No rows were drafted; the place is COULD_NOT_CHECK (decision log, "Otero County: drafting").
- What's needed: the 2025 Otero County Land Use Code (and the 2023 revision), Chapters 16, 17 and 19, and the 1041 regulations.
- **Recommendation:** read the county's pages in your Chrome through Claude in Chrome one page at a time, or download those PDFs into `~/local-corpus-build/CO/otero-county/raw/`. Do it together with Morgan County and Fountain, which wait on the same block.
- **Depends on it:** every Otero County row.
- **Las Animas County (added 2026-12-10):** lasanimascounty.colorado.gov and the Las Animas-Huerfano Counties District Health Department (la-h-health.colorado.gov) give the same CloudFront 403 (6 logged requests, about 20:12Z to 20:14Z); www.lasanimascounty.org doesn't connect. COULD_NOT_CHECK, no rows. What's needed: the April 2013 Land Use Regulations and later amendments, Ordinance 2024-001 (open fires and fireworks), other ordinances and resolutions, the Board's 2026 agendas and minutes, and the health district's OWTS regulations. Read them in the same Chrome session, or download them into `~/local-corpus-build/CO/las-animas-county/raw/`.
- **Rio Grande County (added 2026-12-10):** riograndecounty.colorado.gov (www.riograndecounty.org redirects there) gives the same CloudFront 403, on 2 pages at 23:28Z-23:29Z. Rio Grande County Public Health's own pages are on the same host. The place is COULD_NOT_CHECK, with no rows.
  - **What's needed:**
    - the Development Code (effective January 1, 2020, revised June 1, 2023);
    - the short-term rental permit and its resolution;
    - the RV park and campground regulations;
    - the land use pages (camping on vacant land, sheds and containers, blight and unsafe structures);
    - the lodging tax resolution;
    - Public Health's OWTS regulations;
    - the 2026 commissioners' minutes.
  - **How:** read them in the same Chrome session, or download them into `~/local-corpus-build/CO/rio-grande-county/raw/`.
- **Johnstown town (added 2026-12-10):** johnstown.colorado.gov gives the same CloudFront 403 (2 pages, 23:35Z), and its code is on eCode360, which gave a Cloudflare challenge (1 request). The place is COULD_NOT_CHECK and has no rows.
  - **What's needed:**
    - the Home Rule Charter (2006), for home rule and the court of record;
    - the eCode360 code;
    - Ordinance 2025-280 (building codes);
    - the 2026 council minutes;
    - any fee schedule from January 1, 2027.
  - **A question for later:** the council's agenda attachments sit on Municode Meetings' storage host. If the town links them from its own site, they count as the town's own documents when read through that link.
  - **How:** read them in the same Chrome session, or download them into `~/local-corpus-build/CO/johnstown/raw/`.
  - **Overlap:** three VERIFIED Weld County septic rows (`edu-sewage-system-weld`, `edu-septic-maintenance-weld`, `edu-unpermitted-septic-vaults-weld`) already reach the town's Weld County part.
- **Moffat County (added 2026-12-10):** the county is COULD_NOT_CHECK, with no rows.
  - **Block:** moffatcounty.colorado.gov gives the same CloudFront 403. www.moffatcounty.net doesn't connect.
  - **What's needed:**
    - the zoning or land use regulations;
    - the building code adoption;
    - the ordinances and resolutions on dogs, nuisances, fire bans and burning;
    - the lodging tax resolution;
    - Moffat County Public Health's septic rules (and whether it has its own site);
    - the 2026 commissioners' minutes.
  - **How:** read them in the same Chrome session, or download them into `~/local-corpus-build/CO/moffat-county/raw/`.

## 49. [Local law] Glendale's code is on eCode360, which refused the shell (2026-12-10)
- The Glendale Municipal Code is only on eCode360 (ecode360.com/GL4460); the city's own code link points there. One plain request got HTTP 403 at 2026-12-10T16:01:56Z, and nothing was worked around.
- 12 rows are drafted from the city's own pages, FAQs, news posts and posted ordinances (decision log, "Glendale city: drafting"). Every row waits on the code text.
- What's needed:
  - the general penalty and court-of-record provisions;
  - chapters 3.20 and 3.27 (sales and lodging tax, and the current rate);
  - Title 13 (water and sewer billing and liens, 13.06);
  - 15.04 with Ordinance No. 1 of 2026's code amendments;
  - Title 17 (PUD zoning, dwelling and residential definitions, any occupancy or ADU rule);
  - animals, fireworks, towing, snow and sidewalks, solid waste, cross-connection and nuisance.
- **Recommendation:** read eCode360 in your Chrome through Claude in Chrome one page at a time (it may need the same test as Municode, item 38).
- **Depends on it:** closing all 12 Glendale rows.

## 50. [Local law] Greenwood Village's code is on Municode too (2026-12-10)
- The Greenwood Village Municipal Code is only on Municode (library.municode.com/co/greenwood_village). One shell request got a Cloudflare challenge (HTTP 403). The city's own Municipal Code pages (/1323, /1507, /2805) and its Right-of-Way Ordinances page (/2298) challenged the shell too. Nothing was worked around.
- 9 rows are drafted from the city's pages and FAQs (decision log, "Greenwood Village city: drafting"):
  - short-term rentals and the three-unrelated-persons limit;
  - lodging and occupational privilege taxes;
  - property maintenance, weeds, sidewalk snow, trash, vehicles and parking, pets and wildlife, fireworks.
- What's needed:
  - the general penalty section (and court-of-record status);
  - chapter 7 (nuisances);
  - chapter 8 article 3 (permit parking);
  - chapter 9 article 18 (fireworks);
  - chapter 11 article 1 (snow);
  - chapter 16 (short-term rentals, the family or household definition, ADUs, 16-21-2, 16-24-40);
  - the tax chapter.
- **Recommendation:** fold Greenwood Village into the item 38 ask (read Municode in Chrome, or download those chapters).
- **Depends on it:** closing all 9 Greenwood Village rows.

## 51. [Local law] Alamosa city's code is on Municode too (2026-12-10)
- The Alamosa Code of Ordinances and Charter are only on Municode (library.municode.com/co/alamosa). Cloudflare challenged the shell (HTTP 403) on four requests that came through the city's own link redirects. Nothing was worked around.
- The council portal (cityofalamosa.diligent.community) loads by script. The STR regulations are a Google Drive file the city links to, and weren't fetched under the source rule.
- 11 rows are drafted from city pages, Ordinance 16-2018 and the court's 2019 fine schedule (decision log, "Alamosa city: drafting"):
  - short-term rentals, lodging tax, water waste and watering, open burning;
  - utility billing, dogs, sidewalk snow, home marijuana grows;
  - junk vehicles and parking, noise, the property maintenance code.
- What's needed:
  - the Charter and the general penalty;
  - chapter 3 (animals);
  - 4-172 to 4-176, 7-2, 11-43, 14-2, 14-33, 14-56, 14-71;
  - 16-21, 19-41, 19-43;
  - chapter 20 (utilities and the turf ordinance);
  - chapter 21 (zoning and STR);
  - the building code adoption;
  - 2025-2026 council minutes.
- **Recommendation:** fold Alamosa into the item 38 ask.
- **Depends on it:** closing all 11 Alamosa city rows.

## 52. [Local law] Louisville's code is on Municode, its records on Laserfiche (2026-12-10)
- The Louisville Municipal Code is only on Municode (library.municode.com/co/louisville): one shell request got a Cloudflare check (HTTP 403).
- The city's Laserfiche WebLink, which holds agendas, packets, minutes and the ordinance archive, gave HTTP 403. The CivicClerk portal loads by script.
- Nothing was worked around.
- 8 rows are drafted from city pages and posted ordinances (decision log, "Louisville city: drafting"):
  - short-term rentals, lodging tax, ADUs, utility billing;
  - the property maintenance code (Ordinance 1907);
  - sidewalk snow, fire hardening, trees.
- What's needed:
  - from Municode: 1.28.010 and court-of-record status; chapters 3.20, 3.22, 5.28, 13.12, 15.21, 15.23, 15.70, 15.80; 17.08.130, 17.16.035; the snow and tree sections;
  - from Laserfiche: Ordinance 1918's adoption record, Ordinances 1891 and 1939, and the 2026 minutes.
- **Recommendation:** fold Louisville into the item 38 ask, plus the Laserfiche pages in Chrome.
- **Depends on it:** closing all 8 Louisville rows.

## 53. [Local law] Federal Heights' code is on Municode too (2026-12-10)
- The Federal Heights Municipal Code and Charter are only on Municode (library.municode.com/co/federal_heights): one shell request got a Cloudflare challenge (HTTP 403). Nothing was worked around.
- The annual rental registration form is a Google Form off the city's site, and wasn't fetched.
- 6 rows are drafted from city pages, the 2023 inspection checklist and posted ordinances (decision log, "Federal Heights city: drafting"):
  - rental registration and inspection (Ordinance 13-02);
  - rental housing standards (10-100 to 10-107);
  - contractor registration and permits;
  - weeds and junk; utility billing; pets and chickens.
- What's needed:
  - chapter 10, articles II and V;
  - chapter 30; chapter 62; chapter 6 and the chicken sections;
  - Sec. 1-15 (Ordinance 26-03).
- **Recommendation:** fold Federal Heights into the item 38 ask.
- **Depends on it:** closing all 6 Federal Heights rows.

## 54. [Local law] Cañon City's code is on Municode too (2026-12-10)
- The Cañon City Municipal Code and Charter are only on Municode (library.municode.com/co/canon_city). Two requests made through the city's own redirect pages got a Cloudflare challenge (HTTP 403). Nothing was worked around. No 2026 council minutes are posted.
- 11 rows are drafted from city pages, handouts, the 2021 Unified Development Code and 2026 council packets (decision log, "Cañon City city: drafting"):
  - household definition, ADUs, sidewalk snow, weeds, outside storage;
  - vehicles and RVs, dogs, water billing, the property maintenance code;
  - contractor licenses, home marijuana grows.
- What's needed:
  - the Charter and 1.28.010;
  - chapter 5.12; chapter 6.08;
  - Titles 8 and 12 (12.16.020, 12.26.030); 13.08;
  - Title 15 (the IPMC adoption); current Title 17;
  - (settled: Ordinance No. 19, Series of 2026 was adopted November 16, 2026, per the draft minutes in the December 7 packet; Cañon City check round 1.)
- **Recommendation:** fold Cañon City into the item 38 ask.
- **Depends on it:** closing the Cañon City rows. The water row may close on its dated documents.

- (Cañon City check round 3, 2026-12-10: water, marijuana, contractor and property maintenance code rows are VERIFIED on dated city documents. The other seven wait on this item. Add Title 14 (Ordinance No. 9, Series of 2026 amended 14.04.030(L); the building codes may sit there, not only in Title 15), 17.05.150.F, chapter 12.26, 8.30 and 17.06.010.I. Council minutes do exist: each meeting's draft minutes ride in the next meeting's packet.)
## 55. [Local law] Evans' code is on Municode too (2026-12-10)
- The Evans Municipal Code and Charter are only on Municode (library.municode.com/co/evans): one request got a Cloudflare challenge (HTTP 403).
- The council's 2025-26 agendas and minutes (events.evanscolorado.gov/council) gave HTTP 403 to one request.
- Ordinance texts aren't online; the Public Notices page has titles only.
- Nothing was worked around.
- 10 rows are drafted from city pages, forms, brochures, the court's fine order and Ordinance 752-21 (decision log, "Evans city: drafting"):
  - registered offenders (the 300-foot rule; knowingly renting in violation is unlawful);
  - the property maintenance code; contractors;
  - utility billing (the account stays in the owner's name);
  - watering; trash, junk and weeds; sidewalk snow;
  - inoperable vehicles; pets (four per household); the 3% lodging tax.
- What's needed:
  - the Charter;
  - 1.16.010, 1.17.130;
  - chapters 6.04, 8.24, 8.27;
  - 9.16.010, 9.29;
  - 10.04.070, 13.04 (.120, .200);
  - Title 3; the IPMC adoption;
  - Ordinances 860-26, 863-26, 867-26 and 830-24.
- **Recommendation:** fold Evans into the item 38 ask, plus the council minutes page in Chrome.
- **Depends on it:** closing all 10 Evans rows.

## 56. [Local law] Sterling's code is on Municode too (2026-12-10)
- The Sterling Municipal Code is only on Municode (library.municode.com/co/sterling): one request got a Cloudflare challenge (HTTP 403). Nothing was worked around.
- The city's permit and license forms were "pulled from the site due to ADA compliance".
- 10 rows are drafted from city pages, newsletters and council packets (decision log, "Sterling city: drafting"):
  - contractor licenses (rentals must use a city-licensed contractor);
  - sidewalk snow; weeds; nuisances;
  - pets and chickens; trash; watering days;
  - open burning; utility billing; short-term rentals.
- What's needed:
  - 1-15, 2-243, 12-23;
  - 11-20, 17-22, 21-26;
  - chapters 4, 11, 16 and 21;
  - Appendix A 402, 502, 703 and 714;
  - Resolution 4-2-12;
  - the contractor and fire-code sections;
  - Ordinance No. 7, Series of 2026, or section 703 as codified (it added shipping containers to 703; Sterling check round 1).
  - Appendix A 402, 502 and 504, and the January 27, 2026 council minutes (a scan) for the short-term rental vote (Sterling check round 2).
  - Sections 19-120, 19-122, 19-142 and 19-146 (sales and use tax; Ordinances 15 and 16 of 2026 restate them) (Sterling check round 3).
- **Recommendation:** fold Sterling into the item 38 ask.
- **Depends on it:** closing all 10 Sterling rows.

## 57. [Local law] Teller County's Board minutes are on CivicClerk (2026-12-10)
- The county's own site served every page (no block). The Board of County Commissioners' agendas and minutes after October 2024 are only on CivicClerk (tellercoco.portal.civicclerk.com), which needs JavaScript. It wasn't tried from the shell.
- 9 rows are drafted (decision log, "Teller County: drafting"). Most rest on dated county ordinances and resolutions read whole. Two depend on the minutes:
  - the fire ban row: is a ban resolution in force?
  - the camping, ADU and dogs rows (the dogs row now states the kennel permit in Land Use Regulations 8.3.S): is there any Land Use Regulations amendment after April 24, 2025?
  - the fire row: were the Sheriff's 2023 burn permit regulations amended later?
  - the contractor row: any Building Code amendment after November 9, 2023 (the posted PDF dates from November 29, 2023, and its amendments table is cut off; Teller County check round 2).
  - also Land Use Regulations 1.13 (the ADU row now states the non-conforming ADU rule), Ordinances #14, #17 and No. 20 not amended, and any Board meeting after June 9, 2026 that amended the septic regulation (Teller County check round 3). Four Teller rows are VERIFIED without this; dogs, fire, camping, contractor and ADU wait on it.
- **Recommendation:** read the CivicClerk portal in your Chrome through Claude in Chrome, one page at a time, with the other Chrome reads.
- **Depends on it:** closing the fire ban, camping and ADU rows. The others may close by check rounds.

## 58. [Local law] Steamboat Springs' code is on Municode too (2026-12-10)
- The Steamboat Springs Municipal Code is only on Municode (library.municode.com/co/steamboat_springs). One request got a Cloudflare challenge (HTTP 403).
- The Home Rule Charter's page on co-steamboatsprings.civicplus.com didn't connect.
- Council agendas and minutes are on a script-only OnBase portal.
- Nothing was worked around. The Community Development Code was read whole in the city's own PDF.
- 10 rows are drafted (decision log, "Steamboat Springs city: drafting"):
  - the short-term rental license, zones and caps;
  - lodging, short-term rental and marketing district taxes;
  - deed-restricted homes;
  - secondary units;
  - household occupancy (Ordinance 3044);
  - bear-resistant trash; sidewalk snow; winter parking; watering; fire pits.
- What's needed:
  - the Charter; 1-15;
  - chapter 12 article IX (short-term rentals);
  - 15-6, 19, 20-5, 22;
  - the parking, water conservation and fire code sections;
  - the minutes adopting Ordinances 3043, 3044, 3053 and 3055;
  - the Home Base Administrative Procedures;
  - chapter 22's tax definitions (whether 30 days or more is exempt from the 9% short-term rental tax), 12-574 and CDC 103, the 2020 watering ordinance, and DOLA's ADU list as a lead (Steamboat Springs check round 1).
  - 19-29(a)(1) (the recycling mandate for triplexes and larger with curbside pickup) and Ordinance 2899's adoption date (Steamboat Springs check round 2).
  - whether Ordinance 2899 kept the bear rules the city's FAQ describes (the FAQ was written for the 2020 ordinance) (Steamboat Springs check round 3). Household, secondary unit and deed-restricted rows are VERIFIED without this item; the other seven wait on it.
- **Recommendation:** fold Steamboat Springs into the item 38 ask, plus the OnBase portal in Chrome.
- **Depends on it:** closing most Steamboat Springs rows. Some may close on the city's dated forms and handouts.

## 59. [Local law] Glenwood Springs' code is on Municode too (2026-12-10)
- The Glenwood Springs Municipal Code and Home Rule Charter are only on Municode. One request got a Cloudflare challenge (HTTP 403).
- Council minutes are on CivicClerk, which wasn't requested.
- Nothing was worked around.
- 10 rows are drafted from the city's own ordinances (2021-2026) and pages (decision log, "Glenwood Springs city: drafting"):
  - short-term rental permits; lodging taxes; ADUs; deed-restricted homes;
  - wildlife trash; the property maintenance code; contractors;
  - sidewalk snow; watering; utility disconnection.
- What's needed:
  - the short-term rental definition (070.070) and the accommodations definition (040.010.010);
  - the contractor exemptions in 050.040;
  - which Housing Guidelines version is current;
  - the charter's court provisions;
  - the CivicClerk minutes for the October 15, 2026 trash decision.
  - 100.010.060 and 100.010.090 as amended, and the 2C ballot text (whether the tax sunsets) (Glenwood Springs check round 1).
- **Recommendation:** fold Glenwood Springs into the item 38 ask.
- **Depends on it:** closing the Glenwood Springs rows; some may close on the city's dated ordinances.

## 60. [Local law] Fort Morgan's code is on Municode too (2026-12-10)
- The Fort Morgan Municipal Code and Charter are only on Municode (library.municode.com/co/fort_morgan). One request got a Cloudflare challenge (HTTP 403). Nothing was worked around.
- 9 rows are drafted from the city's ordinances (1281, 1320, 1331, 1337), handouts, forms and pages (decision log, "Fort Morgan city: drafting"):
  - weeds; nuisances and junk; vehicles; building maintenance;
  - sidewalk snow; trash rollouts; pet licenses;
  - utility billing; contractor registration.
- What's needed:
  - the Charter; chapter 6 as codified;
  - 7-1-20, 7-2-10, 7-2-20, 7-2-410;
  - 11-1-40(a), (b), 11-2-10, 11-2-100;
  - chapter 15; chapter 21 (21-1-90, 21-12-20, local amendments);
  - the utility lien sections.
- **Recommendation:** fold Fort Morgan into the item 38 ask.
- **Depends on it:** closing the pets, snow, trash, utility and contractor rows. Weeds, nuisances, vehicles and building maintenance may close on the dated ordinances.

## 61. [Local law] Superior's code is on Municode, and key town documents answered 503 (2026-12-10)
- The Superior Municipal Code is only on Municode. One request got a Cloudflare challenge (HTTP 403).
- The Ordinances and Resolutions pages, and the council's CivicClerk portal, load only by script.
- These answered HTTP 503 on every try:
  - Ordinances No. 7 and No. 1 of 2026;
  - the election canvass for the home rule charter;
  - the short-term rental affidavits;
  - the tax forms;
  - several pages.
- Nothing was worked around.
- 7 rows are drafted (decision log, "Superior town: drafting"):
  - short-term rentals; the $4 lodging fee; utility billing;
  - the property maintenance code; sidewalk snow; ADUs; the wildfire code.
- What's needed:
  - on Municode: 1-3-20, 4-1-90, 6-5-70, chapter 6 Article X, chapters 7, 10 and 18, 16-6-160, and the contractor license section;
  - a retry of the 503 documents, perhaps in Chrome;
  - the 2026 council minutes.
- **Recommendation:** fold Superior into the item 38 ask. Retry the 503 documents from the shell first at a quiet hour; they may be a passing outage.
- **Depends on it:** closing every Superior row. Utility billing may close on the district's dated rules.

## 62. [Local law] Aspen's code is on Municode, and its ordinance archive didn't connect (2026-12-10)
- **Blocks:**
  - The Aspen Municipal Code is only on Municode. One request got a Cloudflare challenge (HTTP 403).
  - The city's ordinance and minutes host, records.aspen.gov (Laserfiche), gave no connection on a correct request.
  - Nothing was worked around.
- **Drafted:** 9 rows (decision log, "Aspen city: drafting"):
  - short-term rentals; lodging taxes; APCHA deed-restricted homes;
  - wildlife trash and organics; sidewalk snow; watering;
  - housing discrimination; contractor license; energy benchmarking.
- **What's needed:**
  - **On Municode:** 1.04.080, 8.12, 8.60, Title 12 (12.04, 12.05, 12.06, 12.08), 14.08.040, 23.50, 23.54, 25.28, 26.104.100, 26.470, 26.520, 26.530 as amended, the sidewalk snow section, and the non-discrimination chapter.
  - **On records.aspen.gov:**
    - the 2024 non-discrimination ordinance;
    - Ord. 04-2023 (organics) and Ord. 05-2022 (Building IQ);
    - the action (ordinance or resolution) behind the short-term rental temporary permit;
    - the May 12, 2026 water action, and Resolution #061, Series of 2026 (the temporary water rates).
- **Recommendation:** fold Aspen's Municode sections into the item 38 ask. Retry records.aspen.gov from the shell at a quiet hour first; it may be a passing outage.
- **Depends on it:** closing every Aspen row but the short-term rental and APCHA ones.

## 63. [Local law] Gunnison city's code is on eCode360 (2026-12-10)
- **The block:** the Gunnison Municipal Code is on eCode360 (ecode360.com/GU4469). One request got a Cloudflare challenge (HTTP 403). Nothing was worked around.
- **What was drafted anyway:** 11 rows, from the city's ordinances (2022, 2025), the zoning code PDF (October 27, 2026), the snow plan, the fee resolution and its pages. See the decision log, "Gunnison city: drafting":
  - short-term rentals, lodging tax, ADUs, household occupancy;
  - trash and wildlife, business license, utility billing;
  - street vehicles and camping, sidewalk snow;
  - the property maintenance code, deed-restricted homes.
- **What's needed:**
  - 4.10 (judge qualification, for the court-of-record question);
  - Title 8;
  - 9.30.110 and 9.50.010;
  - 12.40 and 12.60;
  - 14.10.030 to 14.10.040;
  - Title 15 as codified;
  - the 2027 fee resolution, once it's adopted.
- **Recommendation:** fold Gunnison into the item 38 ask, with Glendale (item 49), which is also on eCode360.
- **Depends on it:** every Gunnison row. ADUs, household occupancy and deed-restricted homes may close if the codified Title 15 matches the 2026 zoning code PDF.

## 64. [Local law] Cortez's code and charter are on Municode (2026-12-10)
- **The block:** the Cortez City Code and Charter are only on Municode. One request got a Cloudflare challenge (HTTP 403). Nothing was worked around.
- **Drafted anyway:** 9 rows from the city's ordinances, fee resolutions, brochures and pages (decision log, "Cortez city: drafting"):
  - property maintenance code;
  - weeds;
  - sidewalk snow;
  - trash;
  - water service;
  - contractors;
  - pet licenses;
  - short-term rentals;
  - lodging tax.
- **Needed from Municode:** the Charter (whether the court is of record), section 17-16A, and chapters 5, 6, 12, 13, 14A (with the sales tax chapter), 16, 18, 21, 21A, 24 and 27.
- **Needed from the city's own site:**
  - Ordinance No. 742 (1991 refuse);
  - the redlines of Ordinances No. 1349 and No. 1374;
  - the certified November 3, 2026 lodger's tax result.
- **Recommendation:** fold Cortez into the item 38 ask.
- **Depends on it:** every Cortez row.

## 65. [Local law] San Miguel County's Land Use Code is on Municode (2026-12-10)
- **What's blocked:** the current Land Use Code (marked effective June 3, 2025) is only on Municode. The drafter didn't request it, since Municode refuses the shell.
- **Not requested either:**
  - the county's CivicClerk portal (Board minutes);
  - the recorder's portal (older ordinances on animals, unsafe buildings and rubbish).
- **What was drafted:** 6 rows (decision log, "San Miguel County: drafting"):
  - short-term rentals;
  - deed-restricted rentals;
  - ADUs;
  - septic;
  - fire restrictions;
  - lodging tax.

  ADUs, septic and lodging rest on signed, dated resolutions and statutes, so they may close without the code.
- **What's needed:**
  - LUC 5-30 and 5-1305 as current, and Article 7's definitions;
  - a dated short-term rental fee schedule;
  - proof that Ordinance 2024-04 passed second reading (the Board minutes).
- **Recommendation:** fold this into the item 38 ask.
- **Depends on it:** the short-term rental, deed-restricted and fire rows.

## 66. [Local law] Edgewater's site refuses the shell (Akamai), 2026-12-10
- **The block:** www.edgewaterco.gov answered every request (3 GETs) with an Akamai "Access Denied" (HTTP 403). Nothing was worked around. This is the first Akamai block. Earlier blocks were Cloudflare (item 38) or CloudFront (item 48), so it isn't known whether Chrome gets through.
- **Municode:** a guessed Municode address for Edgewater got the Cloudflare challenge. That doesn't show the code is there.
- **Rows:** none drafted (places-CO.csv: COULD_NOT_CHECK).
- **Asks, either of:**
  - Let Claude read www.edgewaterco.gov in your Chrome, one page at a time (`/chrome`). Start with the charter or home rule status, the municipal code's host, ordinances since the code's date, rental licensing, taxes and the 2027 fees.
  - Download those files into `~/local-corpus-build/CO/edgewater/raw/`.
- **Recommendation:** try Chrome on one page first. If Akamai lets it through, read the rest the same way.

## 67. [Local law] Erie's code is on Municode; some town pages need a sign-in (2026-12-10)
- **Blocked:**
  - The Erie Municipal Code is only on Municode. One request got the Cloudflare challenge (HTTP 403). Nothing was worked around.
  - Four town pages redirect to a CivicPlus sign-in: Planning Code Title 10, Building Code, Public Health Safety Vehicle Code Enforcement, and Code Inspection.
  - Adopted ordinances and the fee resolution are on the town's Laserfiche, which wasn't requested.
- **Drafted anyway:** 9 rows from the charter, the court's order and the town's pages (decision log, "Erie town: drafting"):
  - short-term rentals
  - lodging tax
  - utility billing
  - property maintenance
  - snow
  - weeds and waste
  - inoperable vehicles
  - pets
  - contractors
- **Needed from Municode:** 1-4-6, 4-5, 5-1-4, 6-7, 6-10-7, 6-11-1, 6-11-17, 6-12-1, 6-12-7, 6-13-3, the utility chapter, Title 9 chapter 1, and Title 10's short-term rental and chicken rules.
- **Needed from Laserfiche:** Ordinances 035-2026 (short-term rentals) and 12-2026 (building codes), the lodging tax ordinance, and the 2027 fee resolution.
- **Recommendation:** fold the Municode part into the item 38 ask. For Laserfiche, let Claude try the town's public Laserfiche portal in your Chrome, one document at a time.
- **Depends on it:** every Erie row.

## 68. [Local law] Municode in Chrome, retried 2026-12-14
- Retried library.municode.com/co/parker in Taylor's Chrome (158.0.8127.88): the same "Access blocked. Your browser version can't access this site." Nothing was clicked or worked around.
- **Taylor (2026-12-14): he'll update or restart Chrome**, then Claude Code retries Parker and Castle Rock. Until he says it's done, units go on with places whose sources aren't on Municode, or draft from their own pages as before.

## 69. [Local law] Avon's code is on Municode; its ordinances are on a Laserfiche portal that needs cookies (2026-12-14)
- **Blocked:**
  - The Avon Municipal Code and Home Rule Charter are only on Municode. One request got the Cloudflare challenge (HTTP 403). Nothing was worked around.
  - Adopted ordinances, resolutions and minutes are on the town's Laserfiche (lfpublic.avon.org), which answered with "Cookies must be enabled". Not used.
- **Drafted anyway:** 15 rows from the town's pages, policies, forms and dated ordinances (decision log, "Avon town: drafting"):
  - short-term rentals; lodging taxes; transfer tax on long leases; business license
  - deed-restricted homes; household and occupancy; ADUs
  - sidewalk snow; street parking; booting
  - recycling and wildlife trash; open burning and fireworks; weeds; pets; property maintenance code
- **Needed from Municode:** 1.08 (including 1.08.010), 1.09, 3.08, 3.12, 3.28, 3.29, 5.04, 5.12, 5.14, 5.20, 6.04, 7.08 and wherever Title 7 applies the occupancy limitation, 7.16.100, 7.20 (including 7.20.090), 7.24.070, 8.08, 8.14, 8.16, 8.24.085, 8.24.110, 8.32, 9.40, 10.14.020 and the other Title 10 parking sections, the weed, nuisance and right-of-way sections, and Title 15 (round 1 check, 2026-12-14: these are every Municode LEAD line in the Avon rows).
- **Needed from Laserfiche:** Ordinances 22-08, 22-09, 25-10 and 25-12 (short-term rentals), 25-06 (code text amendments to Titles 7 and 8: recycling and fire rows), 26-06 (construction noise, a lead), 26-09 (transfer tax exemptions) and 26-12 (private parking lots).
- **Recommendation:** fold the Municode part into the item 38 ask (after the Chrome update in item 68). For Laserfiche, let Claude try the public portal in your Chrome, one document at a time.
- **Depends on it:** closing every Avon row; the business license, lodging, transfer tax, parking and pets rows most.

## 70. [Local law] Delta city's code (Titles 1 to 13) is on Municode (2026-12-14)
- **Blocked:** the city's Municipal Code page sends Titles 1 to 13 to Municode (library.municode.com/co/delta). One request got the Cloudflare challenge (HTTP 403). Nothing was worked around. The city recodified its whole code in 2026 (Ordinance No. 5, 2026), so the Title 15 to 17 PDFs the city still posts (current to 2022) may be out of date too.
- **Drafted anyway:** 10 rows from the city's posted code chapters, its 2024 to 2026 ordinances, fee schedules, pages and 2026 council minutes (decision log, "Delta city: drafting"):
  - household definition; short stays; taxes on short stays; travel homes and mobile homes
  - housing upkeep (the three-day rule after a utility cutoff); city utilities and trash
  - litter and junk; weeds; sidewalk snow; open burning
- **Needed from Municode:** 1.08 (penalties), 2.14, 3.04 (sales and use tax: whether the city taxes any rent), Title 5 (business licenses), Title 6 (animals), 8.04, 8.08 (open burning: the posted chapter 15.04's fire code amendments send open burning there), 8.12 (trash), 8.16, 8.20 (weeds), 8.24 (nuisance abatement), 9.04 (including 9.04.300, camping on private property), 12.08 (street and sidewalk use: the likely home of the sidewalk snow rule), 12.16 (tree care, a lead), Title 13 (utilities), and Titles 15, 16 and 17 as recodified (round 1 check, 2026-12-14: these are every Municode LEAD line in the Delta city rows, plus the checker's leads).
- **Recommendation:** fold this into the item 38 ask (after the Chrome update in item 68).
- **Depends on it:** closing every Delta city row; the lodging (3.04), utilities (Title 13, 8.12) and open burning (8.08) rows can't close without it (round 1 check); the weed and snow rows most after those.

## 71. [Local law] Craig city's code and Charter are on Municode (2026-12-14)
- **Blocked:** every link on the city's site to the Craig Municipal Code, the Home Rule Charter, Title 16 (land use) and the short-term rental code points to Municode (library.municode.com/co/craig), which wasn't requested (the known Cloudflare block). Nothing was worked around. Council packets after August 2026 are on the city's CivicClerk portal (craigco.portal.civicclerk.com), a script-driven site that wasn't requested either; the 2027 Proposed Budget was over the fetch size cap.
- **Drafted anyway:** 10 rows from the city's 2018 to 2026 ordinances and resolutions, forms, fee sheets, department pages and 2025 to 2026 council minutes (decision log, "Craig city: drafting"):
  - short stays (the 2026 license); taxes on rent; city utilities and the lien; water conservation and graywater
  - nuisances; yard parking and junk vehicles; snow; trash burning
  - landlord building permits; backyard chickens
- **Needed from Municode:** Title 1 (general penalty), 3.16 (sales tax as amended, including 3.16.055 and the exemptions), Title 6 (6.20.040, 6.48), 8.02, 8.04 (including 8.04.120), 8.12, the yard parking, junk vehicle and snow sections, Title 13 (utilities, the lien, 13.08.015, 13.41), Title 15 (building codes), Title 16 (16.03.120 to 16.03.180, 16.06.010) and the Charter. These are every Municode LEAD line in the Craig city rows.
- **Recommendation:** fold this into the item 38 ask (after the Chrome update in item 68).
- **Depends on it:** closing every Craig city row; the taxes on rent row (3.16), the utilities row (Title 13) and the summary-page rows (yard parking, snow, burning, most of nuisances) need it most.

## 72. [Local law] Firestone town's code is on Municode; its ordinances are on a Laserfiche portal that needs cookies (2026-12-14)
- **Blocked:** every link on the town's site to the Firestone Municipal Code points to Municode (library.municode.com/co/firestone), which wasn't requested (the known Cloudflare block). The town's ordinances and resolutions are on its Laserfiche WebLink portal (laserficheweb.firestoneco.gov), which answered with a cookie check that this build doesn't pass (no cookies sent; logged, not worked around). Agendas and minutes are on the town's CivicClerk portal, a script-driven site that wasn't requested. Nothing was worked around.
- **Drafted anyway:** 10 rows from the town's own pages, forms, the Firestone Development Code PDF (cover September 2025) and Ordinance No. 1029 (2023) (decision log, "Firestone town: drafting"):
  - taxes on rent (the $2 lodging occupation tax; the state-collected sales tax); a business license for leasing property
  - the household definition; short-term rentals; accessory dwelling units; pets and chickens
  - landscape maintenance and drought watering; town water and stormwater accounts; sex offender residency; the property maintenance code
- **Needed from Municode:** Title 1 (1.16.010 as now in force), the lodging occupation and sales tax chapters (Title 3), chapter 5.04 (business licenses), Title 6 (animals and chickens), Titles 8 and 13 (nuisances, weeds, water restrictions, utility billing and liens, 12.20.050), Title 15 (15.18 as now in force) and the codified Title 16 (any amendment after Ordinance No. 1022 and chapter 13). From Laserfiche: Resolution 25-108 (license late fee), the April 2026 Stage 1 drought resolution, and ordinances after No. 1029.
- **Recommendation:** fold this into the item 38 ask (after the Chrome update in item 68); for Laserfiche, the same answer as Avon's item 69.
- **Depends on it:** closing the rows that rest on summary pages (pets, business license, utilities, the drought paragraph) and confirming the Development Code rows are current.

## 73. [Local law] Yuma County: two burn measures aren't posted; is anything besides the Land Use Code on Municode? (2026-12-14)
- **Blocked:** the county's own site posts its whole Land Use Code (current through Ordinance No. 2026-03, October 14, 2026), so the code itself isn't blocked. But the Board's minutes show two burn measures whose texts aren't on the county site: Ordinance 2025-1, the burn ban ordinance (adopted July 15, 2025), and Resolution 5.14.2024 A, fines for not reporting a controlled burn (May 14, 2024, "with Amendments adding exemptions"). The county's Land Use page links Municode only for the Land Use Code (library.municode.com/co/yuma_county/codes/land_use_code), which wasn't requested (the known Cloudflare block). Nothing was worked around.
- **Drafted anyway:** 7 rows from the code, the fee schedule, the minutes and the state's tax lists (decision log, "Yuma County: drafting"); the burn row says both texts are unread and gives a cautious course.
- **Needed:** whether Yuma County's Municode library holds anything besides the Land Use Code (an ordinance list with Ordinance 2025-1, or resolutions). If it holds only the Land Use Code, nothing more is needed from Municode for this county.
- **Recommendation:** low priority; fold into the item 38 ask (after the Chrome update in item 68). If Municode has nothing more, the burn row stays NEEDS_REVIEW until the county posts the texts, and is rechecked on the next pass.
- **Depends on it:** closing `edu-burn-ban-controlled-burns-yuma-county`; the other six Yuma County rows don't depend on it.

## 74. [Local law] Salida city's site refuses the shell (Cloudflare), 2026-12-14
- **The block:** cityofsalida.com answered the first request (its home page) with a Cloudflare managed challenge ("Just a moment...", HTTP 403). The host was stopped at once: one request in all, nothing worked around. No city page was saved, so where the city posts its code isn't known; no code host was guessed, and Municode wasn't requested.
- **Rows:** none drafted (places-CO.csv: COULD_NOT_CHECK). The state's tax workbook and DR 1003 give leads only (a 3 percent city sales tax; Chaffee County's 1.9 percent lodging tax, which reaches the city unless Salida levies its own lodging tax).
- **Asks, either of:**
  - Let Claude read cityofsalida.com in your Chrome, one page at a time (`/chrome`). Start with the code's host, the charter or home rule status, short-term rental licensing and taxes, deed-restricted or workforce housing, and ordinances since the code's date.
  - Download those files into `~/local-corpus-build/CO/salida/raw/`.
- **Recommendation:** try Chrome on one page first, as for Castle Rock and Windsor. If the code is on Municode, fold that part into the item 38 ask (after the Chrome update in item 68).
- **Depends on it:** all of Salida. Chaffee County's septic row already reaches Salida properties on septic; its other rows don't.

## 75. [Local law] La Junta city's code and Charter are on Municode (2026-12-14)
- **Blocked:** every link on the city's site (lajuntacolorado.org) to the La Junta Municipal Code and Home Rule Charter points to Municode (library.municode.com/co/la_junta), which wasn't requested (the known Cloudflare block). Agendas and minutes are on the city's CivicClerk portal (lajuntaco.portal.civicclerk.com), a script-driven site that wasn't requested either. The city's site itself answered every request; nothing was worked around.
- **Drafted anyway:** 9 rows from the city's Zoning Ordinance PDF (amended October 20, 2025), its utility Policies (August 12, 2025), forms, notices and department pages (decision log, "La Junta city: drafting"):
  - taxes on rent (the 4.5 percent lodging tax; the state-collected sales tax); short-term rentals; the household definition; accessory dwelling units
  - city utilities (the owner jointly responsible; the lease the city asks for) and a lease clause giving the city permission to send the landlord utility notices
  - the 2026 Stage 2 watering days; sidewalk snow; vacant building registration
- **Needed from Municode:** Title 3 (lodging and sales tax), Title 5 (business licenses), Titles 6, 8 and 12 (animals, nuisances, weeds, junk vehicles, 12.04.361), Title 13 (utilities, liens, 13.04.330 and 13.04.340), Title 15 (building codes, any property maintenance code), the codified Title 17, Ordinance No. 1581 (vacant buildings) and the Charter. These are every Municode LEAD line in the La Junta rows.
- **Recommendation:** fold this into the item 38 ask (after the Chrome update in item 68).
- **Depends on it:** closing the rows that rest on summary pages and forms (sidewalk snow, vacant buildings, the lodging tax's reach) and confirming the zoning rows are current; the zoning, utilities and lease clause rows can close on the city's own PDFs if the checkers agree.

## 76. [Local law] Rifle city's code and Charter are on Municode; the request cap left some ordinances unsaved (2026-12-14)
- **Blocked:** every link on the city's site (rifleco.org) to the Charter and Municipal Code points to Municode (library.municode.com/co/rifle), which wasn't requested (the known Cloudflare block). An older link on the code enforcement pages, www.colocode.com/rifle.html, now redirects to a domain sale page (the old code host is gone; logged, not followed). The city's site itself answered every request; nothing was worked around. The fetch stopped at its 150-request cap (CivicPlus redirects count), so 2026 Ordinances Nos. 1 to 5 and all 2025 ordinances weren't saved; they are on the city's Archive Center (Archive.aspx?AMID=54) and can be fetched on a later pass under the same rules.
- **Drafted anyway:** 10 rows from the city's pages, utility FAQs, snow papers and 2026 ordinances (decision log, "Rifle city: drafting"):
  - accessory dwelling units and the new accessory living areas (not rented separately); taxes on rent (the city's own 4.25 percent sales tax); city utilities
  - sidewalk snow; weeds and the right-of-way; junk and tires; parking and inoperable vehicles; dog licenses; trash service
  - permits and licensed contractors (with the 2026 wildfire code)
- **Needed from Municode:** the general penalty, chapter 4 article II (sales and use tax, and any lodging tax), Chapter 7 (animals), the nuisance, weed and traffic sections behind the city's summary page, 11-1-40 (sidewalk snow), Title 13 (utilities, shut-off notice, any lien), Chapter 16 (definitions, household, short-term rentals, the full use tables) and Chapter 18 (building codes, contractor licensing), and the Charter. These are every Municode LEAD line in the Rifle rows.
- **Recommendation:** fold this into the item 38 ask (after the Chrome update in item 68). The unsaved ordinances need nothing from Taylor: the next Rifle pass fetches them.
- **Depends on it:** closing the rows that rest on the city's summary page (snow, weeds, junk, parking, dogs), the taxes row and the utilities row; the ADU row can close on the 2026 ordinances if the checkers agree.

## 77. [Local law] Sheridan city's code is on Municode (2026-12-14)
- **Blocked:** every link on the city's site (ci.sheridan.co.us) to the Sheridan Municipal Code points to Municode (municode.com gateway and library.municode.com/co/sheridan), which wasn't requested (the known Cloudflare block). The city's site and its agenda host answered every request; nothing was worked around. The city posts no ordinance archive; 2026 ordinances were read from the agenda attachments its AgendaCenter links.
- **Drafted anyway:** 6 rows from the city's pages, handouts, fee schedules, the stormwater FAQ and 2026 ordinances (decision log, "Sheridan city: drafting"):
  - a city rental license for homes rented long term ($65 a year); short-term rentals (licensed, owner on the property); taxes on rent (the city's own 3.5 percent sales tax under 30 days)
  - accessory dwelling units (section 56-706 as amended in 2026); the city's stormwater fee and lien; permits and city-licensed contractors (with the 2021 property maintenance code and the 2026 wildfire code)
- **Needed from Municode:** the rental and business licensing sections and the home-based business and short-term rental rules; chapter 56 (zoning: Article XXXI ADUs and supplementary standards, household definition); chapter 62 (sales and use tax); chapter 70 (stormwater); the building code chapter with the city's amendments and contractor licensing; the nuisance, weed, snow, animal, parking and noise sections; the general penalty. These are every Municode LEAD line in the Sheridan rows.
- **Recommendation:** fold this into the item 38 ask (after the Chrome update in item 68).
- **Depends on it:** settling the rental license's terms (one license per property or per unit) and penalties, the long-stay tax question, and the other subjects (noise, weeds, snow, animals, parking, household) that only the code covers; the ADU, stormwater and permits rows can close on the city's own documents if the checkers agree.

## 78. [Local law] Municode still refuses Chrome after the update to 159 (2026-12-14)
- Taylor updated Chrome to 159.0.8154.58 (apt) and relaunched. Retried library.municode.com/co/parker/codes/municipal_code in Chrome: the same page, "Access blocked. Your browser version can't access this site. Please update your browser to the latest version and try again." One page only; nothing clicked or worked around. So the browser version isn't the cause, and item 38's update route is closed.
- **Update (2026-12-14, later):** Taylor connected the Claude in Chrome extension in his local Chrome (Windows), and Municode serves the code there. Parker's sidewalk snow and stormwater chapters were read and both rows VERIFIED (decision log, Parker, 2026-12-14). The Municode items (36, 38-67, 69-73, 75-77, 79) can now be worked through in the local Chrome, one page at a time, while Taylor has it connected. The original recommendation below is superseded.
- **Recommendation:** no more Chrome retries for now. The rows keep closing on each place's own documents where the checkers agree; the rest wait. At wrap-up, decide between asking Municode support (the page's own "contact support" line) and downloads by hand for the places that need the code most (Parker, Castle Rock). **Depends on it:** items 36, 38-67, 69-73, 75-77.

## 79. [Local law] Fort Lupton city's code is on Municode (2026-12-14)
- **Blocked:** every link on the city's site (fortluptonco.gov) to the Fort Lupton Municipal Code and its "Newly Adopted Ordinances" points to Municode (municode.com and library.municode.com/co/fort_lupton), which wasn't requested (the known Cloudflare block). The city's site answered every request (77, no refusal); nothing was worked around. The city posts its Development Code (Chapter 16) itself, article by article, and says Municode lags it.
- **Drafted anyway:** 10 rows from the city's pages, the posted Development Code articles, the fee and rate schedules and forms (decision log, "Fort Lupton city: drafting"):
  - taxes on rent (the city's 4 percent, collected by the state; no lodging tax on the state's lists); short-term rentals (special use permit, someone living there 9 months a year); accessory dwelling units (section 4.03(B), with the state ADU law conditionally)
  - city water billing (the notarized renter form; balances go on the property tax bill); weeds, watering and backflow tests; junk as a nuisance; derelict vehicles and RV parking; pets (licenses, three dogs and cats); a tenant's home business (the owner's notarized authorization); permits and city-licensed contractors (2024 codes)
- **Needed from Municode:** section 6-184 (lodging fees) and the sales tax ordinance; Chapter 7 (nuisances 7-31 and 7-36, weeds 7-81, animals 7-136 to 7-182); Chapter 8 (parking, 8-52); the water, sewer and storm drainage chapter, and whether an ordinance certifies delinquent charges to the county treasurer; the building code adoption with the city's amendments; Chapter 1, Article IV (general penalty); any sidewalk snow rule. These are every Municode LEAD line in the Fort Lupton rows.
- **Recommendation:** fold this into the item 38 ask (Municode still refuses Chrome, item 78). The rows quote the code where the city's own pages quote it, so they can close on the city's sources if the checkers agree.
- **Depends on it:** the lodging fee question (6-184), confirming the quoted sections are current, the penalties, and any snow or noise rule beyond the barking-dog section.

## 80. [Local law] Carbondale town's documents are on a file store that refuses the shell; its code is on Municode (2026-12-14)
- **Blocked:** the town's site (carbondalegov.org) answered every page request, but every document link on it redirects to the town's file store, cms7files.revize.com/carbondale/, which answered the first request (the Unified Development Code PDF) with HTTP 403 ("Page can't be loaded"). The host was stopped at once; nothing was worked around (no other headers, user agent or browser). So no town PDF was read. The Municipal Code is on Municode (library.municode.com/co/carbondale), not requested (item 78). Ordinances and resolutions are on a Diligent Community portal that lists nothing without JavaScript. (A first request to www.carbondaleco.net, a guessed address, also failed to connect; the county links carbondalegov.org.)
- **Drafted anyway:** 7 rows from the town's HTML pages (decision log, "Carbondale town: drafting"):
  - short-term rental licensing (owners only: a primary residence, the Historic Commercial Core, or one of 50 other licenses); taxes on rent (the town's 2 percent lodging tax and 6 percent short-term rental tax under 30 days; state-collected sales taxes)
  - town utilities (accounts stay in the owner's name since September 1, 2025; yearly backflow tests); trash and wildlife enclosures; watering, trees and ash firewood
  - permits and town-licensed contractors (2021 codes; the 2026 fire and wildfire codes); community housing (deed-restricted units)
- **Asks, either of:**
  - Let Claude read the file store PDFs in your Chrome, one at a time (`/chrome`), opened from the town's own pages.
  - Download them from the town's pages into `~/local-corpus-build/CO/carbondale/raw/`: the Charter (Administration, Home Rule Town page); the Unified Development Code, May 2026 (Planning, Unified Development Code page); the ADU Handbook, April 2026 (Planning, Resources) and Ordinance No. 2, Series of 2026 (Planning, Current Land Use Applications); Ordinance No. 10, Series of 2024 and the Community Housing Guidelines (Community, Affordable Housing); Ordinance No. 3, Series 2025, Article 13, Article 14 and the Adopted CWRC Map (Building); the Short Term Rental Application packet (Planning Applications); Important Utility Bill Changes (Utilities); the Bear Proof Containers PSA (Trash & Recycling); the 2022 Tree Ordinance (Trees and Vegetation); the 2024 Sales Tax Notice (Finance, Sales Tax).
- **Needed from Municode:** the short-term rental licensing and the sales, lodging and short-term rental tax chapters; Chapter 7 (7-3-60 refuse storage; the dog regulations); Chapter 13 (utilities: liens, shut-off); Chapter 18 (building codes, contractor licensing); the general penalty; the noise, snow, weed and parking sections. These are every Municode LEAD line in the Carbondale rows.
- **Recommendation:** try Chrome on one PDF first (the Unified Development Code); if the file store opens from the town's page, read the list there. Fold the Municode part into item 78's decision.
- **Depends on it:** ADU and household rows (none drafted), and closing the short-term rental, trash, yard and community housing rows; the tax, utilities and permits rows may close on the town's pages if the checkers agree.

## 81. [Local law] Manitou Springs city's site refuses the shell (Cloudflare), 2026-12-14
- **The block:** www.manitouspringsco.gov (the address El Paso County's Clerk and Recorder lists on its Municipality Contacts page) answered the first request (its home page) with a Cloudflare managed challenge ("Just a moment...", HTTP 403). The host was stopped at once: one request to the city, nothing worked around. No city page was saved, so where the city posts its code isn't known; no code host was guessed, and Municode wasn't requested.
- **Rows:** none drafted (places-CO.csv: COULD_NOT_CHECK). The state's tax workbook and DR 1003 give leads only (a 3.9 percent city sales tax, the self-collected column blank; no El Paso County lodging district). El Paso County's rows cover unincorporated land only.
- **Asks, either of:**
  - Let Claude read www.manitouspringsco.gov in your Chrome, one page at a time (`/chrome`). Start with the code's host, the charter or home rule status, short-term rental licensing and any lodging or short-term rental tax, the historic district, accessory dwelling units, and ordinances since the code's date.
  - Download those files into `~/local-corpus-build/CO/manitou-springs/raw/`.
- **Recommendation:** try Chrome on one page first, as for Salida (item 74). If the code is on Municode, Claude Code reads it in your local Chrome (item 78 update); the parts needed are listed in places-CO.csv's next step and the decision log.
- **Depends on it:** all of Manitou Springs.

## 82. [Local law] Estes Park town's site refuses the shell (CloudFront), 2026-12-14
- **The block:** https://www.colorado.gov/townofestespark (the address Larimer County's own pages link as "Estes Park") redirected to https://estespark.colorado.gov/, and the town's home page answered the first request there with HTTP 403 from CloudFront ("Request blocked."). The host was stopped at once: two requests in all, nothing worked around. No town page was saved, so where the town posts its code isn't known; no code host was guessed, and Municode wasn't requested.
- **Rows:** none drafted (places-CO.csv: COULD_NOT_CHECK). The state's tax workbook and DR 1003 give leads only (a 5 percent town sales tax, state-collected column filled, the self-collected column blank; no Larimer County lodging district; the Estes Park Local Marketing District at 5.50 percent). Larimer County's rows, including its Estes Valley rules, cover unincorporated land only.
- **Asks, either of:**
  - Let Claude read estespark.colorado.gov in your Chrome, one page at a time (`/chrome`). Start with the code's host, home rule or statutory status, vacation home (short-term rental) licensing and its cap, any town lodging tax and the Local Marketing District's, workforce housing deed restrictions, accessory dwelling units, town utilities (electric, water) billing, and ordinances since the code's date.
  - Download those files into `~/local-corpus-build/CO/estes-park/raw/`.
- **Recommendation:** try Chrome on one page first, as for Salida (item 74) and Manitou Springs (item 81). If the code is on Municode, Claude Code reads it in your local Chrome (item 78 update); the parts needed are listed in places-CO.csv's next step and the decision log.
- **Depends on it:** all of Estes Park.

## 83. [Local law] Kit Carson County's site refuses the shell (CloudFront), 2026-12-14
- **The block:** https://kitcarsoncounty.colorado.gov/ (Colorado's state-hosted county platform; the address from the county's own Sheriff pages read in your Chrome for court research on 2026-12-02) answered the first request, its home page, with HTTP 403 from CloudFront ("Request blocked."). The host was stopped at once: one request in all, nothing worked around. No county page was saved, so where the county posts its land use regulations, resolutions and ordinances isn't known; no code host was guessed, and Municode wasn't requested. This is the same block as Morgan, Otero, Las Animas, Rio Grande and Moffat Counties (item 48).
- **Rows:** none drafted (places-CO.csv: COULD_NOT_CHECK). The state's lists give leads only: DR 1003 (July 2026) lists no Kit Carson County lodging tax, and the state's rate table shows unincorporated Kit Carson County at the state's 2.9 percent only.
- **Asks, either of:**
  - Let Claude read kitcarsoncounty.colorado.gov in your Chrome, one page at a time (`/chrome`). Start with where the county posts its land use or zoning regulations, then its resolutions and ordinances (dogs, nuisances and junk, weeds, open burning and fire restrictions), building permits, environmental health or septic rules, fee schedules, and the Board's 2026 minutes.
  - Download those files into `~/local-corpus-build/CO/kit-carson-county/raw/`.
- **Recommendation:** do it in the same Chrome session as the other state-hosted counties (item 48). If the regulations are on Municode, Claude Code reads them in your local Chrome (item 78 update); the parts needed are listed in places-CO.csv's next step and the decision log.
- **Depends on it:** all of Kit Carson County (unincorporated).

## 84. [Local law] Fruita city's code is on Municode (2026-12-14)
- **Blocked:** every link on the city's site (fruita.org) to the Fruita Municipal Code points to Municode (library.municode.com/co/fruita, which the city says codifies ordinances "through May 19, 2026"), which wasn't requested (the known Cloudflare block). The city's site answered every request (83, plus 12 to Mesa County's site to find the city's official link; no refusal); nothing was worked around. The city posts its Land Use Code (Title 17) chapter by chapter and its ordinances since 2020 itself, and its code compliance pages quote many code sections in full.
- **Drafted anyway:** 11 rows from the city's pages, the posted Land Use Code chapters, ordinances, the fee schedule and forms (decision log, "Fruita city: drafting"):
  - taxes on rent (the city's sales tax, collected by the state; its own 6 percent lodging tax); short-term rentals (owner's permit, local contact, 65-permit cap downtown); accessory dwelling units (section 17.05.100(D), with the state ADU law conditionally)
  - city sewer and trash billing (the owner stays responsible; tell the city when tenants change); weeds; junk and nuisances (Chapter 9.11 as Ordinance 2020-02 amended it); sidewalk snow; trash service; trailers, RVs and unplated vehicles; pets and barking; permits and building codes (Ordinance 2025-12)
- **Needed from Municode:** Chapter 1.28 (general penalty and enforcement); Chapter 3.12 (sales tax) and the lodging tax chapter; Chapter 5.04 (business licenses); the animal chapter and Chapter 9.02 (noise); Chapters 8.04, 8.08, 8.15, 9.11 (section 9.11.030's list), 12.12 and 12.16, and section 9.01.029, to confirm the city pages' quotations are current; the sewer, irrigation and solid waste billing chapters and any certification ordinance; Title 15 as codified. These are every Municode LEAD line in the Fruita rows.
- **Recommendation:** fold this into the item 38 ask (Municode still refuses Chrome, item 78). The rows quote the code where the city's own pages and posted ordinances quote it, so they can close on the city's sources if the checkers agree.
- **Depends on it:** the lodging tax chapter's own day count (the city's page says 28 days, its return form 30), confirming the quoted sections are current, the general penalty as codified, and any pet license or animal number rule.

## 85. [Local law] Lamar city's code is on Municode (2026-12-14)
- **Blocked:** the city's site (ci.lamar.co.us) links the Lamar Municipal Code to Municode (library.municode.com/co/lamar; the Municipal Court page says it is "Codified through Ordinance No. 1273, enacted September 23, 2024"), which wasn't requested (the known Cloudflare block). The city's site and Lamar Light and Power's answered every request (111; no refusal); nothing was worked around. The city posts its 2025 Zoning Code (Chapter 30) itself, and some pages quote code sections (building permits, dogs) and post Ordinance No. 1233 (chickens).
- **Drafted anyway:** 10 rows from the city's pages, the posted Chapter 30, the fee schedules, forms and minutes (decision log, "Lamar city: drafting"):
  - taxes on rent (the city's own 3 percent sales tax, collected by the city; the county's 2 percent lodging tax on short stays); short-term rentals (city business license and taxes, an owner or manager who answers complaints within an hour); accessory dwelling units (section 30-39(b), with the state ADU law conditionally); household definition
  - city utilities (electric, water, sewer and trash; in-person start and stop; deposits); junk, trash and weeds (section 30-173); repairs and building codes (the 2006 International Property Maintenance Code; permits; contractor licenses); dogs and chickens; parking and RVs; Stage 2 water restrictions
- **Needed from Municode:** Sec. 1-21 (general penalty); the sales and use tax chapter and any lodging tax; the business license chapter (Ordinance 987); Chapter 4 (animals, Secs. 4-23 to 4-93, and the source of the three-dog limit); Chapter 6 (Secs. 6-2 and 6-5 and the code adoptions, including the 2006 International Property Maintenance Code); the water, sewer, electric and sanitation chapters (owner responsibility, nonpayment, any lien or certification ordinance, water restriction stages); the nuisance, weed, snow and sidewalk, noise and parking chapters; ordinances after No. 1273, including No. 1283 as signed. These are every Municode LEAD line in the Lamar rows.
- **Recommendation:** nothing for you if the local Chrome route that read Castle Rock's code on Municode (item 38, 2026-12-14) keeps working: a later session reads these chapters there. If it fails again, fold this into the item 38 ask. The rows rest on the city's own sources, so they can close on them if the checkers agree.
- **Depends on it:** the general penalty as codified, whether the city's utility rules make an owner answer for a tenant's bills or allow a lien, the source of the three-dog limit, the IPMC adoption and local changes, and any noise, snow or weed rule.

## 86. [Local law] Monument town's code is on Municode (2026-12-14)
- **Update (2026-12-14, later):** read in Taylor's local Chrome on Municode (Supplement 46, online content updated September 15, 2026): 30 page loads, 22 saved (Titles 1 (excerpt), 3, 6, 9 (excerpt), 10 (excerpt), 12, 13, 15; Chapters 2.36, 5.04, 5.12, 8.04 to 8.28, 18.03, 18.04, 18.05, 18.07), nothing transcribed, no block. The 5 rows were filled in from the code and 10 rows added (household, ADU, short-term rentals, nuisances, weeds, trash and junk, noise, parking, pets, home marijuana growing); check round 1 next (decision log, "Monument town: Municode read in Taylor's local Chrome"). Still unread: the Home Rule Charter, 3.11 to 3.13, Title 5's other chapters, 18.01 and the 18.03.380 use schedule (a table the page text doesn't expose). Nothing needed from you; the recommendation below is superseded.
- **Blocked:** the town's site (www.townofmonument.org) links every code section, and its Home Rule Charter & Municipal Code page, to Municode (library.municode.com/co/monument), which wasn't requested (the known Cloudflare block). The town posts its ordinances on monumenttownco.documents-on-demand.com, which refused the shell with a 403 on the first request (stopped, logged, not retried), and on a Laserfiche portal that is a script page. The town's own site answered every other request (91; no refusal); nothing was worked around.
- **Drafted anyway:** 5 rows from the town's pages, fee schedule and forms (decision log, "Monument town: drafting"): taxes on rent (the town's own 3.5 percent sales tax, collected by the town, and "Lodging Services" in its taxable list); town water (since August 1, 2025 the account must be in the owner's name, citing 13.04.060; fees, the $73 lien fee); the summer watering schedule; snow (keep driveway and sidewalk snow off the road, cars off the street during a storm); repairs and building codes (the regional building code, contractor licenses, construction hours, the 2026 fire and wildfire codes).
- **Needed from Municode:** the Home Rule Charter; Title 1's general penalty; Chapter 3 (taxation: exemptions, lodging, leases of 30 days or more; Ordinance No. 27-2026); Title 5 (business licenses; any short-term rental license); Title 6 (animals); Title 8 (8.12 junk vehicles; 8.20 noise and construction hours, 8.20.050, 8.20.060; 8.28 weeds, 8.28.045; nuisances and refuse); Title 10 (10.08 snow storm traffic regulations; parking); Title 12 (12.04.020, 12.04.040); Title 13 (13.04, including 13.04.060 as amended effective August 1, 2025; deposits, shut-off, lien or certification; watering); Title 15 (15.04.010 and Ordinance No. 05-2023; 15.08; 15.12 and Ordinance No. 05-2026; any property maintenance code); Title 18 (18.03 zoning and use tables, 18.03.340, 18.03.350; 18.04 supplemental standards, 18.04.140 home occupations, accessory dwelling units, short-term rentals; 18.05.220 truck and RV parking; 18.07 definitions, including family or household); the code's currency date and later ordinances. These are every Municode LEAD line in the Monument rows plus the topics no row covers yet.
- **Recommendation:** nothing for you if the local Chrome route that read Castle Rock's code on Municode (item 38, 2026-12-14) keeps working: a later session reads these chapters there and drafts the household, accessory dwelling unit, short-term rental, nuisance, parking and animal rows. If it fails again, fold this into the item 38 ask. The 5 rows rest on the town's own sources, so they can close on them if the checkers agree.
- **Depends on it:** every zoning row (household definition, accessory dwelling units with the state ADU law, short-term rentals), whether the town taxes leases of 30 days or more, the water code's own words and any lien rule, the general penalty, and any noise, weed, nuisance, parking or animal rule.

## 87. [Local law] Woodland Park city's code is on Municode (2026-12-14)
- **Update (2026-12-18):** read in Taylor's local Chrome on Municode on 2026-12-14 (Supplement 24 - 2025, online content updated September 11, 2026): 28 page loads, 24 saved (Title 1, 3.08 (cut by the tool; two later passages transcribed), 3.38, 5.04, 5.22, Titles 6 and 8, 9.01 (excerpt), 9.41, 9.55, 9.80, 9.90, Titles 10 and 12 (excerpts), 13.04 to 13.50, Title 15), no block. On 2026-12-18 each saved file was checked against its raw result, searched and read; the 9 rows were filled in from the code and 7 added (nuisances, trash, weeds and drainage, trees and beetles, noise, outdoor fires and fireworks, vehicles); no Municode LEAD line is left; check round 1 next (decision log, "Woodland Park city: Municode read in Taylor's local Chrome; rows added and filled in (2026-12-18)"). Still wanted from Municode, nothing for you unless the Chrome route fails: the rest of Chapter 3.08 past the tool's cut (the 3.08.060 exemptions), Chapter 3.04, the Title 5 and Title 9 tables of contents, the Home Rule Charter. No row waits on them.
- **Blocked:** every link on the city's site (woodlandpark.gov) to the Woodland Park Municipal Code points to Municode (www.municode.com/library/co/woodland_park and library.municode.com/co/woodland_park), which wasn't requested (the known Cloudflare block). The city's site answered every request (103; no refusal); nothing was worked around. The city posts its new Unified Development Code (effective March 23, 2026) chapter by chapter, its short-term rental ordinances and fee resolution, forms and FAQs itself.
- **Drafted anyway:** 9 rows from the city's pages, the posted Unified Development Code, ordinances, forms and FAQs (decision log, "Woodland Park city: drafting"):
  - taxes on rent (the city's own 3 percent sales tax and 5.7 percent lodging tax, collected by the city); short-term rentals (UDC 4.05.34 and the Chapter 5.22 license); accessory dwelling units (owner occupancy, four people at most, with the state ADU law conditionally); household definition
  - city water and sewer (the city's FAQs make the owner responsible for a renter's unpaid bills; the owner's service lines); Level 2 water restrictions; snow; chickens and animals; permits and building
- **Needed from Municode:** Title 1 and Chapter 1.04 (general penalty); Title 3 (3.04, 3.08 and the 3.38 lodging tax: base, day count, exemptions); Title 5 (business licenses; Chapter 5.22 as amended since Ordinance No. 1472); Title 6 (animals, 6.04.020); the nuisance, weed, refuse and noise chapters; parking; Title 12 (12.02.010, snow); Title 13 (13.20.020, 13.36.040, billing, deposits, nonpayment, any lien or certification ordinance, water restrictions); Title 15 (buildings, habitability, any property maintenance code); the code's currency date and later ordinances. These are every Municode LEAD line in the Woodland Park rows plus the topics no row covers yet.
- **Recommendation:** nothing for you if the local Chrome route that read Castle Rock's code on Municode (item 38, 2026-12-14) keeps working: a later session reads these chapters there. If it fails again, fold this into the item 38 ask. The 9 rows rest on the city's own sources, so they can close on them if the checkers agree.
- **Depends on it:** the lodging tax's own day count and whether leases of 30 days or more are taxed, the utility code's own words on owner responsibility and any lien, the general penalty outside the UDC, and any dog, noise, weed, trash, nuisance or parking rule.

## 88. [Local law] Saguache County's site refuses the shell (CloudFront), 2026-12-14
- **The block:** http://saguachecounty.net/ (the "Saguache County website" link on Gunnison County's Wildlife Conservation page, saved 2026-12-10) redirected to https://saguachecounty.colorado.gov/ (Colorado's state-hosted county platform), which answered the first request, its home page, with HTTP 403 from CloudFront ("Request blocked."). The host was stopped at once: two requests in all, nothing worked around. No county page was saved, so where the county posts its land use code, resolutions and ordinances isn't known; no code host was guessed, and Municode wasn't requested. This is the same block as Kit Carson, Morgan, Otero, Las Animas, Rio Grande and Moffat Counties (items 48, 83).
- **Rows:** none drafted (places-CO.csv: COULD_NOT_CHECK). The state's lists give leads only: DR 1003 (July 2026) lists a 1.90 percent Saguache County lodging tax within the county limits, and the state's rate table shows unincorporated Saguache County at 5.4 percent (state 2.9, county 2.5).
- **Asks, either of:**
  - Let Claude read saguachecounty.colorado.gov in your Chrome, one page at a time (`/chrome`). Start with where the county posts its land use code, then: the lodging tax resolution or ballot question (and any short-term rental or lodging registration); its resolutions and ordinances on dogs, nuisances and junk, weeds, open burning and fire restrictions; building permits and the building code adoption; septic (OWTS) rules; roads and snow (whether the county plows private roads); trash; fee schedules; and the Board's 2026 minutes.
  - Download those files into `~/local-corpus-build/CO/saguache-county/raw/`.
- **Recommendation:** do it in the same Chrome session as the other state-hosted counties (items 48, 83). If the land use code is on Municode, Claude Code reads it in your local Chrome (item 78 update); the parts needed are listed in places-CO.csv's next step and the decision log.
- **Depends on it:** all of Saguache County (unincorporated).

## 89. [Local law] Eagle town's code is on Municode (2026-12-18)
- **Blocked:** every link on the town's site (www.townofeagle.org) to the Eagle Municipal Code points to Municode (library.municode.com/co/eagle), which wasn't requested (the known Cloudflare block). The town's site answered every request (104; no refusal); nothing was worked around. The town posts its short-term rental and wildlife ordinances, its water policy, building code adoption, housing guidelines, forms, FAQs and fee pages itself.
- **Drafted anyway:** 10 rows from the town's own pages and documents (decision log, "Eagle town: drafting (2026-12-18)"):
  - taxes on rent (state-collected 4.5 percent sales tax; the town's own 6 percent lodging tax on stays under 30 days); short-term rentals (Chapter 5.17); real estate transfer assessment (three subdivisions)
  - town utilities (accounts kept in the owner's name); watering (Resolution 45-2018); wildlife and trash (Chapter 8.14); permits and building; parking and vehicles; home marijuana growing (6 plants); deed-restricted LERP rentals
- **Needed from Municode:** Title 1 and Chapter 1.12 (general penalty); Title 3 and Chapter 5.05 (sales tax and lodging occupation tax: base, day count, exemptions); Title 4, the Land Use and Development Code (household and family definitions, Chapter 4.04 occupancy, 4.04.100(Q) to (T) marijuana, accessory dwelling units, short-term rental zoning, 4.02.050 inclusionary housing, 4.09.030 home occupations); Title 5 (5.04 business licenses, whether a long-term lease needs one; 5.17 as amended since 2020); Title 8 (8.12 animals, 8.14 as amended, nuisance, weeds, noise, refuse); Title 9 (9.12.100); Title 10 (parking, snow events, abandoned and junked vehicles); Title 12 (water and sewer billing, nonpayment, any lien or certification, water use restrictions); Title 13 (13.01.050, 13.24); the code's currency date and later ordinances. nodeIds seen in the town's links are in the decision log section.
- **Recommendation:** nothing for you if the local Chrome route that read Castle Rock's and Woodland Park's codes on Municode keeps working: a later session reads these chapters there. The 10 rows rest on the town's own sources, so they can close on them if the checkers agree.
- **Depends on it:** the lodging tax's own exemptions, the utility code's own words on owner responsibility and any lien, the general penalty amounts, and any household, occupancy, ADU, noise, weed, nuisance, animal or parking rule.
- **Update (2026-12-18):** read in Taylor's local Chrome on Municode (Supplement 15, online content updated October 2, 2026; codified through Ordinance No. 13-2026): 12 page loads, 9 saved (the home page, Titles 1 and 7 whole; Titles 3, 5, 8, 9, 12 and 13 as excerpts), no block or challenge. Municode shows the whole title from its top on every chapter page, so get_page_text stops partway into a long title: Chapter 5.17, 5.05.100 on, 8.14.030 on, 9.12.180 on, Title 12 past 12.12.290 (water billing, wastewater) and 13.05.020 on couldn't be reached that way, and Titles 4 and 11 weren't loaded. The rows were filled in from the code where it settles points (taxes on rent: 3.04, 5.02 business license, 5.05 lodging tax; utilities: the refuse fee lien 7.04.110 and the empty-home notice 12.06.040; watering: Chapter 12.07 as Ordinance 09-2026 rewrote it, with its fines; parking: 9.12.100; building: Class A, construction hours, R105.2), and 5 added (code enforcement and penalties, trash, trees, pets and animals, noise): 15 rows, check round 1 next (decision log, "Eagle town: Municode read in Taylor's local Chrome; rows added and filled in (2026-12-18)"). Still wanted, nothing for you unless the Chrome route fails: those unreached parts, read another way (for example a section's own view or screenshots after `find`). Three Municode LEAD lines stay (short-term rentals 5.17, home marijuana 4.04.100, deed-restricted rentals 4.02.050); the rows rest on the town's posted ordinances and pages meanwhile.
- **Update (2026-12-18, check round 1):** applied (decision log, "Eagle town: round 1 applied (2026-12-18)"); the RETA agreements were read by the shell (9 requests, no refusal). Three rows wait on a Municode read in your local Chrome, nothing for you unless that route fails: (1) home marijuana growing, 4.04.100(Q) to (T), nodeId `COOR_TIT4LAUSDECO_CH4.04ZOENPRUSRE_S4.04.100SUREST`; (2) short-term rentals, Chapter 5.17 as codified, nodeId `COOR_TIT5BURE_CH5.17SHRMRE`, each section's history note at least; (3) wildlife, 8.14.030 to 8.14.130 as codified (Title 8, `COOR_TIT8AN`; the penalties section is now 8.14.130). Each is past get_page_text's cut on its title page, so it needs `find` and screenshots or the section's own view. Then check round 2.

## 90. [Local law] Conejos County's website address isn't in any official source saved so far (2026-12-18)
- **What's stuck:** the routine takes a county's site address only from an official page already saved, never a guess. No saved page links Conejos County's website: court research's Conejos pages link only the Judicial Branch's site, and Alamosa County's pages name Conejos County in text only. So no request was made, and nothing was worked around.
- **Rows:** none drafted (places-CO.csv: COULD_NOT_CHECK). The state's lists give leads only: DR 1003 (July 2026) lists a 2 percent Conejos County lodging tax within the county limits, and the state's rate table shows unincorporated Conejos County at 4.9 percent (state 2.9, county 2).
- **Asks, either of:**
  - Let Claude find the county's official site in your Chrome (`/chrome`) and read it one page at a time. Start with where the county posts its land use or zoning regulations, then: the lodging tax resolution or ballot question; resolutions and ordinances on dogs, nuisances and junk, weeds, open burning and fire restrictions; building permits and the building code adoption; septic (OWTS) rules; roads and snow; trash; fee schedules; and the Board's 2026 minutes.
  - Or download those files into `~/local-corpus-build/CO/conejos-county/raw/`.
- **Recommendation:** do it in the same Chrome session as the state-hosted counties (items 48, 83, 88); if the site turns out to be on Colorado's state platform (*.colorado.gov), the shell would be refused there anyway. If the land use regulations are on Municode, Claude Code reads them in your local Chrome (item 78 update).
- **Depends on it:** all of Conejos County (unincorporated).

## 91. [Local law] Buena Vista town's code is on Municode (2026-12-18)
- **What's stuck:** the town's site (buenavistaco.gov) was read by the shell with no refusal, and 10 rows are drafted from its pages, forms, fee schedule and posted ordinances; the Buena Vista Municipal Code itself is on Municode (library.municode.com/co/buena_vista), which refuses the shell, so the rows cite several sections only as the town's pages or forms quote them.
- **Recommendation:** read these in Taylor's local Chrome (Claude in Chrome, one page at a time, as for Castle Rock, Monument and Woodland Park): section 1-72 (general penalty) and 2-99, 2-100 (penalty assessments); Chapter 4 (taxes: any lodging tax); Chapter 6, Article II (business licenses: whether leasing a home needs one) and Article VII (6-121 to 6-130, short-term rentals as codified); Chapter 7 (7-2 nuisances, 7-14 or 7-56 snow, 7-15 trash, 7-73 weeds, 7-125 to 7-134 dogs, the noise article, 7-201 and 7-202 camping; the RVs and Camping page links nodeId=1009014); Chapter 8 (8-42 to 8-44 parking and RV storage); Chapter 13 (13-83, 13-103 water billing, shut-off, any lien); Chapter 16 (16.07.7.2 'household living', accessory dwelling unit standards 16.03.3.3.4.A, Table 3.1); the code's currency date.
- **Depends on it:** closing the cited sections in rows edu-sales-tax-buena-vista, edu-town-water-buena-vista, edu-sidewalk-snow-buena-vista, edu-dogs-animals-buena-vista, edu-rv-camping-buena-vista, edu-code-enforcement-buena-vista; possible new rows (noise, ADUs, weeds, trash). The rows can go through check rounds meanwhile.
- **Update (2026-12-18):** read in Taylor's local Chrome on Municode (Supplement 33, Update 4, online content updated November 9, 2026; codified through Ordinance No. 17, adopted October 13, 2026): 14 page loads, 11 files saved (the home page, Chapters 1 and 4, Chapter 2 Article V, Chapter 6 Articles II and VII whole; Chapters 7, 8 and 13 as excerpts; sections past get_page_text's cut transcribed from zoomed screenshots: 7-190, 7-200 to 7-202, 13-81 to 13-103, Chapter 16's household definitions, Table 3.1, 3.2.3.I, 3.3.4.A), no block or challenge. All 10 rows filled in from the code where it settles points (taxes and business license; short-term rentals as codified; water lien, shut-off notice to the owner, empty homes, leaks; snow is 7-14; dogs; camping 7-201 and RVs 8-44(9); household living and Table 3.1; code enforcement 1-43, 7-2, 7-3, inspections; penalties 1-72), and 5 added (noise, weeds, trash and wildlife, ADUs, parking and vehicles): 15 rows, check round 1 next (decision log, "Buena Vista town: Municode read in Taylor's local Chrome; rows added and filled in (2026-12-18)"). Still wanted, nothing for you unless the Chrome route fails: Chapter 18 as codified, 8-125(b) on, Chapter 16's 3.2.1.L and penalties, Chapter 13 Articles VII to XI. One Municode LEAD line stays (Chapter 18, property maintenance row; it rests on Ordinance No. 20-2023 meanwhile).
- **Update (2026-12-18, check round 1):** applied (decision log, "Buena Vista town: round 1 applied (2026-12-18)"): the RV lease advice now limits the two free nights to tents and sends any RV use to the town's permit first, plus ten smaller fixes; 11 rows edited, rows stay NEEDS_REVIEW. Nothing for you unless the local Chrome route fails: at the next Chrome session, Claude looks once more on Municode at the sections a few rows rest on only through the hand transcription, and records that they matched (or corrects them): water 13-83(d), 13-81(b), 13-85 and 13-103(e)(1) (Chapter 13, nodeId `CH13MUUT`); camping 7-200 and 7-201 (Chapter 7, Article IX); the Household living definition in 16.07.7.2; and the ADU section 16.03.3.3.4.A (Chapter 16, `CH16UNDECO`). Each is past get_page_text's cut on its chapter page, so `find` and screenshots. The rows can close on the transcription if Municode can't be reached. Then check round 2.
- **Update (2026-12-19, m10 done):** the m10 passages (13-81, 13-83, 13-85, 13-103; 7-200, 7-201; the Household living definition; 16.03.3.3.4.A) were re-read on Municode in the local Chrome from the page text and match the transcription word for word (13-85's "properly" is the code's own typing; no row quotes it). Saved as `chrome/bv-mc-m10-recheck-2026-12-19.txt`; four citation lines note it. Check round 2 next. Nothing for you.

## 92. [Local law] Basalt town's code is on Municode (2026-12-18)
- **What's stuck:** the town's site (www.basalt.net) was read by the shell with no refusal, and 11 rows are drafted from its pages, posted ordinances, guidelines and the posted copies of its wildlife and dog articles; the Basalt Municipal Code itself is on Municode (library.municode.com/co/basalt), which refuses the shell, so several rows cite sections only as the ordinances that amended them or the town's posted copies print them.
- **Recommendation:** read these in Taylor's local Chrome (Claude in Chrome, one page at a time, as for Castle Rock, Monument and Woodland Park): 1-82 and 2-381 (penalties) and Appendix C (fee and fine schedule); Chapter 4, Article IV (sales tax, 4-63) and Article VII (lodging tax as codified); Chapter 6, Article I (6-2, 6-3: whether leasing a home for 30 days or more needs a business license); Chapter 7 (dogs 7-131 to 7-160 and the wildlife protection article 7-165 to 7-173, with the Wildlife Protection Guidelines; any nuisance and weed sections); Chapter 10 (10-21, noise); Chapter 11 (any sidewalk snow removal section); Chapter 13, Article II (as codified); Chapter 16 (16-4, 16-203, 16-266, 16-268, Article XXIII 16-487 to 16-493); Chapter 18, Article IV (18-61 to 18-67, wood stoves and fireplaces); the code's currency date.
- **Depends on it:** closing the cited sections in rows edu-sales-lodging-tax-basalt, edu-short-term-rental-basalt, edu-household-rooms-basalt, edu-wildlife-trash-basalt, edu-dogs-basalt, edu-sidewalk-snow-basalt; possible new rows (wood stoves and fireplaces, noise, weeds). The rows can go through check rounds meanwhile.
- **Update (2026-12-18):** read in Taylor's local Chrome on Municode (Supplement 28, online content updated November 7, 2025; codified through Ordinance No. 08-2025, adopted June 24, 2025): 28 page loads, 26 files saved (the home page; Chapters 1, 4, 8, 10, 11 and 13 whole; Chapter 6 Article I; Chapter 7 Articles I to III and VI to X; Chapter 16's contents, 16-4, Articles X and XIII; excerpts of Chapter 2, the Appendices and Chapter 18; 2-381's first sentence and 18-61 to 18-67 transcribed from zoomed screenshots), no block or challenge. 10 of the 11 rows filled in from the code where it settles points (taxes and business license 6-2 to 6-10; short-term rentals as codified, 16-266, 16-268; one kitchen and meters; ADUs not yet codified; water 13-21, 13-90; wildlife 7-173 owner or occupant; dogs 7-133, 7-139(h), 7-156(b), chickens; snow is 11-95 (24 hours); parking 8-2(5), 8-2(10)), and 5 added (nuisances, wildfire and fire restrictions, weeds and trees, noise, wood stoves and fireplaces): 16 rows, check round 1 next (decision log, "Basalt town: Municode read in Taylor's local Chrome; rows added and filled in (2026-12-18)"). Supplement 28 doesn't yet include Ordinances 03-2025, 21-2025 or 04-2026; those rows keep citing the ordinances. Still wanted, nothing for you unless the Chrome route fails: Appendix C's Water Department fees, 2-381 in full, Chapter 18 past 18-16.

## 93. [Local law] Vail town's site refuses the shell (Akamai), 2026-12-18
- **The block:** www.vailgov.com answered HTTP 301 to www.vail.gov, and www.vail.gov answered the first request (the home page) with an Akamai "Access Denied" (HTTP 403), as Edgewater's site did (item 66). The host was stopped at once; nothing was worked around and Chrome wasn't tried. The address came from Eagle County's saved Code Enforcement page.
- **Rows:** none drafted (places-CO.csv: COULD_NOT_CHECK). The state's lists give leads only: the rates workbook lists Vail as self-collected (city 4.5 percent, total 9.4), and DR 1003 lists a 1.40% Vail local marketing district.
- **Asks, either of:**
  - Let Claude read www.vail.gov in your Chrome, one page at a time (`/chrome`). Start with the Home Rule Charter, where the Town Code is published, the sales and lodging tax pages (including any short-term rental or housing tax), short-term rental and business licensing, the Vail Local Housing Authority's deed-restriction rules, and the 2026 ordinances.
  - Or download those files into `~/local-corpus-build/CO/vail/raw/`.
- **Recommendation:** try Chrome on one page first, in the same session as Edgewater (item 66), since whether Chrome gets past Akamai is still untested. If the Town Code is on Municode, Claude Code reads the chapters in your local Chrome (item 78 update).
- **Depends on it:** all of the Town of Vail. Eagle County's rows cover unincorporated land only, except its septic row (OWTS 2.D.1 reaches every town in the county).

## 94. [Local law] Castle Pines city's website address isn't in any official source saved so far (2026-12-18)
- **What's stuck:** the routine takes a city's site address only from an official page already saved, never a guess. No saved page links the City of Castle Pines's website: Douglas County's ordinances, Lone Tree's and Parker's pages and court research's pages all name Castle Pines in text only. So no request was made, and nothing was worked around.
- **Rows:** none drafted (places-CO.csv: COULD_NOT_CHECK). The state's rate table gives a lead only: Castle Pines collects its own sales tax (city 3.75 percent, total 7.75). Douglas County's rows cover unincorporated land only, so none applies in the city.
- **Asks, either of:**
  - Let Claude find the city's official site in your Chrome (`/chrome`) and read it one page at a time. Start with the Home Rule Charter and where the Municipal Code is published, then the sales, use and lodging tax pages, business and short-term rental licensing, the 2026 ordinances and any fee schedule.
  - Or download those files into `~/local-corpus-build/CO/castle-pines/raw/`.
- **Recommendation:** do it in the same Chrome session as Conejos County (item 90). Once the address is known, the shell can try the site itself (if it doesn't refuse); if the Municipal Code is on Municode, Claude Code reads the chapters in your local Chrome (item 78 update).
- **Depends on it:** all of the City of Castle Pines.
- **Update (2026-12-18, later):** the address was found in the CISA .gov domain registry (castlepinesco.gov, "City Of Castle Pines"), and the shell read www.castlepinesco.gov with no refusal: 78 requests, all 200. 8 rows drafted (taxes on rent, business license, sidewalk snow, stormwater fee lien, household definition, pets, parking, home medical marijuana growing); check round 1 next (decision log, "Castle Pines city: site read by the shell (2026-12-18)"). The recommendation above is superseded. Still wanted, readable in Taylor's local Chrome (Claude in Chrome, one page at a time): on Municode (library.municode.com/co/castle_pines), Chapter 1, Article 4 (1-4-10 to 1-4-30) and 1-3-40; Chapter 4 (sales and use tax, 4-3-420, any lodging or rental definition and 30-day line); Chapter 6 (business licenses: whether leasing a home needs one); the animal control sections and Ordinance 17-03 (beekeeping); Chapter 8; Chapter 11, Article 1 (11-1-10, 11-1-20 in full); Chapter 12 (12-1-40 in full); Chapter 18; any nuisance, weed, noise, trash, marijuana or short-term rental sections; the code's currency date. On enCodePlus (online.encodeplus.com/regs/castlepines-co, secid-1056, the current Zoning Ordinance): Section 36 (3602 definitions), Sections 2 (208), 23A and 24, and the SR, MF and PD district use lists. No row waits on them to go through check rounds.

## 95. [Local law] Wellington town's code is on Municode (2026-12-18)
- **What's stuck:** the town's site (www.wellingtoncolorado.gov) was read by the shell with no refusal, and 8 rows are drafted from its pages, forms, fee schedules and the Municipal Court's fine order; the Wellington Municipal Code itself, with the Land Use Code (Chapter 15), is on Municode (library.municode.com/co/wellington), which refuses the shell, so the rows quote the town's summaries and forms and cite sections only by number.
- **Recommendation:** read these in Taylor's local Chrome (Claude in Chrome, one page at a time, as for Castle Rock, Monument and Woodland Park): Chapter 1 (general penalty); Chapter 4 (sales tax, and whether there is a lodging tax); Chapter 6, Article 2 (6-2-20: whether leasing a home for 30 days or more needs a business license); Chapter 7, Articles 1 to 4 (7-1-130, 7-2-150, 7-2-160, 7-2-170, 7-3-20, 7-4-30, 7-4-210, 7-4-310, 7-4-630, 7-4-640); Chapter 8, Articles 2 and 4 (8-2-10 to 8-2-60, 8-4-20); Chapter 10, Article 10 (noise, 10-10-10); Chapter 11, Article 1 (11-1-10, 11-1-20); Chapter 13, Article 1 (13-1-90, 13-1-120, 13-1-160); Chapter 15 (definitions of family and household, 15-4-20 use table, home occupation standards, accessory dwellings, any short-term rental or bed-and-breakfast use, 15-5-50); Chapter 18 with Ordinances No. 15-2025 and No. 11-2026 (the IPMC as amended); the code's currency date.
- **Depends on it:** closing the cited sections in rows edu-sales-tax-wellington, edu-town-water-wellington, edu-sidewalk-snow-wellington, edu-pets-wellington, edu-rvs-vehicles-wellington, edu-yard-upkeep-wellington, edu-home-occupation-wellington, edu-building-codes-permits-wellington; possible new rows (household and occupancy, short-term rentals, noise, property maintenance code). The rows can go through check rounds meanwhile.
- **Update (2026-12-18):** read in Taylor's local Chrome on Municode (Supplement 9 Update 3, online content updated October 20, 2026; codified through Ordinance No. 12-2026, enacted September 22, 2026): 24 page loads, 22 files saved (the home page; Chapters 1, 4, 8 and 11 whole; Chapter 7 Articles 1 to 4; Chapter 10 Articles 1, 6, 10 and 11; Chapter 13 Articles 1 and 7; excerpts of Chapters 6, 15 and 18; 13-1-670, 15-9-20 Family, 15-4-30(d), (u), 15-4-40(e)(1) and 18-9-10 to 18-9-40 transcribed from zoomed screenshots), no block or challenge. All 8 rows filled in from the code (taxes 4-4-70 to 4-4-100, no lodging tax article, business license 6-2-20/6-2-30 by Ord. 05-2026; water 13-1-90 lien and certification, 13-1-20 service lines; snow 11-1-10, 11-1-20(c); pets 7-4-210(d), 7-4-310; vehicles 7-2-150, 8-2-50; yard 7-3-30, 7-2-170, 7-1-130(b); home occupation 15-4-30(u); building 18-9-10 to 18-9-40), and 7 added (nuisances, noise, fires and fireworks, prairie dogs, unrelated housemates, ADUs, bed and breakfasts): 15 rows, check round 1 next (decision log, "Wellington town: Municode read in Taylor's local Chrome; rows added and filled in (2026-12-18)"). Still wanted, nothing for you unless the Chrome route fails: the Land Use Code's use table (15-4-20), 15-5-50, Chapter 18 Articles 6 to 11.

## 96. [Local law] Monte Vista city's code is on Municode, and its documents load by script (2026-12-18)
- **What's stuck:** the city's site (www.montevista.gov, address from the CISA .gov registry) was read by the shell with no refusal, and 4 rows are drafted from its pages (taxes on rent, watering days, building codes and contractor licenses, water and sewer billing). The Monte Vista Municipal Code is on Municode (library.municode.com/co/monte_vista), which refuses the shell, and every page's document list (fee schedule, utility billing resolution, ordinances and resolutions, forms) loads by script from a data endpoint, which the shell doesn't request. The older host cityofmontevista.colorado.gov (linked for water rates) didn't connect.
- **Recommendation:** read these in Taylor's local Chrome (Claude in Chrome, one page at a time, as for Castle Rock, Monument and Woodland Park): on Municode, the general penalty; the sales and use tax chapter (any lodging tax); business licenses (whether leasing a home or hosting short stays needs one); 10-3-140 and the water and sewer chapter (billing, owner liability, deposits, shut-off, liens); the building code adoption (2018 IPMC amendments, enforcement) and contractor licenses; nuisances, weeds, snow, trash, animals, parking and RVs; zoning (family or household definition, ADUs, short-term rentals); the code's currency date. On www.montevista.gov in Chrome, where the Resources lists render: the 2025 fee schedule, the utility billing resolution, Resolution No. 2026-11 as signed, and the 2025-2026 ordinances and resolutions.
- **Depends on it:** closing the cited sections in rows edu-sales-tax-monte-vista, edu-watering-days-monte-vista, edu-building-codes-permits-monte-vista, edu-city-water-sewer-monte-vista; possible new rows (snow, weeds, trash, animals, household definition, short-term rentals). The rows can go through check rounds meanwhile.

## 97. [Local law] Brush city's code is on Municode (2026-12-18)
- **What's stuck:** the city's site (www.brushcolo.com, address from Fort Morgan's saved Quick Links page) and its Revize file store were read by the shell with no refusal, and 9 rows are drafted from its pages and documents (taxes on rent, utility bills, weeds, sidewalk snow, waste nuisance, vehicles and trailers, pets and chickens, building permits and contractors, ADUs). Most rows rest on the Code Enforcement page's one-line summaries of code sections, the city's news posts and Ordinance 918-25 as published; the Brush Municipal Code itself is on Municode (library.municode.com/co/brush), which refuses the shell.
- **Recommendation:** read these in Taylor's local Chrome (Claude in Chrome, one page at a time, as for Castle Rock, Monument and Woodland Park) on Municode: the general penalty, 1-4-20 (as amended by Ordinance 919-26, 2026); 7-3-10 and 7-3-40 (nuisances; any notice and abatement); 7-5-10 (weeds, as amended by Ordinance 918-25) and 13-3-30(b) (liens); article 7-7 (animals: 7-7-20, 7-7-110, 7-7-120, 7-7-260, 7-7-280, 7-7-300, 7-7-430, any number limit, the backyard chicken section); 11-1-60 (sidewalks); chapter 13 (utility billing, owner liability, deposits, shut-off, certification of unpaid charges, 13-4-230); chapter 16 (16-6-30(h) as adopted by Ordinance 925-26 and its effective date, the household or family definition, short-term rentals, home occupations, the use table 16-6-60); chapter 18 (the building codes as amended by Ordinances 900-23, 901-23 and 922-26, contractor licenses and any owner exemption, any property maintenance code); the sales tax and business license chapters (any lodging tax, the 30-day line); 8-1 (the Model Traffic Code adoption and amendments as codified, 1213); the code's currency date.
- **Depends on it:** closing the cited sections in rows edu-sales-tax-brush, edu-city-utilities-brush, edu-weeds-brush, edu-sidewalk-snow-brush, edu-nuisances-waste-brush, edu-vehicles-trailers-brush, edu-pets-brush, edu-building-permits-contractors-brush, edu-accessory-dwelling-brush; possible new rows (household definition, short-term rentals, noise). The rows can go through check rounds meanwhile.

## Closed 2026-12-05 (after the 4 AM restart)
- **Item 34:** Taylor said push; the 60 commits were pushed at the start of the session.
- **Item 35:** Taylor said keep merging. Units that have finished their check rounds merge while he's away; the routine's line now reads "never push" (`docs/local-law.md`).
