# Independent check, round 3 (the last; SOP rule 80): 10 La Plata County rows, 2026-12-08

Checker: a fresh agent that drafted none of the rows and checked neither round 1 nor round 2. Read only from disk: nothing fetched, no Chrome, no git, no repo file edited but this report. Sources:
- La Plata County corpus (`~/local-corpus-build/CO/la-plata-county/`): the 13 Chrome extracts in `chrome-2026-12-08/`, `screening-2026-12-08.txt` and `search-2026-12-08.csv` (all 15 SHA-256 in its SOURCES.txt re-hashed: OK), each extract read whole; the lpcgov.org pages in `derived/pages/` (lodging-tax, vrbo, personal-cultivation, fire-restrictions) and `raw/vrbo.html` (SHA-256 `730d1892...`, matching the corpus SOURCES.txt and MANIFEST.sha256). `~/local-corpus-build/CO/county-lodging-2026-12-02/`: the DR 1003 transcript and the July-December 2026 rate workbook (both SHA-256 match that folder's SOURCES.txt; the workbook parsed by my own script: Unincorporated 5.9 = State 2.9 + County 3; Upper Pine River FPD +1; Purgatory MDT 2.5; Tax Codes sheet "MDT ... Metropolitan District sales tax"). `~/local-corpus-build/CO/_state/census/`: `b25003.dat` (header `GEO_ID|B25003_E001|...`; Marvel CDP 35, margin 18; Southern Ute CDP 56, margin 23) and `st08_co_place2020.txt` (Marvel and Southern Ute the county's only CDPs).
- 2026 C.R.S. (`_state/statutes/`): 18-1.3-503(1.5); 18-18-406(3) whole; 29-2-106 (shown repealed); the local lodging tax section in title 29 that defines "accommodations intermediary"; 30-11-107.5 (1) to (3)(h); 30-15-102; 30-15-402; 30-28-124 (1) to (3)(b) and 124.5 (repealed by HB 26-1239); 30-28-209 (1) to (3)(b); 35-5.5-118.5 (1) to (3)(b); 38-12-506; 39-26-102(5.8), (5.9), (6); 39-26-105(1.5); 39-26-704(3)(a), (b).
- Parent rows (joined library, `lib.csv` in the scratchpad): `edu-rent-tax-co`, `edu-required-disclosures-co`, `edu-no-recycling-notice-rule-co`, `landscaping-irrigation`, `pet-policy`, `edu-fire-code-standard-co`, `edu-accessory-dwelling-unit-co`, `edu-cannabis-co`, `no-sublet-assign`, `permitted-occupants` (all VERIFIED). Each La Plata row only adds; none says a state row is untrue, none proposes a flag.
- **Quote check:** my own script (`/tmp/claude-1000/s/247620952700/scratchpad/la-plata-r3/tools/qc.py`, `python3 -I`, CSV, jurisdiction, negatives file and sources as arguments; case, punctuation, dashes and spacing normalized; nested quotes checked as fragments; the screening file left out because it prints the control string): all 22 double-quoted passages in titles and bodies found. 20 planted near-miss negatives, all reported missing: the control `zzqqxx`; "marketplace facilitators collect all taxes on your behalf"; "booking platforms collect the taxes" (round 2's paraphrase); a 25-person event permit; "ninety (90) consecutive days"; "Durango included"; 114.5 with "La Plata County Sheriff"; 46-56 with 15 days; 46-57.XII "incorporated areas"; the weed Plan "throughout La Plata County"; "airspace of the State of Colorado"; 304.1.2 "by the owner" only; 62-4 "federal land"; "related individuals"; "owner of the dwelling unit"; "SHORT TERM RENTALS - PERMITTED"; 18-31 "including the jurisdiction of the Southern Ute Indian Tribe"; "a 2.0 percent lodging tax" in 50-91; "bi-annual" licenses; 66-3 J pointing to 73-3.III. The edited copy re-checks at 23/23 (the new vacation rental page quote included) and 20/20.
- **Form:** all ten rows 08067, ADDS, inactive, NEEDS_REVIEW, LANDLORD_EDUCATION, ASCII; parents and rule types as before; no team or process words in a title or body by script scan, except the phrase "the code read" / "the text read" (findings 3, 8, 9 below). `check-local.py` OK on the repo and on the edited copies.

**Result: 0 serious, 9 minor (8 title or body edits on 5 rows, 1 citation note), plus notes on 5 rows; 1 citation line edited, 1 added. Not a clean round; rule 80 reads are due on the edited passages (list at the end).**

## Round 2's three leads, decided

1. **The census citation's survey year:** not stated, and not added. `b25003.dat` has only `GEO_ID` and the B25003 estimate and margin columns; no vintage, title or source line is in the file (the Boulder County drafting log already recorded "the ACS vintage isn't recorded"). A year can't be cited from saved text, and the reading doesn't need one: 35 and 56 occupied homes are hundreds of times short of 40,000 people under any recent survey, and the body says "likely" and "estimates". Minor 6 records this in the citation note.
2. **The vacation rental page and booking platforms:** yes, the lodging row should say it, quoted exactly. The saved page (`raw/vrbo.html`, `derived/pages/vrbo.txt`) reads "While marketplace facilitators collect taxes on your behalf, the state of Colorado has several compliance requirements for all vacation rentals ... In order to operate a vacation rental independently of a marketplace facilitator, you must: Maintain a state sales tax license ...". Round 2's paraphrase "booking platforms collect the taxes" is not in the source (planted as a negative, not found). The row's "Short stays" bullet tells every short-stay host to license, collect and remit, which the county itself limits to a rental run without a platform. I did not rest anything on title 39: 39-26-105(1.5) gives a marketplace facilitator a retailer's duties for "tangible personal property, commodities, or services" and relieves a seller with an explicit contract or a good-faith certification, but whether that carries the county lodging tax (30-11-107.5(2)(a) sends it to part 2 of article 2 of title 29, whose collection section 29-2-106, cited by 50-93, is shown repealed) isn't settled by the text. So the body quotes the county and gives a cautious course: the platform's written confirmation of which taxes it collects, and collect any it doesn't (minor 1).
3. **The ADU title's "Second and Third":** retitled. The body's last permit tier is "a major permit for a fourth unit or more" (73-3.VI), and the code's own term, in the chapter 62 definition the body quotes, is "additional dwelling unit" with no number. "Additional Dwelling Units on a Parcel: Which Approval Each Needs" is exact and no longer than the old title (minor 5).

## Round 1's and round 2's edits, rechecked

All right against the saved text: lodging 1.9/2.0 percent (50-91, 50-98, editor's note, county page) and Purgatory's 2.5 percent metropolitan district sales tax (workbook rows and Tax Codes sheet); 114.5's "from the building official or La Plata County Attorney" and the 114.4 fine sentence; trash set-out exception within IV.B and IV.A.2's secure structure; weeds 58-101 with 58-110; dogs one-, two- and three-year licenses (10-21.III, 10-50.B); fire "all fire restrictions" (34-1.VII.B); the ADU definition and the ACS reading under 29-35-402(21)(b); grow 73-2.I.C, 73-2.II.A to G and III.A, the 12-plant lot doubt under 18-18-406(3)(c)(III); short-term rental title, bed and breakfast "next to the innkeeper's residence", Appendix A as a LEAD; the 30-28-209 citation note ((2)(a) to (c), (3)(a) read: match). Household row unchanged and clean.

## Rows

### edu-lodging-tax-la-plata-county: MINOR (4), notes, citation line added

**Minor 1 (round 2's lead: platforms).** Replace (bodyText):
> through the Colorado Department of Revenue (La Plata County Lodging Tax Information page). The county's page adds

with:
> through the Colorado Department of Revenue (La Plata County Lodging Tax Information page). The county's vacation rental page says that "marketplace facilitators collect taxes on your behalf" and lists those steps for a rental run independently of one, so if you take bookings through such a platform, get its written confirmation of which of these taxes it collects and remits for your stays, and collect and remit any it doesn't yourself (La Plata County Vacation Rental by Owner Information page). The county's lodging tax page adds

New citation line after the Lodging Tax Information line: `"La Plata County, Vacation Rental by Owner Information page (lpcgov.org)"`, READ, NEEDS_REVIEW, note giving the fetch (2026-12-09T04:18:21Z, raw/vrbo.html), the quote, and that its "2 percent" sales tax figure isn't followed (notes item (3) still holds: the rate rests on the workbook and the lodging tax page).

**Minor 2 (a dropped condition).** 39-26-704(3)(a) exempts "any natural person who is a permanent resident ... for a period of at least thirty consecutive days during the calendar year or preceding year"; (3)(b) extends it from January 1, 2021 to a local tax unless the local government taxed it "at the time of adoption of its initial sales or use tax ordinance or resolution or subsequent amendment thereto". The row dropped the calendar-year window, the natural-person limit and the amendment. Replace (bodyText):
> and a permanent resident with a written agreement for occupancy of at least thirty consecutive days is exempt from the state's sales tax and from a local sales tax based on it, unless the local government expressly taxed such a sale when it adopted its tax

with:
> and a permanent resident with a written agreement for occupancy of at least thirty consecutive days during the calendar year or the preceding year is exempt from the state's sales tax if a natural person and, since January 1, 2021, from a local sales tax based on it, unless the local government expressly taxed such a sale when it adopted or amended its tax

**Minor 3 (a research limit in the body).** Replace `isn't settled by the text read;` with `isn't settled by the statutes' text;` (the VERIFIED rows' "isn't settled by the text" form).

**Minor 4 (a pointer to an entry that doesn't exist).** Replace `This entry covers unincorporated La Plata County; Durango is its own entry.` with `This entry covers unincorporated La Plata County only.` Durango is NOT_STARTED in `places-CO.csv` and has no row; it may never have one if no rules are found.

**Notes.** After `the body keeps the workbook's 3.0%.` add item (9) recording the four changes and why title 39 isn't relied on.

### edu-additional-dwelling-units-la-plata-county: MINOR (2), notes, citation note

**Minor 5 (round 2's lead: title).** Replace the title `Second and Third Dwelling Units on a Parcel: Which Approval Each Needs` with `Additional Dwelling Units on a Parcel: Which Approval Each Needs`.

**Minor 6 (round 2's lead: survey year).** ACS citation line, replace `st08_co_place2020.txt lists no other CDP in the county. Line added at check round 1."` with `st08_co_place2020.txt lists no other CDP in the county. Line added at check round 1. The file records no survey year, so none is cited (check round 3); counts this small settle the 40,000-person test of 29-35-402(21)(b) whatever the vintage."`

**Notes.** After `80-5.I.A gives 30 days; the statute's 10-day notice is stated as the state's.` add item (5) recording both.

Upheld: every 73-3 threshold; "Section 73-3 doesn't require the owner to live on the parcel or limit renting either home" (73-3 read whole); the 73-2.I.D doubt "for the courts" with asking planning staff as the cautious course; 62-4, 68-2; the 80-x paragraph; the 30-28-124 paragraph (the $3,000 civil infraction is (3)(a)'s figure, against 30-28-209(3)(a)'s $1,000 for building codes: both right).

### edu-noxious-weeds-la-plata-county: MINOR (1), notes

**Minor 7.** 58-63: "No eradication or management of noxious weeds on private property shall occur without applying the same or greater management measures to any land or rights-of-way owned or administered by the BOCC that are adjacent". It sets no order, so "first" reads wider than the text. Replace:
> and the county first applies the same or greater measures to its own adjacent land and rights-of-way (sections 58-63, 58-69).

with:
> and the county can't eradicate or manage weeds on private land without applying the same or greater measures to its own adjacent land and rights-of-way (sections 58-63, 58-69).

**Notes.** After item (3) add (4) with the quote.

### edu-short-term-rental-la-plata-county: MINOR (1, two sentences), notes

**Minor 8 (a research limit in the body).** "The code read" and "the county code read" tell the landlord how far the research went, not a fact about the county. No VERIFIED local row uses that phrasing. What the saved text shows is enough for both sentences: 73-18 reads only "RESERVED", and the chapter 62 definitions name no short-term or vacation rental (the extract's header records that search). Replace `The code read sets no short-term rental license, permit or registration.` with `So that section sets no short-term rental license, permit or registration.`, and `keep it, since nothing in the county code read stops a tenant from renting your home to guests.` with `keep it, since the county rules above don't stop a tenant from renting your home to guests.`

**Notes.** Item (1)'s `(1) the body says the code 'read' sets no permit:` and item (4)'s `as the body says 'the code read'.` are made accurate, and item (5) records the change.

### edu-home-marijuana-grow-la-plata-county: MINOR (1), notes

**Minor 9 (same kind).** Replace `The county code read doesn't expressly permit more than 12.` with `Neither the Land Use Code's marijuana section nor the county's personal cultivation rules expressly permit more than 12 (sections 73-14.I, II; 7-80 to 7-82).` Both are saved (73-14.I, II.A-F; 7-80 to 7-82 whole) and both are already cited. That is what 18-18-406(3)(a)(II)(B) asks about: a county law that "expressly permits" more. Notes: item (2)'s `so 'doesn't expressly permit more than 12';` records the change.

### Rows checked with no finding

- **`edu-violation-notice-before-lease-la-plata-county`:** 18-31 (the Southern Ute sentence quoted, not widened), 18-32 (June 30, 2026), 114.3, 114.4 (the $100 fine "As provided in C.R.S. § 30-28-209", which the 2026 section no longer provides), 114.5 quoted whole, the notarized statement limited to a sale or mortgage; the state paragraph against 30-28-209(1)(a), (1)(b)(II), (1)(d), (1)(f), (2)(a) to (c), (3)(a), including the use-complying-when-built exception and the "for the courts" sentence on leasing as a use. The cautious course (a copy to every adult tenant, signed receipt) doesn't invite a void term.
- **`edu-trash-wildlife-containers-la-plata-county`:** 46-31, 46-34.I to III, 46-56 (quoted), 46-57.III, IV.A, IV.B, VI.B, C, E, VII.A, B, D, VIII.B, IX, XII; the 46-34.I against VII.D "for the courts"; 30-15-402(1), (2)(a); the habitability paragraph against 38-12-506(1) to (3) (separate writing, good faith, consideration, no subsidy, the tenant's skills, never endangering health or safety). The row doesn't tell the landlord to shift trash service by lease (the Littleton round 3 kind of error is absent).
- **`edu-dogs-cats-la-plata-county`:** 10-10 (At-Large a. and b., Harbor(ing), Neighbor(s), Nuisance Barking, Owner, Premises), 10-11.II, 10-20, 10-21.I to V, 10-30, 10-31, 10-32.II.B, 10-33.I and the fine rows, 10-33.II, 10-50.B; 18-1.3-503(1.5) and 30-15-102(1), (2) read. (Not raised: At-Large b. also excepts a dog park, and 10-30 limits a barking citation to six months after the warning; neither changes what a landlord does.)
- **`edu-fire-restrictions-weeds-la-plata-county`:** 34-1.IV to VII, IX; 34-31 (the four districts), 34-33; 108.1, 108.1.1.1, 108.1.1.2, 108.1.1.4; 34-37.II quoted; the 2015/2024 heading "for the courts" with the cautious course; 30-15-402.
- **`edu-household-definition-la-plata-county`:** clean.
- **Territory and the Southern Ute Indian Reservation:** every row states the unincorporated county or quotes the code that does (30-11-107.5(1) and DR 1003; 18-31; 46-56, 46-57.XII; 58-101; 10-31; 34-1.V, 34-31; 62-4). The reservation stays a lead in every row's notes; the bodies only repeat the code's own words ("tribal land", the Southern Ute sentence, "tribal trust lands").
- **Citations:** every section a body cites has a line; READ and LEAD are right (LEAD: the lodging tax's adopting resolution, not saved; Appendix A, not saved). The lodging row's new vacation rental page line is READ (saved page).

## Apply script and copies

`/tmp/claude-1000/s/247620952700/scratchpad/la-plata-r3/tools/apply.py` holds the edits and applies them to the repo files as they are when it runs:

`python3 -I /tmp/claude-1000/s/247620952700/scratchpad/la-plata-r3/tools/apply.py lease-clause-library/local lease-clause-library/local` (from the repo root; arguments: input folder, output folder).

Before writing anything it checks the following:
- Each old text occurs exactly once in its file, inside its own 08067 record and field or its own 08067 citation line.
- `local-clauses-CO.csv` is LF and round-trips through Python's csv writer byte for byte, before and after.
- `citations-local-CO.csv` is CRLF with no bare LF or CR, is edited as raw lines, and every line has the header's 10 fields.
- No record, field or line outside the named ones changes, and every edited field is ASCII.

Tested:
- On the repo files: 15 edits in 10 record fields, 1 citation line edited, 1 inserted (2,016 to 2,017 lines; non-08067 lines identical). The output is in `/tmp/claude-1000/s/247620952700/scratchpad/la-plata-r3/out/`; `check-local.py` passes on it.
- Re-run on its own output: refused, because the old text is gone.
- On a copy with one old text planted in a Littleton row: refused (it occurs twice).
- On a copy with a bare LF planted in the citations: refused.

## For rule 80 reads (edited after the last check)

- Lodging: the vacation rental page quote (`raw/vrbo.html`) and 39-26-704(3)(a), (b).
- Weeds: 58-63.
- Short-term rental: 73-18 and the chapter 62 definitions search.
- Grow: 73-14.I, II and 7-80 to 7-82.
- ADU: the title against 73-3.VI and the chapter 62 definition.

## Not raised

- The ADU and grow rows' 30-28-124 paragraphs give the zoning statute's 10-day notice; the county's own notice (80-5.I.A) gives 30 days, and both are stated.
- The lodging row's rule type (REQUIRED/CONDITIONAL, as Littleton's) and the parent `edu-no-recycling-notice-rule-co`'s "say in the lease who arranges and pays" sentence (a wrap-up item since 2026-12-04).
