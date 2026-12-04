# Independent check, round 2: Mesa County Court, Small Claims Division, 21st JD, Mesa County Sheriff

Staging file: `legal-tracker/research/staging/court-mesa.csv` (16 rows). I checked it on 2026-12-03 from disk only, with no fetches, and did not edit the CSV.

**Counts: 16 checked. OK 11, MINOR 5, SERIOUS 0.**

MINOR: `crt-co-mesa-sheriff-notices`, `crt-co-mesa-sheriff-writ-fee`, `crt-co-mesa-clerk-filing`, `crt-co-21jd-ao-2024-10-magistrates`, `crt-co-mesa-sc-not-published`.

What I did:
- **Quotes.** I split each quote on `[...]`, applied NFKC, folded curly quotes and dashes, collapsed whitespace and removed statute page headers. I then searched each piece in `courts/mesa/txt/` and `ocr/`, the Douglas copy of the E-Filing for Non-Attorneys page, `rules/lexis/`, and C.R.S. 2026 titles 13, 30 and 38. Every piece was found verbatim.
- **Pages read whole:** the county, location, Judges and Staff and Virtual Courtrooms pages; the orders listing; AOs 2025-02, 2024-10 and 15-03; the phone sheet; the statewide e-filing page; the sheriff's Civil Process and Evictions pages, the fee schedule, the information sheet, the eviction pamphlet and the writ form.
- **Higher law read in full** (official C.R.S. 2026):
  - 13-6-410; 13-6-411.5; 13-6-501.
  - 13-40-104(1)(d)-(e); 106; 107; 108; 111; 112; 113(4); 113.5; 115; 117; 118; 120; 122.
  - 30-1-104(1)(a.5), (b.5), (g), (h.5), (gg), (2); 105.5; 106; 109; 116.
  - 38-12-1302; 1303; 38-20-102; 107; 109; 116(1)-(2).
  - C.R.C.P. 507, 511(b) and 515.
- **Related ids.** Every `crt-`, `co-` and `edu-` id in the rules and notes exists in `court-rules-CO.csv`, the staging files or `lease-clauses.csv`. Each one in `court-rules-CO.csv` is VERIFIED.
- **Points asked about:**
  - **sheriff-notices, 13-40-106 and 108 read whole.**
    - The 106(1)-(3) items are stated correctly. The 108(1) and (2) service rules are also right: who may receive the notice, posting, and the victim-survivor steps (all reasonable efforts, then after three attempts posting plus certified mail or a courier with proof of delivery).
    - "Try personal service on two separate days before posting" matches 108(1)'s "after attempts at personal service at least once on two separate days".
    - One gap: 106(4)'s statement is cut short (MINOR below).
  - **The CARES Act line** is the right reach. It is limited to "a property covered by the federal CARES Act" and points to the VERIFIED `crt-co-cares-30-day-notice` (covered dwellings; Garate, 2023 CO 24: 30 days' notice before filing).
  - **Writ fee arithmetic:**
    - $193.50 + 2 x $63 = $319.50 is right.
    - $219.00 - $193.50 = $25.50 = $33.00 - $7.50, so $186.00 plus zone mileage. That is under $200, and mileage is outside "actual expenses" under (2).
    - 116(1) ("Except as provided in section 30-1-106 ... in advance, if the same can be ascertained"), 106(2) and 109 are stated correctly. 116(2)-(3) (court-appointed administrators; 18-1.3-506 collections) don't reach landlords.
    - One slip: the order of possession's threshold (MINOR below).
  - **Other round 1 fixes:**
    - property-pets: 38-20-116(1)-(2), with good faith, one-year records and publication.
    - writ-execution: the (a.5) statement in the landlord line.
    - fed-hearings: (a.5) is now mandatory, "shall find good cause exists".
    - pamphlet-summons: venue matches 13-6-411.5(1)-(2) and the statewide row.

    Each matches its source and is grammatical, and each row's notes record the round 1 reads.

---

## MINOR

### crt-co-mesa-sheriff-notices: MINOR (106(4)'s required statement cut short)

C.R.S. 13-40-106(4):
> If the demand or notice required by section 13-40-104 or 38-12-1303 includes a demand for unpaid rent, the demand or notice must include a statement that if the tenant has experienced unlawful sexual behavior, stalking, domestic violence, or domestic abuse that has caused the tenant to miss a rent payment, the tenant may provide the landlord with documentation of the unlawful sexual behavior, stalking, domestic violence, or domestic abuse and is entitled to a repayment plan that allows the tenant to repay the unpaid rent over a period of time not to exceed nine months.

The row lists what the notice must say so that a landlord can fill the pamphlet's gaps. It ends that statement at "is entitled to a repayment plan" and leaves out the nine-month term, which is part of the statement the notice must carry.

Replace:
> may provide documentation and is entitled to a repayment plan (13-40-106(1)-(4); crt-co-demand-contents).

with:
> may provide documentation and is entitled to a repayment plan that allows the tenant to repay the unpaid rent over a period of time not to exceed nine months (13-40-106(1)-(4); crt-co-demand-contents).

### crt-co-mesa-sheriff-writ-fee: MINOR (order of possession threshold misstated)

Fee schedule:
> Order of Possession $ 75.00 + mileage + $ 63.00 per hour / per deputy

C.R.S. 30-1-104(1)(gg):
> actual expenses not to exceed two hundred dollars; except that a sheriff may charge for actual expenses in excess of two hundred dollars if the work performed exceeds two hours in duration.

At two deputy-hours the charge is already $75 + $126 = $201, so "once more than about two deputy-hours are billed" is wrong. Two deputies for a single hour already pass the cap.

Replace:
> passes $200 once more than about two deputy-hours are billed (two deputies for an hour and a half: $75 + $189 = $264), within two hours of work.

with:
> passes $200 as soon as two deputy-hours are billed (two deputies for one hour: $75 + $126 = $201), within two hours of work.

### crt-co-mesa-clerk-filing: MINOR (e-filing after a fee waiver)

Statewide E-Filing for Non-Attorneys page (douglas/e-filing-non-attorneys.html):
> They can be waived if the courts grants a fee waiver. Currently, you can't E-File if you have received a fee waiver.

> You must register for a Colorado Courts E-Filing User ID. [...] Remember to "Opt-In" to connect your CCE E-Filing account with the court system if you have an existing case.

Two sentences after advising a fee waiver request on paper, the landlord line says that once an eviction case is open "you may e-file later papers in it". The page says a party with a fee waiver can't e-file. The county page's own "indigent parties will need to continue filing paper documents" points the same way.

1. Replace:
> once an eviction case is open you may e-file later papers in it (e-filing for non-attorneys is 'only available in domestic relations (DR) and eviction cases'), and in any case you may email later papers (crt-co-21jd-email-filing).

with:
> once an eviction case is open you may e-file later papers in it after registering and opting in to the case (e-filing for non-attorneys is 'only available in domestic relations (DR) and eviction cases'), unless you received a fee waiver ('Currently, you can't E-File if you have received a fee waiver.'); in any case you may email later papers (crt-co-21jd-email-filing).

2. In `quote`, replace:
> An Eviction case cannot be started in CCE. It must be filed with the court first.

with:
> An Eviction case cannot be started in CCE. It must be filed with the court first. [...] The system is only available in domestic relations (DR) and eviction cases. [...] Currently, you can't E-File if you have received a fee waiver.

3. In `notes`, replace:
> Whether the clerk takes new filings by mail isn't published.

with:
> Whether the clerk takes new filings by mail isn't published. C.R.S. 13-40-113.5(1)(b) lets a pro se party in a residential eviction in county court file motions and other documents electronically; whether the statewide page's fee-waiver bar meshes with it is for the courts, and the row states the cautious course (file on paper or by email).

### crt-co-21jd-ao-2024-10-magistrates: MINOR (an inference stated as fact; the landlord line names a division)

AO 2024-10:
> Division 6 (Magistrate Hardin) – traffic infractions, civil protection orders, small claims cases, [...] Division 7 (Magistrate Garcia) – delinquency cases and domestic relations cases

Judges and Staff page: "Daniel M. Garcia / District Court Magistrate / ... Division 6"; "Matthew B. Hardin / County Court Magistrate / ... Division 7".

Division 6's list is county court work (small claims, FED, county money trials). The county court magistrate, Hardin, is now listed in Division 7. So the assignments may have moved with him rather than the names going stale. The row's own notes say "Whether the Division 6 assignments moved with the magistrates' names isn't published", but the rule states one reading as fact, and the landlord line names Division 6.

1. Replace:
> so the names on the order are out of date; the order's division assignments haven't been replaced by any listed order.

with:
> so either the names on the order are out of date or its assignments moved with the magistrates (Division 6's list is county court work, and Hardin, the County Court Magistrate, is now in Division 7); no listed order replaces the order's division assignments.

2. Replace:
> an eviction or money case may be sent to the Division 6 magistrate only if you and the tenant both waive a county judge on the record

with:
> an eviction or money case may be sent to a magistrate only if you and the tenant both waive a county judge on the record

### crt-co-mesa-sc-not-published: MINOR (note says the Division 6 magistrate isn't published)

The Judges and Staff and Virtual Courtrooms pages publish Magistrate Daniel M. Garcia in Division 6 ("Mesa County Justice Center - Courtroom 6 ... Magistrate Daniel M. Garcia Division 6"). What isn't published is which magistrate now hears small claims (see the finding above).

In `notes`, replace:
> Which magistrate now sits in Division 6, and on what days small claims are heard, isn't published (see crt-co-21jd-ao-2024-10-magistrates for the names).

with:
> Which magistrate now hears small claims (AO 2024-10 names Hardin in Division 6; the current pages list Garcia in Division 6 and Hardin, the County Court Magistrate, in Division 7), and on what days, isn't published (see crt-co-21jd-ao-2024-10-magistrates).

---

## OK

| Row | Why it is OK |
|---|---|
| crt-co-21jd-which-orders-govern | Five-item listing with dates, the section menu (no local rules), the three "No results found." searches and the order pointers match the saved pages. "Weak evidence" is kept in the notes. |
| crt-co-21jd-email-filing | Every guideline matches the county page, including "should" for PDF/Word with the rejection lines and the "not considered filed" sentence. The cautious course for new-case fees is stated as a course, not a rule. |
| crt-co-21jd-ao-2025-02-civil-assignment | Paragraphs 2, 6, 11, 14 and 17 match the text. Commencing October 10, 2025; supersedes 2024-04; signed October 7, 2025. Division 8 takes Rule 120 and county court appeals. The landlord line defers to the papers, which covers para. 13's reassignment power. |
| crt-co-21jd-ao-15-03-transcripts | Order text matches. 13-6-410's tape-recording sentence is sized to small claims appeals. 117(1), 118 (deposit at filing or "not perfected"; "shall affirm" on the appellee's motion) and 120 are stated correctly. |
| crt-co-mesa-fed-hearings-not-published | Divisions and judges match. 111(1)'s no-default-before-close-of-business rule is right. 113(4)(a) is stated with its waiver, good cause, justification and disconnection grounds and the substantial-violation and 38-12-203(1)(f) carve-out with its victim-survivor proviso. Round 1's (a.5) fix reads correctly. |
| crt-co-mesa-remote | The Webex codes for Divisions 1, 2, 6, 7, 14 and 15 and the 720-650-7664 number match. 113.5(1)(a) (48-hour discretion) and (2) ("to the extent practicable", no default) are right. The page's approval rule is sized to residential county court evictions only. |
| crt-co-mesa-self-help | Emails, phone numbers, the two coordinators (970-257-3663, 970-257-8764) and the phone sheet entries match. The pamphlet's no-legal-advice line is quoted correctly. |
| crt-co-mesa-sheriff-civil-service | Contact data, payment terms, fees, zones and the information sheet's refund sentence match. (a.5) $35 and (b.5) $20 are right. (h.5)(II) is sized to one operational period. 105.5(1)-(2) is right. 13-40-112(1)-(4) is stated with the victim-survivor rule and next-business-day mailing. |
| crt-co-mesa-sheriff-writ-execution | The pamphlet and writ form statements match. 122(1)(a), (a.5) and (b) are stated with both 30-day exceptions and daytime execution, and the 49-day expiry is at 115(3). Round 1's (a.5) landlord line is right. |
| crt-co-mesa-sheriff-property-pets | 122(2), (2.5), (3) and (4) are stated correctly. The 38-20-102(3)(a)-(b) exclusions and access, 107(1) and (3), and 109(1) (ten days' notice, the $90 cap, the residue) are right, and so is round 1's 116(1)-(2) text. |
| crt-co-mesa-sheriff-pamphlet-summons | Pamphlet quotes match. 112(1)-(4), 111(1), 115(1)-(2) and Rule 306(a) are stated correctly. Round 1's venue text matches 13-6-411.5(1)-(2). |

Apart from the points above, the MINOR rows are right. sheriff-notices: 107's periods and its reach, 1303(1), (3) and (5), 104(1)(d)-(e), 108(1)-(2) and the CARES line. clerk-filing: address, hours, phone, email and the e-filing lines. (`crt-co-mesa-sheriff-writ-fee`: the $319.50 example, the $186 reading, (gg)'s accounting and once-per-location rules, (2), and 116(1), 106(2) and 109 are all right.)

## Summary

16 rows: 11 OK, 5 MINOR, 0 SERIOUS. Round 1's SERIOUS item, sheriff-notices, is fixed. Not a clean round only because of the five minor fixes above.
