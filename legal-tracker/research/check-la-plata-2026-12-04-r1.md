# Independent check, round 1: La Plata County Court, Small Claims Division, 6th JD, La Plata County Sheriff

Staging file: `legal-tracker/research/staging/court-la-plata.csv` (16 rows, all NEEDS_REVIEW). I checked it on 2026-12-04 from disk only. I fetched nothing and didn't edit the CSV. I didn't draft the rows. I read every row in full, including `quote`, `citation` and `notes`.

**Counts: 16 checked. OK 8, MINOR 8, SERIOUS 0.**

MINOR: `crt-co-6jd-ao-2005-8-recordings`, `crt-co-6jd-ao-2021-24-devices`, `crt-co-la-plata-sheriff-civil-service`, `crt-co-la-plata-sheriff-notice-sheet`, `crt-co-la-plata-sheriff-eviction-service`, `crt-co-la-plata-sheriff-writ-timing`, `crt-co-la-plata-sheriff-collection-fees`, `crt-co-la-plata-sc-not-published`.

What I did:
- **Quotes.** I used my own script, not the drafter's. It splits each quote on `[...]`, applies NFKC, folds curly quotes and dashes, and collapses whitespace. It then searches for each piece in:
  - `courts/la-plata/txt/`, `ocr/` and `chrome/`;
  - the Douglas copy of the E-Filing for Non-Attorneys page;
  - `rules/lexis/`;
  - C.R.S. 2026 titles 13, 30 and 38.

  All 153 pieces were found verbatim. I machine-checked the five new quote pieces proposed below the same way, and all five are in the official text: 13-40-104(1)(e.5)(II) twice, C.R.C.P. 515(a), 30-1-105.5(2) and 30-1-104(1)(z).
- **Related ids.** Every `crt-`, `co-` and `edu-` id in `rule` and `notes` exists in `court-rules-CO.csv` or the staging file (0 missing). Every "old" text below occurs exactly once in its row and field.
- **Sheriff transcripts.** Only the transcripts are on disk (`chrome/sheriff-civil-fees.txt`, `sheriff-evictions.txt`, `sheriff-request-form.txt`), so I couldn't compare them with the PDFs' page images. I treated them as the source text, as instructed. One thing about them matters to the rows. The fee transcript is headed "Rows relevant to landlord cases, as printed", and its legend names a "Restraining Order" category with no line in the transcript. So it is an excerpt, and the rows' statements that the list has *no* line of a kind (mileage, levy, custody, sale, commission, small claims) can't be checked on disk. The fixes below say so in `notes`. The request-form transcript is a summary with two verbatim passages, and the rows quote only those two passages.
- **Sources read in full:**
  - La Plata pages: the county page, the location page, Judges and Staff, Virtual Courtrooms, Collections D06, the three search pages, and the sheriff's Civil Process page;
  - the Chief Judge Orders listing, all 3 pages (21 items; the dates and county tags match the rows);
  - orders 2021-24, 2021-15 and 2021-22 (OCR), and 2005-8 pages 1-3 (fresh OCR plus the embedded text layer for the dates);
  - all three sheriff transcripts.
- **Higher law read** (official 2026 C.R.S. and the saved rules):
  - C.R.S. 13-6-410; 13-40-104 (whole, with its Source note); 13-40-106; 13-40-107.5(4)(a); 13-40-108; 13-40-112 (with its Source note); 13-40-113.5; 13-40-115; 13-40-117; 13-40-118; 13-40-122(1)-(3) (with its Source note);
  - C.R.S. 30-1-101(1); 30-1-104 (whole); 30-1-105.5; 30-1-106; 30-1-109; 30-1-116;
  - C.R.C.P. 306(a), 341(a)-(b), 411(b), 507, 511(b), 515.
- **Conflicts.** Each is sized right, and in each the higher rule controls:
  - remote participation against 113.5(1)(a), (2) and 113(4)(c), limited to residential county court evictions;
  - 2005-8 against 13-6-410, limited to small claims appeals;
  - 2021-15's minute order against 341(a)(1)'s two-dismissal rule;
  - the e-filing fee-waiver bar against 113.5(1)(b), left for the courts;
  - the sheriff's three-day demand, "used only when the tenant has failed", and the short contents list, against 13-40-104, 106 and 38-12-1303;
  - posting "if no money judgment is sought" and "five working days", against 112(2)-(4) and 115(1)-(2);
  - the writ sheet's omissions against 122(1)(a), (a.5), (b) and 115(3);
  - "each attempted service" against (a.5) and (h.5).

  No lower layer switches off a higher one.
- **The drafter's questions:**
  - **2021-15.** The row rightly calls the minute order's "without prejudice" a conflict with 341(a)(1). The order makes the motion a 341(a)(1) notice, and a second notice is an adjudication on the merits whatever the label says. Its reading of "before filing or service by the adverse party of an answer, whichever first occurs" is right. Its reach to FED cases is rightly put through `crt-co-fed-civil-rules-apply`, and the notes say article 40 wasn't searched beyond that.
  - **Closures.** It is right to treat a 3:00 early close as an ordinary day. 306(a)(2) speaks of a day "when the court is closed".
  - **2005-8.** It is right to report the CD charges as the form's. But the form is undated, not "2005" (it names AO 2005-8, so it is no older than the order), and the rule should say so (fix below).
  - **Sheriff civil service.** The row no longer says too much now that the PDFs are read, but it drops 105.5(2) (fix below).
  - **"Each attempted service".** It is sized right: it fits as per-trip mileage or the $20 return, and doesn't fit as a further $35.
  - **Writ fee.** It is right not to call the per-hour rate a conflict while the number of deputies is unpublished. The $155 sum and the $275 example are correct.
  - **Eviction service.** "Mail in every case" is the right cautious course. The citation slips ("13-40-12", "38-40-112", the return cited to 113) are read rightly.
  - **Garnishment.** (g) rightly covers a writ of continuing garnishment, which is served on the garnishee.

---

## FINDINGS

### crt-co-6jd-which-orders-govern: OK

The listing's 21 items run 2005 to 2023. Each is tagged Archuleta, La Plata and San Juan, and the dates match (2021-24 10/14/2021, 2021-21 and 2021-22 09/29/2021, 2021-15 06/10/2021, 2022-2 01/13/2021). 2021-21 is limited to domestic relations, as the row says. The courthouse addresses match Collections D06. "No results found." is rightly called weak evidence.

### crt-co-6jd-ao-2005-8-recordings: MINOR (the recording form is undated and isn't flagged as possibly out of date in `rule`)

2005-8 (fresh OCR) and the attached form:
> Done this 25h aav or [...] 2005.

> LaPlata Combined Court Digital Recording Request Form and Transcript Policy
> Sixth Judicial District Administrative Order No. 2005-8 prohibits copies of all or part of tapes or digital records unless good cause shown and ordered by the court.

The order is dated 2005. The recording form carries no date: it names the order and FTR, so it is no older than the order. The rule states the form's $10 and $35 charges with no hint that they may not be current; the notes have it, but `rule` is what the landlord reads. The landlord line rightly doesn't rely on CDs.

These are all correct:
- the order's points;
- 2021-22;
- the 13-6-410 conflict, limited to small claims appeals;
- 13-40-117(1), 13-40-118 ("an action founded upon section 13-40-104 (1)(d)") and 411(b)'s 42 days.

In `rule`, replace:
> The La Plata Combined Court recording request form attached to the order repeats
with:
> The undated La Plata Combined Court recording request form attached to the order (no current La Plata page restates it) repeats

In `notes`, replace:
> The recording form and transcript request form are 2005 attachments
with:
> The recording form (undated; it names AO 2005-8, so it is no older than the order) and the transcript request form are attachments to the 2005 order

### crt-co-6jd-ao-2021-24-devices: MINOR (the exclusions are cut short, though the row covers San Juan hearings)

2021-24 (OCR):
> This Order does not apply to the first floor of the San Juan County Courthouse, the San Juan County Manager's Office, the offices and chambers of the United States District Court, the United States Marshal's Office, or La Plata County offices in the La Plata County Courthouse.

The row lists only two of the five exclusions, but its landlord line speaks to Archuleta and San Juan hearings too. These all match the order:
- the courtroom rules (muted; written use if not disruptive and not restricted; no photos, recordings or streaming except by security and court personnel; no calls unless authorized);
- the other-area rule;
- the banned devices;
- the federal-courtroom rule;
- enforcement under C.R.C.P. 107.

In `rule`, replace:
> but not the La Plata County offices or the federal court's offices in the La Plata courthouse)
with:
> but not the La Plata County offices, the federal court's offices and chambers or the U.S. Marshal's Office in the La Plata courthouse, or the San Juan courthouse's first floor or the San Juan County Manager's Office)

### crt-co-6jd-ao-2021-15-county-dismissal: OK

The order's text matches the OCR, including "in wherein". 341(a)(1), with both routes, the costs condition, "whichever first occurs" and the two-dismissal exception, is stated in full, and so is 341(a)(2), including the counterclaim limit. The conflict is sized right, and the cautious course works on either reading of "before the service or filing of an answer". "The same claim" for a new month's rent is rightly left for the courts.

### crt-co-la-plata-clerk-filing: OK

The address, phone, email and hours ("excluding State Holidays") are as on the county and location pages, and the building hours are right. The statewide page's DR and eviction limit, "cannot be started in CCE" and the fee-waiver bar are quoted. 113.5(1)(b) is accurate, and whether it meshes with the fee-waiver bar is left for the courts, as in Mesa, Broomfield, Fremont and Garfield. The notes rightly don't rely on Collections D06 for filing fees.

### crt-co-la-plata-closures: OK

These match the county page word for word:
- the closures, including "Closed for the legal holiday" and the 1:30 advisements;
- the seven early-close dates.

The rest is right:
- 306(a)(1)-(2), including "any other day except Saturday or Sunday when the court is closed" and the forward and backward count;
- the early-close reading;
- the 7-day check on a moved return.

### crt-co-la-plata-returns-not-published: OK

The judges, divisions and magistrate match Judges and Staff and Virtual Courtrooms. 13-40-111(1) is right: 7 to 14 days, and no default for possession before the close of business. C.R.C.P. 312(a) is stated with both exceptions, including Rule 304(e), as in Garfield round 3. The pointers exist.

### crt-co-la-plata-remote: OK

These match the pages:
- "unless previously authorized";
- "prior approval";
- 720-650-7664 and the three meeting codes;
- the livestream line.

The statute is stated correctly:
- 113.5(1)(a), including the 48-hour discretion;
- 113(4)(c), "After an answer is provided";
- 113.5(2): reconnect, reset in person within a week "to the extent practicable", and no default.

The conflict is limited to residential county court evictions, and other cases are rightly left to the court's approval rule.

### crt-co-la-plata-self-help: OK

These match the county page and Judges and Staff:
- the coordinator (Miriah Sandoval, 970-385-6179, 6thselfhelp@);
- her three counties;
- the ODR roster link;
- the Important Links, including Find a Mediator, Records Request, Request an Interpreter, Transcript Request and ADA Accommodations.

The roster isn't fetched, and the row says only that the page links it.

### crt-co-la-plata-sheriff-civil-service: MINOR (30-1-105.5(2) dropped; the fee transcript is an excerpt)

C.R.S. 30-1-105.5(1)-(2):
> (1) Except as provided in subsection (2) of this section, when any sheriff serves two or more papers on the same person, or serves papers on different persons at the same time and place in the same action, the sheriff shall charge the highest individual fee allowable pursuant to section 30-1-104 for the first process and an additional ten dollars for each subsequent process served.
> (2) If a county has adopted a zone- or zip code-based mileage fee structure, [...] the sheriff shall charge the single zone- or zip code-based mileage fee for the first process and an additional ten dollars for each subsequent process served.

The row states only (1). It also says La Plata's mileage method isn't published, so the (2) case has to be stated too. The landlord's "$10 for each after the first" holds under both.

These are all right:
- the Civil Process page (283 Girard Street; La Plata addresses only; fees before any attempt; 970-382-7050);
- the information-sheet passages;
- the fees ($35, $20, $20, $60);
- the caps in (a.5), (b.5), (c.5) and (g);
- (h.5)(I) and (II);
- the "each attempted service" sizing;
- 116(1) with its 106(2) exception;
- 106(1) and 109.

In `rule`, replace:
> the charge is the highest single fee for the first and $10 for each further paper (30-1-105.5), which the list doesn't mention
with:
> the charge is the highest single fee for the first and $10 for each further paper, or, where the county has adopted a zone- or ZIP-code-based mileage structure, the single zone or ZIP-code mileage fee for the first and $10 for each further paper (30-1-105.5(1)-(2)), which the list doesn't mention

In `quote`, replace:
> the sheriff shall charge the highest individual fee allowable pursuant to section 30-1-104 for the first process and an additional ten dollars for each subsequent process served.
with:
> the sheriff shall charge the highest individual fee allowable pursuant to section 30-1-104 for the first process and an additional ten dollars for each subsequent process served. [...] the sheriff shall charge the single zone- or zip code-based mileage fee for the first process and an additional ten dollars for each subsequent process served.

In `notes`, replace:
> In the fee transcript, ' | ' separates the table's columns (document, fee, serve time).
with:
> In the fee transcript, ' | ' separates the table's columns (document, fee, serve time). The transcript keeps only the lines relevant to landlord cases (its own heading says so; its legend names a Restraining Order category with no line transcribed), so that the list has no mileage figure rests on the Chrome read, not on text on disk.

### crt-co-la-plata-sheriff-notice-sheet: MINOR ((e.5) and (j) periods without their three- and five-day cases; landlord line shortens the exempt-agreement condition; notes wording)

C.R.S. 13-40-104(1)(e.5)(II):
> The termination of a residential tenancy is effective ten days after service of written notice to terminate tenancy. [...] The termination of a nonresidential tenancy or an employer-provided housing tenancy is effective three days after service of written notice to terminate tenancy, and the termination of a tenancy pursuant to an exempt residential agreement is effective five days after service of written notice to terminate tenancy.

(1)(j)(I) also has the three-day (nonresidential, employer-provided) and five-day (exempt residential) cases. The row states (d) and (e) with all three periods, but gives (e.5) and (j) as ten days only. The VERIFIED `crt-co-adams-sheriff-notice-periods` gives all three for both. The landlord line's "five only with the exempt-agreement notice in the lease" drops the single-family-home and five-or-fewer conditions that the row states earlier.

The notes sentence on what was re-read contradicts itself: it says the periods are "stated from the VERIFIED rows ... not re-read beyond 104(1)(e.5) and (j)", although (e.5) and (j) are the very sections it names. I read 107.5(4)(a): "effective three days after service of written notice to terminate tenancy".

These are all correct:
- the sheet's quotes;
- (d) and (e) with (5)(c)-(d);
- the (d)-only waiver bar and the notes' reading of it;
- 106(1)-(4) as it stands;
- the no-fault point;
- the CARES Act;
- the Source-note history (HB 19-1118 for (d) and (e); SB 12-175 for 112(3); the 122 and 106 bills).

In `rule`, replace:
> a repeat violation after a compliance notice ends a residential tenancy ten days after written notice (104(1)(e.5))
with:
> a repeat violation after a compliance notice ends a residential tenancy ten days after written notice to terminate (three days for a nonresidential or employer-provided housing tenancy, five for an exempt residential agreement; 104(1)(e.5))

In `rule`, replace:
> needs ten days' notice describing the conduct (104(1)(j);
with:
> needs ten days' notice describing the specific conduct (three nonresidential or employer-provided, five exempt residential; 104(1)(j);

In `rule`, replace:
> give ten days (five only with the exempt-agreement notice in the lease; 30 at a CARES Act property)
with:
> give ten days (five only under an exempt residential agreement: a single-family home leased by a landlord who owns five or fewer single-family rental homes, with the notice in the lease; 30 at a CARES Act property)

In `quote`, replace:
> "Employer-provided housing agreement" means
with:
> The termination of a residential tenancy is effective ten days after service of written notice to terminate tenancy. [...] The termination of a nonresidential tenancy or an employer-provided housing tenancy is effective three days after service of written notice to terminate tenancy, and the termination of a tenancy pursuant to an exempt residential agreement is effective five days after service of written notice to terminate tenancy. [...] "Employer-provided housing agreement" means

In `notes`, replace:
> The periods in 104(1)(e.5) and (j) and 107.5 are stated from the VERIFIED rows named, not re-read beyond 104(1)(e.5) and (j).
with:
> 104(1)(e.5) and (j) were read in the official 2026 text; 107.5's three days is as stated in the VERIFIED crt-co-substantial-violation-notice (107.5(4)(a)).

### crt-co-la-plata-sheriff-eviction-service: MINOR (draws "the sheriff posting" from the "orange posting" code that the notes say no row draws from)

The fee transcript:
> Demand for Payment or Possession (orange posting) | 35.00 | ASAP [...] Eviction – FEUD (with orange posting) | 35.00 | ASAP - 7 days

The row says "The fee list shows the sheriff posting demands and eviction summonses". The civil-service and writ-fee notes, and the drafting log ("Not relied on: the colors, 'orange posting' and 'Pink if $$'"), say no row draws anything from those marks. The row should quote the lines without reading them as a posting practice.

These are all stated in full and correctly:
- 112(1)-(4) ("written or actual notice"; posting after diligent effort, whatever is sought; next-business-day mailing; seven days; endorsement);
- 115(1)-(2);
- 108(1)-(2) (two separate days; over fifteen; all reasonable efforts, three attempts, certified mail or courier);
- the citation-slip readings;
- "mail in every case".

In `rule`, replace:
> The fee list shows the sheriff posting demands and eviction summonses (
with:
> The fee list prices a demand and an eviction summons at $35.00 each on lines marked 'orange posting', the sheriff's own code, not explained (

### crt-co-la-plata-sheriff-writ-timing: MINOR (landlord line leaves out the victim-survivor statement and blurs which cases the exceptions reach)

C.R.S. 13-40-122(1)(a.5):
> any filing submitted by the plaintiff that requests a writ must include a statement that identifies the defendant as a victim-survivor of unlawful sexual behavior, stalking, domestic violence, or domestic abuse, and a statement specifying that the writ is not executable for thirty days after entry.

The rule body states this, but the landlord line says only to mark the 30-day box. Its parenthetical exceptions also sit where they could be read as covering the victim-survivor case, which (a.5) gives no exception. The VERIFIED `crt-co-garfield-sheriff-writ-timing` landlord line has both points.

These are all correct:
- the sheet's quotes;
- 122(1)(a), (a.5), (b) and (c);
- 115(3)'s 49 days;
- the pointers on pets and property.

In `rule`, replace:
> or receives those benefits (unless the substantial-violation or small-landlord exception applies), and otherwise the 10-day box;
with:
> or receives those benefits (for benefits only, unless the substantial-violation or small-landlord exception applies), and otherwise the 10-day box; in the victim-survivor case, your request must also state that the tenant is a victim-survivor and that the writ is not executable for thirty days after entry;

### crt-co-la-plata-sheriff-writ-fee: OK

These are all right:
- the fee lines ($35 'ASAP', $60 per hour 'BY APPT', $60 order for possession '5 days');
- the sheet's "$60.00 per hour plus mileage";
- (gg) in full: transportation, $200 unless over two hours, the detailed accounting first, once per location for each service or execution;
- (2)'s "actual expenses" excluding mileage;
- 116(1) with its 106(2) exception;
- 106(1) and 109.

$35 + 2 x $60 = $155, and the two-deputy example, $35 + $240 = $275, is correct. Not calling the unpublished per-deputy question a conflict is the right sizing.

### crt-co-la-plata-sheriff-collection-fees: MINOR ((z)'s trigger and settlement liability; the fee transcript is an excerpt)

C.R.S. 30-1-104(1)(z):
> For money collected or settlements made without sale, after writ of execution, attachment, or replevin has been placed in his or her hands and levy or demand for payment has been made on the proper party, [...] but the fee in no case shall exceed the sum of one hundred and fifty dollars; and the plaintiff or any person making any settlement shall be liable to the sheriff for such fees;

The row's "money collected after a levy" misses two things in (z): the fee is also triggered by a demand for payment, not only a levy, and the plaintiff or anyone who settles is liable for it. That matters to a landlord who settles with a former tenant after handing the sheriff a writ of execution.

These are all right:
- (g) for both garnishment lines;
- (j) uncapped;
- (ee)'s $60;
- (y)'s and (z)'s rates and caps in the notes.

"No levy, custody, sale or commission charges" rests on an excerpted transcript.

In `rule`, replace:
> and money collected after a levy carries the percentage fees in 104(1)(y)-(z), each capped.
with:
> and money collected by a sale, or collected or settled without a sale after the writ is in the sheriff's hands and a levy or demand for payment has been made, carries the percentage fees in 104(1)(y)-(z), each capped; the plaintiff, or anyone making a settlement, is liable to the sheriff for the (z) fee.

In `rule`, replace:
> and the statutory percentage on money the sheriff collects;
with:
> and the statutory percentage on money the sheriff collects, or on a settlement made after a levy or the sheriff's demand for payment;

In `quote`, replace:
> but the fee in no case shall exceed the sum of one hundred and fifty dollars;
with:
> but the fee in no case shall exceed the sum of one hundred and fifty dollars; and the plaintiff or any person making any settlement shall be liable to the sheriff for such fees;

In `notes`, replace:
> In the fee transcript, ' | ' separates the table's columns (document, fee, serve time).
with:
> In the fee transcript, ' | ' separates the table's columns (document, fee, serve time). The transcript keeps only the lines relevant to landlord cases (its own heading says so), so that the list has no levy, custody, sale or commission line rests on the Chrome read, not on text on disk.

### crt-co-la-plata-sc-not-published: MINOR (515(a)'s service-proof condition dropped; the fee transcript is an excerpt)

C.R.C.P. 515(a):
> Upon the date and at the time set for trial, if the defendant has filed no response or fails to appear and if the plaintiff proves by appropriate return that proper service was made upon the defendant as provided herein at least fifteen days prior to the trial date, the court may enter judgment for the plaintiff [...] However, before any judgment is entered pursuant to this rule, the court shall be satisfied that venue of the action is proper pursuant to C.R.C.P. 503

The row's "default judgment only if the court is satisfied venue is proper" makes venue sound like the only condition. The VERIFIED `co-rule-515-a-small-claims-default-venue` states the return condition too.

These are all right:
- 507;
- 511(b), filed seven days before the first trial date;
- 13-6-410;
- the pointers.

In `rule`, replace:
> and at the trial date, default judgment only if the court is satisfied venue is proper under C.R.C.P. 503, and the court may require evidence supporting the claim
with:
> and at the trial date, a default judgment against a defendant who filed no response or doesn't appear needs a return proving proper service at least 15 days before the trial date and the court satisfied that venue is proper under C.R.C.P. 503, and the court may require evidence supporting the claim

In `quote`, replace:
> However, before any judgment is entered pursuant to this rule,
with:
> Upon the date and at the time set for trial, if the defendant has filed no response or fails to appear and if the plaintiff proves by appropriate return that proper service was made upon the defendant as provided herein at least fifteen days prior to the trial date, the court may enter judgment for the plaintiff [...] However, before any judgment is entered pursuant to this rule,

In `notes`, replace:
> The sheriff's fee list (read in Chrome 2026-12-04) has no small claims line;
with:
> The sheriff's fee list (read in Chrome 2026-12-04; the saved transcript keeps only the lines relevant to landlord cases, so this rests on the Chrome read) has no small claims line;
