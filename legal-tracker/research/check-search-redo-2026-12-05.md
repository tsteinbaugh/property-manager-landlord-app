# Targeted check: VERIFIED court rows resting on a Judicial Branch site search (search redo)

Files: `legal-tracker/research/court-rules-CO.csv` and `court-contacts-CO.csv`. Checked 2026-12-05. Neither file was edited.

The problem: every saved search used `https://www.coloradojudicial.gov/search?keys=...`. The site ignores that parameter, so every saved page shows "No results found." and is no evidence. The real parameter is `search_api_fulltext`. Each search a row relies on was redone with it (first results page only). Results match loosely, rank by relevance and run 25 to a page, so most hits are noise. A result was fetched only where its title suggested it might contradict a row.

**Counts: 78 rows. OK 22, MINOR 47, SERIOUS 9.**

SERIOUS: `crt-co-jefferson-sc-response-form`, `crt-co-broomfield-fed-returns`, `crt-co-eagle-sc-not-published`, `crt-co-teller-returns`, `crt-co-lake-sc-not-published`, `crt-co-summit-sc-not-published`, `crt-co-lake-mediation-not-published`, `crt-co-summit-mediation-not-published`, `crt-co-eagle-mediation-not-published`.

How the rows were found: a script read every field of `court-rules-CO.csv` for "site search", "No results", "search for '", `search?keys` and saved `search-*.html` file names. It found 77 rows: 53 cite a search in `rule`, 77 in `notes` (counting the saved-file lists), 52 quote "No results found.", 50 cite "Judicial Branch site search", and 16 had a `search?keys=` URL as `source_url`. Of these, 19 only list a saved search page among the files they saved. One more row is added, `crt-co-eagle-mediation-not-published`, which has the same finding as its Lake and Summit siblings (78 in all). Two of the 77 (`crt-co-20jd-which-orders-govern`, `crt-co-alamosa-sheriff-not-published`) mention a search the problem doesn't touch. The Clear Creek and Las Animas rows are in staging and are left to their own fixes (see "Not covered").

How each fix was machine-checked (scripts in the session scratchpad, `search-redo/`):
- Every fix was applied in order to an in-memory copy of each row, and every "old" text occurred exactly once in its field when applied.
- No "site search" or "No results found." is left in any `rule`, `quote` or `citation`, and no fix adds a doubled space or stray punctuation.
- Every quote piece added by a SERIOUS fix is found verbatim (whitespace collapsed, curly quotes folded) in the saved text named: `search-redo/txt/*.txt` (PDF and Word through `pdftotext -layout` or `-raw` and `tools/docx2txt.py`), or the saved HTML. The C.R.S. 13-40-113.5(1)(a) pieces were checked against `crt-co-broomfield-virtual-prior-approval`'s VERIFIED quote, which carries the same text.
- Where a `source_url` was the void search URL, it is replaced with the county page the row's notes say was saved.
- `notes` edits only record the redo. Where a row's notes didn't mention the search, the redo sentence is appended after the last words of the notes, which are used as the anchor.

## FINDINGS

### crt-co-23jd-which-orders-govern: MINOR (search sentence out of the rule; nothing contrary)

The conclusion rests on the pages the row read, named in its citation. Redone: '23rd judicial district local rules' (24 results; the first page has the Douglas, Lincoln and Elbert county pages, chief justice directives and unrelated items, and no local rules).


Replace:
>  (site search: no results)
with:
> 

In `quote`, replace:
>  [...] No results found.
with:
> 

In `notes`, replace:
>  ('No results found.'; weak evidence)
with:
>  (void; redone below)

In `notes`, replace:
> (1)(c)(III.5) (2027 version), 13-1-505(1)(a) and 30-1-105.5.
with:
> (1)(c)(III.5) (2027 version), 13-1-505(1)(a) and 30-1-105.5. Searches redone 2026-12-05 with search_api_fulltext (the earlier saved searches used ?keys=, which the site ignores, so they always showed 'No results found.' and are no evidence; first results pages saved in court-corpus-build/CO/search-redo/): '23rd judicial district local rules': 24 results; the first page has the Douglas, Lincoln and Elbert county pages, chief justice directives and unrelated items, and no local rules.


### crt-co-10jd-which-orders-govern: MINOR (search sentence out of the rule; nothing contrary)

The conclusion rests on the pages the row read, named in its citation. Redone: '10th judicial district local rules' (190 results; the first page is unrelated, with no 10th JD local rules).


Replace:
> , and the Judicial Branch site search for '10th judicial district local rules' returned 'No results found.'
with:
> .

In `citation`, replace:
> ; Judicial Branch site search
with:
> 

In `quote`, replace:
>  [...] No results found. [...] 
with:
>  [...] 

In `notes`, replace:
>  13-40-107(1), 112(1), 38-20-109(1) and AOs 18-02 and 13-06.
with:
>  13-40-107(1), 112(1), 38-20-109(1) and AOs 18-02 and 13-06. Searches redone 2026-12-05 with search_api_fulltext (the earlier saved searches used ?keys=, which the site ignores, so they always showed 'No results found.' and are no evidence; first results pages saved in court-corpus-build/CO/search-redo/): '10th judicial district local rules': 190 results; the first page is unrelated, with no 10th JD local rules.


### crt-co-21jd-which-orders-govern: MINOR (search sentence out of the rule; nothing contrary)

The conclusion rests on the pages the row read, named in its citation. Redone: '21st judicial district local rules' (28 results; the first page is unrelated, with no 21st JD local rules); 'Mesa small claims' (113 results; the first page has 9th JD AO 2023-06 and unrelated items, and no Mesa small claims page or handout); 'Mesa eviction' (31 results; the first page has the Mesa County page and unrelated items, and no eviction page or notice).


Replace:
> , and the Judicial Branch site search for '21st judicial district local rules' returned 'No results found.'
with:
> .

In `citation`, replace:
> ; Judicial Branch site search
with:
> 

In `quote`, replace:
>  [...] No results found.
with:
> 

In `notes`, replace:
> Site searches for 'Mesa small claims' and 'Mesa eviction' also returned 'No results found.' (search-mesa-small-claims.html, search-mesa-eviction.html). 
with:
> 

In `notes`, replace:
> A search result of 'No results found.' is weak evidence that no local rule exists. 
with:
> 

In `notes`, replace:
> s text layer). Drafted 2026-12-03; no independent check yet.
with:
> s text layer). Drafted 2026-12-03; no independent check yet. Searches redone 2026-12-05 with search_api_fulltext (the earlier saved searches used ?keys=, which the site ignores, so they always showed 'No results found.' and are no evidence; first results pages saved in court-corpus-build/CO/search-redo/): '21st judicial district local rules': 28 results; the first page is unrelated, with no 21st JD local rules; 'Mesa small claims': 113 results; the first page has 9th JD AO 2023-06 and unrelated items, and no Mesa small claims page or handout; 'Mesa eviction': 31 results; the first page has the Mesa County page and unrelated items, and no eviction page or notice.


### crt-co-11jd-which-orders-govern: MINOR (search sentence out of the rule; nothing contrary)

The conclusion rests on the pages the row read, named in its citation. Redone: '11th judicial district local rules' (66 results; the first page has rule changes, chief justice directives and unrelated orders, and no 11th JD local rules); 'Fremont eviction' (18 results; the first page has the Chaffee, Custer and Park county pages and Legal Resource Day flyers, and no Fremont eviction page or notice); 'Fremont small claims' (86 results; the first page has an unrelated proceeding and an 11th JD overview, and no small claims page or handout).


Replace:
> , and the Judicial Branch site search for '11th judicial district local rules' returned 'No results found.'
with:
> .

In `citation`, replace:
> ; Judicial Branch site search
with:
> 

In `quote`, replace:
>  [...] No results found.
with:
> 

In `notes`, replace:
> Site searches for 'Fremont eviction' and 'Fremont small claims' also returned 'No results found.' (search-fremont-eviction.html, search-fremont-small-claims.html). 
with:
> 

In `notes`, replace:
> A search result of 'No results found.' is weak evidence that no local rule exists. 
with:
> 

In `notes`, replace:
> , 411(a), 13-40-112(1), 30-1-104(1)(gg) and Directive 26-01.
with:
> , 411(a), 13-40-112(1), 30-1-104(1)(gg) and Directive 26-01. Searches redone 2026-12-05 with search_api_fulltext (the earlier saved searches used ?keys=, which the site ignores, so they always showed 'No results found.' and are no evidence; first results pages saved in court-corpus-build/CO/search-redo/): '11th judicial district local rules': 66 results; the first page has rule changes, chief justice directives and unrelated orders, and no 11th JD local rules; 'Fremont eviction': 18 results; the first page has the Chaffee, Custer and Park county pages and Legal Resource Day flyers, and no Fremont eviction page or notice; 'Fremont small claims': 86 results; the first page has an unrelated proceeding and an 11th JD overview, and no small claims page or handout.


### crt-co-9jd-which-orders-govern: MINOR (search sentence out of the rule; nothing contrary)

The conclusion rests on the pages the row read, named in its citation. Redone: '9th judicial district local rules' (127 results; the first page has other districts' orders and 9th JD AO 20-05, and no 9th JD local rules); 'Garfield eviction' (13 results; the first page has the Pitkin County page and 9th JD AO 20-05 (COVID operations, already read), and no Garfield eviction page or notice); 'Garfield small claims' (100 results; the first page has the Pitkin County page, 9th JD AO 2023-06 and the 9th JD overview (January 2026, read: county court judges handle small claims and civil matters under $25,000), and no small claims page or handout).


Replace:
> , and the Judicial Branch site search for '9th judicial district local rules' returned 'No results found.'
with:
> .

In `citation`, replace:
> ; Judicial Branch site search
with:
> 

In `quote`, replace:
>  [...] No results found.
with:
> 

In `notes`, replace:
> Site searches for 'Garfield eviction' and 'Garfield small claims' also returned 'No results found.' (search-garfield-eviction.html, search-garfield-small-claims.html); a search result of 'No results found.' is weak evidence that no local rule exists. 
with:
> 

In `notes`, replace:
> y to them too. Drafted 2026-12-04; no independent check yet.
with:
> y to them too. Drafted 2026-12-04; no independent check yet. Searches redone 2026-12-05 with search_api_fulltext (the earlier saved searches used ?keys=, which the site ignores, so they always showed 'No results found.' and are no evidence; first results pages saved in court-corpus-build/CO/search-redo/): '9th judicial district local rules': 127 results; the first page has other districts' orders and 9th JD AO 20-05, and no 9th JD local rules; 'Garfield eviction': 13 results; the first page has the Pitkin County page and 9th JD AO 20-05 (COVID operations, already read), and no Garfield eviction page or notice; 'Garfield small claims': 100 results; the first page has the Pitkin County page, 9th JD AO 2023-06 and the 9th JD overview (January 2026, read: county court judges handle small claims and civil matters under $25,000), and no small claims page or handout.


### crt-co-6jd-which-orders-govern: MINOR (search sentence out of the rule; nothing contrary)

The conclusion rests on the pages the row read, named in its citation. Redone: '6th judicial district local rules' (261 results; the first page has unrelated orders and directives, and no 6th JD local rules); 'La Plata eviction' (14 results; the first page has no La Plata item); 'La Plata small claims' (33 results; the first page has 6th JD overviews (January 2026, read: the county judges handle civil matters within their jurisdiction; the magistrate handles protection orders, miscellaneous county court cases and domestic relations), and no small claims page or handout).


Replace:
> , and the Judicial Branch site search for '6th judicial district local rules' returned 'No results found.'
with:
> .

In `citation`, replace:
> Judicial Branch site search; 
with:
> 

In `quote`, replace:
>  [...] No results found. [...] 
with:
>  [...] 

In `notes`, replace:
> Site searches for 'La Plata eviction' and 'La Plata small claims' also returned 'No results found.' (search-la-plata-eviction.html, search-la-plata-small-claims.html); a search result of 'No results found.' is weak evidence that no local rule exists. 
with:
> 

In `notes`, replace:
> y to them too. Drafted 2026-12-04; no independent check yet.
with:
> y to them too. Drafted 2026-12-04; no independent check yet. Searches redone 2026-12-05 with search_api_fulltext (the earlier saved searches used ?keys=, which the site ignores, so they always showed 'No results found.' and are no evidence; first results pages saved in court-corpus-build/CO/search-redo/): '6th judicial district local rules': 261 results; the first page has unrelated orders and directives, and no 6th JD local rules; 'La Plata eviction': 14 results; the first page has no La Plata item; 'La Plata small claims': 33 results; the first page has 6th JD overviews (January 2026, read: the county judges handle civil matters within their jurisdiction; the magistrate handles protection orders, miscellaneous county court cases and domestic relations), and no small claims page or handout.


### crt-co-7jd-which-orders-govern: MINOR (search sentence out of the rule; nothing contrary)

The conclusion rests on the pages the row read, named in its citation. Redone: '7th judicial district local rules' (182 results; the first page has 7th JD orders already on the listing and unrelated items, and no 7th JD local rules); 'Montrose eviction' (14 results; the first page has 7th JD AO 2020-18 (already read), and no eviction page or notice); 'Montrose small claims' (39 results; the first page has 7th JD AOs 2019-03, 2012-02 and 2018-04 (already read) and unrelated items, and no small claims page or handout).


Replace:
> , and the Judicial Branch site search for '7th judicial district local rules' returned 'No results found.'
with:
> .

In `citation`, replace:
> Judicial Branch site search; 
with:
> 

In `quote`, replace:
>  [...] No results found. [...] 
with:
>  [...] 

In `notes`, replace:
> A search result of 'No results found.' is weak evidence that no local rule exists; searches for 'Montrose eviction' and 'Montrose small claims' also returned 'No results found.' 
with:
> 

In `notes`, replace:
> y to them too. Drafted 2026-12-04; no independent check yet.
with:
> y to them too. Drafted 2026-12-04; no independent check yet. Searches redone 2026-12-05 with search_api_fulltext (the earlier saved searches used ?keys=, which the site ignores, so they always showed 'No results found.' and are no evidence; first results pages saved in court-corpus-build/CO/search-redo/): '7th judicial district local rules': 182 results; the first page has 7th JD orders already on the listing and unrelated items, and no 7th JD local rules; 'Montrose eviction': 14 results; the first page has 7th JD AO 2020-18 (already read), and no eviction page or notice; 'Montrose small claims': 39 results; the first page has 7th JD AOs 2019-03, 2012-02 and 2018-04 (already read) and unrelated items, and no small claims page or handout.


### crt-co-16jd-which-orders-govern: MINOR (search sentence out of the rule; nothing contrary)

The conclusion rests on the pages the row read, named in its citation. Redone: '16th judicial district local rules' (39 results; the first page is unrelated, with no 16th JD local rules); 'Otero eviction' (15 results; the first page has the Otero, Bent and Crowley county pages and the 16th JD summary (January 2026), read, and no eviction page or notice); 'Otero small claims' (55 results; the first page has 16th JD summaries; the January 2026 summary, read, says 'The county court judges are responsible for traffic, misdemeanor, small claims, evictions, civil cases within their jurisdiction'; no small claims page or handout).


Replace:
> , and the Judicial Branch site search for '16th judicial district local rules' returned 'No results found.'
with:
> .

In `citation`, replace:
> Judicial Branch site search; 
with:
> 

In `quote`, replace:
>  [...] No results found. [...] 
with:
>  [...] 

In `notes`, replace:
> Site searches for 'Otero eviction' and 'Otero small claims' also returned 'No results found.' (search-otero-eviction.html, search-otero-small-claims.html); a search result of 'No results found.' is weak evidence that no local rule exists. 
with:
> 

In `notes`, replace:
> ainst the statutes and C.R.C.P. 306(a); VERIFIED 2026-12-04.
with:
> ainst the statutes and C.R.C.P. 306(a); VERIFIED 2026-12-04. Searches redone 2026-12-05 with search_api_fulltext (the earlier saved searches used ?keys=, which the site ignores, so they always showed 'No results found.' and are no evidence; first results pages saved in court-corpus-build/CO/search-redo/): '16th judicial district local rules': 39 results; the first page is unrelated, with no 16th JD local rules; 'Otero eviction': 15 results; the first page has the Otero, Bent and Crowley county pages and the 16th JD summary (January 2026), read, and no eviction page or notice; 'Otero small claims': 55 results; the first page has 16th JD summaries; the January 2026 summary, read, says 'The county court judges are responsible for traffic, misdemeanor, small claims, evictions, civil cases within their jurisdiction'; no small claims page or handout.


### crt-co-12jd-which-orders-govern: MINOR (search sentence out of the rule; nothing contrary)

The conclusion rests on the pages the row read, named in its citation. Redone: '12th judicial district local rules' (53 results; the first page has the six counties' Court Business Resources pages, truancy protocols and unrelated orders, and no local rules).


Replace:
> , and the Judicial Branch site search for '12th judicial district local rules' returned 'No results found.'
with:
> .

In `citation`, replace:
> ; Judicial Branch site search
with:
> 

In `quote`, replace:
>  [...] No results found. [...] 
with:
>  [...] 

In `notes`, replace:
> e statutes and C.R.C.P. 312(a) and 338; VERIFIED 2026-12-04.
with:
> e statutes and C.R.C.P. 312(a) and 338; VERIFIED 2026-12-04. Searches redone 2026-12-05 with search_api_fulltext (the earlier saved searches used ?keys=, which the site ignores, so they always showed 'No results found.' and are no evidence; first results pages saved in court-corpus-build/CO/search-redo/): '12th judicial district local rules': 53 results; the first page has the six counties' Court Business Resources pages, truancy protocols and unrelated orders, and no local rules.


### crt-co-22jd-which-orders-govern: MINOR (search sentence out of the rule; nothing contrary)

The conclusion rests on the pages the row read, named in its citation. Redone: '22nd judicial district local rules' (21 results; the first page is unrelated, with no 22nd JD local rules).


Replace:
> , and a Judicial Branch site search for '22nd judicial district local rules' returned 'No results found.'
with:
> .

In `citation`, replace:
> Judicial Branch site search; 
with:
> 

In `quote`, replace:
>  [...] No results found. [...] 
with:
>  [...] 

In `notes`, replace:
> 0 reads of round 3's changes and a spot-check of five rules.
with:
> 0 reads of round 3's changes and a spot-check of five rules. Searches redone 2026-12-05 with search_api_fulltext (the earlier saved searches used ?keys=, which the site ignores, so they always showed 'No results found.' and are no evidence; first results pages saved in court-corpus-build/CO/search-redo/): '22nd judicial district local rules': 21 results; the first page is unrelated, with no 22nd JD local rules.


### crt-co-5jd-which-orders-govern: MINOR (search sentence out of the rule; nothing contrary)

The conclusion rests on the pages the row read, named in its citation. Redone: '5th judicial district local rules' (193 results; the first page has other districts' orders and statewide directives, and no 5th JD local rules); '5th judicial district e-filing' (651 results; the first page has other districts' e-filing orders (the 2013 county court e-filing order, read, is the 13th JD's) and unrelated items, and no 5th JD e-filing order).


Replace:
> , and Judicial Branch site searches for '5th judicial district local rules' and '5th judicial district e-filing' returned 'No results found.'
with:
> .

In `citation`, replace:
> Judicial Branch site searches; 
with:
> 

In `quote`, replace:
>  [...] No results found. [...] 
with:
>  [...] 

In `notes`, replace:
> 0 reads of round 3's changes and a spot-check of five rules.
with:
> 0 reads of round 3's changes and a spot-check of five rules. Searches redone 2026-12-05 with search_api_fulltext (the earlier saved searches used ?keys=, which the site ignores, so they always showed 'No results found.' and are no evidence; first results pages saved in court-corpus-build/CO/search-redo/): '5th judicial district local rules': 193 results; the first page has other districts' orders and statewide directives, and no 5th JD local rules; '5th judicial district e-filing': 651 results; the first page has other districts' e-filing orders (the 2013 county court e-filing order, read, is the 13th JD's) and unrelated items, and no 5th JD e-filing order.


### crt-co-14jd-which-orders-govern: MINOR (search sentence out of the rule; nothing contrary)

The conclusion rests on the pages the row read, named in its citation. Redone: '14th judicial district local rules' (235 results; the first page is unrelated, with no 14th JD local rules); 'Moffat eviction' (15 results; the first page has the Moffat, Routt and Grand county pages and a 14th JD self-help page copy (read: Sherlock contacts and links to statewide forms, eviction forms among them), and no Moffat eviction page or notice).


Replace:
> , and Judicial Branch site searches for '14th judicial district local rules' and 'Moffat eviction' returned 'No results found.'
with:
> .

In `citation`, replace:
> Judicial Branch site searches; 
with:
> 

In `quote`, replace:
>  [...] No results found. [...] 
with:
>  [...] 

In `notes`, replace:
> 0 reads of round 3's changes and a spot-check of five rules.
with:
> 0 reads of round 3's changes and a spot-check of five rules. Searches redone 2026-12-05 with search_api_fulltext (the earlier saved searches used ?keys=, which the site ignores, so they always showed 'No results found.' and are no evidence; first results pages saved in court-corpus-build/CO/search-redo/): '14th judicial district local rules': 235 results; the first page is unrelated, with no 14th JD local rules; 'Moffat eviction': 15 results; the first page has the Moffat, Routt and Grand county pages and a 14th JD self-help page copy (read: Sherlock contacts and links to statewide forms, eviction forms among them), and no Moffat eviction page or notice.


### crt-co-elpaso-sc-mediation-fee: MINOR (search sentence out of the rule; nothing contrary)

The conclusion rests on the pages the row read, named in its citation. Redone: 'El Paso small claims' (146 results; the first page has 4th JD appeal-docket orders, a Spanish JDF 248 and 18th JD self-help sheets, and no El Paso small claims page or handout); '4th judicial district local rules' (307 results; the first page has El Paso pages and unrelated items, and no 4th JD local rules).


Replace:
> , and the Judicial Branch site search for 'El Paso small claims' returns no results
with:
> 

In `notes`, replace:
>  ('No results found.'; the site search also found nothing for 4th JD local rules, so it is weak evidence)
with:
>  (void; redone below)

In `notes`, replace:
> court; no row. Drafted 2026-12-03; no independent check yet.
with:
> court; no row. Drafted 2026-12-03; no independent check yet. Searches redone 2026-12-05 with search_api_fulltext (the earlier saved searches used ?keys=, which the site ignores, so they always showed 'No results found.' and are no evidence; first results pages saved in court-corpus-build/CO/search-redo/): 'El Paso small claims': 146 results; the first page has 4th JD appeal-docket orders, a Spanish JDF 248 and 18th JD self-help sheets, and no El Paso small claims page or handout; '4th judicial district local rules': 307 results; the first page has El Paso pages and unrelated items, and no 4th JD local rules.


### crt-co-jefferson-sc-response-form: SERIOUS (the 1st JD publishes a Jefferson 'Small Claims Cases' brochure)

The redone 'Jefferson small claims' search lists 'Small Claims brochure Final.pdf' (March 2024 upload). It is the 1st Judicial District's 'Small Claims Cases' brochure for the Jefferson County Courts and Administration Building, revised 12/13/2018, read. It contradicts the row's opening 'Jefferson County Court publishes no small claims procedures of its own.' Its points match the statewide rows (the $7,500 limit, 2 filings a month and 18 a year, service at least 15 days before trial, an attorney's entry at least 7 days before trial). It adds Jefferson trial practice: a trial at least 30 days after filing, 3 paper copies of exhibits, phone evidence printed, the party's own device for video, and a subpoena served 48 hours before trial. Its venue line is shorter than the rule, so the fix points to the venue rows.


Replace:
> , and the Judicial Branch site search for 'Jefferson small claims' returns no results
with:
> 

Replace:
> Jefferson County Court publishes no small claims procedures of its own. Its Local Forms page has
with:
> The 1st Judicial District publishes a 'Small Claims Cases' brochure for the Jefferson County Courts (revised 12/13/2018, on the Judicial Branch site). It says to file at the Clerk of Court's Office and that 'Your trial will be set at least 30 days from the date you file'; service 'must be completed at least 15 days before the trial date, and proof of service must be filed with the Court'; evidence on phones must be printed, video or audio brought in a format the court can keep (a flash drive or CD) with your own laptop or other device for the court's HDMI screen, and 'Bring 3 paper copies of your exhibits', plaintiffs numbering and defendants lettering them; a subpoena 'must be personally served on the witness at least 48 hours before the trial date'; and a party's attorney files an entry of appearance at least seven days before the first scheduled trial date. Its line on filing where the property is ('this applies only in actions to enforce restrictive covenants or arising from a security deposit dispute') is shorter than the venue rule, which controls (co-rule-503-a-small-claims-venue); check venue before filing (co-rule-small-claims-venue-check-before-filing). The court's Local Forms page has

Replace:
> not the form's.
with:
> not the form's; at trial, bring 3 paper copies of each exhibit, numbered, phone photos and messages printed, and any video on a flash drive or CD with your own device to show it.

In `citation`, replace:
> C.R.S. 13-32-101(1)(c)(III.5), (1)(d), (9)
with:
> C.R.S. 13-32-101(1)(c)(III.5), (1)(d), (9); 1st Judicial District, Small Claims Cases brochure (revised 12/13/2018; coloradojudicial.gov/sites/default/files/2024-03/Small%20Claims%20brochure%20Final.pdf)

In `notes`, replace:
>  ('No results found.'; the site search also found nothing for 1st JD local rules, so it is weak evidence)
with:
>  (void; redone below)

In `notes`, replace:
> )(a); CJO 2017-10 OCR; sheriff evictions page; local forms).
with:
> )(a); CJO 2017-10 OCR; sheriff evictions page; local forms). Searches redone 2026-12-05 with search_api_fulltext (the earlier saved searches used ?keys=, which the site ignores, so they always showed 'No results found.' and are no evidence; first results pages saved in court-corpus-build/CO/search-redo/): 'Jefferson small claims': 176 results; the first page has the Jefferson Local Forms page and the 1st JD 'Small Claims Cases' brochure (Small Claims brochure Final.pdf, March 2024 upload, revised 12/13/2018), read (see crt-co-jefferson-sc-response-form); '1st judicial district local rules': 159 results; the first page has the Jefferson Local Forms and Legal Resources page and unrelated orders, and no 1st JD local rules. Saved search-redo/doc-small-claims-brochure-final-2024-03.pdf (text: search-redo/txt/raw-small-claims-brochure.txt, pdftotext -raw for reading order). The brochure's limit ($7,500), filing cap (two a month, 18 a year) and 15-day service match the statewide rows (crt-co-small-claims-limit, crt-co-small-claims-filing-cap, co-rule-504-a-small-claims-service-15-days).

In `quote`, replace:
> 5,000.00 $145 [...] Normal/Money Cases $265 13-32-101(1)(d);
with:
> 5,000.00 $145 [...] Normal/Money Cases $265 13-32-101(1)(d); [...] Take your completed forms to the Office of the Clerk of Court. Your trial will be set at least 30 days from the date you file. [...] Service must be completed at least 15 days before the trial date, and proof of service must be filed with the Court. [...] any evidence on phones (photos, text messages, emails) need to be printed out. If you have video or audio recordings, these will need to be in a format that can be kept by the Court, i.e. a flash drive, CD, etc. You must provide a laptop or other device that can be connected to the Court’s HDMI cable and screen to display these exhibits. [...] Bring 3 paper copies of your exhibits to your court date. [...] Plaintiffs are to mark their exhibits with numbers (1,2,3, etc.) and Defendants are to mark their exhibits with letters (A,B,C, etc.) [...] The subpoena must be personally served on the witness at least 48 hours before the trial date. [...] your attorney must file an entry of appearance with the Court at least seven days before the date set for the first scheduled trial date. [...] the county where the real property is located (this applies only in actions to enforce restrictive covenants or arising from a security deposit dispute). [...] Revised 12/13/2018. This brochure is published by the 1st Judicial District as a public service.


### crt-co-larimer-fed-mediation: OK (search cited in notes only; nothing contrary)

The rule's conclusion doesn't rest on the search. Redone: 'Larimer mediation' (54 results; the first page has the statewide Find an ODR Mediator page and an 8th JD ODR mediator list (September 2023, read: 'ODR is not currently referring parties to mediation, the parties must agree on which mediator they will use'), and no Larimer eviction mediation page); '8th judicial district local rules' (150 results; the first page has other districts' orders, and no 8th JD local rules).


In `notes`, replace:
> Site searches for 'Larimer mediation' and '8th judicial district local rules' return 'No results found.' (search-larimer-mediation.html, search-8th-local-rules.html; weak evidence).
with:
> Searches redone 2026-12-05 with search_api_fulltext (the earlier saved searches used ?keys=, which the site ignores, so they always showed 'No results found.' and are no evidence; first results pages saved in court-corpus-build/CO/search-redo/): 'Larimer mediation': 54 results; the first page has the statewide Find an ODR Mediator page and an 8th JD ODR mediator list (September 2023, read: 'ODR is not currently referring parties to mediation, the parties must agree on which mediator they will use'), and no Larimer eviction mediation page; '8th judicial district local rules': 150 results; the first page has other districts' orders, and no 8th JD local rules.


### crt-co-douglas-sc-published: MINOR (search sentence out of the rule; nothing contrary)

The conclusion rests on the pages the row read, named in its citation. Redone: 'Douglas small claims' (168 results; the first page has 18th and 23rd JD self-help sheets (the 23rd JD sheet byte-identical to the one read), 23rd JD assignment orders and unrelated items, and no Douglas small claims page or handout).


Replace:
> the site search for 'Douglas small claims' returns no results; 
with:
> 

In `citation`, replace:
> Judicial Branch site search, "Douglas small claims"; 
with:
> 

In `quote`, replace:
> No results found. [...] 
with:
> 

In `notes`, replace:
>  ('No results found.'; weak evidence, as for the other districts)
with:
>  (void; redone below)

In `notes`, replace:
> en (VERIFIED). Drafted 2026-12-03; no independent check yet.
with:
> en (VERIFIED). Drafted 2026-12-03; no independent check yet. Searches redone 2026-12-05 with search_api_fulltext (the earlier saved searches used ?keys=, which the site ignores, so they always showed 'No results found.' and are no evidence; first results pages saved in court-corpus-build/CO/search-redo/): 'Douglas small claims': 168 results; the first page has 18th and 23rd JD self-help sheets (the 23rd JD sheet byte-identical to the one read), 23rd JD assignment orders and unrelated items, and no Douglas small claims page or handout.


### crt-co-pueblo-self-help: OK (search cited in notes only; nothing contrary)

The rule's conclusion doesn't rest on the search. Redone: 'Pueblo eviction' (24 results; the first page has the Pueblo County page, a COVID-19 eviction prevention resource sheet (read: a San Luis Valley list), 10th JD summaries and the Division 304 civil case process notice (byte-identical to the Notice to Attorneys already read); the November 2026 summary says the October 2026 Legal Resource Day offered informational sessions on evictions and small claims).


In `notes`, replace:
> The site search 'Pueblo eviction' returned 'No results found.' (search-pueblo-eviction.html).
with:
> Searches redone 2026-12-05 with search_api_fulltext (the earlier saved searches used ?keys=, which the site ignores, so they always showed 'No results found.' and are no evidence; first results pages saved in court-corpus-build/CO/search-redo/): 'Pueblo eviction': 24 results; the first page has the Pueblo County page, a COVID-19 eviction prevention resource sheet (read: a San Luis Valley list), 10th JD summaries and the Division 304 civil case process notice (byte-identical to the Notice to Attorneys already read); the November 2026 summary says the October 2026 Legal Resource Day offered informational sessions on evictions and small claims.


### crt-co-pueblo-sc-not-published: MINOR (search sentence out of the rule; nothing contrary)

The conclusion rests on the pages the row read, named in its citation. Redone: 'Pueblo small claims' (146 results; the first page has 10th JD summaries (the November 2026 summary, read, says evictions and civil cases are heard by a third county court judge and doesn't say who hears small claims) and unrelated items, and no Pueblo small claims page or handout).


Replace:
> ; and the Judicial Branch site search for 'Pueblo small claims' returned 'No results found.'
with:
> .

In `citation`, replace:
> Judicial Branch site search; 
with:
> 

In `quote`, replace:
>  [...] No results found. [...] 
with:
>  [...] 

In `notes`, replace:
> before-filing. Drafted 2026-12-03; no independent check yet.
with:
> before-filing. Drafted 2026-12-03; no independent check yet. Searches redone 2026-12-05 with search_api_fulltext (the earlier saved searches used ?keys=, which the site ignores, so they always showed 'No results found.' and are no evidence; first results pages saved in court-corpus-build/CO/search-redo/): 'Pueblo small claims': 146 results; the first page has 10th JD summaries (the November 2026 summary, read, says evictions and civil cases are heard by a third county court judge and doesn't say who hears small claims) and unrelated items, and no Pueblo small claims page or handout. The 10th JD summary (November 2026; search-redo/doc-10jd-overview-2026-11.pdf) says civil cases, civil protection orders and evictions 'are heard by a third County Court Judge' and doesn't say who hears small claims.


### crt-co-mesa-fed-hearings-not-published: MINOR (search sentence out of the rule; nothing contrary)

The conclusion rests on the pages the row read, named in its citation. Redone: 'Mesa eviction' (31 results; the first page has the Mesa County page and unrelated items, and no eviction page or notice).


Replace:
> , and a site search for 'Mesa eviction' returned 'No results found.'
with:
> .

In `citation`, replace:
> Judicial Branch site search; 
with:
> 

In `quote`, replace:
>  [...] No results found. [...] 
with:
>  [...] 

In `notes`, replace:
>  109, 116(1); 38-20-116(1)-(2); the statewide e-filing page.
with:
>  109, 116(1); 38-20-116(1)-(2); the statewide e-filing page. Searches redone 2026-12-05 with search_api_fulltext (the earlier saved searches used ?keys=, which the site ignores, so they always showed 'No results found.' and are no evidence; first results pages saved in court-corpus-build/CO/search-redo/): 'Mesa eviction': 31 results; the first page has the Mesa County page and unrelated items, and no eviction page or notice.


### crt-co-mesa-sc-not-published: MINOR (search sentence out of the rule; nothing contrary)

The conclusion rests on the pages the row read, named in its citation. Redone: 'Mesa small claims' (113 results; the first page has 9th JD AO 2023-06 and unrelated items, and no Mesa small claims page or handout).


Replace:
> , and a site search for 'Mesa small claims' returned 'No results found.'
with:
> .

In `citation`, replace:
> Judicial Branch site search; 
with:
> 

In `quote`, replace:
> No results found. [...] 
with:
> 

In `notes`, replace:
> s pages (which list the magistrates' divisions differently).
with:
> s pages (which list the magistrates' divisions differently). Searches redone 2026-12-05 with search_api_fulltext (the earlier saved searches used ?keys=, which the site ignores, so they always showed 'No results found.' and are no evidence; first results pages saved in court-corpus-build/CO/search-redo/): 'Mesa small claims': 113 results; the first page has 9th JD AO 2023-06 and unrelated items, and no Mesa small claims page or handout.


### crt-co-broomfield-fed-returns: SERIOUS (the Broomfield County Court - Civil page publishes a 2021 FED case management order and an FED advisement)

The redone 'Broomfield eviction' search lists the Broomfield 'County Court - Civil' page (https://www.coloradojudicial.gov/county-court-civil), which the Broomfield unit didn't read. It links a County Court Civil Case Management Order for FED and money cases (January 12, 2021) and a Broomfield County Advisement for FED cases, both read. The row's 'publishes no eviction (FED) docket notice: no return-date practice, docket days, ...' is contradicted. Both papers date from the COVID-19 period, and two of their points don't mesh with C.R.S. 13-40-113.5(1)(a) (the in-person requirement and WebEx-only hearings), so the fix states them, quotes the statute (the piece already machine-checked in crt-co-broomfield-virtual-prior-approval) and says the statute controls. The page also links 'Mandatory Mediation Order: Civil Monetary Cases, issued on January 25, 2021' (media/7297), but that file is the 17th JD chief judge's order of May 29, 2020 for Adams County Court money cases, FED excluded. That is noted only.


Replace:
> Broomfield County Court publishes no eviction (FED) docket notice: no return-date practice, docket days, mediation program or division that hears evictions; a Judicial Branch site search for 'Broomfield eviction' returned 'No results found.' What is published:
with:
> Broomfield County Court's 'County Court - Civil' page on the Judicial Branch site lists, for eviction (FED) cases, Judge DeWick's Division 1 virtual courtroom, a case management order for 'Forcible Entry and Detainer (FED/Eviction) and Monetary/Collection Cases, issued January 12, 2021' and a 'Broomfield County Advisement'. The order, written while COVID-19 limited the number of people in the building, says that when the plaintiff has a lawyer 'Neither attorney/defendant is required to appear at the Return Date', but a self-represented plaintiff 'will be given the advisement along with the summons to serve on the defendant(s)' and then 'Both parties are required to appear at the Return Date'; a defendant who wants to contest must file an answer on or before the return date; 'If an answer is filed in a FED (eviction) cases the court will set the matter for hearing according to legal guidelines. Hearings will be scheduled via WebEx until further notice.'; it refers to a Thursday Broomfield civil return docket; and its mandatory mediation reaches only money demand cases. The FED advisement says that when neither party has a lawyer 'BOTH PARTIES ARE REQUIRED TO APPEAR IN PERSON at the date and time listed on the Summons', and that a tenant may mail an answer with the fee at least five business days before the return or file it in person at 17 Descombes Drive. Where these don't mesh: in a residential eviction in county court the court 'shall allow either party and any witness to choose to appear in person or remotely' at any return, hearing or trial (C.R.S. 13-40-113.5(1)(a); crt-co-broomfield-virtual-prior-approval); the statute controls over the advisement's in-person requirement and the order's WebEx-only hearings. Whether the court still follows the 2021 order isn't published; the summons and the court's papers in the case control. No eviction mediation program or division assignment is published. Also published:

Replace:
> For a landlord: attend the return date
with:
> For a landlord: serve the Broomfield FED advisement with the summons and the other papers Rule 304(b)(2) lists (co-rule-304-b2-fed-papers-served), as the 2021 order asks; attend the return date

In `citation`, replace:
> Judicial Branch site search; 
with:
> Broomfield County 'County Court - Civil' page (coloradojudicial.gov/county-court-civil); Broomfield County Court, County Court Civil Case Management Order (January 12, 2021); Broomfield County Advisement (FED); C.R.S. 13-40-113.5(1)(a); 

In `notes`, replace:
> A search result of 'No results found.' is weak evidence. 
with:
> Searches redone 2026-12-05 with search_api_fulltext (the earlier saved searches used ?keys=, which the site ignores, so they always showed 'No results found.' and are no evidence; first results pages saved in court-corpus-build/CO/search-redo/): 'Broomfield eviction': 24 results; the first page has the Broomfield 'County Court - Civil' page (coloradojudicial.gov/county-court-civil), the Broomfield County Advisement for FED cases and the Broomfield County Court Civil Case Management Order of January 12, 2021, all read (see crt-co-broomfield-fed-returns). Saved search-redo/doc-county-court-civil-page.html, doc-broomfield-county-cmo-2021-01-12.pdf and doc-broomfield-advisement-fed.docx (the CMO and FED advisement from their sites/default/files/2023-10/ URLs listed by the search; the page links its copies as media/7295 and media/7299, not fetched), doc-broomfield-media-7296-money-advisement (the money-case advisement: 'NEITHER PARTY IS REQUIRED TO APPEAR IN PERSON') and doc-broomfield-media-7297-mandatory-mediation-money (labeled on the page 'Mandatory Mediation Order: Civil Monetary Cases, issued on January 25, 2021', but the file is the 17th JD chief judge's order of May 29, 2020 mandating mediation in Adams County Court civil money cases, FED excluded). Whether the Broomfield County page links the County Court - Civil page wasn't checked. The 17th JD's 2026 overview says 'the district offers an eviction defense program' without more. 

In `quote`, replace:
>  [...] No results found. [...] 
with:
>  [...] 

In `quote`, replace:
> ate, that party's case must be rereferred to a county judge.
with:
> ate, that party's case must be rereferred to a county judge. [...] Forcible Entry and Detainer (FED/Eviction) and Monetary/Collection Cases, issued January 12, 2021 [...] Neither attorney/defendant is required to appear at the Return Date. [...] All Pro Se filers (Plaintiffs) will be given the advisement along with the summons to serve on the defendant(s). Both parties are required to appear at the Return Date. [...] which requires Defendant(s) to file an Answer with the Court prior to or on the Return date listed in the Summons if they wish to contest the matter. [...] If an answer is filed in a FED (eviction) cases the court will set the matter for hearing according to legal guidelines. Hearings will be scheduled via WebEx until further notice. [...] Wednesday prior to the Thursday Broomfield Civil Return Docket [...] Only on all County Court Money Demand cases where an answer is filed, the Mandatory Mediation Administrative Order will enter [...] IF BOTH PARTIES TO THE CASE ARE NOT REPRESENTED BY AN ATTORNEY, BOTH PARTIES ARE REQUIRED TO APPEAR IN PERSON at the date and time listed on the Summons. [...] Send your Answer and filing fee via US Mail at least five business days prior to the future summons return date to the following address: 17 Descombes Drive, Broomfield, CO 80020. [...] The court shall allow either party and any witness to choose to appear in person or remotely by phone or video on a platform designated by the court at any return, conference, [...] hearing, trial, or other court proceeding.


### crt-co-broomfield-sc-not-published: MINOR (search sentence out of the rule; nothing contrary)

The conclusion rests on the pages the row read, named in its citation. Redone: 'Broomfield small claims' (77 results; the first page has the Broomfield and Adams county pages, 17th JD COVID-era operations orders and 17th JD overviews (the 2026 overview, read, says one county court judge and one magistrate are assigned to Broomfield and that county court judges handle small claims), and no small claims page or handout).


Replace:
> , and a site search for 'Broomfield small claims' returned 'No results found.'
with:
> 

In `citation`, replace:
> Judicial Branch site search; 
with:
> 

In `quote`, replace:
>  [...] No results found. [...] 
with:
>  [...] 

In `notes`, replace:
> 0), 13-40-113.5(1)(b), 30-1-116(1), 38-20-107(1) and 109(1).
with:
> 0), 13-40-113.5(1)(b), 30-1-116(1), 38-20-107(1) and 109(1). Searches redone 2026-12-05 with search_api_fulltext (the earlier saved searches used ?keys=, which the site ignores, so they always showed 'No results found.' and are no evidence; first results pages saved in court-corpus-build/CO/search-redo/): 'Broomfield small claims': 77 results; the first page has the Broomfield and Adams county pages, 17th JD COVID-era operations orders and 17th JD overviews (the 2026 overview, read, says one county court judge and one magistrate are assigned to Broomfield and that county court judges handle small claims), and no small claims page or handout. The Broomfield 'County Court - Civil' page (search-redo/doc-county-court-civil-page.html; see crt-co-broomfield-fed-returns) covers FED and money cases only and has nothing on small claims.


### crt-co-fremont-fed-returns: MINOR (search sentence out of the rule; nothing contrary)

The conclusion rests on the pages the row read, named in its citation. Redone: 'Fremont eviction' (18 results; the first page has the Chaffee, Custer and Park county pages and Legal Resource Day flyers, and no Fremont eviction page or notice).


Replace:
> , and a site search for 'Fremont eviction' returned 'No results found.'
with:
> .

In `citation`, replace:
> Judicial Branch site search; 
with:
> 

In `notes`, replace:
> (c), 30-1-106, 116(1) and Directives 17-02, 17-06 and 18-03.
with:
> (c), 30-1-106, 116(1) and Directives 17-02, 17-06 and 18-03. Searches redone 2026-12-05 with search_api_fulltext (the earlier saved searches used ?keys=, which the site ignores, so they always showed 'No results found.' and are no evidence; first results pages saved in court-corpus-build/CO/search-redo/): 'Fremont eviction': 18 results; the first page has the Chaffee, Custer and Park county pages and Legal Resource Day flyers, and no Fremont eviction page or notice.


### crt-co-fremont-sc-not-published: MINOR (search sentence out of the rule; nothing contrary)

The conclusion rests on the pages the row read, named in its citation. Redone: 'Fremont small claims' (86 results; the first page has an unrelated proceeding and an 11th JD overview, and no small claims page or handout).


Replace:
> , and a site search for 'Fremont small claims' returned 'No results found.'
with:
> .

In `citation`, replace:
> Judicial Branch site search; 
with:
> 

In `quote`, replace:
> No results found. [...] 
with:
> 

In `source_url`, replace:
> https://www.coloradojudicial.gov/search?keys=Fremont%20small%20claims
with:
> https://www.coloradojudicial.gov/courts/trial-courts/fremont-county

In `notes`, replace:
> ial 2026 text. Drafted 2026-12-03; no independent check yet.
with:
> ial 2026 text. Drafted 2026-12-03; no independent check yet. Searches redone 2026-12-05 with search_api_fulltext (the earlier saved searches used ?keys=, which the site ignores, so they always showed 'No results found.' and are no evidence; first results pages saved in court-corpus-build/CO/search-redo/): 'Fremont small claims': 86 results; the first page has an unrelated proceeding and an 11th JD overview, and no small claims page or handout.


### crt-co-garfield-returns-not-published: MINOR (search sentence out of the rule; nothing contrary)

The conclusion rests on the pages the row read, named in its citation. Redone: 'Garfield eviction' (13 results; the first page has the Pitkin County page and 9th JD AO 20-05 (COVID operations, already read), and no Garfield eviction page or notice).


Replace:
> , and a site search for 'Garfield eviction' returned 'No results found.'
with:
> .

In `citation`, replace:
> Judicial Branch site search; 
with:
> 

In `quote`, replace:
> No results found. [...] 
with:
> 

In `source_url`, replace:
> https://www.coloradojudicial.gov/search?keys=Garfield%20eviction
with:
> https://www.coloradojudicial.gov/courts/trial-courts/garfield-county

In `notes`, replace:
> crcp-312.txt). Drafted 2026-12-04; no independent check yet.
with:
> crcp-312.txt). Drafted 2026-12-04; no independent check yet. Searches redone 2026-12-05 with search_api_fulltext (the earlier saved searches used ?keys=, which the site ignores, so they always showed 'No results found.' and are no evidence; first results pages saved in court-corpus-build/CO/search-redo/): 'Garfield eviction': 13 results; the first page has the Pitkin County page and 9th JD AO 20-05 (COVID operations, already read), and no Garfield eviction page or notice.


### crt-co-garfield-sc-not-published: MINOR (search sentence out of the rule; nothing contrary)

The conclusion rests on the pages the row read, named in its citation. Redone: 'Garfield small claims' (100 results; the first page has the Pitkin County page, 9th JD AO 2023-06 and the 9th JD overview (January 2026, read: county court judges handle small claims and civil matters under $25,000), and no small claims page or handout).


Replace:
> , and a site search for 'Garfield small claims' returned 'No results found.'
with:
> .

In `citation`, replace:
> Judicial Branch site search; 
with:
> 

In `quote`, replace:
> No results found. [...] 
with:
> 

In `source_url`, replace:
> https://www.coloradojudicial.gov/search?keys=Garfield%20small%20claims
with:
> https://www.coloradojudicial.gov/courts/trial-courts/garfield-county

In `notes`, replace:
> ial 2026 text. Drafted 2026-12-04; no independent check yet.
with:
> ial 2026 text. Drafted 2026-12-04; no independent check yet. Searches redone 2026-12-05 with search_api_fulltext (the earlier saved searches used ?keys=, which the site ignores, so they always showed 'No results found.' and are no evidence; first results pages saved in court-corpus-build/CO/search-redo/): 'Garfield small claims': 100 results; the first page has the Pitkin County page, 9th JD AO 2023-06 and the 9th JD overview (January 2026, read: county court judges handle small claims and civil matters under $25,000), and no small claims page or handout.


### crt-co-la-plata-returns-not-published: MINOR (search sentence out of the rule; nothing contrary)

The conclusion rests on the pages the row read, named in its citation. Redone: 'La Plata eviction' (14 results; the first page has no La Plata item).


Replace:
> , and a site search for 'La Plata eviction' returned 'No results found.'
with:
> .

In `citation`, replace:
> Judicial Branch site search; 
with:
> 

In `quote`, replace:
> No results found. [...] 
with:
> 

In `source_url`, replace:
> https://www.coloradojudicial.gov/search?keys=La%20Plata%20eviction
with:
> https://www.coloradojudicial.gov/courts/trial-courts/la-plata-county

In `notes`, replace:
> not-published. Drafted 2026-12-04; no independent check yet.
with:
> not-published. Drafted 2026-12-04; no independent check yet. Searches redone 2026-12-05 with search_api_fulltext (the earlier saved searches used ?keys=, which the site ignores, so they always showed 'No results found.' and are no evidence; first results pages saved in court-corpus-build/CO/search-redo/): 'La Plata eviction': 14 results; the first page has no La Plata item.


### crt-co-la-plata-sc-not-published: MINOR (search sentence out of the rule; nothing contrary)

The conclusion rests on the pages the row read, named in its citation. Redone: 'La Plata small claims' (33 results; the first page has 6th JD overviews (January 2026, read: the county judges handle civil matters within their jurisdiction; the magistrate handles protection orders, miscellaneous county court cases and domestic relations), and no small claims page or handout).


Replace:
> , and a site search for 'La Plata small claims' returned 'No results found.'
with:
> .

In `citation`, replace:
> Judicial Branch site search; 
with:
> 

In `quote`, replace:
> No results found. [...] 
with:
> 

In `source_url`, replace:
> https://www.coloradojudicial.gov/search?keys=La%20Plata%20small%20claims
with:
> https://www.coloradojudicial.gov/courts/trial-courts/la-plata-county

In `notes`, replace:
> a-plata-2026-12-04-r1.md) applied 2026-12-04 by Claude Code.
with:
> a-plata-2026-12-04-r1.md) applied 2026-12-04 by Claude Code. Searches redone 2026-12-05 with search_api_fulltext (the earlier saved searches used ?keys=, which the site ignores, so they always showed 'No results found.' and are no evidence; first results pages saved in court-corpus-build/CO/search-redo/): 'La Plata small claims': 33 results; the first page has 6th JD overviews (January 2026, read: the county judges handle civil matters within their jurisdiction; the magistrate handles protection orders, miscellaneous county court cases and domestic relations), and no small claims page or handout.


### crt-co-montrose-returns-not-published: MINOR (search sentence out of the rule; nothing contrary)

The conclusion rests on the pages the row read, named in its citation. Redone: 'Montrose eviction' (14 results; the first page has 7th JD AO 2020-18 (already read), and no eviction page or notice).


Replace:
> , and a site search for 'Montrose eviction' returned 'No results found.'
with:
> .

In `citation`, replace:
> Judicial Branch site search; 
with:
> 

In `quote`, replace:
> No results found. [...] 
with:
> 

In `source_url`, replace:
> https://www.coloradojudicial.gov/search?keys=Montrose%20eviction
with:
> https://www.coloradojudicial.gov/courts/trial-courts/montrose-county

In `notes`, replace:
> ontrose-2026-12-04-r1.md) applied 2026-12-04 by Claude Code.
with:
> ontrose-2026-12-04-r1.md) applied 2026-12-04 by Claude Code. Searches redone 2026-12-05 with search_api_fulltext (the earlier saved searches used ?keys=, which the site ignores, so they always showed 'No results found.' and are no evidence; first results pages saved in court-corpus-build/CO/search-redo/): 'Montrose eviction': 14 results; the first page has 7th JD AO 2020-18 (already read), and no eviction page or notice.


### crt-co-montrose-sc-not-published: MINOR (search sentence out of the rule; nothing contrary)

The conclusion rests on the pages the row read, named in its citation. Redone: 'Montrose small claims' (39 results; the first page has 7th JD AOs 2019-03, 2012-02 and 2018-04 (already read) and unrelated items, and no small claims page or handout).


Replace:
> , and a site search for 'Montrose small claims' returned 'No results found.'
with:
> .

In `citation`, replace:
> Judicial Branch site search; 
with:
> 

In `quote`, replace:
> No results found. [...] 
with:
> 

In `source_url`, replace:
> https://www.coloradojudicial.gov/search?keys=Montrose%20small%20claims
with:
> https://www.coloradojudicial.gov/courts/trial-courts/montrose-county

In `notes`, replace:
> ontrose-2026-12-04-r1.md) applied 2026-12-04 by Claude Code.
with:
> ontrose-2026-12-04-r1.md) applied 2026-12-04 by Claude Code. Searches redone 2026-12-05 with search_api_fulltext (the earlier saved searches used ?keys=, which the site ignores, so they always showed 'No results found.' and are no evidence; first results pages saved in court-corpus-build/CO/search-redo/): 'Montrose small claims': 39 results; the first page has 7th JD AOs 2019-03, 2012-02 and 2018-04 (already read) and unrelated items, and no small claims page or handout.


### crt-co-otero-civil-return-dates: MINOR (search sentence out of the rule; nothing contrary)

The conclusion rests on the pages the row read, named in its citation. Redone: 'Otero eviction' (15 results; the first page has the Otero, Bent and Crowley county pages and the 16th JD summary (January 2026), read, and no eviction page or notice).


Replace:
> , and a site search for 'Otero eviction' returned 'No results found.'
with:
> .

In `citation`, replace:
> Judicial Branch site search; 
with:
> 

In `quote`, replace:
>  [...] No results found. [...] 
with:
>  [...] 

In `notes`, replace:
> ainst the statutes and C.R.C.P. 306(a); VERIFIED 2026-12-04.
with:
> ainst the statutes and C.R.C.P. 306(a); VERIFIED 2026-12-04. Searches redone 2026-12-05 with search_api_fulltext (the earlier saved searches used ?keys=, which the site ignores, so they always showed 'No results found.' and are no evidence; first results pages saved in court-corpus-build/CO/search-redo/): 'Otero eviction': 15 results; the first page has the Otero, Bent and Crowley county pages and the 16th JD summary (January 2026), read, and no eviction page or notice. The 16th JD summary (January 2026; search-redo/doc-16-overview-2026-02.pdf) says 'The county court judges are responsible for traffic, misdemeanor, small claims, evictions, civil cases within their jurisdiction' and the magistrates for 'civil litigation' among other things; it names no division, so the row's course (the papers in the case control) stands.


### crt-co-otero-sc-not-published: MINOR (search sentence out of the rule; nothing contrary)

The conclusion rests on the pages the row read, named in its citation. Redone: 'Otero small claims' (55 results; the first page has 16th JD summaries; the January 2026 summary, read, says 'The county court judges are responsible for traffic, misdemeanor, small claims, evictions, civil cases within their jurisdiction'; no small claims page or handout).


Replace:
> , and a site search for 'Otero small claims' returned 'No results found.'
with:
> .

In `citation`, replace:
> Judicial Branch site search; 
with:
> 

In `quote`, replace:
> No results found. [...] 
with:
> 

In `source_url`, replace:
> https://www.coloradojudicial.gov/search?keys=Otero%20small%20claims
with:
> https://www.coloradojudicial.gov/courts/trial-courts/otero-county

In `notes`, replace:
> ainst the statutes and C.R.C.P. 306(a); VERIFIED 2026-12-04.
with:
> ainst the statutes and C.R.C.P. 306(a); VERIFIED 2026-12-04. Searches redone 2026-12-05 with search_api_fulltext (the earlier saved searches used ?keys=, which the site ignores, so they always showed 'No results found.' and are no evidence; first results pages saved in court-corpus-build/CO/search-redo/): 'Otero small claims': 55 results; the first page has 16th JD summaries; the January 2026 summary, read, says 'The county court judges are responsible for traffic, misdemeanor, small claims, evictions, civil cases within their jurisdiction'; no small claims page or handout. The 16th JD summary (January 2026; search-redo/doc-16-overview-2026-02.pdf) says the county court judges handle small claims; it names no day or division.


### crt-co-alamosa-civil-return-dates: MINOR (search sentence out of the rule; nothing contrary)

The conclusion rests on the pages the row read, named in its citation. Redone: 'Alamosa eviction' (16 results; the first page has a 2023 press release on a 12th JD landlord/tenant law clinic and the Fall 2026 FED Clinic flyer (read: a free Q&A event on October 1 at the Alamosa Combined Courts), and no Alamosa eviction page, notice or order).


Replace:
> , and a site search for 'Alamosa eviction' returned 'No results found.'
with:
> .

In `citation`, replace:
> Judicial Branch site search; 
with:
> 

In `quote`, replace:
>  [...] No results found. [...] 
with:
>  [...] 

In `notes`, replace:
> e statutes and C.R.C.P. 312(a) and 338; VERIFIED 2026-12-04.
with:
> e statutes and C.R.C.P. 312(a) and 338; VERIFIED 2026-12-04. Searches redone 2026-12-05 with search_api_fulltext (the earlier saved searches used ?keys=, which the site ignores, so they always showed 'No results found.' and are no evidence; first results pages saved in court-corpus-build/CO/search-redo/): 'Alamosa eviction': 16 results; the first page has a 2023 press release on a 12th JD landlord/tenant law clinic and the Fall 2026 FED Clinic flyer (read: a free Q&A event on October 1 at the Alamosa Combined Courts), and no Alamosa eviction page, notice or order.


### crt-co-alamosa-sc-not-published: MINOR (search sentence out of the rule; nothing contrary)

The conclusion rests on the pages the row read, named in its citation. Redone: 'Alamosa small claims' (66 results; the first page has 12th JD overviews and unrelated orders, and no small claims page or handout).


Replace:
> , and a site search for 'Alamosa small claims' returned 'No results found.'
with:
> .

In `citation`, replace:
> Judicial Branch site search; 
with:
> 

In `quote`, replace:
> No results found. [...] 
with:
> 

In `source_url`, replace:
> https://www.coloradojudicial.gov/search?keys=Alamosa%20small%20claims
with:
> https://www.coloradojudicial.gov/courts/trial-courts/alamosa-county

In `notes`, replace:
> e statutes and C.R.C.P. 312(a) and 338; VERIFIED 2026-12-04.
with:
> e statutes and C.R.C.P. 312(a) and 338; VERIFIED 2026-12-04. Searches redone 2026-12-05 with search_api_fulltext (the earlier saved searches used ?keys=, which the site ignores, so they always showed 'No results found.' and are no evidence; first results pages saved in court-corpus-build/CO/search-redo/): 'Alamosa small claims': 66 results; the first page has 12th JD overviews and unrelated orders, and no small claims page or handout.


### crt-co-logan-returns-not-published: MINOR (search sentence out of the rule; nothing contrary)

The conclusion rests on the pages the row read, named in its citation. Redone: 'Logan eviction' (27 results; the first page has the Logan and Yuma county pages and unrelated items, and no eviction page or notice).


Replace:
> , and a Judicial Branch site search for 'Logan eviction' returned 'No results found.'
with:
> .

In `citation`, replace:
> Judicial Branch site search; 
with:
> 

In `quote`, replace:
> No results found. [...] 
with:
> 

In `notes`, replace:
> and the second amended 13th JD 2021-17; VERIFIED 2026-12-04.
with:
> and the second amended 13th JD 2021-17; VERIFIED 2026-12-04. Searches redone 2026-12-05 with search_api_fulltext (the earlier saved searches used ?keys=, which the site ignores, so they always showed 'No results found.' and are no evidence; first results pages saved in court-corpus-build/CO/search-redo/): 'Logan eviction': 27 results; the first page has the Logan and Yuma county pages and unrelated items, and no eviction page or notice.


### crt-co-logan-sc-not-published: MINOR (search sentence out of the rule; nothing contrary)

The conclusion rests on the pages the row read, named in its citation. Redone: 'Logan small claims' (61 results; the first page has the county pages, 13th JD orders about one pro se filer and the 13th JD overview (read: county judges handle small civil claims), and no small claims page or handout).


Replace:
> , and a Judicial Branch site search for 'Logan small claims' returned 'No results found.'
with:
> .

In `citation`, replace:
> Judicial Branch site search; 
with:
> 

In `quote`, replace:
> No results found. [...] 
with:
> 

In `source_url`, replace:
> https://www.coloradojudicial.gov/search?keys=Logan%20small%20claims
with:
> https://www.coloradojudicial.gov/courts/trial-courts/logan-county

In `notes`, replace:
> and the second amended 13th JD 2021-17; VERIFIED 2026-12-04.
with:
> and the second amended 13th JD 2021-17; VERIFIED 2026-12-04. Searches redone 2026-12-05 with search_api_fulltext (the earlier saved searches used ?keys=, which the site ignores, so they always showed 'No results found.' and are no evidence; first results pages saved in court-corpus-build/CO/search-redo/): 'Logan small claims': 61 results; the first page has the county pages, 13th JD orders about one pro se filer and the 13th JD overview (read: county judges handle small civil claims), and no small claims page or handout.


### crt-co-delta-returns-not-published: MINOR (search sentence out of the rule; nothing contrary)

The conclusion rests on the pages the row read, named in its citation. Redone: 'Delta eviction' (16 results; the first page has 7th JD AO 2020-18 (CDC moratorium, already read) and the Garate opinion, and no eviction page or notice); 'Delta small claims' (46 results; the first page has 7th JD AO 2018-04 (already read) and unrelated items, and no small claims page or handout).


Replace:
> , and Judicial Branch site searches for 'Delta eviction' and 'Delta small claims' returned 'No results found.'
with:
> .

In `citation`, replace:
> Judicial Branch site searches; 
with:
> 

In `quote`, replace:
> No results found. [...] 
with:
> 

In `notes`, replace:
> 0 reads of round 3's changes and a spot-check of five rules.
with:
> 0 reads of round 3's changes and a spot-check of five rules. Searches redone 2026-12-05 with search_api_fulltext (the earlier saved searches used ?keys=, which the site ignores, so they always showed 'No results found.' and are no evidence; first results pages saved in court-corpus-build/CO/search-redo/): 'Delta eviction': 16 results; the first page has 7th JD AO 2020-18 (CDC moratorium, already read) and the Garate opinion, and no eviction page or notice; 'Delta small claims': 46 results; the first page has 7th JD AO 2018-04 (already read) and unrelated items, and no small claims page or handout.


### crt-co-delta-sc-not-published: MINOR (search sentence out of the rule; nothing contrary)

The conclusion rests on the pages the row read, named in its citation. Redone: 'Delta small claims' (46 results; the first page has 7th JD AO 2018-04 (already read) and unrelated items, and no small claims page or handout).


Replace:
> , and a Judicial Branch site search for 'Delta small claims' returned 'No results found.'
with:
> .

In `citation`, replace:
> Judicial Branch site search; 
with:
> 

In `quote`, replace:
> No results found. [...] 
with:
> 

In `source_url`, replace:
> https://www.coloradojudicial.gov/search?keys=Delta%20small%20claims
with:
> https://www.coloradojudicial.gov/courts/trial-courts/delta-county

In `notes`, replace:
> 0 reads of round 3's changes and a spot-check of five rules.
with:
> 0 reads of round 3's changes and a spot-check of five rules. Searches redone 2026-12-05 with search_api_fulltext (the earlier saved searches used ?keys=, which the site ignores, so they always showed 'No results found.' and are no evidence; first results pages saved in court-corpus-build/CO/search-redo/): 'Delta small claims': 46 results; the first page has 7th JD AO 2018-04 (already read) and unrelated items, and no small claims page or handout.


### crt-co-morgan-returns-not-published: MINOR (search sentence out of the rule; nothing contrary)

The conclusion rests on the pages the row read, named in its citation. Redone: 'Morgan eviction' (12 results; the first page has the Logan and Yuma county pages, and no Morgan eviction page or notice).


Replace:
> A Judicial Branch site search for 'Morgan eviction' returned 'No results found.' 
with:
> 

In `citation`, replace:
> Judicial Branch site search; 
with:
> 

In `quote`, replace:
> No results found. [...] 
with:
> 

In `notes`, replace:
> 0 reads of round 3's changes and a spot-check of five rules.
with:
> 0 reads of round 3's changes and a spot-check of five rules. Searches redone 2026-12-05 with search_api_fulltext (the earlier saved searches used ?keys=, which the site ignores, so they always showed 'No results found.' and are no evidence; first results pages saved in court-corpus-build/CO/search-redo/): 'Morgan eviction': 12 results; the first page has the Logan and Yuma county pages, and no Morgan eviction page or notice.


### crt-co-morgan-sc-not-published: MINOR (search sentence out of the rule; nothing contrary)

The conclusion rests on the pages the row read, named in its citation. Redone: 'Morgan small claims' (116 results; the first page is unrelated, with no small claims page or handout).


Replace:
> , and a Judicial Branch site search for 'Morgan small claims' returned 'No results found.'
with:
> .

In `citation`, replace:
> Judicial Branch site search; 
with:
> 

In `quote`, replace:
> No results found. [...] 
with:
> 

In `source_url`, replace:
> https://www.coloradojudicial.gov/search?keys=Morgan%20small%20claims
with:
> https://www.coloradojudicial.gov/courts/trial-courts/morgan-county

In `notes`, replace:
> 0 reads of round 3's changes and a spot-check of five rules.
with:
> 0 reads of round 3's changes and a spot-check of five rules. Searches redone 2026-12-05 with search_api_fulltext (the earlier saved searches used ?keys=, which the site ignores, so they always showed 'No results found.' and are no evidence; first results pages saved in court-corpus-build/CO/search-redo/): 'Morgan small claims': 116 results; the first page is unrelated, with no small claims page or handout.


### crt-co-montezuma-returns-not-published: MINOR (search sentence out of the rule; nothing contrary)

The conclusion rests on the pages the row read, named in its citation. Redone: 'Montezuma eviction' (14 results; the first page has no Montezuma item).


Replace:
> , and a Judicial Branch site search for 'Montezuma eviction' returned 'No results found.'
with:
> .

In `citation`, replace:
> Judicial Branch site search; 
with:
> 

In `quote`, replace:
> No results found. [...] 
with:
> 

In `notes`, replace:
> 0 reads of round 3's changes and a spot-check of five rules.
with:
> 0 reads of round 3's changes and a spot-check of five rules. Searches redone 2026-12-05 with search_api_fulltext (the earlier saved searches used ?keys=, which the site ignores, so they always showed 'No results found.' and are no evidence; first results pages saved in court-corpus-build/CO/search-redo/): 'Montezuma eviction': 14 results; the first page has no Montezuma item.


### crt-co-montezuma-sc-not-published: MINOR (search sentence out of the rule; nothing contrary)

The conclusion rests on the pages the row read, named in its citation. Redone: 'Montezuma small claims' (26 results; the first page has a 22nd JD transcript request form, ODR brochures and unrelated items, and no small claims page or handout).


Replace:
> , and a Judicial Branch site search for 'Montezuma small claims' returned 'No results found.'
with:
> .

In `citation`, replace:
> Judicial Branch site search; 
with:
> 

In `quote`, replace:
> No results found. [...] 
with:
> 

In `source_url`, replace:
> https://www.coloradojudicial.gov/search?keys=Montezuma%20small%20claims
with:
> https://www.coloradojudicial.gov/courts/trial-courts/montezuma-county

In `notes`, replace:
> 0 reads of round 3's changes and a spot-check of five rules.
with:
> 0 reads of round 3's changes and a spot-check of five rules. Searches redone 2026-12-05 with search_api_fulltext (the earlier saved searches used ?keys=, which the site ignores, so they always showed 'No results found.' and are no evidence; first results pages saved in court-corpus-build/CO/search-redo/): 'Montezuma small claims': 26 results; the first page has a 22nd JD transcript request form, ODR brochures and unrelated items, and no small claims page or handout.


### crt-co-eagle-returns-not-published: MINOR (search sentence out of the rule; nothing contrary)

The conclusion rests on the pages the row read, named in its citation. Redone: 'Eagle eviction' (27 results; the first page has statewide items and copies of an unrelated 'Chapter 5', and no Eagle eviction page or notice); 'Eagle small claims' (112 results; the first page has unrelated proceedings, 5th JD AO 2024-6 (already read) and 5th JD court overviews; the 2024 overview (March 2025 upload), read, says 'Volunteer mediators provide support to the small claims docket in each of the Counties' (see crt-co-eagle-sc-not-published)).


Replace:
> , and Judicial Branch site searches for 'Eagle eviction' and 'Eagle small claims' returned 'No results found.'
with:
> .

In `citation`, replace:
> Judicial Branch site searches; 
with:
> 

In `quote`, replace:
> No results found. [...] 
with:
> 

In `notes`, replace:
> 0 reads of round 3's changes and a spot-check of five rules.
with:
> 0 reads of round 3's changes and a spot-check of five rules. Searches redone 2026-12-05 with search_api_fulltext (the earlier saved searches used ?keys=, which the site ignores, so they always showed 'No results found.' and are no evidence; first results pages saved in court-corpus-build/CO/search-redo/): 'Eagle eviction': 27 results; the first page has statewide items and copies of an unrelated 'Chapter 5', and no Eagle eviction page or notice; 'Eagle small claims': 112 results; the first page has unrelated proceedings, 5th JD AO 2024-6 (already read) and 5th JD court overviews; the 2024 overview (March 2025 upload), read, says 'Volunteer mediators provide support to the small claims docket in each of the Counties' (see crt-co-eagle-sc-not-published).


### crt-co-eagle-sc-not-published: SERIOUS (the 5th JD overview says volunteer mediators support the small claims docket)

The redone 'Eagle small claims' search lists the 5th Judicial District's court overview (2024; March 2025 upload), read. It says 'Volunteer mediators provide support to the small claims docket in each of the Counties'. The row says nothing about mediation in small claims and presents nothing as published beyond the statewide rules. Its 'no small claims page, handout, schedule or division notice' still holds, since the overview is none of those, but a landlord should expect a mediator at the small claims docket. The overview doesn't say how a case reaches a mediator or whether mediation is required, so the fix states only that.


Replace:
> , and a Judicial Branch site search for 'Eagle small claims' returned 'No results found.' 
with:
> . The 5th Judicial District's court overview (2024, on the Judicial Branch site) says 'Volunteer mediators provide support to the small claims docket in each of the Counties'; it doesn't say how a case is sent to a mediator or whether taking part is required, and the court may refer a case to mediation (crt-co-routt-sc-returns-mediation). 

In `citation`, replace:
> Judicial Branch site search; 
with:
> 

In `quote`, replace:
> No results found. [...] 
with:
> 

In `source_url`, replace:
> https://www.coloradojudicial.gov/search?keys=Eagle%20small%20claims
with:
> https://www.coloradojudicial.gov/courts/trial-courts/eagle-county

In `notes`, replace:
> luded; applied and read against crcp-306.txt by Claude Code.
with:
> luded; applied and read against crcp-306.txt by Claude Code. Searches redone 2026-12-05 with search_api_fulltext (the earlier saved searches used ?keys=, which the site ignores, so they always showed 'No results found.' and are no evidence; first results pages saved in court-corpus-build/CO/search-redo/): 'Eagle small claims': 112 results; the first page has unrelated proceedings, 5th JD AO 2024-6 (already read) and 5th JD court overviews; the 2024 overview (March 2025 upload), read, says 'Volunteer mediators provide support to the small claims docket in each of the Counties' (see crt-co-eagle-sc-not-published). Saved search-redo/doc-05-overview-2025-03.pdf (headed '2024 FIFTH JUDICIAL DISTRICT—COURT OVERVIEW'). It also says one county court judge in each of the four counties is responsible for small claims cases.

In `quote`, replace:
> urn of service document is filed with the appropriate court.
with:
> urn of service document is filed with the appropriate court. [...] Volunteer mediators provide support to the small claims docket in each of the Counties greatly streamlining the process and enhancing the outcomes. [...] FIFTH JUDICIAL DISTRICT—COURT OVERVIEW


### crt-co-teller-returns: SERIOUS (an earlier Division T eviction order requiring a C.A.R.E.S. Act Affidavit)

The redone 'Teller eviction' search lists a Division T 'Order re: Eviction Actions in County Court' (Judge Theresa Kilgore, entered July 10, 2023; file informational order_div T_6_30_23.pdf). The Teller County page doesn't link it; it links only media/18360 (the June 9, 2026 order) and the criminal and domestic orders. It still sits on the site. It sets eviction returns for Thursdays at 1:30 p.m., which matches the row. It also requires a 'C.A.R.E.S. Act Affidavit' at filing (attached, Options A and B) and the mediation affidavit. The rows don't mention it, and the June 2026 order doesn't say it replaces it. The 2023 affidavit's Option A has the same mesh as El Paso's (crt-co-elpaso-cares-affidavit). Filing it costs a landlord nothing, so the course adds it.


Replace:
> ; Judicial Branch site searches for 'Teller eviction' and 'Teller small claims' returned 'No results found.'
with:
> . An earlier Division T 'Order re: Eviction Actions in County Court' (Judge Theresa Kilgore, entered July 10, 2023), still on the Judicial Branch site though the county page links only the 2026 order, sets eviction returns for 'Thursday afternoons at 1:30 p.m.' and says a plaintiff commencing an eviction action must file a completed 'C.A.R.E.S. Act Affidavit' (Option A: the property 'is not subject to a mortgage covered by the Act'; Option B: it is, and the landlord gave the tenant a thirty-day demand) and, from June 6, 2023, the affidavit on the mediation requirement of 13-40-110(1)(a); its Webex code is out of date. The June 9, 2026 Division T order (crt-co-teller-fed-cmo-exhibits) doesn't say whether it replaces the 2023 order. A property with no covered mortgage can still be covered (crt-co-cares-covered-property), so Option A fits only where no ground of coverage applies (as in crt-co-elpaso-cares-affidavit).

Replace:
> For a landlord in Teller County Court: use the return date
with:
> For a landlord in Teller County Court: file the Division T C.A.R.E.S. Act Affidavit with the complaint, choosing Option A only where no ground of coverage applies, with the mediation affidavit (crt-co-mediation-affidavit); use the current Webex code (crt-co-teller-remote), not the 2023 order's; use the return date

In `citation`, replace:
> Judicial Branch site searches; 
with:
> Teller County Court, Division T, Order re: Eviction Actions in County Court (July 10, 2023) and C.A.R.E.S. Act Affidavit (coloradojudicial.gov/sites/default/files/2023-08/informational%20order_div%20T_6_30_23.pdf); 

In `quote`, replace:
>  [...] No results found. [...] 
with:
>  [...] 

In `notes`, replace:
> 0 reads of round 3's changes and a spot-check of five rules.
with:
> 0 reads of round 3's changes and a spot-check of five rules. Searches redone 2026-12-05 with search_api_fulltext (the earlier saved searches used ?keys=, which the site ignores, so they always showed 'No results found.' and are no evidence; first results pages saved in court-corpus-build/CO/search-redo/): 'Teller eviction': 32 results; the first page has the Teller County page, 4th JD mediation and El Paso items, the June 2026 Division T case management order and an earlier Division T 'Order re: Eviction Actions in County Court' (July 10, 2023) with its C.A.R.E.S. Act Affidavit, and a Division T mediation affidavit form, read (see crt-co-teller-returns); 'Teller small claims': 76 results; the first page has 4th JD appeal-docket orders and unrelated items, and no small claims page or handout. Saved search-redo/doc-teller-informational-order-div-t-2023.pdf (2 pages: the order and the affidavit; text layer) and doc-teller-affidavit-of-mediation-div-t-2023.pdf (a Teller Combined Court 'Affidavit re: Mediation Requirements of §13-40-110(1)(a), C.R.S.', Options A-D restating the statute's grounds). The search's 'Case management order for evictions.div T 2026' is the June 9, 2026 order already read (media/18360).

In `quote`, replace:
> nesses, all witnesses are available to testify remotely; and
with:
> nesses, all witnesses are available to testify remotely; and [...] Summons return dates for eviction actions (forcible entry and detainer, FED) are set for Thursday afternoons at 1:30 p.m. [...] Effective May 15, 2023, then, a plaintiff commencing an eviction action must file a completed “C.A.R.E.S. Act Affidavit.” [...] Effective June 6, 2023, a landlord must include an “Affidavit re: Mediation Requirement of [...] when filing an eviction action. [...] Done and entered this 10 July 2023. [...] Theresa Kilgore, County Court Judge [...] The Property is not subject to a mortgage covered by the Act. [...] The Property is subject to a mortgage covered by the Act; and [...] I have complied with the requirements of the Act in that I provided the tenant/defendant in this case a thirty (30) day Demand for Compliance or Possession.


### crt-co-teller-sc-not-published: MINOR (search sentence out of the rule; nothing contrary)

The conclusion rests on the pages the row read, named in its citation. Redone: 'Teller small claims' (76 results; the first page has 4th JD appeal-docket orders and unrelated items, and no small claims page or handout).


Replace:
> , and a Judicial Branch site search for 'Teller small claims' returned 'No results found.'
with:
> .

In `citation`, replace:
> Judicial Branch site search; 
with:
> 

In `quote`, replace:
>  [...] No results found. [...] 
with:
>  [...] 

In `source_url`, replace:
> https://www.coloradojudicial.gov/search?keys=Teller%20small%20claims
with:
> https://www.coloradojudicial.gov/courts/trial-courts/teller-county

In `notes`, replace:
> luded; applied and read against crcp-306.txt by Claude Code.
with:
> luded; applied and read against crcp-306.txt by Claude Code. Searches redone 2026-12-05 with search_api_fulltext (the earlier saved searches used ?keys=, which the site ignores, so they always showed 'No results found.' and are no evidence; first results pages saved in court-corpus-build/CO/search-redo/): 'Teller small claims': 76 results; the first page has 4th JD appeal-docket orders and unrelated items, and no small claims page or handout.


### crt-co-lake-returns-not-published: MINOR (search sentence out of the rule; nothing contrary)

The conclusion rests on the pages the row read, named in its citation. Redone: 'Lake County eviction' (30 results; the first page has statewide self-help pages, resource fair vendor lists and unrelated items, and no Lake eviction page or notice); 'Lake County small claims' (284 results; the first page has statewide self-help pages and 5th JD AO 2024-6, and no Lake small claims page or handout).


Replace:
> , and Judicial Branch site searches for 'Lake County eviction' and 'Lake County small claims' returned 'No results found.'
with:
> .

In `citation`, replace:
> Judicial Branch site searches; 
with:
> 

In `quote`, replace:
> No results found. [...] 
with:
> 

In `notes`, replace:
> 0 reads of round 3's changes and a spot-check of five rules.
with:
> 0 reads of round 3's changes and a spot-check of five rules. Searches redone 2026-12-05 with search_api_fulltext (the earlier saved searches used ?keys=, which the site ignores, so they always showed 'No results found.' and are no evidence; first results pages saved in court-corpus-build/CO/search-redo/): 'Lake County eviction': 30 results; the first page has statewide self-help pages, resource fair vendor lists and unrelated items, and no Lake eviction page or notice; 'Lake County small claims': 284 results; the first page has statewide self-help pages and 5th JD AO 2024-6, and no Lake small claims page or handout.


### crt-co-lake-sc-not-published: SERIOUS (the 5th JD overview says volunteer mediators support the small claims docket)

The redone 'Lake County small claims' search lists the 5th Judicial District's court overview (2024; March 2025 upload), read. It says 'Volunteer mediators provide support to the small claims docket in each of the Counties'. The row says nothing about mediation in small claims and presents nothing as published beyond the statewide rules. Its 'no small claims page, handout, schedule or division notice' still holds, since the overview is none of those, but a landlord should expect a mediator at the small claims docket. The overview doesn't say how a case reaches a mediator or whether mediation is required, so the fix states only that.


Replace:
> , and a Judicial Branch site search for 'Lake County small claims' returned 'No results found.' 
with:
> . The 5th Judicial District's court overview (2024, on the Judicial Branch site) says 'Volunteer mediators provide support to the small claims docket in each of the Counties'; it doesn't say how a case is sent to a mediator or whether taking part is required, and the court may refer a case to mediation (crt-co-routt-sc-returns-mediation). 

In `citation`, replace:
> Judicial Branch site search; 
with:
> 

In `quote`, replace:
> No results found. [...] 
with:
> 

In `source_url`, replace:
> https://www.coloradojudicial.gov/search?keys=Lake%20County%20small%20claims
with:
> https://www.coloradojudicial.gov/courts/trial-courts/lake-county

In `notes`, replace:
> luded; applied and read against crcp-306.txt by Claude Code.
with:
> luded; applied and read against crcp-306.txt by Claude Code. Searches redone 2026-12-05 with search_api_fulltext (the earlier saved searches used ?keys=, which the site ignores, so they always showed 'No results found.' and are no evidence; first results pages saved in court-corpus-build/CO/search-redo/): 'Lake County small claims': 284 results; the first page has statewide self-help pages and 5th JD AO 2024-6, and no Lake small claims page or handout. Saved search-redo/doc-05-overview-2025-03.pdf (headed '2024 FIFTH JUDICIAL DISTRICT—COURT OVERVIEW'). It also says one county court judge in each of the four counties is responsible for small claims cases.

In `quote`, replace:
> sts, at which time the process will be returned immediately.
with:
> sts, at which time the process will be returned immediately. [...] Volunteer mediators provide support to the small claims docket in each of the Counties greatly streamlining the process and enhancing the outcomes. [...] FIFTH JUDICIAL DISTRICT—COURT OVERVIEW


### crt-co-moffat-returns: MINOR (search sentence out of the rule; nothing contrary)

The conclusion rests on the pages the row read, named in its citation. Redone: 'Moffat eviction' (15 results; the first page has the Moffat, Routt and Grand county pages and a 14th JD self-help page copy (read: Sherlock contacts and links to statewide forms, eviction forms among them), and no Moffat eviction page or notice).


Replace:
> , and a Judicial Branch site search for 'Moffat eviction' returned 'No results found.'
with:
> .

In `citation`, replace:
> Judicial Branch site search; 
with:
> 

In `quote`, replace:
>  [...] No results found. [...] 
with:
>  [...] 

In `notes`, replace:
> 0 reads of round 3's changes and a spot-check of five rules.
with:
> 0 reads of round 3's changes and a spot-check of five rules. Searches redone 2026-12-05 with search_api_fulltext (the earlier saved searches used ?keys=, which the site ignores, so they always showed 'No results found.' and are no evidence; first results pages saved in court-corpus-build/CO/search-redo/): 'Moffat eviction': 15 results; the first page has the Moffat, Routt and Grand county pages and a 14th JD self-help page copy (read: Sherlock contacts and links to statewide forms, eviction forms among them), and no Moffat eviction page or notice.


### crt-co-moffat-eviction-resources: OK (search cited in notes only; nothing contrary)

The rule's conclusion doesn't rest on the search. Redone: 'Moffat eviction' (15 results; the first page has the Moffat, Routt and Grand county pages and a 14th JD self-help page copy (read: Sherlock contacts and links to statewide forms, eviction forms among them), and no Moffat eviction page or notice).


In `notes`, replace:
> The search for 'Moffat eviction' found no other eviction page.
with:
> Searches redone 2026-12-05 with search_api_fulltext (the earlier saved searches used ?keys=, which the site ignores, so they always showed 'No results found.' and are no evidence; first results pages saved in court-corpus-build/CO/search-redo/): 'Moffat eviction': 15 results; the first page has the Moffat, Routt and Grand county pages and a 14th JD self-help page copy (read: Sherlock contacts and links to statewide forms, eviction forms among them), and no Moffat eviction page or notice.


### crt-co-routt-eviction-returns: MINOR (search sentence out of the rule; nothing contrary)

The conclusion rests on the pages the row read, named in its citation. Redone: 'Routt eviction' (16 results; the first page has the Routt, Grand and Moffat county pages and the 14th JD self-help page copy, and no Routt eviction page or notice).


Replace:
> , and a Judicial Branch site search for 'Routt eviction' returned 'No results found.'
with:
> .

In `citation`, replace:
> Judicial Branch site search; 
with:
> 

In `quote`, replace:
>  [...] No results found. [...] 
with:
>  [...] 

In `notes`, replace:
>  two hundred dollars and two hours), all matching. VERIFIED.
with:
>  two hundred dollars and two hours), all matching. VERIFIED. Searches redone 2026-12-05 with search_api_fulltext (the earlier saved searches used ?keys=, which the site ignores, so they always showed 'No results found.' and are no evidence; first results pages saved in court-corpus-build/CO/search-redo/): 'Routt eviction': 16 results; the first page has the Routt, Grand and Moffat county pages and the 14th JD self-help page copy, and no Routt eviction page or notice.


### crt-co-routt-sc-returns-mediation: MINOR (search sentence out of the rule; nothing contrary)

The conclusion rests on the pages the row read, named in its citation. Redone: 'Routt small claims' (33 results; the first page has the same county pages and self-help copy, and no small claims page or handout).


Replace:
> ; a Judicial Branch site search for 'Routt small claims' returned 'No results found.'
with:
> .

In `citation`, replace:
> Judicial Branch site search; 
with:
> 

In `quote`, replace:
>  [...] No results found. [...] 
with:
>  [...] 

In `notes`, replace:
> luded; applied and read against crcp-306.txt by Claude Code.
with:
> luded; applied and read against crcp-306.txt by Claude Code. Searches redone 2026-12-05 with search_api_fulltext (the earlier saved searches used ?keys=, which the site ignores, so they always showed 'No results found.' and are no evidence; first results pages saved in court-corpus-build/CO/search-redo/): 'Routt small claims': 33 results; the first page has the same county pages and self-help copy, and no small claims page or handout.


### crt-co-summit-returns: MINOR (search sentence out of the rule; nothing contrary)

The conclusion rests on the pages the row read, named in its citation. Redone: 'Summit eviction' (12 results; the first page is unrelated, with no Summit eviction page or notice); 'Summit small claims' (56 results; the first page has 5th JD AO 2024-6 and 5th JD overviews; the 2024 overview, read, says 'Volunteer mediators provide support to the small claims docket in each of the Counties' (see crt-co-summit-sc-not-published)).


Replace:
> , and Judicial Branch site searches for 'Summit eviction' and 'Summit small claims' returned 'No results found.'
with:
> .

In `citation`, replace:
> Judicial Branch site searches; 
with:
> 

In `quote`, replace:
>  [...] No results found. [...] 
with:
>  [...] 

In `notes`, replace:
> ot-check of five rules (those five), all matching. VERIFIED.
with:
> ot-check of five rules (those five), all matching. VERIFIED. Searches redone 2026-12-05 with search_api_fulltext (the earlier saved searches used ?keys=, which the site ignores, so they always showed 'No results found.' and are no evidence; first results pages saved in court-corpus-build/CO/search-redo/): 'Summit eviction': 12 results; the first page is unrelated, with no Summit eviction page or notice; 'Summit small claims': 56 results; the first page has 5th JD AO 2024-6 and 5th JD overviews; the 2024 overview, read, says 'Volunteer mediators provide support to the small claims docket in each of the Counties' (see crt-co-summit-sc-not-published).


### crt-co-summit-sc-not-published: SERIOUS (the 5th JD overview says volunteer mediators support the small claims docket)

The redone 'Summit small claims' search lists the 5th Judicial District's court overview (2024; March 2025 upload), read. It says 'Volunteer mediators provide support to the small claims docket in each of the Counties'. The row says nothing about mediation in small claims and presents nothing as published beyond the statewide rules. Its 'no small claims page, handout, schedule or division notice' still holds, since the overview is none of those, but a landlord should expect a mediator at the small claims docket. The overview doesn't say how a case reaches a mediator or whether mediation is required, so the fix states only that.


Replace:
> , and a Judicial Branch site search for 'Summit small claims' returned 'No results found.' 
with:
> . The 5th Judicial District's court overview (2024, on the Judicial Branch site) says 'Volunteer mediators provide support to the small claims docket in each of the Counties'; it doesn't say how a case is sent to a mediator or whether taking part is required, and the court may refer a case to mediation (crt-co-routt-sc-returns-mediation). 

In `citation`, replace:
> Judicial Branch site search; 
with:
> 

In `quote`, replace:
> No results found. [...] 
with:
> 

In `notes`, replace:
> luded; applied and read against crcp-306.txt by Claude Code.
with:
> luded; applied and read against crcp-306.txt by Claude Code. Searches redone 2026-12-05 with search_api_fulltext (the earlier saved searches used ?keys=, which the site ignores, so they always showed 'No results found.' and are no evidence; first results pages saved in court-corpus-build/CO/search-redo/): 'Summit small claims': 56 results; the first page has 5th JD AO 2024-6 and 5th JD overviews; the 2024 overview, read, says 'Volunteer mediators provide support to the small claims docket in each of the Counties' (see crt-co-summit-sc-not-published). Saved search-redo/doc-05-overview-2025-03.pdf (headed '2024 FIFTH JUDICIAL DISTRICT—COURT OVERVIEW'). It also says one county court judge in each of the four counties is responsible for small claims cases.

In `quote`, replace:
> ry class, actual expenses, but not more than twenty dollars;
with:
> ry class, actual expenses, but not more than twenty dollars; [...] Volunteer mediators provide support to the small claims docket in each of the Counties greatly streamlining the process and enhancing the outcomes. [...] FIFTH JUDICIAL DISTRICT—COURT OVERVIEW


### crt-co-chaffee-returns: MINOR (search sentence out of the rule; nothing contrary)

The conclusion rests on the pages the row read, named in its citation. Redone: 'Chaffee eviction' (17 results; the first page has the Chaffee, Custer and Park county pages and Legal Resource Day flyers, and no eviction page or notice); 'Chaffee small claims' (81 results; the first page has an unrelated original proceeding and 11th JD overviews (the January 2026 overview, read, says the county courts handle civil and small claims cases), and no small claims page or handout).


Replace:
> , and Judicial Branch site searches for 'Chaffee eviction' and 'Chaffee small claims' returned 'No results found.'
with:
> 

In `citation`, replace:
> Judicial Branch site searches; 
with:
> 

In `quote`, replace:
>  [...] No results found. [...] 
with:
>  [...] 

In `notes`, replace:
> a)(2) Columbus Day; 18-12-114.5(1)), all matching. VERIFIED.
with:
> a)(2) Columbus Day; 18-12-114.5(1)), all matching. VERIFIED. Searches redone 2026-12-05 with search_api_fulltext (the earlier saved searches used ?keys=, which the site ignores, so they always showed 'No results found.' and are no evidence; first results pages saved in court-corpus-build/CO/search-redo/): 'Chaffee eviction': 17 results; the first page has the Chaffee, Custer and Park county pages and Legal Resource Day flyers, and no eviction page or notice; 'Chaffee small claims': 81 results; the first page has an unrelated original proceeding and 11th JD overviews (the January 2026 overview, read, says the county courts handle civil and small claims cases), and no small claims page or handout.


### crt-co-chaffee-sc-not-published: MINOR (search sentence out of the rule; nothing contrary)

The conclusion rests on the pages the row read, named in its citation. Redone: 'Chaffee small claims' (81 results; the first page has an unrelated original proceeding and 11th JD overviews (the January 2026 overview, read, says the county courts handle civil and small claims cases), and no small claims page or handout).


Replace:
> , and a Judicial Branch site search for 'Chaffee small claims' returned 'No results found.'
with:
> .

In `citation`, replace:
> Judicial Branch site search; 
with:
> 

In `quote`, replace:
> No results found. [...] 
with:
> 

In `notes`, replace:
> luded; applied and read against crcp-306.txt by Claude Code.
with:
> luded; applied and read against crcp-306.txt by Claude Code. Searches redone 2026-12-05 with search_api_fulltext (the earlier saved searches used ?keys=, which the site ignores, so they always showed 'No results found.' and are no evidence; first results pages saved in court-corpus-build/CO/search-redo/): 'Chaffee small claims': 81 results; the first page has an unrelated original proceeding and 11th JD overviews (the January 2026 overview, read, says the county courts handle civil and small claims cases), and no small claims page or handout.


### crt-co-teller-clerk-filing: OK (notes list the void search pages as saved files only)

The rule's conclusion doesn't rest on the search. Redone: 'Teller eviction' (32 results; the first page has the Teller County page, 4th JD mediation and El Paso items, the June 2026 Division T case management order and an earlier Division T 'Order re: Eviction Actions in County Court' (July 10, 2023) with its C.A.R.E.S. Act Affidavit, and a Division T mediation affidavit form, read (see crt-co-teller-returns)); 'Teller small claims' (76 results; the first page has 4th JD appeal-docket orders and unrelated items, and no small claims page or handout).


In `notes`, replace:
> ers later papers only (a new eviction stays at the counter).
with:
> ers later papers only (a new eviction stays at the counter). Searches redone 2026-12-05 with search_api_fulltext (the earlier saved searches used ?keys=, which the site ignores, so they always showed 'No results found.' and are no evidence; first results pages saved in court-corpus-build/CO/search-redo/): 'Teller eviction': 32 results; the first page has the Teller County page, 4th JD mediation and El Paso items, the June 2026 Division T case management order and an earlier Division T 'Order re: Eviction Actions in County Court' (July 10, 2023) with its C.A.R.E.S. Act Affidavit, and a Division T mediation affidavit form, read (see crt-co-teller-returns); 'Teller small claims': 76 results; the first page has 4th JD appeal-docket orders and unrelated items, and no small claims page or handout.


### crt-co-teller-self-help: OK (notes list the void search pages as saved files only)

The rule's conclusion doesn't rest on the search. Redone: 'Teller eviction' (32 results; the first page has the Teller County page, 4th JD mediation and El Paso items, the June 2026 Division T case management order and an earlier Division T 'Order re: Eviction Actions in County Court' (July 10, 2023) with its C.A.R.E.S. Act Affidavit, and a Division T mediation affidavit form, read (see crt-co-teller-returns)); 'Teller small claims' (76 results; the first page has 4th JD appeal-docket orders and unrelated items, and no small claims page or handout).


In `notes`, replace:
> 0 reads of round 3's changes and a spot-check of five rules.
with:
> 0 reads of round 3's changes and a spot-check of five rules. Searches redone 2026-12-05 with search_api_fulltext (the earlier saved searches used ?keys=, which the site ignores, so they always showed 'No results found.' and are no evidence; first results pages saved in court-corpus-build/CO/search-redo/): 'Teller eviction': 32 results; the first page has the Teller County page, 4th JD mediation and El Paso items, the June 2026 Division T case management order and an earlier Division T 'Order re: Eviction Actions in County Court' (July 10, 2023) with its C.A.R.E.S. Act Affidavit, and a Division T mediation affidavit form, read (see crt-co-teller-returns); 'Teller small claims': 76 results; the first page has 4th JD appeal-docket orders and unrelated items, and no small claims page or handout.


### crt-co-teller-mediation-not-published: OK (notes list the void search pages as saved files only)

The rule's conclusion doesn't rest on the search. Redone: 'Teller eviction' (32 results; the first page has the Teller County page, 4th JD mediation and El Paso items, the June 2026 Division T case management order and an earlier Division T 'Order re: Eviction Actions in County Court' (July 10, 2023) with its C.A.R.E.S. Act Affidavit, and a Division T mediation affidavit form, read (see crt-co-teller-returns)); 'Teller small claims' (76 results; the first page has 4th JD appeal-docket orders and unrelated items, and no small claims page or handout).


In `notes`, replace:
> 0 reads of round 3's changes and a spot-check of five rules.
with:
> 0 reads of round 3's changes and a spot-check of five rules. Searches redone 2026-12-05 with search_api_fulltext (the earlier saved searches used ?keys=, which the site ignores, so they always showed 'No results found.' and are no evidence; first results pages saved in court-corpus-build/CO/search-redo/): 'Teller eviction': 32 results; the first page has the Teller County page, 4th JD mediation and El Paso items, the June 2026 Division T case management order and an earlier Division T 'Order re: Eviction Actions in County Court' (July 10, 2023) with its C.A.R.E.S. Act Affidavit, and a Division T mediation affidavit form, read (see crt-co-teller-returns); 'Teller small claims': 76 results; the first page has 4th JD appeal-docket orders and unrelated items, and no small claims page or handout.


### crt-co-lake-clerk-filing: OK (notes list the void search pages as saved files only)

The rule's conclusion doesn't rest on the search. Redone: 'Lake County eviction' (30 results; the first page has statewide self-help pages, resource fair vendor lists and unrelated items, and no Lake eviction page or notice); 'Lake County small claims' (284 results; the first page has statewide self-help pages and 5th JD AO 2024-6, and no Lake small claims page or handout).


In `notes`, replace:
> ers later papers only (a new eviction stays at the counter).
with:
> ers later papers only (a new eviction stays at the counter). Searches redone 2026-12-05 with search_api_fulltext (the earlier saved searches used ?keys=, which the site ignores, so they always showed 'No results found.' and are no evidence; first results pages saved in court-corpus-build/CO/search-redo/): 'Lake County eviction': 30 results; the first page has statewide self-help pages, resource fair vendor lists and unrelated items, and no Lake eviction page or notice; 'Lake County small claims': 284 results; the first page has statewide self-help pages and 5th JD AO 2024-6, and no Lake small claims page or handout.


### crt-co-lake-self-help: OK (notes list the void search pages as saved files only)

The rule's conclusion doesn't rest on the search. Redone: 'Lake County eviction' (30 results; the first page has statewide self-help pages, resource fair vendor lists and unrelated items, and no Lake eviction page or notice); 'Lake County small claims' (284 results; the first page has statewide self-help pages and 5th JD AO 2024-6, and no Lake small claims page or handout).


In `notes`, replace:
> 0 reads of round 3's changes and a spot-check of five rules.
with:
> 0 reads of round 3's changes and a spot-check of five rules. Searches redone 2026-12-05 with search_api_fulltext (the earlier saved searches used ?keys=, which the site ignores, so they always showed 'No results found.' and are no evidence; first results pages saved in court-corpus-build/CO/search-redo/): 'Lake County eviction': 30 results; the first page has statewide self-help pages, resource fair vendor lists and unrelated items, and no Lake eviction page or notice; 'Lake County small claims': 284 results; the first page has statewide self-help pages and 5th JD AO 2024-6, and no Lake small claims page or handout.


### crt-co-lake-mediation-not-published: SERIOUS (the 5th JD overview says volunteer mediators support the small claims docket)

Its notes list the void saved search pages only as files saved. The 5th JD overview (2024), found by the redone small claims search, says 'Volunteer mediators provide support to the small claims docket in each of the Counties'. The row's 'No 5th JD order or ... County page sets up or requires mediation in eviction or other civil cases' is literally true, since the overview is neither an order nor a county page. It leaves out a published statement that mediators serve the small claims docket.


Replace:
> and the county page only links the statewide Find a Mediator page.
with:
> and the county page only links the statewide Find a Mediator page. The district's court overview (2024) says 'Volunteer mediators provide support to the small claims docket in each of the Counties', without saying how a case reaches them or whether taking part is required (crt-co-lake-sc-not-published).

In `notes`, replace:
> 0 reads of round 3's changes and a spot-check of five rules.
with:
> 0 reads of round 3's changes and a spot-check of five rules. Searches redone 2026-12-05 with search_api_fulltext (the earlier saved searches used ?keys=, which the site ignores, so they always showed 'No results found.' and are no evidence; first results pages saved in court-corpus-build/CO/search-redo/): 'Lake County eviction': 30 results; the first page has statewide self-help pages, resource fair vendor lists and unrelated items, and no Lake eviction page or notice; 'Lake County small claims': 284 results; the first page has statewide self-help pages and 5th JD AO 2024-6, and no Lake small claims page or handout. Targeted fix from check-search-redo-2026-12-05.md: the 5th JD overview's small claims mediation sentence added (search-redo/doc-05-overview-2025-03.pdf).

In `quote`, replace:
> he case without prejudice and a new complaint must be filed.
with:
> he case without prejudice and a new complaint must be filed. [...] Volunteer mediators provide support to the small claims docket in each of the Counties greatly streamlining the process and enhancing the outcomes.


### crt-co-moffat-clerk-filing: OK (notes list the void search pages as saved files only)

The rule's conclusion doesn't rest on the search. Redone: '14th judicial district local rules' (235 results; the first page is unrelated, with no 14th JD local rules); 'Moffat eviction' (15 results; the first page has the Moffat, Routt and Grand county pages and a 14th JD self-help page copy (read: Sherlock contacts and links to statewide forms, eviction forms among them), and no Moffat eviction page or notice).


In `notes`, replace:
> pplied and read against crs2026-title-13.txt by Claude Code.
with:
> pplied and read against crs2026-title-13.txt by Claude Code. Searches redone 2026-12-05 with search_api_fulltext (the earlier saved searches used ?keys=, which the site ignores, so they always showed 'No results found.' and are no evidence; first results pages saved in court-corpus-build/CO/search-redo/): '14th judicial district local rules': 235 results; the first page is unrelated, with no 14th JD local rules; 'Moffat eviction': 15 results; the first page has the Moffat, Routt and Grand county pages and a 14th JD self-help page copy (read: Sherlock contacts and links to statewide forms, eviction forms among them), and no Moffat eviction page or notice.


### crt-co-moffat-self-help: OK (notes list the void search pages as saved files only)

The rule's conclusion doesn't rest on the search. Redone: '14th judicial district local rules' (235 results; the first page is unrelated, with no 14th JD local rules); 'Moffat eviction' (15 results; the first page has the Moffat, Routt and Grand county pages and a 14th JD self-help page copy (read: Sherlock contacts and links to statewide forms, eviction forms among them), and no Moffat eviction page or notice).


In `notes`, replace:
> 0 reads of round 3's changes and a spot-check of five rules.
with:
> 0 reads of round 3's changes and a spot-check of five rules. Searches redone 2026-12-05 with search_api_fulltext (the earlier saved searches used ?keys=, which the site ignores, so they always showed 'No results found.' and are no evidence; first results pages saved in court-corpus-build/CO/search-redo/): '14th judicial district local rules': 235 results; the first page is unrelated, with no 14th JD local rules; 'Moffat eviction': 15 results; the first page has the Moffat, Routt and Grand county pages and a 14th JD self-help page copy (read: Sherlock contacts and links to statewide forms, eviction forms among them), and no Moffat eviction page or notice.


### crt-co-moffat-mediation-not-published: OK (notes list the void search pages as saved files only)

The rule's conclusion doesn't rest on the search. Redone: '14th judicial district local rules' (235 results; the first page is unrelated, with no 14th JD local rules); 'Moffat eviction' (15 results; the first page has the Moffat, Routt and Grand county pages and a 14th JD self-help page copy (read: Sherlock contacts and links to statewide forms, eviction forms among them), and no Moffat eviction page or notice).


In `notes`, replace:
> 0 reads of round 3's changes and a spot-check of five rules.
with:
> 0 reads of round 3's changes and a spot-check of five rules. Searches redone 2026-12-05 with search_api_fulltext (the earlier saved searches used ?keys=, which the site ignores, so they always showed 'No results found.' and are no evidence; first results pages saved in court-corpus-build/CO/search-redo/): '14th judicial district local rules': 235 results; the first page is unrelated, with no 14th JD local rules; 'Moffat eviction': 15 results; the first page has the Moffat, Routt and Grand county pages and a 14th JD self-help page copy (read: Sherlock contacts and links to statewide forms, eviction forms among them), and no Moffat eviction page or notice.


### crt-co-moffat-sc-tuesday-returns: OK (notes list the void search pages as saved files only)

The rule's conclusion doesn't rest on the search. Redone: '14th judicial district local rules' (235 results; the first page is unrelated, with no 14th JD local rules); 'Moffat eviction' (15 results; the first page has the Moffat, Routt and Grand county pages and a 14th JD self-help page copy (read: Sherlock contacts and links to statewide forms, eviction forms among them), and no Moffat eviction page or notice).


In `notes`, replace:
> luded; applied and read against crcp-306.txt by Claude Code.
with:
> luded; applied and read against crcp-306.txt by Claude Code. Searches redone 2026-12-05 with search_api_fulltext (the earlier saved searches used ?keys=, which the site ignores, so they always showed 'No results found.' and are no evidence; first results pages saved in court-corpus-build/CO/search-redo/): '14th judicial district local rules': 235 results; the first page is unrelated, with no 14th JD local rules; 'Moffat eviction': 15 results; the first page has the Moffat, Routt and Grand county pages and a 14th JD self-help page copy (read: Sherlock contacts and links to statewide forms, eviction forms among them), and no Moffat eviction page or notice.


### crt-co-routt-clerk-filing: OK (notes list the void search pages as saved files only)

The rule's conclusion doesn't rest on the search. Redone: 'Routt eviction' (16 results; the first page has the Routt, Grand and Moffat county pages and the 14th JD self-help page copy, and no Routt eviction page or notice); 'Routt small claims' (33 results; the first page has the same county pages and self-help copy, and no small claims page or handout); 'Routt sheriff' (19 results; the first page has 14th JD orders and unrelated items, and no sheriff page).


In `notes`, replace:
> pplied and read against crs2026-title-13.txt by Claude Code.
with:
> pplied and read against crs2026-title-13.txt by Claude Code. Searches redone 2026-12-05 with search_api_fulltext (the earlier saved searches used ?keys=, which the site ignores, so they always showed 'No results found.' and are no evidence; first results pages saved in court-corpus-build/CO/search-redo/): 'Routt eviction': 16 results; the first page has the Routt, Grand and Moffat county pages and the 14th JD self-help page copy, and no Routt eviction page or notice; 'Routt small claims': 33 results; the first page has the same county pages and self-help copy, and no small claims page or handout; 'Routt sheriff': 19 results; the first page has 14th JD orders and unrelated items, and no sheriff page.


### crt-co-routt-money-returns: OK (notes list the void search pages as saved files only)

The rule's conclusion doesn't rest on the search. Redone: 'Routt eviction' (16 results; the first page has the Routt, Grand and Moffat county pages and the 14th JD self-help page copy, and no Routt eviction page or notice); 'Routt small claims' (33 results; the first page has the same county pages and self-help copy, and no small claims page or handout); 'Routt sheriff' (19 results; the first page has 14th JD orders and unrelated items, and no sheriff page).


In `notes`, replace:
>  two hundred dollars and two hours), all matching. VERIFIED.
with:
>  two hundred dollars and two hours), all matching. VERIFIED. Searches redone 2026-12-05 with search_api_fulltext (the earlier saved searches used ?keys=, which the site ignores, so they always showed 'No results found.' and are no evidence; first results pages saved in court-corpus-build/CO/search-redo/): 'Routt eviction': 16 results; the first page has the Routt, Grand and Moffat county pages and the 14th JD self-help page copy, and no Routt eviction page or notice; 'Routt small claims': 33 results; the first page has the same county pages and self-help copy, and no small claims page or handout; 'Routt sheriff': 19 results; the first page has 14th JD orders and unrelated items, and no sheriff page.


### crt-co-routt-self-help: OK (notes list the void search pages as saved files only)

The rule's conclusion doesn't rest on the search. Redone: 'Routt eviction' (16 results; the first page has the Routt, Grand and Moffat county pages and the 14th JD self-help page copy, and no Routt eviction page or notice); 'Routt small claims' (33 results; the first page has the same county pages and self-help copy, and no small claims page or handout); 'Routt sheriff' (19 results; the first page has 14th JD orders and unrelated items, and no sheriff page).


In `notes`, replace:
>  two hundred dollars and two hours), all matching. VERIFIED.
with:
>  two hundred dollars and two hours), all matching. VERIFIED. Searches redone 2026-12-05 with search_api_fulltext (the earlier saved searches used ?keys=, which the site ignores, so they always showed 'No results found.' and are no evidence; first results pages saved in court-corpus-build/CO/search-redo/): 'Routt eviction': 16 results; the first page has the Routt, Grand and Moffat county pages and the 14th JD self-help page copy, and no Routt eviction page or notice; 'Routt small claims': 33 results; the first page has the same county pages and self-help copy, and no small claims page or handout; 'Routt sheriff': 19 results; the first page has 14th JD orders and unrelated items, and no sheriff page.


### crt-co-routt-eviction-mediation-not-published: OK (notes list the void search pages as saved files only)

The rule's conclusion doesn't rest on the search. Redone: 'Routt eviction' (16 results; the first page has the Routt, Grand and Moffat county pages and the 14th JD self-help page copy, and no Routt eviction page or notice); 'Routt small claims' (33 results; the first page has the same county pages and self-help copy, and no small claims page or handout); 'Routt sheriff' (19 results; the first page has 14th JD orders and unrelated items, and no sheriff page).


In `notes`, replace:
>  two hundred dollars and two hours), all matching. VERIFIED.
with:
>  two hundred dollars and two hours), all matching. VERIFIED. Searches redone 2026-12-05 with search_api_fulltext (the earlier saved searches used ?keys=, which the site ignores, so they always showed 'No results found.' and are no evidence; first results pages saved in court-corpus-build/CO/search-redo/): 'Routt eviction': 16 results; the first page has the Routt, Grand and Moffat county pages and the 14th JD self-help page copy, and no Routt eviction page or notice; 'Routt small claims': 33 results; the first page has the same county pages and self-help copy, and no small claims page or handout; 'Routt sheriff': 19 results; the first page has 14th JD orders and unrelated items, and no sheriff page.


### crt-co-summit-clerk-filing: OK (notes list the void search pages as saved files only)

The rule's conclusion doesn't rest on the search. Redone: 'Summit eviction' (12 results; the first page is unrelated, with no Summit eviction page or notice); 'Summit small claims' (56 results; the first page has 5th JD AO 2024-6 and 5th JD overviews; the 2024 overview, read, says 'Volunteer mediators provide support to the small claims docket in each of the Counties' (see crt-co-summit-sc-not-published)).


In `notes`, replace:
> ers later papers only (a new eviction stays at the counter).
with:
> ers later papers only (a new eviction stays at the counter). Searches redone 2026-12-05 with search_api_fulltext (the earlier saved searches used ?keys=, which the site ignores, so they always showed 'No results found.' and are no evidence; first results pages saved in court-corpus-build/CO/search-redo/): 'Summit eviction': 12 results; the first page is unrelated, with no Summit eviction page or notice; 'Summit small claims': 56 results; the first page has 5th JD AO 2024-6 and 5th JD overviews; the 2024 overview, read, says 'Volunteer mediators provide support to the small claims docket in each of the Counties' (see crt-co-summit-sc-not-published).


### crt-co-summit-self-help: OK (notes list the void search pages as saved files only)

The rule's conclusion doesn't rest on the search. Redone: 'Summit eviction' (12 results; the first page is unrelated, with no Summit eviction page or notice); 'Summit small claims' (56 results; the first page has 5th JD AO 2024-6 and 5th JD overviews; the 2024 overview, read, says 'Volunteer mediators provide support to the small claims docket in each of the Counties' (see crt-co-summit-sc-not-published)).


In `notes`, replace:
> ot-check of five rules (those five), all matching. VERIFIED.
with:
> ot-check of five rules (those five), all matching. VERIFIED. Searches redone 2026-12-05 with search_api_fulltext (the earlier saved searches used ?keys=, which the site ignores, so they always showed 'No results found.' and are no evidence; first results pages saved in court-corpus-build/CO/search-redo/): 'Summit eviction': 12 results; the first page is unrelated, with no Summit eviction page or notice; 'Summit small claims': 56 results; the first page has 5th JD AO 2024-6 and 5th JD overviews; the 2024 overview, read, says 'Volunteer mediators provide support to the small claims docket in each of the Counties' (see crt-co-summit-sc-not-published).


### crt-co-summit-mediation-not-published: SERIOUS (the 5th JD overview says volunteer mediators support the small claims docket)

Its notes list the void saved search pages only as files saved. The 5th JD overview (2024), found by the redone small claims search, says 'Volunteer mediators provide support to the small claims docket in each of the Counties'. The row's 'No 5th JD order or ... County page sets up or requires mediation in eviction or other civil cases' is literally true, since the overview is neither an order nor a county page. It leaves out a published statement that mediators serve the small claims docket.


Replace:
> and the county page only links the statewide Find a Mediator page.
with:
> and the county page only links the statewide Find a Mediator page. The district's court overview (2024) says 'Volunteer mediators provide support to the small claims docket in each of the Counties', without saying how a case reaches them or whether taking part is required (crt-co-summit-sc-not-published).

In `notes`, replace:
> ot-check of five rules (those five), all matching. VERIFIED.
with:
> ot-check of five rules (those five), all matching. VERIFIED. Searches redone 2026-12-05 with search_api_fulltext (the earlier saved searches used ?keys=, which the site ignores, so they always showed 'No results found.' and are no evidence; first results pages saved in court-corpus-build/CO/search-redo/): 'Summit eviction': 12 results; the first page is unrelated, with no Summit eviction page or notice; 'Summit small claims': 56 results; the first page has 5th JD AO 2024-6 and 5th JD overviews; the 2024 overview, read, says 'Volunteer mediators provide support to the small claims docket in each of the Counties' (see crt-co-summit-sc-not-published). Targeted fix from check-search-redo-2026-12-05.md: the 5th JD overview's small claims mediation sentence added (search-redo/doc-05-overview-2025-03.pdf).

In `quote`, replace:
> he case without prejudice and a new complaint must be filed.
with:
> he case without prejudice and a new complaint must be filed. [...] Volunteer mediators provide support to the small claims docket in each of the Counties greatly streamlining the process and enhancing the outcomes.


### crt-co-chaffee-clerk-filing: OK (notes list the void search pages as saved files only)

The rule's conclusion doesn't rest on the search. Redone: 'Chaffee eviction' (17 results; the first page has the Chaffee, Custer and Park county pages and Legal Resource Day flyers, and no eviction page or notice); 'Chaffee small claims' (81 results; the first page has an unrelated original proceeding and 11th JD overviews (the January 2026 overview, read, says the county courts handle civil and small claims cases), and no small claims page or handout).


In `notes`, replace:
> ers later papers only (a new eviction stays at the counter).
with:
> ers later papers only (a new eviction stays at the counter). Searches redone 2026-12-05 with search_api_fulltext (the earlier saved searches used ?keys=, which the site ignores, so they always showed 'No results found.' and are no evidence; first results pages saved in court-corpus-build/CO/search-redo/): 'Chaffee eviction': 17 results; the first page has the Chaffee, Custer and Park county pages and Legal Resource Day flyers, and no eviction page or notice; 'Chaffee small claims': 81 results; the first page has an unrelated original proceeding and 11th JD overviews (the January 2026 overview, read, says the county courts handle civil and small claims cases), and no small claims page or handout.


### crt-co-chaffee-mediation-not-published: OK (notes list the void search pages as saved files only)

The rule's conclusion doesn't rest on the search. Redone: 'Chaffee eviction' (17 results; the first page has the Chaffee, Custer and Park county pages and Legal Resource Day flyers, and no eviction page or notice); 'Chaffee small claims' (81 results; the first page has an unrelated original proceeding and 11th JD overviews (the January 2026 overview, read, says the county courts handle civil and small claims cases), and no small claims page or handout).


In `notes`, replace:
> a)(2) Columbus Day; 18-12-114.5(1)), all matching. VERIFIED.
with:
> a)(2) Columbus Day; 18-12-114.5(1)), all matching. VERIFIED. Searches redone 2026-12-05 with search_api_fulltext (the earlier saved searches used ?keys=, which the site ignores, so they always showed 'No results found.' and are no evidence; first results pages saved in court-corpus-build/CO/search-redo/): 'Chaffee eviction': 17 results; the first page has the Chaffee, Custer and Park county pages and Legal Resource Day flyers, and no eviction page or notice; 'Chaffee small claims': 81 results; the first page has an unrelated original proceeding and 11th JD overviews (the January 2026 overview, read, says the county courts handle civil and small claims cases), and no small claims page or handout.


### crt-co-eagle-mediation-not-published: SERIOUS (the 5th JD overview says volunteer mediators support the small claims docket)

Not in the search list: this row's notes don't cite a search. It has the same finding as crt-co-eagle-sc-not-published and is added for consistency. The 5th JD overview (2024), found by the redone small claims search, says 'Volunteer mediators provide support to the small claims docket in each of the Counties'. The row's 'No 5th JD order or ... County page sets up or requires mediation in eviction or other civil cases' is literally true, since the overview is neither an order nor a county page. It leaves out a published statement that mediators serve the small claims docket.


Replace:
> and the county page only links the statewide Find a Mediator page.
with:
> and the county page only links the statewide Find a Mediator page. The district's court overview (2024) says 'Volunteer mediators provide support to the small claims docket in each of the Counties', without saying how a case reaches them or whether taking part is required (crt-co-eagle-sc-not-published).

In `notes`, replace:
> 0 reads of round 3's changes and a spot-check of five rules.
with:
> 0 reads of round 3's changes and a spot-check of five rules. Targeted fix from check-search-redo-2026-12-05.md: the 5th JD overview's small claims mediation sentence added (search-redo/doc-05-overview-2025-03.pdf).

In `quote`, replace:
> he case without prejudice and a new complaint must be filed.
with:
> he case without prejudice and a new complaint must be filed. [...] Volunteer mediators provide support to the small claims docket in each of the Counties greatly streamlining the process and enhancing the outcomes.


### crt-co-20jd-which-orders-govern: OK (no search was run for this unit)

The notes say 'the site search wasn't run for this unit'. The conclusion rests on the county and district pages read. No fix.


### crt-co-alamosa-sheriff-not-published: OK (the search cited is the Alamosa County government site's, not the Judicial Branch's)

The notes' search ('civil process', saved as alamosa/county-search-civil-process.html) is on the Alamosa County government site, and the row already calls it weak evidence. It isn't the Judicial Branch search with the ignored parameter. No fix.

## Contact edits

Four contacts' notes rest on the void search, and six cite its URL or saved file. The Clear Creek and Las Animas small claims contacts are left to their units. Each claim still stands on the pages read: the court publishes no separate small claims contact. The Jefferson brochure gives only the Clerk of Court's Office at 100 Jefferson County Parkway, which is the contact already listed. Fixes, field by field, in `court-contacts-CO.csv`:

### El Paso County Court, Small Claims Division | clerk

In `notes`, replace:
> the court publishes no separate small claims contact (a site search for El Paso small claims returned no results).
with:
> the court publishes no separate small claims contact (search redone 2026-12-05 with search_api_fulltext: no El Paso small claims page on the first results page).

In `source_url`, replace:
> ; https://www.coloradojudicial.gov/search?keys=El%20Paso%20small%20claims
with:
> 

In `source_file`, replace:
> ; courts/el-paso/search-el-paso-small-claims.html
with:
> ; search-redo/el-paso-small-claims.html

### Jefferson County Court, Small Claims Division | clerk

In `notes`, replace:
> the court publishes no separate small claims contact (a site search for Jefferson small claims returned no results).
with:
> the court publishes no separate small claims contact; the 1st JD's Small Claims Cases brochure (revised 12/13/2018) sends filers to the Clerk of Court's Office at 100 Jefferson County Parkway, Golden (search redone 2026-12-05 with search_api_fulltext; search-redo/doc-small-claims-brochure-final-2024-03.pdf).

In `source_url`, replace:
> ; https://www.coloradojudicial.gov/search?keys=Jefferson%20small%20claims
with:
> ; https://www.coloradojudicial.gov/sites/default/files/2024-03/Small%20Claims%20brochure%20Final.pdf

In `source_file`, replace:
> ; courts/jefferson/search-jefferson-small-claims.html
with:
> ; search-redo/doc-small-claims-brochure-final-2024-03.pdf

### Teller County Court, Small Claims Division | clerk

In `source_url`, replace:
> ; https://www.coloradojudicial.gov/search?keys=Teller%20small%20claims
with:
> 

In `source_file`, replace:
> ; courts/teller/search-teller-small-claims.html
with:
> ; search-redo/teller-small-claims.html

### Lake County Court, Small Claims Division | clerk

In `source_url`, replace:
> ; https://www.coloradojudicial.gov/search?keys=Lake%20County%20small%20claims
with:
> 

In `source_file`, replace:
> ; courts/lake/search-lake-small-claims.html
with:
> ; search-redo/lake-small-claims.html

### Summit County Court, Small Claims Division | clerk

In `notes`, replace:
> A Judicial Branch site search for 'Summit small claims' returned no results.
with:
> A search for 'Summit small claims', redone 2026-12-05 with search_api_fulltext, shows no Summit small claims page on its first results page.

In `source_file`, replace:
> ; courts/summit/search-summit-small-claims.html
with:
> ; search-redo/summit-small-claims.html

### Chaffee County Court, Small Claims Division | clerk

In `notes`, replace:
> A Judicial Branch site search for 'Chaffee small claims' returned no results.
with:
> A search for 'Chaffee small claims', redone 2026-12-05 with search_api_fulltext, shows no Chaffee small claims page on its first results page.

In `source_file`, replace:
> ; courts/chaffee/search-chaffee-small-claims.html
with:
> ; search-redo/chaffee-small-claims.html

(The "with:" lines that are empty delete the old text. Each old text occurs once in its field; checked.)

## Not covered (other agents' units)

- Clear Creek and Las Animas: rows in `staging/court-clear-creek.csv` and `staging/court-las-animas.csv`, and those courts' small claims contacts, cite the same void searches (search-clear-creek-*, search-las-animas*, search-3rd-judicial-district, search-trinidad). Those searches weren't redone here. One finding reaches Clear Creek: the 5th JD overview (search-redo/doc-05-overview-2025-03.pdf) says 'Volunteer mediators provide support to the small claims docket in each of the Counties', and Clear Creek is one of the district's four counties.
- The El Paso and Adams units: 4th JD appeal-docket orders (CJO 2024-07 and its amendment) came up in the El Paso and Teller small claims searches and were not fetched. Their titles concern district court appeal and post-trial dockets, not the rows checked. The Broomfield page's 'Mandatory Mediation Order: Civil Monetary Cases' file (media/7297) is the 17th JD's May 29, 2020 order mandating mediation in Adams County Court civil money cases, FED excluded. Whether the Adams money-case rows know of it wasn't checked.

## Fetch record

All requests went through `~/court-corpus-build/CO/tools/fetch-search-redo.sh` one at a time (plain curl, 5-second pause, no retries). Saved in `~/court-corpus-build/CO/search-redo/`, with URL, UTC time and SHA-256 in its `SOURCES.txt`. PDFs and Word files were extracted to `search-redo/txt/`. Every response was 200; there was no FAILURES.txt entry, no bot page and no BLOCKED file. `SOURCES.txt` has 85 lines: the first, `mesa-small-claims.html`, is Claude Code's earlier confirming fetch, and the other 84 are this check's (59 searches and 25 follow-ups). Only `search_api_fulltext` was used, and no `page` parameter.

Byte-identical to copies already read, so no new source: `doc-pueblo-county-civil-case-process-div304-2026-04.pdf` = `courts/pueblo/county-civil-procedures.pdf` (media/6817) and `doc-23rd-self-help-resources-2026-04.pdf` = `courts/douglas/self-help-center.pdf`.

| file | URL | UTC |
|---|---|---|
| mesa-small-claims.html | https://www.coloradojudicial.gov/search?search_api_fulltext=Mesa%20small%20claims | 2026-12-05T09:00:58Z |
| alamosa-eviction.html | https://www.coloradojudicial.gov/search?search_api_fulltext=Alamosa%20eviction | 2026-12-05T09:02:58Z |
| alamosa-small-claims.html | https://www.coloradojudicial.gov/search?search_api_fulltext=Alamosa%20small%20claims | 2026-12-05T09:03:04Z |
| 12th-local-rules.html | https://www.coloradojudicial.gov/search?search_api_fulltext=12th%20judicial%20district%20local%20rules | 2026-12-05T09:03:11Z |
| broomfield-eviction.html | https://www.coloradojudicial.gov/search?search_api_fulltext=Broomfield%20eviction | 2026-12-05T09:03:17Z |
| broomfield-small-claims.html | https://www.coloradojudicial.gov/search?search_api_fulltext=Broomfield%20small%20claims | 2026-12-05T09:03:23Z |
| chaffee-eviction.html | https://www.coloradojudicial.gov/search?search_api_fulltext=Chaffee%20eviction | 2026-12-05T09:03:29Z |
| chaffee-small-claims.html | https://www.coloradojudicial.gov/search?search_api_fulltext=Chaffee%20small%20claims | 2026-12-05T09:03:35Z |
| delta-eviction.html | https://www.coloradojudicial.gov/search?search_api_fulltext=Delta%20eviction | 2026-12-05T09:03:41Z |
| delta-small-claims.html | https://www.coloradojudicial.gov/search?search_api_fulltext=Delta%20small%20claims | 2026-12-05T09:03:47Z |
| douglas-small-claims.html | https://www.coloradojudicial.gov/search?search_api_fulltext=Douglas%20small%20claims | 2026-12-05T09:03:53Z |
| 23rd-local-rules.html | https://www.coloradojudicial.gov/search?search_api_fulltext=23rd%20judicial%20district%20local%20rules | 2026-12-05T09:03:59Z |
| eagle-eviction.html | https://www.coloradojudicial.gov/search?search_api_fulltext=Eagle%20eviction | 2026-12-05T09:04:05Z |
| eagle-small-claims.html | https://www.coloradojudicial.gov/search?search_api_fulltext=Eagle%20small%20claims | 2026-12-05T09:04:11Z |
| 5th-local-rules.html | https://www.coloradojudicial.gov/search?search_api_fulltext=5th%20judicial%20district%20local%20rules | 2026-12-05T09:04:17Z |
| 5th-efiling.html | https://www.coloradojudicial.gov/search?search_api_fulltext=5th%20judicial%20district%20e-filing | 2026-12-05T09:04:23Z |
| 4th-local-rules.html | https://www.coloradojudicial.gov/search?search_api_fulltext=4th%20judicial%20district%20local%20rules | 2026-12-05T09:04:29Z |
| el-paso-small-claims.html | https://www.coloradojudicial.gov/search?search_api_fulltext=El%20Paso%20small%20claims | 2026-12-05T09:04:35Z |
| fremont-eviction.html | https://www.coloradojudicial.gov/search?search_api_fulltext=Fremont%20eviction | 2026-12-05T09:04:41Z |
| fremont-small-claims.html | https://www.coloradojudicial.gov/search?search_api_fulltext=Fremont%20small%20claims | 2026-12-05T09:04:47Z |
| 11th-local-rules.html | https://www.coloradojudicial.gov/search?search_api_fulltext=11th%20judicial%20district%20local%20rules | 2026-12-05T09:04:54Z |
| garfield-eviction.html | https://www.coloradojudicial.gov/search?search_api_fulltext=Garfield%20eviction | 2026-12-05T09:05:00Z |
| garfield-small-claims.html | https://www.coloradojudicial.gov/search?search_api_fulltext=Garfield%20small%20claims | 2026-12-05T09:05:06Z |
| 9th-local-rules.html | https://www.coloradojudicial.gov/search?search_api_fulltext=9th%20judicial%20district%20local%20rules | 2026-12-05T09:05:12Z |
| 1st-local-rules.html | https://www.coloradojudicial.gov/search?search_api_fulltext=1st%20judicial%20district%20local%20rules | 2026-12-05T09:05:17Z |
| jefferson-small-claims.html | https://www.coloradojudicial.gov/search?search_api_fulltext=Jefferson%20small%20claims | 2026-12-05T09:05:24Z |
| la-plata-eviction.html | https://www.coloradojudicial.gov/search?search_api_fulltext=La%20Plata%20eviction | 2026-12-05T09:05:30Z |
| la-plata-small-claims.html | https://www.coloradojudicial.gov/search?search_api_fulltext=La%20Plata%20small%20claims | 2026-12-05T09:05:36Z |
| 6th-local-rules.html | https://www.coloradojudicial.gov/search?search_api_fulltext=6th%20judicial%20district%20local%20rules | 2026-12-05T09:05:42Z |
| lake-eviction.html | https://www.coloradojudicial.gov/search?search_api_fulltext=Lake%20County%20eviction | 2026-12-05T09:05:48Z |
| lake-small-claims.html | https://www.coloradojudicial.gov/search?search_api_fulltext=Lake%20County%20small%20claims | 2026-12-05T09:05:54Z |
| 8th-local-rules.html | https://www.coloradojudicial.gov/search?search_api_fulltext=8th%20judicial%20district%20local%20rules | 2026-12-05T09:06:08Z |
| larimer-mediation.html | https://www.coloradojudicial.gov/search?search_api_fulltext=Larimer%20mediation | 2026-12-05T09:06:14Z |
| logan-eviction.html | https://www.coloradojudicial.gov/search?search_api_fulltext=Logan%20eviction | 2026-12-05T09:06:20Z |
| logan-small-claims.html | https://www.coloradojudicial.gov/search?search_api_fulltext=Logan%20small%20claims | 2026-12-05T09:06:26Z |
| 21st-local-rules.html | https://www.coloradojudicial.gov/search?search_api_fulltext=21st%20judicial%20district%20local%20rules | 2026-12-05T09:06:32Z |
| mesa-eviction.html | https://www.coloradojudicial.gov/search?search_api_fulltext=Mesa%20eviction | 2026-12-05T09:06:38Z |
| 14th-local-rules.html | https://www.coloradojudicial.gov/search?search_api_fulltext=14th%20judicial%20district%20local%20rules | 2026-12-05T09:06:44Z |
| moffat-eviction.html | https://www.coloradojudicial.gov/search?search_api_fulltext=Moffat%20eviction | 2026-12-05T09:06:51Z |
| montezuma-eviction.html | https://www.coloradojudicial.gov/search?search_api_fulltext=Montezuma%20eviction | 2026-12-05T09:06:56Z |
| montezuma-small-claims.html | https://www.coloradojudicial.gov/search?search_api_fulltext=Montezuma%20small%20claims | 2026-12-05T09:07:02Z |
| 22nd-local-rules.html | https://www.coloradojudicial.gov/search?search_api_fulltext=22nd%20judicial%20district%20local%20rules | 2026-12-05T09:07:08Z |
| montrose-eviction.html | https://www.coloradojudicial.gov/search?search_api_fulltext=Montrose%20eviction | 2026-12-05T09:07:14Z |
| montrose-small-claims.html | https://www.coloradojudicial.gov/search?search_api_fulltext=Montrose%20small%20claims | 2026-12-05T09:07:20Z |
| 7th-local-rules.html | https://www.coloradojudicial.gov/search?search_api_fulltext=7th%20judicial%20district%20local%20rules | 2026-12-05T09:07:27Z |
| morgan-eviction.html | https://www.coloradojudicial.gov/search?search_api_fulltext=Morgan%20eviction | 2026-12-05T09:07:33Z |
| morgan-small-claims.html | https://www.coloradojudicial.gov/search?search_api_fulltext=Morgan%20small%20claims | 2026-12-05T09:07:39Z |
| otero-eviction.html | https://www.coloradojudicial.gov/search?search_api_fulltext=Otero%20eviction | 2026-12-05T09:07:45Z |
| otero-small-claims.html | https://www.coloradojudicial.gov/search?search_api_fulltext=Otero%20small%20claims | 2026-12-05T09:07:51Z |
| 16th-local-rules.html | https://www.coloradojudicial.gov/search?search_api_fulltext=16th%20judicial%20district%20local%20rules | 2026-12-05T09:07:57Z |
| pueblo-small-claims.html | https://www.coloradojudicial.gov/search?search_api_fulltext=Pueblo%20small%20claims | 2026-12-05T09:08:03Z |
| 10th-local-rules.html | https://www.coloradojudicial.gov/search?search_api_fulltext=10th%20judicial%20district%20local%20rules | 2026-12-05T09:08:09Z |
| pueblo-eviction.html | https://www.coloradojudicial.gov/search?search_api_fulltext=Pueblo%20eviction | 2026-12-05T09:08:15Z |
| routt-eviction.html | https://www.coloradojudicial.gov/search?search_api_fulltext=Routt%20eviction | 2026-12-05T09:08:20Z |
| routt-small-claims.html | https://www.coloradojudicial.gov/search?search_api_fulltext=Routt%20small%20claims | 2026-12-05T09:08:26Z |
| routt-sheriff.html | https://www.coloradojudicial.gov/search?search_api_fulltext=Routt%20sheriff | 2026-12-05T09:08:35Z |
| summit-eviction.html | https://www.coloradojudicial.gov/search?search_api_fulltext=Summit%20eviction | 2026-12-05T09:08:41Z |
| summit-small-claims.html | https://www.coloradojudicial.gov/search?search_api_fulltext=Summit%20small%20claims | 2026-12-05T09:08:47Z |
| teller-eviction.html | https://www.coloradojudicial.gov/search?search_api_fulltext=Teller%20eviction | 2026-12-05T09:08:53Z |
| teller-small-claims.html | https://www.coloradojudicial.gov/search?search_api_fulltext=Teller%20small%20claims | 2026-12-05T09:08:59Z |
| doc-broomfield-advisement-fed.docx | https://www.coloradojudicial.gov/sites/default/files/2023-10/BROOMFIELD%20ADVISEMENT%20FED%20final.docx | 2026-12-05T09:11:15Z |
| doc-broomfield-county-cmo-2021-01-12.pdf | https://www.coloradojudicial.gov/sites/default/files/2023-10/Brfld%2C%20County%20Court%2C%20CMO%2C%202021-01-12.pdf | 2026-12-05T09:11:20Z |
| doc-teller-informational-order-div-t-2023.pdf | https://www.coloradojudicial.gov/sites/default/files/2023-08/informational%20order_div%20T_6_30_23.pdf | 2026-12-05T09:11:26Z |
| doc-teller-affidavit-of-mediation-div-t-2023.pdf | https://www.coloradojudicial.gov/sites/default/files/2023-08/Affidavit%20of%20Mediation_social%20security%20income.pdf | 2026-12-05T09:11:31Z |
| doc-pueblo-county-civil-case-process-div304-2026-04.pdf | https://www.coloradojudicial.gov/sites/default/files/2026-04/2026.04%20County%20Court%20Civil%20Case%20Process%20-%20Div.%20304.pdf | 2026-12-05T09:11:37Z |
| doc-pueblo-covid-eviction-prevention-resources.pdf | https://www.coloradojudicial.gov/sites/default/files/2023-06/COVID-19%20Eviction%20Prevention%20Resources.pdf | 2026-12-05T09:11:43Z |
| doc-small-claims-brochure-final-2024-03.pdf | https://www.coloradojudicial.gov/sites/default/files/2024-03/Small%20Claims%20brochure%20Final.pdf | 2026-12-05T09:11:48Z |
| doc-alamosa-fall-2026-fed-clinic-flyer.pdf | https://www.coloradojudicial.gov/sites/default/files/2026-08/260825%20Fall%202026%20FED%20Clinic%20Flyer.pdf | 2026-12-05T09:11:54Z |
| doc-12jd-clinic-landlord-tenant-press.html | https://www.coloradojudicial.gov/media/press-release/12th-judicial-district-offers-clinic-landlordtenant-law | 2026-12-05T09:11:59Z |
| doc-self-help-webex-feb22.pdf | https://www.coloradojudicial.gov/sites/default/files/2023-09/SELF%20HELP%20web%20page%20WEBEX%20FEB%2022%20%283%29%20%28002%29.pdf | 2026-12-05T09:12:05Z |
| doc-16-overview-2026-02.pdf | https://www.coloradojudicial.gov/sites/default/files/2026-02/16_Overview.pdf | 2026-12-05T09:12:10Z |
| doc-admin-order-2013-county-court-efiling.pdf | https://www.coloradojudicial.gov/sites/default/files/2023-08/ADMIN%20ORDR%20NO%20%202013%20County%20Court%20eFiling.pdf | 2026-12-05T09:12:16Z |
| doc-8thjd-odr-providers-2023-09.pdf | https://www.coloradojudicial.gov/sites/default/files/2023-09/8thJD-ODR-Providers-09_06_23.pdf | 2026-12-05T09:12:21Z |
| doc-23rd-self-help-resources-2026-04.pdf | https://www.coloradojudicial.gov/sites/default/files/2026-04/23RD%20Self%20Help%20Resources.pdf | 2026-12-05T09:14:10Z |
| doc-17-overview-2026-03.pdf | https://www.coloradojudicial.gov/sites/default/files/2026-03/17_Overview.pdf | 2026-12-05T09:14:15Z |
| doc-11-overview-2026-01.pdf | https://www.coloradojudicial.gov/sites/default/files/2026-01/11_Overview.pdf | 2026-12-05T09:14:21Z |
| doc-09-overview-2026-01.pdf | https://www.coloradojudicial.gov/sites/default/files/2026-01/09_Overview.pdf | 2026-12-05T09:14:26Z |
| doc-06-overview-2026-01.pdf | https://www.coloradojudicial.gov/sites/default/files/2026-01/06_Overview.pdf | 2026-12-05T09:14:32Z |
| doc-05-overview-2025-03.pdf | https://www.coloradojudicial.gov/sites/default/files/2025-03/05_Overview.pdf | 2026-12-05T09:14:37Z |
| doc-12-overview-2025-03.pdf | https://www.coloradojudicial.gov/sites/default/files/2025-03/12_Overview.pdf | 2026-12-05T09:14:43Z |
| doc-13-overview-2025-03.pdf | https://www.coloradojudicial.gov/sites/default/files/2025-03/13_Overview.pdf | 2026-12-05T09:14:48Z |
| doc-10jd-overview-2026-11.pdf | https://www.coloradojudicial.gov/sites/default/files/2026-11/10JD%20Overview%202026.pdf | 2026-12-05T09:14:54Z |
| doc-county-court-civil-page.html | https://www.coloradojudicial.gov/county-court-civil | 2026-12-05T09:16:04Z |
| doc-broomfield-media-7296-money-advisement | https://www.coloradojudicial.gov/media/7296 | 2026-12-05T09:16:20Z |
| doc-broomfield-media-7297-mandatory-mediation-money | https://www.coloradojudicial.gov/media/7297 | 2026-12-05T09:16:26Z |
