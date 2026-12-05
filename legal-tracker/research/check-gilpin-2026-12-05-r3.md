# Independent check, round 3 (final): Gilpin County Court and its Small Claims Division

Staging file: `legal-tracker/research/staging/court-gilpin.csv` (9 rows, all NEEDS_REVIEW): 8 rows for Gilpin County Court (two of them statute-only sheriff rows) and 1 for its Small Claims Division. I also checked the 5 proposed contacts in `~/court-corpus-build/CO/courts/gilpin/CONTACTS-PROPOSED.csv`. I checked it on 2026-12-05 from disk only, after both rounds' edits were applied. I didn't draft the rows or do rounds 1 or 2. I fetched nothing, ran no backend tests, didn't use git and edited nothing but this report. I read every row whole (`rule`, `quote`, `citation`, `notes`), `check-gilpin-2026-12-05-r1.md` and `-r2.md`.

**Counts: 9 checked. OK 7, MINOR 1, SERIOUS 1** (4 staging edits: 3 in `crt-co-gilpin-closures`, 1 in `crt-co-gilpin-returns-not-published`; 0 contact edits).

**Did rounds 1 and 2 add an error?** No. Every edit from both rounds is in the current text, and each one is right.
- **Round 1:** the count-back from December 10 through 13, the 24-11-110 hearing course, the noon-to-3:30 filing window, the notes sentence about December 12 and 13, the small claims magistrate sentence and the clerk contact's notes.
- **Round 2:** "should be done by December 9", the morning branch's "heard or reset … and go to the window then as well", and the afternoon branch's December 14 fallback.

I recomputed every date and tested the closures course under every reading. Only one gap is left, and round 2's fixes didn't create it: the next-business-day mailing of the summons around the closure (see the closures finding).

What I did:
- **Quotes.** I used my own script (`python3 -I`, paths as arguments, in `/tmp/claude-1000/s/688424418302/scratchpad/g3/qc.py`).
  - **Normalization:** NFKC; curly quotes and dashes folded; soft hyphens, zero-width spaces, BOMs, no-break spaces and form feeds handled; `**` stripped; whitespace collapsed. Each quote was split on `[...]`, and each piece was tried three ways: as is, with a hyphen at a line break joined, and with that hyphen kept.
  - **Sources:**
    - the Gilpin `txt/` and `ocr/` files, with the two search pages left out;
    - the Jefferson `txt/` and `ocr/` files;
    - `grand/txt/holidays.txt` and `eagle/txt/e-filing-non-attorneys.txt`;
    - every `rules/lexis/` file, cut at "Annotations";
    - C.R.S. 2026 titles 13, 24, 30 and 38, with page headers removed and every ANNOTATION block cut to the next section, part or article heading.
  - **Results: all 172 pieces found, 0 missing.** The two "victim-survivor" pieces match only with the line-break hyphen kept, as both earlier rounds found.
  - **Inside `rule`:** every passage in single quotes is in its row's own quote (machine-checked).
  - **With my four edits applied to a scratch copy:**
    - every old text occurs once in its field. The quote's old text also appears in two other rows, but once in this row's `quote`.
    - all 174 pieces are found;
    - the new single-quoted passage, 'Saturdays, Sundays, and legal holidays', is in the new quote.
- **2016-13 against its page images.** I read `jefferson/ocr/cjo-2016-13-closures-2.png` and `-3.png` myself. These match the quote word for word:
  - II.A;
  - II.A(b) (Gilpin);
  - II.B and II.C ("the days docket" is the order's own spelling);
  - III.E(b)-(c), under "COURTHOUSE DELAYED OPENINGS".

  The order was signed by McNulty on February 10, 2017.
- **Planted negatives: 17 near misses, all caught**, each with its unaltered positive control found first:
  - a 10:00 a.m. opening on December 10; a December 9 opening; "1 p.m." in the alert; a Tuesday, December 15 reopening;
  - Gilpin parties "required to appear in person"; a hearing "dismissed"; the window on the "first business day";
  - a delayed opening of "8:00 a.m. and 12:00 p.m."; 24-11-110 without "full"; 24-11-110 at "a time set by the court"; 24-11-110 "on a Sunday";
  - 306(a)(1) counting forward "before an event"; 306(a)(2)'s "when the court is open";
  - 13-40-112(4)'s "any day the court is open";
  - June 19, 2027 and Thursday, December 30, 2027 closures;
  - "ten days" in Rule 304(b)(2); a 02/10/2016 listing date.
- **Pointers and diffs.** Word diffs against the VERIFIED Archuleta rows (`difflib`, by word):
  - **sheriff writ:** only the county names and the service pointer change;
  - **sheriff service:** the county names, the 1st JD orders clause and the returns pointer change;
  - **mediation:** the Gilpin listing sentence and the Jefferson-only Division H sentence are added, and the 6th JD providers are dropped.

  No Archuleta or 6th JD fact survives.
- **Calendar** (Python `datetime`):
  - **The 2026 days:** December 9 is a Wednesday, 10 a Thursday, 11 a Friday, 12 a Saturday, 13 a Sunday, and December 14 and 28 are Mondays.
  - **The 2027 closures:** June 19, December 25 and January 1, 2028 fall on Saturdays, so the courts close on Fridays June 18, December 24 and December 31, 2027.
  - **Every weekday event from December 1, 2026 to January 9, 2027 whose 7-, 14- or 15-day count-back lands on December 10-13:**
    - Thursday, December 17 (7 days back: December 10);
    - Friday, December 18 (7 days back: December 11);
    - Thursday, December 24 (14 days back: December 10);
    - Friday, December 25 (a holiday, so no event);
    - Monday, December 28 (15 days back: Sunday, December 13).

    Under 306(a)(1) each moves back past Friday 11 and the weekend to Thursday 10 (open reading) or Wednesday 9 (closed reading). "Finish by Wednesday, December 9" is safe under both, and the December 28 example is right.
- **The closures course, tested under every reading:**
  - **Forward period ending December 11:** it runs to Monday, December 14 (306(a)(1); 24-11-110). Right.
  - **Forward period ending December 10:** file that afternoon. That's on time under the open reading, and only early under the closed reading, where the deadline moves to the 14th. Safe.
  - **Morning hearing on December 10.** Three readings, all covered:
    - a delayed opening, with the morning heard from noon: at the window at noon;
    - closed under 24-11-110, so the hearing is continued to the 14th at the same time: present on the 14th;
    - 2016-13 II.A(b) and II.C with "the closure" read as the whole two days: at the window on the 14th.
  - **Hearing on December 11:** 24-11-110 and the order both point to Monday, December 14, and the landlord is there at the original time, at the window. Safe.
  - **Afternoon hearing on December 10:** appear then, with the December 14 fallback. Safe.
  - **The gap: the mailing after a filing on December 9 or 10.** C.R.S. 13-40-112(2) requires mailing "no later than the next business day following the day on which the plaintiff files the complaint", and (4) defines business days as "any calendar day excluding Saturdays, Sundays, and legal holidays". Neither closure day is a legal holiday under 24-11-101(1). The rows' own counting sentences say a weekday the court is closed counts as a legal holiday "for this count" (306(a)(2), which applies "As used in this Rule"). A landlord who carries that over could wait until December 14 to mail. Under the plain reading of 13-40-112(4), that mailing is late after a December 10 filing (due December 11), and also after a December 9 filing (due December 10). 24-11-110 doesn't help, because mailing isn't a filing or appearance at a public office.

    The course the rows give, "mail … by the next business day after filing", isn't safe under every reading for those two filing days. The clerk and closures rows invite a December 10 afternoon filing, so the case is real. Late mailing can leave posting service incomplete under 13-40-112, and C.R.C.P. 355(b) bars a default for possession until "service is complete pursuant to C.R.S. 13-40-112". No VERIFIED closures row addresses this mailing (I searched every `*closures*` row in `court-rules-CO.csv`). That's a lead for later units; it isn't part of this one.
- **Read whole or in the part a row states:**
  - C.R.S. 24-11-110 (whole); 24-11-101(1)-(2); 13-40-112 (whole, (1)-(4));
  - C.R.C.P. 306(a)-(b), rule text only;
  - 2016-13, pages 2-3 from the images, and the OCR of page 1 ("effective January 1, 2017");
  - the Gilpin County page Highlights and the closure alert;
  - the location page's hours and payment lines, and the Collections D01 Gilpin block;
  - the proposed contacts.
- **Landlord-facing fields:** `rule` has no process notes. No row sends the landlord to the clerk with questions. The phone call in the closures row is 2016-13's own rescheduling step, and it's optional there. The Resource Center is for forms and procedure, and legal questions go to an attorney.
- **Observation, no edit:** every row's `notes` says both "no independent check yet" and that rounds 1 and 2 were applied. Claude Code may want to drop "no independent check yet" when it records this round. It's a backend field only.

## FINDINGS

### crt-co-gilpin-clerk-filing: OK
The address, phones, fax, email, ext 22760, both hours lines, the 8:30 dockets, the mailing address, both payment windows (9:00-3:30 and 8-5), the payment types, "TELEPHONE PAYMENTS ARE NOT ACCEPTED", the mail-payment lines, the payment-plan scope, 2022-03, the three statewide e-filing lines and 13-40-112(2) and 113.5(1)(b), (e) all match. The fee-waiver question is "for the courts", with a safe course. The December 10-11 parenthetical points to the closures row, which my fix makes carry the mailing step.

### crt-co-gilpin-closures: SERIOUS (after a filing on December 9 or 10, 2026, the next-business-day mailing could be put off to December 14)
Everything rounds 1 and 2 built holds (see above). One step is missing: 13-40-112(4) excludes only Saturdays, Sundays and legal holidays, so mailing must not wait for the court to reopen.

Replace (rule):
> (the window crt-co-gilpin-clerk-filing gives for filing with a fee) or earlier;

with:
> (the window crt-co-gilpin-clerk-filing gives for filing with a fee) or earlier; if you file an eviction on Wednesday, December 9 or Thursday, December 10, mail the summons and complaint first-class to the tenant at the premises the day you file, or at the latest the next weekday (Thursday, December 10 or Friday, December 11), without waiting for the court to reopen: the statute's 'business days' exclude only 'Saturdays, Sundays, and legal holidays' (C.R.S. 13-40-112(2), (4)), neither closure day is a legal holiday C.R.S. 24-11-101(1) lists, and whether a day the court is closed counts as one there is for the courts;

Replace (quote):
> backward when measured before an event.

with:
> backward when measured before an event. [...] In addition, the plaintiff shall mail, no later than the next business day following the day on which the plaintiff files the complaint, a copy of the summons, or, in the event that an alias summons is issued, a copy of the alias summons, and a copy of the complaint to the defendant at the premises by postage prepaid, first-class mail. [...] For purposes of this section, "business days" means any calendar day excluding Saturdays, Sundays, and legal holidays.

Replace (citation):
> C.R.S. 24-11-101(1)-(2), 24-11-110; C.R.C.P. 306(a)

with:
> C.R.S. 13-40-112(2), (4), 24-11-101(1)-(2), 24-11-110; C.R.C.P. 306(a)

(Both new quote pieces are verbatim in the official 2026 title 13, and the first is already in the returns row's quote. The quote's old text occurs once in this row's `quote`; it also occurs in two other rows' quotes.)

### crt-co-gilpin-returns-not-published: MINOR (its mailing step needs the same pointer around the closure)
The returns row's facts, its statute and rule pieces, its counting sentence (December 10 treated as closed in a count back) and its course are otherwise right and safe. Its mailing step is the general one, so it gets a pointer to the closures fix:

Replace (rule):
> mail the summons and complaint first-class yourself by the next business day after filing;

with:
> mail the summons and complaint first-class yourself by the next business day after filing (if you file on December 9 or 10, 2026, by the next weekday even though the court is closed December 11, crt-co-gilpin-closures);

### crt-co-gilpin-remote: OK
These match the page: the prior-approval sentence, the codes 2663 737 7343 and 921 283 125, the bridge 720-650-7664 and the livestream warning. The statute controls in a residential county court eviction, and the course is safe under every reading. The disconnection call is a contact for reconnecting, not a referral with questions.

### crt-co-gilpin-self-help: OK
These all match the county page and the Judges and Staff page:
- the "applies to both" line and the 1:30 p.m. Resource Center hours;
- the address, email and phone;
- the interpreter (Picado, 720-772-2752);
- the pro se transcript email;
- the Important Links;
- the corporate officer caption.

### crt-co-gilpin-mediation-not-published: OK
This is the VERIFIED Archuleta statewide text, with the Gilpin listing sentence and Jefferson's Division H practice confined to Jefferson (word diff). Every piece is verbatim.

### crt-co-gilpin-sheriff-service-not-published: OK
This is the VERIFIED Archuleta row with the county names, the 1st JD orders clause and the returns pointer changed (word diff). Every piece is verbatim with the annotations cut.

### crt-co-gilpin-sheriff-writ-not-published: OK
This is the VERIFIED Archuleta row with the county names and the service pointer changed (word diff). Every piece is verbatim.

### crt-co-gilpin-sc-not-published: OK
Round 1's magistrate sentence is right. Both overview passages are in the quote, and who hears a case is left to the court's papers. These are right:
- the venue and representation statements;
- Rules 504(a), 507, 511(b), 515(a) and 519;
- 13-6-410, with the statute controlling and the rest "for the courts";
- 30-1-104(1)(b.5);
- the 15-day count, which handles December 12-13 by the general method, with December 10 treated as closed.

There is no eviction mailing step in small claims.

## Contacts
All 5 are checked against the location, county, Judges and Staff, Collections D01 and virtual courtroom pages:
- the street and mailing addresses;
- 303-582-5522 and the fax;
- the email;
- the hours and both payment windows;
- the closure days;
- the Resource Center and the interpreter;
- the judges and the district judges;
- the meeting codes.

The clerk row's how-to-file ("so the filing day is known for the next-business-day mailing") and its notes pointer to `crt-co-gilpin-closures` stay right once the closures fix is applied. No edits.

## Rows I propose changing
- `crt-co-gilpin-closures` (rule, quote, citation)
- `crt-co-gilpin-returns-not-published` (rule)

## For Claude Code's rule 80 reads
- C.R.S. 13-40-112(2) and (4) (official 2026 title 13): the "next business day" mailing and the definition of "business days".
- C.R.S. 24-11-101(1) (that neither December 10 nor December 11, 2026 is a listed legal holiday) and 24-11-110 (filing, appearance or return at a public office; mailing isn't one).
- C.R.C.P. 306(a)(2)'s "As used in this Rule", and 306(a)(1)'s "or by an applicable statute" (why the closed-day reading for the mailing is left to the courts).
- C.R.C.P. 355(b) (a default for possession needs service complete under 13-40-112), for the stakes.
