# Independent check, round 2: Gilpin County Court and its Small Claims Division

Staging file: `legal-tracker/research/staging/court-gilpin.csv` (9 rows, all NEEDS_REVIEW): 8 rows for Gilpin County Court (two of them statute-only sheriff rows) and 1 for its Small Claims Division. I also checked the 5 proposed contacts in `~/court-corpus-build/CO/courts/gilpin/CONTACTS-PROPOSED.csv`. I checked it on 2026-12-05 from disk only, after round 1's four staging edits and one contact edit were applied. I didn't draft the rows or do round 1. I fetched nothing, ran no backend tests, didn't use git and edited nothing but this report. I read every row whole (`rule`, `quote`, `citation`, `notes`), the decision log's "Gilpin: drafting" and "Gilpin: round 1 applied" sections, and `check-gilpin-2026-12-05-r1.md`.

**Counts: 9 checked. OK 8, MINOR 1, SERIOUS 0** (3 staging edits, all in `crt-co-gilpin-closures`; 0 contact edits).

**Did round 1 add an error?** No. All five edits are in place (the closures rule's two passages and notes, the small claims rule, the clerk contact's notes), and each is right:
- **Count-back dates.** Recomputed: Wednesday December 9, Thursday 10, Friday 11, Saturday 12, Sunday 13, Monday 14 and Monday 28, 2026; Friday June 18, December 24 and December 31, 2027. 15 days back from Monday, December 28 is Sunday, December 13. Under C.R.C.P. 306(a)(1) ("continuing to count ... backward when measured before an event"), Sunday 13 and Saturday 12 don't count and Friday 11 is a closed weekday (306(a)(2)). That leaves Thursday 10 under the reading that a noon opening is an open day, and Wednesday 9 under the closed reading. "Finish by Wednesday, December 9" for any last day from December 10 to 13 is safe under both. A 7- or 14-day count from a weekday lands on the same weekday, so only the 15-day count can reach the weekend, as the notes say. Forward: a period ending Friday 11 runs to Monday 14 under 306(a)(1) and 24-11-110. A period ending Thursday 10 is met by filing that afternoon, between noon and 3:30 p.m., under both readings. Under the closed reading the deadline would move to the 14th, so filing on the 10th is only early. Serving earlier than the count-back date is always safe, because the rules and statutes set a minimum notice ("at least"). Under C.R.S. 2-4-108's forward-extension reading, the date would be later, so the course stays safe.
- **24-11-110 as written** (official 2026 title 24, read whole): "If, on any day when the public office concerned is closed, or on a Saturday, ... any appearance or return is required to be made at any such public office ... the same shall stand continued to the next succeeding full business day at such public office at the same time and place." The row quotes it accurately. December 10 isn't a "full business day", and December 11 is closed, so the continued day is Monday, December 14 under every reading. 24-11-101(2) ("Nothing in this section shall prevent the issuing or serving of process ...") is quoted in the returns and small claims rows and fits the course.
- **Morning-of-December-10 course.** I tested it against three readings:
  - (a) A delayed opening, with the morning docket heard from noon. Being at the courthouse at noon covers it.
  - (b) 24-11-110 treats the morning as closed, so the hearing is continued to December 14 at the same time. Being present at the original time on the 14th covers it.
  - (c) 2016-13 II.A(b)/II.C. The window at noon on December 10 is the order's alternative to the phone call ("on the first day the courthouse is open following the closure"). One gap remains: if "the closure" means the whole December 10-11 closure, the first day open after it is the 14th, and the row's December 10 branch doesn't send the landlord to the window that day. Under II.A(b), the only result of not contacting the clerk is a reset noticed by mail, so this isn't serious, but the fix below closes it.
- **December 11 course.** Safe under every reading: be present at the original time on the 14th, go to the window, and the phone call is optional.
- **Afternoon-of-December-10 course** ("appear at the set time unless the court tells you otherwise"). This misses one reading the row itself leaves to the courts: that December 10 is a day the office "is closed" under 24-11-110. Under that reading, even an afternoon appearance stands continued to December 14 at the same time. A landlord who comes on the 10th will usually learn what happens, but the course should also cover the 14th. MINOR; fix below.
- **"is due by December 9".** Under the open reading the due date is December 10, so the example overstates. "Should be done by" matches the course. MINOR wording; fix below.
- **Small claims magistrate sentence.** It now places the overview's sentence right after its Jefferson figures and leaves to the court's papers who hears a case, which is right. Both quoted passages are in the row's quote.
- **Contact edit.** The clerk row's notes now point to the closures row and to 24-11-110. They're right.

What I did:
- **Quotes.** I used my own script (`python3 -I`, paths as arguments, in `/tmp/claude-1000/s/688424418302/scratchpad/g2/qc.py`).
  - **Normalization:** NFKC; curly quotes and dashes folded; soft hyphens, zero-width spaces, BOMs, no-break spaces and form feeds handled; whitespace collapsed. Each quote was split on `[...]`. Each piece was tried as is, with a hyphen at a line break joined, and with that hyphen kept.
  - **Sources:**
    - the Gilpin `txt/` and `ocr/` files (the two search pages left out);
    - the Jefferson `txt/` and `ocr/` files;
    - `grand/txt/holidays.txt` and `eagle/txt/e-filing-non-attorneys.txt`;
    - every `rules/lexis/` file, cut at "Annotations";
    - C.R.S. 2026 titles 13, 24, 30 and 38, with page headers removed and each ANNOTATION block cut to the next section, part or article heading.
  - **Results: 172 pieces, all found.** Two pieces match only with the line-break hyphen kept ("victim-survivor", in 13-40-110(3.5) and 122(1)(a.5)), as round 1 found.
  - **Inside `rule`:** every passage in single quotes is in its row's own quote.
  - **With my three edits applied to a scratch copy:** each old text occurs once in its field and once in the file. The new text adds no quoted passage.
- **2016-13 against its page images.** I read `jefferson/ocr/cjo-2016-13-closures-2.png` and `-3.png` myself. These match the quote word for word:
  - II.A;
  - II.A(b) ("Parties scheduled to appear in **Gilpin County** are required to contact the Clerk's Office via telephone the first business day following the closure to reschedule their hearings. Failure to contact ... via mail.");
  - II.B and II.C ("the days docket" as printed);
  - III.E(b)-(c).

  The order was signed by Philip J. McNulty, Chief Judge, on February 10, 2017, which matches the listing's "Date 02/10/2017".
- **Planted negatives: 17 near misses, all caught**, each with its unaltered positive control found first:
  - a 10:00 a.m. opening on December 10;
  - "Dec. 12" for the full-day closure;
  - a Tuesday, December 15 reopening;
  - Gilpin parties who "must appear in person";
  - the window on the "first business day";
  - 24-11-110's "next succeeding business day" without "full";
  - 306(a)(1) counting "forward" before an event;
  - 306(a)(2)'s "when the court is open";
  - a noon delayed-opening rule;
  - "fourteen days" in Rule 504(a);
  - a 4:30 PM payment close;
  - a transposed fax number;
  - a transposed Lane meeting code;
  - "a .5 judge";
  - Juneteenth observed June 19, 2027;
  - 9:00 dockets;
  - Monday or Tuesday bond returns.
- **Pointers.** All 110 mentions of `crt-`, `co-` and `edu-` ids in the rows' `rule`, `notes`, `citation` and `lease_row`, and in the proposed contacts, resolve to `court-rules-CO.csv`, the staging file or `lease-clauses.csv` ("co-tenant" and "co-tenants" excluded).
- **Word diffs against the VERIFIED Archuleta rows the drafter adapted** (`difflib`, by word):
  - **sheriff writ:** only the county name and the service pointer change;
  - **sheriff service:** the county names, the first sentence's orders clause ("none of the 1st JD orders ... is titled as addressing service ... in civil cases") and the returns pointer;
  - **mediation:** the first sentence (the 1st JD listing, 104 orders, only Find a Mediator, Jefferson's Division H practice for Jefferson only) and the 6th JD providers parenthetical dropped, as the Grand wording does;
  - **returns:** the Gilpin court facts (dockets, the criminal "Return Date Information", 2019-07's title, Lane, Tims, ".75 judge"), the closure clause and the course's reason ("less than one full-time judge");
  - **small claims:** the court facts, the 1st JD recordings sentence (the VERIFIED `crt-co-1jd-transcripts-no-audio` wording, statute controlling, "for the courts"), the filing place, the JDF 4 / email appeal step and the closure clause;
  - **remote:** the Gilpin page's prior-approval sentence, the meeting codes, the bridge and the court phone.

  No Archuleta or 6th JD fact survives.
- **Read for the statements:**
  - C.R.S. 24-11-101(1)-(2) and 24-11-110, whole;
  - C.R.C.P. 306(a)-(b);
  - C.R.C.P. 501(a)-(b) (the small claims rules are "additions to C.R.C.P.", so 306 counts the 15 days);
  - C.R.C.P. 504(a)-(c) and 520(b);
  - the closure page and the county page Highlights;
  - the proposed contacts against the location, county, Judges and Staff, collections and virtual pages.
- **Landlord-facing fields:** no process notes. No row sends the landlord to the clerk with questions. The phone call to the clerk is 2016-13's own rescheduling step, and it's optional in the course.

## FINDINGS

### crt-co-gilpin-clerk-filing: OK
The hours, address, mailing address, phones, fax, email, ext 22760, the two payment windows, the payment types, "TELEPHONE PAYMENTS ARE NOT ACCEPTED", the mail-payment lines, the payment-plan scope, 2022-03, the statewide e-filing lines and 13-40-112(2), 113.5(1)(b), (e) all match. The fee-waiver question is "for the courts", and the course is safe either way. The December 10-11 parenthetical agrees with the closures row.

### crt-co-gilpin-closures: MINOR (the afternoon-of-December-10 and morning branches don't cover December 14 under every reading; "due by December 9" overstates under the open reading)
Round 1's count-back and 24-11-110 course is right (see above). Three small edits make it safe under every reading:

Replace (rule):
> is due by December 9, not December 11)

with:
> should be done by December 9, not December 11)

Replace (rule):
> and if it isn't reset there, also be at the courthouse at the hearing's original time on Monday, December 14 (the next full business day under C.R.S. 24-11-110);

with:
> and if it isn't heard or reset there, also be at the courthouse at the hearing's original time on Monday, December 14 (the next full business day under C.R.S. 24-11-110) and go to the window then as well;

Replace (rule):
> if your hearing is set for the afternoon of December 10, appear at the set time unless the court tells you otherwise;

with:
> if your hearing is set for the afternoon of December 10, appear at the set time unless the court tells you otherwise, and if it isn't heard or reset that day, also be at the courthouse at its original time on Monday, December 14 (in case December 10 counts as a closed day under 24-11-110) and go to the window;

### crt-co-gilpin-returns-not-published: OK
The "Return Date Information" is criminal. 2019-07 is titled for Jefferson. ".75 judge" is fairly stated as "less than one full-time judge" and supports the clerk-issued summons course. Every statute and rule piece matches. The counting sentence uses the general count-back method and treats December 10 as closed, so it handles December 12-13.

### crt-co-gilpin-remote: OK
The codes 2663 737 7343 and 921 283 125, the bridge 720-650-7664, the prior-approval sentence and the livestream warning match the page. The statute controls in residential county court evictions, and the course is the VERIFIED Archuleta course with the Gilpin numbers.

### crt-co-gilpin-self-help: OK
The "applies to both" line, the 1:30 p.m. Resource Center hours, the address, email and phone, the interpreter (Francisco Picado, 720-772-2752), the transcript email, the Important Links and the corporate officer caption all match. Legal questions go to an attorney.

### crt-co-gilpin-mediation-not-published: OK
The VERIFIED Archuleta statewide text and pieces, with the Gilpin first sentence. 2020-04 (Revised) is the only Gilpin-only listing item, and its "May 1, 2010" title typo is recorded in the notes.

### crt-co-gilpin-sheriff-service-not-published: OK
The VERIFIED Archuleta row with the county names and the orders clause changed. Every piece matches the official text with the annotations cut.

### crt-co-gilpin-sheriff-writ-not-published: OK
The VERIFIED Archuleta row with the county names changed.

### crt-co-gilpin-sc-not-published: OK
Round 1's magistrate edit is right. The venue, representation, 504(a), 507, 511(b), 515(a), 519, 13-6-410 and 30-1-104(1)(b.5) pieces match. For the recordings sentence, the statute controls and the rest is "for the courts".

## Contacts
All 5 checked against the location, county, Judges and Staff, collections and virtual pages: the addresses, mailing address, phones, fax, email, hours, both payment windows, the Resource Center, the interpreter, the judges, the four district judges, Chief Judge Pilkington and the meeting codes. Round 1's clerk-notes edit is in place and right. No edits.
