# Independent check, round 2: Morgan County Court, Small Claims Division, 13th JD

Staging file: `legal-tracker/research/staging/court-morgan.csv` (13 rows, all NEEDS_REVIEW, as left by round 1's applied edits, commit 837fb95; contacts as of a6f453a). I checked it on 2026-12-05 from disk only. I fetched nothing and edited nothing but this report. I didn't draft the rows or run round 1. I read every row in full, including `quote`, `citation` and `notes`.

**Counts: 13 checked. OK 10, MINOR 3, SERIOUS 0** (4 edits in staging for the findings, 13 housekeeping notes edits, and 2 optional contact edits to apply by hand).

No SERIOUS findings. The three MINOR findings:
- **crt-co-morgan-sheriff-service-fees:** the course's refund step says "if a paper wasn't served" and points to (b.5), which covers only a summons not served; the rule text itself keeps (b.5) to the eviction summons. Round 1's "besides mileage for the trips actually made" fits (h.5)(I) but not the zone reading. The last step points to (h.5)(II) for repeat mileage "in the same zone" without the zone reading's condition; under (h.5)(I) mileage for each trip actually made is lawful.
- **crt-co-morgan-sheriff-eviction-papers:** notes still list "C.R.C.P. 304, 312, 355 and 515" as read; round 1 added 504(a) to the rule, quote and citation.
- **crt-co-morgan-sc-not-published:** notes say the sheriff's "15 DAYS PRIOR" fits 515(a). That is the default rule; the service rule is 504(a). Round 1 fixed the same point in the eviction-papers row but not here.

Housekeeping: every row's notes still end "Drafted 2026-12-05; no independent check yet." although round 1 was applied. The VERIFIED Logan and Delta rows record each applied round in notes. Edits for all 13 rows are in their own section below.

What I did:
- **Round 1 fixes.** All 11 staging edits are in the file, each as round 1 wrote it: the security-zones rule and notes, the 355(a) money-case limit in both service rows, the three service-fees changes, the four eviction-papers changes (rule, two 504(a) changes, citation, quote) and the writ mileage sentence. I re-read each against its source. Only the refund wording in service-fees needs a further change (finding below). The 504(a) sentence added to the eviction-papers quote is found only in `small-claims-504.txt`. The three contact edits are in `court-contacts-CO.csv` (a6f453a) and read rightly.
- **Quotes.** I wrote and ran my own script (`-I`, paths as arguments). Each quote is split on `[...]`, NFKC folded, curly quotes and dashes folded, whitespace collapsed. Two more variants join a hyphen at a line break, one dropping it and one keeping it. Statutes have page headers removed and every ANNOTATION block cut to the next section heading. Lexis files are cut at the first "Annotations"/"ANNOTATION" line.
  - Sources: every file in `courts/morgan/txt/`, `chrome-sheriff-2026-12-05.txt`, every `rules/lexis/*.txt`, and C.R.S. 2026 titles 13, 18, 24, 30 and 38.
  - **All 201 pieces are found, none only in an annotation.** Each piece's source matches its citation. Title 13 pieces are found only in title 13, title 24 pieces only in title 24 and title 30 pieces only in title 30. The rule pieces are found only in their own rule files: 304, 312, 338 and 355 in their files, 306(a) in `crcp-306.txt` and its twin `crcp-6.txt`, and 504, 507, 511 and 515 in the small claims files. The schedule and page lines are found only in the Chrome transcript, and the court pages only in their saved pages.
  - **Planted negatives: 23 pieces, all caught.**
    - Annotation-only pieces: a title 30 annotation citation ("Hoffman v. People, 72 Colo. 552, 212 P. 848"), a title 13 annotation ("Doctrine of retaliatory eviction not") and the Rule 355 annotation ("Applied in Bachman v. County Court"). I confirmed each is in the raw file, so the cut is what catches it. One candidate I tried first ("The provisions of this section are") also occurs in the body of titles 13 and 24, so I didn't use it.
    - Near misses: Log Lane Village $3.50; a writ "VALID FOR 30 DAYS"; release of levy $30; writs "the top priority"; 13-40-110's "no more than ten total rental units"; a lunch closure from 11:30; 24-11-110 without "full"; 504(a) at "fourteen days"; 13-40-122 at "seven days"; (x) capped at $150; 338(c) "after filing of the demand"; the coordinator's phone ending 5253; 113.5(1)(a) at "twenty-four hours"; refunds in 90 days; 2021-17 "in electronic format"; 112(2)'s "second business day"; 306(a) "backward when measured after"; 2026-1 "7th day of July"; 13-6-410 "a reasonable fee".
    - A made-up sentence: "The sheriff files every return of service with the court."
  - No edit in this report changes a quote.
- **Fee schedule images.** I checked the figures and wording the rows use against `chrome/fee-schedule-p1-top.png`, `p1-bottom.png`, `p2-table.png` and `p2-mileage.png`. All match the transcript:
  - the two eviction summons lines (blank NON SVC column, 'POST/PERS', the 7-to-14-day timeframe);
  - the notices; 'SUMMONS, COMPLAINT, ANSWER' ($35, 12.00, 'PERS/ABODE', 14 days); the small claims summons ($35, 12.00, 15 days); the civil subpoena;
  - every collection and sale line, and the till-tap cell ('$60 SVC' over '$75 LEVY');
  - the writ cell ('$60 /' over 'UP TO' over '$200', the pointer on the last character);
  - the two red lines and the mileage table.
- **Page image.** I compared 2026-1's Attachment 2 (`ocr/media-21153/morgan-p-4.png`) with the security-zones row as round 1 left it. It is right: the red areas are beside the north and south sides of the west wing. Unshaded parking lies between each area and Warner St. A larger unshaded lot lies east of the south area.
- **Higher law read today** (official 2026 text, annotations cut):
  - C.R.S. 13-40-108, 110(1)-(3), 111, 112, 113.5 and 115, each whole; 13-40-122(1)-(4); 13-6-410.
  - C.R.S. 24-11-101 and 24-11-110.
  - C.R.S. 30-1-104(1)(a)-(k), (x)-(gg), (1.5) and (2).
  - C.R.C.P. 306(a), 338 (whole), 355 (whole), 504 (whole), 507, 511 and 515 (whole), rule text only.
  - 13th JD 2021-17 (second amended), the e-mail, returns and pro se passages.
- **Pointer ids.** 82 distinct `crt-`, `co-` and `edu-` strings in `rule`, `notes`, `citation` and `lease_row`. All exist: 71 VERIFIED rows, 9 rows of this staging file, and "co-tenant(s)", which is a word, not an id. None is missing (machine-checked). I read the ones the rows lean on for the points checked here: crt-co-arap-fed-jury-money-only, co-form-jdf102-jury-fee-nonrefundable, the Logan and Delta sheriff service-fee courses, and the Logan returns, closures and small claims courses.
- **Conflicts.** Each is sized no wider than the texts and quoted on both sides, with the statute controlling:
  - prior remote approval against 113.5(1)(a), limited to residential county court evictions;
  - the fee-waiver e-filing bar against 113.5(1)(b), left to the courts;
  - 'NON SVC FEE' instead of or on top of the $35;
  - the city-limits figures under (h.5)(I) or (II);
  - '$60 / UP TO $200' as $200 in all or $260;
  - the levy and till-tap lines, conditional between (j) and (a.5);
  - the flat foreclosure commission against (x), fitting only for bids of $10,000 or more;
  - the certified mail of deed, left to the courts.

  The one gap is a course step that assumes the zone reading (finding below).
- **The clerk; plain words.** No row sends the landlord to the clerk for an answer or tells them to research the court. "Contact the court" to change how you appear is 113.5(1)(a)'s own mechanism. The sheriff steps are the landlord's own dealings with the officer serving their papers. `rule` carries no process words.
- **Courses.** I read each course under every reading its row admits. Each is doable and safe. Two of them follow the rule's outer limit:
  - **The jury step** pays "within 14 days" of a tenant's demand. In an eviction the trial can come sooner, but the step matches 338(c) and the VERIFIED crt-co-arap-fed-jury-money-only, so it isn't a finding.
  - **The writ course** pays the fee "the sheriff asks" before execution. (gg) lets the sheriff charge after the detailed accounting, and the row's accounting and refund steps cover the difference, as in the VERIFIED Logan and Delta rows.

---

## FINDINGS

### crt-co-morgan-clerk-filing: OK

The address, phone with extension 4, fax, email and clerk match, and so do the location page's hours (Tuesday 8:30) and the county page's noon-to-1:00 closure. The statewide e-filing lines match. So does 2021-17: "shall refuse", "shall e-file", "may continue to file documents in paper format", and "clerks of court shall reject e-mailed pleadings" for case types where CCE is open to pro se litigants. 13-40-113.5(1)(b) and (e) are stated rightly. The course keeps new cases and money or small claims papers at the counter, and later eviction papers e-filed (on paper with a fee waiver). Housekeeping note edit only (below).

### crt-co-morgan-returns-not-published: OK

The search result, judge and magistrate lines match. So do 13-40-111(1), 112(3), C.R.C.P. 312(a) with its 312.5 and 304(e) exceptions, 338(b)-(c) and 13-71-144(1)(b)-(c). The jury step matches 338(c) and the VERIFIED statewide jury rows. Housekeeping note edit only.

### crt-co-morgan-remote: OK

The page text matches. 13-40-113.5(1)(a) (with the 48-hour discretion), 113.5(2) and 113(4)(c) are complete. The conflict is limited to residential county court evictions. Outside them, the approval rule and CJD 23-03 apply. Housekeeping note edit only.

### crt-co-morgan-closures: OK

The closure list, its heading and the lunch closure match the county page. 24-11-101(1)-(2) (including the appointed-day clause), 24-11-110 ("next succeeding full business day") and C.R.C.P. 306(a)(1)-(2) are stated rightly. The weekdays are right: January 1, 2027 is a Friday, so December 11 is a Friday and December 24 a Thursday. The count-back course is safe whether or not a half-day closure counts. Housekeeping note edit only.

### crt-co-morgan-self-help: OK

The coordinator's name, counties, phone and email match the Judges and Staff page. So do the facilitator and the "Request an Interpreter" link. The pointers are VERIFIED. Housekeeping note edit only.

### crt-co-morgan-mediation-not-published: OK

13-40-110(1)(a)(I)-(III) and (d) are stated in full, with both (III) exemptions. Nothing in (1)(a) turns on the tenant asking. The course sends the written inquiry, requests ODR mediation only where the tenant receives the benefits, and keeps both exemptions. Housekeeping note edit only.

### crt-co-morgan-security-zones: OK

Round 1's placement holds on the image, and the orientation note is right. The order's quoted text matches `txt/media-21153.txt`. Housekeeping note edit only.

### crt-co-morgan-service-and-returns: OK

Round 1's money-case limit on 355(a) is in, and it now reads with 355(a)'s own words ("for the amount due"). 13-40-108(1)-(2), 111(1), 112(1)-(3) and 115(1)-(2) are stated rightly, with the victim-survivor conditions on each. So are C.R.C.P. 304(b)(2), (c), (d)(1), 355(b) and 515(a), and 2021-17's returns sentence. The course is right. Housekeeping note edit only.

### crt-co-morgan-sheriff-service-fees: MINOR (refund step reaches notices under (b.5); mileage wording; zone step not conditional)

Round 1's zone wording and asterisk note hold. All the lines, the red lines, the mileage table and the page lines match the images. So do (a.5), (b.5), (c.5), (h.5)(I)-(II), (2), 105.5(1)-(2), 106 and 109. Three points in the last steps of the course:
- **"If a paper wasn't served ... pointing to (b.5)".** (b.5) is "For making a return on a summons in other than a criminal action not served". It doesn't cover a notice to vacate or quit. The rule text already keeps (b.5) to the eviction summons and says the schedule doesn't say what is kept on an unserved notice. The course widens it.
- **"Besides mileage for the trips actually made"** (round 1's wording) is the (h.5)(I) measure. Under the zone reading the mileage is the single zone fee, whatever the trips.
- **"If mileage was charged again for attempts in the same zone ... point to (h.5)(II)"** is right only under the zone reading. Under (h.5)(I), mileage for each trip actually and necessarily traveled is lawful. The row gives both readings and says the schedule doesn't say which, so this step should carry the condition. Asking the sheriff how the figures are charged is already a step in the course.

In `rule`, replace:
> if a paper wasn't served, ask for a refund of anything kept above $20 for the return, besides mileage for the trips actually made, pointing to 30-1-104(1)(b.5) and 30-1-106(1); and if mileage was charged again for attempts in the same zone during one operational period, point to 30-1-104(1)(h.5)(II).

with:
> if a summons wasn't served, ask for a refund of anything kept above $20 for the return, besides the mileage (h.5) allows (the miles actually traveled on the attempts, or the single zone fee), pointing to 30-1-104(1)(b.5) and 30-1-106(1); if a notice wasn't served, the fee bill shows what was kept, and no paragraph of 30-1-104 sets a return fee for it; and if the sheriff charges the city-limits figures as zone fees and charged mileage again for attempts in the same zone during one operational period, point to 30-1-104(1)(h.5)(II).

### crt-co-morgan-sheriff-eviction-papers: MINOR (notes leave out 504)

Round 1's changes hold. The 504(a) sentence is in `small-claims-504.txt`, 504(a) is "Time for Serving", and the rule, citation and quote agree. The four steps, the title 38 line, the priority line and every schedule line match. One point: notes still say "C.R.C.P. 304, 312, 355 and 515 read from the saved Lexis pages" although the row now rests on 504(a) too.

In `notes`, replace:
> C.R.C.P. 304, 312, 355 and 515 read from the saved Lexis pages, rule text only.

with:
> C.R.C.P. 304, 312, 355, 504 and 515 read from the saved Lexis pages, rule text only.

### crt-co-morgan-sheriff-writ-fee: OK

Round 1's mileage sentence holds and fits (gg)'s words: "besides actual transportation costs necessarily incurred", and "shall only be charged once per location for each service or execution". The writ line and the clean image match. So do the priority and scheduling lines and the civil standby lines. (gg), (1.5), (2), 106(1), 109, 13-40-115(3) and 122(1)(a), (a.5), (b) and (c), read whole, are stated rightly, with the SSI/SSDI/Colorado Works exceptions left to crt-co-writ-timing. Both readings of the fee are fair. Housekeeping note edit only.

### crt-co-morgan-sheriff-collection-fees: OK

Every line matches the images. (a.5), (b.5), (f), (g), (i), (j), (k), (l), (m), (r), (s), (t), (x), (y), (z), (ee) and (ff) are stated rightly. The (j)/(a.5) condition, the till-tap reading and the (x) threshold ($10,000) are sized right. Housekeeping note edit only.

### crt-co-morgan-sc-not-published: MINOR (notes measure the sheriff's 15 days against 515(a))

The search result and the sheriff's small claims line match. So do C.R.C.P. 507, 511(b) and 515(a) and C.R.S. 13-6-410. The rule text rightly points service to co-rule-504-a-small-claims-service-15-days. The notes say the sheriff's "15 DAYS PRIOR" "fit 515(a)". 515(a) is the default rule; the service rule is 504(a) ("shall be served at least fifteen days prior to the trial date"). Round 1 made this fix in the eviction-papers row.

In `notes`, replace:
> its 15 days fit 515(a).

with:
> its 15 days fit C.R.C.P. 504(a), the service rule (co-rule-504-a-small-claims-service-15-days), with 515(a)'s default rule.

In `notes`, replace:
> C.R.C.P. 507, 511 and 515 read from the saved Lexis pages

with:
> C.R.C.P. 504, 507, 511 and 515 read from the saved Lexis pages

---

## Housekeeping: round 1 note (every row)

Each row's `notes` contains "Drafted 2026-12-05; no independent check yet." exactly once (machine-checked). Round 1 was applied at 837fb95. The VERIFIED Logan and Delta rows record each applied round. In `notes` of each of the 13 rows (crt-co-morgan-clerk-filing, -returns-not-published, -remote, -closures, -self-help, -mediation-not-published, -security-zones, -service-and-returns, -sheriff-service-fees, -sheriff-eviction-papers, -sheriff-writ-fee, -sheriff-collection-fees, -sc-not-published), replace:
> Drafted 2026-12-05; no independent check yet.

with:
> Drafted 2026-12-05. Round 1 (check-morgan-2026-12-05-r1.md) applied 2026-12-05 by Claude Code.

(Add the round 2 line in the same way when this report is applied.)

---

## Contact edits (apply by hand to `court-contacts-CO.csv`)

I checked the 8 Morgan contact rows as they are after a6f453a:
- Morgan County Court: clerk, self_help, courthouse and sheriff_civil.
- The Small Claims Division clerk.
- The 13th JD clerk, self_help and courthouse at Morgan County's location.

They match the saved pages and the Chrome transcript:
- the address, phone, extension 4, fax, email and hours, and the lunch closure;
- Debra Welsch as Clerk of Court, and as "Debra L. Welsch", Jury Commissioner and Probate Registrar, with morganjury@;
- the judge;
- the coordinator, and the facilitator's 970-526-3969;
- the Collections D13 lines;
- the sheriff's address, 970-542-3445 (listed for Administration), fax 970-542-3453 and dispatch 970-867-2461.

Round 1's three contact edits are in and right. Two optional edits:
1. **13th JD District Court, `courthouse` (Logan County Combined Courts), `notes`.** Replace "Logan County's location only; the Morgan, Phillips, Sedgwick, Washington and Yuma courthouses are later units." with "Logan County's location only; the Morgan courthouse has its own row, and the Phillips, Sedgwick, Washington and Yuma courthouses are later units." This is the same staleness round 1 fixed in the Kit Carson clerk row.
2. **Morgan County Court, `sheriff_civil`, `how_to_file`.** This is for readability: two parentheses now sit back to back after "plus mileage". Replace "$35 per summons or notice plus mileage ($60 for a civil subpoena; writ of restitution '$60 / UP TO $200', crt-co-morgan-sheriff-writ-fee) ($.55 a mile; city-limits figures from $2.50 for Fort Morgan to $17.60; call for other addresses)," with "$35 per summons or notice plus mileage ($.55 a mile; city-limits figures from $2.50 for Fort Morgan to $17.60; call for other addresses); $60 for a civil subpoena; writ of restitution '$60 / UP TO $200' (crt-co-morgan-sheriff-writ-fee);". The figures and wording are unchanged.
