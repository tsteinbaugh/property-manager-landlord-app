# [Court research] Group A targeted fix (notes and citations): independent check, round 1 (2026-12-14)

Checker's report on commit 4e6cd16 ("group A": `decision-log-CO.md`, "Targeted fix: notes and citations, group A (2026-12-14)"; ledger `colorado-open-leads-2026-12-14.md` items 3, 4, 5, 6, 27 and part of 29). Read from `git show 4e6cd16`, the parent and committed CSVs, the decision log, the check-*.md reports, `~/court-corpus-build/CO/fixes/group-a-2026-12-14.diff.txt` and the saved corpus. No web, no browser. Nothing else in the repo was edited.

**Result: 0 serious, 4 minor.** Every edit is notes, citation, source fields or `next_step`, and every one checked is right. The minor findings are one overbroad sentence in the log (item 3), one contact the fix wrongly treated as having no copy (Delta), three contacts whose URL and file lists are now out of step, and the Bent CSV quoting the fixer reported, confirmed with the exact fix. Recommendation: apply the minor edits below and close group A. A round 2 isn't needed; a quick reread of the four edits is enough.

## 1. Scope and CSV integrity

- **Files:** the commit touches only `docs/court-research.md`, the ledger, the decision log and the three CSVs. A later diff of the three CSVs against 4e6cd16 is empty.
- **Field-by-field comparison** of the parent (4e6cd16^) and the commit, read with Python `csv`:
  - `court-rules-CO.csv`: 1004 lines both sides, same header. Changed: `notes` 163, `citation` 73. No change to `rule`, `quote`, `source_url`, `effective_date`, `last_checked`, `verification_status` or `lease_row`.
  - `court-contacts-CO.csv`: 429 lines. Changed: `notes` 24, `source_url` 103, `source_file` 103. No other field changed.
  - `courts-CO.csv`: 152 lines. Changed: `next_step` 10. Status and dates are untouched.
  - Every changed `notes`, `next_step`, `source_url` and `source_file` is a pure append. 70 of the 73 `citation` edits are appends. In the other 3 (`crt-co-eagle-sheriff-guides-outdated`, `-summit-sheriff-guides-outdated`, `-clear-creek-sheriff-guides-outdated`), "; 36 U.S.C. 119" is inserted before the closing Garate cite. Removing that string gives the old value back exactly, in all 73.
  - 163 notes = 126 round notes + 28 "four weekdays" notes + 12 item 6 rule rows − 3 rows that got both a round note and an update (`crt-co-4jd-business-affidavit`, `-4jd-cjo-22-07-closures`, `-9jd-which-orders-govern`). This matches the log.
  - The diff file's 559 = 73 + 126 + 12 + 28 + 24 + 10 + 2 × 143 (each added file counts once in `source_file` and once in `source_url`).
- **Checkers:** `check-court-research.py CO`: OK (151 courts, 1003 rule rows). `check-court-contacts.py CO`: OK.
- **Bent contact (line 314):** confirmed. It parses as 14 fields, in the parent too. The unquoted `notes` field ("District court and Bent County Court sit here ...") holds one comma, "adjacent parking areas, with narrow exceptions". It arrived with the Bent merge, c08ca55 (2026-12-05), not with group A. Group A didn't edit this row. See minor M4 for the fix.

## 2. Item 3: 36 U.S.C. 119 citations

- **What's there now:** 86 rows name 36 U.S.C. 119. Before the fix, 8 cited it. Group A cited it in 73 more (81 in all):
  - 39 rows name it in `rule`. Every one also gives a Day of Prayer course there.
  - 34 rows give the Day of Prayer course in `rule`, and their notes quote 36 U.S.C. 119. In 31 of them it's the 2026-12-08 targeted fix's read ("The President shall issue each year a proclamation designating the first Thursday in May as a National Day of Prayer"). In the 3 Hinsdale rows (`-clerk-filing`, `-closures`, `-sc-not-published`) it's the Hinsdale rule 80 read (govinfo.gov, 2026-12-09).
  - Every one of the 73 rests on the statute. None names it without applying it.
- **The 5 Hinsdale rows left uncited are rightly left:** `-remote`, `-self-help`, `-mediation-not-published`, `-sheriff-service-not-published` and `-sheriff-writ-not-published`. Their `rule` has no Day of Prayer course, and they name the statute only in their notes' read list.
- **No row that names the statute and applies it is missing the cite.**
- **But the log's closing sentence is wider than that:** "every row whose rule rests on it cites it". 70 more rows give the National Day of Prayer (the first Thursday in May) a course in `rule` and neither name nor cite 36 U.S.C. 119. Examples: `crt-co-den-closures-vs-legal-holidays`, `crt-co-kc-closures`, `crt-co-22jd-ao-2026-02-paper-filings`, `crt-co-larimer-civil-settings`, `crt-co-jackson-closures`, `crt-co-chaffee-returns`. They are outside item 3 as the ledger defines it ("named but not cited"), so the fix was right to leave them. Only the log claim needs narrowing (M1).

## 3. Item 5: round notes

- **Checked: all 126 rows, by script.**
- **Unit:** for each row, the commit that first added its id to `court-rules-CO.csv`. Every row's sentence names the unit whose merge commit added it:
  - Adams 4 (e8d28a7), El Paso 26 (3bedac6), Jefferson 7 (0d6846a), Larimer 12 (5c50828), Douglas 11 (591dbff), Boulder 10 (b2c6e10), Pueblo 15 (e44e290), Mesa 7 (7e730af), Broomfield 3 (37920a5), Fremont 4 (bb9ef7b);
  - Garfield 8 (7533528), La Plata 7 (13640dd), Montrose 12 (c48bd79).
  - The commit dates are 2026-12-03 for the first ten and 2026-12-04 for the last three, as the sentences say.
- **Drafting date:** each row's first "Drafted YYYY-MM-DD" equals the date its sentence gives for the rounds (0 mismatches).
- **Log headings:** for each of the 12 non-El Paso units, the log has "<Unit> rows: round 1", "round 2" and "round 3, spot-check(,) (and) merge". Each is dated the same day (Fremont's say "2026-12-03 night").
- **Reports:** all 39 `check-<unit>-<date>-r1..r3.md` files exist, each dated as the sentence says. The Adams money-mediation row's separate rounds (2026-12-05) aren't involved: none of the 4 Adams rows is that row.
- **Nothing missed:** after the fix, no row's notes end with "no independent check yet" and no round, merge or check report after it.
- **El Paso:**
  - Before 4e6cd16 the log had only "El Paso rows: round 1" and "round 2". The only mention of a round 3 was the 2026-12-05 lead.
  - `check-el-paso-2026-12-03-r3.md` reports "29 checked. OK 28, MINOR 1, SERIOUS 0", checked 2026-12-03. The one minor is in `crt-co-elpaso-fed-trial-notices-habitability`.
  - Commit 3bedac6 (2026-12-03 17:44 -0700, "29 rows VERIFIED and merged; El Paso courts RESEARCHED") adds the r3 report and the 29 rows.
  - That habitability row carries round 3's fix in both places:
    - `rule`: the replacement sentence, word for word ("The order sets these hearings at 10:00 a.m. by Webex, and its opening paragraph holds every CVL trial and hearing by Webex unless a party asks for an in-person proceeding ...; the statute makes appearing in person a choice the court must allow, not a request. The statute controls.").
    - `citation`: "Division CVL Operations Order, opening paragraph and paras. 8 and 11 (May 26, 2026); C.R.S. 13-40-113.5(1)(a)".
  - The El Paso sentence ("round 3 on 2026-12-03 (... 0 serious, 1 minor) ... VERIFIED and merged on 2026-12-03 (commit 3bedac6)") is right on every point, and the log entry now records the round.

## 4. Item 6: "later unit" notes

- **RESEARCHED dates:** every one of the 46 court-plus-date pairs in the 12 rule updates, 24 contact updates and 10 queue lines matches `courts-CO.csv` (status RESEARCHED, `checked_date`), with 0 mismatches.
- **"Every <N> JD county court is (now) researched":** true for every district named. Each district's county courts in `courts-CO.csv` are all RESEARCHED.
- **Contacts:** each update names exactly the courts its old notes called later units. Checked for all 24, including the narrower ones: line 227 (Clear Creek only), 232 (Custer and Park), 279 (Custer) and 304 (Lincoln).
- **Claims checked against the drafting entries:**
  - Teller is unit 22, with no district rows. `crt-co-teller-clerk-filing` gives 2022-7.
  - Chaffee's listing is Fremont's plus 20-03 and 10-02 (unit 27). Park's is item for item Fremont's (unit 35). Custer's is Park's media links plus 10-02 (unit 48).
  - Lake, Summit and Clear Creek have the same nine orders as Eagle (units 23, 26, 28). Grand has the same nine (unit 32). Routt added no district rows (unit 25).
  - Huerfano's listing is item for item Las Animas's, 18-06 and 22-09 (unit 37).
  - Rio Blanco's 2025-03 (August 8, 2025, Meeker closed for the Lee and Elk Fires) and 2025-04 (August 13, 2025, rescinding it, with the judges' discretion on remote appearances) are both spent and have no district row. They are cited in the returns and remote rows. This is stated no wider than the Rio Blanco entry.
  - The 15th JD empty order pages: Baca (topic 12), Cheyenne (17) and Kiowa (38), each `cjo-list-p0.html` an empty order view, per units 42, 55 and 61.
  - Saguache JDF 4 (`saguache/jdf4-2025-09.pdf`, R: April 24, 2024): as in the Saguache entry's lead.
  - Lincoln: the courthouse at 103 Third Ave., Hugo, is a 25-31 facility with no 25-12-style order. This is the Lincoln entry's own lead.
  - Gilpin's listing is Jefferson's plus the spent 2020-04 (Revised), unit 34. Dolores's is Montezuma's less 2025-01, unit 49.
  - The 13th JD's only district rows after the pilot are the Logan unit's two (6330367).
  - The 17th JD district rows came with Adams (e8d28a7).
- **Consistency:** no update contradicts its row's `rule`. In `crt-co-9jd-which-orders-govern` and `crt-co-15jd-which-orders-govern` the updates say in so many words that the rule's own list is left as is.

## 5. Item 27: contacts' source fields

- **Checked: all 103 contacts and all 143 added file and URL pairs, by script.**
  - **The file exists:** every added file is under `~/court-corpus-build/CO/` (0 missing).
  - **The URL matches the folder's record:** every added URL equals that file's line in its folder's `SOURCES.txt` or `COPIED-FROM.txt` (0 mismatches). The pairs are 40 e-filing, 51 announcement, 5 holidays and 47 collections.
- **E-filing (40):**
  - Every contact credits "E-Filing for Non-Attorneys (not with a fee waiver)", "(not with a fee waiver, per the statewide page)" or Morgan's "(on paper with a fee waiver)".
  - The file says "Currently, you can't E-File if you have received a fee waiver". That supports all three wordings.
  - Ouray's clerk contact, the Hinsdale round 3 lead, is among the 40.
- **The December 2026 closures announcement (51):**
  - Every contact credits it, as "(Judicial Branch announcement)" or "the Judicial Branch's December 2026 announcement".
  - Each unit's copy has the same body text (only the page chrome differs).
  - Each copy names that county or its district with the closing the contact states:
    - 7th JD closed all day December 24, with Delta closing at noon;
    - 8th JD noon closings on December 24 and 31;
    - 11th and 22nd JD closed December 24;
    - 13th JD closes at noon December 24;
    - 15th JD noon closings on December 24 and 31.
  - **Baca and Prowers:** the Cheyenne copy is right for them. It lists "15th Judicial District (Baca, Cheyenne, Kiowa, and Prowers counties) ... will close at noon" under both Thursday, Dec. 24 and Thursday, Dec. 31, 2026. This matches the contacts and `fix-baca-prowers-noon-2026-12-10.md`.
- **2027 Holiday Closures (5, all Hinsdale):**
  - Each contact says "closed Friday, June 18, 2027 (Judicial Branch 2027 closures, the third Friday of that June)".
  - `hinsdale/holidays.html` lists "Friday, June 18, 2027 - Juneteenth (observed)", and June 18, 2027 is the third Friday.
  - Two of them (the Small Claims clerk and the 7th JD clerk) also got `hinsdale/collections-d07.html`. Each credits the D07 page for the Lake City courthouse address for mailed payments, which the page gives.
- **Collections & Payments (47):**
  - Each contact names the D<NN> page that matches its file.
  - Every phone number and e-mail address the contacts credit to that page is on the page.
  - Alamosa's 719-589-7626 is credited to the county page, not D12, and it is on the county page.
  - The addresses, PO boxes and window hours credited to D06, D07, D08, D09, D13, D15, D16 and D22 are on the pages.
- **No other gaps:** no contact credits the announcement, a D page, the 2027 closures or the e-filing fee-waiver line without the matching file, except Delta (M2).
- **Delta is not as the log says:** the log says "the Delta folder has no copy". It has `delta/txt/collections-d07.txt`, copied from `montrose/` and recorded in `delta/COPIED-FROM.txt` with the D07 URL and the same SHA-256. The contact's own notes say "(Collections & Payments D07 page, saved in the Montrose unit)". `montrose/collections-d07.html` holds 970-874-6280, 970-399-2022 and Room 338. See M2.

## 6. Item 29: "four weekdays"

- **The 28 rows:** all 28 are among the rows changed by the continuance-step fix (`fix-continuance-step-2026-12-10.md`). Their notes carry the drafter's "next four weekdays" sentence.
- **Round 1:** `check-continuance-step-2026-12-10-r1.md` tested "Another closure on any of the next six weekdays, and two more in the holiday seasons" at every changed court, so the 22-row sentence is right.
- **Round 2 and the 6 rows:**
  - `-r2.md` tested "one, posted or found on the day, on any of the next six weekdays", and for closed days in May, November and December two among those six.
  - Its table covers Sedgwick, Mineral, Custer and San Miguel. Its own observation says the notes "understate the test".
  - So the 6-row sentence (Sedgwick, Mineral 2, Custer 2, San Miguel closures) is right.
  - One point of wording: round 2 lists Rio Blanco, not San Miguel closures, among the six rows it read in full, and reads San Miguel's step through its two dependent rows. It did model San Miguel, so the sentence stands. The log's "the 6 rows round 2 read" is loose but harmless.
- **The 5 rows of the ledger's 33 that weren't changed are rightly left:**
  - Rio Blanco already has the sentence (closure-leads fix).
  - `crt-co-teller-clerk-filing`, `-teller-returns` and `-las-animas-returns` say "(on any of the next six weekdays in the checker's run)" (year-end fix).
  - `crt-co-baca-returns-not-published`'s four is its own `continuance15.py` run (15th JD noon fix), which the continuance-step fix left unchanged.

## 7. Item 4: `docs/court-research.md`

The new paragraph is the 2026-12-08 "For the wrap-up" text, point for point:
- every 24-11-101(1) and Rule 306(a)(2) day, every closed weekday (posted or assumed) and the first Thursday in May count as holidays in a count back;
- never extend the landlord's own deadline, don't choose these days for a date the landlord fills in, and attend if something is set on one;
- name the day and point to `co-rule-306-a-time-computation`;
- in code, add the day to count-back holidays only.

It adds the citation (36 U.S.C. 119) and spells out "(for the courts)" as "whether it is a legal holiday for court time counts is for the courts". That is the rows' own wording and no wider. It leaves out the proclamation-date lead, which stays FETCH item 9, as the log says. No new claim.

## Minor findings and fixes

### M1 (minor, log only): item 3's closing sentence claims more than the fix did

- **What's wrong:** 70 rows give the National Day of Prayer a course in `rule` without naming or citing 36 U.S.C. 119. The fix rightly didn't touch them (the ledger item is "named but not cited"), but the log says every row resting on the statute now cites it.
- **Fix:** in `decision-log-CO.md`, "Targeted fix: notes and citations, group A (2026-12-14)", Item 3, replace "After the fix, every row whose rule rests on it cites it (81 of 86 naming it)." with:
  > After the fix, every row that names it and carries a Day of Prayer course cites it (81 of 86 naming it). Not in this item's scope: 70 rows give the National Day of Prayer, the first Thursday in May, a course in `rule` without naming or citing 36 U.S.C. 119 (for example `crt-co-den-closures-vs-legal-holidays`, `crt-co-kc-closures`, `crt-co-22jd-ao-2026-02-paper-filings`); citing it there is a lead for group B (citation precision).
- **Ledger:** add the same lead under item 29's citation items (group B), or as a new line under item 3: "70 rows name the National Day of Prayer in `rule` without 36 U.S.C. 119 in `citation` (group A check round 1, M1)".

### M2 (minor, one contact): Delta County Court clerk's D07 source was left out, and the log says no copy exists

- **What's wrong:** the copy exists. The Montrose unit saved the page, and the Delta folder holds its text copy (`delta/txt/collections-d07.txt`, `COPIED-FROM.txt`: "from montrose/").
- **Fix, `court-contacts-CO.csv`, "Delta County Court", clerk:**
  - append " ; https://www.coloradojudicial.gov/courts/trial-courts/collections-payments-d07" to `source_url`;
  - append " ; courts/montrose/collections-d07.html" to `source_file`. The URL is `montrose/SOURCES.txt`'s record (2026-12-04T21:39:17Z, SHA-256 3286b500...), and the page lists the Delta pay-by-phone 970-874-6280 and Collection Investigator 970-399-2022 that the contact credits.
- **Fix, log:** in item 27's "Left:" bullet, replace "the Delta County Court clerk contact credits the D07 page, but the Delta folder has no copy (another 7th JD unit's would do; for check round 1)." with:
  > the Delta County Court clerk contact credits the D07 page "saved in the Montrose unit"; check round 1 found the copy (`courts/montrose/collections-d07.html`, with its text copied to `delta/txt/collections-d07.txt` per `delta/COPIED-FROM.txt`), and the contact now cites it.
- **Ledger item 27's status line:** replace "Left: the Delta clerk contact's D07 page (no copy in the Delta folder);" with "Delta's D07 page added in check round 1;".

### M3 (minor, three contacts): `source_url` and `source_file` no longer pair item for item

Each of these contacts already had a file with no URL beside it. Group A appended a new pair after it, so the lists are now off by position. Item 27 said a URL would be added "where missing", and these were missing. The URLs below are each folder's `SOURCES.txt` records.
- **"Ouray County Court", clerk:** in `source_url`, insert " ; https://www.coloradojudicial.gov/closures-during-christmas-and-new-years-weeks-announced" between "https://www.coloradojudicial.gov/courts/trial-courts/collections-payments-d07" and " ; https://www.coloradojudicial.gov/e-filing-non-attorneys". It pairs with `courts/ouray/closures-christmas-new-year.html`, added at the Ouray merge f890a85 without its URL.
- **"Alamosa County Court", clerk:** in `source_url`, insert " ; https://www.coloradojudicial.gov/media/17354 ; https://www.coloradojudicial.gov/media/17297" between "...alamosa-county-judges-and-staff?topic=10&wrapped=true" and " ; https://www.coloradojudicial.gov/courts/trial-courts/collections-payments-d12".
- **"Gunnison County Court, Small Claims Division", clerk:** in `source_url`, insert " ; https://www.coloradojudicial.gov/search?search_api_fulltext=Gunnison%20County%20small%20claims" between "https://www.coloradojudicial.gov/location/gunnison-county-combined-court" and " ; https://www.coloradojudicial.gov/courts/trial-courts/collections-payments-d07".

### M4 (minor, existed before group A, one line): Bent County Court courthouse contact's notes aren't quoted

- **Where:** line 314 of `court-contacts-CO.csv` ("Bent County Court,courthouse,Bent Combined Court,...").
- **Fix:** put a double quote before the notes field and one at the end of the line. That is, replace
  `,2026-12-05,District court and Bent County Court sit here`
  with
  `,2026-12-05,"District court and Bent County Court sit here`
  and append `"` after the line's last character, "(crt-co-bent-remote)."
- **Why this is safe:** the notes contain no double quote. The fixed line parses as 13 fields (`checked_date` 2026-12-05, notes from "District court and Bent County Court sit here" to "(crt-co-bent-remote).") and is byte-identical to what Python's `csv.writer` (minimal quoting, LF) writes for that row. Both check scripts stay OK.
- **Where it came from:** the Bent merge, c08ca55 (2026-12-05).

## Not findings

- `docs/court-research.md`, the ledger's status lines and the log entry otherwise match what the commit did.
- The 3 rows that got both a round note and an update read in the right order: the round note first, then the update.
