# Independent check, round 3 (final): Prowers County Court, its Small Claims Division and the 15th JD

Staging file: `legal-tracker/research/staging/court-prowers.csv` (10 rows, all NEEDS_REVIEW), with the fixes from rounds 1 and 2 applied (`check-prowers-2026-12-05-r1.md`, `-r2.md`). It has 2 district rows for the 15th Judicial District, 7 rows for Prowers County Court (two of them statute-only sheriff rows) and 1 for its Small Claims Division. I checked it on 2026-12-05 from disk only. I fetched nothing, ran no backend tests, didn't use git and edited nothing but this report. I didn't draft the rows or do rounds 1 or 2. I read every row whole (`rule`, `quote`, `citation`, `notes`) and the 7 Prowers contacts (the last 7 lines of `court-contacts-CO.csv`).

**Counts: 10 checked. OK 9, MINOR 1, SERIOUS 0** (1 staging edit; 0 contact edits).

Round 2 added no error. In detail:
- **The December 2029 sentence and course are right.** My calendar recomputation for 2026-2030 matches every date and count in the row. The "file on Wednesday, December 26, 2029 or later" course leaves 5 days to serve, or 4 or 3 for a Thursday or Friday filing. The only zero-day case, Monday, December 31, is one the course already says to avoid.
- **The new quote pieces are verbatim and in the right sources:**
  - D.3(a) is found only in the CJD 05-03 text;
  - 13-22-311(1)'s compelling-reasons sentence is in title 13;
  - 24-11-101(1)-(2) is in title 24, with no spurious `[...]` left after "Independence day;".
- **Every edit from both rounds is in.** Each one's new text is present and its old text is gone, checked by machine against the current file. That covers:
  - round 1's 13 `rule` edits and its 4 quote and citation edits (re-proposed in round 2);
  - round 2's 7 edits.
  The one exception is round 1's which-orders notes edit (the Chrome confirmation), which was dropped on purpose; the decision log records the check. Round 1's contact edit is in too.

The one finding: the which-orders row's `rule` says "Baca, Cheyenne and Kiowa County courts are later units". "Units" is research-process wording, which `rule` must not carry.

What I did:
- **Quotes.** My own scripts (`python3 -I`, paths as arguments, in `/tmp/claude-1000/s/955936699601/scratchpad/chk-prowers-r3/`), not the drafter's or the earlier checkers'.
  - **Normalization:** NFKC; curly quotes and dashes folded; soft hyphens, zero-width spaces, BOMs and no-break spaces handled; whitespace collapsed. Each quote split on `[...]`. Each piece tried three ways: as is, with a lowercase hyphen at a line break joined, and with the hyphen kept.
  - **Sources:**
    - the Prowers `txt/` pages, with the search pages excluded;
    - the Eagle copy of `e-filing-non-attorneys.txt`;
    - every `rules/lexis/crcp-*` and `small-claims-*` file, cut at the "Annotations" line;
    - my own `pdftotext -layout` of `rules/cjd/CJD_05-03_amended_eff_2026-11-01.pdf`;
    - C.R.S. 2026 titles 13, 24, 30 and 38, with page headers removed and every ANNOTATION block cut to the next section or article heading.
  - **All 166 pieces are found, 0 missing.** Each is in the source its citation names:
    - CJD pieces only in the CJD text;
    - handout pieces in `transcript-request-6588`;
    - statutes in their titles;
    - small claims rules in `small-claims-5xx`;
    - page pieces in their Prowers pages.
  - **Planted negatives: 29 near misses, all caught.** They focus on round 2's new pieces:
    - **D.3(a):** "shall be considered" or "will be granted" case by case; "audio recordings" for "digital recordings";
    - **13-22-311(1):** costs "lower than" the relief; compelling reasons "shall include"; "or previous attempts"; a ten-day objection;
    - **24-11-101 and 24-11-110:**
      - the old spurious `[...]` put back after "Independence day;";
      - "the second Monday in September";
      - "the first Monday in October, commonly called Columbus day";
      - "the third Thursday in November";
      - "the twenty-sixth day of December";
      - "Emancipation day";
      - a Saturday holiday moved to "the Friday preceding";
      - a Sunday holiday moved to "the Tuesday following";
      - "a day of ... celebration";
      - "next succeeding business day" without "full";
    - **the pages:**
      - Wednesday returns and 8:30 a.m. returns;
      - a transposed Courtroom A code and a transposed fax;
      - 8928 on the Judges and Staff page, and a transposed Clerk of Court number;
      - a 4:00 p.m. close;
      - audio "will be provided";
    - **the rules:**
      - fourteen days in Rule 504(a);
      - five days in 13-40-111(1);
      - 35 days for the 411(b) transcription;
      - parties "may" listen under D.3.
  - **Inside `rule`:** all 47 passages in single quotes are in their row's own quote, including round 1's 'will be considered on a case-by-case basis' that round 2 found unquoted.
  - **Ellipses that mark no omission (no edit proposed).** A machine pass joined each pair of pieces around a `[...]` and searched for the joined text. 12 ellipses mark no omission:
    - **At a page break (5):** the ellipsis stands for the statute's page header. These are in 24-11-101(2), 24-11-110, 13-40-113.5(1)(a), 13-22-311(1) and 13-6-407(2)(b).
    - **On the same page (7):**
      - Rule 306(a)(1) before "The 'next day'", in the which-orders and returns rows;
      - the Division J and Davidson cards on the Judges and Staff page;
      - the collections fax and "Mailing Payment";
      - 30-1-104(1)(h.5)(II);
      - 13-40-122(2), and 122(2.5)'s animal control sentences.

    All of them come over word for word from VERIFIED rows (the Las Animas twins, the 306 pieces). They change nothing the quote claims, and every piece is verbatim. Round 2 removed one such ellipsis next to a fix it was already making. In a final round I don't propose 7 cosmetic edits that would split these rows from their VERIFIED twins. A library-wide tidy is a lead.
  - **With my edit applied to a scratch copy:** the old text occurs once in its row.
- **Pointers.** All 103 mentions of `crt-`, `co-` and `edu-` ids in `rule`, `notes` and `citation` resolve to `court-rules-CO.csv`, the staging file or `lease-clauses.csv` (machine-checked; "co-tenant", "co-tenants" and "co-sponsored" excluded). No staging id is already merged.
- **Word diffs against the VERIFIED Las Animas rows** (`difflib`, by word):
  - **sheriff service:** only the court names, the 15th JD pointer and the first sentence change;
  - **writ:** only the court names and one pointer change;
  - **remote:** only the court facts and the county page's link sentence change;
  - **mediation:** the court facts, plus the 13-22-311 sentence and the five-day objection.
- **Calendar** (`cal.py`): every open weekday issue date from 2026-12-01 to 2030-12-31.
  - **Holidays used:** 24-11-101(1), with (2)'s Sunday-to-Monday shift, and Rule 306(a)(2)'s second Monday in October. I ran it a second time also closing the Friday before a Saturday holiday; the output is identical.
  - **For each issue date:** the latest working Tuesday in the 7-to-14-day window, then 7 days back, moved earlier past any closed day.
  - **Tuesday holidays in the span:** July 4, 2028, June 19, 2029, December 25, 2029 and January 1, 2030, as the notes say.
  - **Every other issue date:** 7, 6, 5, 4 and 1 days for Tuesday, Wednesday, Thursday, Friday and Monday, as the row says.
  - **The weeks before July 4, 2028 and June 19, 2029:**
    - the Tuesday two weeks before leaves 0 days;
    - Wednesday to Monday have no working Tuesday;
    - the next Tuesday to Friday leave 6, 5, 4 and 3 days, and Monday 0.
    These match the row's general sentence and its 2028 dates.
  - **December 2029:**
    - December 11 leaves 0 days. The general sentence and the 2028 example cover this, and the course excludes it, since it is two weeks before Christmas.
    - December 12-24, with Tuesday the 18th included, have no working Tuesday.
    - December 26, 27, 28 and 31 use January 8, 2030, with service due Monday, December 31: 5, 4, 3 and 0 days.
    Every date and weekday in round 2's sentence is right: December 12 and 26 are Wednesdays, December 18 and January 8 are Tuesdays, and December 24 and 31 are Mondays.
  - **The course:** "count from the later one: file on Wednesday, December 26, 2029 or later" is the general course ("the Tuesday a week before the holiday or later") applied to January 1. That Tuesday is December 25, itself a holiday, so the first day open for filing is December 26. With "avoid filing on a Monday", the course always leaves at least 3 days.
  - **Other examples:** March 1, 2027 is a Monday and March 9 a Tuesday. October 26, 2027 is a Tuesday; its fifteenth day before, October 11, 2027, is the second Monday in October; October 8 is a Friday.
- **Read whole or in the part a row states:**
  - C.R.S. 13-6-410; 13-22-311 (whole); 13-40-111(1); 24-11-101 (whole); 24-11-110;
  - C.R.C.P. 306(a); 411(b);
  - CJD 05-03 VI.D (whole, with D.3(a) across the page break);
  - `docs/court-research.md`;
  - the decision-log sections named in the prompt: Rio Grande (drafting and rounds 1-3), every "Targeted fix" section, "Site search evidence void", and Prowers (drafting and rounds 1-2);
  - the VERIFIED `co-rule-306-a-time-computation` and the Las Animas twins.

## FINDINGS

### crt-co-15jd-which-orders-govern: MINOR ("later units" is research-process wording in `rule`)

These all match `judges-staff`, `prowers-county`, `cjo-list-p0` and the handout:
- the four counties and the Combined Court address;
- Divisions J and D;
- the Court Executive and ADA Coordinator;
- the empty order page, stated at the right width ("lists no ... (an empty listing doesn't show that no order exists)");
- the handout link;
- Rule 306(a)(1)-(2).

But the first sentence ends "Baca, Cheyenne and Kiowa County courts are later units". "Units" is this research's own word for its work queue, and `rule` carries no research-process text. The sentence tells a landlord nothing, since the other three counties' courts aren't described anywhere in the row. The fix drops it. The 15th JD clerk contact's notes say the same, and notes may.

Replace:
> (crt-co-prowers-clerk-filing); Baca, Cheyenne and Kiowa County courts are later units.
with:
> (crt-co-prowers-clerk-filing).

### crt-co-15jd-transcript-requests: OK

Round 2's quote edit is in. "Requests for copies of digital recordings made pursuant to the Americans with Disabilities Act will be considered on a case-by-case basis." is verbatim. It is VI.D.3(a), which sits under D.3 across a page break in the CJD text. The row's 'will be considered on a case-by-case basis' is now in its quote.

Both conflicts are quoted on both sides, with the higher rule controlling:
- the handout's flat "will not be provided" against D.3(a), where the directive controls;
- the handout and VI.D.2(b) against 13-6-410's tape recording as the small claims transcript, where the statute controls.

The JDF 4 fallback is safe under both readings of VI.D.2(b), and "designating what must be transcribed" matches 411(b). These all match:
- the handout's four steps, the Prowers address and email;
- VI.D, D.1(b), D.2, D.2(b)-(c) and D.3;
- 411(a), (b) and (d)(1);
- 519 and 13-6-410.

### crt-co-prowers-clerk-filing: OK

These all match their pages (machine grep):
- the address, phone and hours;
- the fax and its "NEW FAX NUMBER" line, published without a stated purpose and not used by the course;
- the Clerk of Court's three titles, email and 719-336-8947;
- the window's payment types and hours with the lunch closing, and pay by phone;
- the mailing-payment line;
- the Suite 100 Collections Investigator;
- the $25 fee tied to sentencing;
- the three e-filing lines.

The course follows the settled mail-filing fix:
- a new eviction at the counter (13-40-112(2));
- money and small claims complaints also by mail;
- fax and email "not published as accepted";
- with a fee waiver, later papers at the counter or by mail.

The fee-waiver e-filing question is left "for the courts", and the course works under either reading. No line sends the landlord to the clerk with questions.

### crt-co-prowers-returns: OK

**Round 2's changes hold:**
- the December 2029 sentence and the "count from the later one" course (calendar above);
- the quote with the spurious `[...]` gone ("commonly called Independence day; the first Monday in September" is contiguous in 24-11-101(1)).

**Round 1's changes are all in and hold:**
- the full holiday list, with Thanksgiving;
- the July 4, 2028 week;
- 24-11-110's continuance. 13-40-115(1) is cited only for alias summonses, never for a closure, as in the VERIFIED Las Animas and Rio Grande rows.

**Everything else matches its source:**
- the Tuesday 9:00 a.m. line, Judge Porter and Courtroom A;
- C.R.S. 13-40-110(3.5), 111(1), 112(1)-(3), 113(4)(a) and 115(1), and 24-11-101(1)-(2);
- Rules 303.1(b), 304(b)(2), (c), 306(a), 312(a) and 355(a)-(b).

**The course is safe in every case of the 2026-2030 recomputation:**
- the latest working Tuesday;
- a process server or another adult from the day of issue;
- service in hand after victim-survivor notice;
- the alias summons with mailing;
- the 14-day money count back.

### crt-co-prowers-remote: OK

These all match their sources:
- the prior-approval sentence and the livestream warning;
- Courtroom A's code 2599 570 6021 and the 720-650-7664 instruction;
- the county page's link sentence;
- 13-40-113(4)(c), 113.5(1)(a) and (2), and C.R.C.P. 343(i).

The conflict is quoted on both sides, with the statute controlling in a residential county court eviction. Apart from the court facts, the text is the VERIFIED Las Animas row's (word diff). The phone number is given only for reconnecting.

### crt-co-prowers-self-help: OK

719-336-8929 and the email are on both current pages (Judges and Staff; Sherlocks). 719-336-8928 is only on the 2024 and 2023 lists (machine grep). The course uses 8929 and the email, and doesn't call the difference a conflict with a rule. The Important Links piece supports the statewide links.

### crt-co-prowers-mediation-not-published: OK

Round 2's quote edit is in. In the quote, the compelling-reasons sentence now sits between "should not be ordered." and "Parties referred" as one contiguous passage of 13-22-311(1), verbatim. I read 13-22-311 whole. These all match it:
- "where available";
- the abuse bar;
- the five-day objection;
- "(which may include, among others, ...)", which is no wider than "may include, but are not limited to" and keeps the statute's "and";
- the choice of mediators;
- (3) stated as "if", with no "only";
- (4).

(1)'s last sentence (injunctive relief only) doesn't touch a possession or money case. The 13-40-110(1)(a), (d) text is the VERIFIED Las Animas wording.

### crt-co-prowers-sheriff-service-not-published: OK

The word diff against the VERIFIED Las Animas row changes only:
- the court names and the pointers;
- the first sentence (the 15th JD's order page lists no orders).

No saved Prowers page names a sheriff (grep), and the Quick Links list none. Every title 30, 13-40 and Rule 304 piece is found. The zone-fee wording and the 105.5(2) question are kept. The course points to the posted fee table (30-1-108) and the certified fee bill (30-1-109), not to the clerk.

### crt-co-prowers-sheriff-writ-not-published: OK

The word diff against the VERIFIED Las Animas row changes only the court names and one pointer; the Quick Links piece and citation are added. All pieces are found in titles 13, 30 and 38. These are kept as VERIFIED:
- the (gg) readings both ways;
- 122(4) quoted whole;
- the whole-house lien caution;
- the exempt list and the 38-20-116 steps.

### crt-co-prowers-sc-not-published: OK

Round 2's quote and citation edits are in. The 24-11-101(1) list and (2)'s Sunday shift are quoted verbatim, without the spurious `[...]`, and 24-11-101(1)-(2) is cited. Round 1's `rule` edits all hold:
- the full holiday list;
- the October 2027 example;
- "no page says pleadings may be filed by fax or email";
- the appeal fallback.

Other pieces also match:
- venue under 13-6-411.5(1)-(2), with lesson 6's cautious course;
- 13-6-407(2)(b) and 410;
- Rules 504(a), 507, 511(b), 515(a) and 519;
- (b.5).

---

## Contact edits

None. I checked the last 7 lines of `court-contacts-CO.csv` field by field against the saved pages (machine grep):
- **the phones:** 719-336-7424, 719-336-8947, 719-336-8946, 719-336-8929, 719-336-8314, 720-650-7664;
- **the fax:** 719-361-8022;
- **the emails:** becky.fletcher@, richard.chandler@, diane.crow@;
- **the codes:** Courtroom A 2599 570 6021, D 2598 395 4440 (Judge Davidson, Division D), J 2596 349 6269 (Chief Judge Johnson, Division J);
- **the hours** "8:00 a.m. - 12:00 p.m. and 1:00 p.m. - 5:00 p.m.", and the window's "Closed 12 p.m. - 1 p.m.".

Round 1's small claims clerk edit is in. No line offers mail for a new eviction. None sends the landlord to the clerk with questions. The email is published as a filing address only for transcript requests, and 8928/8929 is noted as the row notes it.

---

## Spot-check

Five high-stakes rules, read against the official text:
1. **C.R.S. 24-11-101(1)-(2), 24-11-110 and C.R.C.P. 306(a)(1)-(2).** Checked:
   - the eleven named days and the appointed days;
   - (2)'s Sunday-to-Monday shift, its return continuance, and "Nothing in this section shall prevent the issuing or serving of process";
   - 24-11-110's "shall neither be abated nor defaulted ... continued to the next succeeding full business day at such public office at the same time and place";
   - 306(a)(1)'s backward count, and 306(a)(2)'s list with Columbus Day and "any other day except Saturday or Sunday when the court is closed".

   With the calendar through 2030, the returns row (December 2029 included) and the small claims row match.
2. **CJD 05-03 VI.D (amended effective November 1, 2026).** Checked:
   - the district's posted procedure "(if available)";
   - D.1(b): no transcript work until payment is arranged;
   - D.2: districts "may sell" audio;
   - D.2(b): copies aren't the official record;
   - D.2(c): a transcript request where audio isn't sold;
   - D.3: no listening;
   - D.3(a): ADA requests for copies of digital recordings "will be considered on a case-by-case basis".

   The transcript row matches.
3. **C.R.S. 13-22-311(1)-(4).** Checked:
   - discretionary referral "subject to the availability";
   - the abuse bar "at any time and regardless of prior participation";
   - the five-day objection, and "Compelling reasons may include, but are not limited to, that the costs of mediation would be higher than the requested relief and previous attempts to resolve the issues were not successful";
   - the choice of mediators;
   - (3)'s continuance to a date certain;
   - (4)'s no denial for failure to pay the mediator.

   The mediation row matches.
4. **C.R.S. 13-6-410 with C.R.C.P. 411(b).** Checked:
   - the small claims record;
   - the tape recording satisfying "any requirements of a transcript for appeal, upon the payment of a nominal fee";
   - 411(b): the designated transcription, prepared "in the office of the clerk of the county court or under the supervision of the clerk, within 42 days after the filing of the notice of appeal".

   The transcript and small claims rows match, with the JDF 4 fallback.
5. **C.R.S. 13-40-111(1).** Checked:
   - the summons issued upon filing;
   - a return "not less than seven days but not more than fourteen days after the day of issuing";
   - no default for possession "before the close of business on the date upon which an appearance is due".

   The returns row's window, its Tuesday counts and its default course match.

---

## Leads (not edits)

- The VERIFIED `crt-co-22jd-which-orders-govern` has the same research-process wording in `rule` ("Dolores County's court is in Dove Creek (a later unit)"; "for the Dolores unit").
- Ellipses that mark no omission (listed above) were carried over from VERIFIED rows: the Las Animas twins and the shared Rule 306, 30-1-104(1)(h.5)(II) and 13-40-122 pieces. A library-wide tidy could join the same-page ones. Nothing the quotes claim changes.
