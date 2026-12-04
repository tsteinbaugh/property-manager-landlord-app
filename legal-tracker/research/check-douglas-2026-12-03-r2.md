# Independent check, round 2: Douglas County Court, Small Claims Division, 23rd JD, Douglas County Sheriff

Staging file: `legal-tracker/research/staging/court-douglas.csv` (23 rows). Checked 2026-12-03, from disk only (no fetches). The CSV was not edited.

**Counts: 23 checked. SERIOUS 0, MINOR 7 rows (rule text), OK 16 (rule text). One further MINOR item covers round 1 citation and notes edits left unapplied in 4 rows and a wrong section pointer in round 1's notes.**

MINOR: `crt-co-douglas-sheriff-writ-timing`, `crt-co-douglas-fed-notice-habitability-deposit`, `crt-co-douglas-fed-notice-continuances`, `crt-co-douglas-money-case-notice`, `crt-co-douglas-sheriff-service-request`, `crt-co-douglas-records-transcripts`, `crt-co-23jd-which-orders-govern`, plus "Round 1 edits not applied" (`fed-notice-lease-ended`, `records-transcripts`, `civil-return-dates`, `23jd-cjo-25-21-reporters`) and the notes/log pointer for the 49-day expiry.

What I did:
- **Quotes.** My own script split every quote on `[...]`, folded whitespace, curly quotes, dashes and `**`, applied NFKC, and searched each piece in `douglas/txt/`, `douglas/*.html`, `arapahoe/txt/` and the official C.R.S. 2026 titles (page headers and footers removed). Every piece matched verbatim except the writ brochure's letter-spaced line, which I read on the page image: "As soon as the / Writ is issued it is enforceable." Page images read (`pdftoppm -r 100`): `sheriff-writs-brochure.pdf` (2 pp.), `sheriff-evictions-brochure.pdf` (2 pp.) and `notice-eviction-cases.pdf` (2 pp.); every brochure and notice quote matches its panel.
- **Related ids.** Every `crt-`/`co-` id in a rule or notes exists in `court-rules-CO.csv` or the staging file; `process-servers-by-court-CO.csv` exists. I read the rule text of co-rule-small-claims-venue-check-before-filing, crt-co-small-claims-venue, crt-co-writ-timing, co-form-jdf109-writ-stay, co-rule-312-a-civil-appearance-date, co-cjd-23-03-trials-in-person, co-rule-306-a-time-computation, co-form-fees-county-civil-money, crt-co-remote-participation, crt-co-posting-possession-only, crt-co-for-cause-required, crt-co-18jd-cjo-25-01-arapahoe-only, crt-co-18jd-cjo-12-09-certified-transcripts, crt-co-kc-ao-2016-a-2-transcripts and crt-co-larimer-sheriff-removed-property.
- **Statutes read in full** (official 2026 text): 13-40-108; 13-40-111; 13-40-112; 13-40-113; 13-40-113.5; 13-40-114; 13-40-115; 13-40-117; 13-40-118; 13-40-120; 13-40-122 (whole); 13-32-101(1) (both versions, until and from July 1, 2027) and (5); 13-1-505; 13-6-311; 13-6-410; 13-5-123.1; 13-5-123.2 (opening); 30-1-104(1)(a.5), (h.5), (gg), (1.5), (2); 30-1-105.5; 30-1-106 to 30-1-109; 38-12-507 (whole); 38-12-1302; 38-12-1303 (whole); 38-20-102(3); 38-20-107; 38-20-116(1)-(2).
- **Court and sheriff documents read:** both return-date sheets (2027 weekdays checked against the calendar), the money-case notice (both pages), the self-help sheet and appointment flyer, the FAQ (Q7, Q10), JDF 4 and the records sheet, the county page (hours, discretion line), the Virtual Courtrooms page, the order listing (3 pages), CJOs 25-21 (with Appendix A), 25-22, 25-34 and the Third Amended 26-01, the sheriff's Civil and Civil Fees pages.

---

## Round 1's 8 fixes

- **sheriff-writ-timing:** checked against 13-40-122 whole and 13-40-115(3). The (a.5) statement, the SSI/SSDI/Colorado Works 30 days with both exceptions, daytime execution and the 49-day expiry (115(3)) are right. One gap, below.
- **fed-notice-habitability-deposit:** checked against 38-12-507(2)(d) whole. (I)-(III) are stated right, including (III)'s good-cause and substantial-prejudice conditions. The edit left a sentence without a verb, below.
- **sheriff-writ-fee:** checked against 30-1-104(1)(gg) and (2). The two readings of the $135 and the $235 arithmetic are right (mileage is outside "actual expenses", (2)). OK.
- **fed-notice-lease-ended:** checked against 38-12-1302 and 38-12-1303 whole. The (5)(a) wording is right; the exempt list correctly leaves out the mobile home space ((2)(c) doesn't list (1)(c)). The citation wasn't updated (below).
- **fed-return-deadline:** the Webex sentence matches page 2 of the notice (no time given); the 113(1)(b) relief now carries the victim-survivor assertion, vacatur and at least seven days. OK.
- **civil-return-dates:** the landlord line avoids September 12 to 15, 2027; checked against the calendar. OK (notes wording, below).
- **records-transcripts:** the 13-6-311(1)(b), (2) sentence matches the statute. The citation and notes weren't updated (below); "has posted none" has the same reach as which-orders-govern (below).
- **which-orders-govern:** the ten-read sentence is right; the by-title list leaves out one order (below).

---

## MINOR

### crt-co-douglas-sheriff-writ-timing: MINOR

**Source.** C.R.S. 13-40-122(1)(a.5):
> If the writ of restitution concerns a residential tenant who asserts a defense pursuant to section 13-40-104 (4)(a) and provides the required documentation, any filing submitted by the plaintiff that requests a writ must include a statement that identifies the defendant as a victim-survivor of unlawful sexual behavior, stalking, domestic violence, or domestic abuse, and a statement specifying that the writ is not executable for thirty days after entry. If the writ of restitution is granted by the court, the writ must not be executable for thirty days after entry of judgment and must be executed by the officer in the daytime between sunrise and sunset.

**Problem.** The landlord line says to mark the 30-day box for SSI, SSDI or Colorado Works "and otherwise the 10-day box", then adds the victim-survivor statement. Read in order, a landlord whose tenant raised the documented victim-survivor defense (and gets no benefits) marks the 10-day box while stating 30 days, a request at odds with itself on a point the statute fixes at 30 days.

**Replace** "marking the 30-day box if the tenant receives SSI, SSDI or Colorado Works cash assistance (unless the judgment was for a substantial violation or you have five or fewer single-family rental homes and no more than five rental units in all), and otherwise the 10-day box; if the tenant raised the victim-survivor defense with the required documentation, your request for the writ must state" **with**:
> marking the 30-day box if the tenant raised the victim-survivor defense with the required documentation, or receives SSI, SSDI or Colorado Works cash assistance (for benefits only, unless the judgment was for a substantial violation or you have five or fewer single-family rental homes and no more than five rental units in all), and otherwise the 10-day box; in the victim-survivor case your request for the writ must also state

### crt-co-douglas-fed-notice-habitability-deposit: MINOR

**Source 1.** C.R.S. 38-12-507(2)(h):
> (I) If the tenant claims, but fails to prove at trial, the affirmative defense described in this subsection (2) by a preponderance of the evidence in a nonpayment eviction, and the landlord otherwise prevails on the landlord's nonpayment eviction claim, the court shall provide the tenant fourteen days to remit to the landlord or the court any amount of rent or other monetary amount due under the rental agreement that is owed to the landlord. [...] (II) If the court determines that the tenant brought the affirmative defense frivolously or for the purpose of delay, the court's judgment for possession is not subject to the fourteen-day waiting period [...]

**Problem 1.** Round 1's edit removed "expect", which governed the last clause; the landlord line now ends "..., and if the defense fails, the 14-day payment window before possession." with no verb, and without (h)'s conditions.

**Replace** ", and if the defense fails, the 14-day payment window before possession." **with**:
> ; and if the defense fails in a nonpayment case, expect the court to give the tenant 14 days to pay what is owed before it may enter judgment for possession, unless it finds the defense frivolous or for delay (38-12-507(2)(h)).

**Source 2.** C.R.S. 13-40-118:
> In all appeals from the judgment of a county court, in an action founded upon section 13-40-104 (1)(d), the defendant, at the time of the filing thereof, shall deposit with the court the amount of rent found due and specified in such judgment.

**Problem 2.** "the deposit with a tenant's appeal (13-40-118)" drops the section's limit to appeals from county court in nonpayment actions.

**Replace** "is the deposit with a tenant's appeal (13-40-118)" **with**:
> is the deposit of the rent found due when a tenant appeals a county court judgment in a nonpayment case (13-40-118)

### crt-co-douglas-fed-notice-continuances: MINOR

**Source.** C.R.S. 13-40-113.5(2):
> If the party is unable to reestablish connection, the court shall reschedule the hearing, to be held in person, for the first available date after the date of the originally scheduled hearing but no later than one week after the originally scheduled hearing, to the extent practicable.

**Problem.** The row drops "to the extent practicable" (the remote-participation row keeps it).

**Replace** "a remote party who can't reconnect gets an in-person hearing on the first available date, no later than a week after (13-40-113.5(2))" **with**:
> a remote party who can't reconnect gets an in-person hearing on the first available date, no later than a week after, to the extent practicable (13-40-113.5(2))

### crt-co-douglas-money-case-notice: MINOR

**Source 1.** C.R.S. 13-32-101(1)(c)(III.5)(B) ([Editor's note: This version of subsection (1) is effective July 1, 2027.]):
> On or after July 1, 2027, by each defendant, respondent, third-party defendant, or other party in such court not filing a cross claim or counterclaim, when a money judgment sought is less than one thousand dollars [...] a fee in the amount of seventy-five dollars.

C.R.S. 13-1-505(1)(a):
> Beginning July 1, 2027, the authority shall impose, and the court shall collect on behalf of the authority, a court security surcharge in the amount of ten dollars on the following: (I) Docket fees for specified civil actions filed in district court and county court pursuant to section 13-32-101 (1);

**Problem 1.** The row says the notice's fees "are the county court docket fees in C.R.S. 13-32-101(1)(c)(III.5)" and match the fee list, with no end date. From July 1, 2027 the (III.5) fees are $5 lower ($75/$95/$125; $80/$100/$130 with a counterclaim) and a $10 surcharge is added, so the Rev 7/25 amounts will no longer be the statute's. co-form-fees-county-civil-money already flags the change.

**Insert** after "(co-form-fees-county-civil-money)." **:**
> That holds until July 1, 2027, when the 2027 version of 13-32-101(1)(c)(III.5) lowers each of those docket fees by $5 and a $10 court security surcharge is added (13-1-505(1)(a)); recheck the notice then.

Citation: add "13-1-505(1)".

**Source 2.** Notice Regarding County Civil Money Cases, page 1:
> To all Defendants in civil cases where a money judgment is being sought: You are the defendant/respondent in this case. You have this paperwork because you are being sued, and the plaintiff is seeking a monetary judgment against you.

**Problem 2.** "served with a county court money summons" states who serves it, which the notice doesn't say (a landlord could read it as something the plaintiff must serve).

**Replace** "served with a county court money summons," **with**:
> written for defendants who have received a county court money summons,

### crt-co-douglas-sheriff-service-request: MINOR

**Source.** C.R.S. 30-1-105.5:
> (1) Except as provided in subsection (2) of this section, when any sheriff serves two or more papers on the same person, or serves papers on different persons at the same time and place in the same action, the sheriff shall charge the highest individual fee allowable pursuant to section 30-1-104 for the first process and an additional ten dollars for each subsequent process served.
> (2) If a county has adopted a zone- or zip code-based mileage fee structure, as that term is described in section 30-1-104 (1)(h.5)(II), when any sheriff serves two or more papers on the same person, or serves papers on different persons at the same time and place in the same action, the sheriff shall charge the single zone- or zip code-based mileage fee for the first process and an additional ten dollars for each subsequent process served.

**Problem.** "several papers at once are billed as above (30-1-105.5)" states (1) and drops (2), which applies in a county with ZIP-code mileage, as Douglas has. (The sheriff's page itself states both: "The sheriff shall charge the single zone or zip code based mileage based fee for the first process.")

**Replace** "several papers at once are billed as above (30-1-105.5);" **with**:
> several papers served at the same time and place in the same action are billed at the highest fee for the first and $10 for each one after (30-1-105.5(1)), and in a county with ZIP-code mileage, as here, at the single ZIP-code mileage fee for the first process and $10 for each one after (30-1-105.5(2));

### crt-co-douglas-records-transcripts: MINOR

**Source.** The row's own notes: "The 23rd JD's orders listing (3 pages, saved cjo-listing-p1..p3.html) has no order on transcripts or audio"; `crt-co-23jd-which-orders-govern` (after round 1): fourteen of the 24 orders "weren't read".

**Problem.** "the 23rd JD has posted none" is a claim about all the orders; it rests on titles for fourteen of them, the same reach round 1 corrected in which-orders-govern.

**Replace** "and the 23rd JD has posted none." **with**:
> and no posted 23rd JD order is on it by title (CJO 25-22, read, says only that official transcripts are ordered through the clerk's office).

### crt-co-23jd-which-orders-govern: MINOR

**Source.** Order listing (`cjo-listing-p3`): "23JD CJO 25-48 Delegating Powers to Clerk and Deputy Clerk Pursuant to CRPP Rule 4 Effective 1.14.25".

**Problem.** The by-title description of the fourteen unread orders doesn't cover 25-48 (clerk powers under the probate rules); the rest map to the list (25-07, 25-10, 25-12, 25-30, 25-31, 25-35, 25-39/62, 25-40 to 25-45).

**Replace** "appointments and the probate registrar, and weren't read." **with**:
> appointments, the probate registrar and the clerk's powers under the probate rules, and weren't read.

### Round 1 edits not applied: MINOR

Round 1's text edits to these rows were applied; these parts of its fixes weren't:
- `crt-co-douglas-fed-notice-lease-ended`, citation: change "C.R.S. 38-12-1302(1), 38-12-1303(1)-(3)" to "C.R.S. 38-12-1302(1), 38-12-1303(1)-(3), (5)"; notes: "38-12-1303(1)-(3) read" to "38-12-1303 read".
- `crt-co-douglas-records-transcripts`, citation: add "13-6-311(1)(b), (2)"; notes: **replace** "13-6-311 and CJD 05-03 as stated in the VERIFIED statewide row" **with** "13-6-311 read in the official 2026 text; CJD 05-03 as stated in the VERIFIED rows".
- `crt-co-douglas-civil-return-dates`, notes: **replace** "the landlord line avoids those days either way" **with** "the landlord line avoids both readings (September 12 to 15)".
- `crt-co-23jd-cjo-25-21-reporters`, notes: **replace** "Unlike the 18th's CJO 12-09, no 23rd order bars" **with** "Unlike the 18th's CJO 12-09, none of the 23rd orders read bars".
- The 49-day expiry is C.R.S. 13-40-115(3) ("shall remain in effect for forty-nine days after issuance and shall automatically expire thereafter"); 13-40-122(3) is the no-duty-to-store rule. The round 1 note on 8 rows reads "(13-40-122(1)(a.5), (3); ...)" and the decision log says "the writ expires after 49 days (122(3))". In the notes, **replace** "13-40-122(1)(a.5), (3);" **with** "13-40-122(1)(a.5); 13-40-115(3);" and correct the log line to "(13-40-115(3))". The rows' rule text and citations already cite 115(3).

---

## OK (16)

- `crt-co-douglas-clerk-filing`: hours "except for State Holidays", window, mail address, no faxes, FAQ Q7(c) and the e-filing page match; 13-40-113.5(1)(b) stated right; the landlord line is the cautious course.
- `crt-co-douglas-civil-return-dates` (rule text): both sheets match; 2027 weekday mismatch confirmed (September 12, 2027 is a Sunday; the other listed 2027 dates match their weekdays); 13-40-111(1), 112(3) and the 312(a) row stated right.
- `crt-co-douglas-fed-return-deadline`: matches both pages of the notice (image read); 13-40-111(1), 112(1), 113(1)(a)-(b), (4)(a) stated with their conditions; the "must arrive before" difference is real and sized right; default steps follow the VERIFIED rows; posting-only judgment for possession only.
- `crt-co-douglas-fed-answer-fee`: 13-32-101(1)(c)(V) and 113.5(1)(c)(II) quoted and stated right; real conflict; landlord line safe.
- `crt-co-douglas-fed-notice-lease-ended` (rule text): see round 1 fixes above.
- `crt-co-douglas-remote-participation`: county page, Virtual Courtrooms page (prior approval, 720-650-7664, Courtroom 1 no phone-in), notice items 7-8 and money notice item 8 match; 113.5(1)(a), (2) stated with "to the extent practicable"; limited to residential county court evictions.
- `crt-co-douglas-self-help`: matches the sheet (hours, address, phone, no filings by email, no attorney emails), the flyer (15-minute Webex, Tuesday and Thursday afternoons, civil money and small claims) and the county page.
- `crt-co-douglas-sc-published`: matches the search, sheet, money notice, FAQ, CJO 25-02 (Division A small claims, Magistrate Solomon) and the Third Amended 26-01 (no small claims line; county civil is Division F). The landlord line stays within co-rule-small-claims-venue-check-before-filing.
- `crt-co-douglas-sheriff-brochure-service-rules`: brochure quotes match the panels; 13-40-108(1)-(2) and 112(1)-(2), (4) stated with the victim-survivor rules; the day-after mailing correctly called stricter than the next business day; landlord line safe (two-day attempts, victim-survivor service, mailing the day after filing, venue check before small claims).
- `crt-co-douglas-sheriff-writ-execution`: matches the writ brochure panels and the Civil page; 13-40-122(1)(b)-(c) stated right.
- `crt-co-douglas-sheriff-writ-fee`: see round 1 fixes above; the landlord line is safe.
- `crt-co-douglas-sheriff-removed-property`: brochure quotes match; 13-40-122(2)-(4), 38-20-102(3)(a), 38-20-107(1)-(2) and 38-20-116(1)-(2) stated with their limits; no conflict called for property at the curb; open points left to the courts, as in the Larimer row.
- `crt-co-douglas-sheriff-pets`: brochure quote matches the panel; 13-40-122(2.5) stated in full; real conflict, sized right; landlord line correct.
- `crt-co-23jd-cjo-25-21-reporters` (rule text): matches CJO 2025-21 and Appendix A items 1-3 and 7; silent on county court, as stated. (Notes: see "Round 1 edits not applied".)
- `crt-co-23jd-cjo-25-34-closures`: matches sections I.A-C and II.A; time counting matches co-rule-306-a-time-computation.
- `crt-co-23jd-cjo-25-22-devices`: matches the courtroom, hallway, official record, exceptions and violations sections.

