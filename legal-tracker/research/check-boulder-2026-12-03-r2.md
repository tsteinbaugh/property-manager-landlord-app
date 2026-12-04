# Independent check, round 2: Boulder County Court (Boulder and Longmont), Small Claims Division, 20th JD, Boulder County Sheriff

Staging file: `legal-tracker/research/staging/court-boulder.csv` (20 rows). I checked it on 2026-12-03 from disk only, with no fetches, and did not edit the CSV.

**Counts: 20 checked. OK 18, MINOR 2, SERIOUS 0.**

MINOR: `crt-co-boulder-fed-suppressed-records-access`, `crt-co-20jd-ao-03-105-weather`. Both are rows round 1 called OK.

What I did:
- **Quotes.** I split each quote on `[...]`, applied NFKC, folded curly quotes and dashes, and collapsed whitespace. I then searched each piece in `courts/boulder/txt/` and `ocr/`, `courts/douglas/txt/` (the E-Filing for Non-Attorneys page), `rules/lexis/` and C.R.S. 2026 titles 13, 24 and 30. Every piece was found. The one my script missed, in `crt-co-boulder-self-help`'s RECORDS/TRANSCRIPTS piece, is on `boulder-county.txt` lines 177-182, split across lines.
- **Page images at 100 dpi.** I compared quotes and paraphrases with the images of:
  - AO 20-108 (amended January 16, 2026), pp. 1-3 and 5-7: paras. 1-7, the "replaces ... 10/03/25" line, the mediation sheet's program areas, and the handout's "within the next week", "48 hours to move out", "automatically issue, upon landlord's request", and the Writ, Stay and Set the Case for Trial definitions;
  - AO 10-101, pp. 1-2: A.2-A.7, including A.7's "shall make a follow up with a telephone call";
  - AO 03-106, pp. 1-3: paras. 1, 2, 6, 7 and 13.
  - AO 21-116 secs. C, D and E were checked in the OCR text.
  - Everything quoted matches.
- **Higher law read in full** (official C.R.S. 2026):
  - 13-40-104(4)(a); 110.5 (all subsections); 111(1); 112; 113; 113.5; 115; 118; 120; 122(1)-(2.5).
  - 13-6-403(1); 410; 411; 411.5; 13-32-101(1)(c)(IV) in both versions, (9), (10); 13-1-505(1).
  - 30-1-104(1)(a.5), (h.5), (gg), (1.5), (2); 30-1-105.5; 30-1-109; 24-11-110.
  - C.R.C.P. 304(c), 306(a), 504, 507, 512 and 515.
- **Related ids.** Every `crt-`, `co-` and `edu-` id in the rules and notes exists in `court-rules-CO.csv`, the staging file or `lease-clauses.csv`.

## Round 1's six fixes

All six are applied as written. Each is accurate against its source and grammatical, adds no new error, and has its note updated.
- **clerk-filing:** "must follow up by phone" matches A.7's "shall" (image p. 2). The landlord line names only the Boulder clerk's office and the P.O. box. The note now says the Longmont page lists only its hours; the page lists hours, phone, fax and an after-hours doorbell for protection orders, and no money or small claims filing.
- **filing-deadline-cap:** the in-person 4:00 p.m. deadline, and the 5:00 p.m. e-filing deadline through an attorney, match para. 2 and the "cannot be started in CCE" note. The row reads "ten days prior" as the Wednesday nine days before the return. That reading is confirmed by 13-40-111(1): the summons issues on filing and the return must be 7 to 14 days later, so a Wednesday sixteen days before the return would be too early.
- **answer-trial:** 113(4)(a)'s "is a result of ... provided that the court has been made aware" is now stated in full.
- **sc-service-mediation:** the 7-day answer deadline is now called a conflict. That size is right: C.R.C.P. 507 lets a response be filed "on or before the trial date", and 515(a) and (b) enter a default only on a date set for trial. "The rest are differences" is right too.
- **which-orders-govern:** now "links no local rules", which matches the note.
- **20-113-audio:** "the court must affirm the judgment with costs" matches 13-40-118's "shall affirm". The deposit on filing ("the appeal is not perfected") and 120's application to district court appeals are right.

---

## MINOR

### crt-co-boulder-fed-suppressed-records-access: MINOR (the "only" leaves out 110.5(5) and (6))

C.R.S. 13-40-110.5(5):
> In addition to the persons described in subsection (1) of this section, a court shall allow a person to access a suppressed court record if the person affirms to the court, in writing or electronically, that: (a) The person is an attorney, other than a party's attorney described in subsection (1) of this section, or is acting on behalf of the attorney; (b) A party included in the court record has given written or verbal permission for the person to access the suppressed court record; (c) The person is only accessing the record for the purpose of: (I) Providing legal advice to, or evaluating whether to enter an appearance on behalf of, the party who gave permission for the person to access the record; or (II) Evaluating whether the matter is suitable for mediation or in preparation for a mediation between the parties included in the court record; and (d) The person is not accessing the record for commercial purposes

110.5(6) adds a person acting for the attorney general. The row says the record is "open only to" the (1) list, citing only (1)-(2). The statewide row `crt-co-record-suppression` states (5) and (6).

Replace:
"open only to judges, court staff, the parties and their attorneys, authorized judicial department staff and 'a person with a valid court order authorizing access' (13-40-110.5(1)-(2); crt-co-record-suppression);"

with:
"open only to judges, court staff, the parties and their attorneys, authorized judicial department staff and 'a person with a valid court order authorizing access', and, on a written or electronic affirmation, to another attorney (or someone acting for one) who has a party's permission and is advising that party, deciding whether to appear for them or evaluating or preparing for mediation, and to someone acting for the attorney general (13-40-110.5(1)-(2), (5)-(6); crt-co-record-suppression);"

Change the citation "C.R.S. 13-40-110.5(1)-(3)" to "C.R.S. 13-40-110.5(1)-(3), (5)-(6)".

### crt-co-20jd-ao-03-105-weather: MINOR (C.R.C.P. 306(a)'s backward count dropped)

C.R.C.P. 306(a)(1):
> The last day of the period so computed shall be included, unless it is a Saturday, a Sunday, or a legal holiday, in which event the period runs until the end of the next day which is not a Saturday, a Sunday, or a legal holiday. The "next day" is determined by continuing to count forward when the period is measured after an event and backward when measured before an event.

The row says a deadline on a closed day "runs to the next day that isn't one". For a period counted back from an event, such as eviction service at least 7 days before the return (13-40-112(3)), the rule moves the day earlier. A landlord who read the row as giving an extra day there would serve late. The statewide row `co-rule-306-a-time-computation` keeps the backward count.

Replace:
"so a deadline falling on it runs to the next day that isn't one (C.R.C.P. 306(a); co-rule-306-a-time-computation)"

with:
"so a deadline falling on it runs to the next day that isn't one, counting forward for a period after an event and backward (to an earlier day) for one before an event, such as service at least 7 days before a return (C.R.C.P. 306(a); co-rule-306-a-time-computation)"

---

## OK rows

| id | Checked |
|---|---|
| crt-co-boulder-clerk-filing | Round 1's fixes applied. County page, Longmont page, E-Filing note, AO 10-101 (image) and 113.5(1)(b) match |
| crt-co-boulder-fed-filing-deadline-cap | Round 1's fix applied. Paras. 1-3 match the image. 111(1) and 112(1)-(3) are stated correctly, including the victim-survivor rule and next-business-day mailing |
| crt-co-boulder-fed-return-mediation | The Evictions page dates match. Paras. 4 and 7 and the attachment p. 3 program areas match the images. 111(1), (5) and 113(1)(a) are right |
| crt-co-boulder-fed-handout-answer-trial | Round 1's fix applied. 113(1)(a), (1)(b), (4)(a) and (a.5) are stated with their conditions (104(4)(a) documentation read). The conflict is sized right |
| crt-co-boulder-fed-handout-writ-48-hours | Handout pp. 6-7 match the images. 122(1)(a), (a.5) and (b) are stated with both exceptions, and (a.5) correctly has no small-landlord exception. 49 days is cited to 115(3). The landlord line is safe |
| crt-co-boulder-fed-remote | Para. 5 (image), 21-116 sec. E and the Virtual Courtrooms page match. 113.5(1)(a) and (2) are right. The conflict is limited to residential evictions in county court |
| crt-co-boulder-civil-returns | The county page and AO 05-102 match. 355(a), 13-32-101(9) and (10), and 13-1-505 are right. The 2:00 vs 1:30 difference is noted |
| crt-co-boulder-civil-adr | AO 05-102's paraphrase matches: 63 days, $50, 35 days, 7 days, 48 hours, 21 days and the review date |
| crt-co-boulder-self-help | The county page, the Boulder location page ("Walk-In ... 8:00 am-4:00 pm") and the SRL brochure (8-5, "subject to change", "Call before coming", 3 business days) match. So does the clinics sheet (revised 2/17/2021, Landlord/Tenant) |
| crt-co-boulder-sheriff-civil-service | The Civil Section and Balance Dues pages match. 30-1-104(1)(a.5) and (h.5)(I)-(II), 105.5 and 109 are right. 13-40-112 is given with the victim-survivor and next-business-day mailing rules |
| crt-co-boulder-sheriff-writ | The Evictions page matches. (gg) is stated with its $200 cap, the two-hour rule, the accounting and once-per-location transportation. (2) and 122(1)(a.5)-(c), (2) and (2.5) are right. The "for the courts" point is sized right |
| crt-co-boulder-sc-brochure | The panels match. Fees match (1)(c)(IV)(A)-(F) and the 2027 version. There is no equal justice fee in small claims. 13-6-403(1)(a) and 411(1) are right. Venue stays within `co-rule-small-claims-venue-check-before-filing` |
| crt-co-boulder-sc-service-mediation | Round 1's fix applied. The brochure, the sample CMO and the rules (304(c), 504(a)-(c), 507, 512(a)-(b), 515(a)) are stated correctly |
| crt-co-boulder-sc-dated-materials | The JDF 82 R12-13 form list and fees ($45, $45, $25, $20) match `co-form-fees-collection`. The difference is called a difference |
| crt-co-20jd-which-orders-govern | Round 1's fix applied. The "replaces ... 10/03/25" line (image), the county page lines and 20-109's "through June 1, 2021" match |
| crt-co-20jd-ao-03-106-efiling | Images pp. 1-3 match. The conflict with 113.5(1)(b) and (e) is limited to residential evictions in county court |
| crt-co-20jd-ao-20-113-audio | Round 1's fix applied. The 20-113 and 24-103 text matches. The conflict with 13-6-410 is real and limited to small claims appeals. 118 and 120 are stated correctly |
| crt-co-20jd-ao-11-102-exhibits | The order's text matches the paraphrase |
