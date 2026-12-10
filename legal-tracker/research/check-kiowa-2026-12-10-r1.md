# Independent check, round 1 (SOP rule 80): Kiowa County Court and its Small Claims Division

Staging file: `legal-tracker/research/staging/court-kiowa.csv` (9 rows, all NEEDS_REVIEW): 8 rows for Kiowa County Court and 1 for its Small Claims Division. I also checked the 6 proposed contacts in `~/court-corpus-build/CO/courts/kiowa/CONTACTS-PROPOSED.csv`.

I checked on 2026-12-10 from disk only. I didn't draft the rows. I fetched nothing, ran no backend tests, made no git writes and edited nothing in the repo but this report. I read:
- every row whole and every contact whole;
- `docs/court-research.md`;
- the decision log's "Kiowa County Court: drafting (2026-12-10)" section and its questions for the checkers;
- every saved Kiowa page (HTML and `txt/`), and the shared copies the rows use: `baca/txt/jdf4.txt`, `prowers/txt/transcript-request-6588.txt`, `prowers/txt/sherlocks.txt`, the 2023 and 2024 self-help lists, `eagle/txt/e-filing-non-attorneys.txt`, `rules/lexis/` and C.R.S. titles 13, 24, 30 and 38;
- the VERIFIED Cheyenne rows (word-diffed against every Kiowa `rule`), `crt-co-jackson-closures`, and the Cheyenne round 1 and 2 and Phillips round 1 reports.

I wrote my own calendar model, continuance test and quote checker (in `ki1/tools/`) before opening anything in the drafter's `calc/` or `tools/`, and didn't open those afterwards. I compared results only against the rows' notes and the decision log.

**Counts: 9 checked. OK 7, SERIOUS 1 (closures), MINOR 1 (returns-not-published, notes only).** 6 staging edits (5 in closures, 1 in returns). 0 contact edits.

| Row | Result |
|---|---|
| crt-co-kiowa-clerk-filing | OK |
| crt-co-kiowa-closures | SERIOUS (finding 1) |
| crt-co-kiowa-returns-not-published | MINOR (finding 2, notes only) |
| crt-co-kiowa-remote | OK |
| crt-co-kiowa-self-help | OK |
| crt-co-kiowa-mediation-not-published | OK |
| crt-co-kiowa-sheriff-service-not-published | OK |
| crt-co-kiowa-sheriff-writ-not-published | OK |
| crt-co-kiowa-sc-not-published | OK |

## Findings

### 1. SERIOUS, closures (`rule` and `notes`): the continuance step never goes to court on a Friday, but the row itself says the Friday question is for the courts

**The problem:**
- The row says "whether a weekday the pages give no hours for is such a day is for the courts". The Kiowa pages list hours for Monday to Thursday. Unlike Jackson's page, which says "CLOSED", they never say the courthouse is closed on Fridays.
- Treating Friday as closed is the safe choice everywhere except the continuance step:
  - When counting back, it moves deadlines earlier.
  - For filing and choosing appearance days, it only removes options.
  - The mailing step already runs on a Friday.
  - A Friday the court sets stands as set.
- In the continuance step it isn't safe. The step sends the landlord to "the next Monday to Thursday ... (... a Friday is never such a day)". Suppose a Friday is a business day at the office, which is the reading the row leaves to the courts. Then the statute's day after a Thursday closure (weather, or the afternoon of a noon closing) is the Friday. The same holds after a Thursday legal holiday: 24-11-101(2) continues the matter to "the next succeeding day", and that day stands under this reading.
- On that Friday the landlord would be absent, and the matter could be dismissed. "Stands as set" covers only matters the court itself sets on a Friday, not matters continued to one.

**Test:** my own continuance test, `tools/contin.py`. It takes every weekday from December 7, 2026 through December 31, 2030 as a closure, at a morning and an afternoon time. It varies:
- Friday a business day or not;
- a noon closing a full business day for a morning time or not;
- the National Day of Prayer a legal holiday or not;
- the Thanksgiving Wednesday and the assumed December 24 and 31 of 2029 and 2030: open, noon unposted, noon posted, closed unposted or closed posted;
- the Friday after Thanksgiving and November 10, 2028 (under the Friday-open reading): open, closed unposted or closed posted;
- a further unposted closure on none or one of the next four Monday-to-Thursday days.

That is 6,372,000 cases. The results:
- **As drafted:** 0 misses when Friday isn't a business day, which agrees with the drafter's result. With the Friday-open reading, 755,240 misses, every one of them that reading.
- **Fixed, with Fridays attended** (not a legal holiday, not a posted closure): 0 misses under every reading. Without a further closure, at most 3 days are attended:
  - after Tuesday, November 23, 2027: November 24, 26 and 29;
  - after Wednesday, May 5, 2027: May 6, 7 and 10.

**The cost of the fix** is a possible trip to a closed courthouse on a Friday. That is the same trade the rows already make for the National Day of Prayer and the unposted December 24 and 31.

**Fix (in `out/fixed.csv`, by `tools/apply.py`):**

(a) `rule`, the Friday sentence:
- Old: `The posted hours give none for a Friday, so the course treats every Friday as a day the court is closed under Rule 306(a)(2) and a day the office is closed under 24-11-110, never relying on it to extend a deadline (whether a weekday the pages give no hours for is such a day is for the courts).`
- New: `The posted hours give none for a Friday, and whether a weekday the pages give no hours for is a day the court is closed under Rule 306(a)(2), or the office is closed under 24-11-110, is for the courts, so the course treats every Friday as closed when counting back and when choosing a day to file or appear, never relying on it to extend a deadline, and as a day to attend when a closure continues a matter.`

(b) `rule`, the continuance step:
- Old: `so be at the courthouse at the original time on the next Monday to Thursday that isn't a legal holiday`
- New: `so be at the courthouse at the original time on the next weekday that isn't a legal holiday`

(c) `rule`, the same step:
- Old: `(a posted noon closing counts as closed for a time at noon or later; the pages post no Friday hours, so a Friday is never such a day)`
- New: `(a posted noon closing counts as closed for a time at noon or later; in this step a Friday counts too, though the pages post no Friday hours, since whether the court is closed on a weekday with no posted hours is for the courts)`

(d) `rule`, the examples:
- Old: `after a closure on Wednesday, May 5, 2027, be there on Thursday, May 6, then Monday, May 10, 2027; after a closure on Tuesday, November 23, 2027, on Wednesday, November 24, then Monday, November 29, 2027; after a closure on Thursday, June 17, 2027, on Monday, June 21, 2027)`
- New: `after a closure on Wednesday, May 5, 2027, be there on Thursday, May 6, then Friday, May 7, then Monday, May 10, 2027; after a closure on Tuesday, November 23, 2027, on Wednesday, November 24, then Friday, November 26, then Monday, November 29, 2027; after a closure on Thursday, June 17, 2027, on Monday, June 21, 2027, since Friday, June 18 is a posted closure)`

The other examples are unchanged and still right:
- January 18 to 19, 2027;
- the court-set Friday, December 24, 2027, to December 27, 2027;
- December 23, 2026, to December 24, then December 28 (December 25 is a holiday);
- December 30, 2026, to December 31, then January 4, 2027 (January 1 is a holiday).

(e) `notes`: the sentence "A reading under which the court is open on a Friday isn't modeled: ..." is replaced by a "Round 1 check" passage. It gives this test's result and says that the count back, the filing and appearance days and the mailing are unchanged.

**Decision log:** the log's continuance bullet ("a Friday is never such a day"; "at most two days"; "Not modeled: ...") is now out of date. Note the change in the log at sync. I didn't edit it.

### 2. MINOR, returns-not-published (`notes`): the description of the 52 three-day cases is garbled

- **Problem:** the notes say "3 on 52 (Mondays, the window's last day a Thursday or a Monday before a Monday holiday, Columbus Day or noon closing, so the Friday drops out)". By my count:
  - in 25 of the 52, the window's final Monday can't be a return day;
  - in 21, the middle Monday (the seventh day before the latest return) isn't countable;
  - in 6, both.

  The words "a Monday before a Monday holiday" don't say this. The number is right.
- **Fix:**
  - Old: `3 on 52 (Mondays, the window's last day a Thursday or a Monday before a Monday holiday, Columbus Day or noon closing, so the Friday drops out)`
  - New: `3 on 52 (all Mondays one or two weeks before a Monday legal holiday or a 2029 noon closing, or one week before Columbus Day: the latest return is then the Thursday before that Monday, or its seventh day before is that Monday, and the count goes back past the weekend and the Friday to the Thursday)`
- The decision log's matching phrase can be tidied at sync.

## What I checked, and what held

- **SHA-256:** all 12 files in `SOURCES.txt` match.
  - `virtual-courtrooms.html` and `livestream-virtual.html` are byte-identical.
  - `collections-d15.html`, `holidays.html`, `closures-christmas-new-year.html` and `transcript-request.html` are byte-identical to the Cheyenne copies, as the notes say.
- **Quotes** (`tools/qc.py`, run with `python3 -I`, sources as arguments; HTML stripped, quotes and dashes folded, whitespace collapsed, CRS page headers and line-break hyphens handled both ways):
  - 182 of 182 pieces found, before and after the fixes. Every single-quoted passage in every `rule` is in its row's quote.
  - The sources were the Kiowa files plus only the named shared files, so no court fact comes from another unit's court page.
  - 43 planted near misses (`tools/neg.txt`), all caught. Among them:
    - Monday-Friday hours, a 1:00 lunch end, an 8:30 opening, a 5 p.m. window, a 12-1 lunch on the Kiowa window;
    - "1305 N. Goff Street", a transposed street number, PO Box or ZIP; transposed phone, fax and pay-by-phone numbers;
    - the clerk's titles without Jury Commissioner, a misspelled email;
    - a spaced or transposed Division A code, a transposed D or J code or dial-in;
    - "Dawn S. James", Magistrate James, Division B; a wrong room number or bond time;
    - a 3 p.m. or all-day 15th JD closure; a posted Columbus Day, Thanksgiving Wednesday or day-after closure for 2027;
    - "otherwise granted" and "virtual unless" for the Highlights sentence; a "without approval" virtual sentence; a $35 plan fee; the coordinator at 8928 on the current page;
    - statute near misses: "business days" without legal holidays, "business day" for 24-11-110's "full business day", 5-day window and service, Cabrini as the second Monday, "when the court is open", "will be provided", a "reasonable fee", e-filing allowed with a fee waiver.
- **Calendar (my own model, `tools/mycal.py`, built first).** It uses:
  - 24-11-101(1) with (2)'s Sunday rule;
  - every Friday closed;
  - Columbus Day and the National Day of Prayer as filing days, skipped when counting back;
  - the posted 2026 noon closings, plus assumed noon closings on Monday, December 24 and 31, 2029 and Tuesday, December 24 and 31, 2030.

  **Model B, all matching the notes and the log:**
  - 811 filing days.
  - Return days per window: 2 to 5. There are 2 on 4 filing days (December 17 and 18 of 2029 and 2030) and 3 on 14, all in December.
  - Latest return, days left to serve: 7 on 722 filing days, 6 on 33, 5 on 2 (December 11 and 18, 2030), 3 on 52 (all Mondays) and 2 on 2 (Tuesday, December 11 and 18, 2029).
  - Earliest return: 0 days on 753 filing days. On 11 there is no countable day: the 4 Columbus Days, the 4 Days of Prayer, and December 31 of 2026, 2029 and 2030.
  - 14 filing days aren't countable themselves: those 11 plus December 24 of 2026, 2029 and 2030. So the filing-day list is complete.
  - Money cases: 49 days to serve on 714 filing days, 44 to 48 on the rest.

  **Model A** also matches: 3 to 5 return days; latest return 7/6/3 days on 735/27/49 filing days; no countable day on 8.
- **Treating Friday as closed (Q1)** is right and safe:
  - in every count back (eviction, money and small claims);
  - for "file Monday to Thursday";
  - for "don't ask for a Friday return";
  - for "a paper due on a Friday, file by the Thursday";
  - for the mailing, which runs on a Friday because 13-40-112(4)'s business days exclude only Saturdays, Sundays and legal holidays (read in title 13);
  - for a court-set Friday matter (stands as set).

  It isn't safe only in the continuance step (finding 1). On the reading that the court sits on a Friday, every other step stays safe, as I checked one by one.
- **Examples (Q2 to Q4):** every one is right.
  - Count back: January 25, October 18 and May 13, 2027; December 31, 2026; January 7, 2027 (eviction and money); January 14, 2027 (money); July 11, 2028; December 31, 2029; January 7, 2030; the court-set Friday returns December 3, 2027 and January 8, 2027.
  - Due dates: January 15, 2027; December 25, 2026 and January 1, 2027; Thanksgiving 2027.
  - Mailing: December 23, December 30 and December 31, 2026; June 17, December 23 and December 30, 2027.
  - Small claims: October 26, 2027; January 11 and February 2, 2027; January 8 and 15, 2030.

  Dropping Cheyenne's Friday-trial examples is right: a Monday-to-Thursday trial's fifteenth day before falls on a Sunday to Wednesday. Every weekday-and-date in every `rule` and `notes` is right: 127 checked by script, and the 5 the script flagged were its own year guesses, each read and right.
- **The assumed closings, counting back only:** they are used only to count back, to choose filing and appearance days, and to file by noon. They are never used to extend the landlord's own deadline, and they are attended days in the continuance step. No Thanksgiving-week assumption is made, which is right for the 15th JD.
- **Pages, read against every court fact:**
  - The location page gives 1305 Goff Street, PO Box 353, Eads 81036; phone 719-931-6010; fax 719-931-0656; "Monday - Thursday 8:00 a.m. to 12:00 p.m., 12:30 p.m. to 4:30 p.m."; and the Additional Info line.
  - The collections page's Kiowa block says "1305 N. Goff St.", Monday-Thursday 8-4:30, closed 12-12:30 for lunch, pay-by-phone 931-6010. Its address block says 1305 Goff Street, PO Box 353. It also gives the payment types, "(Cash not accepted by mail.)", the $25 plan fee tied to sentencing, and the investigator at Suite 100, 336-8314.
  - Judges and Staff gives James (A, 931-6010), an empty Magistrate heading, Johnson (J) and Davidson (D) at 336-7424, Crow at 336-8946 with her email, Lawrence (Clerk of Court, Jury Commissioner, Probate Registrar) with her email at 931-6010, and Chandler at 336-8929.
  - The 15th JD - Kiowa page gives room 2596 576 5704 and Saturday 4:00 p.m. bonds. Cases of Interest and the order view are empty.
  - The 2024 list gives "Kiowa Combined Court", 1305 Goff St., Eads, 719-336-8928. The handout gives the Kiowa address and lana.lawrence@.
- **Virtual page layout (Q5):** in the HTML, code 25929054379 sits inside the first card, "Kiowa County Combined Court" (James, Division A). That card's join button has no label and links to a Webex room. The second card, "- Courtroom A", has an empty code line. The rows state this at the right width.
- **The in-person sentence:** "All dockets are in person unless permission is granted otherwise." is handled like the prior-approval sentence. In a residential county court eviction, 13-40-113.5(1)(a) ("shall allow" either party and any witness to choose) controls. The remote row's last step ("to appear remotely, ask the court in writing for permission") is plain.
- **Clerk (Q6):** the lunch hour, the "1305 N. Goff St." difference (quoted only as the window line) and mailing to the street address with PO Box 353 are all right.
- **Word diffs against the VERIFIED Cheyenne rows:** only county names, pointers, Kiowa court facts and the intended Friday and Monday-to-Thursday sentences changed. No Cheyenne fact survives in any `rule` or contact: no Noe, Palmer, 51 S. 1st, 696, 767-5649, 931-0022, 4:00 p.m., 2598 064 5778 or Cheyenne Wells. The Cheyenne-only November 10, 2028 and June 25, 2027 Friday passages are rightly dropped.
- **Exceptions kept:**
  - 13-40-110(1)(a), (d); 13-40-112(1)-(4); 13-40-113(4)(a), (c); 13-40-113.5(1)(a), (b), (e), (2); 13-40-122(1)(a)-(b), (a.5); 13-22-311(1), (3), (4); 13-6-407(2)(b); 13-6-411.5(2);
  - 30-1-104 and 30-1-105.5's open questions;
  - Rule 306(a)(2)'s "any other day"; Rule 312(a)'s "Except as ... provide".

  Points only the courts could settle are stated so, each with a cautious course. No research notes are in any `rule`. No row sends the landlord to the clerk with questions.
- **Contacts:** all 6 are OK. Addresses, phones, hours, codes, how to file and notes match the pages and rows. There is no sheriff_civil row, rightly.
- **Scripts** on a scratch copy (`ki1/repo/`; the clause library symlinked read-only) with `out/fixed.csv` in place:
  - `check-court-research.py CO`: OK (151 courts, 1,003 rule rows).
  - `check-court-contacts.py CO`: OK as is, and with the 6 proposed contacts appended (428 rows).

## For the rule 80 read (text edited after this check)
- The closures `rule`: the Friday sentence, and the continuance step's "next weekday", Friday parenthesis and examples.
- The closures `notes`: the Round 1 passage.
- The returns-not-published `notes`: the 3-on-52 parenthesis.

## Leads
1. The decision log's Kiowa continuance bullet and its 3-on-52 phrase need updating to match at sync (finding 1(e) and finding 2).
2. The same Friday question may apply to any other unit whose page lists hours that leave out a weekday without saying "closed". Dolores and Jackson say "closed", so they aren't affected.
3. The drafter's leads stand:
   - the Kiowa sheriff's civil practice;
   - the 2027 eves (perhaps Thursday, December 23 and 30, 2027);
   - the virtual page's layout quirk;
   - the 15th JD notes tidy-up after merge;
   - Baca and Prowers still miss the December 24 and 31, 2026 noon closings (targeted fix).
