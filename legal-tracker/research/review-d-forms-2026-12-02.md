# Review D: staging/forms.csv (NEEDS_REVIEW rows), 2026-12-02

Scope: the 18 NEEDS_REVIEW rows in `staging/forms.csv` (the 4 VERIFIED rows, jdf107b-interrogatories, jdf251, jdf252, jdf256, weren't in scope). Read only; no CSV edited.

Sources read: the saved form PDFs in `court-corpus-build/CO/forms/` (JDF 99 B, 99 C, 103, 105, 106 A, 107 B, 108, 205, 206, 1337, as pdftotext text, layout and raw), the mandatory-mediation page and the evictions forms list there; C.R.S. 2026 titles 13 and 38 (13-16-103, 13-40-104, -106, -107, -107.5, -108, -110, -110.5, -111(6), -113, -113.5, -115, -122; 38-12-507(2), 38-12-1301 to -1306); Lexis C.R.C.P. 304 and 316.5 (current through October 12, 2026); CJD 98-01 (`rules/cjd/CJD_98-01_2026-03.pdf`, amended April 2025); 15 U.S.C. 9058 (`federal/usc-15-9058.htm`).

Every quote in all 18 rows matches its form word for word (allowing for whitespace, line breaks and page footers). Every cross-referenced row id exists in staging. No row quotes an older rule-change order instead of the current rule: the 304(b)(2) and 316.5(a) wording in the notes matches the Lexis text.

## Summary

| id | verdict | one line |
|---|---|---|
| crt-co-form-jdf99b-nonrenewal-periods | FIX (Minor) | Quotes, table and exemption gaps are right; the notes don't mention the CARES 30-day notice, which is longer than the form's 21/3/1-day periods |
| crt-co-form-jdf99b-substantial-repeat | FIX (Minor) | Right, but the notes don't say whether the CARES 30 days reaches the 3-day substantial-violation notice (the form offers 30 only for repeat) |
| crt-co-form-jdf99b-99c-service | READY | Matches 13-40-108(1)-(2); the one-attempt gap and 108(2) are handled |
| crt-co-form-jdf99b-99c-required-statements | READY | Matches 13-40-106(1)-(3); (4) is correctly limited to rent demands |
| crt-co-form-jdf99c-grounds-and-proof | READY | Matches 38-12-1303(3)(a)-(f), (5)(b); the conditions the form leaves out are all in the notes |
| crt-co-form-jdf99c-move-out-date | FIX (Minor) | The form's "after the term ends" is stricter than the statute's "at the end of the term"; the notes don't say so |
| crt-co-form-jdf99c-who-is-exempt | READY | Matches 38-12-1302(1); the (b)(II) and master-tenant gaps are noted |
| crt-co-form-jdf103-defenses-checklist | FIX (Minor) | The form asks for a JDF 104 affidavit, but 38-12-507(2)(b) doesn't require one; one quoted sentence is out of order |
| crt-co-form-jdf103-mediation-defense | READY | Matches 13-40-110(1)(a), (d); "six or more units" is the same line as (III)(B) |
| crt-co-form-jdf103-filing-and-service | FIX (Minor) | The note "Trial follows 7 to 10 days" drops 13-40-113(4)(a)'s waiver, good-cause and substantial-violation exceptions |
| crt-co-form-jdf105-remote-48-hours | READY | Matches 13-40-113.5(1)(a); the late-change discretion is noted |
| crt-co-form-jdf106a-terms | FIX (Minor) | The unsaved stipulation-judgment form is JDF 91, "Motion for Entry of Judgment on Stipulation"; the rule doesn't depend on it |
| crt-co-form-jdf106a-suppression-choice | READY | Matches 13-40-110.5(1)-(6) |
| crt-co-form-jdf107b-judgment-order | FIX (Minor) | The note on 13-40-122 runs (1)(a) and (1)(b) together and drops the 30-day exceptions and (a.5) |
| crt-co-form-jdf108-documents-96-hours | READY | Matches 38-12-507(2)(d), 13-40-113(4)(b), C.R.C.P. 304(b)(2) and 316.5(a) (Lexis) |
| crt-co-form-jdf205-motion-to-waive | FIX (Minor) | The rule states the form's fee list as the law; CJD 98-01 IV/III (saved) is broader and words it differently |
| crt-co-form-jdf206-order-installments | READY | Matches CJD 98-01 VI and procedure 1.a.iv (saved and read) |
| crt-co-form-jdf1337-mediation-certificate | READY | Matches the form and 13-40-110(1)(a); the mediation page does link it ("Mediation Certificate") |

Counts: 10 READY, 8 FIX (all Minor; none Serious), 0 BLOCKED.

## Details

### crt-co-form-jdf99b-nonrenewal-periods: FIX (Minor)

All six quoted passages match JDF 99 B (R: May 1, 2025). The notice table matches 13-40-107(2)(a)-(e). 107(1) limits the landlord's notice to premises in 38-12-1302(1)(a), (b), (d), (e), (f), which fits the notes. The exemption gaps ((1)(f), (1)(b)(II), master tenant, adjacent property) and the 12-month timing ("for the courts", with the cautious course) are handled correctly.

The gap: at a CARES Act covered property, 15 U.S.C. 9058(c)(1) says the lessor "may not require the tenant to vacate the covered dwelling unit before the date that is 30 days after the date on which the lessor provides the tenant with a notice to vacate". The form's 21-, 3- and 1-day periods are shorter, and it says nothing about this. The federal row `crt-co-cares-30-day-notice` already calls reach beyond nonpayment "for the courts", with 30 days as the cautious course. This row should point to it.

- Old (notes): `Mobile home spaces (1302(1)(c)) are out of the app's scope.`
- New: `Mobile home spaces (1302(1)(c)) are out of the app's scope. The form doesn't mention 15 U.S.C. 9058(c)(1): at a CARES Act covered property the landlord "may not require the tenant to vacate ... before the date that is 30 days after" a notice to vacate, longer than the form's 21-, 3- and 1-day periods. Whether (c) reaches a notice ending a tenancy without cause is for the courts; the cautious course on a covered property is at least 30 days (row crt-co-cares-30-day-notice).`

### crt-co-form-jdf99b-substantial-repeat: FIX (Minor)

The quotes match. The 3-day period matches 13-40-107.5(4)(a), and the 10 days match 104(1)(e.5)(II). The notes on the 5-day and 3-day variants, the (3)(a)/(3)(c) wording gaps and the victim-survivor bars (107.5(5)(c), 104(4)(a), which covers both (d.5) and (e.5)) were all checked against the statute and are right.

The gap: the form offers the CARES 30 days only for a repeat violation. 9058(c)(1) speaks of any "notice to vacate", and the notes don't say whether it reaches a 3-day substantial-violation notice.

- Old (notes): `In layout text the 3-day label sits on the heading's line; checked on the rendered page.`
- New: `The form offers 30 days only for a repeat violation; 15 U.S.C. 9058(c)(1) speaks of any notice to vacate at a covered property, so whether it reaches a 3-day substantial-violation notice is for the courts (cautious course: at least 30 days; row crt-co-cares-30-day-notice). In layout text the 3-day label sits on the heading's line; checked on the rendered page.`

### crt-co-form-jdf99b-99c-service: READY

The 99 B Sec. 6 and 99 C Info 3 quotes match. 13-40-108(1)'s "at least once on two separate days" has no substantial-violation exception, and 108(1) names 13-40-104 and 38-12-1303 but not -107. 108(2)'s three attempts plus certified mail or courier is right, and the source note confirms the August 6, 2025 effective date. The rule's cautious course is the right one.

### crt-co-form-jdf99b-99c-required-statements: READY

The quotes match 99 B Sec. 7, its footer and Info 3; 99 C carries the same text (Sec. 7, footer, Info 4). The notes match 13-40-106(1)-(4). The language difference with 106(3) is handled as "for the courts", with the cautious course.

### crt-co-form-jdf99c-grounds-and-proof: READY

All quotes match 99 C Secs. 2(a)-(f). Each omitted condition in the notes was checked against 38-12-1303(3) and found: (a) nonresidential use; (b)(II), (b)(I)(D)-(E); (c)(I)(A), (C), (D); (d)(I) property types and (C) with its MLS exception; (f)(I) "during the period of the rental agreement" and (f)(III). The 38-12-1306 burden is right.

### crt-co-form-jdf99c-move-out-date: FIX (Minor)

The quotes match Info 1 and Sec. 2(c). The 45-day rule matches (3)(c)(II) (the landlord is the service member or the service member's spouse). The (3)(e) difference is right.

The gap: the form says the date "must be after the rental agreement term ends". The statute allows a no-fault eviction "at the end of the term of the rental agreement" ((3)(a), (b)(I), (c)(I), (d)(I), (f)(I)), so a move-out date on the term's last day fits the statute but not the form. The form is the cautious course, but the notes should say so.

- Old (notes): `The statute controls. During the 90 days the tenant stays under the existing agreement's terms (each ground).`
- New: `The form's "after the rental agreement term ends" is stricter than the statute's "at the end of the term" (a date on the term's last day fits the statute); following the form is the cautious course. The statute controls. During the 90 days the tenant stays under the existing agreement's terms (each ground).`

### crt-co-form-jdf99c-who-is-exempt: READY

The quotes match Info 2. The notes match 38-12-1302(1)(a), (b)(I)(A)-(C), (b)(II), (d), (e), (f). The decision-log fix to `edu-for-cause-eviction-co` exists (decision-log-CO.md, item 2).

### crt-co-form-jdf103-defenses-checklist: FIX (Minor)

The quotes match JDF 103 (R: November 1, 2024). The citation slips in the notes are confirmed: the cure periods are in 104(1)(d)/(e), not 106; "110(d)" is 110(1)(d); 30 days is 9058(c). So are the wording gaps (purposefully/willfully; "or" where 107.5(3)(c) needs both) and 13-40-113(3).

Two minor points:

1. The form says to "Complete form JDF 104 – Unlivable Conditions Affidavit and file with this form", which the rule repeats as "habitability (with a JDF 104 affidavit)". 38-12-507(2)(b), however, lets the tenant raise habitability "in the tenant's answer or pretrial court filing" and has the court "liberally construe" it. The statute has no affidavit requirement, so a landlord shouldn't treat a missing JDF 104 as defeating the defense.
   - Old (notes): `13-40-113(3): a notice defense not raised in the answer or a prehearing motion can't be raised first at the hearing.`
   - New: `13-40-113(3): a notice defense not raised in the answer or a prehearing motion can't be raised first at the hearing. 38-12-507(2)(b): a tenant may raise habitability "in the tenant's answer or pretrial court filing", and the court "shall liberally construe" the answer; the statute doesn't require the JDF 104 affidavit the form asks for, so be ready for a habitability defense without one. The statute controls.`
2. Quote order: "This is only a partial list of defenses. Check with a lawyer for which apply to you." is item d) of Sec. 7's Note to Tenant, which comes before 7a, but the quote puts it last. Move it to the front:
   - Old (quote, start): `I tried to pay the full rent due within the cure period, but the Landlord refused.`
   - New: `This is only a partial list of defenses. Check with a lawyer for which apply to you. [...] I tried to pay the full rent due within the cure period, but the Landlord refused.`
   - Old (quote, end): ` [...] This is only a partial list of defenses. Check with a lawyer for which apply to you.` → New: (delete).

### crt-co-form-jdf103-mediation-defense: READY

The quotes match Sec. 7e. The notes were checked against 13-40-110(1)(a)(II)(A), (III)(A)-(B) and (1)(d). Exemption under (III)(B) comes to five or fewer total units, so "six or more" is the same line. The written-inquiry gap and its cautious course are right.

### crt-co-form-jdf103-filing-and-service: FIX (Minor)

The quotes match Secs. 5, 6, 9, 10 and 11. The rule matches 13-40-113.5(1)(a), (b), (c)(II) and (e), and 113(1)(a).

The gap: the note "Trial follows 7 to 10 days after the answer" drops 13-40-113(4)(a)'s conditions. The tenant may waive it, the court may extend for good cause or other justification, and the limit doesn't apply to a substantial-violation case unless the tenant is a known victim-survivor whose violation resulted from the abuse. The same conditions are in C.R.C.P. 316.5(b) (Lexis).

- Old (notes): `Trial follows 7 to 10 days after the answer (row co-rule-316-5-b-trial-7-to-10-days; 13-40-113(4)(a)).`
- New: `After an answer the court sets trial no sooner than 7 and no more than 10 days out, unless the tenant waives it, a party shows good cause or the court finds other justification; the limit doesn't apply to a substantial-violation case unless it results from abuse of a tenant the court knows is a victim-survivor (row co-rule-316-5-b-trial-7-to-10-days; 13-40-113(4)(a)).`

### crt-co-form-jdf105-remote-48-hours: READY

The quotes match Secs. 5-7, and the difference with 13-40-113.5(1)(a) is handled. One point the row could add, though nothing here needs it: 113.5 applies to county court actions, while the form's caption also offers District.

### crt-co-form-jdf106a-terms: FIX (Minor)

The quotes match Secs. 6-7, and 13-40-115 is right. The note's unsaved form page is still unsaved, but the evictions forms list (saved) names it "JDF91 Motion for Entry of Judgment on Stipulation". The rule text doesn't depend on it.

- Old (notes): `the Judicial Branch lists a separate "Motion for Entry of Judgment upon Stipulation" form page (not saved tonight).`
- New: `the Judicial Branch's evictions forms list names a separate JDF 91, "Motion for Entry of Judgment on Stipulation" (not saved; the rule doesn't depend on it).`

### crt-co-form-jdf106a-suppression-choice: READY

The quotes match Sec. 6. The notes match 13-40-110.5(1), (2), (3)(a)-(b), (5) and (6) (the attorney general).

### crt-co-form-jdf107b-judgment-order: FIX (Minor)

The quotes match Secs. 1-3. The note on 13-40-122 is loose in two ways. The 10/30-day execution bar is in (1)(b), not (1)(a). And the 30 days for SSI, SSDI or Colorado Works tenants has exceptions (a substantial-violation judgment; a landlord with five or fewer single-family homes and no more than five total units), while (1)(a.5) adds 30 days for a documented victim-survivor.

- Old (notes): `13-40-122(1)(a) bars issuing a writ until 48 hours after judgment, and 10 days (30 for qualifying tenants) pass before it is executed (rows co-form-jdf109-writ-stay, co-form-jdf109-writ-49-days).`
- New: `13-40-122(1)(a) bars issuing a writ until 48 hours after judgment, and under (1)(b) a residential writ can't be executed until 10 days after judgment (30 for a tenant on SSI, SSDI or Colorado Works cash assistance, except after a substantial-violation judgment or for a landlord with five or fewer single-family homes and no more than five total units; 30 under (1)(a.5) for a documented victim-survivor) (rows co-form-jdf109-writ-stay, co-form-jdf109-writ-49-days).`

### crt-co-form-jdf108-documents-96-hours: READY

The quotes match Secs. 5 and 9, keeping the form's "507(2(d)(I)" typo. The difference in scope with 38-12-507(2)(d)(I) and 13-40-113(4)(b)/111(6)(b) is right. Lexis 304(b)(2) lists "a blank copy of Form JDF 108: Request for Documents in Eviction Cases" among the served papers, and 316.5(a)(1) names JDF 185 SC; both match the notes.

### crt-co-form-jdf205-motion-to-waive: FIX (Minor)

The quotes match JDF 205 (R: April 2, 2024). The note on 13-16-103(1)'s judgment for the costs is right. CJD 98-01 is saved (`rules/cjd/CJD_98-01_2026-03.pdf`, amended April 2025) and was read. Its procedures list the same six benefit programs (1.a.i; criteria 1.b.i "receiving public benefits") and allow supporting documents (1.a.iii), both matching the rule.

The gap: the rule states the form's list as the law. CJD IV: "any costs owed to the state may be waived. Such costs would include filing fees, reasonable copy fees, forms and instruction fees, jury fees, E-file and E-service fees, and research fees". CJD III: "transcript fees, witness fees, and process server fees cannot be waived" (V: the court may pay the sheriff when it delivers the papers for service).

- Old (rule): `Waivable fees are filing, reasonable copy, jury, e-filing and e-service, and form fees; the court can waive only its own fees.`
- New: `The form lists filing, reasonable copy, jury, e-filing and e-service, and form and instruction fees; CJD 98-01 IV allows waiving any costs owed to the state (adding research fees), and III bars waiving fees owed to others, such as transcript, witness and process server fees.`

### crt-co-form-jdf206-order-installments: READY

The quotes match Secs. 2-3. The "[...]" in the last quote covers only the page footer, which is fine. CJD 98-01 VI was read: "the court may dismiss the filer's claims or the entire case, without further notice". Court-staff findings are 1.a.iv, and the duration of indigency is 1.b.iii. The note "Nothing found that differs" holds.

### crt-co-form-jdf1337-mediation-certificate: READY

The quotes match JDF 1337 (R: August 25, 2026), Secs. 1-3. The saved mandatory pre-eviction mediation page links "Mediation Certificate" to the certificate-mediation-compliance page, so the rule's first sentence holds. The notes on 13-40-110(1)(a) and the unpaid-deposit gap are right. The Spanish copy is still unsaved, but nothing depends on it.

## Stale notes

None found that call something unread or pending that has since been saved. The two notes calling something "not saved" (JDF 91 in 106a-terms; the JDF 1337 Spanish copy) are still accurate, and neither rule depends on them. CJD 98-01, which jdf205 and jdf206 lean on, is saved and was read here. It's in `rules/cjd/`, not `statewide/`: the `statewide/` folder named in the brief is empty.
