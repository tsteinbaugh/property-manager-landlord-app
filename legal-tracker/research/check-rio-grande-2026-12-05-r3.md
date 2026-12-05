# Independent check, round 3 (final): Rio Grande County Court and its Small Claims Division (12th JD)

Staging file: `legal-tracker/research/staging/court-rio-grande.csv` (8 rows, all NEEDS_REVIEW), with the fixes from rounds 1 and 2 applied (`check-rio-grande-2026-12-05-r1.md`, `-r2.md`). It has 7 rows for Rio Grande County Court (two of them statute-only sheriff rows) and 1 for its Small Claims Division.

I checked it on 2026-12-05 from disk only. I fetched nothing, ran no backend tests, didn't use git and edited nothing but this report. I didn't draft the rows or do rounds 1 or 2. I read every row whole (`rule`, `quote`, `citation`, `notes`) and the 5 Rio Grande contacts (lines 242-246 of `court-contacts-CO.csv`).

**Counts: 8 checked. OK 7, MINOR 1, SERIOUS 0** (1 staging edit; 0 contact edits).

Round 2's changes hold, with one exception:
- **The week two weeks before a Wednesday holiday:** the "file the following week" course is right, and so are its dates and counts.
- **Monday wording:** the "a day fewer (none for a Tuesday summons)" wording is right.
- **AO 2016-06:** the quote is verbatim, and the "do both" course is safe.
- **The removed `[...]`:** removing it was right in both rows.

The exception is one clause added in round 2 that is wider than its source. It cites 13-40-115(1) for a general power to "continue the case to a later date" after a closure. 115(1)'s continuance sits in a sentence about cases served only by posting, continued until personal service is had. It is fixed below.

What I did:
- **Quotes.** My own scripts (`python3 -I`, paths as arguments, in `/tmp/claude-1000/s/955936699601/scratchpad/chk-rio-grande-r3/`), not the drafter's or the earlier rounds'.
  - **Normalization:** NFKC; curly quotes and dashes folded; soft hyphens, zero-width spaces, BOMs and no-break spaces removed; whitespace collapsed. Each quote split on `[...]`. Each piece tried three ways: as is, with a lowercase hyphen at a line break joined, and with the hyphen kept.
  - **Sources:**
    - the Rio Grande `txt/` pages (search pages excluded);
    - the Alamosa `txt/` copies of the 12th JD orders (OCR and text) and the clinic slides;
    - the Eagle copy of `e-filing-non-attorneys.txt`;
    - every `rules/lexis/*.txt`, cut at the "Annotations" line;
    - C.R.S. 2026 titles 13, 24, 30 and 38, with page headers removed and every ANNOTATION block cut to the next section heading.
  - **All 148 pieces are found, 0 missing.** Each is in the source its citation names:
    - the page pieces are in their own Rio Grande pages;
    - 2003-06's listing entry is in `cjo-list-p6`;
    - AO 2003-06, 2011-04, 2017-01, 2021-01, 2005-06, 2017-02 and 2016-06 are in their Alamosa copies (media-17297, 17341, 17354, 17372, 17304, 17356 and 17352);
    - the clinic sentence is in `fed-clinic-slides.txt`;
    - statutes are found only in their titles;
    - Rules 303.1, 304, 306, 312, 343, 355, 504, 507, 511, 515 and 519 are in their own files. The 13-6-407(2)(b) piece is also in Rule 509, but it is found in title 13, which is the source its citation names.
  - **The AO 2016-06 piece** ("In the event of a courthouse closure ... to the Court and party or parties.") matches II.A across its page break, word for word.
  - **Planted negatives: 23 near misses, all caught.** Most are in round 2's text:
    - **AO 2016-06:** "on the same business day"; "for the next business day"; "shall contact"; "on the first business day following the closure"; "two alternative dates".
    - **24-11-110:** "next succeeding business day"; "nor dismissed"; "or on a Sunday".
    - **24-11-101:** "the second Monday in September"; "commonly called Emancipation day"; "the first Monday in October, commonly called Columbus day"; "then the Friday before shall be considered".
    - **13-40-115(1):** "alias summonses until service".
    - **13-40-112(3):** "at least five days".
    - **13-40-111(1):** "not more than twenty-one days".
    - **The pages:** Tuesday returns; 8:30 a.m. returns; a December 24 and 26 closure; payments until 5:00 p.m. at 925 6th Street; Courtroom B code 2594 004 3642.
    - **Rules:** Rule 304(c) "twenty-one years"; Rule 306 "Indigenous Peoples Day"; Rule 504(a) "ten days".
  - **Positive controls:** "Independence day; the first Monday in September" (round 2's closed ellipsis) and the whole AO 2016-06 sentence are found.
  - **Inside `rule`:** all 53 passages in single quotes are in the row's own quote (machine-checked).
  - **With my edit applied to a scratch copy:** the old text occurs exactly once in its row, and every pointer still exists. The edit adds no quoted text.
- **Pointers.** All 105 mentions of `crt-`, `co-` and `edu-` ids in `rule`, `notes` and `citation` resolve. Each is VERIFIED in `court-rules-CO.csv` or `lease-clauses.csv`, or is in staging (machine-checked; "co-tenant", "co-tenants" and "co-sponsored" excluded). Two planted misspellings were caught in every row that names them: `crt-co-12jd-ao-2016-06-closurez` and `co-rule-306-a-time-computaton`.
- **Calendar** (`cal.py`):
  - **Holidays used:** 24-11-101(1), with (2)'s Sunday-to-Monday shift; Rule 306(a)(2)'s second Monday in October; the December 24-25, 2026 closure.
  - **Issue dates checked:** every open weekday from 2026-12-01 to 2030-12-31. For each, the script found the latest open Wednesday in the 7-to-14-day window, then counted 7 days back, moving the deadline earlier past any closed day.
  - **Wednesday holidays** from December 2026 are July 4, 2029, June 19, 2030, December 25, 2030 and January 1, 2031. None falls from December 2026 through 2028, as the notes say.
  - **Normal weeks:** the days to serve are 7, 6, 5, 2 and 1 for a summons issued Wednesday, Thursday, Friday, Monday and Tuesday. The only exceptions are the weeks below.
  - **The two weeks before each Wednesday holiday:**
    - **Week 2 before:** a Wednesday issue leaves 0 days, and Thursday to Tuesday issues have no open Wednesday. This happens June 20-26, 2029, June 5-11, 2030 and December 11-17, 2030.
    - **Week 1 before:** the Wednesday, Thursday and Friday issues leave 6, 5 and 4 days, and Monday and Tuesday leave 1 and 0. This happens June 27-July 3, 2029 and June 12-18, 2030.
    - **December 2030:** December 18-24 has no open Wednesday at all, because it is also week 2 before January 1, 2031. The course's "from the Wednesday two weeks before ... through the next Tuesday" covers it. After Christmas, December 26, 27, 30 and 31 leave 5, 4, 1 and 0 days.
  - **The row's examples are all right:**
    - January 5, 2027 (Tuesday): return January 13, serve by January 6;
    - July 3, 2029 (Tuesday): return July 11, serve the same day;
    - July 2, 2029 (Monday): one day;
    - June 20, 2029: serve the same day;
    - June 21-26, 2029: no open Wednesday;
    - June 27-29, 2029: 6, 5 and 4 days.
  - **The December 2026 closure:** it falls on a Thursday and Friday, so it changes no count. December 21, 22 and 23, 2026 leave 2, 1 and 7 days.
- **Read whole or in the part a row states:**
  - C.R.S. 13-40-110(1)(a)-(f), 13-40-115 (whole), 24-11-101 (whole) and 24-11-110;
  - 12th JD AO 2016-06 (`media-17352.txt`, whole);
  - the VERIFIED `crt-co-12jd-ao-2016-06-closures` and `crt-co-12jd-which-orders-govern`;
  - word diffs of the two sheriff rows against their VERIFIED Las Animas counterparts. The only changes are the county name, "Rio Grande County's own site, or", "its" to "the sheriff's", the pointers, and the dropped Las Animas-only 18-06 sentence with its quote and citation. Neither rule, quote nor citation has a stray Las Animas, Huerfano or 3rd JD name.

  I also read `docs/court-research.md`, the decision-log sections named in the prompt, and the round 1 and 2 reports.

---

## FINDINGS

### crt-co-rio-grande-clerk-filing: OK

The address, Room 204, phone, email and Clerk of Court are right. So are the pages' 8-4 hours beside the orders' 8-noon and 1-4 hours, with the course using the narrower hours. Also right:
- the December 24-25, 2026 closure;
- the fax order (2003-06) and the paper-filing order (2017-01);
- the payment lines, with the payment types placed with the Collections Investigator Office as the page has them;
- the $25 fee limited to fines and fees "due the day of sentencing";
- the three e-filing lines;
- 13-40-112(2) and 113.5(1)(b) and (e).

A new eviction stays at the counter. The fee-waiver line is "for the courts", and the course works under either reading. No line sends the landlord to the clerk with questions.

### crt-co-rio-grande-returns: MINOR (a round 2 clause cites 13-40-115(1) wider than its text)

**Round 2's changes, checked against the calendar and the sources:**
- **"File the following week":** the course's "not from the Wednesday two weeks before a Wednesday holiday or closure through the next Tuesday" matches the computed weeks in 2029 and 2030, including the back-to-back December 25, 2030 and January 1, 2031 holidays. Filing on the Wednesday to Friday of the next week always leaves time (6, 5 or 4 days; 5 and 4 after Christmas 2030). The example dates and counts are right.
- **Monday wording:** "a day fewer when the seventh day before that Wednesday is a holiday (none for a Tuesday summons ...)" gives 1 for a Monday and 0 for a Tuesday, as computed (July 2 and 3, 2029; June 17 and 18, 2030; December 30 and 31, 2030).
- **AO 2016-06:**
  - The quote is II.A verbatim, and the rule's single-quoted passage is in it.
  - The conflict is quoted on both sides: the order's "reschedule the hearing for the next available date", and 24-11-110's "shall neither be abated nor defaulted, [...] but the same shall stand continued to the next succeeding full business day ... at the same time and place". The statute is the higher rule.
  - The course does both: be at the courthouse at the continued time, and contact the clerk's office or go to the window to reset. That matches II.A and II.C. It adds the 7-day check for a reset date, and it is safe under every reading. If 24-11-110 reaches the court, the landlord is there. If it doesn't, the landlord has followed the order. Either way, service already made at least 7 days before the first date is also at least 7 days before a later one.
  - Contacting the clerk's office is the order's own direction to parties, as the VERIFIED closures row notes. It isn't sending the landlord to the clerk with questions.
- **The removed `[...]`:** "Independence day; the first Monday in September" is now one piece, found in title 24.

**The gap (13-40-115(1)).** Round 2's sentence ends "the return isn't lost or defaulted, and the court may still continue the case to a later date (13-40-115(1))". 115(1) reads: "Upon the trial of any action under this article if service was had only by posting ... the court shall enter judgment for the plaintiff to have restitution ... The court may also continue the case for further hearing from time to time and may issue alias and pluries summonses until personal service upon the defendant is had."
- **Why it is wider:** that continuance belongs to a posting-only case awaiting personal service. It isn't a general power to reset a return after a closure, so the citation states the rule wider than its text.
- **Why it is minor:** the course doesn't depend on it. It already tells the landlord to follow a new date the court sets and to keep 7 days of service before it.
- **The fix:** state what 24-11-110 itself says, and let the court's papers carry any new date. It adds no quoted text. 13-40-115(1) stays cited for the alias summonses, as in the VERIFIED Las Animas returns row.

Replace:
> the statute controls: the return isn't lost or defaulted, and the court may still continue the case to a later date (13-40-115(1)).
with:
> the statute controls: the return isn't lost or defaulted but stands continued to the next full business day (24-11-110); a new date the court then sets is in its papers in the case.

Everything else holds as round 2 found:
- the return line and the two "under construction" pages;
- the judges, the empty "Magistrate" heading, and the Courtroom B, Z and Visiting Judges codes;
- 13-6-501(5);
- 13-40-110(3.5), 111(1), 112(1)-(3), 113(4)(a);
- Rules 303.1(b), 304(b)(2), (c), 306(a), 312(a), 355(a)-(b);
- "the seventh day before a Wednesday is a Wednesday";
- the money case's 14 days counted back.

### crt-co-rio-grande-remote: OK

The prior-approval sentence and the livestream warning are quoted. The rule above is quoted too: 13-40-113.5(1)(a) and (2), 113(4)(c), and Rule 343(i). The statute controls in a residential county court eviction. The codes match the virtual page (Courtroom B 2594 004 3624, Visiting Judges 2598 463 5011, 720-650-7664). The course is safe under every reading.

### crt-co-rio-grande-self-help: OK

These match the pages:
- Lisa Mizell and Caitlin Mizell, with the same phone and email;
- the Alamosa Justice Center office;
- the pointer to the Alamosa page;
- the Call4All clinic and its sponsors;
- the San Luis Valley attorney list;
- the Important Links.

The coordinator is offered for forms and procedure only.

### crt-co-rio-grande-mediation-not-published: OK

The pieces follow 13-40-110(1)(a)(I), (II)(A), (II)(B), (III)(A)-(B), then (d). The three affidavit grounds, the affirmative defense and dismissal without prejudice match the statute, read whole. "Mandatory mediation doesn't wait for the tenant to ask for it" is worded as in the VERIFIED counterparts. The slides' sentence is stated at its width, as a clinic's education.

### crt-co-rio-grande-sheriff-service-not-published: OK

This is the VERIFIED Las Animas row word for word, apart from the county-specific changes listed above (machine word diff). No Rio Grande page or link names the sheriff (grep of every saved page and links file).

### crt-co-rio-grande-sheriff-writ-not-published: OK

The quote and citation are identical to the VERIFIED Las Animas row. The rule differs only in the county name and the pointer (machine word diff).

### crt-co-rio-grande-sc-not-published: OK

Round 2's ellipsis fix is in place: the 24-11-101(1) piece runs on unbroken and is found. The holiday list in the course matches 24-11-101(1)-(2) and Rule 306(a)(2), and the count back from the trial date is right. Also right:
- venue (13-6-411.5(1)-(2)), with "for the courts" and the cautious course;
- representation (13-6-407(2)(b));
- Rules 504(a), 507, 511(b), 515(a) and 519;
- 13-6-410;
- the two orders;
- (b.5).

---

## Contact edits

None. I machine-grepped lines 242-246 against the saved pages. These match:
- **Phones:** 719-657-3394, 719-589-7621, 719-589-7626, 719-589-4996 ext. 2, 719-589-7679 and 720-650-7664.
- **Email:** the clerk's and self-help addresses.
- **Codes:** Courtroom B 2594 004 3624; Courtroom 7 927 191 190 (Chief Judge Amanda C. Hopkins); Courtroom C 927 426 348 (Division D, Judge Crista Newmyer-Olsen); Judge Michael A. Gonzales 922 772 189.
- **Hours and closure:** the hours, the December 24-25, 2026 closure and Marisol Hernandez.
- **Address:** the Alamosa Justice Center address.

Line 242 keeps a new eviction at the counter. None of the lines sends the landlord to the clerk with questions.

---

## Spot-check

Five high-stakes rules, read against the official text:
1. **C.R.S. 24-11-110 with 24-11-101(2) and 12th JD AO 2016-06 II.A-C.** Checked:
   - 24-11-110: "neither be abated nor defaulted ... stand continued to the next succeeding full business day ... at the same time and place";
   - 24-11-101(2)'s "next succeeding day" for a holiday;
   - the order's reset on the next business day by contact or at the window.

   With the fix, the returns row states the statute at its width and the course does both.
2. **C.R.S. 13-40-115(1).** The continuance and alias summonses sit in the posting-only sentence, "until personal service upon the defendant is had". This is the finding above.
3. **C.R.S. 13-40-111(1) and 13-40-112(1)-(3) with C.R.C.P. 306(a).** Checked:
   - the 7-to-14-day window;
   - no default before the close of business on the return day;
   - personal service only after victim-survivor notice;
   - mailing by the next business day after filing;
   - service at least seven days before, counted back.

   The 2026-2030 calendar matches every count and example in the returns row.
4. **C.R.S. 24-11-101(1)-(2) and C.R.C.P. 306(a)(1)-(2).** Checked:
   - every fixed date and Monday holiday;
   - the Sunday-to-Monday shift;
   - "Nothing in this section shall prevent the issuing or serving of process";
   - Rule 306's backward count, Columbus Day and closed weekdays.

   The small claims row's list and the returns row's count match.
5. **C.R.S. 13-40-110(1)(a)-(d).** Checked:
   - the three affidavit grounds;
   - ODR scheduling within fourteen days of the landlord's request;
   - the affirmative defense and dismissal without prejudice.

   The mediation row matches.

**Leads (not findings in these rows):**
- **The same 115(1) phrase elsewhere:** the VERIFIED `crt-co-las-animas-returns` and `crt-co-clear-creek-returns-not-published` cite 13-40-115(1) for alias summonses "if service fails". That is a fair reading of its "may issue alias and pluries summonses until personal service ... is had". No row other than this one cites it for a general continuance.
- **Round 2's two leads stand:**
  - `co-rule-306-a-time-computation` doesn't cover a closure on the Friday before a Saturday holiday;
  - `crt-co-12jd-ao-2016-06-closures` doesn't mention 24-11-110.
