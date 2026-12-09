# Independent check, round 3 (last): Hinsdale County Court and its Small Claims Division (2026-12-09)

Checked: `legal-tracker/research/staging/court-hinsdale.csv` (9 rows, rounds 1 and 2 applied; SHA-256 1082184a7b8e7227...) and `~/court-corpus-build/CO/courts/hinsdale/CONTACTS-PROPOSED.csv` (6 contacts; 3d6221e6e9b226b4...). I hadn't drafted or checked these rows before. I didn't use Chrome and fetched nothing. I built my own calendar model and quote checker in `/tmp/claude-1000/s/247620952700/scratchpad/hinsdale-r3/tools/` before reading round 2's report. I never opened `hinsdale/calc/` or any earlier round's scratch folder.

**Counts:** 9 rows checked: 8 OK, 1 MINOR, 0 SERIOUS. 6 contacts checked: 5 OK, 1 MINOR. 3 findings, all minor (round 2's three leads, decided). This round isn't clean, but nothing serious was found, and no stated date, count or course changes.

| Row | Result |
|---|---|
| crt-co-hinsdale-clerk-filing | OK |
| crt-co-hinsdale-closures | OK |
| crt-co-hinsdale-returns-not-published | MINOR (findings 1, 2) |
| crt-co-hinsdale-remote | OK |
| crt-co-hinsdale-self-help | OK |
| crt-co-hinsdale-mediation-not-published | OK |
| crt-co-hinsdale-sheriff-service-not-published | OK |
| crt-co-hinsdale-sheriff-writ-not-published | OK |
| crt-co-hinsdale-sc-not-published | OK |
| Contacts: county court clerk | MINOR (finding 3) |
| Contacts: self_help, courthouse, small claims clerk, district clerk, district courthouse | OK |

## Findings

1. **MINOR (clarity), returns-not-published (`rule`): the Day of Prayer clause's "next day the court is open at that time" (round 2's lead).**
   - **Problem:** the clause covers a return or hearing set on the first Thursday in May that isn't heard that day. Hinsdale's only posted hours are third Fridays, 8:30 a.m. to 1:30 p.m. On the stricter reading, a set time after 1:30 p.m. matches no day "the court is open at that time". On the other reading the phrase matches the Friday. The pointer to the closures row's step does settle the days. Even so, the phrase itself gives a different test from the step it points to. The step uses the next weekday that isn't a legal holiday or posted closure, then the next open third Friday, both at the set time and whatever the hours.
   - **Fix:** say only what the step gives. My model of the closures step covers this case with C taken as the first Thursday in May, on both readings, and finds 0 misses.
   - Old: `also at the same time on the next day the court is open at that time, as the continuance step in crt-co-hinsdale-closures applies it;`
   - New: `also at the same time on the days the continuance step in crt-co-hinsdale-closures gives;`
2. **MINOR, returns-not-published (`citation`, `notes`): 36 U.S.C. 119 is named in the rule but not cited or quoted (round 2's lead).**
   - **Problem:** the rule says the first Thursday in May is "the National Day of Prayer that 36 U.S.C. 119 has the President proclaim each year". The citation lists only Colorado sources. The notes don't carry the rule 80 quote of 119 that the VERIFIED Ouray rows' notes carry: the Day of Prayer targeted-fix line wasn't brought over. So nothing in the row supports that claim.
   - **Source check:** the claim matches `~/court-corpus-build/US/uscode-36-119/govinfo-sec119.htm`: "The President shall issue each year a proclamation designating the first Thursday in May as a National Day of Prayer".
   - Old (citation): `24-11-101(1)-(2); C.R.C.P.`
   - New: `24-11-101(1)-(2); 36 U.S.C. 119; C.R.C.P.`
   - **Notes line,** inserted before `Drafted 2026-12-08; no independent check yet.` (still once): `Round 3 check (check-hinsdale-2026-12-08-r3.md): the National Day of Prayer clause points to the days the closures row's continuance step gives (the next weekday that isn't a legal holiday or posted closure, then the next open third Friday, at the set time) instead of 'the next day the court is open at that time', which for a set time after 1:30 p.m. matches no posted hours on the stricter reading; 36 U.S.C. 119 ('The President shall issue each year a proclamation designating the first Thursday in May as a National Day of Prayer'), read in court-corpus-build/US/uscode-36-119/govinfo-sec119.htm, is added to the citation, since the rule names it.`
   - **Not changed:** the closures and small claims rows name the Day of Prayer only through `co-rule-306-a-time-computation`, without the U.S. Code, so they need no change. The same gap in the merged Ouray row (and possibly other merged rows) is a lead for a notes or citation tidy-up. It isn't a Hinsdale fix.
3. **MINOR, county court clerk contact (`source_url`, `source_file`) (round 2's lead).**
   - **Problem:** the contact's `how_to_file` quotes the statewide E-Filing for Non-Attorneys page ("can take up to 2 business days"), but its source fields list only the four Hinsdale pages. The saved original is `courts/douglas/e-filing-non-attorneys.html`, which contains the line; Eagle's `txt/` copy has no HTML of its own. The VERIFIED Douglas clerk contact already lists this URL and file.
   - **Fix:** append to `source_url` ` ; https://www.coloradojudicial.gov/e-filing-non-attorneys`, and to `source_file` ` ; courts/douglas/e-filing-non-attorneys.html`.
   - **Not changed:** the "AO 97-2" fax pointer has no source either, as in Ouray's. It points to a VERIFIED district row, so I left it.

## The points the brief named

- **Continuance step (closures):** right on both readings, with both views of the first Thursday in May, Columbus Day as an open Monday, and "the next such weekday" fallback.
  - **Test:** I took every weekday from December 7, 2026 through 2030 as the closed day. I ran three scenarios: no further closure; the course's weekday also closed; the next open third Friday also closed (and both). Each scenario ran on reading A and reading B, with the Day of Prayer as a legal holiday and as an ordinary day. That makes 16,800 cases.
  - **Statute model:** 24-11-101(2) for a legal holiday (next day; past a Sunday to the next business day; a Saturday or closed office then goes on under 24-11-110), and 24-11-110 for closures.
  - **Result:** 0 misses, and no statutory day falls before the course's first day.
  - **Examples, all matching:** January 18, 2027 → January 19, then February 19. June 18, 2027 → June 21, then July 16. November 25, 2027 → November 26, then December 17. Wednesday, May 5, 2027 → May 6 and May 7, then May 21. Friday, October 8, 2027 → Monday, October 11 (Columbus Day), then October 15.
  - Columbus Day is rightly not a holiday for 24-11-110 or 101(2): 24-11-101(1) now names Cabrini Day, the first Monday in October, which the Branch closes (October 4, 2027).
- **Rule 306(a)'s carry:**
  - On the first reading, the carry goes to the next open third Friday: January 20, 2027 → February 19, and June 18, 2027 → July 16.
  - On the other reading there is no carry for an open weekday. A Saturday, Sunday, legal holiday or closure carries to the next weekday that isn't one (June 18 → June 21).
  - Rule 306(a)(1) names Saturday and Sunday, so the row's wording is right. The course relies on neither carry.
- **Forward and count-back dates, all matching my model:**
  - Counter filings: January 20, 2027 → January 15; June 18, 2027 → May 21.
  - Eviction returns: any return 7 to 14 days after an open third Friday → the issue day (48 open issue days, 0 exceptions). January 25, 2027 → January 15 on both readings. May 13, 2027 → May 5 on the other reading.
  - Money appearances: February 19, 2027 → January 15; July 16, 2027 → May 21 on the stricter reading.
  - The other reading's window holds 4 to 6 open weekdays. The latest return leaves 7 days to serve (6 on December 18, 2026 and December 17, 2027). The earliest leaves only the issue day (3 days on the same two).
  - Mailing goes out the Monday after a third-Friday filing, except on six Tuesdays (January 19, 2027; February 22 and June 20, 2028; February 20, 2029; January 22 and February 19, 2030), as the notes list by filing day. The Day of Prayer never changes a mailing day.
  - Small claims, stricter reading: 28 or 35 days, and 56 days for July 16, 2027 (→ May 21).
  - Small claims, other reading: 15 days (43 trials), or 16 days (the four May trials and July 19, 2030). For May 21, 2027 that is May 5.
  - There are 49 third Fridays from December 18, 2026 through 2030. 48 are open; June 18, 2027 is the only one closed.
- **"Having opted in to the case as soon as it was filed":** this is in the closures and clerk rules and the clerk contact. The page's line "It can take up to 2 business days to get access." is in `eagle/txt/e-filing-non-attorneys.txt` and the Douglas HTML. "An Eviction case cannot be started in CCE." makes opting in at filing the earliest possible moment. Right.
- **C.R.C.P. 377:** both quoted sentences are 377(a) and (b) word for word. The row says Rule 377 settles neither reading, which is no wider than its text. It now follows the two readings, and the closures row reads in order: question, two readings, Rule 377, how the course handles them.
- **C.R.C.P. 305.5(e):** the 11:59 p.m. sentence matches. (a)(2), (a)(5), (b) and (c)(2) support reading CCE as the E-System, as the notes say, and Comment [4] is labeled commentary.
- **The Day of Prayer and Columbus Day in the count-back:**
  - Rule 306(a)(2) names Columbus Day and not the Day of Prayer or Juneteenth. Juneteenth is covered as a day "the court is closed".
  - 24-11-101(1) names "any day appointed or recommended by ... the president ... as a day of fasting or prayer", which is why the row treats the Day of Prayer as a holiday only when counting back and attends if something is set on it. Right, and for the courts.
- **"On the day the summons issues where you can" (sheriff service):** consistent with the returns row's course and the closures row's first reading.
- **Closures row as a whole:** long, but followable. Each "for a landlord" step stands as its own clause with its own examples, and every parenthetical has a clear antecedent.
- **Doubts:**
  - Each doubt goes to the courts with a safe course: the two readings, the Day of Prayer, 24-11-101(2) against 24-11-110, the fee-waiver line against 13-40-113.5(1)(b), and the sheriff fee and lien questions.
  - No row sends the landlord to ask the clerk anything. "Please call first" is the court's own line for in-person payment. The remote row's phone numbers are for reconnecting.
- **Other units' facts:** I grepped every `rule` and `citation` for Ouray, Gunnison, San Juan and other units' facts. The only hits are the allowed phrases (Fry and GunnisonClerk@, the Delta collection investigator, the announcement's county list, the legal aid program's "Gunnison and Hinsdale Counties").
- **Statutes read against the rows:** 24-11-101(1)-(2) and 24-11-110 (2026 C.R.S.), 13-40-110(1)(a) (the mediation grounds), C.R.C.P. 504(a)-(c), and the Hinsdale county, location, Judges and Staff, collections, holidays and December announcement pages. All match.

## What I did

- **Read:** `docs/court-research.md`; the log's Ouray sections, the National Day of Prayer fix, and the Hinsdale drafting and rounds 1-2 sections; the round 1 and 2 reports (after my model was built); all 9 rows in full and the 6 contacts.
- **Quote checker** (`tools/qc.py`, `python3 -I`, paths as arguments):
  - **How it reads:** its own regex HTML stripping and `pdftotext -layout`. It folds NFKC, quotes, dashes and whitespace, and tries the line-break hyphen variants.
  - **Searched:** the union of every Hinsdale HTML, PDF and `txt/` file (not `calc/`), Eagle's e-filing text, every `rules/lexis/` file, C.R.S. titles 13, 18, 24, 30 and 38 (2026), and 36 U.S.C. 119. That's 215 files.
  - **Staging:** 181/181 pieces found. Every single-quoted passage of 12 or more characters in a `rule` is in its row's quote.
  - **Planted near misses (`tools/neg.py`), 22, all caught:** 4:30 hours, 371 Henson, a transposed phone, the payments number as 944-2227, Pay-by-Phone 642-8350, a 5:00 p.m. 305.5(e), a 3-day opt-in, 377 "open on business days", Indigenous Peoples Day in 306(a)(2), a "business day" 24-11-110, June 18 as Independence Day, closed days in 13-40-112(4), a Saturday 101(2), Hinsdale in the December 24 list, Mon-Fri 8-4 collections, court "every Friday", a ten-day 112(3), a trimmed 305.5(c)(2), a transposed Courtroom C code, "MacDonald", and transposed legal aid and coordinator numbers.
  - **`fixed.csv`:** 181/181.
- **Calendar model** (`tools/cal.py`, `checks.py`, `cont.py`):
  - **Holidays:** the 24-11-101(1) holidays with (2)'s Sunday rule, Cabrini Day included; Rule 306(a)(2)'s Columbus Day for counts only; the first Thursday in May both ways.
  - **Posted closures:** December 25, 2026, January 1, 2027 and the 2027 list, including Friday, June 18, 2027. No December 24 closure for Hinsdale.
  - **The two readings:** A, only open third Fridays are open, 8:30-1:30; B, every weekday that isn't a holiday or closure.
- **Guards** (in a scratch copy of the tree, with `fixed.csv` as the staging file):
  - `check-court-research.py CO` OK (151 courts, 940 rule rows).
  - `check-court-contacts.py CO` OK, with the 6 fixed contacts appended.
  - Both fixed files round-trip byte for byte (LF), and each old text occurred once in its field.

## Passages edited (for Claude Code's rule 80 reads)

- **`crt-co-hinsdale-returns-not-published` `rule`:** the Day of Prayer clause's continuance pointer (finding 1). Read it against the closures row's continuance step, C.R.S. 24-11-101(2) and 24-11-110.
- **`crt-co-hinsdale-returns-not-published` `citation`:** + 36 U.S.C. 119 (finding 2). Read it in `uscode-36-119/govinfo-sec119.htm`.
- **`crt-co-hinsdale-returns-not-published` `notes`:** the round 3 line (findings 1-2).
- **Contact, Hinsdale County Court clerk, `source_url`/`source_file`:** + the statewide E-Filing for Non-Attorneys page (finding 3). The opt-in line is in `courts/douglas/e-filing-non-attorneys.html`.

## Leads (not findings)

- The merged rows that name 36 U.S.C. 119 in `rule` but not in `citation`: 30 of 31 (only `co-rule-306-a-time-computation` cites it). A one-pass citation tidy-up is possible, and their notes already quote it.
- The merged Ouray clerk contact quotes or relies on the statewide e-filing page without listing it as a source.
- Rounds 1 and 2's leads stand: whether a third Friday's 8:30 a.m.-1:30 p.m. is a "full business day" (the course is safe either way); Friday, November 10, 2028 (no posted closure yet); rechecking the undated hours and the 944-2777/944-2227 difference.

## Fixed copy

- `/tmp/claude-1000/s/247620952700/scratchpad/hinsdale-r3/fixed.csv` (LF, SHA-256 8925c7d040e7b3a0...).
- `/tmp/claude-1000/s/247620952700/scratchpad/hinsdale-r3/fixed-contacts.csv` (SHA-256 723ef4dcf514fd17...).
- Both are written by `tools/apply.py`, which holds every edit's exact old and new text. `last_checked` and `verification_status` are left for Claude Code.
