# Independent check, round 1: Morgan County Court, Small Claims Division, 13th JD

Staging file: `legal-tracker/research/staging/court-morgan.csv` (13 rows, all NEEDS_REVIEW). I checked it on 2026-12-05 from disk only. I fetched nothing and edited nothing but this report. I didn't draft the rows. I read every row in full, including `quote`, `citation` and `notes`.

**Counts: 13 checked. OK 8, MINOR 5, SERIOUS 0** (11 edits in staging, plus 3 contact edits to apply by hand).

No SERIOUS findings. The five MINOR findings:
- **crt-co-morgan-service-and-returns** and **crt-co-morgan-sheriff-eviction-papers:** both say "a county court default needs the plaintiff to prove 'by appropriate return' service at least 14 days before the appearance date (C.R.C.P. 355(a))" in a passage about evictions. Rule 355(a)'s 14 days is the money-case default. An eviction summons can't be served 14 days before a return that is at most 14 days after it issues, and 355(b) governs the eviction default. The VERIFIED Logan and Delta rows say only "timely service". The eviction-papers row also measures the sheriff's small claims "15 DAYS PRIOR" against 515(a) (a default rule) and not 504(a), the service rule.
- **crt-co-morgan-sheriff-service-fees:**
  - The zone reading says the fee is "charged once for the papers served in that zone". (h.5)(II) says the single fee "shall be charged for all papers served in the zone regardless of the number of attempts". 30-1-105.5(2) shows how it applies to several papers.
  - The refund step ("anything kept above $20") doesn't allow for mileage actually traveled on the attempts.
  - A note says the '*' has "no matching footnote mark on any line". The writ line directly above it carries asterisks.
- **crt-co-morgan-sheriff-writ-fee:** "Mileage fits as actual transportation costs charged once per location" is stated without a condition. (gg) allows "actual transportation costs necessarily incurred", charged once per location. The schedule's per-mile rate and city-limits figures fit only as far as they are that.
- **crt-co-morgan-security-zones:** "the west part of the building next to Warner Street" can be read as the zones lying along Warner Street. On the page image, unshaded parking areas lie between both zones and Warner Street, and a larger unshaded lot lies east of the south zone. The row doesn't say the description assumes north is at the top.

What I did:
- **Quotes.** I wrote and ran my own script (`-I`, paths as arguments), not the drafter's. Each quote is split on `[...]`, NFKC folded, curly quotes and dashes folded, and whitespace collapsed. A second variant joins hyphens at line breaks. A third keeps the hyphen and joins the line ("e-\nfile" to "e-file"; "victim-\nsurvivor").
  - Sources: every file in `courts/morgan/txt/` (including the copied 2021-17 text, the E-Filing for Non-Attorneys page and the Collections D13 page), `courts/morgan/chrome-sheriff-2026-12-05.txt`, and every `rules/lexis/*.txt` cut at its first "Annotations"/"ANNOTATION" line. Statutes: C.R.S. 2026 titles 13, 18, 24, 30 and 38, with page headers removed and every ANNOTATION block cut to the next section heading.
  - **All 200 pieces are found in page, order, sheet, rule or statute text, none only in an annotation.** Two needed the keep-hyphen variant: 2021-17's "e-\nfile" and 13-40-122(1)(a.5)'s "victim-\nsurvivor". Each piece's source matches its citation. For example, the 30-1-104 to 116 pieces are found only in title 30; 24-11-101 and 110 only in title 24; 306(a) in `crcp-306.txt` (and its twin `crcp-6.txt`); 507, 511 and 515 in the small claims files; and the schedule lines only in the Chrome transcript.
  - **Planted negatives: 21 pieces, all caught.**
    - Annotation-only pieces: the title 30 annotation "This section is penal and must be" and the title 13 annotation "Landlord properly can take possession". The script finds each in the raw statute file, so the cut is what catches them. The 2020 Rule 304 comment ("Rule 304(g) on the manner of proving service was amended following the adoption in 2018") is caught too; it sits after the Lexis "Annotations" line.
    - Near misses: a 12.00 non-service fee on the FED summons; '$60 + UP TO $200'; Fort Morgan $3.50; fees "due at the time of filing"; refunds within 30 days; writs "the highest priority"; (h.5)(II) "charged for each attempt"; (g) at thirty dollars; till-tap '$35 SVC'; a 1:30 lunch closure; Tuesday 8:00; December 24 "Clerk's Office"; the coordinator listed for "Logan County"; "arrested" for "trespassed"; 2021-17's "may e-file"; 338(c) at 21 days; 511(b) at "fourteen days"; and a made-up 338 sentence.
  - No edit in this report changes a quote except the one 504(a) sentence added to the eviction-papers row, which is in `small-claims-504.txt`. Every "old" text below occurs exactly once in its row and field (machine-checked). With all 11 edits applied to a scratch copy, all 201 pieces are found, the new 504(a) piece only in `small-claims-504.txt`.
- **Fee schedule images.** I checked every figure the rows use against `chrome/fee-schedule-p1-top.png`, `p1-bottom.png`, `p2-table.png` and `p2-mileage.png`. That covers the eviction summons lines, the notices, the county court and small claims summonses with 12.00, the civil subpoena, every collection and sale line, the till-tap cell ('$60 SVC' over '$75 LEVY'), the red lines ('*SERVICE ON ONE DEFENDANT' $35.00, 'ADDITIONAL DEFENDANTS/SAME ADDRESS' $10.00) and the mileage table. All match the transcript. On `p2-table.png` the pointer sits on the last character of the writ cell. `fee-schedule-p2-writ-clean.png` shows it plainly: '$60 /' over 'UP TO' over '$200'.
- **Page image.** I compared 2026-1's Attachment 2 (`ocr/media-21153/morgan-p-4.png`) with the security-zones row (below).
- **Higher law read today** (official 2026 text, annotations cut):
  - C.R.S. 13-40-108, 110(1), 111, 112, 115 and 122(1)-(2.5), each whole; 113(4)(a)-(c); 113.5, whole; 13-71-144(1).
  - C.R.S. 24-11-101 and 24-11-110.
  - C.R.S. 30-1-104 every paragraph of (1) from (a) to (gg), plus (1.5) and (2); 105.5, 106, 107, 108, 109, 110, 111 and 116.
  - C.R.C.P. 304 ((a) to (g)), 306(a), 312(a), 338, 355, 504, 507, 511 and 515, rule text only.
  - 13th JD 2021-17 (second amended) and 2026-1, read in full.
- **Pointer ids.** Every `crt-`, `co-` and `edu-` id in `rule`, `notes`, `citation` and `lease_row` exists (machine-checked). The 71 outside the staging file are all VERIFIED; the 9 others are rows of this staging file. I read the ids the rows lean on, and each says what the Morgan row says it does: crt-co-kc-self-help-coordinator, crt-co-13jd-ao-2026-1-security-zones, crt-co-kc-ao-2021-17-efiling, crt-co-kc-ao-2020-g-fed-cares-assertion, crt-co-kc-in-person-unless-permission, crt-co-form-jdf105-remote-48-hours, co-cjd-06-03-interpreters-parties, co-rule-511-b-small-claims-magistrate, co-rule-355-a-default-venue-check, co-rule-355-b-fed-default-possession, crt-co-summons-service, crt-co-writ-timing, crt-co-kc-ao-2016-a-2-transcripts and co-form-jdf102-return-date-meeting.
- **Consistency with VERIFIED rows.** The clerk, returns, remote, closures, self-help, mediation and small claims rows follow the Logan rows, adjusted for Morgan's hours, lunch closure and single county judge. The clerk row keeps Logan round 1's serious fix ("e-file your later papers"). The sheriff rows follow the final Logan and Delta measures:
  - (h.5) "during a sheriff's operational period";
  - (gg)'s accounting condition;
  - 30-1-104(1.5) as Delta round 3 left it;
  - 105.5's "same time and place";
  - abode service under 304(d)(1);
  - the victim-survivor in-hand step, with 108(2)'s posting and mailing on the landlord;
  - the release of levy measured against (a.5) as Logan round 3 left it;
  - (z) "without sale".
  The alias-summons sentence and its citation match the VERIFIED Delta row word for word.
- **Conflicts.** Each is sized no wider than the texts, apart from the zone-fee wording and the writ mileage above. No lower layer switches off a higher one. Where the texts don't mesh, the row quotes both and says the statute controls, giving both readings where the schedule admits two:
  - prior remote approval against 113.5(1)(a), limited to residential county court evictions;
  - the fee-waiver e-filing bar, left to the courts;
  - 'NON SVC FEE' instead of or on top of the $35;
  - city-limits mileage under (h.5)(I) or (II);
  - '$60 / UP TO $200' as $200 in all or $260;
  - the conditional levy and till-tap lines;
  - the flat foreclosure commission;
  - the certified mail of deed, left to the courts.
- **The clerk; plain words.** No row sends the landlord to the clerk for an answer or tells them to research the court.
  - The sheriff steps ("call ... for the mileage", "ask the sheriff's civil office what the $60 and $75 lines cover") are the landlord's own dealings with the officer serving their papers. The schedule itself says to call for mileage, and 30-1-110 has the officer state the lawful amount when asked.
  - "Please contact the court for virtual appearance information" is quoted as the page's own route. The course uses the statute's choice and JDF 105.
  - `rule` carries no process words beyond row ids and the site-search sentence, which the VERIFIED Logan and Delta rows also carry.
  - Every row's notes still say "no independent check yet". The round 1 note goes in when the edits are applied.

**The drafters' questions (drafting section):**
1. **`crt-co-morgan-service-and-returns`: shape and course.**
   - **Shape.** Yes, the shape is right, and it shouldn't have waited for the Chrome read. 13-40-112 and C.R.C.P. 304(c) let any adult who isn't a party serve. A court-layer row with a server-neutral course is what a landlord using a private server needs, and the sheriff row can't give that. Now that the sheriff rows exist, the two rows' rule text is nearly the same. That is acceptable, but a later edit to one should be made to both.
   - **Alias summons.** The course is stated the way the VERIFIED Delta row states it after three rounds. 112(2) requires mailing a copy of an alias summons if one issues, 112(3) the 7 days, and 111(1) the new 7-to-14-day window. 115(1), which the rule cites, lets the court issue alias and pluries summonses after posting only.
   - **"Get the return, e-file it, check the case file."** That is the right course where the server's practice isn't published. 2021-17 says only that returns "shall be filed electronically", not by whom. 355 puts proof "by appropriate return" on the plaintiff. Filing a return the server has also filed does no harm.
2. **`crt-co-morgan-returns-not-published`: 338(c) and 13-71-144(1)(c).** Yes, they're stated so they don't contradict each other. 338(c)'s 14 days is the time for every other party to file a waiver or else pay. 13-71-144(1)(c)'s ten days is the outside time for the *demanding* party to pay, past which that party waives. The statute's first sentence (each party who doesn't waive in writing pays the fee) sets no time, so the course's "pay within 14 days or file and serve a waiver" is the cautious reading for a landlord facing a tenant's demand.
3. **`crt-co-morgan-closures`.** Yes, on both points.
   - The list under "closed on State Holidays:" includes two afternoons that 24-11-101(1) doesn't make holidays, so it can only be the court's own posted closures.
   - The December 11 line names "Clerk's Office" and the December 24 line names no office, so the row rightly keeps December 11 to the Clerk's Office.
   - The weekdays check: January 1, 2027 is a Friday, so December 25, 2026 is a Friday, December 24 a Thursday and December 11 a Friday.
   - The count-back course (December 10, December 23) is safe whether or not a half-day closure counts under 306(a)(2) or 24-11-110.
4. **`crt-co-morgan-security-zones`.** The description is fair on the image, apart from the wording point in the finding below. Both red areas lie on the west part of the complex, north and south of the west wing, and both show paved surface with vehicles. The south one reaches toward, but stops short of, East Beaver Avenue.
5. **`crt-co-morgan-clerk-filing`: the email sentence.** Yes, it is rightly kept to notes. 2021-17 says pro se litigants "will no longer be able to e-mail pleadings" once CCE is open to their case class. That implies an earlier email practice, but no Morgan page publishes one, and the location page lists the address without saying it takes filings. Keeping new cases, fees and money or small claims papers at the counter is the cautious course.

**The drafters' questions (sheriff section):**
1. **`crt-co-morgan-sheriff-service-fees`.**
   - **'NON SVC FEE'.** Yes, both readings are sized right. (a.5) is for "serving and returning", so a paper not served earns only (b.5)'s up-to-$20 return fee. 12.00 kept instead of the $35 fits. $35 plus 12.00 kept doesn't. The criminal subpoena and juvenile lines match 30-1-104(1)(c), (d), (a) and (b) exactly ($7.50 and $5; $15 and $5), which supports the first reading, and the row rightly keeps that to notes.
   - **The blank column.** It is rightly measured against (b.5)'s $20 for an unserved eviction summons.
   - **Mileage.** It is right to state no conflict, since the schedule doesn't say once or per attempt. The zone reading's wording should be widened (finding below).
   - **Credit card fee.** Whether it is a "greater sum" under 106(1) is rightly left to the courts. The course avoids it.
2. **`crt-co-morgan-sheriff-eviction-papers`.**
   - **Title 38 pointer.** Yes, it is fairly called a difference. The page refers "tenant/landlord disputes" questions to title 38, article 12, which does hold the landlord-tenant statutes and the notices 13-40-108(1) names. The page doesn't say the court steps are there, and the course follows title 13, article 40.
   - **Course.** It is safe with nothing published on attempts, mailing or returns. The landlord mails the 112(2) copy themselves, asks for personal service when rent or damages are sought, hands in papers early, gets and checks the return, e-files it and checks the file.
   - **One fix.** The 355(a) sentence needs the money-case limit (finding below).
3. **`crt-co-morgan-sheriff-writ-fee`.**
   - **'$60 / UP TO $200'.** Yes, both readings are fair. The clean image shows the cell on three lines with a slash after $60, which admits "from $60 up to $200" and "$60, plus up to $200".
   - **'POST/PERS'.** It is rightly left without a reading the course depends on. Neither (gg) nor 13-40-122 says how the writ is given to the tenant.
   - **Civil standby.** It is rightly kept to notes. The page offers it only to defendants of criminal restraining orders and civil "kick out" orders.
   - **One fix.** The mileage sentence needs (gg)'s condition (finding below).
4. **`crt-co-morgan-sheriff-collection-fees`.**
   - **$60 writ of execution.** Yes, it is rightly conditional. A writ of execution is levied, and (j) is mileage and actual expenses with no cap. Only if the line is merely for serving does (a.5)'s $35 apply. Delta's $35 line didn't exceed (a.5) either way, so there was nothing to make conditional there.
   - **Till-tap '$60 SVC'.** It is rightly over $35 unless it is part of the levy's actual expenses.
   - **Foreclosure commission.** Measuring it against (x) is right: (x) covers "sales of real estate on an execution or decree, order of court, or other court process". The $10,000 threshold reads "one percent" as 1% of the whole bid, the more natural reading, since the bracket parallels "on all bids under three thousand dollars". If it meant $20 plus 1% of the part over $3,000, the threshold would be $11,000. Either way a flat $100 on a small bid doesn't fit, so I don't make this a finding.
5. **`crt-co-morgan-service-and-returns` after the Chrome read.** Yes, the course is still right. The sheriff's pages say nothing about returns, so "get the return from the sheriff's civil office, check it, e-file it, check the file" still holds.

---

## FINDINGS

### crt-co-morgan-clerk-filing: OK

The address, phone with extension 4, fax, email, clerk, and the location page's hours (Tuesday 8:30) match. So do the county page's daily noon-to-1:00 closure, the statewide page's three lines, and 2021-17's "shall e-file", "Clerks of court shall refuse" and "shall reject e-mailed pleadings" lines (all read in the saved text). 13-40-113.5(1)(b) and (e) are right, and the fee-waiver point is left to the courts. The course keeps Logan round 1's fix: later eviction papers are e-filed, and with a fee waiver they go on paper. The 2020-G assertion and the statewide pointers are right.

### crt-co-morgan-returns-not-published: OK

"No results found.", the advisement and bond hearings at 2:15 p.m. (criminal), Judge Lishchuk (Division 3, Morgan County only) and Magistrate Hockman (Division M, all seven counties) all match. So do 13-40-111(1), 112(3), C.R.C.P. 312(a) (with its 312.5 and 304(e) exceptions), 338(b)-(c) and 13-71-144(1)(b)-(c) (both fee versions). The district judges in notes match the Judges and Staff page. The jury course is the cautious reading (question 2).

### crt-co-morgan-remote: OK

The page's text matches (the livestream warning, "prior approval", "Please contact the court", no join codes). 13-40-113.5(1)(a), with its 48-hour discretion, 113(4)(c) and 113.5(2) are complete. The conflict is limited to residential county court evictions, with the statute controlling. Outside them, the approval rule and co-cjd-23-03-trials-in-person apply. The course uses JDF 105 and the court's connection information, not the livestream.

### crt-co-morgan-closures: OK

The closure list, its heading and the daily lunch closure match the county page. 24-11-101(1)-(2), 24-11-110 and C.R.C.P. 306(a)(1)-(2) are stated rightly. 306(a) reaches "an applicable statute", so it covers 13-40-112(3)'s 7 days. The weekday arithmetic is right, and the course is safe under either reading (question 3).

### crt-co-morgan-self-help: OK

The coordinator's name, counties, phone and email match the Judges and Staff page and the VERIFIED Kit Carson row. So do the facilitator and the "Request an Interpreter" link. The interpreter step follows CJD 06-03's "parties in interest", as the VERIFIED Delta and Montrose rows do.

### crt-co-morgan-mediation-not-published: OK

13-40-110(1)(a)(I)-(III) and (d), read whole, are stated in full. The course sends the written inquiry first and requests mediation only where the tenant receives the benefits. That avoids the over-wide "unless an exemption applies" that Logan round 3 corrected. The listing has no mediation order (40 items read by title), and the county page links only Find a Mediator.

### crt-co-morgan-security-zones: MINOR (zone placement next to Warner Street; orientation not stated)

The order's quoted text matches `txt/media-21153.txt`. Attachment 2 is titled "Morgan County Justice Center". The labels the row names are on the image: "Morgan County Combined Court", "Morgan County Probation" and "Morgan County Sheriff's Office", plus "13th Judicial District Atty" in notes. On `ocr/media-21153/morgan-p-4.png`:
- **Where the zones sit.** Both red areas adjoin the building's west wing, one north and one south. West of each, between the red area and Warner Street, are unshaded parking areas with vehicles. East of the south zone is a larger unshaded lot. So "the west part of the building next to Warner Street" can be read as the zones lying along Warner Street, which they don't. A landlord who reads it that way might think the Warner Street lots are excluded, or that the zones are easy to tell apart from the street.
- **Orientation.** The description assumes north is up. The street labels put Warner Street on the west and East Beaver Avenue on the south, which fits that assumption. The Logan check stated the same assumption.

Replace:
> both on the west part of the building next to Warner Street:
with:
> both on the west part of the building, the side facing Warner Street, with unshaded parking areas between them and Warner Street and a larger unshaded lot east of the south area:

In `notes`, replace:
> the zones are described only as the image shows them.
with:
> the zones are described only as the image shows them, reading it with north at the top (the labels put Warner St on the west and E Beaver Ave on the south). Round 1 compared the description with the image: unshaded parking areas lie between both red areas and Warner Street.

### crt-co-morgan-service-and-returns: MINOR (Rule 355(a)'s 14 days placed in an eviction passage)

13-40-108(1)-(2), 111(1), 112(1)-(3) and 115(1)-(2), all read whole, are stated rightly, with the victim-survivor conditions kept on each. So are C.R.C.P. 304(b)(2), (c) and (d)(1), 355(b) and 515(a), and 2021-17's returns sentence. The course is right (question 1).

One gap. The return passage says "a county court default needs the plaintiff to prove 'by appropriate return' service at least 14 days before the appearance date (C.R.C.P. 355(a))". That is 355(a)'s default "for the amount due" in a county civil case. An eviction summons sets a return 7 to 14 days after it issues (13-40-111(1)), so 14 days' service before it can't be the eviction measure. 355(b) governs the eviction default. In a row about eviction service, the sentence can be read as a 14-day eviction requirement. The VERIFIED Logan and Delta rows say "timely service" here. The course's own check (7 days before the return date) is right.

Replace:
> a county court default needs the plaintiff to prove 'by appropriate return' service at least 14 days before the appearance date
with:
> in a county court money case (not an eviction), a default needs the plaintiff to prove 'by appropriate return' service at least 14 days before the appearance date

### crt-co-morgan-sheriff-service-fees: MINOR (zone fee wording; refund step leaves out mileage; footnote note)

All fee lines, the red lines, the mileage table, the page lines (due at time of service, 60-day refunds, payment types) and the information sheet's heading, address and footer match the transcript and images. (a.5), (b.5), (c.5), (h.5)(I)-(II), (2), 105.5(1)-(2), 106(1)-(2), 109 and 116(1) are quoted rightly. The 'NON SVC FEE' and city-limits readings are sized right (sheriff question 1). The arithmetic is right: $2.50 for 4.5 miles, $3.00 for 5.5, $11.00 for 20, $16.50 for 30, $17.60 for 32, and $35 + $2.50 = $37.50. Three gaps:
- **The zone fee.** The row says zone fees "are charged once for the papers served in that zone during an operational period, not again for each attempt". (h.5)(II) says "The applicable single mileage fee for a zone or zip code shall be charged for all papers served in the zone or zip code regardless of the number of attempts or actual mileage traveled ... during a sheriff's operational period". "Once for the papers" can be read as one fee covering every paper in the zone. 30-1-105.5(2) has its own rule for several papers on one person, or on different persons at the same time and place: the zone fee for the first and $10 for each after. The row should follow the statute's words.
- **The refund step.** "ask for a refund of anything kept above $20 for the return" doesn't allow for mileage. (h.5)(I) allows mileage "for each mile actually and necessarily traveled in serving", which covers trips to attempt service. (b.5)'s $20 limit is on actual expenses, which exclude mileage (30-1-104(2)).
- **Notes.** "has no matching footnote mark on any line" isn't quite right. The writ line directly above the red lines reads '*VALID FOR 49 DAYS FROM ISSUANCE*'. Those asterisks wrap the writ's own text rather than mark a footnote.

Replace:
> and then are charged once for the papers served in that zone during an operational period, not again for each attempt.
with:
> and then the single zone fee is charged for the papers served in that zone without regard to the number of attempts during an operational period (for several papers on one person, or on different persons at the same time and place, 30-1-105.5(2) charges the zone fee for the first and $10 for each after).

Replace:
> ask for a refund of anything kept above $20 for the return, pointing to
with:
> ask for a refund of anything kept above $20 for the return, besides mileage for the trips actually made, pointing to

In `notes`, replace:
> The schedule's '*' on 'SERVICE ON ONE DEFENDANT' has no matching footnote mark on any line.
with:
> The schedule's '*' on 'SERVICE ON ONE DEFENDANT' has no matching footnote mark; the only other asterisks are on the writ line directly above, where they wrap '*VALID FOR 49 DAYS FROM ISSUANCE*'. The red lines are read as applying to service generally.

### crt-co-morgan-sheriff-eviction-papers: MINOR (Rule 355(a)'s 14 days placed in an eviction passage; 504(a) for the small claims timeframe)

The four steps, the title 38 line, the priority line and every schedule line match the transcript and images. The statute and rule text (108, 111(1), 112, 115, 304, 312(a), 355(b), 515(a), 2021-17) is right, and the course is safe (sheriff question 2). Two points:
- **Rule 355(a).** As in crt-co-morgan-service-and-returns: "a county court default needs ... at least 14 days before the appearance date" is the money-case default, not the eviction one.
- **The small claims timeframe.** The row measures the sheriff's "15 DAYS PRIOR" for a small claims summons against 515(a), which is the default rule. The service rule is C.R.C.P. 504(a): "A copy of the notice, claim and summons to appear for trial shall be served at least fifteen days prior to the trial date." The VERIFIED Logan row cites 504 here.

Replace:
> a county court default needs the plaintiff to prove 'by appropriate return' service at least 14 days before the appearance date
with:
> in a county court money case (not an eviction), a default needs the plaintiff to prove 'by appropriate return' service at least 14 days before the appearance date

Replace:
> its 14 days for a county court summons and 15 days for a small claims summons fit C.R.C.P. 312(a) and 515(a).
with:
> its 14 days for a county court summons and 15 days for a small claims summons fit C.R.C.P. 312(a) and 504(a) (with 515(a)'s default rule).

In `citation`, replace:
> C.R.C.P. 304(b)(2), (c), (d)(1), 312(a), 355(a)-(b), 515(a);
with:
> C.R.C.P. 304(b)(2), (c), (d)(1), 312(a), 355(a)-(b), 504(a), 515(a);

In `quote`, replace:
> support the plaintiff's claim. [...] All returns of service shall be filed electronically with the court.
with:
> support the plaintiff's claim. [...] A copy of the notice, claim and summons to appear for trial shall be served at least fifteen days prior to the trial date. [...] All returns of service shall be filed electronically with the court.

### crt-co-morgan-sheriff-writ-fee: MINOR (mileage stated as fitting (gg) without its condition)

The writ line, the page lines, the civil standby lines and (on the clean image) '$60 / UP TO $200' all match. (gg), (1.5) (read whole, as Delta round 3 left it), (2), 106(1), 109, 115(3) and 122(1)(a), (a.5), (b) and (c) are right, and both readings of the fee are fair (sheriff question 3). One gap:
- (gg) allows, "besides actual transportation costs necessarily incurred", actual expenses up to $200, and "Actual transportation costs ... shall only be charged once per location for each service or execution". The row says "Mileage fits as actual transportation costs charged once per location for each service or execution." The schedule's mileage is a per-mile rate ($.55) or a city-limits figure. It doesn't say it is the actual cost, and it doesn't say it is charged once per location. So it fits only as far as it is the actual transportation cost necessarily incurred, charged once per location. The course's refund step ("anything paid beyond the actual expenses and transportation it shows") already works under that reading.

Replace:
> Mileage fits as actual transportation costs charged once per location for each service or execution.
with:
> The schedule's mileage fits only as far as it is the actual transportation cost necessarily incurred, charged once per location for each service or execution; more than that doesn't fit (gg), and the statute controls.

### crt-co-morgan-sheriff-collection-fees: OK

Every line matches the transcript and images, including the till-tap cell. Paragraphs (a.5), (b.5), (f), (g), (i), (j), (k), (l), (m), (r), (s), (t), (x), (y), (z) (with "without sale") and (ee), (ff), read in full, are stated rightly. The release of levy is measured as Logan round 3 left it. The conditional lines and thresholds are sized right (sheriff question 4). (cc), (dd), (u), (e) and (d) are rightly not relied on.

### crt-co-morgan-sc-not-published: OK

The search result and the sheriff's small claims line match. C.R.C.P. 507, 511(b) (with the "at least seven days" reading the VERIFIED row uses) and 515(a), and C.R.S. 13-6-410, are right. The statewide pointers exist and are VERIFIED. Lesson 6 goes to the venue rows, and the course checks venue first.

---

## Contact edits (apply by hand to `court-contacts-CO.csv`)

I checked the 8 Morgan contact rows (Morgan County Court clerk, self_help, courthouse and sheriff_civil; the Small Claims Division clerk; the 13th JD clerk, self_help and courthouse at Morgan County's location) against the saved pages and the Chrome transcript. The following all match:
- the address, phone with extension 4, fax, email and hours (location page), and the lunch closure (county page);
- the Clerk of Court, Jury Commissioner and Probate Registrar, morganjury@, and the judge;
- the coordinator and facilitator;
- the Collections D13 lines (Morgan in-person payments "Monday-Friday: 8 a.m. - 12 p.m.; 1 - 4 p.m.", "No phone payments"; Collection Investigator 970-542-5221);
- the sheriff's address, the 970-542-3445 Administration number on the information sheet, fax 970-542-3453 and dispatch 970-867-2461.

Three edits:
1. **Morgan County Court, `sheriff_civil`, `how_to_file`.** Replace "$35 per paper plus mileage" with "$35 per summons or notice plus mileage ($60 for a civil subpoena; writ of restitution '$60 / UP TO $200', crt-co-morgan-sheriff-writ-fee)". Replace "$10.00 for each additional defendant at the same address" with "$10.00 for each additional defendant at the same address (C.R.S. 30-1-105.5: served at the same time and place)". Not every line is $35, and the $10 fits the statute only for papers served at the same time and place.
2. **Morgan County Court, `courthouse`, `notes`.** After "(crt-co-morgan-security-zones)", add "; on the map both lie beside the west wing, with unshaded parking between them and Warner Street". This matches the row fix above.
3. **13th JD District Court, `clerk` (Kit Carson County Combined Court), `notes`.** Replace "The 13th JD also covers Logan, Morgan, Phillips, Sedgwick, Washington and Yuma, whose clerks are not listed here." with "The 13th JD also covers Logan, Morgan, Phillips, Sedgwick, Washington and Yuma; the Logan and Morgan clerks have their own rows, and the others are later units." This one is optional. The sentence was true when the pilot wrote it, but the Logan and Morgan clerks now have their own rows.
