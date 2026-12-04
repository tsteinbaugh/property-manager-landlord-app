# Independent check, round 1: Jefferson County Court, Small Claims Division, 1st JD, Jefferson County Sheriff

Staging file: `legal-tracker/research/staging/court-jefferson.csv` (21 rows). Checked 2026-12-03, from disk only (no fetches). The CSV was not edited. The drafter's log and the rows' wording were not taken as given.

**Counts: 21 checked. OK 10, MINOR 9, SERIOUS 2.**

SERIOUS: `crt-co-jefferson-sheriff-summons-service`, `crt-co-jefferson-sheriff-notice-service`.

MINOR: `crt-co-jefferson-sc-response-form`, `crt-co-jefferson-fed-mediation`, `crt-co-jefferson-fed-instructions-served`, `crt-co-jefferson-money-case-procedure`, `crt-co-jefferson-pro-se-filing`, `crt-co-jefferson-courtroom-basics`, `crt-co-jefferson-div-h-settings`, `crt-co-jefferson-sheriff-writ-fee`, `crt-co-jefferson-fed-return-date`.

What I did for every row:
- **Quotes.** Split each quote on `[...]`, collapsed whitespace, folded curly quotes and dashes, applied NFKC, and searched each piece in `~/court-corpus-build/CO/courts/jefferson/txt/` and `ocr/`, the rest of `~/court-corpus-build/CO/` (including `rules/lexis/crcp-369.txt` and `forms/list-fees.html`, tags stripped) and the official C.R.S. 2026 titles 13 and 30. **All 80 pieces found verbatim**, 0 missing.
- **Scans.** CJO 2016-13 (3 pp.), 2017-10 (3 pp.) and 2022-03 (6 pp.) rendered at 100 dpi (`pdftoppm -r 100`) and read as images. Every quoted line matches the page image (2016-13 p. 2 and p. 3; 2017-10 p. 2; 2022-03 pp. 1, 2, 5). The rows' paraphrases of the orders' exceptions (2016-13's Jefferson bond and Gilpin mail rules; 2017-10's public-office payment exception, CJD 05-03 control clause and Chief Judge exceptions) match the images.
- **Related ids.** Every `crt-`/`co-` id named in a rule or notes exists in `court-rules-CO.csv` or the staging file. I read the rule text of the pointed-to statewide rows used below.
- **Higher law read in full** (official C.R.S. 2026 on disk): 13-1-127; 13-6-410; 13-32-101(1) (both versions), (9), (10); 13-40-107; 13-40-107.5(1)-(3); 13-40-108; 13-40-111; 13-40-112; 13-40-113(1)-(3); 13-40-113.5; 13-40-115; 13-40-122; 30-1-104 (all of (1), (1.5), (2)); 30-1-105.5; 30-1-106; 30-1-107; 30-1-108; 30-1-109; 30-1-116. C.R.C.P. 369 (`rules/lexis/crcp-369.txt`).
- **Court and sheriff documents read in full:** the three eviction instruction sheets, the Evictions and Civil Information page, the FED packet (Jefferson pages), the Division H money procedure, both money case sheets, the Notice to Set Hearing, the Hearing Setting Schedule (Division H line), the standing order on interrogatories, the corporate officer motion, the Clerk of Court, location, county, Local Forms and Free Legal Clinics pages (relevant sections), Courtroom Basics, JDF 250 (Response Only), JDF 4, the sheriff's Civil Process and Eviction Process pages.

---

## SERIOUS

### crt-co-jefferson-sheriff-summons-service: SERIOUS

**Source.** C.R.S. 13-40-112(1)-(2):
> If a defendant provides the plaintiff with written or actual notice that the defendant is a victim-survivor of unlawful sexual behavior, stalking, domestic violence, or domestic abuse, the plaintiff shall only perfect service through personal service to the defendant who provided the written or actual notice.

> In addition, the plaintiff shall mail, no later than the next business day following the day on which the plaintiff files the complaint, a copy of the summons, or, in the event that an alias summons is issued, a copy of the alias summons, and a copy of the complaint to the defendant at the premises by postage prepaid, first-class mail.

C.R.S. 13-40-115(1):
> The court may also continue the case for further hearing from time to time and may issue alias and pluries summonses until personal service upon the defendant is had.

**What the row says.** "For a landlord: ... if the summons is posted, mail the summons and complaint first-class to the tenant at the premises by the next business day after filing; serve at least 7 days before the return date."

**Problems.**
1. The mailing deadline runs from filing, the next business day. Whether the server will have to post isn't known by then (posting comes only after diligent attempts at personal service). A landlord who waits to see whether the summons is posted will usually miss the deadline. The cautious course is to mail in every case.
2. The landlord line drops the victim-survivor rule (personal service only), which the rule text states.
3. Smaller: "The page gives none of these conditions" overstates; the page does say the landlord "should" mail a copy. And "matches the statute" for possession-only after posting leaves out 13-40-115(1)'s continuance and further summonses until personal service, after which the court decides rent and damages in the same case (crt-co-posting-possession-only says so).

**Replace** "The page gives none of these conditions. The statute controls. Its statement that a posted case decides only possession matches the statute (13-40-115(1)-(2); crt-co-posting-possession-only), and in Jefferson" **with**:
> The page says only that the landlord "should" mail a copy and gives none of the other conditions. The statute controls. Its statement that a posted case decides only possession matches the statute in part: after service by posting only, the court enters judgment for possession, but it may also continue the case and issue further summonses until personal service is made, and then decide rent and damages (13-40-115(1)-(2); crt-co-posting-possession-only). In Jefferson

**Replace** the "For a landlord:" sentence **with**:
> For a landlord: in every case, mail the summons and complaint first-class to the tenant at the premises no later than the next business day after filing the complaint, since whether posting will be needed isn't known by then; have the server try personal service first and record the attempts, and if the tenant has given notice of being a victim-survivor, have that tenant served only personally; serve at least 7 days before the return date.

### crt-co-jefferson-sheriff-notice-service: SERIOUS

**Source.** C.R.S. 13-40-108(2):
> If a tenant provides the landlord with written or actual notice that the tenant is a victim-survivor of unlawful sexual behavior, stalking, domestic violence, or domestic abuse, the landlord shall make all reasonable efforts to perfect service described in subsection (1) of this section through personal service to the tenant who provided the written or actual notice. If personal service cannot be perfected after three attempts, the landlord shall perfect service by posting a copy of the notice in a conspicuous place on the premises and by serving the notice to the tenant through certified mail or through any commercial mail courier if the notice includes a receipt or other documentation demonstrating proof of delivery.

**What the row says.** The rule text states (2) correctly, but the line a landlord acts on is: "For a landlord: hand the notice to the tenant or leave it with a household member older than fifteen; post it only after trying personal service on two separate days with no one there, and record each attempt."

**Problem.** The landlord line drops (2). A landlord following it for a tenant who has given victim-survivor notice may leave the notice with a household member (possibly the person the tenant fears), or post after two days and not send it by certified mail or courier. This is the highest-stakes row in the set. The rest of the row checks against 13-40-108(1) and is sized right ("Posting on the door as a first choice doesn't meet the statute").

**Replace** the "For a landlord:" sentence **with**:
> For a landlord: hand the notice to the tenant or leave it with a household member older than fifteen; post it only after trying personal service on two separate days with no one there, and record each attempt. If the tenant has given written or actual notice of being a victim-survivor, make every reasonable effort to serve that tenant personally (not through a household member); only after three failed attempts, post the notice and also send it by certified mail or a commercial courier with proof of delivery.

---

## MINOR

### crt-co-jefferson-sc-response-form: MINOR

**Source.** C.R.S. 13-32-101(1)(c)(III.5)(A):
> by each plaintiff, petitioner, third-party plaintiff, and party filing a cross claim or counterclaim, when a money judgment sought is less than one thousand dollars and such action is commenced in a court of record of appropriate limited jurisdiction, a fee in the amount of eighty-five dollars.

((C) is $105, (E) $135; (1)(d) is "a fee of two hundred thirty-five dollars" in district court.) C.R.S. 13-32-101(9):
> Beginning January 1, 2025, the court shall collect the equal justice fee on filings specified in subsection (1) of this section in the amount of thirty dollars on civil actions filed in district court and ten dollars on civil actions filed in county court, except for filings in small claims court

**Problem.** The row cites 13-32-101(1)(c)(III.5) and (1)(d) for $95/$115/$145 and $265, and calls the form's figures out of line with the statute. The form's $85/$105/$135 and $235 are the statute's docket fees exactly; the fee list's totals add the (9) equal justice fee. The conclusion (the tenant pays the fee list's totals) stands; the attribution is wrong. The notes also say 13-32-101 wasn't re-read.

**Replace** "Its removal filing fees, County $85 (under $999.99), $105 ($1,000 to $14,999.99) and $135 ($15,000 to $25,000) and District $235, don't match the Judicial Branch's current fee list: County civil $95, $115 and $145 (C.R.S. 13-32-101(1)(c)(III.5); co-form-fees-county-civil-money) and District civil $265 (13-32-101(1)(d)). The fee list, which follows the statute, controls." **with**:
> Its removal filing fees, County $85 (under $999.99), $105 ($1,000 to $14,999.99) and $135 ($15,000 to $25,000) and District $235, are the docket fees in C.R.S. 13-32-101(1)(c)(III.5)(A), (C), (E) and (1)(d), but leave out the equal justice fee the court has collected since January 1, 2025 on county civil ($10) and district civil ($30) filings outside small claims (13-32-101(9)). The Judicial Branch's fee list adds it: County civil $95, $115 and $145 (co-form-fees-county-civil-money) and District civil $265. The fee list's totals control.

Citation: add "(9)" after "(1)(d)". Notes: replace "13-32-101 not re-read here; the fee list cites it." with "C.R.S. 13-32-101(1)(c)(III.5), (IV), (1)(d) and (9) read in the official 2026 text."

### crt-co-jefferson-fed-mediation: MINOR

**Source.** `eviction-instructions-pro-se.txt`, Landlords:
> 1. You are expected to mediate prior to your eviction trial.

**Problem.** "register as soon as the case is filed if mediation is wanted" reads the court's expectation as optional.

**Replace** "For a landlord: register as soon as the case is filed if mediation is wanted;" **with**:
> For a landlord: the court expects both sides to mediate before the eviction trial, so register as soon as the case is filed and mediate before the trial;

### crt-co-jefferson-fed-instructions-served: MINOR

**Source.** The Evictions and Civil Information page lists three sheets: "Jefferson County Eviction Instructions for Parties Without Attorneys", "Jefferson County Eviction Instructions for Tenants" and "Jefferson County Eviction Instructions for Attorneys". The tenant sheet (media/8453) is headed "JEFFERSON COUNTY EVICTION INSTRUCTIONS" and tells tenants "you will be able to talk to your landlord's attorney". The attorney sheet: "you are required to serve the “Jefferson County Eviction Instructions” for tenants".

**Problem.** The row never names the tenant sheet, which is the document the attorney sheet points to, and doesn't cite it.

**Replace** "require a landlord's attorney to serve the 'Jefferson County Eviction Instructions' for tenants along with the summons and the eviction package." **with**:
> require a landlord's attorney to serve the 'Jefferson County Eviction Instructions' for tenants (the court's one-page Jefferson County Eviction Instructions for Tenants, media/8453) along with the summons and the eviction package.

**Replace** "For a landlord: as the cautious course, serve the court's instructions for parties without attorneys with the summons" **with** "For a landlord: as the cautious course, serve the court's instructions for parties without attorneys (or, with an attorney, the instructions for tenants, media/8453) with the summons". Citation: add "Jefferson County Eviction Instructions for Tenants (media/8453);".

### crt-co-jefferson-money-case-procedure: MINOR

**Source.** `money-case-advisement.txt`: "1. The Jefferson County Procedure Advisement sheet needs to be served along with the summons." The Evictions and Civil Information page links this very document (media/14735) as "Money Case Advisement", and media/8459 as "Money Case Procedures for Attorneys".

**Problem.** Which sheet is the "Procedure Advisement sheet" isn't published (the notes say so). The landlord line says only "serve the advisement".

**Replace** "For a landlord: serve the advisement with the summons at least 14 days before the return date;" **with**:
> For a landlord: since no page says which sheet is the "Procedure Advisement sheet", serve both the Division H procedure (linked as "Money Case Advisement", media/14735) and the Procedure for Civil Money Cases sheet (media/8459) with the summons at least 14 days before the return date;

### crt-co-jefferson-pro-se-filing: MINOR

**Sources.** C.R.S. 13-40-113.5(1)(b):
> If either party is pro se, the party may file a motion or other documents, including, but not limited to, evidence or additional documentation, electronically through an e-filing system.

VERIFIED `co-cjd-11-01-efile-return-date`: "the cautious course is to e-file at least 7 business days before the return date."

**Problems.** The statewide sentence gives only the tenant's e-filing right, and the landlord line leaves out e-filing in an eviction, although the location page links pro se e-filing for eviction cases. The CJD 11-01 pointer drops the statewide row's cautious 7 business days.

**Replace** from "Statewide: a pro se tenant may e-file an answer" to the end of the rule **with**:
> Statewide, in a county court residential eviction: a pro se tenant may e-file an answer, and either party without an attorney may e-file motions and other documents; the court serves a pro se tenant's paper filings on the landlord; and the court charges a defendant no fee for any filing (C.R.S. 13-40-113.5(1)(b), (c)(II), (e)). A county court case started by e-filing must be e-filed no later than 7 days before the return date, and the cautious course is 7 business days (co-cjd-11-01-efile-return-date). For a landlord: file in person, by mail or through the drop box, or in a residential eviction through e-filing for parties without attorneys (a mailed filing must arrive by its deadline), never by email; keep a date-stamped copy.

### crt-co-jefferson-courtroom-basics: MINOR

**Source.** `courtroom-basics.raw.txt`: "Hearsay – Evidence not seen or heard firsthand by the witness. ... Hearsay is not allowed as evidence." VERIFIED `crt-co-small-claims-procedure`: the small claims judge or magistrate "is not bound by formal procedure, pleading or technical evidence rules".

**Problem.** The row states the brochure's hearsay line as a rule without qualification, then tells the landlord to bring a rent ledger (a business record, which the rules of evidence let in under an exception).

**Replace** "Statements by a party without an attorney that aren't testimony are not evidence, and hearsay is not allowed." **with**:
> The brochure also says statements by a party without an attorney that aren't testimony are not evidence, and that hearsay is not allowed as evidence (a simplification: the rules of evidence have exceptions, for example for business records, and small claims isn't bound by technical rules of evidence, crt-co-small-claims-procedure).

### crt-co-jefferson-div-h-settings: MINOR

**Source.** C.R.S. 13-40-113.5(1)(a):
> The court shall allow either party and any witness to choose to appear in person or remotely by phone or video on a platform designated by the court at any return, conference, hearing, trial, or other court proceeding.

**Problem.** The row says contempt citation hearings are "in person" and points to the interrogatories row, which covers any Jefferson County Court judgment, including an eviction judgment for rent. In a residential eviction case the remote-appearance right reaches a contempt hearing too. (The notes say the right doesn't reach the money-case lines; it does reach this one when the judgment came from an eviction.)

**Replace** "are Tuesday to Thursday at 8:30 a.m., in person, with the hearing date written on the citation." **with**:
> are Tuesday to Thursday at 8:30 a.m., in person, with the hearing date written on the citation; in a residential eviction case filed in county court either party may still choose to appear remotely at any hearing, a contempt hearing included (13-40-113.5(1)(a)).

### crt-co-jefferson-sheriff-writ-fee: MINOR

**Source.** C.R.S. 30-1-104(2):
> Subject to the limitations contained in this section, the fee for each type of service shall be fixed by ordinance or resolution.

**Problem.** "whether a flat fee meets (gg) is for the courts" frames the set fee itself as the question; the statute expects set fees. The open questions are the missing accounting and the mileage charged for both posting and execution at one location.

**Replace** "The statute controls; whether a flat fee meets (gg) is for the courts." **with**:
> The statute controls. Section 30-1-104(2) has the fee for each type of service fixed by ordinance or resolution, subject to the section's limits, so a set fee isn't itself the gap; whether charging it without the detailed accounting, or charging ZIP-code mileage for both posting and execution at one location, meets (gg) is for the courts.

### crt-co-jefferson-fed-return-date: MINOR

**Source.** `eviction-instructions-pro-se.txt`, Landlords: "4. If the tenant files an answer, the clerk will contact you to schedule your trial according to statute." The tenant sheet: "7. After you file the answer, the clerk will contact you to schedule the eviction trial."

**Problem.** "according to statute" is told to the landlord, not to the tenant.

**Replace** "a tenant who answers is told the clerk will contact the parties to schedule the trial 'according to statute'." **with**:
> if the tenant answers, the clerk contacts the parties to schedule the trial (the landlord section says 'according to statute').

---

## OK (no change)

- `crt-co-jefferson-fed-default-motion`: quotes, 13-40-111(1) close-of-business rule, CJO 2022-03 "not prior to the return date" consistent; landlord line safe.
- `crt-co-jefferson-interrogatories-standing-order`: standing order and C.R.C.P. 369(d), (f), (g) quoted and described correctly (pattern interrogatories only; 14 days from service vs. receipt); the "later of" landlord line is the cautious course.
- `crt-co-jefferson-corporate-officer-motion`: matches 13-1-127(1)(a), (1)(i), (2)(a)-(b), (2.3), and the 13-6-407 carve-out.
- `crt-co-jefferson-self-help`: hours, clinic waiver window and contacts match the pages.
- `crt-co-jefferson-interpreter`: matches the sheet and the Clerk of Court page.
- `crt-co-jefferson-sheriff-service-request`: fees, ZIP mileage and 30-1-104(1)(a.5), (c.5), (g), (h.5), 30-1-106(2), 30-1-109, 30-1-116(1) stated correctly; the $10 second serve agrees with 30-1-105.5.
- `crt-co-jefferson-sheriff-writ-execution`: page and 13-40-115(3), 13-40-122(1)-(3), (2.5) stated correctly; "and all other occupants" left to the court.
- `crt-co-1jd-transcripts-no-audio`: CJO 2017-10 (image-checked), JDF 4 and 13-6-410 match; the gap is sized right and the order's own CJD 05-03 control clause is kept.
- `crt-co-1jd-cjo-2016-13-closures`: image-checked; Jefferson bond and Gilpin exceptions kept.
- `crt-co-1jd-cjo-2022-03-efiling`: image-checked; the gap with 13-40-113.5(1)(b), (e) is sized right (residential evictions in county court only).
