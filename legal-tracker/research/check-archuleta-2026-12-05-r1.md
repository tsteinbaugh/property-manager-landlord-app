# Independent check, round 1: Archuleta County Court and its Small Claims Division

Staging file: `legal-tracker/research/staging/court-archuleta.csv` (10 rows, all NEEDS_REVIEW): 9 rows for Archuleta County Court (two of them statute-only sheriff rows) and 1 for its Small Claims Division. No district rows: the `crt-co-6jd-*` rows are VERIFIED from the La Plata unit. I also checked the 5 proposed contacts in `~/court-corpus-build/CO/courts/archuleta/CONTACTS-PROPOSED.csv`. I checked it on 2026-12-05 from disk only. I fetched nothing, ran no backend tests, didn't use git and edited nothing but this report. I didn't draft the rows. I read every row whole (`rule`, `quote`, `citation`, `notes`) and the drafter's "Archuleta: drafting (2026-12-05)" section of `decision-log-CO.md`.

**Counts: 10 checked. OK 7, MINOR 3, SERIOUS 0** (7 staging edits; 0 contact edits).

The three findings:
- **2016-9: the signing judge's name is an OCR misreading.** The row's `rule` and `quote` give "Gregory G Lynton". Page 2 of the scan prints "Gregory G. Lyman, Chief Judge" under the signature, and the La Plata unit's born-digital `media-187.txt` (2009-1) prints "Gregory G. Lyman". The quote check matched the OCR text, so it couldn't catch this. The same page reads "Done this 15th day of April, 2016", which agrees with the listing. A smaller point: the order has the clerk scan and upload "certain" paper-filed documents, and the rule drops "certain".
- **Clerk filing: the same word.** The rule says the clerk "scans paper filings"; 2016-9 says "certain". There's also a wrong path in notes (the Douglas copy of the e-filing page is in `douglas/`, not `eagle/`; the two are byte-identical).
- **Mediation (question 5): the providers parenthetical.** The course is the VERIFIED Grand course with "(the 6th Judicial District's approved providers are on its Mediation & Parenting Classes page)" added. A landlord could read that as a way to book the mandatory mediation with a listed provider directly. C.R.S. 13-40-110(1)(c) has the Office of Dispute Resolution schedule it when the landlord asks, and the page doesn't say which kinds of case the providers take. The fix keeps the pointer and keeps the request with the Office.

What I did:
- **Quotes.** I used my own scripts (`python3 -I`, paths as arguments, in `/tmp/claude-1000/s/688424418302/scratchpad/chk/`), not the drafter's.
  - **Normalization:** NFKC; curly quotes and dashes folded; soft hyphens, zero-width spaces, BOMs, no-break spaces and form feeds handled; whitespace collapsed. Each quote was split on `[...]`, and each piece was tried three ways: as is, with a hyphen at a line break joined, and with that hyphen kept ("victim-survivor").
  - **Sources:**
    - the Archuleta `txt/` pages (the two search pages left out), including `media-118.ocr.txt`;
    - `grand/txt/holidays.txt`, `search-redo/txt/doc-06-overview-2026-01.txt`, `eagle/txt/e-filing-non-attorneys.txt` (byte-identical to the Douglas copy) and `la-plata/txt/media-188.ocr.txt`;
    - every `rules/lexis/` file, cut at the "Annotations" line;
    - C.R.S. 2026 titles 13, 24, 30 and 38 (`~/local-corpus-build/CO/_state/statutes/`), with page headers removed and every ANNOTATION block cut to the next section, article or part heading.
  - **All 222 pieces found, 0 missing.** Each is in the source its citation names:
    - page pieces in their Archuleta pages (the listing pieces in `cjo-list-p0` to `p2`, the payment lines in `collections-d06`, the providers in `mediation-parenting`);
    - 2016-9's pieces in its OCR text;
    - 2005-8's in La Plata's OCR;
    - the overview's in the search-redo copy;
    - statutes in their titles;
    - rules in `crcp-*` and `small-claims-5xx`.
    - Two pieces match only with the line-break hyphen kept ("victim-survivor" in 13-40-110(3.5) and 122(1)(a.5)). They're right as quoted.
  - **2016-9 against its page images.** I read `ocr/media-118/p-1.png` and `p-2.png` at full size, line by line, for every quoted piece. Each piece is right except the signer's name (above).
    - The title's number is a handwritten "9".
    - The quote's "and the Clerk of Court [...] scan and upload" elides one word, "shall", which the OCR reads as "shail". That is honest as it stands.
  - **Planted negatives: 27 near misses, all caught**, at least one in every row:
    - 5:00 p.m. hours; ext 2 for phone payments; cash "accepted" by mail; parties "who are represented" filing on paper; the paperwork "retained"; Order 2016-4;
    - MLK Day on January 25; Juneteenth observed June 19, 2027; 24-11-110 at "a different time and place"; five days in 13-40-111(1);
    - "full-time" county judges; Division 2 for Judge Edwards; virtual appearance allowed "without" approval; a transposed Courtroom 1 code;
    - a transposed self-help phone; a transposed mediator phone; a made-up 2024-3 order; forty-five dollars in (a.5); forty-five days in 13-40-115(3); three hundred dollars in (gg);
    - cooking utensils dropped from 38-20-102(3)(a); recordings copies "allowed upon request"; a "full-time" student in 13-6-411.5(1); ten days in Rule 504(a);
    - "Gregory G. Lyman, Chief Judge" (not in the OCR text, as expected).
  - **Every unaltered piece was found first (positive controls).** Two pieces that are only in annotations (title 13's "An actual appearance always cures a", title 30's "This section is penal and must be") are in the raw files and not found after the cut.
  - **Inside `rule`:** every passage in single quotes is in its row's own quote (machine-checked).
  - **With my edits applied to a scratch copy:** every old text occurs once in its field and once in the file, and the edits apply in order. Every quote piece is still found except the new "Gregory G. Lyman, Chief Judge", which I checked against page 2's image. The applier should expect that one miss and not "fix" it back to the OCR.
- **Pointers.** All 105 mentions of `crt-`, `co-` and `edu-` ids in `rule`, `notes`, `citation` and `lease_row` resolve to `court-rules-CO.csv`, the staging file or `lease-clauses.csv` (machine-checked; "co-tenant", "co-tenants" and "co-sponsored" excluded).
- **Word diffs against the VERIFIED rows the drafter adapted** (`difflib`, by word):
  - **both sheriff rows (against Grand):** only the court names, the pointers and the first sentence (no 6th JD order on service in place of Grand's 19-03 sentence) change;
  - **mediation (against Grand):** the 6th JD listing (21 orders), the providers clause and the course's providers parenthetical;
  - **returns (against Clear Creek):** the Archuleta judge facts and the overview's part-time sentence (instead of Clear Creek's magistrate and 5th JD reassignment sentences), the shared Grand holiday sentence with the December 24, 2026 closure, and the clerk-issued summons step;
  - **remote (against Grand):** the county page's Highlights sentence, the three courtrooms and codes, and the phone number;
  - **small claims (against Rio Grande):** the Archuleta facts, 2005-8 in place of the 12th JD orders, the shared counting sentence, and "citing 13-6-410";
  - **clerk filing (against Las Animas):** the Archuleta facts, the 2016-9 paper-filing sentence and the copy-keeping step;
  - **closures (against Montezuma):** the Archuleta closure list, the 2027 statewide closures, and the worked next days.
- **Calendar** (`date` weekdays recomputed for every date stated):
  - December 23, 2026 (Wednesday), 24 (Thursday), 25 (Friday), 28 (Monday) and 31 (Thursday);
  - January 1 (Friday), 4 (Monday), 15 (Friday), 18 (Monday, the third Monday) and 19 (Tuesday), 2027;
  - June 18, December 24 and December 31, 2027 (Fridays).
  - The 2027 statewide list on `holidays.txt` matches the three Friday closures.
- **Listing compared with La Plata's** (both saved listings, by title, date and county tag):
  - both have 21 items;
  - Archuleta's lacks "12162010" (tagged La Plata only) and adds 2016-9 (04/15/2016, tagged "Archuleta County" only);
  - every other item is tagged for all three counties.
- **Read whole or in the part a row states:**
  - C.R.S. 13-40-110 (whole), 13-40-113.5 (whole), 13-6-410, 24-11-110;
  - C.R.C.P. 305.5 (whole, for question 1);
  - the 6th JD overview (whole);
  - 2016-9 (both page images);
  - the Archuleta county, location, Judges and Staff, virtual courtrooms, Collections D06, Mediation & Parenting Classes and order listing pages;
  - the VERIFIED `crt-co-6jd-which-orders-govern`, `crt-co-6jd-ao-2005-8-recordings`, `crt-co-la-plata-self-help` and the Grand, Clear Creek, Rio Grande, Las Animas and Montezuma rows named above;
  - `check-grand-2026-12-05-r1.md`.

## Answers to the drafter's questions

1. **2016-9:**
   - **The quotes against the page images:** all right except the signer, "Gregory G. Lyman, Chief Judge", not "Gregory G Lynton" (fix below).
   - **A court row is right.** The listing tags it for Archuleta only, while every other order on the listing is tagged for all three counties. The row says the caption names all three counties, and "whether it governs in La Plata and San Juan Counties isn't settled by the listings" is a fair statement.
   - **The conflict is rightly limited.**
     - 13-40-113.5(1) opens "For a residential action filed in county court pursuant to this article 40", so (1)(b) and (e) reach only a residential county court eviction.
     - Outside that, the statewide page offers non-attorney e-filing only in DR and eviction cases. So paper filing in money and small claims cases fits the order.
     - C.R.C.P. 305.5(c)(2) ("Where the system and necessary equipment are in place to permit it, pro se parties ... may register") and 305.5(o) (a chief judge "may exclude pro se parties from mandatory E-Filing requirements") also fit the order, though the row doesn't rely on them.
     - Paper filing is always open under the order, so every course in the row is safe.
2. **Returns:**
   - **The clerk-issued summons is a fair course.** For a landlord without an attorney it isn't really a choice: C.R.C.P. 303.1(b) lets only "the clerk or an attorney of record" issue a summons, and "All process shall be issued by the clerk except as otherwise provided" (quoted in the row).
   - **It sits well beside "where the return date is yours to fill in".** The row also says to use the return date the summons as issued and the court's papers set, which keeps the course safe whoever fills in the date.
   - **The judge facts check out.** The 6th JD overview's district magistrate "handles ... miscellaneous county court cases"; the row doesn't name a magistrate but says who hears a case is set by the court's papers, which covers it. The small claims row keeps the Rule 511(b) objection step.
3. **Closures:** the forward and backward next days are all right:
   - December 24-25, 2026: Monday, December 28 / Wednesday, December 23;
   - January 1, 2027: Monday, January 4 / Thursday, December 31, 2026 (no December 31, 2026 closure is listed);
   - January 18, 2027: Tuesday, January 19 / Friday, January 15.

   Treating Christmas Eve as a closed day rather than a 24-11-101 holiday is right:
   - 24-11-101(1)'s list has no December 24;
   - Rule 306(a)(2)'s "any other day except Saturday or Sunday when the court is closed" and 24-11-110's "any day when the public office concerned is closed" reach it.
4. **Mail filing to the street address:** right. The Collections page says to mail payments "to the courthouse at the mailing address shown below", and for Archuleta the only address shown is 109 Harman Park Drive. It's the same course as the VERIFIED Las Animas and Rio Grande rows. A new eviction stays at the counter (13-40-112(2)), and "early enough to arrive before any deadline" keeps it safe. 2016-9's paper-format line is met by a mailed paper filing.
5. **Naming the 6th JD's approved ODR providers:** naming them is fine, but the parenthetical should keep the request with the Office of Dispute Resolution (fix below).

## FINDINGS

### crt-co-archuleta-clerk-filing: MINOR (2016-9's "certain" dropped; a wrong path in notes)

**These all match their pages (machine grep):**
- the address and the Justice Center move (county and location pages);
- the phone and Clerk of Court and Jury Commissioner Cheryl Mulbery;
- the three hour statements;
- the "If questions arise concerning court operations" sentence;
- the payment lines (window types, ext 1, mail by check or money order, online, the $25 payment-plan fee for fines and fees);
- the three statewide e-filing lines;
- 13-40-112(2) and 113.5(1)(b), (e).

**The course follows the settled fixes:**
- a new eviction at the counter for the next-business-day mailing;
- money and small claims also by mail;
- e-filing of later eviction papers;
- the fee-waiver line, with its meshing "for the courts";
- keeping copies.

**The gap:** 2016-9 says the clerk "shall scan and upload certain paper filed documents to jPOD", and the rule says the clerk "scans paper filings". The course ("keep a copy of everything you file") is safe either way.

Replace (rule):
> and the clerk scans paper filings and shreds the paper once they are uploaded
with:
> and the clerk scans certain paper filings and shreds the paper once they are uploaded

Replace (notes):
> The statewide e-filing page is the copy saved in the Douglas unit (eagle/txt/e-filing-non-attorneys.txt).
with:
> The statewide e-filing page is the copy saved in the Douglas unit (douglas/txt/e-filing-non-attorneys.txt; byte-identical to eagle/txt/e-filing-non-attorneys.txt).

### crt-co-archuleta-ao-2016-9-efiling: MINOR (the signer's name is an OCR misreading; "certain" dropped)

**Checked against the page images:**
- the caption;
- the title (handwritten "9");
- "Amending Administrative Order: 2016-3" and "Revising Administrative Orders: 08-10, 09-2, 10-8, 15-1";
- the attorney standard;
- the C.R.C.P. 121, Crim. P. 49.5 and CJD 11-01 sentence;
- the jPOD sentence;
- "Parties Representing Themselves";
- the shredding sentence;
- the counsel-service sentence;
- the good-cause petition;
- the signing line, "Done this 15th day of April, 2016".

All match except the printed name under the signature, which reads "Gregory G. Lyman, Chief Judge". The OCR's "Gregory G Lynton" went into both `rule` and `quote`. The La Plata unit's `media-187.txt` (born-digital text) prints "Gregory G. Lyman" too.

The listing piece, the conflict measurement and the course are right (question 1).

Replace (rule):
> (dated 04/15/2016 on the listing; signed by Chief Judge Gregory G Lynton)
with:
> (dated 04/15/2016 on the listing; signed by Chief Judge Gregory G. Lyman)

Replace (rule):
> in the traditional paper format', which the clerk scans and uploads, after which
with:
> in the traditional paper format', certain of which the clerk scans and uploads, after which

Replace (quote):
> [...] Gregory G Lynton [...]
with:
> [...] Gregory G. Lyman, Chief Judge [...]

Replace (notes):
> (the listing's date is 04/15/2016); its 'shail' slips
with:
> (the listing's date is 04/15/2016); the page images read '2016- 9' (the 9 handwritten), 'Done this 15th day of April, 2016' and, under the signature, 'Gregory G. Lyman, Chief Judge', which the OCR misreads as 'Gregory G Lynton' (the quote piece 'Gregory G. Lyman, Chief Judge' is checked against page 2's image, not the OCR text; the La Plata unit's media-187 text layer prints the same name, 'Gregory G. Lyman'); its 'shail' slips

(The machine quote check against `media-118.ocr.txt` will miss the new name piece by design. It was read from `ocr/media-118/p-2.png`.)

### crt-co-archuleta-closures: OK

**Everything matches its source:**
- the county page's hours and four closures, with the page's own "legal holidays" wording;
- the 2027 statewide Friday closures;
- 24-11-101(1)-(2) and 24-11-110;
- Rule 306(a)'s closed-day clause and forward/backward next day.

**The day counts are right** (question 3). "December 24 isn't [a legal holiday], unless the governor or the President appoints or recommends it as a day of fasting, prayer or thanksgiving" keeps the statute's exception. The course is safe.

### crt-co-archuleta-returns-not-published: OK

**These all match their sources:**
- Judge Edwards (Division 1) and the empty Magistrate heading;
- the overview's part-time sentence;
- the three courtrooms;
- the statute and rule text (VERIFIED Clear Creek wording);
- the shared holiday sentence with the December 24, 2026 closure.

The clerk-issued summons step is right (question 2). The victim-survivor exceptions, the 13-40-110(3.5) disclosure, the alias summons, the money case's 14 and 63 days and the default timing are all kept.

### crt-co-archuleta-remote: OK

**These all match the county and virtual pages:**
- the Highlights sentence;
- the prior-approval sentence;
- Courtrooms 1-3 and their codes;
- the 720-650-7664 line;
- the livestream warning.

The statute and rule text is the VERIFIED Grand row's. Measuring the pages' prior approval against 13-40-113.5(1)(a), (2) and 113(4)(c), with the statute controlling in a residential county court eviction, is the settled measurement. "Which courtroom the county court uses isn't stated" is true of the pages, and the course relies on the connection information the court gives, with the in-person fallback.

### crt-co-archuleta-self-help: OK

**These all match the county page and Judges and Staff:**
- Miriah Sandoval (970.385.6179 / 970-385-6179, 6thselfhelp@);
- the Important Links;
- the Mediation & Parenting Classes blurb;
- Ryan Gallegos (970-385-6001).

No step sends the landlord to the clerk with questions.

### crt-co-archuleta-mediation-not-published: MINOR (the providers parenthetical could read as a route around the Office of Dispute Resolution)

**These all match:**
- the 21 listed orders (no mediation order; titles machine-checked);
- the five providers and Dr. Mangrum's email and phone;
- "approved for the 6th Judicial District";
- 13-40-110(1)(a), (d) and 13-22-311(1), (3), (4) (the VERIFIED Grand text).

**The gap:** 13-40-110(1)(c) says "The office of dispute resolution ... shall schedule the mandatory mediation at the first available date, but no later than fourteen calendar days after the landlord requests the mediation." The course's parenthetical, "(the 6th Judicial District's approved providers are on its Mediation & Parenting Classes page)", could lead a landlord to book a listed provider directly. Whether mediation arranged that way meets (1)(a)(I) isn't settled, and the page doesn't say which kinds of case the providers take. The fix keeps the pointer and keeps the course safe under every reading.

Replace (rule):
> request mediation through the Office of Dispute Resolution (the 6th Judicial District's approved providers are on its Mediation & Parenting Classes page) and take part before filing
with:
> request mediation through the Office of Dispute Resolution (the 6th Judicial District's Mediation & Parenting Classes page lists approved Office of Dispute Resolution mediation providers without saying which kinds of case they take, so make the request to the Office of Dispute Resolution rather than arranging the mediation with a provider directly) and take part before filing

### crt-co-archuleta-sheriff-service-not-published: OK

**"No page or document read ... links the Archuleta County Sheriff's Office" is right.** No saved Archuleta page or order names the sheriff (machine grep), and no 6th JD order on the listing concerns service.

The statute text is the VERIFIED Grand row's, with only the first sentence, the court names and the returns pointer changed (word diff). The open questions ((h.5)(II), 105.5(2), (a.5)) are stated for the courts, as settled.

### crt-co-archuleta-sheriff-writ-not-published: OK

This is the VERIFIED Grand row with only the court names and pointers changed (word diff). That includes:
- the whole-house lien caution;
- 38-20-102(3)(a), 116(1)-(2) and 13-40-122(4) whole;
- (gg) both ways.

### crt-co-archuleta-sc-not-published: OK

**These all match their sources:**
- the judge, the overview and the 2027 closures;
- 2005-8's copies sentence (La Plata's OCR);
- 13-6-407(2)(b), 410 and 411.5(1)-(2);
- Rules 504(a), 507, 511(b), 515(a) and 519;
- 30-1-104(1)(b.5).

**The structure is right:**
- 2005-8 against 13-6-410 is quoted both ways, with the statute controlling for the appeal;
- the ADA copies are carried by the pointer to the VERIFIED `crt-co-6jd-ao-2005-8-recordings` (which states CJD 05-03 VI.D.3(a) and an ADA step);
- the venue course follows lesson 6 (cautious reading for the courts, no plaintiff's-county option);
- the 15-day backward count uses the shared sentence.

No page states a small claims day or mediation, and the row says so without claiming more.

---

## Contact edits

None. I checked the 5 proposed contacts field by field against the saved pages (machine grep):
- **the address:** 109 Harman Park Drive, Pagosa Springs, CO 81147, with no separate mailing address;
- **the phones:** 970-264-8160 (ext 1 for payments), 970-264-8196, 970-385-6145, 970-385-6179, 970-385-6001, 720-650-7664;
- **the emails:** archuletaclerk@, 6thselfhelp@, 06Collections@;
- **the hours:** the county, location and Collections statements, and the four closures;
- **the codes:** Courtroom 1 2598 804 0936, Courtroom 2 2597 396 2005, Courtroom 3 2592 907 5811;
- **the judges:** Edwards (Division 1), Fay (Division 3, 970-264-8160), Shropshire, Ottman and Stewart, all listed for Archuleta County;
- **the people:** Mulbery, Sandoval and Gallegos.

**Filing routes:**
- No line offers mail for a new eviction. The clerk row has a new eviction at the counter with the 13-40-112(2) reason, and money and small claims at the counter or by mail, as the settled counter-filing fix requires.
- "(not with a fee waiver)" for e-filing matches the settled contact wording.
- No line sends the landlord to the clerk with questions.
- There is no sheriff_civil row, and the clerk row says why.

---

## Spot-check

Five high-stakes rules, read against the official text:
1. **C.R.S. 13-40-113.5 (whole) and C.R.C.P. 305.5(c)(2), (o).** Checked:
   - (1)'s "For a residential action filed in county court";
   - (1)(b)'s pro se e-filing of an answer and of "a motion or other documents, including, but not limited to, evidence or additional documentation";
   - (1)(e)'s free service of a pro se defendant's paper filing;
   - 305.5's pro se registration "where the system ... permit[s] it" and the chief judge's power to exclude pro se parties from mandatory e-filing.

   The 2016-9 and clerk rows match.
2. **C.R.S. 13-40-110(1)(a)-(d).** Checked:
   - the three affidavit grounds and their benefits list;
   - (b)'s trained neutral third party at no cost to the tenant;
   - (c)'s Office of Dispute Resolution scheduling within fourteen calendar days of the landlord's request;
   - (d)'s affirmative defense and dismissal without prejudice.

   The mediation row matches once the fix above is applied.
3. **C.R.S. 24-11-101(1)-(2), 24-11-110 and C.R.C.P. 306(a)(1)-(2).** Checked:
   - the named days (no December 24);
   - the Sunday-to-Monday shift;
   - process still served on holidays;
   - 110's "next succeeding full business day ... at the same time and place";
   - 306(a)(2)'s Columbus Day and closed days, and the backward count.

   The closures, returns and small claims rows match.
4. **C.R.S. 13-6-410 and 13-6-411.5(1)-(2).** Checked:
   - the record of every proceeding;
   - the tape recording satisfying the transcript "upon the payment of a nominal fee by the appellant";
   - venue where a defendant "resides, is regularly employed, is a student at an institution of higher education, or has an office for the transaction of business";
   - (2)'s part 1 actions in the county where "the defendant's property" is.

   The small claims row matches.
5. **C.R.S. 13-40-111(1), 112(1)-(3) and C.R.C.P. 303.1(b).** Checked:
   - the 7-to-14-day return;
   - no default for possession before the close of business on the appearance date;
   - personal service only after victim-survivor notice;
   - posting after diligent effort;
   - next-business-day mailing;
   - service at least seven days before;
   - the clerk or an attorney of record issuing the summons, "All process shall be issued by the clerk except as otherwise provided".

   The returns and sheriff service rows match.

**Leads (not edits to this unit):**
- The decision log's "Archuleta: drafting" section names the signer only through the OCR; if the sync copies the 2016-9 facts anywhere else (for example a targeted fix to `crt-co-6jd-which-orders-govern`), use "Gregory G. Lyman".
- The drafter's lead to add 2016-9 to the VERIFIED `crt-co-6jd-which-orders-govern` (whose listing description is La Plata's) still stands.
