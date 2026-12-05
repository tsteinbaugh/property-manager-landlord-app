# Independent check, round 1: Clear Creek County Court, its Small Claims Division, and the Clear Creek County Sheriff

Staging file: `legal-tracker/research/staging/court-clear-creek.csv` (11 rows, all NEEDS_REVIEW): 5 county court rows, 5 Clear Creek County Sheriff rows (filed under Clear Creek County Court) and 1 Small Claims Division row. I checked it on 2026-12-05 from disk only. I fetched nothing, ran no backend tests, didn't use git and edited nothing but this report. I didn't draft the rows. I read every row in full, including `quote`, `citation` and `notes`.

**Counts: 11 checked. OK 5, MINOR 6, SERIOUS 0** (19 edits in staging; 2 contact edits).

**Coordinator's finding, applied in this report:** the Judicial Branch site searches are void as evidence. Both saved searches (`SOURCES.txt`: `https://www.coloradojudicial.gov/search?keys=Clear%20Creek%20eviction` and `...?keys=Clear%20Creek%20small%20claims`) used `?keys=`, which the site ignores, so they show "No results found" for any query. The working parameter is `?search_api_fulltext=`. I fetched nothing; the parameter is confirmed from `SOURCES.txt`. Two rows rest part of their "not published" claim on those searches: the returns row and the small claims row. For each, the fixes below drop the search claim from `rule`, `quote` and `citation`, rest "not published" only on the court pages actually read, and say in `notes` why the searches don't count. The small claims clerk contact gets the same fix. The clerk-filing, self-help and mediation rows' notes only list the search files among those saved and rely on nothing in them, so they aren't changed. I grepped the six court pages read (county, location, Judges and Staff, virtual courtrooms, collections, the 5th JD order listing) for "return", "evict" and "small claim": none has a return day, eviction page or small claims page, so the narrowed claim holds.

No SERIOUS findings. The six MINOR findings:
- **crt-co-clear-creek-returns-not-published:** the rule rests "not published" partly on the void site searches (coordinator's finding). Also, the money-case course doesn't count Rule 312(a)'s 14 days back over weekends and holidays (the eviction count does), and the course leaves out the 13-40-110(3.5) victim-survivor disclosure with the return. Both are Chaffee round 2 fixes.
- **crt-co-clear-creek-sheriff-service-fees:** the course's prepayment step prices only co-tenants served together; it is silent on a co-tenant served at another time or in another zone (the Summit round 3 lesson). Its fee-bill step treats every second zone fee in one operational period as an overcharge, which is wider than (h.5)(II) under its one-fee-per-paper reading.
- **crt-co-clear-creek-sheriff-eviction-service:** the course says to set the return "14 days after the summons issues". The returns row says the latest day in the window that the court is open. The two rows should agree.
- **crt-co-clear-creek-sheriff-collection-fees:** the rule says (y)'s commission is "never more than $100". The quoted (y) piece stops at "seven percent;", before the cap.
- **crt-co-clear-creek-sheriff-guides-outdated:** the course counts a notice period forward past a last day on a "weekend or legal holiday" without naming Columbus Day. That is the Rule 306(a)(2) holiday the 2026-12-05 holidays fix added to the VERIFIED Eagle and Summit guides rows. Under the Rule 306 reading, a landlord whose period ends on the second Monday in October would file a day early. I rate it MINOR because the holidays fix rated the same gap MINOR in those two rows, and whether Rule 306 governs a notice served before filing is for the courts.
- **crt-co-clear-creek-sc-not-published:** the rule rests "not published" partly on the void site search (coordinator's finding).

Answers to the drafter's questions:
1. **Service fees, (h.5)(II):** a prepaid zone fee for each one-day operational period the customer chooses is correctly measured. (II) charges the single fee "regardless of the number of attempts ... during a sheriff's operational period", so one fee per period fits. The co-tenant cases in the measurement are at the right width: same zone and same period, either reading; same zone and a later period, that day's fee; another zone, that zone's fee. The course is narrower (finding below).
2. **Writ, the $220 and "for each trip":** both are measured correctly. (gg) states its $200 limit once, "For service and execution". Its transportation sentence says "once per location for each service or execution", so the two readings are real and the row states both. Two transportation charges at the property fit (one for the service and one for the execution), so "for each trip" fails only from a third trip on.
3. **The $50 cancellation fee:** rightly left to the courts. No paragraph of 30-1-104 names it. (gg)'s fee is "For service and execution", (2) has each fee "fixed by ordinance or resolution", and 30-1-106(1) bars a "greater sum". The course (cancel at least 12 hours ahead) is safe either way.
4. **Storage $20/day:** at the right width. (l)'s $12 per diem is for a custodian or deputy appointed only on the plaintiff's written request. Otherwise storing levied goods is "actual custodial and transportation costs necessarily incurred" under (j) and (k). A flat $20 fits only as far as it is that actual cost.
5. **13-6-501(5) for Judge Jones:** sound and not too wide. The row states it conditionally ("no page says Judge Jones sits as a magistrate in any case"), and the statute's words are "before a county court magistrate may hear any matter, all parties shall have waived, on the record". C.R.M. 8(b)(2) (rules/lexis/magistrates-8.txt, rule text) agrees for what a landlord faces: "Consent necessary: (A) Conduct civil trials to court and hearings on motions. (B) Conduct default hearings, enter judgments pursuant to C.R.C.P. 355". C.R.M. 8(b)(1)(C) needs no consent for a county court magistrate serving as a small claims magistrate. The small claims row correctly uses Rule 511(b)'s objection instead, not 501(5). No edit.

What I did:
- **Quotes.** I wrote and ran my own scripts (`python3 -I`, paths as arguments, in `/tmp/claude-1000/s/955936699601/scratchpad/chk-clear-creek-r1/`). I didn't use the drafter's builder.
  - Normalization: each quote is split on `[...]`; NFKC folding; curly quotes and dashes folded; soft hyphens, zero-width spaces, BOMs and no-break spaces handled; whitespace collapsed. Each piece is tried three ways, case-sensitive: with a lowercase hyphen at a line break joined, with the hyphen kept and the line joined, and as is.
  - HTML goes through my own parser (script and style skipped). Every Clear Creek PDF (and the 2023 CO 24 opinion) goes through my own `pdftotext` runs, plain and `-layout`.
  - Sources:
    - every `courts/clear-creek/*.html`, `txt/*.txt` and `ocr/*.txt`;
    - the Eagle unit's `txt/` and HTML (e-filing page, media-21444, -21445, -13828, -5609 OCR);
    - every `rules/lexis/*.txt`, cut at its first "Annotations" line;
    - C.R.S. 2026 titles, split into sections at their headings (one to four leading spaces), page headers dropped, each ANNOTATION block cut to the next section heading;
    - `federal/*.htm`.
  - **All 247 pieces are found, none only in an annotation or only in an uncut file.** Each statute piece was mapped to the section it sits under and compared with its row's `citation`: every quoted section is cited, and each rule piece is in its own rule file. Examples:
    - 13-40-113.5 in the clerk and remote rows;
    - 13-6-501, 13-40-111, 112, 113 and 115, and 24-11-101, in the returns row;
    - 30-1-104, 105.5, 106, 108, 109 and 116 and 30-10-515 in the fee row;
    - 13-40-122, 13-40-115, 38-20-102 and 116 in the writ row;
    - 13-52-111 and Rules 304 and 403 in the collection row;
    - 2-4-108, 13-40-104, 106, 108, 110, 111 and 122, 38-12-1303 and 1502, 9058 and 2023 CO 24 in the guides row;
    - 13-6-407, 410 and 411.5 and Rules 504, 507, 511 and 515 in the small claims row.

    The page, PDF and fee-table pieces are each found in the files their citations name.
  - **The fee table.** I compared `txt/sheriff-fees-2026.transcript.txt` with the 300 dpi page image (`ocr/sheriff-fees-2026/p-1.png`) cell by cell:
    - the six zones and their place names;
    - the mileage row ($7.25, $11.60, $21.03, $31.18, $44.95, $53.65);
    - every non-criminal row, including ALL OTHERS' printed 41.60 and 55.30;
    - the criminal rows' ".70¢ per mile";
    - the "Other Fees" line (Cert. of Levy $30, Cert. of Redemption $30, Return on Execution $60, Cert. of Sale $30, Sheriff's Deed $40, Publication $30, Storage $20/day);
    - "Revised 01-07-26".

    All match. The raw tesseract text garbles the zone header, the mileage row and the Other Fees line; the transcript has them right. The zone figures are 10, 16, 29, 43, 62 and 74 round-trip miles at $0.725, rounded half up, as the notes say.
  - **Quoted spans inside `rule`.** 117 single-quoted spans were checked against the same sources. Every real quotation is found; the only unmatched spans are apostrophe mis-pairings and the search terms ("Clear Creek eviction", "Clear Creek small claims"), which the search fixes below remove.
  - **Planted tests: 48, all passed** (40 near misses, 6 positive controls, 2 annotation-only pieces). None is taken from the drafter's list. The near misses:
    - court pages: fax 784-6197; lunch 12:30-1:30; the "fourth Thursday"; Courtroom J code 925 794 277; self-help code 2661 236 7751; Amy Saxton 679-4283; "two weeks" for interpreters; an "annual $35 processing fee"; Judge Dunkelman for the recusals;
    - fee table: a Zone 6 mileage of $53.56; "ZONE 3 Idaho Springs"; Eviction (move out) $150; Writ $65; Cert. of Levy $40; Storage $25/day; a summons at $86.65 in Zone 6; a 2.5% card fee;
    - Evictions page: 24 hours' cancellation notice; Monday/Wednesday evictions; 45 days for the writ; $60 an hour;
    - 2021 PDF: a $150 writ fee; "above the age of eighteen years";
    - statutes: "in writing" in 13-6-501(5); cooking utensils dropped from 38-20-102(3)(a); ten days in 38-20-116(2); "three hundred dollars" and "service and execution" in (gg); $25 for a garnishee summons; a $20 custodian in (l); "sixty days" in 13-52-111; "older than eighteen" and "three separate days" in 13-40-108; "English or Spanish" and "six months" in 13-40-106; four percent in (y);
    - rules: "Indigenous Peoples Day" in Rule 306(a)(2); 35 days in Rule 312(a); ten days in Rule 504(a); fourteen days in Rule 511(b).

    The annotation-only pieces were title 30's "This section is penal and must be" and title 13's "An actual appearance always cures a", each confirmed present in the uncut file first.
  - **Pointers.** Every crt-/co-/edu- id named in `rule` and `notes` exists, in `court-rules-CO.csv` (VERIFIED), in this staging file, or in `lease-clauses.csv` (edu-landlord-lien-co). No staging id is already merged. Every notes field ends with "Drafted 2026-12-05; no independent check yet." exactly once.
  - **The fixes below were applied to a scratch copy** and checked with the same scripts. Every old text occurs exactly once in its field and once in the whole row. All 247 pieces of the fixed copy are found: the 247, plus 13-40-110(3.5) (returns row) and Rule 306(a)(2)'s Columbus Day (guides row), less the two "No results found." pieces the search fixes drop. The extended (y) piece is still found whole under 30-1-104.

---

## FINDINGS

### crt-co-clear-creek-clerk-filing: OK

The location, Judges and Staff, Collections and county pages match:
- 405 Argentine and P.O. Box 367;
- (303) 569-0820 and fax (720) 784-6179;
- the lunch closing and the first-Tuesday and third-Thursday staff meetings;
- Katrina Lovato, 303-569-0821, ADA coordinator;
- the window hours, payment types and mail by check or money order;
- Collections 303-569-0824 and 5thCollections@;
- "**Auto-payments are not available";
- the $25 plan fee tied to "due the day of sentencing".

The statewide e-filing lines match the Eagle unit's copy, and 13-40-113.5(1)(b) and (e) are read rightly. Whether the fee-waiver line meshes with (1)(b) is left to the courts, as in Summit. The course uses the narrower hours and is safe: counter in Georgetown or mail, no email or fax, e-filing only for later papers.

### crt-co-clear-creek-returns-not-published: MINOR (relies on the void site searches; Rule 312(a)'s 14 days aren't counted back; the 110(3.5) disclosure is missing from the course)

These are stated rightly against the official text:
- 13-6-501(5) (see question 5 above);
- 2026-14 and 2026-13 (media-21445 and media-21444, the Clear Creek sentence and the chief judge's final reassignment);
- C.R.C.P. 303.1(b);
- 13-40-111(1), 112(1)-(3), 113(4)(a) and 115(1);
- Rules 304(b)(2) and (c), and 355(a)-(b).

The holiday count is right:
- Rule 306(a)(1) counts backward before an event.
- 306(a)(2)'s list names Columbus Day and "any other day except Saturday or Sunday when the court is closed". It doesn't name Juneteenth or Cabrini Day, but those come in through 24-11-101(1) and the closed-day clause.
- 24-11-101(1) and (2) give the Sunday-to-Monday shift, days appointed by the governor or the President, and process on a holiday or a Sunday.

With the latest open return day, the service window before a Monday holiday is still about four days, and the course's alias summons covers a failure.

Two gaps in the course:
1. "In a money case, serve at least 14 days before the appearance date" doesn't say the 14 days are counted back like the 7. Rule 306(a)(1) applies to both (Chaffee round 2's fix).
2. A landlord whose tenant gave victim-survivor notice and consents to sharing it "shall disclose the information on the complaint or with the return of service filed with the court" (13-40-110(3.5)). The eviction-service row has this step; the returns row's course, which files the return, doesn't (Chaffee round 2 added it to the Chaffee returns row). The fix adds the quote and citation.

Replace:
> in a money case, serve at least 14 days before the appearance date;
with:
> in a money case, serve at least 14 days before the appearance date, counted back the same way;

Replace:
> file the return before the return day;
with:
> file the return before the return day, with the victim-survivor disclosure if that tenant consents to your sharing it with the court (13-40-110(3.5));

In `quote`, replace:
> the judge may enter judgment for the plaintiff
with:
> the judge may enter judgment for the plaintiff [...] If the tenant provides written or actual notice to the landlord that the tenant is a victim-survivor of unlawful sexual behavior, stalking, domestic violence, or domestic abuse, and the tenant consents to the landlord sharing the information with the court, the landlord shall disclose the information on the complaint or with the return of service filed with the court.

In `citation`, replace:
> C.R.S. 13-6-501(5), 13-40-111(1)
with:
> C.R.S. 13-6-501(5), 13-40-110(3.5), 13-40-111(1)

The site searches (coordinator's finding). The rule's first sentence says the searches "returned 'No results found.'". Both searches used the ignored `?keys=` parameter, so that is no evidence. "Not published" now rests on the pages read; none of them has a return day, eviction page or civil notice.

Replace:
> The Clear Creek County page publishes no civil return day, eviction return schedule, eviction page or civil procedures notice, and Judicial Branch site searches for 'Clear Creek eviction' and 'Clear Creek small claims' returned 'No results found.'
with:
> The Clear Creek County page and the other court pages read (location, Judges and Staff, virtual courtrooms, collections, and the 5th JD order listing) publish no civil return day, eviction return schedule, eviction page or civil procedures notice.

In `quote`, replace:
> No results found. [...] County Court Judges
with:
> County Court Judges

In `citation`, replace:
> Clear Creek County page; Judicial Branch site searches; Clear Creek Judges and Staff page;
with:
> Clear Creek County page; Clear Creek Judges and Staff page;

In `notes`, replace:
> search-clear-creek-small-claims.html (2026-12-05 UTC; every request 200, no bot page).
with:
> search-clear-creek-small-claims.html (2026-12-05 UTC; every request 200, no bot page). The two saved site searches (search-clear-creek-eviction.html, search-clear-creek-small-claims.html) used the parameter ?keys=, which the Judicial Branch site ignores (it shows 'No results found.' for any query; the working parameter is ?search_api_fulltext=), so they are no evidence either way and the row doesn't rely on them; 'not published' rests only on the pages read.

### crt-co-clear-creek-remote: OK

The virtual page's prior-approval sentences match, as do Courtroom J (925 749 277), 720-650-7664 and the interpretation line. So does the 2022 order's Webex sentence (Eagle unit OCR). 13-40-113.5(1)(a) and (2), 113(4)(c) and Rule 343(i) are stated rightly, and the statute controls in residential county court evictions. The course is safe: mark the complaint, JDF 105 at least 48 hours ahead, be ready in person, and call (303) 569-0820 if disconnected.

### crt-co-clear-creek-self-help: OK

The county page, Judges and Staff page and resource list (media/18604) all match:
- 970-328-7036 and 05selfhelp@;
- Friday 11-1, Webex 2661 236 7715, password SRLC;
- Claudia Gallardo;
- Colorado Legal Services, (800) 521-6968;
- the CBA search;
- the County Housing Authority, Amy Saxton, (303) 679-4238;
- interpreters at (970) 328-8563 "at least one week prior".

The housing step is hedged ("whether it can help ... isn't stated").

### crt-co-clear-creek-mediation-not-published: OK

The rule is word for word the VERIFIED crt-co-summit-mediation-not-published, with Clear Creek's name. The listing has no mediation order. 13-40-110(1)(a) and (d) are stated with every exception kept, read against the whole section.

### crt-co-clear-creek-sheriff-service-fees: MINOR (the prepayment step doesn't price a co-tenant served at another time or zone; the fee-bill step is wider than (h.5)(II))

These match the pages, the fee table and the official text:
- the Civil Process Information and Fees pages and the fee table (checked against the image above);
- 30-1-104(1)(a.5), (b.5), (h.5)(I)-(II) and (2);
- 105.5(1)-(2) (105.5(2) charges the zone fee "for the first process and an additional ten dollars for each subsequent process"; the page's $35 + $10 + one mileage is no more than (2) read with (a.5), as the VERIFIED Summit row holds);
- 106(1), 108, 109 and 116(1), and 30-10-515.

The 2.7% card fee is left to the courts, as in the VERIFIED Morgan row. The "set by resolution" doubt is rightly conditional, since R-10-81 wasn't read. The measurement's co-tenant sentence is right (question 1).

Two gaps in the course:
1. The prepayment step gives "$35 for the first tenant's summons ... with $10 for each other paper served on the same person or on co-tenants at the same time and place". It doesn't say what a co-tenant served at another time or in another zone costs. The VERIFIED Summit course carries that parenthetical (Summit round 3), and this row's own measurement states it.
2. "If billed more than one zone fee for one operational period" treats any second zone fee in a period as an overcharge. Under the one-fee-per-paper reading of (h.5)(II), which the row leaves to the courts, a second paper served separately in the same zone and period may draw its own fee. The step is narrowed to one paper, or papers served together.

No new quote is needed: (h.5)(II) and 105.5(2) are already quoted.

Replace:
> with $10 for each other paper served on the same person or on co-tenants at the same time and place;
with:
> with $10 for each other paper served on the same person or on co-tenants at the same time and place (a co-tenant served at another time or place is a separate service, at $35, plus the zone's fee again if served in the same zone in a later operational period, or in any case under one reading of (h.5)(II), and that zone's fee if served in another zone);

Replace:
> if billed more than one zone fee for one operational period,
with:
> if billed more than one zone fee for one paper, or for papers served together, in one operational period,

### crt-co-clear-creek-sheriff-eviction-service: MINOR (the return date step disagrees with the returns row)

The Evictions page and the 2021 PDF's item 4 match. These are stated rightly:
- 13-40-110(3.5), 111(1), 112(1)-(3), 115(1)-(2) and 123;
- C.R.C.P. 304(b)(2) (quoted whole through JDF 108), (c) and (d)(1) (quoted whole through "authorized by appointment or by law");
- 306(a), 355(a)-(b) and 515(a);
- 30-1-104(1)(a.5) and (h.5), and 105.5(2).

The notice-to-quit fee is conditional on "other writ of process", as the VERIFIED Eagle, Lake and Summit rows have it. The "another adult from the start" course follows the Moffat and Summit lessons.

One gap: the course says "set it as late as the statute allows (14 days after the summons issues)". The returns row (and the VERIFIED Chaffee-lesson wording) says to choose the latest day in the 7-to-14-day window "that the court is open". Day 14 can fall on a Monday holiday or another closed day, so the two rows should say the same.

Replace:
> set it as late as the statute allows (14 days after the summons issues);
with:
> set it on the latest day in the 7-to-14-day window that the court is open (14 days after the summons issues, if the court is open that day);

### crt-co-clear-creek-sheriff-writ: OK

The Evictions page, the 2026 table and the 2021 PDF items match. These were read whole in the official text:
- 13-40-115(3) and 13-40-122 (whole);
- 30-1-104(1)(gg), (1.5) and (2), 106(1), 109 and 116(1);
- 38-20-102(3)(a) and 38-20-116 (whole).

What the row states rightly:
- The 30-day exceptions attach to the SSI, SSDI and Colorado Works 30 days only, not to (a.5)'s victim-survivor 30 days.
- The 2:30 p.m. eviction is in the daytime.
- 49 days.
- "Only Sheriff's Deputies" read with (1)(c) and (1.5).
- The immunity sentences.
- 122(4) is quoted whole.
- The $220 and "for each trip" measures (question 2), and the $50 cancellation and $50 an hour (question 3).

The lien text is complete in both the measurement and the course:
- the whole-house caution (assume the lien may not reach it; don't hold, sell or dispose; sue instead), pointing to edu-landlord-lien-co and the VERIFIED Routt lien row;
- the 102(3)(a) exempt list, verbatim;
- 116(1)'s thirty-day presumption and 116(2)'s steps: fifteen days, registered or certified mail with return receipt signed by the addressee only, one year's records, and one day's publication in the county or an adjoining one if unclaimed.

Pets follow 122(2.5)(a)(I)-(III) and (b). The course is safe under every reading.

### crt-co-clear-creek-sheriff-collection-fees: MINOR ((y)'s $100 cap isn't in the quoted piece)

The table lines match the image. These are stated rightly:
- 30-1-104(1)(f), (g), (i), (j), (k), (l), (m), (r), (s), (t), (x), (z), (ee) and (ff), and (2);
- 106(1), 109 and 116(1);
- 13-52-111 (quoted, "returnable ninety days" and the binding-on-delivery clause);
- C.R.C.P. 403 to 304(c).

(z)'s liability clause is quoted. Storage $20/day is at the right width (question 4). The course is safe.

The rule says that on personal property sales the commission is "5%, 6% or 7% by the sum bid, never more than $100 ((y))". The quoted (y) piece stops at "seven percent;". The cap ("in no case shall such commission exceed the sum of one hundred dollars") is in the statute but not in `quote`. The piece is extended to the paragraph's end.

In `quote`, replace:
> and on all sums bid over one thousand dollars, seven percent;
with:
> and on all sums bid over one thousand dollars, seven percent; but no fee shall be charged for an auctioneer or other person for making sales of personal property; and in no case shall such commission exceed the sum of one hundred dollars;

### crt-co-clear-creek-sheriff-guides-outdated: MINOR (the forward notice count doesn't name Columbus Day)

The PDF's items 1-3 and 5 match. These are stated rightly against the official text:
- 13-40-106(1)-(4) (read whole);
- 13-40-108(1)-(2) (two separate days; the victim-survivor steps; "older than fifteen", which fits "above the age of fifteen years");
- 13-40-104(1)(d) with its 3- and 5-day periods;
- 13-40-110(1)(a) and (d), 111(1) and 122(1)(a);
- 38-12-1303(1);
- C.R.C.P. 303.1(b) and 355(b).

The CARES Act and 38-12-1502 sentences and the cautious 30-day course are worded as in the VERIFIED Teller row, and 9058(c) and 2023 CO 24 ¶ 17 are found in the saved texts. The row doesn't touch the lien, rightly, since the PDF's notice items don't.

One gap. The course says: "if the last day falls on a weekend or legal holiday, treat the period as running through the next day that isn't". 2-4-108(2)'s "legal holiday" is 24-11-101's list, which doesn't name Columbus Day. C.R.C.P. 306(a)(2)'s list does: "the second Monday in October, observed as Columbus Day". Whether either governs a notice served before filing is for the courts. The cautious forward count waits past both lists, so a period ending on Columbus Day runs through Tuesday.

After the 2026-12-05 holidays fix, the VERIFIED crt-co-summit-sheriff-guides-outdated and crt-co-eagle-sheriff-guides-outdated name Columbus Day in this step; this row should too. The fix adds 306(a)(2)'s piece and its citation.

Replace:
> if the last day falls on a weekend or legal holiday, treat the period as running through the next day that isn't;
with:
> if the last day falls on a weekend or legal holiday (counting Columbus Day, the second Monday in October, a legal holiday under C.R.C.P. 306(a)(2), as one), treat the period as running through the next day that isn't;

In `quote`, replace:
> the period runs until the end of the next day which is not a Saturday, a Sunday, or a legal holiday. [...] The residential tenant receives
with:
> the period runs until the end of the next day which is not a Saturday, a Sunday, or a legal holiday. [...] the second Monday in October, observed as Columbus Day; [...] The residential tenant receives

In `citation`, replace:
> C.R.C.P. 303.1(b), 306(a)(1), 355(b)
with:
> C.R.C.P. 303.1(b), 306(a)(1)-(2), 355(b)

### crt-co-clear-creek-sc-not-published: MINOR (relies on the void site search)

The judge's title, 2024-6 (media-13828) and the table lines match. These are stated rightly:
- 13-6-410;
- 13-6-411.5(1)-(2) and 13-6-407(2)(b), each with "or for damage to property arising from a landlord-tenant relationship";
- Rules 504(a), 507, 511(b) (as the VERIFIED co-rule-511-b row words it) and 515(a);
- 30-1-104(1)(b.5).

Venue is stated as the statute words it, with the cautious course, the no-Colorado-county course and the moved-away sentence (lesson 6). Using Rule 511(b) rather than 13-6-501(5) here fits C.R.M. 8(b)(1)(C).

The site search (coordinator's finding). The rule's first sentence says a search "returned 'No results found.'". The search used the ignored `?keys=` parameter, so that is no evidence. "Not published" now rests on the pages read; none of them has a small claims page, handout or schedule. The course is unchanged: it already follows the court's notice of trial.

Replace:
> Clear Creek County publishes no small claims page, handout, schedule or division notice, and a Judicial Branch site search for 'Clear Creek small claims' returned 'No results found.'
with:
> The Clear Creek County page and the other court pages read (location, Judges and Staff, virtual courtrooms, collections, and the 5th JD order listing) publish no small claims page, handout, schedule or division notice.

In `quote`, replace:
> No results found. [...] County Court Judges
with:
> County Court Judges

In `citation`, replace:
> Judicial Branch site search; Clear Creek County page;
with:
> Clear Creek County page;

In `notes`, replace:
> search-clear-creek-small-claims.html (2026-12-05 UTC; every request 200, no bot page).
with:
> search-clear-creek-small-claims.html (2026-12-05 UTC; every request 200, no bot page). The two saved site searches (search-clear-creek-eviction.html, search-clear-creek-small-claims.html) used the parameter ?keys=, which the Judicial Branch site ignores (it shows 'No results found.' for any query; the working parameter is ?search_api_fulltext=), so they are no evidence either way and the row doesn't rely on them; 'not published' rests only on the pages read.

---

## Contact edits

Two edits, both in the small claims clerk row (line 233), for the coordinator's finding: its notes and source files rest on the void `?keys=` site search. Each old text occurs once in the whole contacts file.

In the `notes` of line 233, replace:
> A Judicial Branch site search for 'Clear Creek small claims' returned no results. 
with:
> No small claims page, handout or schedule is published on the court pages read. 

In the `source_file` of line 233, replace:
> courts/clear-creek/location-clear-creek.html ; courts/clear-creek/search-clear-creek-small-claims.html
with:
> courts/clear-creek/location-clear-creek.html

Otherwise, the six Clear Creek rows (lines 229-234 of `court-contacts-CO.csv`; the file has since gained Las Animas rows after them, which I didn't check) match `clear-creek/CONTACTS-PROPOSED.csv` (CSV quoting aside). I machine-checked every phone number, meeting code, email and time in them against the saved text:
- clerk and small claims clerk: 405 Argentine, P.O. Box 367, 303-569-0820, the hours, the email noted as not a filing address, fax 720-784-6179, Katrina Lovato 303-569-0821, and the payment routes with Collections 303-569-0824;
- self_help: 970-328-7036, Webex 2661 236 7715, password SRLC, Claudia Gallardo, interpreters 970-328-8563, and Laurie Mactavish 970-328-8566;
- courthouse (county court): Courtroom J, 925 749 277, 720-650-7664, and the interpretation line;
- sheriff_civil:
  - 405 Argentine Street and the Civil Division at P.O. Box 2000;
  - 303-679-2376 (front desk; the Evictions page and the 2021 PDF) and 303-679-2453 (Civil Process Information);
  - Monday-Thursday 7:30-4:00 "excluding holidays";
  - the fee figures;
  - dispatch 303-980-7300 and records 720-608-9341 (the Contact box on every sheriff page);
- 5th JD courthouse: Judge Cheroutes, Courtroom C 51*22663860, and the three phone numbers.

Lead, not an edit (outside these rows): the Eagle-unit 5th JD clerk and courthouse rows (lines 190 and 192) still call the Clear Creek and Summit courthouses later units; both are now drafted (Clear Creek's 5th JD courthouse row is line 234).

---

## Spot-check

Five high-stakes rules, read against the official text:
1. **C.R.S. 30-1-104(1)(gg), (2) and 30-1-106(1).**
   - Writs: actual expenses "not to exceed two hundred dollars", more only if the work "exceeds two hours in duration", and only after "a detailed accounting".
   - Transportation "only be charged once per location for each service or execution".
   - "Actual expenses" exclude mileage.
   - No "greater sum".

   The writ row matches, with both readings of the $200 limit.
2. **30-1-104(1)(a.5), (b.5), (h.5)(II), (y) and 30-1-105.5(1)-(2).**
   - $35 for "a summons or other writ of process" on each party served; $20 for a return not served.
   - A single zone fee "regardless of the number of attempts ... during a sheriff's operational period", set by resolution and posted.
   - In a zone county, papers served together draw "the single zone- or zip code-based mileage fee for the first process and an additional ten dollars for each subsequent process".
   - (y): 5%, 6%, 7%, "in no case ... exceed the sum of one hundred dollars".

   The fee, eviction-service and collection rows match, subject to the fixes above.
3. **13-40-122(1)(a)-(c), (a.5), (2.5) and (4).**
   - 48 hours to issue.
   - Daytime execution, not until ten days after judgment.
   - Thirty days for SSI, SSDI or Colorado Works, with the substantial-violation and small-landlord exceptions attached only there.
   - Thirty days for a documented victim-survivor, with the plaintiff's statement in the writ request.
   - The pet steps.
   - Storage costs recovered under "any lien rights" or on release after payment.

   The writ row matches.
4. **38-20-102(3)(a) and 38-20-116(1)-(2).**
   - The lien of one "who rents furnished or unfurnished rooms or apartments for the housekeeping purposes of the person's tenants".
   - The exempt list, with pet animals and cooking utensils.
   - Abandonment after thirty days.
   - Fifteen days' notice by registered or certified mail, signed by the addressee only; records kept a year; one day's publication if unclaimed.

   The writ row matches.
5. **C.R.C.P. 306(a)(1)-(2), C.R.S. 24-11-101(1)-(2), 13-6-501(5) and C.R.M. 8(b).**
   - The backward count before an event.
   - Rule 306's list with Columbus Day and court-closed days; 24-11-101's list with Cabrini Day and Juneteenth; the Sunday-to-Monday shift; process may issue and be served on a holiday or Sunday.
   - A county court magistrate needs every party's waiver on the record; C.R.M. 8(b)(2) requires consent for trials, default hearings and Rule 355 judgments.

   The returns and guides rows match once fixed.
