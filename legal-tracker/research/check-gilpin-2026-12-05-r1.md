# Independent check, round 1: Gilpin County Court and its Small Claims Division

Staging file: `legal-tracker/research/staging/court-gilpin.csv` (9 rows, all NEEDS_REVIEW): 8 rows for Gilpin County Court (two of them statute-only sheriff rows) and 1 for its Small Claims Division. No district rows: the `crt-co-1jd-*` rows are VERIFIED from the Jefferson unit. I also checked the 5 proposed contacts in `~/court-corpus-build/CO/courts/gilpin/CONTACTS-PROPOSED.csv`. I checked it on 2026-12-05 from disk only. I fetched nothing, ran no backend tests, didn't use git and edited nothing but this report. I didn't draft the rows. I read every row whole (`rule`, `quote`, `citation`, `notes`) and the drafter's "Gilpin: drafting (2026-12-05)" section of `decision-log-CO.md`.

**Counts: 9 checked. OK 7, MINOR 1, SERIOUS 1** (4 staging edits; 1 contact edit).

The findings:
- **Closures (SERIOUS): the December 10-11 dated course has two gaps.**
  1. *Counting back.* The course says a period counted back "whose last day falls on December 10 or 11" must be finished by Wednesday, December 9. A count back whose last day falls on Saturday, December 12 or Sunday, December 13 also moves back past the closure under C.R.C.P. 306(a)(1)'s "continuing to count ... backward": Sunday 13, Saturday 12 and Friday 11 (closed) don't count, and Thursday 10 is open or closed depending on the reading the row itself leaves to the courts. This happens in real cases: service "at least fifteen days prior to the trial date" (C.R.C.P. 504(a)) for a small claims trial on Monday, December 28, 2026 has its last day on Sunday, December 13, so it's due by December 10 under one reading and December 9 under the other, not December 11 or 12. A landlord reading the row's dated list would see nothing about December 12 or 13 and could serve late. (The 7-day and 14-day counts from a weekday event always land on a weekday, so only the 15-day count can land on a weekend.) The returns and small claims rows state the general method and treat December 10 as closed, so they come out right.
  2. *Hearings set during the closure.* The course has the landlord phone the Clerk's Office or go to the window "the first business day after the closure". It doesn't apply C.R.S. 24-11-110, which the row quotes: an appearance or return due on a day the office "is closed" "shall stand continued to the next succeeding full business day ... at the same time and place". For a December 11 eviction return, that's Monday, December 14 at the original time. A landlord who only phones that day could be absent when a continued return is called. For a morning hearing on December 10, the court opens at noon that day. That noon opening is "the first day the courthouse is open following the closure" (2016-13 II.C), and a court could also treat it as a delayed opening and hear the morning docket that afternoon. Waiting until December 14 to call is unsafe either way. The fix gives a course that is safe under every reading: be at the window when the court opens, and be present at the original time on the statute's continued day. The statute controls; the order's phone call stays as an addition.
  3. *Smaller point.* "File that afternoon (the clerk's office closes at 4:00 p.m.)" doesn't match the clerk row's course. That course files with a fee between 9:00 a.m. and 3:30 p.m., the payment window.
- **Small claims (MINOR; question 4).** The overview's sentence "The magistrates handle small claims, ..." comes right after "9 full time judges and 1.7 magistrates assigned to Jefferson County Court and a .75 judge in Gilpin County Court". It gives Gilpin County Court no magistrate figure. The row's notes see this, but the rule presents the sentence as if it described Gilpin. The fix says where the sentence sits and leaves who hears the case to the court's papers. The Rule 511(b) course is conditional ("if a magistrate hears a case") and is right as written.

What I did:
- **Quotes.** I used my own script (`python3 -I`, paths as arguments, in `/tmp/claude-1000/s/688424418302/scratchpad/gchk/qc.py`), not the drafter's.
  - **Normalization:** NFKC; curly quotes and dashes folded; soft hyphens, zero-width spaces, BOMs, no-break spaces and form feeds handled; whitespace collapsed. Each quote was split on `[...]`, and each piece was tried three ways: as is, with a hyphen at a line break joined, and with that hyphen kept.
  - **Sources:** the Gilpin `txt/` pages (the two search pages left out), including `media-6302.ocr.txt`; `grand/txt/holidays.txt`; `eagle/txt/e-filing-non-attorneys.txt`; the Jefferson `ocr/` and `txt/` files; every `rules/lexis/` file cut at "Annotations"; C.R.S. 2026 titles 13, 24, 30 and 38, with page headers removed and each ANNOTATION block cut to the next section heading.
  - **All 172 pieces found, 0 missing.** Two pieces match only with the line-break hyphen kept ("victim-survivor" in 13-40-110(3.5) and 122(1)(a.5)). They're right as quoted.
  - **2016-13 II.A(b) against page 2's image** (`jefferson/ocr/cjo-2016-13-closures-2.png`, read at full size). The Gilpin paragraph matches word for word ("Clerk's Office via telephone the first business day following the closure", "rescheduled to the next date available to the Court", "via mail"), and so do II.A, II.B and II.C ("the days docket" is the order's own spelling). The page 3 OCR gives III.E(b)-(c) (8:00-10:00 matters at 10:00 a.m.; later matters at their scheduled time) as quoted.
  - **Planted negatives: 31 near misses, 30 caught:**
    - 8:00 clerk opening; a transposed fax number; 4:30 payment close; telephone payments "ACCEPTED"; ext 22706;
    - a 10:00 am opening on December 10; closed December 12; a Tuesday reopening; Gilpin parties "must appear in person"; a hearing "dismissed"; a noon delayed-opening rule;
    - transposed Lane and Tims meeting codes; a transposed phone bridge; "a .5 judge"; magistrates "assigned to Gilpin County Court"; magistrates handling "evictions";
    - a transposed interpreter phone; transcript requests "e-filed"; represented parties filing on paper; e-filing allowed with a fee waiver;
    - five days in 13-40-111(1); ten days in Rule 504(a); 21 days in Rule 312(a); 24-11-110 at "a different time and place"; 306(a)(2) "when the court is open"; Suite 100; audio copies "will be provided";
    - two annotation-only pieces (title 13's "An actual appearance always cures a", title 30's "This section is penal and must be"), present in the raw files and not found after the cut.
    - The one negative found, "Monday through Thursday from 7:30 a.m. - 3:30 p.m.", isn't a miss. It is the Jefferson Local Forms page's older wording (`jefferson/txt/local-forms-and-legal-resources.txt`), which the VERIFIED `crt-co-jefferson-self-help` row already records. The Gilpin page gives 1:30 p.m., as the row says.
  - **Inside `rule`:** every passage in single quotes is in its row's own quote (machine-checked).
  - **With my edits applied to a scratch copy:** every old text occurs once in its field and once in the file. Every quote piece is still found (my new rule text adds no single-quoted passage that isn't in the quote).
- **Pointers.** All 103 mentions of `crt-`, `co-` and `edu-` ids in `rule`, `notes`, `citation` and `lease_row` resolve to court-rules-CO.csv, the staging file or lease-clauses.csv.
- **Dates.** Recomputed: Thursday, December 10; Friday, December 11; Wednesday, December 9; Monday, December 14, 2026; Monday, December 28, 2026; Friday, June 18, December 24 and December 31, 2027.
- **Listing.** I scanned the order titles on `cjo-list-p0` to `p10` for remote, virtual, mediation, service, small claims, eviction, return, closure and delay. The only hits are the orders the rows and the Jefferson unit already account for: 2016-13; 2019-07, whose body (read in the Jefferson OCR) is about traffic and misdemeanor return dates through JEFFCOM only; 2020-05 and 2020-20, spent; 2018-09, a district civil sale motion. 2019-06 ¶4 (cross-assignment of county judges when the Gilpin judge is unavailable) is about who hears a case only, as the notes say.

## Answers to the drafter's questions
1. **December 10 treatment and II.A(b).** Partly. Counting forward from an event, treating December 10 as open (file by that afternoon) is safe under both readings. Counting back, treating it as closed is safe too. Leaving the question itself "for the courts" is right. But the counting-back list misses last days on December 12-13, and the hearing course doesn't follow 24-11-110 or account for the noon opening (see the closures finding). II.A(b) is quoted correctly from the page image. Read with II.C, it gives a phone call or a trip to the window. For a morning hearing on December 10, the first time "the courthouse is open following the closure" is noon that day, not December 14.
2. **".75 judge".** "Less than one full-time judge" is a fair statement of ".75 judge in Gilpin County Court". It supports the course of having the clerk issue the summons, as Archuleta's part-time judge did, especially with no civil return day published.
3. **Payment window and mail filing.** Yes. 9:00 a.m. to 3:30 p.m. falls inside the location page's payment window, the Collections page's 8-5 and the clerk's 9-4. The location page prints "Clerk of The Combined Court" under Collections and Payments, and it's the only mailing address published. Mailing a money or small claims complaint there, with a check or money order, matches the VERIFIED Archuleta, Las Animas and Rio Grande handling. A new eviction stays at the counter.
4. **The overview's magistrate sentence.** Its context is Jefferson's (see the small claims finding). The Rule 511(b) course is right.
5. **2019-17 and 2020-19.** Right to leave them as a district lead. They're on both listings and aren't orders that Gilpin's listing adds. Note that `jefferson/txt/cjo-2020-19-electronic-devices.txt` exists (the scan has no text layer and wasn't OCR'd), so the targeted fix will need OCR.

### crt-co-gilpin-clerk-filing: OK
Address, phone, fax, email, ext 22760, hours, dockets at 8:30, the mailing address, the payment hours on both pages, the payment types, no telephone payments, mail by check or money order, the payment-plan fee scope, the 2022-03 pieces, the statewide e-filing lines and 13-40-112(2) and 113.5(1)(b), (e) all match their sources. "Whether the fee-waiver line meshes ... is for the courts" is the course used in earlier units. The December 10-11 parenthetical fits the 9:00-3:30 window (in effect, noon to 3:30 on December 10). No route to the clerk for questions.

### crt-co-gilpin-closures: SERIOUS (count-back days of December 12-13 left out; a hearing set during the closure isn't handled under C.R.S. 24-11-110 or the noon opening)
Replace (rule):
> file that afternoon (the clerk's office closes at 4:00 p.m.) or earlier;

with:
> file that afternoon between noon and 3:30 p.m. (the window crt-co-gilpin-clerk-filing gives for filing with a fee) or earlier;

Replace (rule):
> whose last day falls on December 10 or 11, finish by Wednesday, December 9; if your hearing was set for December 11, or for the morning of December 10 and the court's papers don't reset it, call the Clerk's Office at 303-582-5522 the first business day after the closure (Monday, December 14, for December 11) to reschedule, after conferring with the tenant on alternative dates, or go to the window that day, and watch the mail for a new date;

with:
> whose last day falls on any day from Thursday, December 10 through Sunday, December 13, finish by Wednesday, December 9 (a last day on the Saturday or Sunday also moves back past the closure: service at least 15 days before a small claims trial on Monday, December 28, 2026 is due by December 9, not December 11); if your hearing was set for the morning of December 10 and the court's papers don't reset it, be at the courthouse when it opens at noon that day and go to the window to be added to that day's docket or rescheduled, and if it isn't reset there, also be at the courthouse at the hearing's original time on Monday, December 14 (the next full business day under C.R.S. 24-11-110); if your hearing was set for December 11 and the court's papers don't reset it, be at the courthouse by the hearing's original time on Monday, December 14, when 24-11-110 continues it, and go to the window to be added to that day's docket or rescheduled, rather than only phoning (you may also call the Clerk's Office at 303-582-5522 that morning, after conferring with the tenant on alternative dates); after any reset, watch the mail for the new date;

Replace (notes):
> December 12 and 13, 2026 are a Saturday and Sunday.

with:
> December 12 and 13, 2026 are a Saturday and Sunday, so a period counted back whose last day falls on either also moves back past the closure (C.R.C.P. 306(a)(1)); a 15-day small claims count from a Monday trial is the one that can land there.

Note for the applier: the same weekend gap is in the VERIFIED `crt-co-archuleta-closures` row ("whose last day falls on December 24 or 25, finish by Wednesday, December 23" leaves out a last day on Saturday, December 26 or Sunday, December 27, 2026, for example 15 days before a small claims trial on Monday, January 11, 2027). That is a lead for a targeted fix to that row and to any closures row built on the same sentence, not part of this unit.

### crt-co-gilpin-returns-not-published: OK
The "Return Date Information" line is criminal (bond). 2019-07's title is Jefferson's, and its body covers traffic and misdemeanor cases only. ".75 judge" is fairly put. The statute and rule pieces match: 303.1(b); 13-40-111(1) 7-14 days; 112(1)-(3); 304(b)(2), (c); 115(1); 355(a)-(b); 113(4)(a); 312(a) 63 and 14 days; 306(a)(1)-(2); 24-11-101(1)-(2). The counting sentence states the general count-back method and treats December 10 as closed, so it handles December 12-13 correctly. The course is safe under every reading.

### crt-co-gilpin-remote: OK
The meeting codes (2663 737 7343; 921 283 125), the bridge 720-650-7664, the prior-approval sentence and the livestream warning match the page. The statute controls in residential county court evictions, as in the VERIFIED Archuleta and Grand rows. The course is unchanged from theirs except for the Gilpin numbers.

### crt-co-gilpin-self-help: OK
The "applies to both" line, the Resource Center hours (1:30 p.m. on the Gilpin page), address, email, phone, the interpreter (Francisco Picado, 720-772-2752), the transcript email, the Important Links and the corporate officer caption all match. The course sends the landlord to the Resource Center for forms and procedure, and to an attorney for legal questions.

### crt-co-gilpin-mediation-not-published: OK
No order on the listing is titled as a mediation order. The 13-40-110(1)(a), (d) and 13-22-311(1), (3), (4) pieces match the VERIFIED Archuleta wording. The course keeps the request with the Office of Dispute Resolution.

### crt-co-gilpin-sheriff-service-not-published: OK
The VERIFIED Archuleta row with the court names changed. Every piece of 30-1-104, 105.5, 106, 108, 109, 116 and 30-10-515 was found in the official text with annotations cut. The open questions are stated as "for the courts", each with a cautious course.

### crt-co-gilpin-sheriff-writ-not-published: OK
Same source as the service row. 13-40-115(3) (49 days), 122(1)-(4), (2.5), 30-1-104(1)(gg), (1.5), 38-20-102(3)(a) and 38-20-116(1)-(2) all match.

### crt-co-gilpin-sc-not-published: MINOR (the overview's magistrate sentence is presented as if about Gilpin)
Replace (rule):
> and the 1st JD's January 2026 overview says 'The magistrates handle small claims, traffic infractions, protection orders and 48-hour bond hearings.'; if a magistrate hears a case,

with:
> and the 1st JD's January 2026 overview, right after '9 full time judges and 1.7 magistrates assigned to Jefferson County Court and a .75 judge in Gilpin County Court', says 'The magistrates handle small claims, traffic infractions, protection orders and 48-hour bond hearings.', with no magistrate figure for Gilpin County Court, so whether a judge or a magistrate hears a Gilpin small claims case is set by the court's papers in the case; if a magistrate hears a case,

(Both quoted passages are already in the row's quote.) Everything else is right:
- the venue, representation, 504(a), 507, 515(a) and 30-1-104(1)(b.5) pieces;
- the recordings sentence, which is the VERIFIED 1st JD wording, with the statute controlling and the rest "for the courts";
- the counting sentence, which handles December 12-13 through the general method.

## Contacts (`CONTACTS-PROPOSED.csv`)
All 5 checked against the pages: the addresses, the mailing address, phones, fax, email, hours, both payment windows, the judges' names, the four district judges and Chief Judge Pilkington (judges-staff and virtual pages), the interpreter and the collections email. One edit so the clerk row agrees with the closures fix:

Replace (notes, Gilpin County Court clerk row):
> Hearings set on a closure day: call the Clerk's Office the first business day after (CJO 2016-13; crt-co-gilpin-closures).

with:
> Hearings set on a closure day: see crt-co-gilpin-closures (CJO 2016-13's call or window on the first day the court is open after the closure; C.R.S. 24-11-110 continues an appearance to the next full business day at the same time).
