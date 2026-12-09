# Independent check, round 2: Washington County Court and its Small Claims Division

Staging file: `legal-tracker/research/staging/court-washington.csv` (9 rows, all NEEDS_REVIEW): 8 rows for Washington County Court (two of them statute-only sheriff rows) and 1 for its Small Claims Division. I also checked the 6 proposed contacts in `~/court-corpus-build/CO/courts/washington/CONTACTS-PROPOSED.csv`.

I checked on 2026-12-08 from disk only, after round 1's six staging edits were applied. I didn't draft the rows or do round 1. I fetched nothing, ran no backend tests, didn't use git and edited nothing but this report. I read:
- every row whole (`rule`, `quote`, `citation`, `source_url`, `notes`) and every contact whole;
- `docs/court-research.md`;
- the decision log's "Washington: drafting (2026-12-08)" and "Washington: round 1 applied (2026-12-08)" sections;
- `check-washington-2026-12-08-r1.md`;
- `check-dolores-2026-12-08-r2.md`, for the format.

I wrote my own quote checker and calendar model before opening `washington/calc/`. I didn't open `washington-calendar.py`, `build-washington-staging.py`, `washington-rows.py`, `washington-qcheck.py`, the drafter's negatives or round 1's scripts.

**Counts: 9 checked. OK 8, MINOR 1, SERIOUS 0. Not a clean round:** 1 staging edit, in `crt-co-washington-returns` (rule). 0 contact edits. Every stated date and tally is right.

| Row | Result |
|---|---|
| crt-co-washington-clerk-filing | OK |
| crt-co-washington-returns | MINOR (finding 1); round 1's four edits checked and right |
| crt-co-washington-remote | OK |
| crt-co-washington-self-help | OK |
| crt-co-washington-mediation-not-published | OK |
| crt-co-washington-security-zones | OK |
| crt-co-washington-sheriff-service-not-published | OK |
| crt-co-washington-sheriff-writ-not-published | OK |
| crt-co-washington-sc-not-published | OK (round 1's edit checked) |

The finding, in one line:
1. **MINOR, returns (rule), the unposted-day course:** round 1's fix covers an unposted noon closing only for the dated 2027 Thanksgiving-week examples. The same gap exists in 2028 to 2030, at Thanksgiving and on December 24, 2029 and 2030 (11 afternoon cases). The general rule is right when read on the facts: go to the next weekday the court is open at the original time. But a landlord who carries the row's "count ... in every year" from the count-back into a continuance would skip an afternoon on a day that turns out to be a full day. The edit states the unposted-day course for every year.

**Did round 1 add an error?** No. Round 1's six edits are in place word for word, and each one is right (below).

## What I did

**Quotes.** I used my own script (`python3 -I`, paths as arguments): `/tmp/claude-1000/s/247620952700/scratchpad/washington-r2/tools/qc.py`.
- **Normalization:**
  - NFKC; curly quotes and dashes folded; soft hyphens, zero-width spaces, BOMs, no-break spaces and form feeds handled; whitespace collapsed; a space before closing punctuation dropped.
  - HTML stripped by my own regex (scripts, styles and comments first).
  - Each quote split on `[...]`. Each piece tried against three versions of each source: as is, with a line-break hyphen joined, and with the hyphen kept.
  - C.R.S. page headers cut, and each ANNOTATION block cut up to the next section heading. `rules/lexis/` rule files cut at their first Annotations line.
- **Sources:**
  - every `washington/*.html`;
  - my own `pdftotext` (layout and raw) of `washington/jdf4.pdf` and `media-21153.pdf`, and of `kit-carson/` 2016-A-2, 2021-17 (second amended) and 2020-G;
  - `morgan/txt/ao-2021-17-2nd-amended.txt`;
  - every `rules/lexis/*.txt`;
  - C.R.S. 2026 titles 13, 18, 24, 30 and 38 from `~/local-corpus-build/CO/_state/statutes/`.
- **Results:**
  - 161/161 pieces found, 0 missing.
  - Inside `rule`, 67 single-quoted passages (a looser regex that allows apostrophes inside), all in their row's own quote.
- **Annotation cut:** title 13's "An actual appearance always cures a" is in the raw file once. After the cut it is not found, which shows the cut works.
- **Planted negatives: 45 near misses, all caught.** Each had its unaltered positive control found first. The list is my own, in `.../washington-r2/tools/neg.tsv`:
  - **The county page:**
    - civil returns at 1:00 p.m.; "Civil and FED" returns; "For FED return dates";
    - a November 24 noon closing; a "Day after Thanksgiving" 2026 closure; a 1:00 p.m. December 24 closing; a "Day after Thanksgiving" 2027 line;
    - Hwy 36; Monday-Thursday hours; a transposed jury fax;
    - appearances "virtual, unless" in person is permitted; a "meeting code" from the clerk.
  - **The virtual page:** "will be allowed" without approval.
  - **AO 2026-1:** "accosted by tenants"; "may enforce"; a June date; Attachment 3 as the "Combined Court".
  - **Payments:** Collection Investigator Monday to Friday; cash accepted by mail.
  - **E-filing:** "can E-File" with a fee waiver; "can be started in CCE"; "shall accept e-mailed pleadings".
  - **The coordinator:** "Appointments are required"; a transposed coordinator phone.
  - **Statutes:**
    - "court closures" in 13-40-112(4); five days in 13-40-111(1);
    - the second Monday as Cabrini Day; "next succeeding business day" in 24-11-101(2); "business day" for "full business day" in 24-11-110;
    - $45 in 30-1-104(1)(a.5); $300 in (gg); a 45-day writ;
    - the plaintiff's property in 13-6-411.5(2); the appellee's fee in 13-6-410; ten homes in 13-40-110(1)(d); 24 hours and two weeks in 13-40-113.5.
  - **Rules:** "Indigenous Peoples' Day" in Rule 306(a)(2); 49 days and 15 days in Rule 312(a); ten days in Rule 504(a).
  - **JDF 4, 2016-A-2 and the holiday pages:** $25 audio; the Managing Court Reporter; a "Christmas Eve" 2027 label; a 1:00 p.m. 13th JD closing.
- **Fixed copy:** I applied this report's 1 edit to a scratch copy (`.../washington-r2/fixed.csv`). The old text occurs once in the file. After the edit, 161/161 pieces still pass and 45/45 negatives are still caught. The copy still has 9 rows.

**Page image (Attachment 3).** I rendered page 5 of `media-21153.pdf` myself (`pdftoppm`, 90 dpi). The row's description matches it:
- one red strip along the east side of the main building, between it and the paved lot to the east, with parking-space lines in its southern part;
- "DD" markers along the east edge and a "34" marker at the lower left;
- "Washington County Sheriff Department" as the only building label, and a "Washington County Justice Center" label at the lower left, cut off at the bottom;
- no legend or addresses;
- the caption "Attachment 3 / Washington County Justice Center".

No Washington page text in the corpus uses "Justice Center" (only `media-21153.txt` does).

**Calendar: my own model** (`.../washington-r2/tools/cal.py`, `run.py`, `cont.py`), written before I opened `washington/calc/`.
- **Holidays and closures:**
  - 24-11-101(1), with (2)'s Sunday-to-Monday rule;
  - Rule 306(a)(2)'s Columbus Day, counted only when counting back (the court is open that day);
  - the Judicial Branch's 2027 Fridays (June 18, December 24, December 31);
  - a Friday before a later Saturday holiday (only November 10, 2028 falls in range).
- **Noon closings, three worlds:**
  - B: every year, counted as closed;
  - A: every year, counted as open;
  - N: only the posted 2026 ones happen, and later years' days are full days.
- **Eviction window (B and A), all matching the row and notes:**
  - 1,017 filing days, 4 of them Columbus Days.
  - Model B: 3 open days on 14 filing days (each 8 to 13 days before Thanksgiving), 4 on 27, 5 on 232 and 6 on 744. Model A: 4 on 5, 5 on 257 and 6 on 755.
  - Latest return, model B: 7 days to serve on 916 filing days, 6 on 30, 5 on 11, 4 on 58 and 3 on 2 (Tuesday, December 11 and Tuesday, December 18, 2029). Model A: 937 and 49.
  - Earliest return: only the issue day on 950. No countable service day on 15 filing days (the 4 Columbus Days and 11 half days).
  - The row's Monday/Friday "4" rule: 0 mismatches in B, the model the row counts in. No 4 falls on any other weekday, and every Friday 4 is within two weeks before Thanksgiving.
- **Count-back examples, all right:**
  - October 18, 2027 → October 8;
  - June 25, 2027 → June 17;
  - December 3 and December 1, 2027 → November 23;
  - December 31, 2026 → December 23;
  - December 31, 2029 → December 21, 2029.
- **Money cases (B), all right:**
  - Wednesday filings 49 days on 193, Thursday 48 on 190, Friday 47 on 190, Monday 44 on 172, Tuesday 43 on 193.
  - A week less when the latest Wednesday is November 24, 2027, November 22, 2028, July 4, 2029, November 21, 2029, June 19, 2030, November 27, 2030 or December 25, 2030.
  - Two weeks less for filings October 30 to November 5, 2030.
  - A day less for December 8, 2027 → November 23 (and the July 18, 2029 and January 15, 2031 cases). Two days less for January 8, 2031 → December 23, 2030.
  - The list of Wednesdays not open at 1:30 p.m. is the same as the row's.
- **Small claims, 15 days back, all right:**
  - October 26, 2027 → October 8;
  - December 10, 2027 → November 23;
  - January 8, 2027 → December 23, 2026;
  - January 10, 2028 → December 23, 2027.
- **Continuance after a closure:**
  - I took every weekday from December 7, 2026 through December 31, 2030 as a closure, at a morning and an afternoon time: 2,124 cases.
  - For each case I computed every day a reading could continue the matter to:
    - 24-11-110 with a half day as a full business day or not;
    - a half day as a "closed" day even in the morning, or not;
    - for a legal holiday, 24-11-101(2)'s "next succeeding day", then 24-11-110 for a Saturday or a day closed at that time.
  - **Results by world:**
    - **World B (the closings happen), course computed on B:** 0 cases where the course's first day isn't the earliest possible day, and 0 where its days miss the latest.
    - **World N, course computed on N:** 0 and 0.
    - **World N, course computed on B** (a landlord who assumes the later-year closings): 14 afternoon misses. 3 are in 2027 and are now covered by round 1's conditional example. 11 are not covered: the Tuesday, Wednesday and Thursday of Thanksgiving week in 2028, 2029 and 2030, plus Friday, December 21, 2029 and Monday, December 23, 2030 (finding 1).
    - **The unposted-day course stated for every year** (finding 1's edit): 0 misses in world B and 0 in world N.
  - **The dated 2027 examples (round 1's edit), all right in both worlds:**
    - Thanksgiving, 9:00 a.m.: B {Nov 26, Nov 29}, N {Nov 26}.
    - Thanksgiving, 1:30 p.m.: B {Nov 29}, N {Nov 26}.
    - Weather closure on Tuesday, November 23, morning: B {Nov 24, Nov 29}, N {Nov 24}.
    - The same closure, afternoon: B {Nov 29}, N {Nov 24}.
    - December 24, 2027 → December 27.
  - The conditional text plus the unposted-day clause covers every one of these.
- **After comparing,** I opened `washington/calc/model-a.out` and `model-b.out`. Every tally and dated line agrees with mine. The drafter's continuance check covers world B only, which is why the 11 later-year cases didn't show.

**Contacts.** I checked all 6 against the county, location, Judges and Staff, virtual and Collections pages:
- the addresses, box, phones, emails and the jury line and fax;
- the hours and the 2026 noon closings (stated for 2026 only);
- Lenan, Hansen, Hockman, Mayer's six counties, Gerk (970-526-3969), Elliott (970-521-0609) and `washingtonjury@`;
- the "Not published" self-help street and hours;
- no sheriff_civil row.

All match. No edits.

**Clerk and process notes.** No row sends the landlord to the clerk with research questions. The "confirm which Courtroom" step is the county page's own instruction for a party's own appearance, used only when the court's papers don't name the courtroom. No research notes are in a `rule` or `quote` field.

## crt-co-washington-returns: MINOR (finding 1)

**Round 1's edits, checked.**
- The 2027 examples are now conditional ("if the court closes at noon on Wednesday, November 24 and Friday, November 26, 2027, as the county page lists for those days in 2026"). The morning weather example has its "if not heard or reset" again. The unposted-day course for that week is right in both worlds (above).
- "Counted as closing at noon" (twice), "counted so every year", "the course never sets one on the Wednesday before Thanksgiving" and "lists Wednesday, November 25," read right and state no later-year closing as fact.

**Finding 1 (MINOR): the unposted-day course stops at 2027.** The general step says to go "on the next weekday the court is open at that time", and if that day "is one the court closes at noon (the county page lists ... for 2026)", to go only for a morning time and then to the next full day. Read on the facts, that is right in every world I tested. But the row also tells the landlord, for counting back, to count the Wednesday before Thanksgiving, the Friday after it and December 24 as closed "in every year, whether or not a closing is posted yet". The only text that says an unposted day may be a full business day, and must be attended at the original time, is inside the 2027 example.

Here is the risk. Take an afternoon return after a closure on Tuesday, November 20, 2029, or on Friday, December 21, 2029. A landlord who assumes the usual noon closing would skip Wednesday, November 21 or Monday, December 24 and go to the next full day. If the court is open all day, 24-11-110 has already continued the matter to that day at 1:30 p.m., and the landlord misses it. This is the gap round 1 fixed, in the years round 1's edit doesn't reach (11 cases, 2028-2030). I call it minor, not serious, because no sentence tells the landlord to skip those days, and the general rule followed literally is safe.

Replace (rule):
> it may be a full business day, so be at the courthouse that day at the original time, morning or afternoon, and, if the matter isn't heard or reset, also on Monday, November 29)

with:
> it may be a full business day, so be at the courthouse that day at the original time, morning or afternoon, and, if the matter isn't heard or reset, also on Monday, November 29; in any year, treat a Wednesday before Thanksgiving, a Friday after it or a December 24 for which no noon closing is posted the same way: be at the courthouse that day at the original time, and, if the matter isn't heard or reset, also on the next weekday the court is open all day)

(The old text occurs once in the file. No quoted passage changes.)

**Everything else in the row is right:**
- the money-only reading of the Wednesday 1:30 p.m. line, with no eviction step built on it;
- the window and service tallies, the Monday/Friday 4-day rule and the Columbus Day and 2027 Friday handling;
- the mailing course: a filing on the Wednesday before Thanksgiving is mailed by that Friday, which is a business day under 13-40-112(4) in every world;
- the victim-survivor, alias and partial-day steps;
- the 13-6-501(5) magistrate sentence.

## crt-co-washington-sc-not-published: OK
- Round 1's "is counted as closing at noon" is in place.
- The four 15-day examples are right.
- The rest is right too:
  - the venue course and its 13-6-411.5(2) caution;
  - the 13-6-407(2)(b) property-manager sentence;
  - Rule 511(b) "at least seven days" (as the VERIFIED statewide row has it);
  - the remote sentence;
  - the JDF 4 course: 2016-A-2's "deliver it to the Clerk of Court" and the order's listing of Washington; JDF 4's $35 audio "For Small Claims Appeals only" and the full-cost certification;
  - the 13-6-410 "nominal fee" question left for the courts;
  - the 411(a)-(b) designation and objection steps.

## crt-co-washington-clerk-filing: OK
- The court facts match the pages: address, box, phones, unlabeled 970-514-9757 and "Jury Fax", email, Lenan, hours, closures, the payment page and both pages' Collection Investigator hours.
- The pro se "new case" line is a difference with the statewide page, not a conflict with a rule above. The course follows the narrower statewide page.
- The fee-waiver question is left for the courts, with a safe course (paper at the counter).

## crt-co-washington-remote: OK
- The virtual page's prior-approval and livestream sentences and the county page's in-person and courtroom sentences are verbatim.
- 13-40-113.5(1)(a) (with the 48-hour discretion), (2) and 113(4)(c) are stated at their width, and the statute controls in residential county court evictions.
- CJD 23-03 governs the rest.

## crt-co-washington-self-help, crt-co-washington-mediation-not-published: OK
- The coordinator paragraph is verbatim, and Mayer is listed for six counties, Washington among them.
- No clinic is linked. The Important Links include Request an Interpreter and Find a Mediator.
- 13-40-110(1)(a) and (d) are stated with their exceptions, and the affirmative-defense dismissal is kept.

## crt-co-washington-security-zones: OK
The order's words match the PDF: the accosted sentence, red areas, posting, signage, enforcement, trespass, the chief judge's power to change the maps, "without impairing" and August 7, 2026. The Attachment 3 description matches the page image. The reach sentence is no wider than the order, and the course is safe whichever building the court is in.

## crt-co-washington-sheriff-service-not-published, crt-co-washington-sheriff-writ-not-published: OK
- Every statute piece is found, with annotations cut.
- The open questions (zone fees, 30-1-105.5(2), the notice-to-quit fee, the (gg) $200 width, the landlord's lien on a whole house) are left for the courts with cautious courses.
- No sheriff practice is claimed.

## Leads (not findings)
- If finding 1 is applied, the same every-year sentence may belong in any other 13th JD row that carries a continuance course and the posted 2026 noon closings: Yuma's VERIFIED returns row is round 1's lead. A targeted look, not a re-audit.
- The drafter's leads stand:
  - the Washington County Sheriff in Chrome;
  - the "later unit" wording in `courts-CO.csv` and in the Logan, Morgan and Yuma district contacts;
  - rechecking the county page's noon closings in late 2027.
