# [Court research] Targeted fix: the 13-40-112(2) mailing step in VERIFIED Colorado county court rows (2026-12-10)

Status: drafted for an independent check. No repo file other than this report was edited. The edits, the tools and the inventory
are in the scratchpad folder `/tmp/claude-1000/s/073765674145/scratchpad/ml0/` (paths at the end). `last_checked` and
`verification_status` are untouched; no contacts change.

**More than 25 rows change: 101 rows, 206 edits (105 to `rule`, 101 notes sentences).** Most of them (79) get one short
gloss on a bare "next business day after filing" mailing step.

## The law, read for this fix
Read in `~/local-corpus-build/CO/_state/statutes/crs2026-title-13.txt` and `crs2026-title-24.txt`:
- **C.R.S. 13-40-112(2):** after posting, "the plaintiff shall mail, no later than the next business day following the day on
  which the plaintiff files the complaint, a copy of the summons ... and a copy of the complaint to the defendant at the premises
  by postage prepaid, first-class mail."
- **13-40-112(4):** "For purposes of this section, 'business days' means any calendar day excluding Saturdays, Sundays, and legal
  holidays."
- **24-11-101(1):** the listed legal holidays (New Year's Day, the third Monday in January and in February, the last Monday in
  May, June 19, July 4, the first Monday in September, "the first Monday in October, commonly called Frances Xavier Cabrini day",
  November 11, the fourth Thursday in November, December 25) "and any day appointed or recommended by the governor of this state
  or the president of the United States as a day of fasting or prayer or thanksgiving". **(2):** a holiday on a Sunday moves to
  the Monday; nothing moves a Saturday holiday.

So a court closure that isn't a legal holiday (a Friday the courts close for a Saturday holiday, as on June 18, December 24 and
December 31, 2027; a posted noon closing; a weather or training closure; a day a small courthouse posts no hours) is still a
business day for the mailing. Columbus Day isn't on 24-11-101(1)'s list (Cabrini Day replaced it), though C.R.C.P. 306(a)(2)
calls it a legal holiday; the National Day of Prayer (first Thursday in May, appointed each year by the President) may be one
under the appointed-days clause. The cautious course, which every edit states: mail by the next weekday that isn't a listed legal
holiday, even if the court is closed or closes early, counting Columbus Day and the National Day of Prayer as business days. That
is the day after filing or the first weekday after it that is a listed holiday, and it is on time under every reading.

## Inventory (`out/inventory.tsv`, 161 rows)
Every VERIFIED county court row (plus the 22nd JD's county-filing row, `crt-co-22jd-ao-2026-02-paper-filings`) whose rule text
gives a 13-40-112(2) mailing step or mailing dates: id, court, the mailing clauses, can it mislead (yes/no), why, action. Rows that
mention mail only for other things (a tenant's mailed answer, mailing filings or sheriff papers, small claims certified mail,
records requests) are left out.

| Finding | Rows | Action |
|---|---|---|
| Bare "mail ... by the next business day after filing" (clerk-filing rows, sheriff rows, returns rows without day rules, one-off steps). A landlord can read "business day" as a day the court is open, or take Columbus Day (a Rule 306(a)(2) holiday, and named as one in the same rows' service count-backs) or a Saturday-holiday Friday the Branch calls a "legal holiday" as no business day, and mail a day late | 79 | gloss added |
| Returns rows with the 2027 Fridays, other closures and Columbus Day, but no Day of Prayer (Bent, Rio Blanco, Saguache, Yuma, Conejos, Costilla, Washington, Crowley) | 8 | Baca's Day of Prayer clause added |
| Closures rows with the general weekday rule but no Columbus Day or Day of Prayer (Jackson, Ouray, San Miguel, San Juan, Custer, Dolores, Hinsdale) | 7 | Cheyenne's Columbus Day / Day of Prayer clause added |
| Returns rows with the 2027 Fridays and Columbus Day, no other closures, no Day of Prayer (Huerfano, Pitkin, Elbert, Lincoln) | 4 | Baca's "any other closure" and Day of Prayer clauses added |
| `crt-co-gunnison-returns`: 2027 Fridays only | 1 | Baca's other-closure, Columbus Day and Day of Prayer clauses added |
| `crt-co-prowers-returns`: only the December 2026 noon examples (the known case: a Thursday, June 17, 2027 filing isn't told to mail by Friday, June 18) | 1 | Baca's 2027 Friday, other-closure, Columbus Day and Day of Prayer clauses added |
| `crt-co-pueblo-sheriff-faq-procedure`: landlord step mails "if service is by posting" (the deadline comes before that is known) and is bare, right after a holiday list that includes Columbus Day | 1 | "in every case" and the gloss |
| Model wording, complete (Baca returns, Mineral returns, Cheyenne, Kiowa, Sedgwick, Phillips closures) | 6 | none |
| Mailing step points to the county row that carries the full day rule (Cheyenne, Kiowa, Sedgwick, Phillips, Jackson, Ouray, San Miguel, San Juan, Hinsdale, Custer, Dolores returns; Washington, Sedgwick, Phillips, Yuma clerk-filing; Routt eviction info) | 15 | none (the closures rows they point to are complete or completed here) |
| Dated closure examples only, each right (Archuleta, Park, Gilpin closures; their returns rows get the gloss) | 3 | none |
| Alias-summons mailing only, no later date given ("at once" or no date); the statute ties the deadline to the original filing | 31 | none |
| Elbert and Lincoln sheriff rows: name the posting and mailing 13-40-112(2) allows, no date; alias step only | 2 | none |
| A stricter office deadline (same day, or the calendar day after filing) said to meet the statute, or a later check (Douglas brochure, Eagle outdated guides, Larimer default step) | 3 | none |

## How the edits are made
- **Gloss (79 rows).** Inserted at the landlord's mailing step, keeping the row's own wording and facts:
  "the next weekday that isn't a legal holiday, even if the court is closed or closes early that day (as on the Fridays the courts
  close for a holiday that falls on a Saturday: June 18, December 24 and December 31, 2027), counting Columbus Day, the second
  Monday in October, and the National Day of Prayer, the first Thursday in May, as business days, since whether any of those days
  is a legal holiday for the mailing is for the courts". Clerk-filing rows: their "(C.R.S. 13-40-112(2))" becomes
  "(C.R.S. 13-40-112(2), (4): <gloss>)". Where the step already has a parenthesis ("(the sheriff doesn't)", "(whether posting will
  be needed isn't known by then)", Gilpin's and Park's dated pointers), the gloss goes inside it. Statements of the law
  elsewhere in a row (the "posting is allowed only after ..." restatements) are left as they are; each row is fixed at its step.
- **Returns and closures rows with day rules:** the missing clauses are copied word for word from `crt-co-baca-returns-not-published`
  (returns rows) or `crt-co-cheyenne-closures` (closures rows), at the same place in the sentence.
- **Notes:** each changed row gets one sentence at the end of `notes` naming the targeted fix and date, saying last_checked and
  status are unchanged (seven wordings, by kind of change; listed below).
- Every `old` text was asserted to occur exactly once in its field before drafting; `apply_r1.py` asserts it again.

## Dates tested (`tools/cal.py`, output `out/cal.out`: 0 failures)
- Weekdays: June 17, December 23 and 30, 2027 are Thursdays; June 18, December 24 and 31, 2027 Fridays; June 19 and December 25,
  2027 and January 1, 2028 Saturdays; November 11, 2028 a Saturday and November 10 a Friday; December 23 and 30, 2026 Wednesdays,
  December 24 and 31, 2026 Thursdays, January 1, 2027 a Friday, January 4, 2027 a Monday.
- Mailing deadlines under the cautious reading (24-11-101(1) list, Sunday holidays moved to Monday, nothing else skipped):
  filings on June 17, December 23 and December 30, 2027 are mailed by June 18, December 24 and December 31, 2027; December 23 and
  30, 2026 by December 24 and 31, 2026; December 31, 2026 by January 4, 2027. None of the four Fridays is a listed legal holiday.
- Columbus Day 2026-2031 (October 12, 11, 9, 8, 14, 13): never a listed holiday; a filing the Friday before is mailed by the
  Monday. National Day of Prayer 2026-2031 (May 7, 6, 4, 3, 2, 1): always a Thursday; a filing the Wednesday before is mailed by
  the Thursday (the Friday if it were a holiday, so Thursday is on time either way).
- Every filing day 2026-2031: the cautious deadline is never later than the deadline under the broad reading (Columbus Day, the
  Day of Prayer and the Saturday-holiday Fridays not business days).

## Tests
- Applied with `python3 -I /tmp/claude-1000/s/073765674145/scratchpad/bp1/tools/apply_r1.py` to scratch copies of the live
  `court-rules-CO.csv` and `court-contacts-CO.csv` (copied 2026-12-10, byte-identical to the live files at the end of the run):
  "ok 206".
- `tools/verify.py`: same rows in the same order; only `rule` and `notes` differ, in exactly the 101 planned rows.
- `check-court-research.py CO` and `check-court-contacts.py CO`, run on a mirror tree whose research folder holds the edited copies
  (other files linked to the repo): both OK (151 courts, 1,003 rule rows; 428 contacts). Contacts unchanged (`cmp`).
- Not run: backend tests (not asked; nothing in the app changes).

## Questions for the checker
1. **Scope.** The 79 bare rows are counted as misleading because "business day" alone is read by many as a court day, many of the
   same rows name Columbus Day as a legal holiday for service count-backs (Rule 306(a)(2)), and the Branch calls the 2027 Fridays
   "legal holidays". Agree, or should some bare rows (the sheriff rows that only restate the statute) be left alone?
2. **Pointer rows left alone** (15): e.g. `crt-co-ouray-returns-not-published` says only "(after a Thursday filing by Friday, even
   though the courthouse is closed that day, crt-co-ouray-closures)". Enough once the closures row is complete, as for Cheyenne?
3. **Alias summons rows left alone** (31): they give no date; the returns rows say "mail it at once". Should the
   `*-sheriff-service-not-published` alias step say "at once" too?
4. **Other appointed days.** 24-11-101(1) also covers any other day the governor or President appoints for "fasting or prayer or
   thanksgiving" (a one-time national day of prayer, say). The gloss names only the National Day of Prayer. Add "or any other day
   appointed for prayer" to the gloss?
5. **Columbus Day "the courts are open that day"** is copied from Baca's clause into Prowers and Gunnison (and is already in the
   other returns rows). It rests on the statewide Judicial Branch holiday schedule; confirm it fits Gunnison (7th JD).
6. **Wording:** Gilpin's and Park's returns steps now read "(if you file on ..., crt-co-gilpin-closures; otherwise by the next
   weekday ...)"; the Logan, Delta and Morgan sheriff steps "(the sheriff doesn't; the next business day is ...)". Readable?
7. **Pueblo FAQ step:** "in every case (whether service will be by posting isn't known by then)" goes beyond the day count; it
   matches the other Pueblo rows and Jefferson's. Keep?
8. **22nd JD row** (`crt-co-22jd-ao-2026-02-paper-filings`) is a district row with the county clerk-filing step; included.
9. **Hinsdale:** the closures clause is added though a third-Friday filing is never followed by Columbus Day or a Day of Prayer;
   it covers a filing on another day (e-filing). Keep?

## Leads (not changed)
- Statewide rows `crt-co-summons-service` and `co-form-jdf100-posting-no-money-judgment` restate "next business day" bare; they are
  the statute's words and not county rows, but the county rows point to `crt-co-summons-service`. A one-line gloss there would match.
- `crt-co-larimer-fed-return-date`: "confirm the summons and complaint were mailed by the next business day after filing" (a check
  after the fact; not changed).
- Later Saturday-holiday Fridays (Veterans Day 2028, Christmas and New Year's Eve 2032, and so on) are covered only by the general
  wording; no row names a closure schedule after 2027.

## Files
- In `/tmp/claude-1000/s/073765674145/scratchpad/ml0/`:
  - `tools/edits-ml.json` (206 edits; keys `made`, `base`, `edits`; each `file`, `key`, `field`, `old`, `new`), drafted by
    `tools/draft.py` from the live file; `tools/cal.py`, `tools/verify.py`, `tools/inventory.py`, `tools/scan.py`,
    `tools/classify.py`, `tools/report_edits.py`.
  - `out/inventory.tsv`, `out/cal.out`, `out/plan.json` (row to kind of change), `out/edits-listing.md`.
- Apply: `python3 -I /tmp/claude-1000/s/073765674145/scratchpad/bp1/tools/apply_r1.py RULES CONTACTS tools/edits-ml.json RULES_OUT CONTACTS_OUT`.
  Never copy a full file over the live files.

## Every edit, old and new text (grouped where identical; R = rule edit, N = notes sentence)

**R1.** `rule` of 42 row(s): `crt-co-22jd-ao-2026-02-paper-filings`, `crt-co-elpaso-pro-se-filing`, `crt-co-jefferson-pro-se-filing`, `crt-co-jackson-clerk-filing`, `crt-co-otero-clerk-filing`, `crt-co-montezuma-clerk-filing`, `crt-co-eagle-clerk-filing`, `crt-co-teller-clerk-filing`, `crt-co-lake-clerk-filing`, `crt-co-moffat-clerk-filing`, `crt-co-routt-clerk-filing`, `crt-co-summit-clerk-filing`, `crt-co-chaffee-clerk-filing`, `crt-co-las-animas-clerk-filing`, `crt-co-clear-creek-clerk-filing`, `crt-co-rio-grande-clerk-filing`, `crt-co-prowers-clerk-filing`, `crt-co-grand-clerk-filing`, `crt-co-archuleta-clerk-filing`, `crt-co-gilpin-clerk-filing`, `crt-co-park-clerk-filing`, `crt-co-gunnison-clerk-filing`, `crt-co-huerfano-clerk-filing`, `crt-co-pitkin-clerk-filing`, `crt-co-elbert-clerk-filing`, `crt-co-lincoln-clerk-filing`, `crt-co-bent-clerk-filing`, `crt-co-baca-clerk-filing`, `crt-co-cheyenne-clerk-filing`, `crt-co-kiowa-clerk-filing`, `crt-co-rio-blanco-clerk-filing`, `crt-co-saguache-clerk-filing`, `crt-co-conejos-clerk-filing`, `crt-co-costilla-clerk-filing`, `crt-co-mineral-clerk-filing`, `crt-co-custer-clerk-filing`, `crt-co-dolores-clerk-filing`, `crt-co-crowley-clerk-filing`, `crt-co-ouray-clerk-filing`, `crt-co-san-juan-clerk-filing`, `crt-co-hinsdale-clerk-filing`, `crt-co-san-miguel-clerk-filing`

- old: "by the next business day after filing (C.R.S. 13-40-112(2))"
- new: "by the next business day after filing (C.R.S. 13-40-112(2), (4): the next weekday that isn't a legal holiday, even if the court is closed or closes early that day (as on the Fridays the courts close for a holiday that falls on a Saturday: June 18, December 24 and December 31, 2027), counting Columbus Day, the second Monday in October, and the National Day of Prayer, the first Thursday in May, as business days, since whether any of those days is a legal holiday for the mailing is for the courts)"

**R2.** `rule` of 10 row(s): `crt-co-larimer-sheriff-service-request`, `crt-co-pueblo-sheriff-civil-service`, `crt-co-mesa-sheriff-civil-service`, `crt-co-broomfield-bpd-civil-process`, `crt-co-fremont-sheriff-civil-service`, `crt-co-fremont-sheriff-eviction-posting`, `crt-co-garfield-sheriff-eviction-service`, `crt-co-la-plata-sheriff-eviction-service`, `crt-co-montrose-sheriff-eviction-service`, `crt-co-morgan-service-and-returns`

- old: "mail the summons and complaint yourself by the next business day after filing;"
- new: "mail the summons and complaint yourself by the next business day after filing (the next weekday that isn't a legal holiday, even if the court is closed or closes early that day (as on the Fridays the courts close for a holiday that falls on a Saturday: June 18, December 24 and December 31, 2027), counting Columbus Day, the second Monday in October, and the National Day of Prayer, the first Thursday in May, as business days, since whether any of those days is a legal holiday for the mailing is for the courts; C.R.S. 13-40-112(2), (4));"

**R3.** `rule` of 1 row(s): `crt-co-boulder-sheriff-civil-service`

- old: "mail the summons and complaint yourself by the next business day after filing."
- new: "mail the summons and complaint yourself by the next business day after filing (the next weekday that isn't a legal holiday, even if the court is closed or closes early that day (as on the Fridays the courts close for a holiday that falls on a Saturday: June 18, December 24 and December 31, 2027), counting Columbus Day, the second Monday in October, and the National Day of Prayer, the first Thursday in May, as business days, since whether any of those days is a legal holiday for the mailing is for the courts; C.R.S. 13-40-112(2), (4))."

**R4.** `rule` of 1 row(s): `crt-co-broomfield-bpd-summons-guide`

- old: "mail the summons and complaint yourself by the next business day after filing, whichever way service is made;"
- new: "mail the summons and complaint yourself by the next business day after filing (the next weekday that isn't a legal holiday, even if the court is closed or closes early that day (as on the Fridays the courts close for a holiday that falls on a Saturday: June 18, December 24 and December 31, 2027), counting Columbus Day, the second Monday in October, and the National Day of Prayer, the first Thursday in May, as business days, since whether any of those days is a legal holiday for the mailing is for the courts; C.R.S. 13-40-112(2), (4)), whichever way service is made;"

**R5.** `rule` of 1 row(s): `crt-co-logan-sheriff-eviction-papers`

- old: "mail the summons and complaint yourself by the next business day after filing (the sheriff doesn't)"
- new: "mail the summons and complaint yourself by the next business day after filing (the sheriff doesn't; the next business day is the next weekday that isn't a legal holiday, even if the court is closed or closes early that day (as on the Fridays the courts close for a holiday that falls on a Saturday: June 18, December 24 and December 31, 2027), counting Columbus Day, the second Monday in October, and the National Day of Prayer, the first Thursday in May, as business days, since whether any of those days is a legal holiday for the mailing is for the courts, C.R.S. 13-40-112(2), (4))"

**R6.** `rule` of 1 row(s): `crt-co-delta-sheriff-eviction-papers`

- old: "mail the summons and complaint yourself by the next business day after filing (the sheriff doesn't say it does)"
- new: "mail the summons and complaint yourself by the next business day after filing (the sheriff doesn't say it does; the next business day is the next weekday that isn't a legal holiday, even if the court is closed or closes early that day (as on the Fridays the courts close for a holiday that falls on a Saturday: June 18, December 24 and December 31, 2027), counting Columbus Day, the second Monday in October, and the National Day of Prayer, the first Thursday in May, as business days, since whether any of those days is a legal holiday for the mailing is for the courts, C.R.S. 13-40-112(2), (4))"

**R7.** `rule` of 1 row(s): `crt-co-morgan-sheriff-eviction-papers`

- old: "mail the summons and complaint yourself by the next business day after filing (the pages don't say the sheriff does)"
- new: "mail the summons and complaint yourself by the next business day after filing (the pages don't say the sheriff does; the next business day is the next weekday that isn't a legal holiday, even if the court is closed or closes early that day (as on the Fridays the courts close for a holiday that falls on a Saturday: June 18, December 24 and December 31, 2027), counting Columbus Day, the second Monday in October, and the National Day of Prayer, the first Thursday in May, as business days, since whether any of those days is a legal holiday for the mailing is for the courts, C.R.S. 13-40-112(2), (4))"

**R8.** `rule` of 14 row(s): `crt-co-montezuma-sheriff-eviction-papers`, `crt-co-eagle-sheriff-eviction-papers`, `crt-co-teller-sheriff-eviction-overview`, `crt-co-lake-sheriff-eviction-service`, `crt-co-moffat-sheriff-eviction-service`, `crt-co-routt-sheriff-eviction-service`, `crt-co-summit-sheriff-eviction-service`, `crt-co-chaffee-returns`, `crt-co-las-animas-returns`, `crt-co-clear-creek-returns-not-published`, `crt-co-clear-creek-sheriff-eviction-service`, `crt-co-rio-grande-returns`, `crt-co-grand-returns`, `crt-co-archuleta-returns-not-published`

- old: "mail the summons and complaint first-class yourself by the next business day after filing;"
- new: "mail the summons and complaint first-class yourself by the next business day after filing (the next weekday that isn't a legal holiday, even if the court is closed or closes early that day (as on the Fridays the courts close for a holiday that falls on a Saturday: June 18, December 24 and December 31, 2027), counting Columbus Day, the second Monday in October, and the National Day of Prayer, the first Thursday in May, as business days, since whether any of those days is a legal holiday for the mailing is for the courts; C.R.S. 13-40-112(2), (4));"

**R9.** `rule` of 1 row(s): `crt-co-gilpin-returns-not-published`

- old: "mail the summons and complaint first-class yourself by the next business day after filing (if you file on December 9 or 10, 2026, by the next weekday even though the court is closed December 11, crt-co-gilpin-closures)"
- new: "mail the summons and complaint first-class yourself by the next business day after filing (if you file on December 9 or 10, 2026, by the next weekday even though the court is closed December 11, crt-co-gilpin-closures; otherwise by the next weekday that isn't a legal holiday, even if the court is closed or closes early that day (as on the Fridays the courts close for a holiday that falls on a Saturday: June 18, December 24 and December 31, 2027), counting Columbus Day, the second Monday in October, and the National Day of Prayer, the first Thursday in May, as business days, since whether any of those days is a legal holiday for the mailing is for the courts)"

**R10.** `rule` of 1 row(s): `crt-co-park-returns`

- old: "mail the summons and complaint first-class yourself by the next business day after filing (if you file on Wednesday, December 23, 2026, by Thursday, December 24, even though the court is closed that day, crt-co-park-closures)"
- new: "mail the summons and complaint first-class yourself by the next business day after filing (if you file on Wednesday, December 23, 2026, by Thursday, December 24, even though the court is closed that day, crt-co-park-closures; otherwise by the next weekday that isn't a legal holiday, even if the court is closed or closes early that day (as on the Fridays the courts close for a holiday that falls on a Saturday: June 18, December 24 and December 31, 2027), counting Columbus Day, the second Monday in October, and the National Day of Prayer, the first Thursday in May, as business days, since whether any of those days is a legal holiday for the mailing is for the courts)"

**R11.** `rule` of 4 row(s): `crt-co-huerfano-returns`, `crt-co-pitkin-returns`, `crt-co-elbert-returns`, `crt-co-lincoln-returns`

- old: "December 31, 2027, without waiting for the court to reopen;"
- new: "December 31, 2027, without waiting for the court to reopen, and do the same whenever the court is closed on the weekday after you file for any other reason (a later Friday closed for a holiday that falls on a Saturday, as Veterans Day does on Saturday, November 11, 2028, or a closure for training or weather), since mailing that day is on time under every reading;"

**R12.** `rule` of 12 row(s): `crt-co-huerfano-returns`, `crt-co-pitkin-returns`, `crt-co-elbert-returns`, `crt-co-lincoln-returns`, `crt-co-bent-returns`, `crt-co-rio-blanco-returns-not-published`, `crt-co-saguache-returns`, `crt-co-yuma-returns-not-published`, `crt-co-conejos-returns`, `crt-co-costilla-returns`, `crt-co-washington-returns`, `crt-co-crowley-returns`

- old: "so if you file on the Friday before it, mail that day or at the latest the Monday)"
- new: "so if you file on the Friday before it, mail that day or at the latest the Monday; and whether the first Thursday in May, the National Day of Prayer, is a legal holiday for the mailing is for the courts, so if you file on the Wednesday before it, mail that day or at the latest the Thursday)"

**R13.** `rule` of 1 row(s): `crt-co-gunnison-returns`

- old: "December 31, 2027, without waiting for the court to reopen)"
- new: "December 31, 2027, without waiting for the court to reopen, and do the same whenever the court is closed on the weekday after you file for any other reason (a later Friday closed for a holiday that falls on a Saturday, as Veterans Day does on Saturday, November 11, 2028, or a closure for training or weather), since mailing that day is on time under every reading; Columbus Day, the second Monday in October, isn't a legal holiday under C.R.S. 24-11-101(1) and the courts are open that day, and whether Rule 306(a)(2)'s list reaches 13-40-112(4) is for the courts, so if you file on the Friday before it, mail that day or at the latest the Monday; and whether the first Thursday in May, the National Day of Prayer, is a legal holiday for the mailing is for the courts, so if you file on the Wednesday before it, mail that day or at the latest the Thursday)"

**R14.** `rule` of 1 row(s): `crt-co-prowers-returns`

- old: "by Monday, January 4, 2027, since January 1 is a legal holiday)"
- new: "by Monday, January 4, 2027, since January 1 is a legal holiday; the Judicial Branch's 2027 holiday closure schedule lists Friday, June 18, December 24 and December 31, 2027 among 'the legal holidays for the 2027 calendar year' and closes the courts those days, but a holiday that falls on a Saturday isn't moved to the Friday under C.R.S. 24-11-101(2), which moves only a Sunday holiday, so whether those Fridays are legal holidays for the mailing is for the courts; if you file on Thursday, June 17, December 23 or December 30, 2027, mail that day or at the latest the next day, Friday, June 18, December 24 or December 31, 2027, without waiting for the court to reopen, and do the same whenever the court is closed on the weekday after you file for any other reason (a later Friday closed for a holiday that falls on a Saturday, as Veterans Day does on Saturday, November 11, 2028, or a closure for training or weather), since mailing that day is on time under every reading; Columbus Day, the second Monday in October, isn't a legal holiday under C.R.S. 24-11-101(1) and the courts are open that day, and whether Rule 306(a)(2)'s list reaches 13-40-112(4) is for the courts, so if you file on the Friday before it, mail that day or at the latest the Monday; and whether the first Thursday in May, the National Day of Prayer, is a legal holiday for the mailing is for the courts, so if you file on the Wednesday before it, mail that day or at the latest the Thursday)"

**R15.** `rule` of 6 row(s): `crt-co-jackson-closures`, `crt-co-ouray-closures`, `crt-co-san-miguel-closures`, `crt-co-san-juan-closures`, `crt-co-custer-closures`, `crt-co-dolores-closures`

- old: "since January 1 is a legal holiday); the 2027 Friday closures"
- new: "since January 1 is a legal holiday); whether the first Thursday in May, the National Day of Prayer, is a legal holiday for the mailing is for the courts, and Columbus Day, the second Monday in October, isn't on 24-11-101(1)'s list, so when either is the next weekday, mail that day (co-rule-306-a-time-computation); the 2027 Friday closures"

**R16.** `rule` of 1 row(s): `crt-co-hinsdale-closures`

- old: "since January 18 is Martin Luther King Jr. Day)"
- new: "since January 18 is Martin Luther King Jr. Day); whether the first Thursday in May, the National Day of Prayer, is a legal holiday for the mailing is for the courts, and Columbus Day, the second Monday in October, isn't on 24-11-101(1)'s list, so when either is the next weekday, mail that day (co-rule-306-a-time-computation)"

**R17.** `rule` of 1 row(s): `crt-co-pueblo-sheriff-faq-procedure`

- old: "mail the papers by the next business day after filing if service is by posting,"
- new: "mail the papers in every case (whether service will be by posting isn't known by then) by the next business day after filing (the next weekday that isn't a legal holiday, even if the court is closed or closes early that day (as on the Fridays the courts close for a holiday that falls on a Saturday: June 18, December 24 and December 31, 2027), counting Columbus Day, the second Monday in October, and the National Day of Prayer, the first Thursday in May, as business days, since whether any of those days is a legal holiday for the mailing is for the courts; C.R.S. 13-40-112(2), (4)),"

**R18.** `rule` of 1 row(s): `crt-co-adams-sheriff-summons-service-sheet`

- old: "no later than the next business day after filing the complaint, and a tenant"
- new: "no later than the next business day after filing the complaint (the next weekday that isn't a legal holiday, even if the court is closed or closes early that day (as on the Fridays the courts close for a holiday that falls on a Saturday: June 18, December 24 and December 31, 2027), counting Columbus Day, the second Monday in October, and the National Day of Prayer, the first Thursday in May, as business days, since whether any of those days is a legal holiday for the mailing is for the courts; 13-40-112(4)), and a tenant"

**R19.** `rule` of 1 row(s): `crt-co-boulder-fed-filing-deadline-cap`

- old: "by the next business day after filing in every case (whether posting will be needed isn't known by then)"
- new: "by the next business day after filing in every case (whether posting will be needed isn't known by then; the next business day is the next weekday that isn't a legal holiday, even if the court is closed or closes early that day (as on the Fridays the courts close for a holiday that falls on a Saturday: June 18, December 24 and December 31, 2027), counting Columbus Day, the second Monday in October, and the National Day of Prayer, the first Thursday in May, as business days, since whether any of those days is a legal holiday for the mailing is for the courts, 13-40-112(2), (4))"

**R20.** `rule` of 1 row(s): `crt-co-mesa-sheriff-pamphlet-summons`

- old: "no later than the next business day after you file, since"
- new: "no later than the next business day after you file (the next weekday that isn't a legal holiday, even if the court is closed or closes early that day (as on the Fridays the courts close for a holiday that falls on a Saturday: June 18, December 24 and December 31, 2027), counting Columbus Day, the second Monday in October, and the National Day of Prayer, the first Thursday in May, as business days, since whether any of those days is a legal holiday for the mailing is for the courts; 13-40-112(2), (4)), since"

**R21.** `rule` of 1 row(s): `crt-co-jefferson-sheriff-summons-service`

- old: "For a landlord: in every case, mail the summons and complaint first-class to the tenant at the premises no later than the next business day after filing the complaint, since"
- new: "For a landlord: in every case, mail the summons and complaint first-class to the tenant at the premises no later than the next business day after filing the complaint (the next weekday that isn't a legal holiday, even if the court is closed or closes early that day (as on the Fridays the courts close for a holiday that falls on a Saturday: June 18, December 24 and December 31, 2027), counting Columbus Day, the second Monday in October, and the National Day of Prayer, the first Thursday in May, as business days, since whether any of those days is a legal holiday for the mailing is for the courts; C.R.S. 13-40-112(2), (4)), since"

**R22.** `rule` of 1 row(s): `crt-co-otero-sheriff-eviction-not-published`

- old: "mail the copy yourself by the next business day after filing, since"
- new: "mail the copy yourself by the next business day after filing (the next weekday that isn't a legal holiday, even if the court is closed or closes early that day (as on the Fridays the courts close for a holiday that falls on a Saturday: June 18, December 24 and December 31, 2027), counting Columbus Day, the second Monday in October, and the National Day of Prayer, the first Thursday in May, as business days, since whether any of those days is a legal holiday for the mailing is for the courts; C.R.S. 13-40-112(2), (4)), since"

**R23.** `rule` of 1 row(s): `crt-co-alamosa-sheriff-not-published`

- old: "to the tenant at the premises by the next business day after filing, since"
- new: "to the tenant at the premises by the next business day after filing (the next weekday that isn't a legal holiday, even if the court is closed or closes early that day (as on the Fridays the courts close for a holiday that falls on a Saturday: June 18, December 24 and December 31, 2027), counting Columbus Day, the second Monday in October, and the National Day of Prayer, the first Thursday in May, as business days, since whether any of those days is a legal holiday for the mailing is for the courts; C.R.S. 13-40-112(2), (4)), since"

**N24.** `notes` of 79 row(s) (appended at the end of the field; the edit's `old` is the field's last 90 characters): `crt-co-22jd-ao-2026-02-paper-filings`, `crt-co-elpaso-pro-se-filing`, `crt-co-jefferson-pro-se-filing`, `crt-co-larimer-sheriff-service-request`, `crt-co-jackson-clerk-filing`, `crt-co-boulder-sheriff-civil-service`, `crt-co-pueblo-sheriff-civil-service`, `crt-co-mesa-sheriff-civil-service`, `crt-co-broomfield-bpd-civil-process`, `crt-co-broomfield-bpd-summons-guide`, `crt-co-fremont-sheriff-civil-service`, `crt-co-fremont-sheriff-eviction-posting`, `crt-co-garfield-sheriff-eviction-service`, `crt-co-la-plata-sheriff-eviction-service`, `crt-co-montrose-sheriff-eviction-service`, `crt-co-otero-clerk-filing`, `crt-co-logan-sheriff-eviction-papers`, `crt-co-delta-sheriff-eviction-papers`, `crt-co-morgan-service-and-returns`, `crt-co-morgan-sheriff-eviction-papers`, `crt-co-montezuma-clerk-filing`, `crt-co-montezuma-sheriff-eviction-papers`, `crt-co-eagle-clerk-filing`, `crt-co-eagle-sheriff-eviction-papers`, `crt-co-teller-clerk-filing`, `crt-co-teller-sheriff-eviction-overview`, `crt-co-lake-clerk-filing`, `crt-co-lake-sheriff-eviction-service`, `crt-co-moffat-clerk-filing`, `crt-co-moffat-sheriff-eviction-service`, `crt-co-routt-clerk-filing`, `crt-co-routt-sheriff-eviction-service`, `crt-co-summit-clerk-filing`, `crt-co-summit-sheriff-eviction-service`, `crt-co-chaffee-clerk-filing`, `crt-co-chaffee-returns`, `crt-co-las-animas-clerk-filing`, `crt-co-las-animas-returns`, `crt-co-clear-creek-clerk-filing`, `crt-co-clear-creek-returns-not-published`, `crt-co-clear-creek-sheriff-eviction-service`, `crt-co-rio-grande-clerk-filing`, `crt-co-rio-grande-returns`, `crt-co-prowers-clerk-filing`, `crt-co-grand-clerk-filing`, `crt-co-grand-returns`, `crt-co-archuleta-clerk-filing`, `crt-co-archuleta-returns-not-published`, `crt-co-gilpin-clerk-filing`, `crt-co-gilpin-returns-not-published`, `crt-co-park-clerk-filing`, `crt-co-park-returns`, `crt-co-gunnison-clerk-filing`, `crt-co-huerfano-clerk-filing`, `crt-co-pitkin-clerk-filing`, `crt-co-elbert-clerk-filing`, `crt-co-lincoln-clerk-filing`, `crt-co-bent-clerk-filing`, `crt-co-baca-clerk-filing`, `crt-co-cheyenne-clerk-filing`, `crt-co-kiowa-clerk-filing`, `crt-co-rio-blanco-clerk-filing`, `crt-co-saguache-clerk-filing`, `crt-co-conejos-clerk-filing`, `crt-co-costilla-clerk-filing`, `crt-co-mineral-clerk-filing`, `crt-co-custer-clerk-filing`, `crt-co-dolores-clerk-filing`, `crt-co-crowley-clerk-filing`, `crt-co-ouray-clerk-filing`, `crt-co-san-juan-clerk-filing`, `crt-co-hinsdale-clerk-filing`, `crt-co-san-miguel-clerk-filing`, `crt-co-adams-sheriff-summons-service-sheet`, `crt-co-boulder-fed-filing-deadline-cap`, `crt-co-mesa-sheriff-pamphlet-summons`, `crt-co-jefferson-sheriff-summons-service`, `crt-co-otero-sheriff-eviction-not-published`, `crt-co-alamosa-sheriff-not-published`

- appended: "Targeted fix 2026-12-10 (mailing step): the 13-40-112(2) mailing step now says the next business day is the next weekday that isn't a legal holiday, even when the court is closed or closes early (the 2027 Fridays the courts close for a Saturday holiday included), counting Columbus Day and the National Day of Prayer as business days as the cautious course (13-40-112(4); 24-11-101(1)); last_checked and status unchanged."

**N25.** `notes` of 4 row(s) (appended at the end of the field; the edit's `old` is the field's last 90 characters): `crt-co-huerfano-returns`, `crt-co-pitkin-returns`, `crt-co-elbert-returns`, `crt-co-lincoln-returns`

- appended: "Targeted fix 2026-12-10 (mailing step): the 13-40-112(2) mailing step now also says to mail without waiting when the court is closed the weekday after filing for any other reason, and adds the National Day of Prayer (whether it is a legal holiday for the mailing is for the courts, so mail on it), as in crt-co-baca-returns-not-published; last_checked and status unchanged."

**N26.** `notes` of 8 row(s) (appended at the end of the field; the edit's `old` is the field's last 90 characters): `crt-co-bent-returns`, `crt-co-rio-blanco-returns-not-published`, `crt-co-saguache-returns`, `crt-co-yuma-returns-not-published`, `crt-co-conejos-returns`, `crt-co-costilla-returns`, `crt-co-washington-returns`, `crt-co-crowley-returns`

- appended: "Targeted fix 2026-12-10 (mailing step): added the National Day of Prayer to the 13-40-112(2) mailing step (whether it is a legal holiday for the mailing is for the courts, so mail on it), as in crt-co-baca-returns-not-published; last_checked and status unchanged."

**N27.** `notes` of 1 row(s) (appended at the end of the field; the edit's `old` is the field's last 90 characters): `crt-co-gunnison-returns`

- appended: "Targeted fix 2026-12-10 (mailing step): the 13-40-112(2) mailing step now also says to mail without waiting when the court is closed the weekday after filing for any other reason, and covers Columbus Day and the National Day of Prayer (mail by that day), as in crt-co-baca-returns-not-published; last_checked and status unchanged."

**N28.** `notes` of 1 row(s) (appended at the end of the field; the edit's `old` is the field's last 90 characters): `crt-co-prowers-returns`

- appended: "Targeted fix 2026-12-10 (mailing step): the 13-40-112(2) mailing step now also covers the 2027 Friday closures, any other closure on the weekday after filing, Columbus Day and the National Day of Prayer (mail by that day, without waiting for the court to reopen), as in crt-co-baca-returns-not-published; last_checked and status unchanged."

**N29.** `notes` of 7 row(s) (appended at the end of the field; the edit's `old` is the field's last 90 characters): `crt-co-jackson-closures`, `crt-co-ouray-closures`, `crt-co-san-miguel-closures`, `crt-co-san-juan-closures`, `crt-co-custer-closures`, `crt-co-dolores-closures`, `crt-co-hinsdale-closures`

- appended: "Targeted fix 2026-12-10 (mailing step): added that whether the National Day of Prayer is a legal holiday for the 13-40-112(2) mailing is for the courts and that Columbus Day isn't on 24-11-101(1)'s list, so when either is the next weekday the landlord mails that day, as in crt-co-cheyenne-closures; last_checked and status unchanged."

**N30.** `notes` of 1 row(s) (appended at the end of the field; the edit's `old` is the field's last 90 characters): `crt-co-pueblo-sheriff-faq-procedure`

- appended: "Targeted fix 2026-12-10 (mailing step): the landlord step now says to mail in every case (whether posting will be needed isn't known by the mailing deadline) and gives which days count for the 13-40-112(2) mailing, counting Columbus Day and the National Day of Prayer as business days as the cautious course (13-40-112(4); 24-11-101(1)); last_checked and status unchanged."
