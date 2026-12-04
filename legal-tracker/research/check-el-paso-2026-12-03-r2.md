# Independent check, round 2: El Paso County Court, Small Claims Division, 4th JD, El Paso County Sheriff

Staging file: `legal-tracker/research/staging/court-el-paso.csv` (29 rows). Checked 2026-12-03, from disk only (no fetches). The CSV was not edited. Round 1's OK verdicts were not taken as given: every row was re-read against its sources.

**Counts: 29 checked. OK 24, MINOR 5, SERIOUS 0.**

MINOR: `crt-co-elpaso-fed-advisement-content`, `crt-co-elpaso-pro-se-filing`, `crt-co-elpaso-fed-trial-notices-habitability`, `crt-co-4jd-business-affidavit`, `crt-co-4jd-cjo-2025-06-exhibits`.

Two of the five (advisement, pro se filing) are new text problems that came in with round 1's fixes. The other five round-1 fixes are correct and add no new problem.

What I did for every row:
- **Quotes (check 1).** Split each quote on `[...]`, collapsed whitespace, folded curly quotes and dashes, applied NFKC, and searched each piece in `~/court-corpus-build/CO/courts/el-paso/txt/`, the official C.R.S. 2026 text, `rules/` and `opinions/`. **All 125 pieces found verbatim**, 0 missing.
- **Related ids (check 5).** Every `crt-`/`co-`/`edu-` id in a rule, notes, citation or lease_row exists in `legal-tracker/research/*.csv`, `staging/*.csv` or `lease-clauses.csv`. The only non-match is the word "co-pay". I read the rule text of every statewide row the El Paso rows point to and checked how each row describes it (check 8).
- **Higher law read in full** (official C.R.S. 2026 on disk): 13-1-127(1)-(2.3); 13-6-212; 13-6-410; 13-40-104 (all of (1), (4), (5)); 13-40-107; 13-40-107.5(4); 13-40-108; 13-40-111; 13-40-112; 13-40-113; 13-40-113.5; 13-40-115; 13-40-122; 30-1-104 (all of (1), (1.5), (2)); 30-1-105.5; 30-1-106; 30-1-107; 30-1-108; 30-1-109; 30-1-116; 38-12-507(1)(e), (2)(b)-(e). 15 U.S.C. 9058(a)-(c) (`el-paso/txt/usc-15-9058-from-federal.txt`). C.R.C.P. 304(c) from `rules/lexis/`.
- **Court and sheriff documents read in full:** `cvl-operations-order`, `county-civil-calendar-instructions`, `fed-advisement`, `money-collections-advisement`, `request-for-documents-eviction`, `fed-stipulation`, `cares-act-affidavit`, `cvl-eviction-appearance`, `blanket-in-person-order-county-court`, the El Paso county court listings in `virtual-courtrooms`, the hours and quick links of `el-paso-county` and `location-judicial-building`, `self-help-center`, `business-affidavit-notice`, `scf-101-motion-to-dismiss`, `request-for-mediation`, `mediation-scheduling-instructions`, `mediation-faq` (sessions, format, MOU), `request-reduce-odr-payment` (first page), CJOs 2017-01 (Amended), 2018-02, 2022-7, 2022-12, 2022-13, 2022-16, 2025-05 (civil line), 2025-06, 2022-9 and 2025-01 (request lines); `sheriff-civil-unit`, `sheriff-service-fees`, `sheriff-eviction-process`, the eviction pages (pp. 31-37) of `sheriff-landlord-pamphlet`, and the opening and fee paragraphs of `sheriff-resolution-10-286`.
- **`rule` field (check 4).** No process words. **Office questions (check 6).** None.
- **CARES Act (check 8).** The three rows that state notice periods (`sheriff-landlord-pamphlet`, `sheriff-notice-sheet`, `cares-affidavit`) all carry the 30 days before filing. No other row states a notice period.

---

## Round 1's fixes

| id | Result |
|---|---|
| crt-co-elpaso-sheriff-landlord-pamphlet | Correct. The 10/3/5-day rent and breach periods match 13-40-104(1)(d) and (e). The CARES clause matches 9058(c)(1) and `crt-co-cares-30-day-notice` (Garate). The landlord sentence names the 30 days, and the citation carries (d), (e), 9058(c) and Garate. The pets, abandoned-property, 2004, IREM, 210 S. Tejon and forms sentences still match pamphlet pp. 33-36 and 13-40-122(2)-(4). No new problem. |
| crt-co-elpaso-cvl-non-appearance-returns | Correct. The added sentence matches 13-40-113.5(1)(a) ("at any return") and 111(4)(c). "More than 48 hours before the appearance" is the side of the 48-hour line where the change is a right. The phone duty matches the order's opening paragraph and para. 1(e). No new problem. |
| crt-co-elpaso-fed-advisement-content | The (1)(a.5) clause is correct (filing must identify the victim-survivor and say the writ isn't executable for 30 days). It brought in a list problem: see MINOR below. |
| crt-co-elpaso-fed-stipulation | Correct. The added sentence matches 13-40-115(4)-(5): payment "at any time until a judge issues a judgment for possession", not waivable "by any written agreement". The form's two no-judgment options ("Pay & Stay/No Judgment for Possession", "Agreement to Vacate/No Judgment for Possession") are the ones it reaches. No new problem. |
| crt-co-elpaso-pro-se-filing | The drop-off wording is correct: on both pages the line sits directly under "Jury Commissioner's Office W113". It brought in a missing full stop: see MINOR below. |
| crt-co-elpaso-money-case-practice | Correct. `crt-co-county-court-civil-limit` gives the $25,000 limit for civil claims. No new problem. |
| crt-co-elpaso-self-help | Correct. The page says "please allow 48 hours for a response". No new problem. |

---

## MINOR

### crt-co-elpaso-fed-advisement-content: MINOR

**Source.** The round-1 fix put a list with its own "and" inside the row's semicolon list. The row now reads:
> ...the writ issues no sooner than 48 hours after judgment; the 30-day wait for a tenant on SSI, SSDI or Colorado Works cash doesn't apply to a substantial-violation judgment or to a landlord with five or fewer single-family rental homes and no more than five total rental units; and where the tenant raised the victim-survivor defense with the required documentation, the landlord's writ request must say so and the writ isn't executable for 30 days after judgment (13-40-122(1)(a)-(b), (1)(a.5); crt-co-writ-timing); and the statutory deadline for habitability documents...

**Problem.** The "Where it doesn't mesh" list now has two closing "and"s, so it's unclear where the list ends. The law is right (check 7).

**Fix.** Replace "units; and where the tenant raised the victim-survivor defense" with:
> units; where the tenant raised the victim-survivor defense

### crt-co-elpaso-pro-se-filing: MINOR

**Source.** The row as merged:
> ...directly under the Jury Commissioner's Office hours, so it may not be about the Clerk's Office Represented money plaintiffs file notices of continuance and dismissals electronically...

**Problem.** The fix left out the full stop, so two sentences run together (check 7).

**Fix.** Replace "so it may not be about the Clerk's Office Represented money plaintiffs" with:
> so it may not be about the Clerk's Office. Represented money plaintiffs

### crt-co-elpaso-fed-trial-notices-habitability: MINOR

**Source 1.** Division CVL Operations Order, para. 11:
> Warranty of habitability injunction hearings will be set at 10:00 a.m. via Webex by the CVL Clerk.

**Source 2.** C.R.S. 13-40-113.5(1)(a):
> The court shall allow either party and any witness to choose to appear in person or remotely by phone or video on a platform designated by the court at any return, conference, hearing, trial, or other court proceeding. Either party and any witness may elect to change how the party or witness intends to participate by contacting the court; except that, if a party or witness contacts the court within forty-eight hours of the scheduled appearance, the court has discretion whether to approve the party or witness's requested change in participation.

**What the row says.** "A tenant's request for injunctive relief under the warranty of habitability (C.R.S. 38-12-507) is heard on the earliest available date ahead of other matters, at 10:00 a.m. by Webex, set by the CVL clerk."

**Problem.** The order sets these hearings by Webex with no in-person exception, unlike CVL trials. That doesn't mesh with the statute's right to appear in person "at any ... hearing" in a residential county court eviction, and the row doesn't say so or say which controls (check 3). Because the hearing goes on the earliest available date, a request will often fall inside the 48 hours where the court decides.

**Fix.** Insert after "set by the CVL clerk.":
> Where this doesn't mesh: in a residential eviction either party may choose to appear in person at any hearing, and a change asked for within 48 hours of the hearing is up to the court (C.R.S. 13-40-113.5(1)(a); crt-co-remote-participation), while the order sets these hearings by Webex. The statute controls.

Replace the landlord sentence with:
> For a landlord: to appear in person at a habitability injunction hearing, ask the CVL clerk by email as soon as the hearing is set. For a landlord without an attorney: follow the court's notice of trial in the case; if you are told to send it, post it at the property and mail it, as the order requires of attorneys.

Add "C.R.S. 13-40-113.5(1)(a)" to `citation`.

### crt-co-4jd-business-affidavit: MINOR

**Source 1.** C.R.S. 13-1-127(2):
> Except as otherwise provided in section 13-6-407, a closely held entity may be represented before any court of record or any administrative agency by an officer of such closely held entity if: (a) The amount at issue in the controversy or matter before the court or agency does not exceed fifteen thousand dollars, exclusive of costs, interest, or statutory penalties, on and after August 7, 2013; and (b) The officer provides the court or agency, at or prior to the trial or hearing, with evidence satisfactory to the court or agency of the authority of the officer...

13-1-127(1)(a): "'Closely held entity' means an entity ... with no more than three owners."

**Source 2.** The notice, item 1: "Business entities of any sort ... having more than 3 owners or members must be represented by an attorney". Item 6 limits an LLC's manager to cases where "the amount at issue is $!5,000.00 or less".

**What the row says.** The body states both conditions. The landlord sentence reads: "For a landlord LLC in an El Paso or Teller county court eviction or money case: have the manager or a member with written authorization appear with the notarized affidavit, or use an attorney; in small claims, follow the small claims rows."

**Problem.** The landlord sentence drops both conditions, three or fewer members and $15,000 or less. An LLC with four members, or one with a $20,000 money claim, that followed that sentence would send its manager when the statute and the notice both require an attorney (check 2: each qualifier goes with its own sentence).

**Fix.** Replace the landlord sentence with:
> For a landlord LLC in an El Paso or Teller county court eviction or money case: if the LLC has no more than three members and the amount at issue is $15,000 or less (exclusive of costs, interest and statutory penalties), have the manager or a member with written authorization appear with the notarized affidavit; otherwise use an attorney. In small claims, follow the small claims rows.

### crt-co-4jd-cjo-2025-06-exhibits: MINOR

**Source.** CJO 2025-06, II(B), the non-criminal paragraph:
> At the conclusion of any hearing or trial in a non-criminal case, all admitted physical evidence shall be returned to the party that introduced it. That party shall sign a receipt for those exhibits specifically identified by exhibit number and by a brief description of the exhibit. The party shall photograph the returned exhibits, and digital copies of the photographs shall be submitted to the court through CCE (or, for pro se parties, to the Clerk of Court) within 21 days of the conclusion of the hearing or trial in order to preserve the record as to the released exhibits.

**What the row says.** The body states the receipt and the photographs within 21 days. The landlord sentence ends: "...put any video or audio on a marked disc, and keep the originals the court returns; copies still go to the tenant before trial".

**Problem.** The landlord sentence tells a pro se landlord to keep the returned originals but leaves out the duty that goes with them: sign the receipt, photograph them and submit the photographs to the Clerk of Court within 21 days. Without the photographs, the record of an original lease or check is lost for any appeal (check 2).

**Fix.** Replace "and keep the originals the court returns;" with:
> and when the court returns an original (a signed lease, a check), sign the receipt, photograph it and submit the photographs to the Clerk of Court within 21 days, and keep the original;

---

## OK rows

| id | What was checked |
|---|---|
| crt-co-elpaso-sheriff-landlord-pamphlet | Round-1 fix, above. |
| crt-co-elpaso-cvl-non-appearance-returns | Round-1 fix, above. Also the opening paragraph, paras. 9 and 1(e), and the advisement's trial lines. |
| crt-co-elpaso-fed-stipulation | Round-1 fix, above. Also all five options, the resume date and Other, the suppression lines, "48 hours after entry", "to issue immediately", the magistrate waiver and the order's consent sentence. The 13-40-122(1) statement matches (1)(a)-(b). |
| crt-co-elpaso-money-case-practice | Round-1 fix, above. Also order paras. 4 and 5(a)-(c), the calendar sheet's Money/Replevin line (14 to 63 days, at least 14 days' service), the advisement's fee line, and `co-rule-312-a-civil-appearance-date`. |
| crt-co-elpaso-self-help | Round-1 fix, above. Also Room S101, the email, 719-452-5100, the hours, the Wednesday attorney line, the W165 clinics and the S350 first-Friday session. (An image caption at the bottom of the page says "Room S116". Both the page heading and the county page say S101. No change.) |
| crt-co-elpaso-fed-summons-return-date | Matches paras. 1(b), 1(e), 2(b) and 7 and the calendar sheet's eviction line. 13-40-111(1), (4)-(6) and 112(3) are stated correctly. The place conflict gives both sides and which controls, and says the rest is for the courts. The landlord sentence keeps the statutory statements and the 7-day service. |
| crt-co-elpaso-fed-papers-served | Matches paras. 1(c), 1(d), 1(f) and 2(a). The 304(b)(2) pointer and "other forms" sentence match the VERIFIED row. |
| crt-co-elpaso-request-for-documents | All three quoted lines, the example list and the courtesy line match the form. 13-40-113(4)(b), 38-12-507(2)(d)(I)-(III) and 316.5(a)(2) are stated as read. The cautious course (answer within 3 business days; tenant copies 2 days ahead, 96 hours for habitability) is right. |
| crt-co-elpaso-cares-affidavit | Options A and B and "FCF 135 R 9/2025" match the form. 9058(a)(2) and (c) match the federal text, and "before filing" matches `crt-co-cares-30-day-notice`. The federal statute is said to control, and the cautious course is given. |
| crt-co-elpaso-return-day-answer-fees | The page text matches ("BY THE END OF BUSINESS TODAY", "TO FILE AND PAY THE FEES", 7:30-4:30). 113.5(1)(b), (1)(c)(II) and (1)(e) are stated as read. The 111(1) and 355(b) default timing is right. |
| crt-co-elpaso-in-person-notice-scope | The notice under the county divisions, CVL's own link, the order's "ALL M, T, AND CR CASES" caption, its criminal exceptions and its CJO 21-09 basis all match. CJO 2022-12 lists 2021-9 as rescinded. 2017-01 (Amended, Aug. 9, 2023) para. 1 includes "from outside the courtroom itself". |
| crt-co-elpaso-sheriff-service-request | Address, phone, hours, the two priorities, payment list, the person and address details, cover letter, 10 business days, computer return, no guarantee and the eviction sheet's "promptly brought" all match. 30-1-116(1) is stated with its 30-1-106(2) exception. 304(c) matches the Lexis text. |
| crt-co-elpaso-sheriff-service-fees | Every figure matches the fee list. The (a.5), (c.5), (g), (m) and (h.5)(II) caps, 30-1-105.5(2), 30-1-106(1) and 30-1-109 are stated as the statutes read. The resolution's caption and fee paragraphs track 30-1-104. |
| crt-co-elpaso-sheriff-writ-fee | Matches eviction-sheet step 4 and the fee list. (gg) is stated with its two-hour exception, detailed accounting and once-per-location transport, and (2)'s "actual expenses" excludes mileage. The flat-fee point is for the courts. |
| crt-co-elpaso-sheriff-writ-execution | Every practice sentence matches the eviction sheet (49 days, sheriff only, Be Out By, zip code, the two contact attempts, Tuesday to Thursday from 8 a.m., one hour, manpower and bags, dangerous items, firearms). The statewide pointers match 13-40-115(3) and 13-40-122(1)-(3), (2.5). |
| crt-co-elpaso-sheriff-notice-sheet | Matches step 1 (service methods, "10 days before filing"). 13-40-107(1)-(2), 107.5(4)(a), 104(1)(e.5)(II), 38-12-1303 (90/45 days, via the VERIFIED row), CARES before filing and 13-40-108(2) are all right. |
| crt-co-elpaso-sc-mediation-fee | The fee table, "Due 10 days prior to a scheduled session" and "most county civil cases" match. The search result is described as found. What isn't published is stated with the cautious course. |
| crt-co-elpaso-sc-motion-dismissal | Matches SCF 101: three choices, the counterclaim lines, Judge/Magistrate, R: April 21, 2025. The limitations and venue pointers match their rows. |
| crt-co-4jd-cjo-22-16-fed-mediation | Matches the order (policy, no cost, virtual, "rarely delays", power to mandate) and the "Temporarily Suspended" listing. The 316.5(b) and pre-filing pointers are right. |
| crt-co-4jd-mediation-office-fees | Matches the scheduling instructions (mandatory, scheduling by mutual agreement and the attorney's calendar, half paid to the mediator 10 days ahead, JDF 211 14 days ahead, sanctions), the fee table, the FAQ (two-hour minimum, video or phone) and JDF 211 (co-pay, pro bono or low bono, JDF 206 within six months "to automatically qualify"). |
| crt-co-4jd-transcripts-no-audio | Matches CJO 2025-05's civil line, the county page's transcript ("audio recordings are not available") and records lines, CJO 2022-9 (JDF 4, uploaded transcripts) and CJO 2025-01 (non-party motion). 13-6-410 is stated as read, the statute controls, and the recording question is for the courts. |
| crt-co-4jd-cjo-22-07-closures | Matches the order's delayed-opening, full-closure, virtual exception (all parties, attorneys and witnesses, by 4 p.m. the business day before) and jury lines. |
| crt-co-4jd-cjo-18-02-subpoenas | Matches the order's witness-subpoena, pro se issuance and pro se duces tecum lines. The $60 fee matches the fee list and 30-1-104(1)(c.5). |
| crt-co-4jd-cjo-22-13-clerk-default-writ | Para. 1, the June 27, 2022 date and the Chief Justice's signature match the order. 13-6-212(2)(a) and (d) are stated with their conditions. The 355(a)-(b), SCRA and writ-timing pointers match their rows. |

---

## Not checked

- **The court's own Eviction Answer Form** (7 pages) wasn't compared with JDF 103. No row states what it says.
- **Resolution No. 10-286.** Only the caption, recitals and fee paragraphs were read, because its text layer doubles many words. Whether the September 2020 fee list rests on it or on a later resolution isn't on the page. No rule sentence depends on that.
- **C.R.C.P. 304(b)(2), 312(a), 312.5(a), 316.5 and 355**, and C.R.M. 3(f) and 8, were taken from their VERIFIED statewide rows. Only 304(c) was re-read in `rules/lexis/`.
- **38-12-1303(3)** wasn't re-read. The notice-sheet row's 90/45 days were checked against the VERIFIED `crt-co-no-fault-notice`.
- **Garate (2023 CO 24)** has no text file on disk. Its ¶ 17 was taken from round 1's quote and `crt-co-cares-30-day-notice`.
- **Statewide VERIFIED rows pointed to** were read for what they say, not re-checked against their own sources.
- **Sources not saved:** the Spanish advisements, the advisement videos, the statewide Transcript and Records Request forms, JDF 99 B/99 C, and coloradolegalservices.org (not official).
