# Check round 1: targeted fix, district orders and statewide rows, group E (2026-12-14)

Independent check of commit d3aa6ee (decision-log-CO.md, "Targeted fix: district orders and statewide rows, group E (2026-12-14)"): 20 edited VERIFIED rows in court-rules-CO.csv, 2 contacts, and 8 NEW rows in staging/court-group-e.csv. Read whole, myself: the seven fetched files in `statewide/fetch-2026-12-14/` (7th JD AO 2020-05; 11th JD CJD 18-02 and CJO 20-11; 1st JD CJO 2019-17 and the 2020-19 OCR, both checked against page images; CJD 23-02; Rule Change 2025(25)); C.R.S. 13-40-104(1)(d), 13-40-109, 13-40-110(1), 13-40-111(1), 13-40-113 (whole), 13-40-113.5(1), 13-22-311, 13-32-104(1), 18-12-105.3, 18-12-114.5, 18-12-214(3.5), 38-12-1502 (2026 C.R.S., last match of each heading); C.R.C.P. 305 and 3.1 (rules/lexis/); CJD 05-03 as amended effective November 1, 2026 (VI.D and Appendix A whole, and Appendix B's start); CJD 06-01 (whole); JDF 101 item 17; `forms/list-fees.html`; 5th JD 2026-13; `courts/routt/txt/routt-county.txt`; the Chaffee listing pages, `cjo-20-03.pdf`, `cjo-22-02.pdf`, `cjo-18-05.pdf`; Archuleta `media-118.ocr.txt`; 12th JD AO 2021-01; the Mineral and Rio Grande Judges and Staff and virtual courtrooms pages; Montrose `cjo-index.tsv` and `media-12028.txt`; Prowers `faqs-tenants-2021`; the Broomfield search-redo files (County Court - Civil page, money advisement, January 12, 2021 order, media/7297). No web, no browser.

**Result: 0 serious, 9 minor.** Every new row can merge VERIFIED once its fixes below are applied (and read under rule 80); `crt-co-11jd-cjd-20-11-conduct` needs no fix.

## What was checked and held up

- **Fields and diff.** My own csv compare of d3aa6ee^ and d3aa6ee: court-rules-CO.csv changed only rule (15), quote (14), citation (14) and notes (20) in 20 rows; court-contacts-CO.csv only notes in 2 contacts (both appends). Same ids and order (1,003 rows; 428 contacts). A word-level diff of every changed rule and citation shows only the passages the log lists under "Rule-text changes". Staging file: header matches, LF, 8 rows.
- **Quotes.** `python3 -I fix-group-e-qcheck.py` on the rules file plus the staged rows: 28 rows, 375 pieces, 0 missing; its 31 negatives caught. My own 14 planted near misses (a day of the week, a bridge number, "may"/"shall", "allowed"/"not allowed", "clerk"/"attorney", ten/fourteen days, dates, $25 for $35, "may refuse" for "shall not refuse", "CJO 2019-15"), across 12 rows: 14 caught. The 3 single-quoted phrases not in their quotes are older text, as the log says. The tool searches the union of all common sources, so I read the new rows' main pieces against their own files by hand; see findings 6, 7 and 8 for pieces that are missing or come from the OCR rather than the document.
- **Pointers.** Every row id named in the 28 rows exists in the rules file or the staging file. VERIFIED rows pointing to staged ids: `crt-co-11jd-which-orders-govern` (to the 18-02 and 20-11 rows), `crt-co-14jd-which-orders-govern` (rule and notes, to the Routt row) and `crt-co-1jd-transcripts-no-audio` (notes, to the 2020-19 row). No other row points to a staged id. These hold only if the staged rows merge; all 8 can, after the fixes.
- **Weapons row's statute measurement.** Exact against the 2026 text: 105.3(1)(c) "A courthouse or any other building or portion of a building used for court proceedings", with "including their adjacent parking areas" in (1)'s lead-in; (2)(a) peace officers and (2)(e) a permit holder carrying a concealed handgun only in the adjacent parking area; (3) class 1 misdemeanor; (5) secure storage in a vehicle; 214(3.5)(b) "In a government building in violation of section 18-12-105.3"; 114.5(1) locked containers in an unattended vehicle. The row's "fits the statute and goes further" and "doesn't reach the parking areas" are right. Only the quote is short (finding 6). The OCR matches the page images of the order (paragraphs 1 to 5 read against page 2).
- **Routt and 13-40-113(4)(a).** "No sooner than seven days, but not more than ten days, after the answer is filed, unless the defendant requests a waiver ...; except that a court may extend beyond ten days if either party demonstrates good cause ..., if the court otherwise finds justification ..., or if a party participating remotely ... was disconnected", and (4)(a) doesn't apply to a substantial-violation or 38-12-203(1)(f) petition. The rule's statement ("with the statute's other exceptions") is right; the course's flat "7 to 10 days" isn't (finding 3). 13-40-111(1)'s 7 to 14 days, 113(1)(a)'s answer at or before the appearance day, and 113.5(1)'s county-court-only remote choice are right. The page quotes are exact (the page's "Setting" is the page's).
- **Mediation affidavit (item 25).** 13-40-110(1)(b): "A residential tenant may voluntarily waive the tenant's right to mandatory mediation, but a waiver must not be in any lease agreement or other agreement between the complainant and residential tenant pursuant to section 38-12-801"; (1)(c): scheduled "no later than fourteen calendar days after the landlord requests the mediation". The row states both accurately. JDF 101 item 17 (R: November 22, 2024) has "Yes, but it was unsuccessful" and four "No, because" boxes (doesn't qualify; didn't say; non-profit; five or fewer units), and no waiver box, and its "In other words" text is (1)(a)(I)-(III). So "for the courts" is right for a filing on a later waiver. See finding 4 for one gap in the course.
- **FAQs row.** Every date and phrase is the sheet's (CDC order August 3 to October 3, 2021; "evictions can begin only after October 3, 2021"; late fees October 15, 2020 through April 27, 2021; the April 20 to September 5, 2021 30-day notice; "unless the Governor extends this rule"; "FAQs 8-9-2021"). "Each of those periods ended in 2021" is right. The 30-day course is `crt-co-cares-adopted-state`'s course in its words, and 38-12-1502(1) is quoted whole. See finding 5 for the ten-day sentence.
- **7th JD 2020-05.** The order reads "closure to the public of the Court locations of the 7th Judicial District is hereby authorized commencing Wednesday, March 25, 2020, until this order is rescinded", with essential functions continuing. 2022-02 supersedes only 2021-13 and 2021-17. The row doesn't claim the courts are closed or that the order was rescinded. The added course step (check the county page's hours and closures) is safe.
- **Item 12 (22nd JD, 305(e)).** The sentence is quoted whole and exactly. The row uses the same words as the VERIFIED `crt-co-14jd-cjo-2025-02-filings`.
- **Item 13 (5th JD 2026-13).** All five county-court reassignments match the order: Eagle's Causey and Balten for each other, then Floyd if unavailable; Gregory to Jones (Summit); Jones to Gregory (Clear Creek); Lake's "Floyed" recusals alternating between Causey and Balten; the Chief Judge's final determination. The header says February 1, 2026 and the last page says September 15, 2026, as the notes say.
- **Item 15 (11th JD hub).** 18-02 (media/15592), 20-11 (media/15583), 18-05 (media/17476, "Amended Effective April 29, 2025" on the order itself), 20-03 Ninth Amended (media/5089; "effective June 19" in its paragraph 14; tagged Chaffee only), 22-02 ("This C.J.D. supersedes C.J.D. 21-01 and C.J.D. 20-03 (9th amended)"; done January 7, 2022; listed as amended February 11, 2022; all four counties), and 10-02 (Chaffee and Custer): all as the listing and files show.
- **Item 16 (6th JD and La Plata).** The 2016-9 OCR says "Parties who are not represented by an attorney shall continue to file documents in the traditional paper format", with scanned paper "will not be retained by the Clerk's office and will be shredded"; it is captioned "La Plata, Archuleta and San Juan Counties". The quotes are exact. The two added course steps are safe either way.
- **Item 19 (self-help numbers).** 719-336-8928 is only in the Prowers folder's 2024 and 2023 contact lists (and in the unit drafts). The three rows give it only as that list's number, and each course uses 719-336-8929, which the Judges and Staff pages carry.
- **Item 23 (12th JD).** AO 2021-01, paragraph 6: "The services listed below will continue to operate on an in-person basis, however, they are encouraged to conduct as much business remotely as possible", with "d. Any Court Ordered Mediation". The narrowing to "sets up or requires mediation" is right. Contacts: both Judges and Staff pages list "District Court Judge Kim Cortez-Rodriguez", all six counties, kimberly.cortez-rodriguez@judicial.state.co.us, 719-589-4996. Neither virtual courtrooms page names her.
- **New rows, other points.** Rule Change 2025(25) (clean text) matches `co-rule-3-1-4-district-fed`, and the Lexis 3.1 history ("amended and adopted December 11, 2025, effective March 16, 2026") supports the effective date. The 20-11 row is exact, including its Custer footnote reading. 2020-19's description of the order matches the page images. Broomfield's page links "Mandatory Mediation Order: Civil Monetary Cases, issued on January 25, 2021" to media/7297, and the saved 7297 is the 17th JD's May 29, 2020 order "for all Adams County Court civil monetary cases". 13-22-311(1)-(4) is stated accurately ("and" in the compelling-reasons example is kept as both conditions).

## Findings

### 1. Minor: the La Plata CD charges are left "for the courts" though the statewide fee list prices the CD

`crt-co-6jd-ao-2005-8-recordings`'s new passage ends "So the form's $10.00 search fee and $35.00 a hearing aren't rates the directive prescribes, and whether the district may charge them is for the courts." The first half is right: Appendix A, read whole, sets transcript rates and a $35 transcript replacement copy, and no audio rate. But the saved statewide List of Fees (`forms/list-fees.html`, https://www.coloradojudicial.gov/self-help/list-fees) lists "Tape or CD Transcript Duplication (per duplication) $35" under "Judicial Department Fiscal Rules", and "Search/Retrieval Fee Varies CJD 06-01 III". So the $35.00 a hearing matches a published statewide fee, and the text settles that part. CJD 06-01 III allows a retrieval fee at actual cost for a case file stored off-site (a), a name search fee "of up to $5.00", waived for litigants and counsel of record when the file is on-site (b), and research and redaction at $30.00 an hour after the first free hour (c). A flat $10.00 search fee is none of those amounts. The course doesn't use the CD, so nothing changes for the landlord.

Fix text. In the rule, replace "So the form's $10.00 search fee and $35.00 a hearing aren't rates the directive prescribes, and whether the district may charge them is for the courts." with:

> The Judicial Branch's statewide List of Fees lists 'Tape or CD Transcript Duplication (per duplication)' at $35 under the Judicial Department Fiscal Rules, which the form's $35.00 a hearing matches, and a 'Search/Retrieval Fee' that 'Varies' under CJD 06-01 III, which allows a fee for retrieving a case file stored off-site at actual cost, a name search fee of up to $5.00 (waived for litigants and counsel of record when the case file is on-site) and research at $30.00 an hour after the first hour; the form's flat $10.00 search fee isn't one of those amounts, and whether it is charged today isn't published.

Quote: append from `forms/list-fees.html` "Tape or CD Transcript Duplication (per duplication) $35 Judicial Department Fiscal Rules Search/Retrieval Fee Varies CJD 06-01 III", and from `rules/cjd/CJD_06-01_eff_2022-07-01.pdf` III(a) and (b) (whole) and (c)'s first sentence. Citation: append "Judicial Branch List of Fees; Chief Justice Directive 06-01 (amended effective July 1, 2022) III(a)-(c)". The qcheck needs `forms/list-fees.html` (already in its COMMON list) and `rules/cjd/*.pdf` (already there).

### 2. Minor: the 18-02 row leaves out the directive's opening ban on all photography and recording

The directive's opening paragraph says: "Prohibited uses include all photography and videography including sound recordings, broadcast sound, and the broadcast of still or moving images." Section I then says "Audio and video recording is allowed if it does not cause a disruption of court proceedings" in hallways. The row states only section I, so it reads as allowing hallway recording without qualification, which is narrower than the source. With the opening sentence stated, the course's "not to record" (question 9) rests on the directive itself rather than going past it.

Fix text. In `crt-co-11jd-cjd-18-02-devices`, after "strictly controls electronic devices in the court facilities;" insert " its opening paragraph says 'Prohibited uses include all photography and videography including sound recordings, broadcast sound, and the broadcast of still or moving images';". In the course, replace "and in hallways, since recording is allowed only if it doesn't disrupt court proceedings and whether it does is the court's call, the cautious course is not to record the tenant or witnesses." with "and in hallways, since the directive's opening paragraph prohibits all photography and recording while its hallway section allows recording that doesn't disrupt court proceedings, the cautious course is not to record the tenant or witnesses." Quote: insert the opening sentence after "is strictly controlled within court facilities." (the piece reads "Prohibited uses include all photography and videography including sound recordings, broadcast sound, and the broadcast of still or moving images.").

### 3. Minor: the Routt course's "7 to 10 days" and "one date ready"

`crt-co-14jd-routt-district-settings` has two problems in its course.

- **"Be ready 7 to 10 days after the answer."** This drops what the rule keeps. The window yields to a tenant's waiver and to good-cause or court-found extensions, and it doesn't apply at all to a substantial-violation petition (13-40-113(4)(a)), where the court may set the hearing sooner.
- **"With one date ready, since several dates aren't circulated."** This reads more into the page than it says. "We cannot provide multiple dates for circulation" says only that the court won't send several dates around afterward. It doesn't ask a party to bring one date.

On question 6: reading "Someone from each office" as someone for each side is a fair inference, and the notes say it is an inference.

Fix text, in the course:
- Replace "and be ready 7 to 10 days after the answer;" with "and be ready on the date it sets, which is usually 7 to 10 days after the answer (sooner is possible in a substantial-violation case, later if the tenant waives the window or the court extends it);".
- Replace "yourself, with one date ready, since several dates aren't circulated;" with "yourself, with your calendar at hand, since the court won't send several dates around afterward;".

### 4. Minor: the mediation course has no step if the tenant who offered to waive then doesn't take part

`crt-co-mediation-affidavit`'s course has the landlord request mediation and "take part before filing even if the tenant offers to waive it", then "complete the affidavit truthfully, stating the ground that fits". If that tenant then doesn't attend, no JDF 101 box fits. "Yes, but it was unsuccessful" rests on (1)(a)(I)'s "the complainant and residential tenant participated in mandatory mediation and the mediation was unsuccessful", and no "No, because" box names a waiver or a no-show. The course leaves the landlord with nothing true to check.

Fix text: replace "and complete the affidavit truthfully, stating the ground that fits." with "and complete the affidavit truthfully, stating the ground that fits; if the tenant then doesn't take part in the mediation, keep the Office of Dispute Resolution's records and talk to an attorney before filing, since no box on the form describes that."

On question 5: "for the courts" is right, and mediating anyway is the safe course.

### 5. Minor: the FAQs row states today's demand as ten days for every residential tenant

`crt-co-form-faqs-tenants-2021` says "Today, for unpaid rent a residential tenant gets a written demand of ten days, which the lease may not waive". 13-40-104(1)(d), quoted in the row, keeps "for a nonresidential agreement or an employer-provided housing agreement, three days' notice ..., and for an exempt residential agreement, five days' notice". The row drops the residential exceptions. The course ("serve the ten-day demand") is safe, since it gives more notice than the shorter periods.

Fix text: replace "Today, for unpaid rent a residential tenant gets a written demand of ten days, which the lease may not waive" with "Today, for unpaid rent the written demand is ten days for a residential tenancy (five days under an exempt residential agreement, three under an employer-provided housing agreement), which the lease may not waive". No quote change is needed: the piece is already in the quote.

On question 8: yes to both, the CARES wait in `crt-co-cares-adopted-state`'s words and the late fee period reported only as the sheet's.

### 6. Minor: the weapons row's quote lacks 214(3.5)(b)

`crt-co-1jd-cjo-2019-17-weapons` states and cites 18-12-214(3.5)(b), but its quote ends at (3.5)'s lead-in, "A permit issued pursuant to this part 2 does not authorize a person to carry a concealed handgun:". The notes say the statute pieces are those of `crt-co-22jd-ao-2018-03-weapons`, whose quote goes on to "[...] In a government building in violation of section 18-12-105.3;". The rule's 114.5 sentence points to the 22nd JD row, which carries 114.5, so that part is fine.

Fix text: in the quote, after "does not authorize a person to carry a concealed handgun:" append " [...] In a government building in violation of section 18-12-105.3;".

### 7. Minor: the 2020-19 row quotes an OCR misreading, and its notes misdescribe two runs

The page image of the order's page 4 reads "(including but not limited to CJO 2019-14)" and is signed "Jeffrey R. Pilkington, Chief Judge" (legible under the signature). The quote's last order piece carries the OCR's "CO 2019-14", which isn't the document's text. On page 3, the image itself reads "C.R.S. §§ 18-9-111 and 19-9-117" in paragraph (f). That is the order's own reading, not an OCR error as the notes suggest.

Fix text (question 11):
- Quote: replace "This Order rescinds and replaces all previous CJOs in the First Judicial District addressing electronic devices in the Court Facilities (including but not limited to CO 2019-14)." with "This Order rescinds and replaces all previous CJOs in the First Judicial District addressing electronic devices in the Court Facilities".
- Notes: replace "The OCR reads the rescinded order as 'CO 2019-14' (the row says 2019-14) and paragraph (f)'s second statute as '19-9-117' (the enforcement paragraph reads 18-9-111 and 18-9-117; (f)'s statute sentence isn't quoted); the signature line is cut off ('ngton, Chief Judge'), so the chief judge isn't named." with "The page image reads '(including but not limited to CJO 2019-14)', which the OCR renders 'CO 2019-14', so that run isn't quoted; paragraph (f) itself reads 'C.R.S. §§ 18-9-111 and 19-9-117' (the enforcement paragraph reads 18-9-111 and 18-9-117; (f)'s statute sentence isn't quoted); the order is signed by Jeffrey R. Pilkington, Chief Judge, legible in the page image (the OCR cuts it to 'ngton')."

The rest of the quote matches the page images of pages 2 to 4.

### 8. Minor: the Broomfield quote lacks 13-22-311(1)'s exceptions that the rule states

`crt-co-broomfield-money-returns` states the abuse exception, the five-day motion with compelling reasons, and the parties' choice of mediator, but its quote breaks off at "except that the court shall not refer the case to mediation services or dispute resolution [...]". The statute's page break falls there, and the piece copied from the Routt row stops at it.

Fix text: in the quote, replace "except that the court shall not refer the case to mediation services or dispute resolution [...] Upon completion" with "except that the court shall not refer the case to mediation services or dispute resolution [...] programs where one of the parties claims that the party has been the victim of physical or psychological abuse by the other party, at any time and regardless of prior participation, and states that the party is thereby unwilling to enter into mediation services or dispute resolution programs. In addition, the court may exempt from referral any case in which a party files with the court, within five days of a referral order, a motion objecting to mediation and demonstrating compelling reasons why mediation should not be ordered. Compelling reasons may include, but are not limited to, that the costs of mediation would be higher than the requested relief and previous attempts to resolve the issues were not successful. Parties referred to mediation services or dispute resolution programs may select said services or programs from mediators or mediation organizations or from the office of dispute resolution. [...] Upon completion".

Optionally, in the rule, after "unwilling to mediate" add ", at any time and regardless of earlier participation". This isn't required: the course doesn't turn on it.

### 9. Minor: the district rule row's course narrows Rule 4(c)(2)'s substitute forms

`co-rule-3-1-4-district-fed`'s rule text says other forms must meet "all the requirements of C.R.S. 13-40-110, 13-40-111 and any other applicable statutes". Its course says "with the completed JDF 101 (or a complaint meeting 13-40-110) and blank JDF 103 and JDF 108". That is narrower than the rule, and it doesn't extend the substitute-form allowance to the answer and request forms.

Fix text: replace "with the completed JDF 101 (or a complaint meeting 13-40-110) and blank JDF 103 and JDF 108;" with "with the completed JDF 101 and blank JDF 103 and JDF 108 (or other forms that meet every requirement of 13-40-110, 13-40-111 and the other applicable statutes);".

On question 10: keep the row. 13-40-109 lets a landlord file in district court, and the Routt row needs the district rule. Leaving Rule 4(c)(1), the general contents, as a reference is right, since the order doesn't change it.

## Answers to the questions for the checker

1. Yes. 305(e)'s sentence is quoted exactly, and "so far as ... solely for its form ... the rule controls" is fair. The examples on each side of the line are drawn right. Unsigned papers and missing certificates are left on neither side, which is cautious and matches the VERIFIED 14th JD row.
2. It doesn't overstate. 2016-9 is captioned for all three counties but listed only for Archuleta, so "whether it governs La Plata filings is for the courts" fits. The course meets it either way and the added steps are safe.
3. Yes. Appendix A, read whole, has transcript rates and the $35 transcript replacement copy, and no audio-copy rate. But the statewide List of Fees prices a CD duplication at $35 (Fiscal Rules) and a search/retrieval fee under CJD 06-01 III, so "for the courts" shouldn't cover the $35 (finding 1).
4. Handled safely. There is no claim the courts are closed or that the order was rescinded, and the added course step is safe. Reading 2020-11 (COVID-19 Transition Plan), 2020-20 (Administrative Order Updates Regarding COVID-19) and 2020-24 would be the way to settle rescission, a FETCH lead. The row doesn't need them, since its course doesn't rely on 2020-05.
5. Yes, "for the courts" is right (JDF 101 item 17 has no waiver box, and no (1)(a) ground names one), and mediating anyway is right. One step is missing for a tenant who then doesn't take part (finding 4).
6. "Each side" is a fair, labelled inference. Limiting the course to "if a matter in the case is to be set" is faithful. The course's "one date ready" and flat "7 to 10 days" need fixing (finding 3).
7. Yes. media/7297 is the 17th JD's May 29, 2020 Adams County Court order, so paragraph 9 of the January 12, 2021 order is Broomfield's published mediation term. Attending the return date meets both the advisement and the order. The quote needs 13-22-311(1)'s middle (finding 8).
8. Yes to both. The ten-day sentence needs its exceptions (finding 5).
9. With only section I stated, the course went past the text. The directive's opening paragraph prohibits all photography and recording, so stating it grounds the cautious course in the directive (finding 2).
10. Keep it. Leaving Rule 4(c)(1) as a reference is right. The course's substitute-form step needs widening (finding 9).
11. The 2019-17 quotes match the page images. In 2020-19, "CO 2019-14" is an OCR misreading (the image says "CJO"), "19-9-117" in (f) is the order's own text, and the signer is legible (finding 7).

## Merge status of the new rows

| Row | After fixes |
|---|---|
| `co-rule-3-1-4-district-fed` | VERIFIED (finding 9) |
| `crt-co-form-faqs-tenants-2021` | VERIFIED (finding 5) |
| `crt-co-1jd-cjo-2019-17-weapons` | VERIFIED (finding 6) |
| `crt-co-1jd-cjo-2020-19-devices` | VERIFIED (finding 7) |
| `crt-co-11jd-cjd-18-02-devices` | VERIFIED (finding 2) |
| `crt-co-11jd-cjd-20-11-conduct` | VERIFIED as is |
| `crt-co-14jd-routt-district-settings` | VERIFIED (finding 3) |
| `crt-co-broomfield-money-returns` | VERIFIED (finding 8) |

The three VERIFIED hub rows' pointers to staged ids stay correct once all 8 merge.
