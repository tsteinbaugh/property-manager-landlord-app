# Independent check, round 3 (final): Clear Creek County Court, its Small Claims Division, and the Clear Creek County Sheriff

Staging file: `legal-tracker/research/staging/court-clear-creek.csv` (11 rows, all NEEDS_REVIEW, with round 1's and round 2's fixes applied). I checked it on 2026-12-05 from disk only. I fetched nothing, ran no backend tests, didn't use git and edited nothing but this report. I didn't draft the rows or do rounds 1 or 2. I read every row in full, including `quote`, `citation` and `notes`.

**Counts: 11 checked. OK 6, MINOR 5, SERIOUS 0** (9 edits in staging; 1 contact edit).

Round 2's fixes all hold. None of them added an error:
- **The money-case date (returns row).** "choose a day the court is open, no more than 63 days after the summons issues and far enough out to leave time to serve, and serve at least 14 days before it, counted back the same way". Read against crcp-312.txt (a): "the appearance date shall not be more than 63 days from the date of the issuance of the summons and the summons must have been served at least 14 days before the appearance date".
  - An open day inside 63 days is safe under every reading of 306(a), including a reading that would carry a 63rd day on a holiday forward.
  - The words match the VERIFIED crt-co-chaffee-returns course in substance.
- **The (h.5)(II) quote (eviction-service row).** The two sentences ("The zone- or zip code-based mileage fee structure shall establish a single mileage fee ..." and "The applicable single mileage fee ... during a sheriff's operational period.") are found whole and in order in 30-1-104 (2026 text, annotations cut). They sit between the (a.5) piece and the 105.5(2) piece, which is the statute's order. Item (6)'s co-tenant sentence now rests on them.
- **Mailing the return (eviction-service row).** "by mail early enough to arrive before it, or by E-Filing for Non-Attorneys where crt-co-clear-creek-clerk-filing allows it" agrees with the clerk row: later papers may be e-filed, but not with a fee waiver. The return is a paper in an open case, so mailing it doesn't meet the 13-40-112(2) problem that a mailed new complaint does (below).
- **The closed-day clause (guides row).** The new piece "and any other day except Saturday or Sunday when the court is closed." is in crcp-306.txt (a)(2). The course's "any other weekday the court is closed" is the same set of days. Counting forward past such a day only lengthens the wait, so it is safe under both the 2-4-108 reading and the Rule 306 reading.
- **The small claims backward count.**
  - 306(a)(1)'s last-day and next-day sentences, Columbus Day and the closed-day clause are quoted, and 306(a) is cited.
  - The pointer to the returns row's count is right for Rule 504(a)'s "at least fifteen days prior to the trial date", a period measured before an event.
  - The trial date is set by the court, so no landlord-chosen-date squeeze arises.
- **The pages-read citations.** The returns and small claims rows now cite the county, location, Judges and Staff, virtual courtrooms and collections pages, and the order listing. That matches the six pages "not published" rests on. I grepped all six (text and link lists) for "small claim", "evict", "return", "mediat", "docket" and "civil". The only hits are the banner biography's "civil" and "returned to private practice", so "not published" holds on the pages read.
- **The return dates and the squeeze (my own script).** I took every weekday issue date from 2026-12-01 to 2027-12-31, chose the latest open day in the 7-to-14-day window and counted 7 days back. The holidays were 306(a)(2)'s list, 24-11-101(1)'s list and the Sunday-to-Monday shift. The service window is never under 4 days (the closest case: issued Monday, January 4, 2027, return Friday, January 15, serve by Friday, January 8). That matches round 2.

**New eviction filed at the counter (the mail-filing targeted fix).** Two places still let a new eviction be mailed, and one more is unclear:
- `crt-co-clear-creek-clerk-filing`'s course: "bring a new eviction, money or small claims complaint ... to the clerk's counter ..., or mail it to P.O. Box 367 early enough to arrive before any deadline". This is the pre-fix wording that `check-mail-filing-2026-12-05.md` corrected in the VERIFIED Summit, Eagle, Lake and other clerk rows.
- Contact line 229's how_to_file: "At the clerk's counter or by mail to P.O. Box 367 (new eviction, money and small claims cases, ...)".
- `crt-co-clear-creek-sheriff-eviction-service` says only "file the complaint at the Clear Creek County Courthouse", which a reader could take as mailing it there.

The fixes below use the targeted fix's wording and placement, and add 13-40-112(2)'s sentence to the clerk row's quote and citation. The grading is MINOR, as in the targeted fix: no row misstates the law, but a landlord who mails a new eviction can't know the filing day that the 13-40-112(2) mailing runs from. Smaller points:
- The guides row's notes still say "filing by mail is also open". That is corrected too.
- The clerk row's fee-waiver sentence ("file at the counter or by mail") is limited to later papers, as Las Animas round 2 did, so it can't be read as allowing a new eviction by mail.

What I did:
- **Quotes.** I wrote my own scripts (`python3 -I`, paths as arguments, in `/tmp/claude-1000/s/955936699601/scratchpad/chk-clear-creek-r3/`), without the drafter's builder or earlier rounds' scripts.
  - Normalization: NFKC, curly quotes and dashes folded, soft hyphens, zero-width spaces, BOMs and no-break spaces handled, whitespace collapsed. Each source is tried three ways: a lowercase hyphen at a line break joined, the hyphen kept and the line joined, and as is.
  - HTML through my own parser (script and style skipped); PDFs through my own `pdftotext` runs, plain and `-layout`; the Word resource list through my own reader of `word/document.xml`.
  - Sources:
    - every Clear Creek HTML, PDF, DOCX, `txt/` and `ocr/` file;
    - the Eagle unit's media-21444, -21445, -13828 and -5609 (PDF and text) and its copy of the statewide E-Filing for Non-Attorneys page;
    - `federal/*.htm` and the 2023 CO 24 PDF;
    - every `rules/lexis/*.txt`, cut at its first "Annotations" line;
    - C.R.S. titles 2, 13, 24, 30 and 38, split into sections at their headings (one or more spaces after the section number), page headers dropped, each ANNOTATION block cut to the next section heading.
  - **All 253 pieces are found.** Each statute piece maps to a section its row cites.
  - **Quoted spans inside `rule`.** I checked 112 single-quoted spans against the sources, and all are found. I also checked each span against its own row's `quote`, which no earlier round did. Two spans aren't in their row's quote:
    - the service-fees row's 'Except as provided in subsection (2)' (105.5(1)'s opening words, cut from the quoted piece);
    - the guides row's 'eviction information (PDF)' (the Evictions page's link text, which the row's quote doesn't include).

    Fixes below.
  - **Planted tests: 33, all passed.** There were 22 near misses, 6 positive controls and 5 annotation-only pieces. None is taken from the drafter's or the earlier rounds' lists. The near misses:
    - 13-40-112(2) with "second business day", and with "the day on which the summons is issued";
    - 105.5(1) "Except as provided in subsection (3)";
    - (h.5)(II) "for each paper served", and "during a sheriff's business day";
    - Rule 312(a) with 60 days, and with 21 days;
    - Rule 306(a)(2) with "Indigenous Peoples' Day", and with "any other day including Saturday or Sunday";
    - Rule 306(a)(1) "forward" for both directions;
    - Rule 504(a) "fourteen days";
    - the virtual page with "in person";
    - the Evictions page's link sentence with "Gilpin County";
    - 24-11-101(1) "appointed" without "or recommended";
    - the staff meeting on the fourth Thursday;
    - fax (720) 784-6197;
    - "you can E-File" with a fee waiver, and "An Eviction case can be started in CCE";
    - 13-40-110(3.5) "may disclose";
    - a Zone 6 summons at 86.65;
    - a 3.7% card fee;
    - evictions at 1:30 p.m.

    The positive controls were 13-40-112(2)'s mailing sentence, 105.5(1) whole, the Evictions page's link sentence, 24-11-101(1)'s "appointed or recommended" clause, 306(a)(2)'s closed-day clause and (h.5)(II)'s second sentence. The annotation-only pieces were two from title 13's annotation to 13-40-112 ("Landlord properly can take possession", "of abandoned apartment without resort to"), two from title 30 ("Fees enter fund from which treasurer is", "an official can demand only such fees or") and Rule 306's comment ("time computation in most situations is intended to incorporate the Rule of Seven"). Each was confirmed present in the uncut file first.
- **Pointers.** Every crt-/co-/edu- id in `rule`, `quote`, `citation` and `notes` exists: in `court-rules-CO.csv` (each one VERIFIED), in this staging file, or in `lease-clauses.csv` (edu-landlord-lien-co). No staging id is already merged. Each notes field has "Drafted 2026-12-05; no independent check yet." and the round 1 and round 2 lines once each.
- **The fixes below were applied to a scratch copy** (`fixed/court-clear-creek.csv` in my folder). Every old text occurs exactly once in its field and once in the whole row. All 255 pieces of the fixed copy are found: the 253, plus 13-40-112(2)'s sentence in the clerk row and the Evictions page's link sentence in the guides row (the 105.5(1) piece is lengthened, not added). Every rule span is then in its own row's quote.

---

## FINDINGS

### crt-co-clear-creek-clerk-filing: MINOR (the course lets a new eviction be mailed to P.O. Box 367; the fee-waiver sentence can be read the same way)

Everything else I checked against the saved text holds:
- the address, phones, fax, hours and closings;
- the payment routes;
- the e-filing lines;
- 13-40-113.5(1)(b), (e).

The course still says a new eviction may be mailed, which the mail-filing targeted fix removed from every VERIFIED clerk row. A landlord who mails the complaint doesn't know its filing day. So the landlord can't be sure of mailing the summons and complaint by the next business day after filing, as 13-40-112(2) requires. E-filing can't start an eviction ("An Eviction case cannot be started in CCE."). The fix is the targeted fix's wording, with this row's P.O. Box. It also limits the closing fee-waiver sentence to later papers, so it can't be read as offering mail for a new eviction.

Replace:
> , or mail it to P.O. Box 367 early enough to arrive before any deadline;
with:
> ; file a new eviction at the counter, so you know the day it is filed, since you must mail the summons and complaint to the tenant by the next business day after filing (C.R.S. 13-40-112(2)); a money or small claims complaint may instead be mailed to P.O. Box 367 early enough to arrive before any deadline;

Replace:
> and with a fee waiver, which the statewide page says bars e-filing, file at the counter or by mail.
with:
> and with a fee waiver, which the statewide page says bars e-filing, file later papers at the counter or by mail.

In `quote`, replace:
> [...] A pro se defendant may file an answer electronically
with:
> [...] In addition, the plaintiff shall mail, no later than the next business day following the day on which the plaintiff files the complaint, a copy of the summons, or, in the event that an alias summons is issued, a copy of the alias summons, and a copy of the complaint to the defendant at the premises by postage prepaid, first-class mail. [...] A pro se defendant may file an answer electronically

In `citation`, replace:
> Non-Attorneys page; C.R.S. 13-40-113.5
with:
> Non-Attorneys page; C.R.S. 13-40-112(2), 13-40-113.5

### crt-co-clear-creek-returns-not-published: MINOR (the holiday list says "appoints" where 24-11-101(1) says "appointed or recommended")

Round 2's money-case date holds (above), as do the citations and the eviction course. These are stated rightly:
- 13-6-501(5);
- 13-40-110(3.5), 111(1), 112(1)-(3), 113(4)(a) and 115(1);
- C.R.C.P. 303.1(b), 304(b)(2) and (c), 306(a)(1)-(2), 312(a) and 355(a)-(b).

One gap. The rule's list of legal holidays for the backward count ends "any day the governor or the President appoints as a day of fasting, prayer or thanksgiving". 24-11-101(1), quoted in the row, says "any day appointed or recommended by the governor of this state or the president of the United States". A day only recommended would be missing from the count, so service on it could be late. It is rare, but the count should take in every holiday. The VERIFIED crt-co-chaffee-returns says "appoints or recommends" (Chaffee round 2). The quote already has the words.

Replace:
> any day the governor or the President appoints as a day of fasting, prayer or thanksgiving
with:
> any day the governor or the President appoints or recommends as a day of fasting, prayer or thanksgiving

### crt-co-clear-creek-remote: OK

These match the saved pages and the 2022 order (Eagle OCR):
- the prior-approval and livestream sentences;
- Courtroom J, 925 749 277, 720-650-7664, and the interpretation line;
- the Webex sentence.

13-40-113.5(1)(a) and (2), 113(4)(c) and Rule 343(i) are stated rightly, and the statute controls in residential county court evictions. The course is safe under every reading. Its "ask the court in writing" for other cases follows the page's own prior-approval rule. It doesn't send the landlord to the clerk with questions.

### crt-co-clear-creek-self-help: OK

These match the county page, Judges and Staff page and resource list:
- the coordinator's number and email;
- Friday 11-1 Webex 2661 236 7715, SRLC;
- Claudia Gallardo;
- Colorado Legal Services;
- the County Housing Authority;
- interpreters "at least one week prior".

The housing step is hedged.

### crt-co-clear-creek-mediation-not-published: OK

The listing and county page have no mediation order (grepped). 13-40-110(1)(a)(I)-(III) and (d) are stated with every exception. The course is safe.

### crt-co-clear-creek-sheriff-service-fees: MINOR (the rule quotes 105.5(1)'s "Except as provided in subsection (2)", which the quote cuts off)

These are stated rightly against the official text:
- the figures;
- the zones;
- (a.5), (b.5), (h.5)(I)-(II), (2);
- 105.5(1)-(2), 106(1), 108, 109, 116(1) and 30-10-515.

Both readings of (h.5)(II) are kept in the measurement, the co-tenant parenthetical and the fee-bill step. One gap. The rule says "(1)'s rule ... applies only 'Except as provided in subsection (2)'", but the quoted 105.5(1) piece begins at "when any sheriff serves". The fix lengthens the piece to the subsection's opening words, which are in 30-1-105.5(1) as printed.

In `quote`, replace:
> [...] when any sheriff serves two or more papers on the same person, or serves papers on different persons at the same time and place in the same action, the sheriff shall charge the highest
with:
> [...] Except as provided in subsection (2) of this section, when any sheriff serves two or more papers on the same person, or serves papers on different persons at the same time and place in the same action, the sheriff shall charge the highest

### crt-co-clear-creek-sheriff-eviction-service: MINOR (the course says to file the complaint "at the Clear Creek County Courthouse" without saying at the counter)

Round 2's (h.5)(II) quote and mail-arrival wording hold (above). These are stated rightly:
- the Evictions page and the PDF's item 4;
- 13-40-110(3.5), 111(1), 112(1)-(3), 115(1)-(2) and 123;
- C.R.C.P. 304(b)(2), (c) and (d)(1), 306(a), 355(a)-(b) and 515(a);
- (a.5), (h.5) and 105.5(2).

The return-date course agrees with the returns row, and the squeeze check holds (above).

One gap. The course begins "file the complaint at the Clear Creek County Courthouse (crt-co-clear-creek-clerk-filing)". It then has the landlord mail the summons and complaint "by the next business day after filing". This is the row a landlord follows to start the case. As worded, it doesn't rule out mailing the complaint to the courthouse, which would leave the filing day unknown. The fix says counter, as the mail-filing targeted fix requires. The 13-40-112(2) sentence is already quoted in this row.

Replace:
> file the complaint at the Clear Creek County Courthouse (crt-co-clear-creek-clerk-filing);
with:
> file the complaint at the clerk's counter at the Clear Creek County Courthouse, not by mail, so you know the day it is filed for the next-business-day mailing below (crt-co-clear-creek-clerk-filing);

### crt-co-clear-creek-sheriff-writ: OK

I read the row whole against 13-40-115(3), 13-40-122 (whole), 30-1-104(1)(gg), (1.5), (2), 30-1-106(1), 109, 116(1), 38-20-102(3)(a) and 38-20-116(1)-(2). What it states rightly:
- the 10- and 30-day waits with their exceptions;
- the 49 days;
- (gg) both ways, with the $220 and "for each trip";
- the $50 cancellation fee, left to the courts;
- 122(2), (2.5), (3) and (4) (the last quoted whole);
- the whole-house lien caution, the exempt list and the 38-20-116 steps.

The course is safe under every reading.

### crt-co-clear-creek-sheriff-collection-fees: OK

These are stated rightly:
- (f), (g), (i), (j), (k), (l), (m), (r), (s), (t), (x), (y), (z), (ee) and (ff), with the (x), (y) and (z) caps;
- (2), 106(1), 109 and 116(1);
- 13-52-111;
- C.R.C.P. 403 to 304(c).

Storage is at the right width. The course is safe.

### crt-co-clear-creek-sheriff-guides-outdated: MINOR (the rule quotes the Evictions page's 'eviction information (PDF)', which isn't in the quote; the notes still say a new eviction may be mailed)

Round 2's closed-day clause holds (above). These are stated rightly:
- 13-40-104(1)(d), 106(1)-(4), 108(1)-(2), 110(1)(a), (d), 111(1) and 122(1)(a);
- 38-12-1303(1) and 1502(1);
- 2-4-108(1)-(2);
- C.R.C.P. 303.1(b), 306(a)(1)-(2) and 355(b);
- 9058(c) and 2023 CO 24.

Two gaps:
1. The rule's first sentence quotes the Evictions page's link text, 'eviction information (PDF)', and the citation names the Evictions page, but no piece of that page is in `quote`. The fix adds the page's link sentence, which the eviction-service row already quotes.
2. The notes say of the PDF's item (3): "filing by mail is also open (crt-co-clear-creek-clerk-filing)". After the clerk row's fix, a new eviction is filed at the counter. This is a content note, not a record of the round.

In `quote`, replace:
> The following is not intended nor should it be construed as legal advice,
with:
> general guidelines as to the Clear Creek County Sheriff's Office eviction information (PDF) for serving and executing evictions within Clear Creek County. [...] The following is not intended nor should it be construed as legal advice,

In `notes`, replace:
> filing by mail is also open (crt-co-clear-creek-clerk-filing)
with:
> a new eviction is filed at the counter, and only a money or small claims complaint may be mailed (crt-co-clear-creek-clerk-filing)

### crt-co-clear-creek-sc-not-published: OK

Round 2's backward count, virtual-page quote and citations hold (above). These are stated rightly:
- 13-6-407(2)(b), 410 and 411.5(1)-(2), with the damage-to-property words;
- Rules 306(a), 504(a), 507, 511(b) and 515(a);
- (b.5);
- 2024-6.

Venue and the moved-away sentence follow lesson 6. Mailing a small claims complaint to P.O. Box 367 is outside the mail-filing fix, which covers only a new eviction.

---

## Contact edits

I checked the six Clear Creek rows (lines 229-234 of `court-contacts-CO.csv`) whole. Every phone number, meeting code, email and dollar figure in them is found in the saved text. One edit, on line 229 (Clear Creek County Court, clerk). Its how_to_file offers mail for a new eviction, against the mail-filing targeted fix. Las Animas round 2 took mail out of its clerk contacts entirely, because no page there publishes a mailing address for filing. Here the location page does list "Mailing: P.O. Box 367", so mail stays for money and small claims cases, worded as the Las Animas County Court clerk contact (line 238) is. The old text occurs once in the whole file.

Replace:
> At the clerk's counter or by mail to P.O. Box 367 (new eviction, money and small claims cases, with the fee or a fee waiver request);
with:
> New eviction, money and small claims cases (with the fee or a fee waiver request) at the clerk's counter, and money and small claims cases also by mail to P.O. Box 367 (a new eviction at the counter, so the filing day is known for the next-business-day mailing, C.R.S. 13-40-112(2); crt-co-clear-creek-clerk-filing);

The other five need no edits:
- **Line 230, self-help.** No mail filing.
- **Line 231, the county courthouse.** Its how_to_file is empty.
- **Line 232, sheriff civil.** Its "by mail" is for service requests to the sheriff, not court filings.
- **Line 233, small claims clerk.** Mail is for small claims only.
- **Line 234, the 5th JD courthouse.** Its how_to_file is empty.

Leads, not edits (outside these rows):
- The VERIFIED clerk-filing rows fixed by the mail-filing targeted fix, Summit's for one, still end "and with a fee waiver, which the statewide page says bars e-filing, file at the counter or by mail". Read after "file a new eviction at the counter", it may be harmless, but "file later papers" would remove the doubt, as here and in Las Animas.
- Earlier units' service-fees rows that quote 105.5(1) from "when any sheriff" but state "Except as provided in subsection (2)" in `rule` may have the same gap as this unit's. The earlier rounds' checkers matched rule spans against sources, not against the row's own quote.

---

## Spot-check

Five high-stakes rules, read against the official text:
1. **C.R.S. 13-40-112(2)-(4).** Posting comes only after a qualified person's diligent effort at personal service, and "In addition, the plaintiff shall mail, no later than the next business day following the day on which the plaintiff files the complaint, a copy of the summons ... and a copy of the complaint to the defendant at the premises by postage prepaid, first-class mail". Service is due at least seven days before the appearance day, and "business days" exclude Saturdays, Sundays and legal holidays. The returns and eviction-service rows match, and with the fix so does the clerk row.
2. **C.R.S. 30-1-105.5(1)-(2).** (1) begins "Except as provided in subsection (2) of this section" and charges "the highest individual fee allowable ... for the first process and an additional ten dollars for each subsequent process served". In a zone county, (2) charges "the single zone- or zip code-based mileage fee for the first process and an additional ten dollars for each subsequent process served". The service-fees and eviction-service rows match.
3. **C.R.S. 24-11-101(1)-(2).** The list ends "any day appointed or recommended by the governor of this state or the president of the United States as a day of fasting or prayer or thanksgiving". A Sunday holiday moves to the Monday, and process may be issued and served on these days. The returns row matches with the fix.
4. **C.R.C.P. 306(a)(1)-(2).** The day of the event is excluded and every day counted. The "next day" runs "backward when measured before an event". "Legal holiday" includes "the second Monday in October, observed as Columbus Day" and "any other day except Saturday or Sunday when the court is closed". The returns, guides and small claims rows match.
5. **C.R.C.P. 312(a) and 504(a).** For 312(a): the appearance date is "not ... more than 63 days from the date of the issuance of the summons", with service "at least 14 days before the appearance date". For 504(a): the small claims papers are "served at least fifteen days prior to the trial date". The returns and small claims rows match.
