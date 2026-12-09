# Independent check, round 1 (SOP rule 80): 10 La Plata County rows, 2026-12-08

Checker: a fresh agent that drafted none of the rows. Read only from disk: nothing fetched, no Chrome, no git, no repo CSV edited. Sources:
- La Plata County corpus (`~/local-corpus-build/CO/la-plata-county/`): the 13 Chrome extracts in `chrome-2026-12-08/` (every SHA-256 in its SOURCES.txt re-hashed: all OK), `screening-2026-12-08.txt`, and the lpcgov.org pages in `derived/pages/` (lodging-tax, vrbo, personal-cultivation, fire-restrictions). `~/local-corpus-build/CO/county-lodging-2026-12-02/`: the DR 1003 transcript (La Plata line, caveat, DR 1485 line) and the July-December 2026 rate workbook (parsed by my own script: Unincorporated 5.9 = state 2.9 + county 3; Upper Pine River FPD +1; Purgatory "MDT 2.5"; Bayfield and Ignacio city 3, FPD 1 for Bayfield; Durango self-collected). `~/local-corpus-build/CO/_state/census/` (st08_co_place2020.txt, b25003.dat).
- 2026 C.R.S. (`_state/statutes/`): 30-28-209 whole; 30-28-124 whole and 124.5 (shown repealed); 30-15-102; 30-15-401(2)(a), (1)(n.5) and a search of 30-15-401 for tenant, lessee, landlord, occupant; 30-15-402 with its source note (L. 2026, HB 26-1239, effective August 12); 30-11-107.5 (1) to (3)(h); 39-26-102(11); 39-26-704(3)(a), (b); 29-2-105(1)(d); 35-5.5-118.5(1) to (3); 18-18-406(3); 18-1.3-501(1)(a.5); 18-1.3-503(1.5), (1.6); 29-20-111; 29-35-402(21); 38-12-505(1)(b)(IX); 38-12-506.
- Parent rows (joined library): `edu-rent-tax-co`, `edu-required-disclosures-co`, `edu-no-recycling-notice-rule-co`, `landscaping-irrigation`, `pet-policy`, `edu-fire-code-standard-co`, `edu-accessory-dwelling-unit-co`, `edu-cannabis-co`, `no-sublet-assign`, `permitted-occupants` (all VERIFIED). Each La Plata row only adds; none says a state row is untrue.
- **Quote check:** my own script (`/tmp/claude-1000/s/247620952700/scratchpad/la-plata-r1/tools/qc.py`, `python3 -I`, CSV, negatives file and sources as arguments; case, punctuation and spacing normalized): all 22 double-quoted passages in titles and bodies found (the "Home Ignition Zone" quote is nested inside the 304.1.2 quote and checks as fragments); every single-quoted source quotation in the notes found, the "missing" ones being the rows' own phrases ('every adult tenant', 'appear to be', 'for the courts'), a statute quote (35-5.5-118.5(1), confirmed in title 35), an ellipsis ('Up to six plants ... per Colorado resident'), the en dash note, the fee schedule's 'Lodging & Entertainment' (not saved; below) and one transcription slip in the dogs row's notes (below). 15 planted negatives (15 days and 60 days for 30, "incorporated areas", "duty of the landowner", "on federal land", "related individuals", "by the owner of the dwelling unit", "the State of Colorado" airspace, "PERMITTED", 25 people, 90 days, "certified copy", "including the jurisdiction of the Southern Ute Indian Tribe", "may be cut down", the control) all reported missing. The edited copies re-check at 22/22.
- **Reused wording** (script, substring of the VERIFIED row): the habitability paragraph is `edu-trash-service-englewood`'s word for word; the 30-28-209 paragraph `edu-smoke-co-alarms-larimer-county`'s; the 30-28-124 paragraph (ADU and grow rows) `edu-accessory-dwelling-garfield-county`'s; the weed penalty `edu-noxious-weeds-garfield-county`'s; the 29-20-111 paragraph `edu-household-occupancy-fort-collins`'s; the class 2 misdemeanor clause `edu-animal-control-pueblo-county`'s; the 30-15-402 sentence `edu-wildlife-trash-eagle-county`'s. Each re-read against the 2026 statute: right. No other place's name, fact or figure left in any La Plata title or body (script scan for the source places' names and "city").
- **Form:** all ten rows are 08067, ADDS, inactive, NEEDS_REVIEW, LANDLORD_EDUCATION, ASCII bodies; parents as the drafter names; rule types and groups match the VERIFIED rows on the same topics (the short-term rental row's CONDITIONAL as Garfield County's). A script scan of titles and bodies for process words (Chrome, PDF, research, lead, unread, SOP, rule numbers, checker, drafter, statuses, row, corpus, OCR, fetched, searched, enCodePlus, Claude, Taylor) found only "citation" in its legal sense (dogs row).
- **Parse check:** `local-clauses-CO.csv` 497 records, 20 fields each, LF, round-trips through Python's csv writer byte for byte (before and after the edits); `citations-local-CO.csv` 1,927 lines CRLF before, 1,929 after, every line 10 fields.

**Result: 0 serious, 17 minor (on 9 rows; the household row is clean), plus notes edits on 7 rows, 2 new citation lines and 5 citation line edits.**

## Questions and judgment calls

- **Territory and the Southern Ute Indian Reservation:** every row states the unincorporated county (lodging: 30-11-107.5(1) and DR 1003; building: 18-31; trash: 46-56, 46-57.XII; weeds: 58-101; dogs: 10-21.I, 10-31; fire: 34-1.V, 34-31; Land Use Code rows: 62-4). The reservation stays a lead in every row's notes; the bodies only repeat the code's own words (62-4 "tribal land", 18-31's Southern Ute sentence, 34-1.VII.B tribal trust lands), never a claim about reach. Upheld.
- **PUD guides:** 68-2 is quoted rightly ("If the PUD guide conflicts with this code, the PUD guide shall control"; silent guide, code controls). Upheld in the ADU, grow, household and short-term rental rows.
- **Violation notice before leasing (§114.5):** the quote is exact; "lease" and "lessee" are its words; the notarized statement is limited to a sale or mortgage, as the row says. It fits state law as an addition: the parent `edu-required-disclosures-co` says a city or county may require more, giving the copy is not said to waive anything, and habitability is kept. The "for the courts" sentence on whether 30-28-209's penalties reach leasing is right: 209(1)(a) and (3)(a) speak of erecting, constructing, altering or using a building "in a manner that results in a violation". Two small fixes: the notice that triggers 114.5 is one "from the building official or La Plata County Attorney", not any county notice; and the row's "that follows state law as it read before August 12, 2026" rests on pre-2026 text not in the corpus (below). Observation, no edit: 114.5 sits in 18-35, among the county's amendments to the administrative chapter (the row's citation line calls it the IBC's); it names "any commercial or residential structure" and makes leasing a violation of "this Code", the whole county building code (18-31), so reading it as reaching houses built under the IRC is sound.
- **ADU owner occupancy via 73-2.I.D:** "for the courts" is right, and asking the planning staff is an accepted cautious course (as `edu-nonconforming-use-lakewood`). The notes should also record the points against the reading (73-3.I's "the standards of this section"; 66-3 J and K and 66-5 B and C list ADUs apart from accessory uses; 73-2.II's 400-square-foot tier can't fit a dwelling unit) (minor, notes). The state ADU sentence can now reach a conclusion: the queue's saved ACS table gives Marvel CDP 35 occupied homes and Southern Ute CDP 56 (below).
- **Fire code carry-over (2015 heading):** "for the courts" with the cautious course of following 304.1.2 stands, but the notes should record what the saved text adds: the chapter's contents head Article III "AMENDMENTS, ADDITIONS, AND DELETIONS TO THE INTERNATIONAL FIRE CODE, 2024 EDITION", and 34-31 adopts the 2024 IFC "together with amendments ... as set forth in article III below". Which article 34-37 is in isn't saved (minor, notes). 34-1.VI's "section 43-1(VII)" read as 34-1.VII: upheld.
- **Leaving out 31-15-401(1)(c) for a county:** upheld. 30-15-401 has no tenant, lessee or landlord notice rule (my search found only "owner or occupant" in the weed and rubbish powers and an "owner or tenant" in an unrelated paragraph).
- **Lodging tax 1.9% / 2% and sales tax 2% / 3%:** the body's 2% (DR 1003, the county page "As of July 1, 2020 ... 2.0% County lodging tax ... Prior to July 1, 2020 the County lodging tax was 1.9%") and 3% (workbook, county page) are the right figures to state. But a landlord who opens the code will find 50-91's 1.9 percent, so the body should say why it differs (minor, below). The 2% sales tax in 50-132 and on the vacation rental page stays a notes item and a lead.
- **Is the lodging tax row now enough?** Yes. The statute, the state's DR 1003 list and rate workbook, the county's page and now chapter 50 (levy on the 39-26-102(11) sale, 50-95 persons liable and quarterly returns, 50-96 Durango excluded, 50-100 the 1987 election) agree on everything the body states except the rate, which the state's current figures settle. Chapter 50 has no citation line yet (below), and the LEAD line's note still says the code wasn't read (below). Purgatory: the workbook lists "MDT 2.5" for Purgatory; leaving it out entirely leaves a landlord there short; naming the rate without guessing what MDT stands for is supported (minor, below).
- **Short-term rentals "RESERVED":** upheld; the heading, "Effective on: 10/1/2020", and the definitions searched show no rule. The fee-schedule sentence rests on a page searched on screen and not saved (below).
- **Barking fine table:** the saved table has "Warning Notice* (* 6-month timeframe), First Offense, Second Offense, Third and Subsequent Offense" against "N/A, $50 fine, $250 + court appearance"; the body's "a warning first, then $50 and $250 plus a court appearance" without offense numbers is the right call. The notes misquote the row label (minor, notes).
- **Penalties per chapter and per the 2026 statutes:** building row (114.4's $100 against 30-28-209 as amended), trash (46-57.VII.D and 46-34.I's $300 minimum, "for the courts"; 30-15-402(1), (2)(a)), weeds (35-5.5-118.5(2) to (4); "appear to be" a resolution implementing the Act is fair, since chapter 58 is by resolution and cites 35-5.5), dogs (10-33.I petty offense and civil infraction; 10-32.II.B's $1,000 and 90 days against 18-1.3-503(1.5), "for the courts"; class 2 misdemeanor 120 days and $750 under 18-1.3-501(1)(a.5)), fire (34-1.IX's $500/$750/$1,000 plus restitution; 108.1.1.1, .2, .4; 30-15-402), ADU and grow (80-3, 80-5, 80-6, 80-8.III; 30-28-124 as amended; 124.5 repealed; 7-82 and 30-15-402): all right.

## Rows

### edu-lodging-tax-la-plata-county: MINOR (2), notes, citations

**Minor (the code's 1.9 percent).** Replace (bodyText):
> La Plata County levies a county lodging tax of 2 percent. The Colorado Department

with:
> La Plata County levies a county lodging tax of 2 percent. The county code still prints 1.9 percent, the rate the tax was cut to after the state raised its own lodging tax in 1987, but the county's page says the rate has been 2.0% since July 1, 2020, and the state lists 2% (La Plata County Code sections 50-91, 50-98). The Colorado Department

Why: 50-91 levies "a 1.9 percent lodging tax"; the article's editor's note: "in 1987 the state increased its state lodger's tax, effecting a reduction in the county lodger's tax"; 50-98's reduction rule; the county page: "Prior to July 1, 2020 the County lodging tax was 1.9%."

**Minor (Purgatory).** Replace (bodyText):
> 1 percent Upper Pine River Fire Protection District sales tax in the part of the unincorporated county inside that district (Colorado Department of Revenue, Colorado Jurisdiction Codes and Rates, July-December 2026).

with:
> 1 percent Upper Pine River Fire Protection District sales tax in the part of the unincorporated county inside that district, and a further 2.5 percent tax for Purgatory, so look up the rates for the property's own address (Colorado Department of Revenue, Colorado Jurisdiction Codes and Rates, July-December 2026).

Why: workbook row "PURGATORY | 200024 | LA PLATA | ... | 8.4 | State 2.9 | County 3 | MDT 2.5". Purgatory is not a municipality, so it lies in the unincorporated county; the body names only the rate, not what MDT stands for.

**Notes.** Replace:
> (1) The county's own adopting resolution and ballot measure for the lodging tax aren't saved (the county code is on enCodePlus, script-loaded, and the county's documents host refuses the shell);

with:
> (1) The county's own adopting resolution and ballot measure for the lodging tax aren't saved (the county's documents host refuses the shell; the code's chapter 50, read later in Chrome, is item (8) and gives Res. 1987-87 and the 1987 election, not the 2020 change);

Replace:
> (5) The Purgatory row (MDT 2.5) isn't stated: the workbook's MDT abbreviation and its boundaries weren't confirmed.

with:
> (5) The Purgatory row (MDT 2.5): the workbook's MDT abbreviation and its boundaries weren't confirmed, so at check round 1 the body names only the 2.5 percent the workbook lists for Purgatory and has the landlord look up the address's rates.

Replace:
> the code text looks stale and the body keeps DR 1003's 2%;

with:
> the code text looks stale and the body keeps DR 1003's 2% (at check round 1 the body also states the code's 1.9 percent and the editor's note's reason, so a landlord reading the code isn't misled);

**Citations.** New line after the LEAD line: `La Plata County Code §§ 50-91 to 50-96, 50-98 to 50-100 (lodging tax: levy, persons liable, Durango excluded, election); § 50-132 (county sales tax)`, READ, NEEDS_REVIEW. The LEAD line's note: "the county code (enCodePlus) ... not read" is stale; now "Not found on the county pages read or in the code's chapter 50 (read 2026-12-08 in Chrome; it gives Res. 1987-87 and the November 3, 1987 election, not the 2020 change); ...".

### edu-violation-notice-before-lease-la-plata-county: MINOR (2), notes

**Minor (which notice).** Replace (bodyText):
> So if the county has given you a notice of violation for a home,

with:
> So if the county's building official or the County Attorney has given you a notice of violation for a home,

Why: 114.5 reaches an owner "who has received a notice of violation from the building official or La Plata County Attorney"; a land use or fire code notice doesn't trigger it.

**Minor (claim on unsaved text).** Replace (bodyText):
> (section 18-35, amending section 114.4); that follows state law as it read before August 12, 2026.

with:
> (section 18-35, amending section 114.4), citing state law; the state law it cites no longer sets that fine.

Why: the corpus has only the 2026 text of 30-28-209, which has no $100 fine ((1)(a), (1)(d): civil penalty $100 to $2,650; (3)(a): civil infraction up to $1,000); what the statute said before isn't saved. 114.4 itself says "As provided in C.R.S. § 30-28-209".

**Notes.** Replace:
> (2) 114.4 as amended (Res. 2026-14) still cites the pre-2026 30-28-209 fine of $100;

with:
> (2) 114.4 as amended (Res. 2026-14) still prints a $100 fine 'As provided in C.R.S. 30-28-209', which the 2026 text doesn't provide (the pre-2026 text isn't saved, so at check round 1 the body says only that state law no longer sets that fine);

### edu-trash-wildlife-containers-la-plata-county: MINOR (2), citation note

**Minor.** Replace (bodyText):
> except while set out for pickup by a commercial hauler or directly attended,

with:
> except while set out for pickup by a commercial hauler within the set-out times below or directly attended,

Why: 46-57.IV.A's exception is for a container "being placed out for pick-up by a commercial waste hauler in accordance subsection (B)".

**Minor.** Replace (bodyText):
> Supply containers that meet section 46-57, and tell your tenants the set-out times.

with:
> Supply containers, or a secure place to keep them, that meet section 46-57, and tell your tenants the set-out times.

Why: IV.A.2 allows ordinary containers "stored either within a WPDE or an otherwise secure structure"; the old sentence read as requiring wildlife-proof containers.

Upheld: the 46-34.I / 46-57.VII.D "for the courts"; "both you and your tenant can be cited" (premises "owned, occupied, leased"; person "any individual, resident or occupier"); no lease-shifting advice. **Citation:** line 1898's "not re-read" note updated (I re-read 38-12-505(1)(b)(IX) and 38-12-506: matching).

### edu-noxious-weeds-la-plata-county: MINOR (1)

Replace (bodyText):
> and its Weed Management and Enforcement Plan apply "throughout the unincorporated areas of La Plata County" (La Plata County Code section 58-101).

with:
> include its Weed Management and Enforcement Plan, which is effective "throughout the unincorporated areas of La Plata County" and is enforced under the chapter's inspection, notice and cost rules below (La Plata County Code sections 58-101, 58-110).

Why: 58-101's sentence names only the Plan ("This Plan shall be known ... and shall be effective throughout the unincorporated areas"); 58-110 sends its enforcement to 58-58 to 58-74. The old sentence attached the quote to the whole chapter. The rest checks out (58-58 entry conditions and ten-day certified notice; 58-61's five and ten days; 20 and 100 percent; lien priority; 58-67's 30 days; 58-63, 58-69, 58-74).

### edu-dogs-cats-la-plata-county: MINOR (1), notes, citation note

Replace (bodyText):
> A license runs for one or three years to match the vaccination or waiver, and the tag

with:
> The licensing section has a license expire yearly or every three years, to match the vaccination or waiver (the fee list below also prices a two-year license), and the tag

Why: 10-21.III "expire on either an annual or tri-annual basis"; 10-50.B lists two-year fees ($30, $60, Ord. 2024-03). As written the row contradicted itself one sentence later.

**Notes.** The barking schedule label is misquoted: replace `'Warning Notice*, First Offense, Second Offense, Third and Subsequent Offense'` with `'Warning Notice* (* 6-month timeframe), First Offense, Second Offense, Third and Subsequent Offense'` (as saved). **Citation:** line 1905's "not re-read" note updated (18-1.3-501(1)(a.5) re-read: class 2, 120 days, $750).

### edu-fire-restrictions-weeds-la-plata-county: MINOR (1), notes

Replace (bodyText):
> federal and tribal trust lands in the unincorporated county are exempt from all the county's restrictions

with:
> federal and tribal trust lands in the unincorporated county are exempt from all the county's fire restrictions

Why: 34-1.VII.B: "exempt from all fire restrictions imposed under this code"; "all the county's restrictions" reads wider (the fire code and other chapters).

**Notes.** Replace:
> stated as for the courts; the base 2024 IFC 304.1.2 text isn't in the corpus;

with:
> stated as for the courts; the base 2024 IFC 304.1.2 text isn't in the corpus; at check round 1: the chapter's saved contents head Article III 'AMENDMENTS, ADDITIONS, AND DELETIONS TO THE INTERNATIONAL FIRE CODE, 2024 EDITION', and 34-31 adopts the 2024 IFC 'together with amendments, additions and deletions as set forth in article III below'; the saved text doesn't show which article 34-37 sits in; if it is in Article III, the 2015 heading reads as a leftover and the amendment as carried over, which only strengthens the cautious course;

### edu-additional-dwelling-units-la-plata-county: MINOR (2), notes, new citation line

**Minor.** Replace (bodyText):
> The code calls a second or third home on a parcel with a single-family home an additional dwelling unit:

with:
> The code calls another home on a parcel with a single-family home an additional dwelling unit:

Why: the chapter 62 definition has no number limit, and 73-3.VI covers a fourth or more.

**Minor (the state ADU law can be answered).** Replace (bodyText):
> If your property is in a census designated place, check the place's population and whether it is within a metropolitan planning organization (see Colorado's entry on accessory dwelling units).

with:
> Census estimates count only a few dozen households in each of the county's two census designated places, Marvel and Southern Ute, which points to populations far under 40,000, so the state law likely doesn't reach unincorporated La Plata County, and the county's rules above control (see Colorado's entry on accessory dwelling units).

Why: `_state/census/b25003.dat` (ACS tenure, saved for the queue): 0700000US080679110248940 (Marvel CDP) 35 occupied homes, margin 18; 0700000US080679186272320 (Southern Ute CDP) 56, margin 23; the census place file lists only these two CDPs in the county. Same strength as the VERIFIED Pueblo County row ("points to a population under 40,000, so the state law likely doesn't reach").

**Notes.** Replace "no census figures for La Plata County's CDPs were saved, so the body gives the test without a conclusion;" with the figures and their file (see the copy), and after "which suggests the code treats it as an accessory use;" add the points against that reading (73-3.I, 66-3 J and K, 66-5 B and C, 73-2.II's tier). **Citation:** new line for ACS table B25003 (Marvel and Southern Ute CDPs). Upheld: every 73-3 threshold (70/105 acres; 30/45 agricultural; shared meter, water, septic, access; 2,000 square feet; 6 acres; fourth or more major), the 80-x and 30-28-124 paragraphs.

### edu-home-marijuana-grow-la-plata-county: MINOR (3), notes

**Minor (73-2.I.C).** Replace (bodyText):
> and cause no unmitigated adverse impacts detectable at the property line (section 73-2.I). It needs no land use permit

with:
> and cause no unmitigated adverse impacts detectable at the property line (section 73-2.I). The same standards say an accessory use must be owned and operated by the same person or entity as the principal use (section 73-2.I.C); how that applies to a tenant's grow in a home you own is for the courts, so the cautious course is to ban growing in the lease. It needs no land use permit

Why: 73-2.I.C "Be owned and operated by the same person(s) or entity as the principal use" sits beside the D the row quotes; in a rental the home is owned by the landlord and lived in by the tenant, so a tenant's grow may not meet C on a strict reading. A doubt a landlord needs, stated with a cautious course; the row's later "if you allow it" sentence still works.

**Minor (permit tiers).** Replace (bodyText):
> no visits by the public and no signs; a larger one needs a land use permit (section 73-2.II-IV).

with:
> no visits by the public and no signs; one that is larger, or outside the home and attached garage, needs a land use permit (section 73-2.II-IV).

Why: 73-2.II.A limits the no-permit tier to 400 square feet "only ... within the dwelling unit or attached garage"; III.A's administrative tier reaches a detached garage or out-building.

**Minor (a lot whose homes are owned together).** Replace (bodyText):
> growing must be in an enclosed and locked space (C.R.S. 18-18-406(3)(b), (3)(c)(III)).

with:
> growing must be in an enclosed and locked space (C.R.S. 18-18-406(3)(b), (3)(c)(III)). Whether, on a lot whose homes are owned together, the limit counts each home or the whole lot is for the courts, so the cautious course is no more than 12 plants in all on such a lot.

Why: (3)(c)(III) includes "the real property surrounding a structure, owned in common with the structure, that includes one or more single units"; with an additional dwelling unit common in the county, the row gave the definition without its consequence (the VERIFIED Garfield County grow row states it).

**Notes.** After "(3) 7-81 cites C.R.S. 9-7-113 (not read);" add what round 1 added. Upheld: leaving out 73-14.II.D (applying it through the lead-in would bar every home grow, against 73-14.I and 73-2); odor through the lead-in; the setbacks and "can't host a grow"; 7-81's quote; 7-82; 18-18-406(3)(a)(II)(A), (B).

### edu-short-term-rental-la-plata-county: MINOR (3), notes, citation

**Minor (unsaved source).** Replace (bodyText):
> The code read sets no short-term rental license, permit or registration, and the county's fee schedule lists no rental permit fee (La Plata County Code Appendix A).

with:
> The code read sets no short-term rental license, permit or registration.

Why: Appendix A was searched on screen and no text of it saved (SOURCES.txt: "Pages read on screen, nothing saved ... Appendix A Fee Schedule"; the screening file records only the search). The clause adds nothing the sentence before doesn't say. Citation line 1924 made a LEAD with a note saying why; notes updated.

**Minor.** Replace (bodyText):
> An overnight lodging establishment where an innkeeper lives on the site, with

with:
> An overnight lodging establishment where an innkeeper lives on the site or next door, with

Why: the definition also covers "a building designed but not necessarily occupied as a single-family residence and next to the innkeeper's residence".

**Minor.** Replace (bodyText):
> keep it, since nothing in the county's code stops a tenant from renting your home to guests.

with:
> keep it, since nothing in the county code read stops a tenant from renting your home to guests.

Why: the row's own notes list fifteen chapters not read; "the county's code" claims the whole.

### edu-household-definition-la-plata-county: CLEAN

Quotes exact; "So the code sets no limit" follows from "Any number of individuals"; the room-by-room doubt and cautious course are right; the boarding and lodging house search is recorded in the saved extract's header. **Citation:** line 1927's "not re-read" note updated (29-20-111(3), (4) re-read: matching).

## Copies

Proposed edited copies, built from the repo files as they stood when this report was finished (497 clause records; 1,927 citation lines), with only La Plata lines changed (checked by script: every other record and line identical): `/tmp/claude-1000/s/247620952700/scratchpad/la-plata-r1/local-clauses-CO.csv` (LF, round-trips byte for byte, every record 20 fields, La Plata rows ASCII) and `/tmp/claude-1000/s/247620952700/scratchpad/la-plata-r1/citations-local-CO.csv` (CRLF, 1,929 lines, every line 10 fields). Edits applied by `tools/apply.py` from `tools/edits.py` (each old text asserted to occur once in the file and inside its own row).

## For round 2 or the wrap-up

- The edited passages above, and the two new citation lines.
- Not raised: no general penalty paragraph for the trash row's 46-56 duties beyond 46-34 (they share it, as stated); 46-34.III's "criminal prosecution" left out (30-15-402 now makes such a violation a civil infraction); the lodging row's "Short stays" bullet doesn't mention that a marketplace facilitator collects for the host (the vacation rental page says so), a possible addition.
