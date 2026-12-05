# Independent check, round 2: Archuleta County Court and its Small Claims Division

Staging file: `legal-tracker/research/staging/court-archuleta.csv` (10 rows, all NEEDS_REVIEW): 9 rows for Archuleta County Court (two of them statute-only sheriff rows) and 1 for its Small Claims Division. I also checked the 5 proposed contacts in `~/court-corpus-build/CO/courts/archuleta/CONTACTS-PROPOSED.csv`. I checked it on 2026-12-05 from disk only, after round 1's seven edits were applied. I didn't draft the rows or do round 1. I fetched nothing, ran no backend tests, didn't use git and edited nothing but this report. I read every row whole (`rule`, `quote`, `citation`, `notes`), the decision log's "Archuleta: drafting" and "Archuleta: round 1 applied" sections, and `check-archuleta-2026-12-05-r1.md`.

**Counts: 10 checked. OK 10, MINOR 0, SERIOUS 0** (0 staging edits; 0 contact edits).

**Did round 1 add an error?** No. Each of its seven edits is in place and right:
- **2016-9's signer.** I read `ocr/media-118/p-2.png` myself. It prints "Gregory G. Lyman, Chief Judge" under the signature, and "Done this 15th day of April, 2016" (handwritten 15th and April). The OCR text reads "Gregory G Lynton, Chief Jud¥e" (line 57), and La Plata's born-digital `media-187.txt` prints "Gregory G. Lyman" (line 39). The rule ("signed by Chief Judge Gregory G. Lyman"), the quote piece and the notes all now give the image's reading.
- **"certain" paper filings.** Page 2's image reads "the Clerk of Court shall scan and upload certain paper filed documents to jPOD". The clerk row ("the clerk scans certain paper filings") and the 2016-9 row ("certain of which the clerk scans and uploads") both now keep "certain". The shredding sentence ("Once the documents are uploaded, the paperwork will not be retained by the Clerk's office and will be shredded") is right as quoted. The keep-a-copy course is safe either way.
- **Mediation parenthetical.** The course now keeps the request with the Office of Dispute Resolution, which schedules the mediation under 13-40-110(1)(c). That is safe under every reading. The page's heading, "6th Judicial District Approved Office of Dispute Resolution Mediation Providers", supports "approved Office of Dispute Resolution mediation providers". The parenthetical repeats the first sentence's "without saying which kinds of case they take". That's redundant but not wrong, so I propose no edit. (1)(c) itself isn't in this row's quote. The notes say it is in the statewide rows, and the course only restates the Grand course's "request mediation through the Office of Dispute Resolution", so nothing needs quoting.
- **Notes path.** The clerk row's notes now name `douglas/txt/e-filing-non-attorneys.txt`, and that file exists.

What I did:
- **Quotes.** I used my own scripts (`python3 -I`, paths as arguments, in `/tmp/claude-1000/s/688424418302/scratchpad/r2/`).
  - **Normalization:** NFKC; curly quotes and dashes folded; soft hyphens, zero-width spaces, BOMs, no-break spaces and form feeds handled; whitespace collapsed. Each quote was split on `[...]`, and each piece was tried three ways: as is, with a hyphen at a line break joined, and with that hyphen kept.
  - **Sources:**
    - the Archuleta `txt/` pages (the two search pages left out), including `media-118.ocr.txt`;
    - `grand/txt/holidays.txt`, `search-redo/txt/doc-06-overview-2026-01.txt`, `douglas/txt/e-filing-non-attorneys.txt` and `la-plata/txt/media-188.ocr.txt`;
    - every `rules/lexis/` file, cut at the "Annotations" line;
    - C.R.S. 2026 titles 13, 24, 30 and 38, with every ANNOTATION block cut to the next section, part or article heading.
  - **Results: 222 pieces, 221 found.** The one miss is "Gregory G. Lyman, Chief Judge", which is expected because the OCR misreads it. I checked it against page 2's image instead (above).
  - **2016-9 against its page images.** I read `p-1.png` and `p-2.png` line by line for every quoted piece and every statement in `rule`. All of these match:
    - the caption;
    - the handwritten "9";
    - the title;
    - "Amending Administrative Order: 2016-3" and "Revising Administrative Orders: 08-10, 09-2, 10-8, 15-1";
    - the attorney standard;
    - "new and existing cases";
    - the C.R.C.P. 121 / Crim. P. 49.5 / CJD 11-01 sentence;
    - the jPOD sentence;
    - "Parties Representing Themselves";
    - the shredding sentence;
    - the counsel-service sentence;
    - the good-cause petition ("as required by this Directive").

    The quote's elision of "shall" (OCR "shail") is honest.
  - **Planted negatives: 22 near misses, all caught**, each with its unaltered positive control found first:
    - parties "who are represented" filing on paper;
    - "all" paper filed documents scanned;
    - the paperwork "will be retained";
    - petitioning "the District Court";
    - 15-2 for 15-1;
    - a singular "Mediation Provider Jock Fleming";
    - Dr. Mangrum's phone transposed;
    - "ten" calendar days in 13-40-110(1)(c);
    - ext 2 for phone payments;
    - Christmas Eve on a Wednesday;
    - "full-time" county judges;
    - a transposed Courtroom 1 code;
    - a transposed self-help phone;
    - "certified" mail in 13-40-112(2);
    - thirty dollars for an unserved return in 30-1-104(1)(b.5) (in context; the bare phrase "not more than thirty dollars" occurs elsewhere in title 30, so I tested it in its sentence);
    - the OCR's own "shail" sentence without "certain";
    - and others.
  - **Inside `rule`:** all 50 passages in single quotes are in their row's own quote (machine-checked).
- **Pointers.** All 112 mentions of `crt-`, `co-` and `edu-` ids in the rows' `rule`, `notes`, `citation` and `lease_row`, and in the proposed contacts, resolve to `court-rules-CO.csv`, the staging file or `lease-clauses.csv` ("co-tenant", "co-tenants" and "co-sponsored" excluded).
- **Word diffs against the VERIFIED rows the drafter adapted** (`difflib`, by word):
  - **sheriff writ (against Grand):** only the court names and the service pointer change;
  - **sheriff service (against Grand):** the first sentence (no 6th JD service order in place of Grand's 19-03 sentence), the court names, the listing pieces and the returns pointer;
  - **remote (against Grand):** the Highlights sentence, the three Archuleta courtrooms and codes, the phone, "pages'" for "virtual page's", and Grand's small claims return sentence dropped;
  - **mediation (against Grand):** the 6th JD listing, the providers clause and round 1's parenthetical, nothing else.
- **Calendar** (weekdays recomputed):
  - December 23 (Wed), 24 (Thu), 25 (Fri), 28 (Mon) and 31 (Thu), 2026;
  - January 1 (Fri), 4 (Mon), 15 (Fri), 18 (Mon, the third Monday: 4, 11, 18) and 19 (Tue), 2027;
  - June 18, December 24 and December 31, 2027 (Fridays).

  Every forward and backward next day in the closures row is right:
  - December 24-25, 2026: Monday, December 28 / Wednesday, December 23;
  - January 1, 2027: Monday, January 4 / Thursday, December 31, 2026 (not a listed closure);
  - January 18, 2027: Tuesday, January 19 / Friday, January 15.
- **Read whole or in the part a row states:**
  - 2016-9 (both page images);
  - C.R.S. 13-40-110(1)(a)-(d), 13-40-112, 13-40-113.5(1)(a)-(b), (e), (2), 13-6-410, 13-6-411.5, 24-11-101, 24-11-110, 30-1-104(1)(a.5), (b.5);
  - C.R.C.P. 303.1(b), 306(a);
  - the VERIFIED `crt-co-6jd-ao-2005-8-recordings` ("The statute controls for small claims appeals", which the small claims row matches) and the Grand rows named above;
  - the decision-log sections and the Grand round 2 report.

## FINDINGS

### crt-co-archuleta-clerk-filing: OK

Round 1's "certain paper filings" is right (page 2's image). The notes path is corrected and the file exists.

The rest holds:
- the address, the Justice Center move, the phone, Clerk of Court and Jury Commissioner Mulbery;
- the three hour statements;
- the "If questions arise concerning court operations" sentence (used only as a contact, not a filing route);
- the payment lines;
- the three statewide e-filing lines;
- 13-40-112(2) and 113.5(1)(b), (e);
- the fee-waiver line, with "for the courts".

The course keeps a new eviction at the counter and allows mail only for money and small claims complaints. That is safe. No step sends the landlord to the clerk with questions.

### crt-co-archuleta-ao-2016-9-efiling: OK

Every quoted line and every statement matches the page images, including the corrected signer and the restored "certain".

The conflict with 13-40-113.5(1)(b), (e) is limited to a residential county court eviction, which is right because (1) opens "For a residential action filed in county court". The statute controls there, and paper filing is always open, so every course is safe.

The course's "file the complaint and summons on paper at the clerk's counter" is narrower than the clerk row's mail option for money and small claims complaints. The counter is the safe choice either way, and the pointer carries the rest, so I propose no edit.

### crt-co-archuleta-closures: OK

These all match their sources:
- the county page's hours and four closures, with the page's own "legal holidays" wording;
- the 2027 statewide Friday closures;
- 24-11-101(1)-(2) with its fasting, prayer or thanksgiving exception kept;
- 24-11-110;
- Rule 306(a)'s closed-day clause and next day counted forward or backward.

The worked next days are right (calendar above).

### crt-co-archuleta-returns-not-published: OK

These all match their sources:
- Judge Edwards (Division 1) and the empty Magistrate heading;
- the overview's "part-time" sentence;
- the three courtrooms;
- 303.1(b)'s clerk or attorney of record and "All process shall be issued by the clerk";
- 13-40-111(1), 112(1)-(3), 113(4)(a) and 115(1);
- Rules 304(b)(2), (c), 306(a), 312(a) and 355(a)-(b);
- 13-40-110(3.5);
- the shared holiday sentence with the December 24, 2026 closure.

The clerk-issued summons course stands beside "where the return date is yours to fill in" and "use the return date ... the summons as issued and the court's papers ... set". That keeps it safe whoever fills in the date.

### crt-co-archuleta-remote: OK

These all match the county and virtual pages:
- the Highlights sentence;
- the prior-approval lines;
- Courtrooms 1-3 and their codes;
- 720-650-7664;
- the livestream warning.

The statute and rule text is the VERIFIED Grand row's (word diff). The statute controls in a residential county court eviction, and the pages' approval rule governs elsewhere. Reconnecting by phone at (970) 264-8160 is a contact for a disruption, not a question routed to the clerk.

### crt-co-archuleta-self-help: OK

These all match the county page and Judges and Staff:
- Miriah Sandoval (970.385.6179 / 970-385-6179, 6thselfhelp@);
- the Important Links;
- the Mediation & Parenting Classes blurb;
- Ryan Gallegos (970-385-6001).

The course sends forms and filing questions to the self-help coordinator and legal questions to an attorney, never to the clerk.

### crt-co-archuleta-mediation-not-published: OK

Round 1's parenthetical is safe and supported (see above). These all match:
- the 21 listed orders (counted in the quote; none is a mediation order);
- the five providers and Dr. Mangrum's email and phone;
- 13-40-110(1)(a), (d);
- 13-22-311(1), (3), (4).

### crt-co-archuleta-sheriff-service-not-published: OK

This is the VERIFIED Grand row with only the first sentence, the court names, the listing pieces and the returns pointer changed (word diff). "No page or document read ... links the Archuleta County Sheriff's Office" holds for the saved pages. The open questions under 30-1-104(1)(h.5)(II), 30-1-105.5(2) and (a.5) are stated "for the courts", with a course that is safe under every reading.

### crt-co-archuleta-sheriff-writ-not-published: OK

This is the VERIFIED Grand row with only the court names and the service pointer changed (word diff; the quote only drops a Grand page fragment).

### crt-co-archuleta-sc-not-published: OK

These all match their sources:
- the judge, the overview and the 2027 closures;
- 2005-8's copies sentence (La Plata's OCR);
- 13-6-407(2)(b), 410 (the record sentence included) and 411.5(1)-(2);
- Rules 504(a), 507, 511(b), 515(a) and 519;
- 30-1-104(1)(b.5).

The row quotes both 2005-8 and 13-6-410, and "the statute controls over the order for that appeal" matches the VERIFIED `crt-co-6jd-ao-2005-8-recordings`, which also carries the ADA copies. That is a local order measured against a statute, not the CJD 05-03 D.2(b) wording Grand's round 2 softened.

The venue course follows lesson 6: the cautious reading is "for the courts", and there's no plaintiff's-county option.

---

## Contact edits

None. The 5 proposed contacts match the saved pages field by field:
- the address, with no separate mailing address;
- the phones (970-264-8160 with ext 1 for payments, 970-264-8196, 970-385-6145, 970-385-6179, 970-385-6001, 720-650-7664);
- the emails (archuletaclerk@, 6thselfhelp@, 06Collections@);
- the hours and the four closures;
- the three courtroom codes;
- the judges and staff.

Filing routes:
- A new eviction goes to the counter, with the 13-40-112(2) reason.
- Money and small claims complaints go to the counter or by mail.
- E-filing is "(not with a fee waiver)".
- The phone and email are described as for questions about court operations, not as a filing route.
- No line sends the landlord to the clerk with questions.
- There is no sheriff_civil row, and the clerk row says why.

The clerk contact's "the paper is shredded once scanned" is consistent with round 1's "certain" (it speaks of what is scanned).

---

## Spot-check

Five high-stakes rules, read against the official text:
1. **6th JD Amended AO 2016-9 (page images) with C.R.S. 13-40-113.5(1)(b), (e).** The paper-filing line, "certain" documents scanned and then shredded, and the signer. The statute is limited to "a residential action filed in county court". The 2016-9 and clerk rows match.
2. **C.R.S. 13-40-110(1)(a)-(d).** The three affidavit grounds, the Office of Dispute Resolution scheduling within fourteen calendar days of the landlord's request, and the affirmative defense and dismissal without prejudice. The mediation row matches.
3. **C.R.S. 24-11-101(1)-(2), 24-11-110 and C.R.C.P. 306(a).** No December 24 in the list; the Sunday-to-Monday shift; the "next succeeding full business day"; the closed-day clause and the backward count. The closures, returns and small claims rows match.
4. **C.R.S. 13-6-410 and 13-6-411.5(1)-(2).** The record of every proceeding; the tape recording on a nominal fee; the venue grounds; "the defendant's property". The small claims row matches.
5. **C.R.S. 13-40-111(1), 112(1)-(3) and C.R.C.P. 303.1(b).** The 7-to-14-day return; no default before the close of business; personal service only after victim-survivor notice; posting after diligent effort; next-business-day mailing; the clerk or attorney of record issuing the summons. The returns and sheriff service rows match.

**Leads (not edits to this unit):** the round 1 leads still stand:
- use "Gregory G. Lyman" if the 2016-9 facts are copied into `crt-co-6jd-which-orders-govern`;
- add 2016-9 to that VERIFIED row's listing description.

The decision log's "Archuleta: drafting" section still gives only the OCR's misreadings ("2016- F", "_\5 day of Road"). It doesn't name the signer, so it needs no change.
