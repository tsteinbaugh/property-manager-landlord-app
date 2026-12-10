# [Court research] Targeted fix: closure leads (2026-12-10)

Drafter's report. It takes up the leads left by today's closure fixes (decision log, "Targeted fix: mailing lines, Las Animas and Custer contacts", and its check `check-mailing-contacts-2026-12-10-r1.md`; the continuance-step and closure-steps leads on Rio Blanco and Custer). The closures it serves are Thursday, December 24 and Thursday, December 31, 2026.

**Nothing in the live files is changed.** The edits are in `/tmp/claude-1000/s/073765674145/scratchpad/lz0/tools/edits-lz.json` (same format as `mc1/tools/edits-mc-r1.json`): **78 edits to 23 VERIFIED rule rows and 2 contact rows.** Every `old` matches the live text exactly once, in order (`tools/make_lz.py` builds the file from the live CSVs and asserts it). In rules only `rule` (5 rows), `quote` (21), `citation` (21) and `notes` (23) change. In contacts only `hours` (2) and `notes` (2) change. `last_checked`, `verification_status` and `checked_date` are untouched.

Tools in `lz0/tools/`: `make_lz.py`, `targets.py`, `test_lz.py`, `list_lz.py`, `show.py`, `ctx.py`. Outputs in `lz0/out/`: `lz-test.out`, `lz-edits-listing.md`.

## What was read
- **Statutes, read whole:**
  - C.R.S. 13-40-112 (`~/local-corpus-build/CO/_state/statutes/crs2026-title-13.txt`). (2): "the plaintiff shall mail, no later than the next business day following the day on which the plaintiff files the complaint ...". (4): "'business days' means any calendar day excluding Saturdays, Sundays, and legal holidays".
  - 24-11-101 (`crs2026-title-24.txt`). (1) lists the holidays: Juneteenth and Cabrini day, no Columbus Day, plus "any day appointed or recommended by the governor ... or the president ... as a day of fasting or prayer or thanksgiving". (2) moves only a holiday that "falls upon a Sunday", and a return or adjourned day on a holiday "shall stand continued to the next succeeding day".
  - 24-11-110: a filing, appearance or return due on a day the office "is closed", or on a Saturday, "shall stand continued to the next succeeding full business day".
- **C.R.C.P. 306(a)** (`~/court-corpus-build/CO/rules/lexis/crcp-306.txt`): its list names Columbus Day and adds "any other day except Saturday or Sunday when the court is closed".
- **Saved pages:**
  - The Judicial Branch announcement "Closures during Christmas and New Year's weeks announced" (`custer/txt/closures-christmas-new-year.txt`):
    - 3rd JD (Huerfano and Las Animas): "will close at 3 p.m." on both Thursdays.
    - 4th JD, Teller County Courthouse only: closed all day on December 24; "will close at noon" on December 31.
    - 22nd JD (Dolores and Montezuma): December 24 only, all day ("Courts and probation offices will be closed all day, unless otherwise noted").
  - Holiday Closures page (`custer/txt/holidays.txt`, the same lines as `kiowa/txt/holidays.txt`): "2027 Calendar Year Holiday Closure Schedule The following are the legal holidays for the 2027 calendar year." It lists "Friday, June 18, 2027 - Juneteenth (observed)", "Friday, December 24, 2027 - Christmas Day (observed)" and "Friday, December 31, 2027 - New Year's Day (observed)".
  - Montezuma county page (`montezuma/txt/montezuma-county.txt`): "Montezuma Combined Courts and Probation will be closed: Thursday, December 24-Friday, December 25, 2026 in observance of Christmas Friday, January 1, 2027 in observance of New Year's Day".
  - Rio Blanco county page and Rangely location page (`rio-blanco/txt/`): "Rio Blanco County Associate Court - Rangely, CO Tuesday - Wednesday 8:00 a.m. - 12:00 p.m. and 1:00 p.m. - 5:00 p.m. Thursday 8:00 a.m. - 12:00 p.m.". Nothing is posted for Monday or Friday. The county page adds "Closed on State Holidays."
  - Custer's pages, as quoted in `check-mailing-contacts-2026-12-10-r1.md`.
- **The model wording:**
  - the clerk-filing glosses and December 23/30 examples in `crt-co-las-animas-clerk-filing` and `crt-co-huerfano-clerk-filing`;
  - Teller's sheriff row (`crt-co-teller-sheriff-eviction-overview`: "when the courthouse is closed all day, and Thursday, December 31, 2026, when it closes at noon");
  - the Holiday Closures citation and quote form in `crt-co-las-animas-returns` and `crt-co-huerfano-returns`.

## Inventory
| Lead | Rows found | Action |
|---|---|---|
| 1. Las Animas returns' mailing gloss: no 2026 closings, no December 23/30 example | `crt-co-las-animas-returns` | **Edited** (rule, notes). Both 3:00 p.m. closings apply, so the example gives December 23 and December 30. The row already cites and quotes the announcement, the Holiday Closures page, 13-40-112(4) and 24-11-101(1). |
| 2. Teller clerk-filing gloss: December 24 only | `crt-co-teller-clerk-filing` | **Edited** (rule, citation, quote, notes). The gloss adds December 31's noon closing and the December 23/30 example. The citation and quote add the Holiday Closures page and 13-40-112(4), which the step cites but the row didn't carry. |
| 3. Counter hours without the December closings | `crt-co-huerfano-clerk-filing`, `crt-co-las-animas-clerk-filing`, `crt-co-montezuma-clerk-filing` | **Edited.** Each hours sentence quotes the announcement (3rd JD) or the county page (Montezuma). Each counter step names the days. Citation and quote add their sources. |
| 4. Holiday Closures page not cited where a row names the 2027 Fridays | the 14 mailing rows (`mc1/tools/edits-mc-r1.json`) and 7 model rows: Alamosa, the two Fremont rows and La Plata sheriff rows, Teller, Gunnison and Jackson clerk-filing | **Edited**, 21 rows (citation, quote, notes). Every one names "June 18, December 24 and December 31, 2027" in its rule (asserted). The 14 are the mailing-contacts fix's rows, apart from `crt-co-las-animas-returns`, which cites the page already. |
| 5a. Rangely "closed Monday and Friday" | the two Rangely contact rows (Rio Blanco County Court clerk and courthouse) | **Edited** (hours, notes): restated to the pages' words. No rule row says it any more: the three rows were fixed by the closure-steps fix. |
| 5b. Rio Blanco notes: "four" further weekdays | `crt-co-rio-blanco-returns-not-published` | **Notes only.** The sentence describes the drafter's run correctly (four weekdays, `fix-continuance-step-2026-12-10.md`). A dated sentence adds that both check rounds tested six, with no misses at Meeker or Rangely. |
| 5c. Custer "closed ... Fridays" | none | No Custer rule or contact row says it any more (scanned every field but quotes). The rows say the pages "post no Friday hours". The small claims contact note's "with Wednesdays and Fridays counted as closed" describes the count-back course; checker round 1 left it. |

## Tests
- **Apply and checks.** `python3 -I /tmp/claude-1000/s/073765674145/scratchpad/bp1/tools/apply_r1.py` on scratch copies: "ok 78".
  - Run from a mirror tree holding the edited copies, `check-court-research.py CO` ("CO: 151 courts, 1003 rule rows", OK) and `check-court-contacts.py CO` (OK) pass.
  - The live files' SHA-256 was the same before and after.
  - The copies and the mirror are deleted.
- **Fields** (`tools/test_lz.py`, `out/lz-test.out`): in rules only rule 5, quote 21, citation 21 and notes 23 differ; in contacts only hours 2 and notes 2. No other field changes.
- **Dates, by my own calendar** (24-11-101(1)-(2); only a Sunday holiday moves): 104 weekday-and-date pairs in the new text, all right.
  - December 24 and 31, 2026, and June 18, December 24 and December 31, 2027, aren't legal holidays. December 25, 2026 and January 1, 2027 are.
  - June 19 and December 25, 2027, and January 1, 2028, fall on a Saturday.
  - **Mailing under 13-40-112(4):** a filing on December 23, 2026 is mailed by December 24; on December 30 by December 31; on December 31 by Monday, January 4, 2027.
  - **Negative control:** counting the closed Thursdays as holidays gives Monday, December 28 and Monday, January 4, a day late.
- **Quote pieces:** all 75 added pieces, split at "[...]", were found in the saved announcement, the Holiday Closures page (custer and kiowa copies), Montezuma's county page and title 13. Every new single-quoted phrase in rule and hours text was also found in the saved pages. The test's two "misses" are apostrophes in "Branch's ... District's", not quotes.
- **Plain reading.** Each changed sentence was read in its row as a landlord would read it.
  - No sentence calls a closed day a legal holiday or tells the landlord to wait. The examples say "mail that day or at the latest the next day ... without waiting for the court to reopen".
  - The counter steps say "only until 3:00 p.m., when the court closes", or that the court "is closed all day".
  - Las Animas's new example agrees with the row's later December 24 and 31 clauses.
  - Teller's agrees with its sheriff row and with its own year-end paragraph.

## Questions for the checker
1. **Item 4, the quote.** The brief said to add the page "to each row's citation (and quote where the row quotes the dates)". No target row quoted the 2027 dates before. I added the page's lines to all 21 quotes, so the citation always has its quote piece, as the mailing-contacts checker did for Las Animas returns. Keep them, or drop the quote additions from the rows that only name the dates?
2. **Item 3, where the closings go.** The closings sit in the hours sentence (quoted) and in the counter step. The pay-at-the-window clause ("in those hours") is left to follow from them. Enough?
3. **Montezuma's counter step** names December 25, 2026 and January 1, 2027 as "legal holidays", next to the all-day December 24 closure. Those two dates follow from "on a weekday" plus the hours sentence's "except state holidays". Keep them, or keep the step to December 24?
4. **Teller citation:** 13-40-112(2) became "(2), (4)", and the quote gained (4)'s definition, since the gloss cites "(2), (4)". The other model rows also cite less than their gloss: Alamosa cites 13-40-112(1)-(3) with no 24-11-101(1), and Gunnison and Jackson clerk-filing cite (2) only. I left those, as the brief limited item 4 to the Holiday Closures page. Do them now?
5. **Rangely hours:** "the county and location pages post no hours for Monday or Friday, without saying the location is closed then; the county page says 'Closed on State Holidays.'". Is that sentence too long for a contacts field?

## Leads (not done in this unit)
- **Contact hours for the year-end counties omit the closings:**
  - Huerfano: 5 rows, 3:00 p.m. on December 24 and 31.
  - Las Animas: 5 rows, 3:00 p.m. on December 24 and 31.
  - Teller: 5 rows, all day December 24 and noon December 31.
  - Montezuma: 4 of 5 rows. The county court courthouse row has it; the 22nd JD courthouse row doesn't.

  Custer's and Dolores's contacts carry their December 24 closings, so these are the gap. The closings are December 24 and 31.
- **Teller clerk-filing's counter step** ("on a weekday between 8:00 a.m. and 4:00 p.m.") doesn't name the closings, though the same row's year-end paragraph does. It wasn't in item 3's list.
- **Other rows that name the 2027 Fridays without citing the Holiday Closures page:** 27 rows, mostly from this morning's mailing-step fix. They are Denver closures-vs-legal-holidays, Pueblo sheriff-faq-procedure, Chaffee, Rio Grande and Prowers clerk-filing and returns, Clear Creek returns, and the clerk-filing rows of Archuleta, Gilpin, Park, Bent, Baca, Cheyenne, Kiowa, Rio Blanco, Saguache, Conejos, Costilla, Mineral, Custer, Dolores, Ouray, San Juan, Hinsdale and San Miguel. `make_lz.py`'s `cite_hol` would serve them in a consistency pass.
- **"Next four weekdays" in continuance-step notes:** 32 other rows say the same (Jackson, Custer, Mineral, Sedgwick and the general-step rows). Each describes the drafter's run correctly; the checkers ran six. One shared clarifying sentence could go in a consistency pass.
- **Standing:** the statewide gloss on `crt-co-summons-service` and `co-form-jdf100-posting-no-money-judgment`.

## Every edit (old and new; for appended text, only what is added)
Generated by `tools/list_lz.py` from `tools/edits-lz.json` (also in `out/lz-edits-listing.md`).

1. `crt-co-montrose-sheriff-eviction-service` citation
   - old: "age and Civil Process - Fees (July 2025); C.R.S. 13-"
   - new: "age and Civil Process - Fees (July 2025); Judicial Branch Holiday Closures page (2027); C.R.S. 13-"
2. `crt-co-montrose-sheriff-eviction-service` quote, appended after "...are hereby declared to be legal holidays":
   > [...] 2027 Calendar Year Holiday Closure Schedule The following are the legal holidays for the 2027 calendar year. [...] Friday, June 18, 2027 - Juneteenth (observed) [...] Friday, December 24, 2027 - Christmas Day (observed) Friday, December 31, 2027 - New Year's Day (observed)
3. `crt-co-montrose-sheriff-eviction-service` notes, appended after "...1(1); last_checked and status unchanged.":
   > Targeted fix (2026-12-10, closure leads, fix-closure-leads-2026-12-10.md): the mailing step names the Fridays the courts close for a holiday that falls on a Saturday in 2027 (June 18, December 24 and December 31, 2027), which the Judicial Branch's Holiday Closures page lists; the citation now names that page and the quote adds its 2027 schedule lines (saved as holidays.html, https://www.coloradojudicial.gov/holidays, in court-corpus-build/CO/courts/custer/ and kiowa/); no step changes; last_checked and status unchanged.
4. `crt-co-delta-sheriff-eviction-papers` citation
   - old: "l Process page and Eviction Process page; C.R.S. 13-"
   - new: "l Process page and Eviction Process page; Judicial Branch Holiday Closures page (2027); C.R.S. 13-"
5. `crt-co-delta-sheriff-eviction-papers` quote, appended after "...are hereby declared to be legal holidays":
   > [...] 2027 Calendar Year Holiday Closure Schedule The following are the legal holidays for the 2027 calendar year. [...] Friday, June 18, 2027 - Juneteenth (observed) [...] Friday, December 24, 2027 - Christmas Day (observed) Friday, December 31, 2027 - New Year's Day (observed)
6. `crt-co-delta-sheriff-eviction-papers` notes, appended after "...1(1); last_checked and status unchanged.":
   > Targeted fix (2026-12-10, closure leads, fix-closure-leads-2026-12-10.md): the mailing step names the Fridays the courts close for a holiday that falls on a Saturday in 2027 (June 18, December 24 and December 31, 2027), which the Judicial Branch's Holiday Closures page lists; the citation now names that page and the quote adds its 2027 schedule lines (saved as holidays.html, https://www.coloradojudicial.gov/holidays, in court-corpus-build/CO/courts/custer/ and kiowa/); no step changes; last_checked and status unchanged.
7. `crt-co-larimer-sheriff-service-request` citation
   - old: "ivil Process Intake Form (Rev. JUL 2025); C.R.S. 30-"
   - new: "ivil Process Intake Form (Rev. JUL 2025); Judicial Branch Holiday Closures page (2027); C.R.S. 30-"
8. `crt-co-larimer-sheriff-service-request` quote, appended after "...are hereby declared to be legal holidays":
   > [...] 2027 Calendar Year Holiday Closure Schedule The following are the legal holidays for the 2027 calendar year. [...] Friday, June 18, 2027 - Juneteenth (observed) [...] Friday, December 24, 2027 - Christmas Day (observed) Friday, December 31, 2027 - New Year's Day (observed)
9. `crt-co-larimer-sheriff-service-request` notes, appended after "...1(1); last_checked and status unchanged.":
   > Targeted fix (2026-12-10, closure leads, fix-closure-leads-2026-12-10.md): the mailing step names the Fridays the courts close for a holiday that falls on a Saturday in 2027 (June 18, December 24 and December 31, 2027), which the Judicial Branch's Holiday Closures page lists; the citation now names that page and the quote adds its 2027 schedule lines (saved as holidays.html, https://www.coloradojudicial.gov/holidays, in court-corpus-build/CO/courts/custer/ and kiowa/); no step changes; last_checked and status unchanged.
10. `crt-co-boulder-sheriff-civil-service` citation
   - old: "page and Civil Section Balance Dues page; C.R.S. 30-"
   - new: "page and Civil Section Balance Dues page; Judicial Branch Holiday Closures page (2027); C.R.S. 30-"
11. `crt-co-boulder-sheriff-civil-service` quote, appended after "...are hereby declared to be legal holidays":
   > [...] 2027 Calendar Year Holiday Closure Schedule The following are the legal holidays for the 2027 calendar year. [...] Friday, June 18, 2027 - Juneteenth (observed) [...] Friday, December 24, 2027 - Christmas Day (observed) Friday, December 31, 2027 - New Year's Day (observed)
12. `crt-co-boulder-sheriff-civil-service` notes, appended after "...1(1); last_checked and status unchanged.":
   > Targeted fix (2026-12-10, closure leads, fix-closure-leads-2026-12-10.md): the mailing step names the Fridays the courts close for a holiday that falls on a Saturday in 2027 (June 18, December 24 and December 31, 2027), which the Judicial Branch's Holiday Closures page lists; the citation now names that page and the quote adds its 2027 schedule lines (saved as holidays.html, https://www.coloradojudicial.gov/holidays, in court-corpus-build/CO/courts/custer/ and kiowa/); no step changes; last_checked and status unchanged.
13. `crt-co-boulder-fed-filing-deadline-cap` citation
   - old: "s (amended January 16, 2026), paras. 1-3; C.R.S. 13-"
   - new: "s (amended January 16, 2026), paras. 1-3; Judicial Branch Holiday Closures page (2027); C.R.S. 13-"
14. `crt-co-boulder-fed-filing-deadline-cap` quote, appended after "...are hereby declared to be legal holidays":
   > [...] 2027 Calendar Year Holiday Closure Schedule The following are the legal holidays for the 2027 calendar year. [...] Friday, June 18, 2027 - Juneteenth (observed) [...] Friday, December 24, 2027 - Christmas Day (observed) Friday, December 31, 2027 - New Year's Day (observed)
15. `crt-co-boulder-fed-filing-deadline-cap` notes, appended after "...1(1); last_checked and status unchanged.":
   > Targeted fix (2026-12-10, closure leads, fix-closure-leads-2026-12-10.md): the mailing step names the Fridays the courts close for a holiday that falls on a Saturday in 2027 (June 18, December 24 and December 31, 2027), which the Judicial Branch's Holiday Closures page lists; the citation now names that page and the quote adds its 2027 schedule lines (saved as holidays.html, https://www.coloradojudicial.gov/holidays, in court-corpus-build/CO/courts/custer/ and kiowa/); no step changes; last_checked and status unchanged.
16. `crt-co-logan-sheriff-eviction-papers` citation
   - old: "rm and Civil Process - Records Info page; C.R.S. 13-"
   - new: "rm and Civil Process - Records Info page; Judicial Branch Holiday Closures page (2027); C.R.S. 13-"
17. `crt-co-logan-sheriff-eviction-papers` quote, appended after "...are hereby declared to be legal holidays":
   > [...] 2027 Calendar Year Holiday Closure Schedule The following are the legal holidays for the 2027 calendar year. [...] Friday, June 18, 2027 - Juneteenth (observed) [...] Friday, December 24, 2027 - Christmas Day (observed) Friday, December 31, 2027 - New Year's Day (observed)
18. `crt-co-logan-sheriff-eviction-papers` notes, appended after "...1(1); last_checked and status unchanged.":
   > Targeted fix (2026-12-10, closure leads, fix-closure-leads-2026-12-10.md): the mailing step names the Fridays the courts close for a holiday that falls on a Saturday in 2027 (June 18, December 24 and December 31, 2027), which the Judicial Branch's Holiday Closures page lists; the citation now names that page and the quote adds its 2027 schedule lines (saved as holidays.html, https://www.coloradojudicial.gov/holidays, in court-corpus-build/CO/courts/custer/ and kiowa/); no step changes; last_checked and status unchanged.
19. `crt-co-morgan-service-and-returns` citation, appended after "...Fee Schedule (read in Chrome 2026-12-05)":
   > ; Judicial Branch Holiday Closures page (2027)
20. `crt-co-morgan-service-and-returns` quote, appended after "...are hereby declared to be legal holidays":
   > [...] 2027 Calendar Year Holiday Closure Schedule The following are the legal holidays for the 2027 calendar year. [...] Friday, June 18, 2027 - Juneteenth (observed) [...] Friday, December 24, 2027 - Christmas Day (observed) Friday, December 31, 2027 - New Year's Day (observed)
21. `crt-co-morgan-service-and-returns` notes, appended after "...1(1); last_checked and status unchanged.":
   > Targeted fix (2026-12-10, closure leads, fix-closure-leads-2026-12-10.md): the mailing step names the Fridays the courts close for a holiday that falls on a Saturday in 2027 (June 18, December 24 and December 31, 2027), which the Judicial Branch's Holiday Closures page lists; the citation now names that page and the quote adds its 2027 schedule lines (saved as holidays.html, https://www.coloradojudicial.gov/holidays, in court-corpus-build/CO/courts/custer/ and kiowa/); no step changes; last_checked and status unchanged.
22. `crt-co-morgan-sheriff-eviction-papers` citation
   - old: "Fee Schedule (read in Chrome 2026-12-05); C.R.S. 13-"
   - new: "Fee Schedule (read in Chrome 2026-12-05); Judicial Branch Holiday Closures page (2027); C.R.S. 13-"
23. `crt-co-morgan-sheriff-eviction-papers` quote, appended after "...are hereby declared to be legal holidays":
   > [...] 2027 Calendar Year Holiday Closure Schedule The following are the legal holidays for the 2027 calendar year. [...] Friday, June 18, 2027 - Juneteenth (observed) [...] Friday, December 24, 2027 - Christmas Day (observed) Friday, December 31, 2027 - New Year's Day (observed)
24. `crt-co-morgan-sheriff-eviction-papers` notes, appended after "...1(1); last_checked and status unchanged.":
   > Targeted fix (2026-12-10, closure leads, fix-closure-leads-2026-12-10.md): the mailing step names the Fridays the courts close for a holiday that falls on a Saturday in 2027 (June 18, December 24 and December 31, 2027), which the Judicial Branch's Holiday Closures page lists; the citation now names that page and the quote adds its 2027 schedule lines (saved as holidays.html, https://www.coloradojudicial.gov/holidays, in court-corpus-build/CO/courts/custer/ and kiowa/); no step changes; last_checked and status unchanged.
25. `crt-co-montezuma-sheriff-eviction-papers` citation
   - old: " Civil Division page and Civil Fees page; C.R.S. 13-"
   - new: " Civil Division page and Civil Fees page; Judicial Branch Holiday Closures page (2027); C.R.S. 13-"
26. `crt-co-montezuma-sheriff-eviction-papers` quote, appended after "...are hereby declared to be legal holidays":
   > [...] 2027 Calendar Year Holiday Closure Schedule The following are the legal holidays for the 2027 calendar year. [...] Friday, June 18, 2027 - Juneteenth (observed) [...] Friday, December 24, 2027 - Christmas Day (observed) Friday, December 31, 2027 - New Year's Day (observed)
27. `crt-co-montezuma-sheriff-eviction-papers` notes, appended after "...1(1); last_checked and status unchanged.":
   > Targeted fix (2026-12-10, closure leads, fix-closure-leads-2026-12-10.md): the mailing step names the Fridays the courts close for a holiday that falls on a Saturday in 2027 (June 18, December 24 and December 31, 2027), which the Judicial Branch's Holiday Closures page lists; the citation now names that page and the quote adds its 2027 schedule lines (saved as holidays.html, https://www.coloradojudicial.gov/holidays, in court-corpus-build/CO/courts/custer/ and kiowa/); no step changes; last_checked and status unchanged.
28. `crt-co-22jd-ao-2026-02-paper-filings` citation
   - old: "s E-Filing (March 19, 2026; media/20011); C.R.S. 13-"
   - new: "s E-Filing (March 19, 2026; media/20011); Judicial Branch Holiday Closures page (2027); C.R.S. 13-"
29. `crt-co-22jd-ao-2026-02-paper-filings` quote, appended after "...are hereby declared to be legal holidays":
   > [...] 2027 Calendar Year Holiday Closure Schedule The following are the legal holidays for the 2027 calendar year. [...] Friday, June 18, 2027 - Juneteenth (observed) [...] Friday, December 24, 2027 - Christmas Day (observed) Friday, December 31, 2027 - New Year's Day (observed)
30. `crt-co-22jd-ao-2026-02-paper-filings` notes, appended after "...1(1); last_checked and status unchanged.":
   > Targeted fix (2026-12-10, closure leads, fix-closure-leads-2026-12-10.md): the mailing step names the Fridays the courts close for a holiday that falls on a Saturday in 2027 (June 18, December 24 and December 31, 2027), which the Judicial Branch's Holiday Closures page lists; the citation now names that page and the quote adds its 2027 schedule lines (saved as holidays.html, https://www.coloradojudicial.gov/holidays, in court-corpus-build/CO/courts/custer/ and kiowa/); no step changes; last_checked and status unchanged.
31. `crt-co-teller-sheriff-eviction-overview` citation
   - old: "view) and Civil Process for Service form; C.R.S. 13-"
   - new: "view) and Civil Process for Service form; Judicial Branch Holiday Closures page (2027); C.R.S. 13-"
32. `crt-co-teller-sheriff-eviction-overview` quote, appended after "...are hereby declared to be legal holidays":
   > [...] 2027 Calendar Year Holiday Closure Schedule The following are the legal holidays for the 2027 calendar year. [...] Friday, June 18, 2027 - Juneteenth (observed) [...] Friday, December 24, 2027 - Christmas Day (observed) Friday, December 31, 2027 - New Year's Day (observed)
33. `crt-co-teller-sheriff-eviction-overview` notes, appended after "...1(1); last_checked and status unchanged.":
   > Targeted fix (2026-12-10, closure leads, fix-closure-leads-2026-12-10.md): the mailing step names the Fridays the courts close for a holiday that falls on a Saturday in 2027 (June 18, December 24 and December 31, 2027), which the Judicial Branch's Holiday Closures page lists; the citation now names that page and the quote adds its 2027 schedule lines (saved as holidays.html, https://www.coloradojudicial.gov/holidays, in court-corpus-build/CO/courts/custer/ and kiowa/); no step changes; last_checked and status unchanged.
34. `crt-co-alamosa-sheriff-not-published` citation
   - old: "rg/185/Sheriff); Alamosa County site map; C.R.S. 13-"
   - new: "rg/185/Sheriff); Alamosa County site map; Judicial Branch Holiday Closures page (2027); C.R.S. 13-"
35. `crt-co-alamosa-sheriff-not-published` quote, appended after "...the fees allowed by law for such service":
   > [...] 2027 Calendar Year Holiday Closure Schedule The following are the legal holidays for the 2027 calendar year. [...] Friday, June 18, 2027 - Juneteenth (observed) [...] Friday, December 24, 2027 - Christmas Day (observed) Friday, December 31, 2027 - New Year's Day (observed)
36. `crt-co-alamosa-sheriff-not-published` notes, appended after "...(1)); last_checked and status unchanged.":
   > Targeted fix (2026-12-10, closure leads, fix-closure-leads-2026-12-10.md): the mailing step names the Fridays the courts close for a holiday that falls on a Saturday in 2027 (June 18, December 24 and December 31, 2027), which the Judicial Branch's Holiday Closures page lists; the citation now names that page and the quote adds its 2027 schedule lines (saved as holidays.html, https://www.coloradojudicial.gov/holidays, in court-corpus-build/CO/courts/custer/ and kiowa/); no step changes; last_checked and status unchanged.
37. `crt-co-fremont-sheriff-civil-service` citation
   - old: "Fees (FCSO Rev. 2/24/2026 and 1/27/2026); C.R.S. 30-"
   - new: "Fees (FCSO Rev. 2/24/2026 and 1/27/2026); Judicial Branch Holiday Closures page (2027); C.R.S. 30-"
38. `crt-co-fremont-sheriff-civil-service` quote, appended after "...rday or Sunday when the court is closed.":
   > [...] 2027 Calendar Year Holiday Closure Schedule The following are the legal holidays for the 2027 calendar year. [...] Friday, June 18, 2027 - Juneteenth (observed) [...] Friday, December 24, 2027 - Christmas Day (observed) Friday, December 31, 2027 - New Year's Day (observed)
39. `crt-co-fremont-sheriff-civil-service` notes, appended after "...(1)); last_checked and status unchanged.":
   > Targeted fix (2026-12-10, closure leads, fix-closure-leads-2026-12-10.md): the mailing step names the Fridays the courts close for a holiday that falls on a Saturday in 2027 (June 18, December 24 and December 31, 2027), which the Judicial Branch's Holiday Closures page lists; the citation now names that page and the quote adds its 2027 schedule lines (saved as holidays.html, https://www.coloradojudicial.gov/holidays, in court-corpus-build/CO/courts/custer/ and kiowa/); no step changes; last_checked and status unchanged.
40. `crt-co-fremont-sheriff-eviction-posting` citation
   - old: "Civil Service Fees (FCSO Rev. 2/24/2026); C.R.S. 13-"
   - new: "Civil Service Fees (FCSO Rev. 2/24/2026); Judicial Branch Holiday Closures page (2027); C.R.S. 13-"
41. `crt-co-fremont-sheriff-eviction-posting` quote, appended after "...ntation demonstrating proof of delivery.":
   > [...] 2027 Calendar Year Holiday Closure Schedule The following are the legal holidays for the 2027 calendar year. [...] Friday, June 18, 2027 - Juneteenth (observed) [...] Friday, December 24, 2027 - Christmas Day (observed) Friday, December 31, 2027 - New Year's Day (observed)
42. `crt-co-fremont-sheriff-eviction-posting` notes, appended after "...(1)); last_checked and status unchanged.":
   > Targeted fix (2026-12-10, closure leads, fix-closure-leads-2026-12-10.md): the mailing step names the Fridays the courts close for a holiday that falls on a Saturday in 2027 (June 18, December 24 and December 31, 2027), which the Judicial Branch's Holiday Closures page lists; the citation now names that page and the quote adds its 2027 schedule lines (saved as holidays.html, https://www.coloradojudicial.gov/holidays, in court-corpus-build/CO/courts/custer/ and kiowa/); no step changes; last_checked and status unchanged.
43. `crt-co-la-plata-sheriff-eviction-service` citation
   - old: "s, Fees & Service Parameters (4/29/2026); C.R.S. 13-"
   - new: "s, Fees & Service Parameters (4/29/2026); Judicial Branch Holiday Closures page (2027); C.R.S. 13-"
44. `crt-co-la-plata-sheriff-eviction-service` quote, appended after "...rday or Sunday when the court is closed.":
   > [...] 2027 Calendar Year Holiday Closure Schedule The following are the legal holidays for the 2027 calendar year. [...] Friday, June 18, 2027 - Juneteenth (observed) [...] Friday, December 24, 2027 - Christmas Day (observed) Friday, December 31, 2027 - New Year's Day (observed)
45. `crt-co-la-plata-sheriff-eviction-service` notes, appended after "...(1)); last_checked and status unchanged.":
   > Targeted fix (2026-12-10, closure leads, fix-closure-leads-2026-12-10.md): the mailing step names the Fridays the courts close for a holiday that falls on a Saturday in 2027 (June 18, December 24 and December 31, 2027), which the Judicial Branch's Holiday Closures page lists; the citation now names that page and the quote adds its 2027 schedule lines (saved as holidays.html, https://www.coloradojudicial.gov/holidays, in court-corpus-build/CO/courts/custer/ and kiowa/); no step changes; last_checked and status unchanged.
46. `crt-co-gunnison-clerk-filing` citation
   - old: "tatewide E-Filing for Non-Attorneys page; C.R.S. 13-"
   - new: "tatewide E-Filing for Non-Attorneys page; Judicial Branch Holiday Closures page (2027); C.R.S. 13-"
47. `crt-co-gunnison-clerk-filing` quote, appended after "... any fee or cost related to the service.":
   > [...] 2027 Calendar Year Holiday Closure Schedule The following are the legal holidays for the 2027 calendar year. [...] Friday, June 18, 2027 - Juneteenth (observed) [...] Friday, December 24, 2027 - Christmas Day (observed) Friday, December 31, 2027 - New Year's Day (observed)
48. `crt-co-gunnison-clerk-filing` notes, appended after "...(1)); last_checked and status unchanged.":
   > Targeted fix (2026-12-10, closure leads, fix-closure-leads-2026-12-10.md): the mailing step names the Fridays the courts close for a holiday that falls on a Saturday in 2027 (June 18, December 24 and December 31, 2027), which the Judicial Branch's Holiday Closures page lists; the citation now names that page and the quote adds its 2027 schedule lines (saved as holidays.html, https://www.coloradojudicial.gov/holidays, in court-corpus-build/CO/courts/custer/ and kiowa/); no step changes; last_checked and status unchanged.
49. `crt-co-jackson-clerk-filing` citation, appended after "...Year's weeks announced' (December 2026);":
   > Judicial Branch Holiday Closures page (2027);
50. `crt-co-jackson-clerk-filing` quote, appended after "... any fee or cost related to the service.":
   > [...] 2027 Calendar Year Holiday Closure Schedule The following are the legal holidays for the 2027 calendar year. [...] Friday, June 18, 2027 - Juneteenth (observed) [...] Friday, December 24, 2027 - Christmas Day (observed) Friday, December 31, 2027 - New Year's Day (observed)
51. `crt-co-jackson-clerk-filing` notes, appended after "...(1)); last_checked and status unchanged.":
   > Targeted fix (2026-12-10, closure leads, fix-closure-leads-2026-12-10.md): the mailing step names the Fridays the courts close for a holiday that falls on a Saturday in 2027 (June 18, December 24 and December 31, 2027), which the Judicial Branch's Holiday Closures page lists; the citation now names that page and the quote adds its 2027 schedule lines (saved as holidays.html, https://www.coloradojudicial.gov/holidays, in court-corpus-build/CO/courts/custer/ and kiowa/); no step changes; last_checked and status unchanged.
52. `crt-co-las-animas-returns` rule
   - old: "(as on the Fridays the courts close for a holiday that falls on a Saturday: June 18, December 24 and December 31, 2027), counting such a closed day, Columbus Day, the second Monday in October, and the National Day of Prayer, the first Thursday in May, as business days, since whether any of them is a legal holiday for the mailing is for the courts; C.R.S. 13-40-112(2), (4))"
   - new: "(as on Thursday, December 24 and Thursday, December 31, 2026, when the court closes at 3:00 p.m., and on the Fridays the courts close for a holiday that falls on a Saturday: June 18, December 24 and December 31, 2027), counting such a closed day, Columbus Day, the second Monday in October, and the National Day of Prayer, the first Thursday in May, as business days, since whether any of them is a legal holiday for the mailing is for the courts; for an eviction filed on Wednesday, December 23 or Wednesday, December 30, 2026, mail that day or at the latest the next day, Thursday, December 24 or Thursday, December 31, 2026, without waiting for the court to reopen; C.R.S. 13-40-112(2), (4))"
53. `crt-co-las-animas-returns` notes, appended after "...elies on, and 13-40-112(4)'s definition.":
   > Targeted fix (2026-12-10, closure leads, fix-closure-leads-2026-12-10.md): the mailing step's list of closed days now names Thursday, December 24 and Thursday, December 31, 2026, when the court closes at 3:00 p.m. (the announcement, quoted in this row), before the 2027 Fridays, and gives the Wednesday, December 23 and December 30, 2026 filings (mailed that day or at the latest Thursday, December 24 or December 31), as crt-co-las-animas-clerk-filing does (13-40-112(2), (4)); the citation and quote already carry the announcement, the Holiday Closures page, 13-40-112(4) and 24-11-101(1); last_checked and status unchanged.
54. `crt-co-teller-clerk-filing` rule
   - old: "(as on Thursday, December 24, 2026, when the courthouse is closed, and on the Fridays the courts close for a holiday that falls on a Saturday: June 18, December 24 and December 31, 2027), counting such a closed day, Columbus Day, the second Monday in October, and the National Day of Prayer, the first Thursday in May, as business days, since whether any of them is a legal holiday for the mailing is for the courts); a money"
   - new: "(as on Thursday, December 24, 2026, when the courthouse is closed all day, and Thursday, December 31, 2026, when it closes at noon, and on the Fridays the courts close for a holiday that falls on a Saturday: June 18, December 24 and December 31, 2027), counting such a closed day, Columbus Day, the second Monday in October, and the National Day of Prayer, the first Thursday in May, as business days, since whether any of them is a legal holiday for the mailing is for the courts; for an eviction filed on Wednesday, December 23 or Wednesday, December 30, 2026, mail that day or at the latest the next day, Thursday, December 24 or Thursday, December 31, 2026, without waiting for the court to reopen); a money"
55. `crt-co-teller-clerk-filing` citation
   - old: "Judicial Branch announcement 'Closures during Christmas and New Year's weeks announced' (December 2026); C.R.S. 13-40-112(2), 13-40-113.5"
   - new: "Judicial Branch announcement 'Closures during Christmas and New Year's weeks announced' (December 2026); Judicial Branch Holiday Closures page (2027); C.R.S. 13-40-112(2), (4), 13-40-113.5"
56. `crt-co-teller-clerk-filing` quote
   - old: "[...] The first day of January, commonly called New Year's day;"
   - new: "[...] For purposes of this section, "business days" means any calendar day excluding Saturdays, Sundays, and legal holidays. [...] The first day of January, commonly called New Year's day;"
57. `crt-co-teller-clerk-filing` quote, appended after "...are hereby declared to be legal holidays":
   > [...] 2027 Calendar Year Holiday Closure Schedule The following are the legal holidays for the 2027 calendar year. [...] Friday, June 18, 2027 - Juneteenth (observed) [...] Friday, December 24, 2027 - Christmas Day (observed) Friday, December 31, 2027 - New Year's Day (observed)
58. `crt-co-teller-clerk-filing` notes, appended after "... gives the drafter's run as it was made.":
   > Targeted fix (2026-12-10, closure leads, fix-closure-leads-2026-12-10.md): the mailing step's list of closed days named only Thursday, December 24, 2026; it now also names Thursday, December 31, 2026, when the courthouse closes at noon (the announcement, quoted in this row), and gives the Wednesday, December 23 and December 30, 2026 filings (mailed that day or at the latest Thursday, December 24 or December 31), as crt-co-teller-sheriff-eviction-overview does (13-40-112(2), (4)); the citation adds the Judicial Branch Holiday Closures page (2027), for the 2027 Fridays the step names, and 13-40-112(4), which the step cites; the quote adds 13-40-112(4)'s definition and the page's 2027 schedule lines (saved as holidays.html, https://www.coloradojudicial.gov/holidays, in court-corpus-build/CO/courts/custer/ and kiowa/); last_checked and status unchanged.
59. `crt-co-huerfano-clerk-filing` rule
   - old: "1:00 p.m. to 4:00 p.m. It lists a fax number (719-738-5717)"
   - new: "1:00 p.m. to 4:00 p.m. The Judicial Branch's December 2026 announcement says the 3rd Judicial District's 'Courts and Probation Offices will close at 3 p.m.' on Thursday, December 24 and Thursday, December 31, 2026. It lists a fax number (719-738-5717)"
60. `crt-co-huerfano-clerk-filing` rule
   - old: "between 8:00 a.m. and noon or between 1:00 and 4:00 p.m.; file a new eviction"
   - new: "between 8:00 a.m. and noon or between 1:00 and 4:00 p.m. (on Thursday, December 24 and Thursday, December 31, 2026, only until 3:00 p.m., when the court closes); file a new eviction"
61. `crt-co-huerfano-clerk-filing` citation
   - old: "tatewide E-Filing for Non-Attorneys page; C.R.S. 13-"
   - new: "tatewide E-Filing for Non-Attorneys page; Judicial Branch announcement 'Closures during Christmas and New Year's weeks announced' (December 2026); Judicial Branch Holiday Closures page (2027); C.R.S. 13-"
62. `crt-co-huerfano-clerk-filing` quote, appended after "...are hereby declared to be legal holidays":
   > [...] In addition, the following Colorado state courts and probation offices will be closed on Thursday, Dec. 24 and Thursday, Dec. 31. Courts and probation offices will be closed all day, unless otherwise noted. [...] Thursday, Dec. 24, 2026 Closures [...] * 3rd Judicial District (Huerfano and Las Animas counties) Courts and Probation Offices will close at 3 p.m. [...] Thursday, Dec. 31, 2026 Closures [...] * 3rd Judicial District (Huerfano and Las Animas counties) Courts and Probation Offices will close at 3 p.m. [...] 2027 Calendar Year Holiday Closure Schedule The following are the legal holidays for the 2027 calendar year. [...] Friday, June 18, 2027 - Juneteenth (observed) [...] Friday, December 24, 2027 - Christmas Day (observed) Friday, December 31, 2027 - New Year's Day (observed)
63. `crt-co-huerfano-clerk-filing` notes, appended after "...1(1); last_checked and status unchanged.":
   > Targeted fix (2026-12-10, closure leads, fix-closure-leads-2026-12-10.md): the hours sentence and the counter step gave 8:00 a.m. to noon and 1:00 to 4:00 p.m. on every weekday without the Judicial Branch's 3:00 p.m. closings on Thursday, December 24 and Thursday, December 31, 2026; the row now quotes the announcement ('Courts and Probation Offices will close at 3 p.m.', 3rd Judicial District, both days) and the counter step says those two days only until 3:00 p.m.; the citation adds the announcement and the Judicial Branch Holiday Closures page (2027), for the 2027 Fridays the mailing step names, and the quote adds the announcement's lines and the page's 2027 schedule lines (saved as holidays.html, https://www.coloradojudicial.gov/holidays, in court-corpus-build/CO/courts/custer/ and kiowa/); last_checked and status unchanged.
64. `crt-co-las-animas-clerk-filing` rule
   - old: "1:00 p.m. to 4:00 p.m. It lists a fax number (719-497-8267)"
   - new: "1:00 p.m. to 4:00 p.m. The Judicial Branch's December 2026 announcement says the 3rd Judicial District's 'Courts and Probation Offices will close at 3 p.m.' on Thursday, December 24 and Thursday, December 31, 2026. It lists a fax number (719-497-8267)"
65. `crt-co-las-animas-clerk-filing` rule
   - old: "between 8:00 a.m. and noon or between 1:00 and 4:00 p.m.; file a new eviction"
   - new: "between 8:00 a.m. and noon or between 1:00 and 4:00 p.m. (on Thursday, December 24 and Thursday, December 31, 2026, only until 3:00 p.m., when the court closes); file a new eviction"
66. `crt-co-las-animas-clerk-filing` citation
   - old: "tatewide E-Filing for Non-Attorneys page; C.R.S. 13-"
   - new: "tatewide E-Filing for Non-Attorneys page; Judicial Branch announcement 'Closures during Christmas and New Year's weeks announced' (December 2026); Judicial Branch Holiday Closures page (2027); C.R.S. 13-"
67. `crt-co-las-animas-clerk-filing` quote, appended after "...are hereby declared to be legal holidays":
   > [...] In addition, the following Colorado state courts and probation offices will be closed on Thursday, Dec. 24 and Thursday, Dec. 31. Courts and probation offices will be closed all day, unless otherwise noted. [...] Thursday, Dec. 24, 2026 Closures [...] * 3rd Judicial District (Huerfano and Las Animas counties) Courts and Probation Offices will close at 3 p.m. [...] Thursday, Dec. 31, 2026 Closures [...] * 3rd Judicial District (Huerfano and Las Animas counties) Courts and Probation Offices will close at 3 p.m. [...] 2027 Calendar Year Holiday Closure Schedule The following are the legal holidays for the 2027 calendar year. [...] Friday, June 18, 2027 - Juneteenth (observed) [...] Friday, December 24, 2027 - Christmas Day (observed) Friday, December 31, 2027 - New Year's Day (observed)
68. `crt-co-las-animas-clerk-filing` notes, appended after "...1(1); last_checked and status unchanged.":
   > Targeted fix (2026-12-10, closure leads, fix-closure-leads-2026-12-10.md): the hours sentence and the counter step gave 8:00 a.m. to noon and 1:00 to 4:00 p.m. on every weekday without the Judicial Branch's 3:00 p.m. closings on Thursday, December 24 and Thursday, December 31, 2026; the row now quotes the announcement ('Courts and Probation Offices will close at 3 p.m.', 3rd Judicial District, both days) and the counter step says those two days only until 3:00 p.m.; the citation adds the announcement and the Judicial Branch Holiday Closures page (2027), for the 2027 Fridays the mailing step names, and the quote adds the announcement's lines and the page's 2027 schedule lines (saved as holidays.html, https://www.coloradojudicial.gov/holidays, in court-corpus-build/CO/courts/custer/ and kiowa/); last_checked and status unchanged.
69. `crt-co-montezuma-clerk-filing` rule
   - old: "except state holidays (crt-co-montezuma-closures). The 22nd JD's"
   - new: "except state holidays (crt-co-montezuma-closures). The county page also says 'Montezuma Combined Courts and Probation will be closed: Thursday, December 24-Friday, December 25, 2026 in observance of Christmas' and 'Friday, January 1, 2027 in observance of New Year's Day'. The 22nd JD's"
70. `crt-co-montezuma-clerk-filing` rule
   - old: "on a weekday between 8:00 a.m. and 4:30 p.m.; file a new eviction"
   - new: "on a weekday between 8:00 a.m. and 4:30 p.m. (the court is closed all day on Thursday, December 24, 2026, and on the legal holidays Friday, December 25, 2026 and Friday, January 1, 2027); file a new eviction"
71. `crt-co-montezuma-clerk-filing` citation
   - old: "ys page; Collections & Payments D22 page; C.R.S. 13-"
   - new: "ys page; Collections & Payments D22 page; Judicial Branch Holiday Closures page (2027); C.R.S. 13-"
72. `crt-co-montezuma-clerk-filing` quote, appended after "...are hereby declared to be legal holidays":
   > [...] Montezuma Combined Courts and Probation will be closed: Thursday, December 24-Friday, December 25, 2026 in observance of Christmas Friday, January 1, 2027 in observance of New Year's Day [...] 2027 Calendar Year Holiday Closure Schedule The following are the legal holidays for the 2027 calendar year. [...] Friday, June 18, 2027 - Juneteenth (observed) [...] Friday, December 24, 2027 - Christmas Day (observed) Friday, December 31, 2027 - New Year's Day (observed)
73. `crt-co-montezuma-clerk-filing` notes, appended after "...1(1); last_checked and status unchanged.":
   > Targeted fix (2026-12-10, closure leads, fix-closure-leads-2026-12-10.md): the hours sentence and the counter step gave Monday to Friday 8:00 a.m. to 4:30 p.m. without the posted closing of Thursday, December 24, 2026; the row now quotes the county page ('Montezuma Combined Courts and Probation will be closed: Thursday, December 24-Friday, December 25, 2026 in observance of Christmas', 'Friday, January 1, 2027 in observance of New Year's Day') and the counter step names those days; the citation adds the Judicial Branch Holiday Closures page (2027), for the 2027 Fridays the mailing step names, and the quote adds the county page's lines and the page's 2027 schedule lines (saved as holidays.html, https://www.coloradojudicial.gov/holidays, in court-corpus-build/CO/courts/custer/ and kiowa/); last_checked and status unchanged.
74. `Rio Blanco County Court|clerk|Rio Blanco County Associate Court, Clerk's Office (Rangely)` hours
   - old: "; closed Monday and Friday and on state holidays (the Rangely location page"
   - new: "; the county and location pages post no hours for Monday or Friday, without saying the location is closed then; the county page says 'Closed on State Holidays.' (the Rangely location page"
75. `Rio Blanco County Court|clerk|Rio Blanco County Associate Court, Clerk's Office (Rangely)` notes, appended after "...8-6104 (crt-co-rio-blanco-clerk-filing).":
   > Targeted fix (2026-12-10, closure leads, fix-closure-leads-2026-12-10.md): the hours no longer say the Rangely location is closed Monday and Friday; the county and location pages give 'Tuesday - Wednesday 8:00 a.m. - 12:00 p.m. and 1:00 p.m. - 5:00 p.m.' and 'Thursday 8:00 a.m. - 12:00 p.m.' and post no Monday or Friday hours, as crt-co-rio-blanco-clerk-filing says; checked_date unchanged.
76. `Rio Blanco County Court|courthouse|Rio Blanco County Associate Court` hours
   - old: "; closed Monday and Friday and on state holidays (the Rangely location page"
   - new: "; the county and location pages post no hours for Monday or Friday, without saying the location is closed then; the county page says 'Closed on State Holidays.' (the Rangely location page"
77. `Rio Blanco County Court|courthouse|Rio Blanco County Associate Court` notes, appended after "...eft Rangely open (rescinded by 2025-04).":
   > Targeted fix (2026-12-10, closure leads, fix-closure-leads-2026-12-10.md): the hours no longer say the Rangely location is closed Monday and Friday; the county and location pages give 'Tuesday - Wednesday 8:00 a.m. - 12:00 p.m. and 1:00 p.m. - 5:00 p.m.' and 'Thursday 8:00 a.m. - 12:00 p.m.' and post no Monday or Friday hours, as crt-co-rio-blanco-clerk-filing says; checked_date unchanged.
78. `crt-co-rio-blanco-returns-not-published` notes, appended after "... fixed three others); no course changes.":
   > Targeted fix (2026-12-10, closure leads, fix-closure-leads-2026-12-10.md): the continuance-step test sentence above gives the drafter's run (a further closure on any of the next four weekdays); the independent checker's rounds 1 and 2 (check-continuance-step-2026-12-10-r1.md, -r2.md) tested a further closure on any of the next six weekdays (two in the holiday seasons) and found no misses at Meeker or Rangely; no step changes; last_checked and status unchanged.
