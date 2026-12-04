# Independent check, round 2: Jefferson County Court, Small Claims Division, 1st JD, Jefferson County Sheriff

Staging file: `legal-tracker/research/staging/court-jefferson.csv` (21 rows). Checked 2026-12-03, from disk only (no fetches). The CSV was not edited. Round 1's report and the drafter's notes were not taken as given.

**Counts: 21 checked. OK 16, MINOR 5, SERIOUS 0.**

MINOR: `crt-co-jefferson-div-h-settings`, `crt-co-jefferson-courtroom-basics` (both from round 1's fixes), `crt-co-1jd-transcripts-no-audio`, `crt-co-jefferson-sc-response-form`, `crt-co-jefferson-sheriff-writ-execution`.

What I did:
- **Quotes.** Split every quote on `[...]`, normalized (NFKC, whitespace, curly quotes and dashes) and searched each piece in `~/court-corpus-build/CO/courts/jefferson/txt/` and `ocr/`, the rest of `~/court-corpus-build/CO/` (C.R.C.P. Lexis texts, `forms/list-fees.html` tags stripped) and C.R.S. 2026 titles 13 and 30. **All 80 pieces verbatim**, each in the document the row cites.
- **Scans.** Rendered CJO 2016-13 (pp. 2-3), CJO 2017-10 (pp. 1-3) and CJO 2022-03 (pp. 1, 5) at 100 dpi and read the images; the standing order on interrogatories at 60 dpi (it is signed). Quoted lines match the images.
- **Ids.** Every `crt-`/`co-` id in a rule, note or citation exists in `court-rules-CO.csv` or the staging file; the statewide rows pointed to were read and agree with how the Jefferson rows use them.
- **Statutes read in full** (official C.R.S. 2026): 13-1-127(1)-(2.3); 13-6-410; 13-32-101(1)(c)(III.5)(A)-(F), (IV), (V), (1)(d), (9), (10); 13-40-108; 13-40-111(1); 13-40-112; 13-40-113; 13-40-113.5; 13-40-115; 13-40-122(1)-(3); 30-1-104 (all); 30-1-105.5; 30-1-106; 30-1-109; 30-1-116. C.R.C.P. 316.5(b), 369 (Lexis text on disk).
- **Court and sheriff documents read in full:** the three eviction instruction sheets, the three money-case sheets, Notice to Set Hearing, standing order, corporate officer motion, JDF 250 (Response Only), JDF 4, Courtroom Basics, the location, Clerk of Court, county, Local Forms, Evictions and Civil Information and Free Legal Clinics pages, the sheriff's Civil Process and Eviction Process pages.

**Round 1's 11 fixes:** 9 are accurate against their sources with nothing dropped (summons service, notice service, sc-response-form fees, mediation, instructions served, money-case procedure, pro se filing, writ fee, return date). The 13-32-101 arithmetic checks: $85/$105/$135 + $10 = $95/$115/$145; $235 + $30 = $265; (9) excludes small claims. Two fixes left a small problem (below).

---

## MINOR

### crt-co-jefferson-div-h-settings: MINOR (round 1 fix)

**Source.** C.R.S. 13-40-113.5(1)(a):
> Either party and any witness may elect to change how the party or witness intends to participate by contacting the court; except that, if a party or witness contacts the court within forty-eight hours of the scheduled appearance, the court has discretion whether to approve the party or witness's requested change in participation.

**Problem.** The applied fix ("either party may still choose to appear remotely at any hearing, a contempt hearing included") now contradicts the row's notes, which still say the money case procedure is one "which a residential eviction's remote-appearance right (13-40-113.5) doesn't reach". The fix also drops the 48-hour limit.

**Replace** in rule "a contempt hearing included (13-40-113.5(1)(a))." **with**:
> a contempt hearing included, though a change asked for within 48 hours of the hearing is at the court's discretion (13-40-113.5(1)(a)).

**Replace** in notes "the contempt and 2-hour lines are in the money case procedure, which a residential eviction's remote-appearance right (13-40-113.5) doesn't reach." **with**:
> the contempt and 2-hour lines are in the money case procedure; in a residential eviction case filed in county court the remote-appearance right (13-40-113.5(1)(a)) still reaches those hearings.

### crt-co-jefferson-courtroom-basics: MINOR (round 1 fix)

**Source.** `courtroom-basics.raw.txt`: "Hearsay – Evidence not seen or heard firsthand by the witness. ... Hearsay is not allowed as evidence." VERIFIED `crt-co-small-claims-procedure`: the judge or magistrate "is not bound by formal procedure, pleading or technical evidence rules".

**Problem.** The fix adds "the rules of evidence have exceptions, for example for business records". That is correct as general law, but no Colorado Rule of Evidence is on disk or cited. Under the official-text rule, the row shouldn't state a rule it hasn't read.

**Replace** "(a simplification: the rules of evidence have exceptions, for example for business records, and small claims isn't bound by technical rules of evidence, crt-co-small-claims-procedure)" **with**:
> (a simplification: small claims isn't bound by technical rules of evidence, crt-co-small-claims-procedure; in an eviction or county civil trial, whether a record such as a rent ledger is admitted is for the judge under the Colorado Rules of Evidence, not read here)

### crt-co-1jd-transcripts-no-audio: MINOR (round 1 OK)

**Source.** CJO 2017-10, p. 2 (page image):
> No draft transcripts, disks containing draft, partial or completed transcripts, or any other form of "transcript" shall be provided to any person, unless done so pursuant to CJD 05-03, Section V(E).

The order quotes V(E)(2) of the 2017 directive on p. 2: "Copies of all or part of tapes or digital records (CD-ROM) may be ordered in those districts that are able to provide this service."

**Problem.** The row says "no draft transcripts or disks are provided" without the order's own exception. That exception is what a small claims appellant would use to get the recording, so it bears on the 13-6-410 gap.

**Replace** "no draft transcripts or disks are provided, requests to listen" **with**:
> no draft transcripts or disks are provided unless under CJD 05-03, Section V(E), requests to listen

### crt-co-jefferson-sc-response-form: MINOR (round 1 OK)

**Source.** `local-forms-and-legal-resources.txt` lists "Motion to Quash Service of Summons and Complaint" and "Affidavit of Mailing (used when mailing Writ of Garnishment - Pending Levy to Debtor)". Both Jefferson local forms have small claims in their caption boxes: `motion-to-quash.raw.txt` "Small Claims Court / County Court / District Civil ... REVISED 11/17/26"; `affidavit-of-mailing-garnishment.raw.txt` "Small Claims / District Court / County Court ... Revised 6-30-26".

**Problem.** "publishes nothing of its own on small claims except a 'Small Claims JDF 250 (Response Only)' form" overstates it.

**Replace** "Jefferson County Court publishes nothing of its own on small claims except a 'Small Claims JDF 250 (Response Only)' form (R1-24) on its Local Forms page," **with**:
> Jefferson County Court publishes no small claims procedures of its own. Its Local Forms page has a 'Small Claims JDF 250 (Response Only)' form (R1-24), and two local forms usable in small claims as well as county and district court (the Motion to Quash Service of Summons and Complaint and the Affidavit of Mailing for a writ of garnishment),

### crt-co-jefferson-sheriff-writ-execution: MINOR (round 1 OK)

**Source.** `sheriff-evictions.txt`:
> If only a portion of a property is to be evicted, this should be specified on your paperwork ... If only certain occupants are to be evicted while others will remain, this should also be specified on your paperwork

**Problem.** The row turns "should" into "must".

**Replace** "an eviction of only part of a property or only some occupants must be specified on the paperwork." **with**:
> an eviction of only part of a property or only some occupants should be specified on the paperwork.

---

## OK (no change)

- `crt-co-jefferson-sheriff-summons-service` (round 1 fix): matches 13-40-112(1)-(3) and 13-40-115(1)-(2); the landlord line is safe (mail in every case by the next business day; victim-survivor tenant served only personally).
- `crt-co-jefferson-sheriff-notice-service` (round 1 fix): matches 13-40-108(1)-(2), including "Except as provided in subsection (2)" and the courier proof-of-delivery condition.
- `crt-co-jefferson-fed-mediation` (round 1 fix): both the tenant and landlord sections say "You are expected to mediate"; 316.5(b) quoted correctly.
- `crt-co-jefferson-fed-instructions-served` (round 1 fix): media/8453 is the tenant sheet linked from the Evictions page; the cautious course is sound.
- `crt-co-jefferson-money-case-procedure` (round 1 fix): media numbers 14735/8459/15688 match SOURCES.txt and the page links; serving both sheets is the cautious course.
- `crt-co-jefferson-pro-se-filing` (round 1 fix): matches 113.5(1)(b), (c)(II), (e) and the VERIFIED CJD 11-01 row; the location page does link "Pro-Se E-Filing for Domestic and Eviction cases".
- `crt-co-jefferson-sheriff-writ-fee` (round 1 fix): matches 30-1-104(1)(gg), (2) and 30-1-109; the gap is sized right.
- `crt-co-jefferson-fed-return-date` (round 1 fix): matches all three sheets, 13-40-111(1), 113(1)(a), (4)(a), (a.5) and 113.5(1)(a).
- `crt-co-jefferson-fed-default-motion`: matches the sheets, 13-40-111(1) and the Blank Return Docket "(for attorney use only)" label.
- `crt-co-jefferson-interrogatories-standing-order`: the order is signed; 369(d), (f), (g) are quoted verbatim; the "later of" landlord line is the cautious course.
- `crt-co-jefferson-corporate-officer-motion`: matches 13-1-127(1)(a), (1)(i), (2)(a)-(b), (2.3) and the "Except as otherwise provided in section 13-6-407" carve-out.
- `crt-co-jefferson-self-help`: the hours conflict (1:30 vs 3:30 p.m.) is reported, not resolved; the clinic window and contacts match.
- `crt-co-jefferson-interpreter`: matches the sheet and the Clerk of Court page.
- `crt-co-jefferson-sheriff-service-request`: fees, the ZIP examples, the payment methods and 30-1-104(1)(a.5), (c.5), (g), (h.5)(II), 30-1-106(2), 30-1-109, 30-1-116(1) all stated correctly.
- `crt-co-1jd-cjo-2016-13-closures`: image-checked; the Jefferson bond and Gilpin mail exceptions are kept.
- `crt-co-1jd-cjo-2022-03-efiling`: image-checked (pp. 1, 5); the gap with 113.5(1)(b), (e) is sized right (residential evictions in county court only).

(16 rows OK: 8 of the 11 rows round 1 fixed, and 8 of the 10 rows it called OK. The sc-response-form fee fix is exact; that row is MINOR only for its opening line.)
