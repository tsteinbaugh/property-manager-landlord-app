# Filing a new eviction by mail, against C.R.S. 13-40-112(2): targeted check (2026-12-05)

This is a read-only check of the VERIFIED rows in `legal-tracker/research/court-rules-CO.csv` (696 rows, all VERIFIED). It follows the lead in the decision log's "Las Animas and the 3rd JD: round 1 applied": VERIFIED clerk-filing rows that let a new eviction be filed by mail may need the same 13-40-112(2) caution as `crt-co-las-animas-clerk-filing`. Nothing was fetched. The scripts are in `/tmp/claude-1000/s/955936699601/scratchpad/chk-mailfiling/`.

## Search

1. `search.py` found 191 VERIFIED rows whose `rule` matches `\b(mail(?:ed|ing|s)?|by post|drop[- ]?box|drop[- ]?slot|night (?:drop|depository)|fax(?:ed|es|ing)?|facsimile)\b`, case ignored.
2. `narrow.py` split each rule into clauses at `.` and `;`, and kept the clauses where that pattern and a filing word (`file|files|filed|filing|submit|deliver(ed)?|bring|send|sent`) both appear. That left 129 rows. Most are sheriff rows: papers mailed to the sheriff, or the landlord's own 13-40-112(2) mailing.
3. I read the whole "For a landlord" course of every `filing-method` row (50), plus `crt-co-chaffee-returns` and `crt-co-boulder-fed-filing-deadline-cap`, and every mail, fax and email clause of the rest of each.
4. `evict-clauses.py` checked every VERIFIED row outside `filing-method` for a clause with a channel word (mail, drop box, fax, facsimile, courier), an eviction word (`eviction|FED|complaint|new case|start|open`) and a filing word, and I read those clauses. None offers to file a new eviction by mail. They are all the landlord's own 13-40-112(2) mailing (sheriff and returns rows), a tenant's answer, or small claims.

Email was outside this check. No VERIFIED row offers email for a new eviction: the Moffat, Routt, Delta, 14th JD and 21st JD rows limit email to papers in an existing case.

## The rule

C.R.S. 13-40-112(2), in the 2026 text (`~/local-corpus-build/CO/_state/statutes/crs2026-title-13.txt`, annotations cut), after the posting sentence: "In addition, the plaintiff shall mail, no later than the next business day following the day on which the plaintiff files the complaint, a copy of the summons, or, in the event that an alias summons is issued, a copy of the alias summons, and a copy of the complaint to the defendant at the premises by postage prepaid, first-class mail." Subsection (4) defines business days, and (3) requires service at least seven days before the appearance day.

## Is filing a new eviction by mail unsafe?

Yes, unless posting is avoided, and a landlord can't know before filing that it will be. Three reasons:
- **The deadline runs from the filing day, which a landlord who mails the complaint doesn't know.** The VERIFIED sheriff rows (for example `crt-co-pueblo-sheriff-civil-service`, `crt-co-mesa-sheriff-pamphlet-summons`, `crt-co-jefferson-sheriff-summons-service` and `crt-co-otero-sheriff-eviction-not-published`) tell the landlord to mail the papers by the next business day after filing in every case, because by then nobody knows whether posting will be needed. A landlord who mailed the complaint can't follow that course.
- **The summons as issued arrives too late.** Under C.R.C.P. 303.1(b) (`co-rule-303-1-fed-summons-issue`), a summons can be issued only after the case is docketed, and it "shall not be served on a defendant unless it includes the case number". The 13-40-112(2) mailing includes "a copy of the summons". JDF 100 says to mail the copies "(with a case number and return date) ... immediately after you file with the Court (by the next business day)". A landlord without an attorney who mails the complaint gets the clerk-issued summons and its case number back only by return mail: after the filing day, and usually after the next business day. JDF 102 doesn't show the filing date either. Its only date is the "Dated" line beside the clerk's or attorney's signature.
- **No register of actions fills the gap.** No VERIFIED row or saved statewide page names a register-of-actions lookup that would tell a landlord the filing day. JDF 102 says filed documents "can only be seen by the parties". Even with a lookup, the case would have to show up before the next business day ends.

Filing at the counter solves all three: the landlord knows the filing day and leaves with the issued summons. E-filing can't start an eviction for a landlord without an attorney: the statewide E-Filing for Non-Attorneys page says "An Eviction case cannot be started in CCE. It must be filed with the court first." So the counter is the fix, as in Las Animas. These courses are for a landlord without an attorney, so an attorney's e-filing doesn't come up. Jefferson's course is for any landlord, and its fix sends a new eviction to the window.

**Statewide rows:** no VERIFIED statewide row offers to file a new eviction by mail. `co-form-jdf100-file-in-property-county` says to file "at the courthouse in the county where the rental home is located". `crt-co-summons-service` and `co-form-jdf100-posting-no-money-judgment` state the next-business-day mailing correctly.

**Las Animas:** `crt-co-las-animas-clerk-filing` in `staging/court-las-animas.csv` (read only, NEEDS_REVIEW) now reads "...; file a new eviction at the counter, so you know the day it is filed, since you must mail the summons and complaint to the tenant by the next business day after filing (C.R.S. 13-40-112(2)); a money or small claims complaint may instead be mailed to the courthouse (...) early enough to arrive before any deadline; ...". Its quote puts the 13-40-112(2) sentence just before "[...] A pro se defendant may file an answer electronically", and its citation reads "C.R.S. 13-40-112(2), 13-40-113.5(1)(b), (e)". The fixes below use the same wording and placement. Jefferson's and El Paso's quotes have no 13-40-113.5 piece, so for those two the sentence goes at the end of the quote.

**Grading:** every finding is MINOR, as in Las Animas round 1. No row misstates the law; the courses are incomplete. But a landlord who follows one and then has to post can miss 13-40-112(2).

## FINDINGS

### crt-co-montezuma-clerk-filing: MINOR (the course lets a new eviction be mailed to the court)

Now: "bring a new eviction, money or small claims complaint ... to the clerk's counter ..., or mail it early enough to arrive before any deadline". This is the Las Animas course before its fix. The course names no mailing address, so the fix names none.

In `rule`, replace:
> , or mail it early enough to arrive before any deadline;
with:
> ; file a new eviction at the counter, so you know the day it is filed, since you must mail the summons and complaint to the tenant by the next business day after filing (C.R.S. 13-40-112(2)); a money or small claims complaint may instead be mailed early enough to arrive before any deadline;

In `quote`, replace:
> [...] A pro se defendant may file an answer electronically
with:
> [...] In addition, the plaintiff shall mail, no later than the next business day following the day on which the plaintiff files the complaint, a copy of the summons, or, in the event that an alias summons is issued, a copy of the alias summons, and a copy of the complaint to the defendant at the premises by postage prepaid, first-class mail. [...] A pro se defendant may file an answer electronically

In `citation`, replace:
> C.R.S. 13-40-113.5
with:
> C.R.S. 13-40-112(2), 13-40-113.5

### crt-co-eagle-clerk-filing: MINOR (the course lets a new eviction be mailed to P.O. Box 597)

Now: "... or to El Jebel during its hours, or mail it to P.O. Box 597 early enough to arrive before any deadline", for a new eviction. The fix says "at a counter" because the course names two (Eagle and El Jebel).

In `rule`, replace:
> , or mail it to P.O. Box 597 early enough to arrive before any deadline;
with:
> ; file a new eviction at a counter, so you know the day it is filed, since you must mail the summons and complaint to the tenant by the next business day after filing (C.R.S. 13-40-112(2)); a money or small claims complaint may instead be mailed to P.O. Box 597 early enough to arrive before any deadline;

In `quote`, replace:
> [...] A pro se defendant may file an answer electronically
with:
> [...] In addition, the plaintiff shall mail, no later than the next business day following the day on which the plaintiff files the complaint, a copy of the summons, or, in the event that an alias summons is issued, a copy of the alias summons, and a copy of the complaint to the defendant at the premises by postage prepaid, first-class mail. [...] A pro se defendant may file an answer electronically

In `citation`, replace:
> C.R.S. 13-40-113.5
with:
> C.R.S. 13-40-112(2), 13-40-113.5

### crt-co-teller-clerk-filing: MINOR (the course lets a new eviction be mailed to P.O. Box 997)

Now: "... or mail it to P.O. Box 997 early enough to arrive before any deadline", for a new eviction.

In `rule`, replace:
> , or mail it to P.O. Box 997 early enough to arrive before any deadline;
with:
> ; file a new eviction at the counter, so you know the day it is filed, since you must mail the summons and complaint to the tenant by the next business day after filing (C.R.S. 13-40-112(2)); a money or small claims complaint may instead be mailed to P.O. Box 997 early enough to arrive before any deadline;

In `quote`, replace:
> [...] A pro se defendant may file an answer electronically
with:
> [...] In addition, the plaintiff shall mail, no later than the next business day following the day on which the plaintiff files the complaint, a copy of the summons, or, in the event that an alias summons is issued, a copy of the alias summons, and a copy of the complaint to the defendant at the premises by postage prepaid, first-class mail. [...] A pro se defendant may file an answer electronically

In `citation`, replace:
> C.R.S. 13-40-113.5
with:
> C.R.S. 13-40-112(2), 13-40-113.5

### crt-co-lake-clerk-filing: MINOR (the course lets a new eviction be mailed to PO Box 55)

Now: "... or mail it to PO Box 55 early enough to arrive before any deadline", for a new eviction.

In `rule`, replace:
> , or mail it to PO Box 55 early enough to arrive before any deadline;
with:
> ; file a new eviction at the counter, so you know the day it is filed, since you must mail the summons and complaint to the tenant by the next business day after filing (C.R.S. 13-40-112(2)); a money or small claims complaint may instead be mailed to PO Box 55 early enough to arrive before any deadline;

In `quote`, replace:
> [...] A pro se defendant may file an answer electronically
with:
> [...] In addition, the plaintiff shall mail, no later than the next business day following the day on which the plaintiff files the complaint, a copy of the summons, or, in the event that an alias summons is issued, a copy of the alias summons, and a copy of the complaint to the defendant at the premises by postage prepaid, first-class mail. [...] A pro se defendant may file an answer electronically

In `citation`, replace:
> C.R.S. 13-40-113.5
with:
> C.R.S. 13-40-112(2), 13-40-113.5

### crt-co-summit-clerk-filing: MINOR (the course lets a new eviction be mailed to P.O. Box 269)

Now: "... or mail it to P.O. Box 269 early enough to arrive before any deadline", for a new eviction.

In `rule`, replace:
> , or mail it to P.O. Box 269 early enough to arrive before any deadline;
with:
> ; file a new eviction at the counter, so you know the day it is filed, since you must mail the summons and complaint to the tenant by the next business day after filing (C.R.S. 13-40-112(2)); a money or small claims complaint may instead be mailed to P.O. Box 269 early enough to arrive before any deadline;

In `quote`, replace:
> [...] A pro se defendant may file an answer electronically
with:
> [...] In addition, the plaintiff shall mail, no later than the next business day following the day on which the plaintiff files the complaint, a copy of the summons, or, in the event that an alias summons is issued, a copy of the alias summons, and a copy of the complaint to the defendant at the premises by postage prepaid, first-class mail. [...] A pro se defendant may file an answer electronically

In `citation`, replace:
> C.R.S. 13-40-113.5
with:
> C.R.S. 13-40-112(2), 13-40-113.5

### crt-co-chaffee-clerk-filing: MINOR (the course lets a new eviction be mailed to P.O. Box 279, against crt-co-chaffee-returns' own advice)

Now: "... or mail it to P.O. Box 279 early enough to arrive before any deadline", for a new eviction. The VERIFIED `crt-co-chaffee-returns` already says to file an eviction "at the clerk's window if you can (the window runs from the day the clerk issues the summons, which isn't known in advance for a mailed complaint)", and to mail "by the next business day after filing". The clerk row should agree with it. The fix uses "window", the row's own word.

In `rule`, replace:
> , or mail it to P.O. Box 279 early enough to arrive before any deadline;
with:
> ; file a new eviction at the window, so you know the day it is filed, since you must mail the summons and complaint to the tenant by the next business day after filing (C.R.S. 13-40-112(2)); a money or small claims complaint may instead be mailed to P.O. Box 279 early enough to arrive before any deadline;

In `quote`, replace:
> [...] A pro se defendant may file an answer electronically
with:
> [...] In addition, the plaintiff shall mail, no later than the next business day following the day on which the plaintiff files the complaint, a copy of the summons, or, in the event that an alias summons is issued, a copy of the alias summons, and a copy of the complaint to the defendant at the premises by postage prepaid, first-class mail. [...] A pro se defendant may file an answer electronically

In `citation`, replace:
> C.R.S. 13-40-113.5
with:
> C.R.S. 13-40-112(2), 13-40-113.5

### crt-co-moffat-clerk-filing: MINOR (the course lets a new eviction be mailed to the court)

Now: "... or mail it there with a check or money order early enough to arrive before any deadline", for a new eviction. Email is offered only for later papers, so it doesn't arise here.

In `rule`, replace:
> , or mail it there with a check or money order early enough to arrive before any deadline;
with:
> ; file a new eviction at the counter, so you know the day it is filed, since you must mail the summons and complaint to the tenant by the next business day after filing (C.R.S. 13-40-112(2)); a money or small claims complaint may instead be mailed there with a check or money order early enough to arrive before any deadline;

In `quote`, replace:
> [...] A pro se defendant may file an answer electronically
with:
> [...] In addition, the plaintiff shall mail, no later than the next business day following the day on which the plaintiff files the complaint, a copy of the summons, or, in the event that an alias summons is issued, a copy of the alias summons, and a copy of the complaint to the defendant at the premises by postage prepaid, first-class mail. [...] A pro se defendant may file an answer electronically

In `citation`, replace:
> C.R.S. 13-40-113.5
with:
> C.R.S. 13-40-112(2), 13-40-113.5

### crt-co-routt-clerk-filing: MINOR (the course lets a new eviction be mailed to the court)

The same text as Moffat: "... or mail it there with a check or money order early enough to arrive before any deadline", for a new eviction.

In `rule`, replace:
> , or mail it there with a check or money order early enough to arrive before any deadline;
with:
> ; file a new eviction at the counter, so you know the day it is filed, since you must mail the summons and complaint to the tenant by the next business day after filing (C.R.S. 13-40-112(2)); a money or small claims complaint may instead be mailed there with a check or money order early enough to arrive before any deadline;

In `quote`, replace:
> [...] A pro se defendant may file an answer electronically
with:
> [...] In addition, the plaintiff shall mail, no later than the next business day following the day on which the plaintiff files the complaint, a copy of the summons, or, in the event that an alias summons is issued, a copy of the alias summons, and a copy of the complaint to the defendant at the premises by postage prepaid, first-class mail. [...] A pro se defendant may file an answer electronically

In `citation`, replace:
> C.R.S. 13-40-113.5
with:
> C.R.S. 13-40-112(2), 13-40-113.5

### crt-co-22jd-ao-2026-02-paper-filings: MINOR (the course lets any filing, a new eviction included, go by U.S. mail or courier)

Now: "For a landlord without an attorney in the 22nd JD: file at the counter or by U.S. mail or courier". That covers a new eviction in Montezuma and Dolores. A courier gives a delivery date, but the issued summons still comes back only by return mail (see below), so the fix keeps courier for other papers.

In `rule`, replace:
> file at the counter or by U.S. mail or courier (once
with:
> file a new eviction at the counter, so you know the day it is filed, since you must mail the summons and complaint to the tenant by the next business day after filing (C.R.S. 13-40-112(2)); file other papers at the counter or by U.S. mail or courier (once

In `quote`, replace:
> [...] A pro se defendant may file an answer electronically
with:
> [...] In addition, the plaintiff shall mail, no later than the next business day following the day on which the plaintiff files the complaint, a copy of the summons, or, in the event that an alias summons is issued, a copy of the alias summons, and a copy of the complaint to the defendant at the premises by postage prepaid, first-class mail. [...] A pro se defendant may file an answer electronically

In `citation`, replace:
> C.R.S. 13-40-113.5
with:
> C.R.S. 13-40-112(2), 13-40-113.5

### crt-co-jefferson-pro-se-filing: MINOR (the course lets a new eviction be mailed or left in the drop box)

Now: "For a landlord: file in person, by mail or through the drop box, or in a residential eviction through e-filing". The drop box makes this worse. The saved Clerk of Court Office page says "Filings received before business opens will be date-stamped for the previous business day". So a complaint dropped off before 7:30 a.m. is filed the day before, and the mailing is due that same day. The course also reads as if a landlord without an attorney could start an eviction by e-filing, but the statewide E-Filing for Non-Attorneys page says "An Eviction case cannot be started in CCE." One fix covers both: a new eviction goes to the window, and the other routes are kept for other papers.

In `rule`, replace:
> For a landlord: file in person, by mail or through the drop box, or in a residential eviction
with:
> For a landlord: file a new eviction in person at the first-floor civil window, so you know the day it is filed, since you must mail the summons and complaint to the tenant by the next business day after filing (C.R.S. 13-40-112(2)); file other papers in person, by mail or through the drop box, or in a residential eviction

In `quote`, replace:
> Mail pleadings via U.S. Mail to 100 Jefferson County Parkway, Golden, CO 80401
with:
> Mail pleadings via U.S. Mail to 100 Jefferson County Parkway, Golden, CO 80401 [...] In addition, the plaintiff shall mail, no later than the next business day following the day on which the plaintiff files the complaint, a copy of the summons, or, in the event that an alias summons is issued, a copy of the alias summons, and a copy of the complaint to the defendant at the premises by postage prepaid, first-class mail.

In `citation`, replace:
> C.R.S. 13-40-113.5
with:
> C.R.S. 13-40-112(2), 13-40-113.5

### crt-co-otero-clerk-filing: MINOR (the course leaves mailing open for any filing, a new eviction included)

The course says "bring a new eviction or money complaint ... to the clerk's office in Room 207", then "if you mail one, mail it early enough that a deadline doesn't ride on the mail", where "one" means any filing. The page accepts mail for cases not subject to e-filing, and the row notes the page doesn't say when a mailed paper counts as filed. The fix makes the counter the only route for a new eviction and keeps mailing for other papers.

In `rule`, replace:
> don't email a filing, since no court filing address is published, and if you mail one, mail it early
with:
> file a new eviction at the clerk's office, not by mail, so you know the day it is filed, since you must mail the summons and complaint to the tenant by the next business day after filing (C.R.S. 13-40-112(2)); don't email a filing, since no court filing address is published, and if you mail any other paper, mail it early

In `quote`, replace:
> [...] A pro se defendant may file an answer electronically
with:
> [...] In addition, the plaintiff shall mail, no later than the next business day following the day on which the plaintiff files the complaint, a copy of the summons, or, in the event that an alias summons is issued, a copy of the alias summons, and a copy of the complaint to the defendant at the premises by postage prepaid, first-class mail. [...] A pro se defendant may file an answer electronically

In `citation`, replace:
> C.R.S. 13-40-113.5
with:
> C.R.S. 13-40-112(2), 13-40-113.5

### crt-co-elpaso-pro-se-filing: MINOR (the row states para. 3's mail filing for pro se plaintiffs, which sits under 'Pro Se FEDs', with no course)

The row states "a pro se plaintiff may file in person ... or by mail". In the saved Division CVL Operations Order, para. 3 comes right after para. 2, "Pro Se FEDs (non-represented evictions)", so it reaches a pro se landlord's eviction. The row has no course, so the fix adds one closing sentence. It keeps the order's mail route, with the fee, for money complaints (para. 5(e)).

In `rule`, replace:
> Statewide e-filing: co-cjd-11-01-efile-return-date.
with:
> Statewide e-filing: co-cjd-11-01-efile-return-date. For a landlord without an attorney: file a new eviction in person in Room S101, so you know the day it is filed, since you must mail the summons and complaint to the tenant by the next business day after filing (C.R.S. 13-40-112(2)); a money complaint may instead be mailed to the Clerk of Court with the filing fee early enough to arrive before any deadline.

In `quote`, replace:
> in and drop off your documents, we suggest you come in between 1 pm & 4 pm.
with:
> in and drop off your documents, we suggest you come in between 1 pm & 4 pm. [...] In addition, the plaintiff shall mail, no later than the next business day following the day on which the plaintiff files the complaint, a copy of the summons, or, in the event that an alias summons is issued, a copy of the alias summons, and a copy of the complaint to the defendant at the premises by postage prepaid, first-class mail.

In `citation`, replace:
> County Court page, Courthouse Hours
with:
> County Court page, Courthouse Hours; C.R.S. 13-40-112(2)

### crt-co-douglas-clerk-filing: OK (the course starts an eviction at the window and keeps mail for money and small claims cases)

### crt-co-boulder-clerk-filing: OK (the course starts an eviction at the Boulder window and keeps mail to the P.O. box for money and small claims cases)

### crt-co-fremont-clerk-filing: OK (the course brings a new eviction to the window; the page's mail route is described, not advised; only later papers may be faxed or mailed)

### crt-co-7jd-efiling-paper-fax: OK (the course files on paper at the window; a fax needs approval and never a filing that needs a fee, so it can't start an eviction)

### crt-co-chaffee-returns: OK (the course already files an eviction at the window, and says why: the summons date isn't known in advance for a mailed complaint)

### crt-co-delta-clerk-filing: OK (a new eviction goes to the clerk's office; email only for later papers in money and small claims cases; fax only with approval and never with a fee)

These were also read. Each sends a new eviction only to the counter or window, or says nothing about mail: `crt-co-pueblo-clerk-filing`, `crt-co-mesa-clerk-filing`, `crt-co-broomfield-courthouse`, `crt-co-adams-courthouse`, `crt-co-larimer-clerk-filing`, `crt-co-garfield-clerk-filing`, `crt-co-la-plata-clerk-filing`, `crt-co-montrose-clerk-filing`, `crt-co-alamosa-clerk-filing`, `crt-co-logan-clerk-filing`, `crt-co-morgan-clerk-filing`, `crt-co-weld-clerk-no-email-fax`, `crt-co-12jd-filing-efiling-hours`, `crt-co-14jd-cjo-2025-02-filings`, `crt-co-21jd-email-filing`, `crt-co-boulder-fed-filing-deadline-cap` and `crt-co-den-filing-in-person`. The district e-filing orders (`crt-co-1jd-`, `-20jd-`, `-11jd-`, `-kc-ao-2021-17`, `-weld-ao-13-06`) mention mail only for orders mailed to parties and for attorneys' paper filings.

These fixes leave alone the contacts file's `how_to_file` lines that say "by mail" for these courts. They state the court's published practice, which is how the Las Animas merge left them. Claude Code may want to align them at merge.

## Check of the fixes (machine)

`fixes.py` tested every fix against the current `court-rules-CO.csv`:
- each old text occurs exactly once in its field;
- every row is VERIFIED;
- the 13-40-112(2) sentence occurs word for word in the 2026 title 13 text, inside 13-40-112, with ANNOTATION blocks cut, whitespace collapsed, and quotes and dashes folded;
- the quote anchor "[...] A pro se defendant may file an answer electronically" occurs exactly once in each of the ten rows that use it.

The fixes were applied in memory only. This report is the only file written.

## Spot-check

1. **C.R.S. 13-40-112(1)-(4)** (2026 title 13, annotations cut). (1): personal service as in any civil action, and only personal service on a tenant who has given notice of being a victim-survivor. (2): posting only after a qualified person's diligent effort at personal service, plus the plaintiff's first-class mailing of the summons (or alias summons) and complaint to the premises "no later than the next business day following the day on which the plaintiff files the complaint". (3): service at least seven days before the appearance day. (4): business days exclude Saturdays, Sundays and legal holidays. The quoted sentence matches word for word, and `crt-co-summons-service` states it correctly.
2. **C.R.C.P. 303.1(b)** (`rules/lexis/crcp-303.1.txt`, rule text before "Annotations"; amended December 11, 2025, effective March 16, 2026). After filing and the docket fee, the clerk dockets the case and assigns a case number. A summons may be issued "at any time after the case has been docketed". All process is issued by the clerk unless the rules say otherwise. A summons "shall not be served on a defendant unless it includes the case number assigned by the court in the caption". This matches `co-rule-303-1-fed-summons-issue`, and it is why a landlord who files by mail can't have the issued summons in hand by the next business day.
3. **JDF 100 and the Jefferson drop box** (saved `forms/JDF100.pdf` and `courts/jefferson/txt/clerk-court-office.txt`). JDF 100's "How to File" says "Start the case: File at the courthouse in the county where the rental home is located". Its posting step says "Mail those copies (with a case number and return date) to the Tenants immediately after you file with the Court (by the next business day)". Both match `co-form-jdf100-file-in-property-county` and `co-form-jdf100-posting-no-money-judgment`. The Jefferson page says "Filings received before business opens will be date-stamped for the previous business day. Incomplete filings or filings without proper payment or waiver will be returned.", which matches `crt-co-jefferson-pro-se-filing`'s description.
