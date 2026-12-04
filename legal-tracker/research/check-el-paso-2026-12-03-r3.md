# Independent check, round 3 (last): El Paso County Court, Small Claims Division, 4th JD, El Paso County Sheriff

Staging file: `legal-tracker/research/staging/court-el-paso.csv` (29 rows). Checked 2026-12-03, from disk only (no fetches). The CSV was not edited. Earlier rounds' OK verdicts and the rows' own wording were not taken as given: every row was re-read against its sources.

**Counts: 29 checked. OK 28, MINOR 1, SERIOUS 0.**

MINOR: `crt-co-elpaso-fed-trial-notices-habitability`.

Four of round 2's five fixes are correct and add no new problem. The fifth (habitability hearings) rests on round 2's reading that the order gives these hearings "no in-person exception, unlike CVL trials". The order's opening paragraph covers hearings too, so the row overstates the conflict: see MINOR below.

What I did for every row:
- **Quotes (check 1).** Split each quote on `[...]`, collapsed whitespace, folded curly quotes and dashes, applied NFKC, and searched each piece in `~/court-corpus-build/CO/courts/el-paso/txt/`, the official C.R.S. 2026 text, `rules/` and `opinions/`. **All 125 pieces found verbatim, 0 missing**, and each was found in the document the row cites (or, for statute pieces, in the C.R.S. title cited).
- **Related ids (check 5).** Every `crt-`/`co-`/`edu-` id in a rule, notes, citation or lease_row exists in `legal-tracker/research/*.csv`, `staging/*.csv` or `lease-clauses.csv`. The only non-match is the word "co-pay".
- **Higher law read in full** (official C.R.S. 2026 on disk): 13-1-127 (all of it); 13-6-212; 13-6-410; 13-40-104(1)(c)-(e.8); 13-40-107; 13-40-107.5(1)-(5)(b); 13-40-108; 13-40-111; 13-40-112(1)-(3); 13-40-113; 13-40-113.5; 13-40-115; 13-40-122; 30-1-104(1)(a)-(m), (gg), (1.5), (2); 30-1-105.5; 30-1-106; 30-1-109; 30-1-116; 38-12-507(2)(a)-(e)(I); 38-12-1302.
- **Court and sheriff documents read in full:** `cvl-operations-order`, `fed-advisement`, `business-affidavit-notice` (notice and affidavit), `cjo-2025-06-exhibits-cce`, `county-civil-calendar-instructions`, `request-for-documents-eviction`, `fed-stipulation`, `cares-act-affidavit`, `cvl-eviction-appearance` (page body), `blanket-in-person-order-county-court`, the county court listings in `virtual-courtrooms`, the hours, closures and quick links of `el-paso-county` and `location-judicial-building`, `money-collections-advisement`, `scf-101-motion-to-dismiss`, `request-for-mediation`, `mediation-scheduling-instructions`, `request-reduce-odr-payment` (page 1), CJOs 2018-02, 2022-7, 2022-9, 2022-13, 2022-16, 2025-01, 2025-05; `sheriff-civil-unit` (hours, priorities, fee date), `sheriff-service-fees`, `sheriff-eviction-process`, the `odr-mediator-4th` listing, and the opening and fee lines of `sheriff-resolution-10-286`.
- **Statewide rows pointed to (check 8)** were read for what they say: crt-co-remote-participation, crt-co-closely-held-entity-rep, crt-co-cure-until-judgment, crt-co-writ-timing, crt-co-trial-setting, crt-co-form-jdf108-documents-96-hours, crt-co-small-claims-representation, co-rule-509-b3-small-claims-property-manager, crt-co-record-suppression, crt-co-notice-service-methods, crt-co-cares-30-day-notice, crt-co-cares-covered-property, crt-co-no-fault-notice, crt-co-kc-ao-2016-a-2-transcripts, co-rule-355-b-fed-default-possession, crt-co-scra-default-affidavit, co-rule-304-b2-fed-papers-served, co-cjd-11-01-efile-return-date. No El Paso row misstates them.
- **`rule` field (check 4).** No process notes. **Office questions (check 6).** None. **Text (check 7).** Every row with two "; and" has them in two separate lists; no doubled words, run-on sentences or contradictions apart from the finding below.

---

## Round 2's fixes

| id | Result |
|---|---|
| crt-co-elpaso-fed-advisement-content | Correct. The list now has one closing "and" ("...; where the tenant raised the victim-survivor defense ...; and the statutory deadline ..."). The (1)(a.5) clause matches 13-40-122(1)(a.5); the 30-day exceptions match (1)(a)(I)-(II); the 96 hours match 38-12-507(2)(d)(I). No new problem. |
| crt-co-elpaso-pro-se-filing | Correct. "so it may not be about the Clerk's Office. Represented money plaintiffs ..." now has its full stop. On both pages the drop-off line sits directly under the Jury Commissioner's Office hours. No new problem. |
| crt-co-4jd-business-affidavit | Correct. The landlord sentence now carries both conditions of 13-1-127(2) ("no more than three owners", (1)(a); $15,000 "exclusive of costs, interest, or statutory penalties", (2)(a)) and ends "otherwise use an attorney". "Owners" follows the statute; the notice says "owners or members". No new problem. |
| crt-co-4jd-cjo-2025-06-exhibits | Correct. The added duty matches CJO 2025-06 II(B), non-criminal paragraph: receipt, photographs, "(or, for pro se parties, to the Clerk of Court) within 21 days". "Physical evidence" includes "the originals of all documents, such as a check", so "a signed lease, a check" fits. No new problem. |
| crt-co-elpaso-fed-trial-notices-habitability | Overstates the conflict: see MINOR below. |

---

## MINOR

### crt-co-elpaso-fed-trial-notices-habitability: MINOR

**Source 1.** Division CVL Operations Order, opening paragraph:
> All CVL trials and hearings shall be virtual via Webex unless a party requests an in-person proceeding. Requests for in-person proceedings should be made on the Answer form or via the CVL e-mail at: D04_Courts_DivCVL@judicial.state.co.us

**Source 2.** The same order, para. 11:
> Warranty of habitability injunction hearings will be set at 10:00 a.m. via Webex by the CVL Clerk.

**Source 3.** C.R.S. 13-40-113.5(1)(a):
> The court shall allow either party and any witness to choose to appear in person or remotely by phone or video on a platform designated by the court at any return, conference, hearing, trial, or other court proceeding. Either party and any witness may elect to change how the party or witness intends to participate by contacting the court; except that, if a party or witness contacts the court within forty-eight hours of the scheduled appearance, the court has discretion whether to approve the party or witness's requested change in participation.

**What the row says.** "Where this doesn't mesh: in a residential eviction either party may choose to appear in person at any hearing, and a change asked for within 48 hours of the hearing is up to the court (C.R.S. 13-40-113.5(1)(a); crt-co-remote-participation), while the order sets these hearings by Webex. The statute controls."

**Problem.** The row leaves out the order's own exception (check 2). Its opening paragraph holds every CVL trial **and hearing** by Webex unless a party asks to be in person, on the answer form or by the CVL email. Para. 11 sets the default for these hearings; it doesn't take away that request. Round 2 read the order as giving these hearings no in-person exception, and that reading was wrong. As written, the row says the order and the statute conflict more than they do. It also reads differently from `crt-co-elpaso-cvl-non-appearance-returns`, which states the opening paragraph correctly. The real gap is smaller: the statute gives a right to choose, while the order treats it as a request. The landlord sentence (ask the CVL clerk by email as soon as the hearing is set) stays right, and the order itself is where that route comes from.

**Fix.** Replace "while the order sets these hearings by Webex. The statute controls." with:
> The order sets these hearings at 10:00 a.m. by Webex, and its opening paragraph holds every CVL trial and hearing by Webex unless a party asks for an in-person proceeding, on the answer form or by the CVL email; the statute makes appearing in person a choice the court must allow, not a request. The statute controls.

Add "opening paragraph" to the order's paragraphs in `citation`, so it reads: "Division CVL Operations Order, opening paragraph and paras. 8 and 11 (May 26, 2026); C.R.S. 13-40-113.5(1)(a)".

---

## OK rows

| id | What was checked |
|---|---|
| crt-co-elpaso-fed-advisement-content | Round-2 fix, above. Also the three options, "not after", the payment and trial lines, the 10-day line and the 2-day/4-day line against the advisement; 13-40-113(4)(a), 115(4)-(5), 122(1)(a)-(b), (1)(a.5) and 38-12-507(2)(d)(I) as read. |
| crt-co-elpaso-pro-se-filing | Round-2 fix, above. Also order paras. 3 and 5(d)-(e), the 7:30-4:30 hours and the twelve 3:30 closures on the county page. The order's in-person-or-mail line is permissive, so it doesn't conflict with 13-40-113.5(1)(b). |
| crt-co-4jd-business-affidavit | Round-2 fix, above. Also notice items 1-8, the affidavit (notary or deputy clerk, update duty), 13-1-127(1)(a), (1)(i), (2), (2.3)(c), (3), (6), and the 13-6-407 pointers against the two statewide small claims rows. |
| crt-co-4jd-cjo-2025-06-exhibits | Round-2 fix, above. Also I(A) (attorney CCE upload, jPOD for pro se, Clerk's Office vs. division clerk), one filing titled by party, II(A) audio/video on marked CD or DVD within 21 days, and the superseded 2018-03. |
| crt-co-elpaso-cvl-non-appearance-returns | Opening paragraph, paras. 1(e), 9; advisement trial lines; 13-40-111(4)(c), 113(1)(a), 113.5(1)(a); 312.5(a) pointer. The conflict is stated with which controls; the landlord sentence keeps the 48 hours. |
| crt-co-elpaso-fed-summons-return-date | Paras. 1(b), 1(e), 2(b), 7; calendar sheet (7-14 days, extra days for service, plaintiff's responsibility, revised 5-28-26); 13-40-111(1), (4)-(6), 112(3). The place conflict is for the courts. |
| crt-co-elpaso-fed-papers-served | Paras. 1(c), 1(d), 1(f), 2(a); the 304(b)(2) row and its "other forms" sentence. |
| crt-co-elpaso-request-for-documents | The form's courtesy line, 3 business days, the bar on documents not produced and the example list; 13-40-113(4)(b); 38-12-507(2)(d)(I)-(III). |
| crt-co-elpaso-fed-stipulation | All five options, resume date, Other, suppression lines, "48 hours after entry", "to issue immediately", magistrate consent; order's consent sentence; 13-40-111(4)(b), 115(4)-(5), 122(1). |
| crt-co-elpaso-cares-affidavit | Options A and B, FCF 135 R 9/2025; 9058(a) and (c) via the two VERIFIED CARES rows. |
| crt-co-elpaso-return-day-answer-fees | Page text ("BY THE END OF BUSINESS TODAY", "TO FILE AND PAY THE FEES", 7:30-4:30); 13-40-111(1), 113.5(1)(b), (1)(c)(II), (1)(e). |
| crt-co-elpaso-in-person-notice-scope | The notice under Divisions B, C and D, CVL's own link, the order's M/T/CR caption, criminal exceptions and CJO 21-09 basis; 13-40-113.5(1)(a). |
| crt-co-elpaso-money-case-practice | Order paras. 4 and 5(a)-(d); calendar sheet's Money/Replevin line; the money advisement's fee line; 312(a) pointer. |
| crt-co-elpaso-self-help | Round 2's check stands; quotes verified. |
| crt-co-elpaso-sheriff-service-request | Civil Unit page (address, phone, hours, the two priorities); fee list (prepaid, payment kinds, person and address details, cover letter, 10 business days, computer return, no guarantee); eviction sheet step 1(b)/2(a); 13-40-111(1), 112(3), 30-1-106(2), 30-1-116(1). |
| crt-co-elpaso-sheriff-service-fees | Every figure on the fee list; "New fees effective September 2020"; 30-1-104(1)(a.5), (c.5), (g), (h.5)(II), (m); 30-1-105.5(2); 30-1-106(1); 30-1-109. |
| crt-co-elpaso-sheriff-writ-fee | Eviction sheet step 4 and 10, fee list's $200 and no-refund line; 30-1-104(1)(gg) (two-hour exception, detailed accounting, once per location) and (2). The flat-fee point is for the courts. |
| crt-co-elpaso-sheriff-writ-execution | Every practice sentence against the eviction sheet; 13-40-115(3), 122(1)-(3), (2.5). |
| crt-co-elpaso-sheriff-notice-sheet | Step 1 and 1(a); 13-40-104(1)(e.5), 107(1)-(2), 107.5(4)(a), 108(1)-(2); no-fault and CARES pointers. |
| crt-co-elpaso-sheriff-landlord-pamphlet | Quotes verified; 13-40-104(1)(d) (including the no-waiver sentence) and (e); 122(2)-(4), (2.5); CARES pointers. |
| crt-co-elpaso-sc-mediation-fee | Request for Mediation fee table and "Due 10 days prior"; scheduling instructions ("most county civil cases", 10 days, cancellation, sanctions). |
| crt-co-elpaso-sc-motion-dismissal | SCF 101's three choices, counterclaim lines, Judge/Magistrate, R: April 21, 2025. |
| crt-co-4jd-cjo-22-16-fed-mediation | The order's policy, no cost, virtual, "rarely delays", power to mandate; "Eviction Diversion Program (Temporarily Suspended)" on the ODR page. |
| crt-co-4jd-mediation-office-fees | Scheduling instructions (both-party agreement, attorney's calendar and confirmation, half each to the mediator 10 days ahead, JDF 211 14 days ahead, sanctions); fee table; JDF 211 (co-pay, pro bono or low bono, JDF 206 within six months). |
| crt-co-4jd-transcripts-no-audio | CJO 2025-05's civil line; the county page's transcript ("audio recordings are not available") and records lines; CJO 2022-9 (JDF 4); CJO 2025-01 (non-party motion); 13-6-410. |
| crt-co-4jd-cjo-22-07-closures | Delayed-opening, full-closure, the virtual exception's party, attorney and witness conditions and 4 p.m. deadline, jury line. |
| crt-co-4jd-cjo-18-02-subpoenas | Witness subpoenas not filed, originals kept, pro se non-criminal issuance and duces tecum lines; $60 against the fee list and 30-1-104(1)(c.5). |
| crt-co-4jd-cjo-22-13-clerk-default-writ | Para. 1, June 27, 2022, the Chief Justice's signature; 13-6-212(2)(a), (d); 355(b), SCRA and writ-timing pointers. |

---

## Not checked

- **The court's own Eviction Answer Form** (7 pages) wasn't compared with JDF 103. No row states what it says.
- **Resolution No. 10-286.** Only the caption, recitals and the fee lines that turned up in a search were read, because its text layer doubles many words. Whether the September 2020 fee list rests on it or on a later resolution isn't on the page.
- **C.R.C.P. 304(b)(2), 304(c), 312(a), 312.5(a), 316.5 and 355**, and C.R.M. 3(f) and 8, were taken from their VERIFIED statewide rows, not re-read.
- **38-12-1303(3)** wasn't re-read. The notice-sheet row's 90/45 days were checked against the VERIFIED `crt-co-no-fault-notice`.
- **15 U.S.C. 9058** and **Garate (2023 CO 24)** were taken from the VERIFIED CARES rows (the 9058 quote piece was found in `usc-15-9058-from-federal.txt`; Garate has no text file on disk).
- **The Self-Help Center page and the sheriff's Landlord Pamphlet** were checked by their quotes only; round 2 read them in full.
- **Statewide VERIFIED rows pointed to** were read for what they say, not re-checked against their own sources.
- **Sources not saved:** the Spanish advisements, the advisement videos, the statewide Transcript and Records Request forms, JDF 99 B/99 C, and coloradolegalservices.org (not official).
