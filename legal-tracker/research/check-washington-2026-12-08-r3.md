# Independent check, round 3 (final): Washington County Court and its Small Claims Division

Staging file: `legal-tracker/research/staging/court-washington.csv` (9 rows, all NEEDS_REVIEW): 8 rows for Washington County Court (two of them statute-only sheriff rows) and 1 for its Small Claims Division. I also checked the 6 proposed contacts in `~/court-corpus-build/CO/courts/washington/CONTACTS-PROPOSED.csv`.

I checked on 2026-12-08 from disk only, after round 1's six edits and round 2's one edit were applied. I didn't draft the rows or do rounds 1 or 2. I fetched nothing, ran no backend tests, didn't use git and edited nothing but this report. I read:
- every row whole (`rule`, `quote`, `citation`, `source_url`, `notes`) and every contact whole;
- `docs/court-research.md`;
- the decision log's three Washington sections (drafting, round 1 applied, round 2 applied);
- `check-washington-2026-12-08-r1.md` and `-r2.md`, and `check-dolores-2026-12-08-r3.md` for the format.

I wrote my own quote checker and calendar model before opening `washington/calc/`. I didn't open `washington-calendar.py`, `build-washington-staging.py`, `washington-rows.py`, `washington-qcheck.py`, the drafter's negatives or either earlier round's scripts.

**Counts: 9 checked. OK 8, MINOR 1, SERIOUS 0.** One staging edit pair, in `crt-co-washington-returns` (rule), for clarity only. It changes no date, tally or course. 0 contact edits. Every date, tally and course the rows state is right, in every calendar world I tested.

| Row | Result |
|---|---|
| crt-co-washington-clerk-filing | OK |
| crt-co-washington-returns | MINOR (finding 1); round 1 and 2 edits checked and right |
| crt-co-washington-remote | OK |
| crt-co-washington-self-help | OK |
| crt-co-washington-mediation-not-published | OK |
| crt-co-washington-security-zones | OK |
| crt-co-washington-sheriff-service-not-published | OK |
| crt-co-washington-sheriff-writ-not-published | OK |
| crt-co-washington-sc-not-published | OK (round 1 edit checked) |

The finding, in one line:
1. **MINOR, returns (rule), where the unposted-day course sits.** Round 2's every-year course for an unposted noon closing is right, but it is the last clause inside the parenthesis of dated 2027 examples. That parenthesis already has a 2027-only sentence saying the same thing. Meanwhile the general step a later-year reader follows still points only to the 2026 list. The count back above tells that reader to count those days as noon closings "in every year". The edit moves the every-year course into the general step, says plainly that it departs from the count back, and drops the duplicate. It also covers a day with a posted whole-day closure (December 24, 2027), so that day isn't read as "no noon closing posted".

**Did rounds 1 and 2 add an error?** No. All seven edits are in the current text word for word. Every dated example they added is right in all eight calendar worlds below. "Counted as closing at noon" appears in both rows, and no later-year noon closing is stated as fact.

## What I did

**Quotes.** I used my own script (`python3 -I`, paths as arguments): `/tmp/claude-1000/s/247620952700/scratchpad/washington-r3/tools/qc.py`.
- **Normalization:** NFKC; curly quotes and dashes folded; soft hyphens, zero-width characters, BOMs, no-break spaces and form feeds handled; whitespace collapsed; a space before closing punctuation dropped. HTML stripped by my own regex (comments, scripts and styles first). Each quote split on `[...]`. Each piece tried as is, with a line-break hyphen joined, and with the hyphen kept.
- **Cuts:** C.R.S. page headers ("-NN-", "Colorado Revised Statutes 2026", "Title NN - ...") cut, and each ANNOTATION block cut to the next section, part or article heading. `rules/lexis/` files cut at their first "Annotations" line.
- **Sources:**
  - every `washington/*.html`;
  - my own `pdftotext` (raw and layout) of `washington/jdf4.pdf` and `media-21153.pdf`, and of `kit-carson/` 2016-A-2, 2021-17 (second amended) and 2020-G;
  - `morgan/txt/ao-2021-17-2nd-amended.txt`;
  - every `rules/lexis/*.txt`;
  - C.R.S. 2026 titles 13, 18, 24, 30 and 38.
- **Results:** 161/161 pieces found, 0 missing.
- **Single-quoted passages in `rule`:** 67, all in their row's own quote. I used a regex that allows apostrophes inside. A stricter one finds 58, also all in their quotes.
- **Annotation cut:** title 13's "An actual appearance always cures a" and title 30's "This section is penal and must be" are each in the raw file once and not found after the cut.
- **Planted negatives: 50 near misses, all caught.** Each had its unaltered control found first. The list is my own, in `.../washington-r3/neg.tsv`, aimed at the facts the round 1 and 2 courses rest on:
  - **The county page:**
    - civil returns at 1:00 p.m.; "Civil and FED" returns; "For FED return dates";
    - a November 24 noon closing; a "Day after Thanksgiving" 2026 closure; a 1:00 p.m. December 24 closing; a posted 2027 Wednesday noon closing;
    - 2:15 p.m. advisements moved to 1:15 p.m.; traffic and misdemeanor cases on the third Wednesday;
    - Hwy 36; 5:00 p.m. hours; a transposed jury fax;
    - appearances "virtual, unless"; virtual appearance "allowed ... without prior approval".
  - **The Judicial Branch pages:** "Christmas Eve" for December 24, 2027; Juneteenth observed on Monday, June 21, 2027; a 3 p.m. 13th JD closing.
  - **Officers and coordinator:** Hockman listed for Washington only; Hansen for Yuma County; "Appointments are required"; a transposed coordinator phone.
  - **Payments and e-filing:**
    - the Collection Investigator Monday to Friday, and at the Akron address;
    - cash accepted by mail;
    - e-filing with a fee waiver; an eviction started in CCE.
  - **AO 2026-1:** "accosted by tenants"; "may be trespassed"; Attachment 3 as the "Washington Combined Court".
  - **Statutes:**
    - court closures in 13-40-112(4)'s "business days"; five days in 13-40-111(1); ten days in 112(3);
    - "next succeeding business day" in 24-11-101(2); "business day" for "full business day" in 24-11-110;
    - Cabrini Day on the second Monday;
    - 24 hours and two weeks in 13-40-113.5;
    - the appellee's fee in 13-6-410; the plaintiff's property in 13-6-411.5(2);
    - twice per location, and three hours, in (gg);
    - cooking utensils dropped from 38-20-102(3)(a); a narrowed pet sentence in 13-40-122(2.5).
  - **Rules:** Columbus Day on the first Monday in Rule 306(a)(2); 49 days in Rule 312(a); trial five days after an answer.
  - **JDF 4 and 2016-A-2:** MP3 audio; "For All Appeals"; payment "after" a transcript is started; delivery to the Managing Court Reporter.

  Two first drafts of negatives were found in the sources: the collections page's "Mon - Fri: 8 a.m. - 5 p.m." belongs to other offices, and one was a bare prefix of the pet sentence. I replaced both with sharper near misses.
- **Fixed copy:** I applied this report's edit to a scratch copy (`.../washington-r3/fixed.csv`). Each old text occurs once in the file. After the edit:
  - 161/161 pieces still pass, 67 passages are still in their quotes, and 50/50 negatives are still caught;
  - the copy has 9 rows, and only `crt-co-washington-returns` `rule` differs.

**Page image (Attachment 3).** I rendered page 5 of `media-21153.pdf` myself at 100 dpi. The row's description matches the image:
- one red strip along the east side of the main building, between it and the paved east lot, with parking-space lines in its southern part;
- "DD" markers along the east edge and a "34" marker at the lower left;
- "Washington County Sheriff Department" as the only building label, and "Washington County Justice Center" at the lower left, cut off;
- no legend or addresses;
- the caption "Attachment 3 / Washington County Justice Center".

No Washington page text uses "Justice Center"; only `media-21153.txt` does. No Washington page mentions a sheriff.

**Calendar: my own model** (`.../washington-r3/tools/cal.py`, `run.py`, `cont.py`), written before I opened `washington/calc/`.
- **Holidays:** C.R.S. 24-11-101(1), with (2)'s Sunday-to-Monday rule. Rule 306(a)(2)'s Columbus Day is counted only when counting back; the courts are open that day.
- **Closures:** a Friday before a Saturday holiday (the 2027 list's June 18, December 24 and December 31, and November 10, 2028).
- **Noon closings:** the posted 2026 ones always. The later-year Wednesday before Thanksgiving, Friday after it and December 24 vary independently, which gives **8 worlds**: all, none, and each mix. Model B (all counted closed) is the row's count-back model.

**Results in model B (A in brackets), all matching the row and notes:**
- **Filing and window:**
  - 1,017 filing days, 4 of them Columbus Days.
  - Open days in the window: 3 on 14 filing days (each 8 to 13 days before Thanksgiving), 4 on 27, 5 on 232 and 6 on 744 [4 on 5, 5 on 257, 6 on 755].
- **Service with the latest return:**
  - 7 days on 916, 6 on 30, 5 on 11, 4 on 58 and 3 on 2 (Tuesday, December 11 and 18, 2029) [7 on 937, 4 on 49].
  - The row's Monday/Friday "4" rule has 0 mismatches in B.
- **Service with the earliest return:** the issue day only on 950. No countable day on 15 filing days: the 4 Columbus Days and the 11 half days, which are the days the row says not to file.
- **Count-back examples:**
  - October 18, 2027 → October 8;
  - June 25, 2027 → June 17;
  - December 3 and December 1, 2027 → November 23;
  - December 31, 2026 → December 23;
  - December 31, 2029 → December 21, 2029.
- **Money cases:**
  - Wednesday filings 49 days on 193, Thursday 48 on 190, Friday 47 on 190, Monday 44 on 172, Tuesday 43 on 193.
  - A week less when the latest Wednesday falls before one of the listed Wednesdays.
  - Two weeks less for filings from October 30 to November 5, 2030 (exactly those five days).
  - A day less for December 8, 2027 → November 23. Two days less for January 8, 2031 → December 23, 2030.
  - The Wednesdays not open at 1:30 p.m. match the row's list, including January 1, 2031.
- **Small claims, 15 days back:**
  - October 26, 2027 → October 8;
  - December 10, 2027 → November 23;
  - January 8, 2027 → December 23, 2026;
  - January 10, 2028 → December 23, 2027.
- **Mailing under 13-40-112(4):** each stated "that day or at the latest" day is the next business day: June 17, December 23 and December 30, 2027; December 23, 2026; the Wednesday before Thanksgiving; November 9, 2028; and the Friday before Columbus Day.

**Continuance: every weekday, morning and afternoon, 8 worlds (16,896 cases).**
- **Test set-up:**
  - Each weekday from December 7, 2026 through 2030 is taken as a closure: a holiday as it is, any other day as a weather closure.
  - The landlord's course, on the posted facts: the next weekday open at the original time, and, if that day is a noon closing, the next weekday open all day too.
  - Compared against every day a reading could continue the matter to:
    - 24-11-101(2)'s "next succeeding day" for a legal holiday, then 24-11-110 for a Saturday or a closed day;
    - 24-11-110 with a half day read as a "full business day" or not;
    - a half day read as closed at an afternoon time.
- **Results:**
  - **0 cases** where a legal day is missing from the course's days.
  - **0 cases** where the course's first day is later than the earliest legal day.
- **The partial-day step** (a return set on a half day, afternoon): 84 cases, all go to the next full day under every reading.
- **The 2027 examples** (round 1 and 2 text) are right in each world. For example:
  - Thanksgiving 9:00 a.m.: B {Nov 26, Nov 29}, none {Nov 26}.
  - Thanksgiving 1:30 p.m.: B {Nov 29}, none {Nov 26}.
  - Tuesday, November 23 closure, afternoon: B {Nov 29}, none {Nov 24}, Wednesday-only {Nov 26}.
  
  In the Wednesday-only world, the morning return after a Tuesday closure can go to Wednesday and then Friday, November 26. Only round 2's every-year sentence (and the 2027 "no noon closing is posted for that ... Friday" sentence) sends the landlord to that Friday. That is why the edit below keeps that sentence's course, unconditioned, rather than limiting it to the first day after a closure.

**Compared with `washington/calc/` afterwards.** Every tally and dated line in `model-a.out` and `model-b.out` agrees with mine: the window, latest and earliest service days and lists, money days by weekday, the Wednesdays not open at 1:30 p.m., the continuance lines and the count-back examples.

**Statutes and rules re-read for this round:**
- C.R.S. 24-11-101(1)-(2) and 24-11-110;
- 13-40-111(1), 112(1)-(4) and 113.5(1)(a), (b), (e), (2);
- 13-6-410 and 411.5;
- C.R.C.P. 306(a) and Small Claims Rule 511(b). The rule's "seven days prior to the first scheduled trial date" is stated as "at least seven days before", the safe reading, as the VERIFIED statewide row has it.

All are stated at their width.

**Pages.** I checked these against the county, location, Judges and Staff, virtual and collections pages and the December announcement:
- the hours, the CLOSED list, Pro Se Resources and the coordinator paragraph;
- the Court Appearances lines and the Important Links;
- the officers (Hansen with no division; Hockman, Division M, all seven counties; Lenan; Mayer's six counties; Gerk; Elliott);
- the payment page;
- the 13th JD's noon closing on December 24, 2026, and no 13th JD line for December 31.

All match.

**Clerk and process notes.** No row sends the landlord to the clerk with questions about practice. "For FED information, please contact the court." isn't turned into a step. The numbers given are for filing, paying, the coordinator, reconnecting, and the county page's own courtroom step for a permitted remote appearance. No research notes are in a `rule` or `quote` field.

## crt-co-washington-returns: MINOR (finding 1)

**Can a landlord follow it?** On substance, yes: every step is right and safe in every world I tested. On layout, after two rounds of additions, the continuance step reads like this:
1. the general step: the next weekday open at the original time;
2. the half-day sub-step, whose list of noon-closing days is "for 2026";
3. a parenthesis of 2027 examples, conditional on 2027 closings;
4. a 2027 sentence for unposted days;
5. last, inside the same parenthesis, round 2's every-year course.

Meanwhile, the count back earlier in the row tells the reader to count the Wednesday before Thanksgiving, the Friday after it and December 24 as noon closings "in every year, whether or not a closing is posted yet".

A landlord in 2029 who follows the general step, with that instruction in mind, finds the course that reverses it only at the end of a parenthesis about 2027. The text that would stop a missed afternoon (round 2's 11 cases) is present, but it is placed where a reader isn't likely to look for it.

Smaller points:
- "a December 24 for which no noon closing is posted" can be read to take in a December 24 with a posted whole-day closure, such as Friday, December 24, 2027. That reading would send the landlord to a closed courthouse, which is harmless, but it contradicts the row's own December 27 example.
- The 2027-only unposted sentence and the every-year sentence duplicate each other.

The edit moves the every-year course into the half-day sub-step, where the reader decides whether the day is a noon closing. It says plainly that this step departs from the count back, adds "or other closure", and deletes the trailing duplicate. The 2027 examples, including their own unposted-day sentence, stay as they are. The edit doesn't limit the course to the first weekday after the closure: in a world where only the Wednesday closes at noon, a morning matter after a Tuesday closure can go on to an unposted Friday, and the moved text still reaches that Friday ("when this step leads to it" covers the next weekday open all day).

Replace (rule):
> if that day is one the court closes at noon (the county page lists the Wednesday before Thanksgiving, the Friday after it and December 24 for 2026), whether it is a 'full business day'

with:
> if that day is one the court closes at noon (the county page lists the Wednesday before Thanksgiving, the Friday after it and December 24 for 2026; in this step, unlike the count back above, a Wednesday before Thanksgiving, a Friday after it or a December 24 in any year for which no noon closing or other closure is posted isn't counted as one: it may be a full business day, so when this step leads to it, be at the courthouse that day at the original time, morning or afternoon, and, if the matter isn't heard or reset, also on the next weekday the court is open all day), whether it is a 'full business day'

Replace (rule):
> ; in any year, treat a Wednesday before Thanksgiving, a Friday after it or a December 24 for which no noon closing is posted the same way: be at the courthouse that day at the original time, and, if the matter isn't heard or reset, also on the next weekday the court is open all day)

with:
> )

(Each old text occurs once in the file. No quoted passage changes. Applied together on my scratch copy. The course the edited text gives equals the course on the posted facts, which had 0 misses in all 8 worlds.)

**Everything else in the row is right:**
- the money-only reading of the Wednesday 1:30 p.m. line, with no eviction step built on it;
- the officers and the 13-6-501(5) waiver;
- the statute and rule pieces;
- the window and service tallies, the Monday/Friday 4-day rule, the Columbus Day and 2027 Friday handling, and the no-filing days;
- the money Wednesdays and both count-back examples;
- the mailing course on both readings;
- the victim-survivor, alias, appearance and partial-day steps.

## crt-co-washington-sc-not-published: OK
- Round 1's "is counted as closing at noon" is in place, and the four 15-day examples are right (above).
- The rest is right:
  - the Wednesday line read as not saying whether small claims trials are on it;
  - the magistrate objection;
  - the remote sentence;
  - venue and its 13-6-411.5(2) caution, and the 13-6-407(2)(b) property-manager sentence;
  - the 13-6-410 sentences and the "nominal fee" question left for the courts;
  - the JDF 4 course (2016-A-2's "deliver it to the Clerk of Court"; JDF 4's $35 audio "For Small Claims Appeals only" and the full-cost certification);
  - the 411(a)-(b) steps.

## crt-co-washington-clerk-filing: OK
- The court facts all match the pages:
  - the address, box, phones, email and the unlabeled 970-514-9757 / "Jury Fax";
  - Lenan;
  - the hours and closures;
  - the payment page and both pages' Collection Investigator hours;
  - the pro se line.
- The pro se line is a difference between two practice pages, not a conflict with a rule above, and the course follows the narrower statewide page.
- The fee-waiver question is left for the courts, with a safe course (paper at the counter).

## crt-co-washington-remote: OK
- The virtual page's approval and livestream sentences and the county page's in-person and courtroom sentences are verbatim.
- 13-40-113.5(1)(a) (with the 48-hour discretion), (2) and 113(4)(c) are stated at their width, and the statute controls in residential county court evictions.
- The courtroom step is the page's own logistics step, used only when the court's papers don't name the courtroom.

## crt-co-washington-self-help, crt-co-washington-mediation-not-published: OK
- The coordinator paragraph is verbatim, Mayer is listed for six counties, Washington among them, and no clinic is linked.
- 13-40-110(1)(a) and (d) are stated with their exceptions and the affirmative-defense dismissal.

## crt-co-washington-security-zones: OK
- The order's text matches the PDF: the accosted sentence, red areas, posting, signs, enforcement, trespass, the chief judge's power to change the maps, "without impairing" and August 7, 2026.
- Attachment 3 is described as the image shows, and the map labels are given without quotation marks.
- The reach sentence is no wider than the order. The course is safe whichever building the court is in.

## crt-co-washington-sheriff-service-not-published, crt-co-washington-sheriff-writ-not-published: OK
- Every statute piece is found with annotations cut.
- The open questions (30-1-105.5(2) in a zone county, the zone fee, the notice-to-quit fee, (gg)'s $200 width, the lien on a whole house) are left for the courts with cautious courses.
- No sheriff practice is claimed, and no page read links the sheriff.

## Contacts
I checked all 6 against the pages they cite. These match:
- the addresses, box, phones, emails, the jury line and fax;
- the hours and the 2026 noon closings, stated for 2026 only;
- Lenan, Hansen, Hockman, Mayer's six counties, Gerk (970-526-3969) and Elliott;
- the payment details;
- the "Not published" self-help street and hours;
- no sheriff_civil row.

The clerk contact's return sentences match the row's reading. No edits.

## Leads (not findings)
- **Statewide, not this unit:** 24-11-101(1) makes "any day appointed or recommended by ... the president of the United States as a day of fasting or prayer or thanksgiving" a legal holiday.
  - The courts are open on such days. One example is the National Day of Prayer the President proclaims each year on the first Thursday in May; I haven't read the federal designation.
  - The returns row's own count-back course says to skip a "legal holiday under 24-11-101", and 24-11-101(2) would continue a return set on such a day to the next day.
  - No row in `court-rules-CO.csv` and nothing in the decision log mentions such a day.
  - Whether a proclaimed day of prayer counts is for the courts. A statewide row (or a sentence in the statewide counting row) could give the cautious course: serve by the day before, and attend the return as set. My calendar, like the drafter's, doesn't count those days.
- **App note:** the returns row's course is one paragraph of about 25,000 characters. When the Legal Tracker shows it, it should be split into its steps: filing, service, mailing, money cases, appearance and continuance.
- Round 1's and 2's lead stands: Yuma's VERIFIED returns row may need the same every-year unposted-day course, placed in its general step as above (a targeted look).
- The drafter's leads stand:
  - the Washington County Sheriff in Chrome;
  - the "later unit" wording in `courts-CO.csv` and in the Logan, Morgan and Yuma district contacts;
  - rechecking the county page's noon closings in late 2027.
