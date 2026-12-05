# Independent check, round 2: Las Animas County Court, its Small Claims Division and the 3rd JD

Staging file: `legal-tracker/research/staging/court-las-animas.csv` (10 rows, all NEEDS_REVIEW): 2 rows for the 3rd Judicial District, District Court, 7 for Las Animas County Court (two of them statute-only sheriff rows) and 1 for its Small Claims Division. Round 1's 26 staging edits and 3 contact edits are applied. I checked it on 2026-12-05 from disk only. I fetched nothing, ran no backend tests, didn't use git and edited nothing but this report. I didn't draft the rows or do round 1. I read every row whole (`rule`, `quote`, `citation`, `notes`) and the 7 Las Animas contacts (lines 235-241 of `court-contacts-CO.csv`).

**Counts: 10 checked. OK 7, MINOR 3, SERIOUS 0** (4 staging edits; 2 contact edits).

Round 1's fixes hold. The one error a round 1 fix added is small: the 18-9-117 pieces were put between 18-06's date line and its signature, so the quote reads as if Chief Judge Appel signed the statute (fixed below). The other two fixes close readings a landlord could act on wrongly: a fee-waiver line that still offers mail filing without saying it's for later papers, and "plus mileage" for co-tenants served together in a zone county. The contacts still offer mail filing for a new eviction; round 1 kept that as "the court's published practice", but no page read publishes a filing route by mail (the only "Mailing Address" is the collections office's, for payments), so I propose aligning them.

What I did:
- **Quotes.** My own script (`python3 -I`, paths as arguments, in `/tmp/claude-1000/s/955936699601/scratchpad/chk-las-animas-r2/`), not the drafter's builder or round 1's.
  - Normalization: NFKC; curly quotes and dashes folded; soft hyphens, zero-width spaces, BOMs and no-break spaces handled; whitespace collapsed. Each quote is split on `[...]`; each piece tried with a lowercase hyphen at a line break joined, with the hyphen kept, and as is.
  - Sources: the Las Animas `txt/` copies (the 18-06 transcript, not the empty scan text) and my own tag strip of the saved HTML; the Eagle copy of `e-filing-non-attorneys.txt`; every `rules/lexis/*.txt`, cut at its "Annotations" line; C.R.S. 2026 titles 13, 18, 24, 30 and 38 with page headers removed and every ANNOTATION block cut to the next section heading.
  - **All 163 pieces are found, 0 missing**, each in the source its citation names: 18-9-117 only in title 18; 13-40-112(2) and 13-40-110(1)(a)(II)(B) in title 13; 30-1-104(1.5) and 105.5 in title 30; the warrantless-search sentence only in `cjo-18-06.transcript.txt`; each C.R.C.P. piece in its own rule file; each page piece in its page.
  - **Planted negatives: 25 near misses, all caught**, aimed at round 1's fixes: "whenever" and "warrant requirement" in 18-06's warrantless-search sentence; "posted" without "prominently", and "any public entrance", in 18-9-117(2); "a class 2 petty offense" in (3)(a); "enter or" dropped from (1); "the next day" and "serves the complaint" and "certified mail" in 13-40-112(2); "may contract" and "lowest responsible bidder" in 30-1-104(1.5); "Title XVI" in 13-40-110(1)(a)(II)(B); "an oral inquiry" in (II)(A); "fifteen dollars" and "same time or place" in 105.5(1); "for each process" in 105.5(2); "or a process server" in C.R.C.P. 304(c); "and grounds" in 18-06's scope; "does accept fax filings"; a 9:30 a.m. return; "for each paper served" in (h.5)(II); five days in 13-40-112(3); the row's own "None of the Las Animas County pages read" (not source text); the Collections Investigator at Room 304; "five days" (not business days) in 22-09.
  - **Controls:** 2 positive controls found (the warrantless-search sentence; "such county shall contract"); title 13's annotation-only "An actual appearance always cures a" is present in the raw file and absent once annotations are cut.
  - **With my edits applied to a scratch copy:** every old text occurs once in its row and once in its field, applied in order (machine-checked); each contact old text occurs once in the whole contacts file. The devices quote's pieces are only reordered, so all are still found.
- **Order of pieces.** Within each single source, pieces are in the source's order, except where a quote steps from one section or subsection to an earlier one in the same title (for example 13-40-122(1)(a.5) after (1)(b), 13-6-407 after 13-6-411.5), which follows the rule text's order and is fine. The one misplacement is the devices quote's signature (below).
- **Round 1's fixes, read against the text:**
  - 18-06 and 18-9-117: (1) is read whole (the (a)-(g) matters, "power of control, management, or supervision"), with (2) and (3)(a)-(c). The row's sentence is the VERIFIED Moffat row's (`crt-co-14jd-cjo-19-03-devices`) word for word; the posted-notice condition ("prominently posted at all public entrances ... or ... actually first given") is kept; (3)(b) (fire orders) and (3)(c) don't reach a device order, so the petty offense is right. The warrantless-search sentence is verbatim from page 2 of the transcript (lines 102-104), and "(a warrantless search only where the law allows one)" is at its width.
  - Counter filing for a new eviction: 13-40-112(2)'s "no later than the next business day following the day on which the plaintiff files the complaint" is quoted and cited, and the course follows from it (E-filing can't start an eviction, and mail leaves the filing day unknown). Safe under every reading; see the fee-waiver fix.
  - 30-1-105.5 and the second co-tenant: under (1) and (2) alike, a paper served on a second co-tenant at the same time and place draws $10. Under either reading of (h.5)(II) (a zone fee for each paper, or one fee for all papers in the zone in an operational period) it can't draw a second zone fee, since 105.5(2) charges the single zone fee "for the first process" only. The course's $10 is right under both readings. Its closing "plus mileage" doesn't say that, and in a zone county the rule text and 105.5(2) do (fix below).
  - "shall contract": 30-1-104(1.5) read whole; the row now says "must contract ... by competitive bidding ... where that would cost the county less", and the execution sentence matches "shall not be deemed to authorize". Omitting "awarded to the lowest bidder" makes it narrower, not wrong.
  - 13-40-110(1)(a)(II)(B): quoted; read with (I), (II)(A), (III)(A)-(B) and (d); the rule's three grounds match the statute.
  - Search removals: no row's `rule`, `quote` or `citation` mentions a site search. The notes that list `search-*.html` among the saved files make no claim from them, and the notes that rely on nothing say the searches used `?keys=`. Every remaining "not published" or "no page" statement rests on the pages read: I grepped the county, location, Judges and Staff, virtual courtroom, collections, probation, Cases of Interest and order-listing texts and 22-09 for "sheriff", "small claim", "mediat", "local rule" and "evict" (the only hit is the county page's "Find a Mediator" link), and every saved `.links` file for a sheriff or county-government link (none; the only colorado.gov links are judicialwci and, on the probation page, state agencies). The sheriff appears only in 18-06's consultation sentence, as the service row says.
  - Process-server wording: "a process server or another adult who isn't a party" (returns and sheriff-service courses) is unambiguous and within C.R.C.P. 304(c). The small claims course's "by another adult who isn't a party or by the sheriff" is within C.R.C.P. 504(b) (personal service under 304(c)-(e)); it leaves out the clerk's certified mail (504(c)), which is narrower and safe.
- **Pointers.** Every `crt-`, `co-` and `edu-` id in the ten rows exists in `court-rules-CO.csv`, the staging file or `lease-clauses.csv` (`edu-landlord-lien-co`) (machine-checked; "co-tenant" excluded). No staging id is already merged. Only the three unit courts are used; `lease_row` is blank on all ten; all are NEEDS_REVIEW.
- **Calendar.** October 18, 2027 and October 11, 2027 are Mondays, October 4, 2027 is a Monday (Cabrini Day), and October 8, 2027 is a Friday, so the returns row's example holds. Round 1's full count (every weekday issue date through 2027) isn't affected by round 1's edits, and I didn't redo it.
- **Read whole:** C.R.S. 18-9-117; 13-40-110(1); 13-40-122(1); 30-1-104(1)(a.5)-(h.5), (1.5), (2); 30-1-105.5; 30-1-106(1); C.R.C.P. 504 (rule text); the end of the 18-06 transcript (pages 2-3); the VERIFIED `crt-co-14jd-cjo-19-03-devices`, `crt-co-summit-sheriff-service-fees`, `crt-co-summit-sheriff-eviction-service` and `crt-co-moffat-sheriff-eviction-service`; docs/court-research.md and the decision-log sections named in the prompt.

---

## FINDINGS

### crt-co-3jd-which-orders-govern: OK

Round 1's change holds: "The Las Animas County page links no local rules" rests on the page (no "local rule" text and no such link), and the listing has only 18-06 and 22-09, each listed twice. The judges, Court Executive, Walsenburg address (D03 page), 22-09's five business days and Attachment A, and Rule 306(a)(1)-(2) all match. The notes' void-search sentence is accurate.

### crt-co-3jd-ao-2018-06-devices: MINOR (round 1 put the 18-9-117 pieces between the order's date and its signature)

The rule is right: 18-9-117 is measured exactly as in the VERIFIED Moffat row, with the posted-notice condition, (3)(a)'s petty offense, and the warrantless-search sentence quoted and verbatim. Every statement matches the transcript and is at the order's width; the course is safe.

The error round 1 added: the quote now runs "Dated September 26, 2018 [...] It is unlawful ... [...] ... guilty of a petty offense. [...] Claude W. Appel, Chief District Judge", so the signature line follows the statute, as if the Chief Judge signed it. Each piece is verbatim, but they aren't in their sources' order or grouping. The fix puts the signature after the date, and the statute after the order.

Replace:
> Dated September 26, 2018 [...] It is unlawful
with:
> Dated September 26, 2018 [...] Claude W. Appel, Chief District Judge [...] It is unlawful

Replace:
> is guilty of a petty offense. [...] Claude W. Appel, Chief District Judge
with:
> is guilty of a petty offense.

### crt-co-las-animas-clerk-filing: MINOR (the fee-waiver line still offers mail filing without limiting it to later papers)

Round 1's counter fix is right and quoted: a new eviction at the counter, because 13-40-112(2) has the landlord mail the summons and complaint "no later than the next business day following the day on which the plaintiff files the complaint". Everything else matches its page (address, hours, phone, fax and "does NOT accept fax filings", the clerk, the collections block, the e-filing lines, 13-40-113.5(1)(b) and (e)).

The gap: the course ends "and with a fee waiver, which the statewide page says bars e-filing, file at the counter or by mail." It follows the later-papers sentence, but read alone it tells a landlord with a fee waiver that any filing, a new eviction included, may go by mail. That is the mailing 13-40-112(2) makes unsafe. The fix limits it to later papers.

Replace:
> and with a fee waiver, which the statewide page says bars e-filing, file at the counter or by mail.
with:
> and with a fee waiver, which the statewide page says bars e-filing, file those later papers at the counter or by mail (a new eviction still at the counter).

### crt-co-las-animas-returns: OK

Round 1's two changes hold: the search sentence is gone from the rule, quote and citation, and "by a process server or another adult who isn't a party" can be read only one way. The rest matches its sources and is at its width: 13-6-501(5); 13-40-110(3.5), 111(1), 112(1)-(3), 113(4)(a), 115(1); 24-11-101(1)-(2) and 24-11-110; C.R.C.P. 303.1(b), 304(b)(2), (c), 306(a), 312(a), 355(a)-(b). The October 2027 example is right. Every course step is safe under each reading noted (who hears the case, whether "County Court Civil" covers evictions, abode service after victim-survivor notice).

### crt-co-las-animas-remote: OK

No round 1 change. The prior-approval sentence and the statute are quoted on both sides, and 13-40-113.5(1)(a) controls in a residential county court eviction; 113(4)(c) only after an answer; 113.5(2); Rule 343(i). The Courtroom C code and 415-655-0001 match the virtual page. The course is safe for a case before Judge Mann or the magistrate, since it uses the court's own connection information.

### crt-co-las-animas-self-help: OK

No round 1 change. Sam Benson's entry (both counties, 719-497-8252), Kerry Gabrielson's, and the Important Links match the pages. "No self-help hours or room are published" rests on the Judges and Staff page, which gives none; no search was relied on. The course asks the coordinator only for forms and procedure.

### crt-co-las-animas-mediation-not-published: OK

Round 1's (II)(B) piece is verbatim and in title 13 only. The three grounds match 13-40-110(1)(a)(I), (II)(A)-(B) and (III)(A)-(B); (d)'s affirmative defense and dismissal without prejudice are quoted. The course (written inquiry first; mediation where benefits are disclosed unless a (III) exception applies; a truthful affidavit) is safe.

### crt-co-las-animas-sheriff-service-not-published: MINOR ("plus mileage" doesn't say that a zone county's fee is charged once for papers served together)

Round 1's fee course is right on the $10. A paper on a second co-tenant at the same time and place draws $10 under 105.5(1) and (2), whichever (h.5)(II) reading applies, and a co-tenant served at another time or place is a separate service at $35. The server wording and the notes' search sentence are right. The rule text is at its width: 30-10-515; 30-1-104(1)(a.5), (b.5), (h.5)(I)-(II), (2); 105.5(1)-(2); 106(1); 108; 109; 116(1); the notice-to-quit and co-tenant questions as in the VERIFIED Summit rows.

The gap: the course ends "and $20 for a party not served, plus mileage". In a zone county, 105.5(2) charges "the single zone- or zip code-based mileage fee for the first process and an additional ten dollars for each subsequent process served". So co-tenants served together draw the zone fee once, not once each. The row's own rule text says so, and the VERIFIED Summit row's course says "one zone fee". A landlord checking a bill against this course could accept a second zone fee. The fix states (2)'s rule in the course. It is already quoted and cited. Non-zone mileage under (h.5)(I) is left as it is: 105.5(1) doesn't speak of it.

Replace:
> $10 for each other paper served on the same person or on co-tenants at the same time and place, $35 for a co-tenant
with:
> $10 for each other paper served on the same person or on co-tenants at the same time and place (in a zone county, the zone's single mileage fee is charged for the first of those papers only, 30-1-105.5(2)), $35 for a co-tenant

### crt-co-las-animas-sheriff-writ-not-published: OK

Round 1's (1.5) fix is right. "must contract with a private provider, by competitive bidding, for serving writs where that would cost the county less" matches "such county shall contract ... pursuant to a competitive bidding system". The execution sentence matches "shall not be deemed to authorize". Both are quoted. The rest matches its sources and the VERIFIED `crt-co-summit-sheriff-writ`:
- 13-40-122(1)(a)-(c) and (a.5): the exceptions attach to the SSI, SSDI and Colorado Works 30 days only, as (1)(a)(I)-(II) and (1)(b)(I)-(II) place them;
- 115(3);
- (gg), with both readings;
- 122(2)-(4) and (2.5);
- the lien caution, 38-20-102(3)(a) and 38-20-116(1)-(2).

The notes' search sentence is right.

### crt-co-las-animas-sc-not-published: OK

Round 1's changes hold. "None of the Las Animas County pages read ... has a small claims page, handout, schedule or division notice" is true of every saved text (no "small claim" on any of them). The search is out of the rule, quote and citation. The rest is at its width:
- 13-6-407(2)(b), 410, 411.5(1)-(2) with lesson 6's cautious course;
- Rules 504(a), 507, 511(b) ("at least seven days", as the VERIFIED statewide row), 515(a), 519;
- (b.5).

The service course is within Rule 504(b). It omits the clerk's certified mail (504(c)), which is narrower and safe.

---

## Contact edits

Lines 235-241 match the saved pages field by field. I checked each phone number, email and virtual code against its page (machine grep):
- the Courtroom D listings for Fowler, Mann, McKisson and Williams, and Courtroom C for Berumen;
- 719-793-7100, 719-497-8246 and 719-497-8267;
- the Walsenburg address (D03 page) and Room 301.

None sends the landlord to the clerk with questions. Round 1's line 241 edits hold.

The two clerk contacts that give filing routes for new cases still offer mail for a new eviction. Round 1 kept them because they "state the court's practice". But no page read publishes mail as a filing route: the location page's "In-person and Mailing Address" belongs to the collections office, and the D03 page's mailing is for payments. The row says as much ("no separate mailing address is published"). So the mail route is the row's course, not the court's practice. A landlord reading only the contact could mail a new eviction and miss 13-40-112(2). The fixes match the contacts to the row.

Line 235 (3rd Judicial District, District Court, clerk), `how_to_file`:

Replace:
> At the clerk's counter or by mail to the courthouse. The county page says
with:
> At the clerk's counter or by mail to the courthouse; a new eviction at the counter, so the filing day is known for the next-business-day mailing (C.R.S. 13-40-112(2); crt-co-las-animas-clerk-filing). The county page says

Line 238 (Las Animas County Court, clerk), `how_to_file`:

Replace:
> at the clerk's counter or by mail to the courthouse; no fax filings ('Las Animas County Combined Court does NOT accept fax filings')
with:
> at the clerk's counter, and money and small claims cases also by mail to the courthouse (a new eviction at the counter, so the filing day is known for the next-business-day mailing, C.R.S. 13-40-112(2)); no fax filings ('Las Animas County Combined Court does NOT accept fax filings')

Each old text occurs once in the whole contacts file (machine-checked).

---

## Spot-check

Five high-stakes rules, read against the official text:
1. **C.R.S. 18-9-117(1)-(3) against 18-06.** Checked:
   - the order limits conduct in a public building;
   - (2)'s posted-or-given notice condition;
   - (3)(a)'s petty offense, with (3)(b) about fire orders.

   The devices row matches. Only its quote order needs the fix above.
2. **C.R.S. 13-40-112(2).** Checked: posting only after diligent effort at personal service, and mailing by the next business day after the complaint is filed. The clerk-filing, returns and sheriff-service rows match, with the fee-waiver fix.
3. **C.R.S. 30-1-104(1)(a.5), (b.5), (h.5)(I)-(II), (1.5) and 30-1-105.5(1)-(2).** Checked:
   - $35 and $20;
   - (1.5)'s "shall contract";
   - one zone fee for the first process and $10 for each one after, whichever (h.5)(II) reading applies.

   The writ row matches. The service row matches with the fix above.
4. **C.R.S. 13-40-110(1)(a) and (d).** Checked: the three affidavit grounds with (II)(A)-(B) and (III)(A)-(B), and the affirmative defense with dismissal without prejudice. The mediation row matches.
5. **C.R.S. 13-40-122(1)(a)-(b), (a.5).** Checked:
   - 48 hours;
   - the 10 and 30 days;
   - the two exceptions attached to the benefits 30 days only;
   - the victim-survivor statement.

   The writ row matches.
