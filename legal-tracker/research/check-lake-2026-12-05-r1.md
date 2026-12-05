# Independent check, round 1: Lake County Court, Small Claims Division (5th JD)

Staging file: `legal-tracker/research/staging/court-lake.csv` (10 rows, all NEEDS_REVIEW). I checked it on 2026-12-05 from disk only. I fetched nothing, ran no backend tests and edited nothing but this report. I didn't draft the rows. I read every row in full, including `quote`, `citation` and `notes`.

**Counts: 10 checked. OK 5, MINOR 5, SERIOUS 0** (9 edits in staging; 2 contact edits).

No SERIOUS findings. The five MINOR findings:
- **crt-co-lake-remote:** The course says filing JDF 105 puts a written request on file "as the county page asks". The county page asks for "a motion", and the row's own notes say whether a JDF 105 is that motion isn't published. The course is safe in a residential eviction because the statute controls. It still claims a match the texts don't show. It also gives no fallback if the court never sends connection information.
- **crt-co-lake-self-help:** The quote "low-income)coloradolegalservices.org" with no space isn't what the Word file has. `media-6731` (word/document.xml) puts a tab between the two runs. The derived `txt/media-6731.txt` dropped the tab. So the notes' "prints ... with no space (quoted as printed)" is wrong about the source.
- **crt-co-lake-sheriff-service-fees:**
  - "(no statute read sets a number)" is a research phrase in `rule`.
  - The course tells the landlord to fax, but no fax number is published.
  - The course has the landlord prepay $10 for each other paper served "at the same time". It doesn't say what a tenant served at another time costs. This is the same gap Teller round 1 fixed, and the Teller fix's two-reading wording applies here.
- **crt-co-lake-sheriff-writ:** The row states as settled that (gg) sets one $200 limit for service and execution together, and from that finds a conflict. The paragraph names its limit once, "For service and execution". But its next-to-last sentence counts transportation "for each service or execution", which treats the two as separate fee events. So the text admits a reading where the limit applies to each. Under that reading, $60 plus "up to" $200 fits. The conflict should be conditional, with both readings given. The course only asks the landlord to "point to" (gg), so it is safe under both readings and needs no change.
- **crt-co-lake-sheriff-eviction-service** (notes only): the notes say the page "doesn't say whether the sheriff posts papers". The fee table's civil standby line reads "Civil standby-Court ordered or document posting" at no fee. It should be noted, and so should the fact that it doesn't say what it posts. The writ row's notes get the same sentence.

What I did:
- **Quotes.** I wrote and ran my own script (`python3 -I`, paths as arguments, in the scratchpad), not the drafter's builder.
  - Normalization: each quote split on `[...]`; NFKC folding; curly quotes and dashes folded; zero-width spaces, soft hyphens and BOMs dropped; whitespace collapsed. Each piece is tried in three forms: with a lowercase hyphen at a line break joined, with the hyphen kept and the line joined, and as is.
  - HTML is read straight from the saved pages with my own tag stripper. The resource list is read from the Word file itself (`lake/media-6731`, word/document.xml), not from the derived `txt/` copy.
  - Sources:
    - every `courts/lake/*.html` and `media-6731`;
    - the Eagle unit's `txt/` copies of 2026-13 (media-21444), 2026-14 (media-21445), 2024-6 (media-13828), the 2022 rescission (media-5609.ocr.txt) and the statewide E-Filing for Non-Attorneys page;
    - every `rules/lexis/*.txt`, cut at its first "Annotations"/"ANNOTATION" line;
    - C.R.S. 2026 titles 2, 13, 24, 30 and 38, with every ANNOTATION block cut to the next section heading;
    - `federal/usc-15-9058.htm`;
    - the 2023 CO 24 opinion PDF (`pdftotext -layout`).
  - **All 163 pieces are found, none only in an annotation.** Two need comment:
    - The sheriff's "Mail Process to:Drop Process at: ..." runs table cells together. It is found when table cells are read inline (as the drafter's parser does), and not when each cell is a block. The notes say so, and that's acceptable.
    - The Colorado Legal Services piece matches only the derived txt, not the Word file (MINOR above).
  - Each piece's source matches its citation:
    - county page, location page, Judges and Staff, Collections, virtual page and listing, each in its own file;
    - the sheriff's lines in `sheriff-civil.html`, and the office phone and address in `sheriff-home.html`;
    - 2026-13, 2026-14, 2024-6 and the 2022 order in their own files;
    - 13-x only in title 13, 30-1 only in title 30, and 38-12-1502 only in title 38;
    - each C.R.C.P. piece in its own rule file (343, 304, 312, 355, 504, 507, 511, 515);
    - 9058(c) in the U.S.C. file, and ¶ 17 only in the opinion.
  - **Planted negatives: 49 pieces, all caught; 2 positive controls found.** None repeats the drafter's 29.
    - Four annotation-only pieces, each found in the raw file and gone once annotations are cut:
      - title 13's 13-40-108 annotation, "Acknowledgment of receipt of notice is";
      - title 13's 13-52-111 annotation, "Execution lien attaches upon receipt of";
      - title 30's 30-1-104 annotation, "The mileage fee prescribed for the";
      - Rule 304's comment, "An unsworn declaration which complies with the Act is sufficient to prove service under Rule 304(g)."
    - Made-up sentences: the clerk accepting filings by email; the sheriff serving small claims by certified mail.
    - Near misses:
      - the staff meeting on the first Monday; ext. 8; the clerk of court at (719) 293-8150; collections closing at 4 p.m.; "Cash accepted by mail";
      - "before Judge Floyd" on the county page; Courtroom F code 2661 491 6499; the 2022 order's "require WebEx"; 113.5(1)(a) "seventy-two hours"; 113.5(2) "two weeks";
      - 2026-14 "hear district court cases"; 2026-13 "default reassignment judges" for Lake;
      - Rule 312(a) "60 days"; 113(4)(a) "five days";
      - SRLC hours "Every Thursday"; meeting number 2661 236 7751; the interpreter "two days" ahead; Colorado Legal Services at (800) 521-6986;
      - 110(1)(a)(III)(B) "ten total rental units"; 110(1)(d) "with prejudice";
      - subpoena $65; Zone 3 $15.50; two attempts; civil@lakecountyso.org;
      - 105.5(1) "fifteen dollars"; (h.5)(II) "resolution of the sheriff"; (d.5) "thirty dollars";
      - 108(1) "older than eighteen"; 112(2) "third business day"; 9058(c) "45 days"; 1502 "March 27, 2021"; Rule 304(c) "twenty-one years";
      - 5-7 days for a writ; writ service $65; 115(3) "forty-five days"; (gg) "once per attempt"; 122(1)(b) "seven days";
      - attachment or replevin $70; (z) "one hundred dollars"; (ee) "thirty dollars";
      - 13-6-411.5(1) without the student clause; 2024-6 dated 04/17/2025; Rule 511(b) "fourteen days".
    - Positive controls: "Service and Return for Garnishment $20.00" and 1502's "as enacted into law on March 27, 2020".
  - With the 9 edits below applied to a scratch copy, every old text occurs exactly once in its row and field (machine-checked). All 163 pieces are found, and the corrected Colorado Legal Services piece now matches the Word file. The edits add no new id.
- **Higher law read today** (official 2026 text, annotations cut):
  - C.R.S. 13-40-108, 110, 111, 112, 113, 113.5, 115 and 122, each whole;
  - C.R.S. 13-6-405, 13-6-410, 13-6-411.5 and 13-52-111;
  - C.R.S. 30-1-104 ((1)(a) to (gg), (1.5), (2)), 105.5, 106, 108, 109 and 116;
  - C.R.S. 38-12-1502 (whole);
  - C.R.C.P. 304 (whole, rule text) and 511, with the rule text of 312(a), 343(i), 355(a)-(b), 504(a), 507 and 515(a) as quoted;
  - 15 U.S.C. 9058(c) as quoted;
  - 5th JD orders 2026-13, 2026-14 and 2024-6 and the March 7, 2022 rescission (OCR text), read whole.
- **Saved pages read whole:**
  - the Lake county page, location page, Judges and Staff, Collections & Payments, Livestream and Virtual Courtrooms, and the order listing (nine items, all tagged for Lake, the same nine as Eagle's);
  - both searches;
  - the resource list (Word file);
  - the Sheriff and Civil Process pages, and the county home page and site map.
- **Pointer ids.** Every `crt-`, `co-` and `edu-` id in `rule`, `notes`, `citation`, `quote` and `lease_row` exists (machine-checked against the staging file and `court-rules-CO.csv`). Every one outside the staging file is VERIFIED. I read the rows the courses lean on: crt-co-5jd-which-orders-govern, crt-co-5jd-ao-2024-6-recordings, crt-co-form-jdf105-remote-48-hours, crt-co-complaint-remote-and-type, crt-co-notice-service-methods, crt-co-summons-service, crt-co-demand-nonpayment-period and crt-co-demand-breach-period. I also read the Eagle and Teller remote, self-help, sheriff service-fee, writ, collection-fee and small claims rows. The CARES, 38-12-1502 and cautious 30-day wording in the eviction-service row matches the VERIFIED Teller overview row. The small claims venue wording matches crt-co-teller-sc-not-published.
- **No row sends the landlord to the clerk with questions or tells them to research the court.** The collection row's "ask the office before a levy what it will charge" is a question to the sheriff about its own fee, as in the VERIFIED Eagle and Teller collection rows.

**The drafter's open points:**
1. **Does a JDF 105 satisfy the county page's "motion in advance"?** It isn't published. In a residential county court eviction it doesn't need to: 13-40-113.5(1)(a) says the court "shall allow" the choice, and the complaint already designates it (13-40-110(3)(a)). The course (complaint designation, plus JDF 105 well before and at least 48 hours ahead) is safe. It should still not claim that JDF 105 is what the page asks for, and it should give an in-person fallback if no connection information arrives (MINOR). The "any other case" course (file a motion, plan to appear in person unless granted) is right.
2. **The sheriff's three attempts vs. 13-40-112(2)'s "diligent effort".** It is rightly left to the court in the case. 112(2) lets "the person" qualified to serve post after diligent effort; it sets no number of attempts, and neither does C.R.C.P. 304. The course is safe: personal service asked for, posting only after diligent attempts, another adult if the sheriff can't serve in time, and the first-class mailing done in any case. For the notice, 13-40-108(1)'s "at least once on two separate days" is stated, and the course follows it.
3. **"Judge Scott" vs. M. Chris Floyd.** The county page's line says "in County Court". The Judges and Staff page, the virtual page and orders 2026-12 and 2026-13 give Lake one county judge, Chris Floyd. Applying the line to the county judge and keeping the name in notes only is right.
4. **Per-attempt zone mileage.** The conclusion is stated right under both readings of (h.5)(II). Within one operational period, attempts draw no further zone fee whether the fee is per paper or per zone. "At most" for a later period is right, since the statute doesn't define the period and the page doesn't give its own. The (h.5)(I) alternative is given, and so is the commissioners'-resolution condition.
5. **The $50 "Paperwork Not Court Ordered".** It is rightly conditional. If such a paper is a "summons or other writ of process ... not specified in this section" under (a.5), $50 is above the $35 limit; otherwise no paragraph of 30-1-104 names it, which is for the courts. A notice to quit has its own $35 line, so a landlord's demand isn't pushed to $50.
6. **(gg)'s $200 for $60 plus "up to" $200.** Reading it as one limit is the more natural reading, and the VERIFIED Eagle row reads it that way. But (gg)'s own "for each service or execution" admits the other reading, so the conflict should be conditional (MINOR). The Eagle row isn't in this round's scope. It gives only the one-limit reading; I note it as a lead for a targeted fix, not an edit here.
7. **Notice periods by pointer (eviction-service).** Pointing to the statewide period rows is enough here. Unlike Teller's overview, the Lake page states no notice period, so there is nothing to measure. The row states the CARES 30 days and the 1502 cautious course, which are the periods most often missed. The pointed rows (crt-co-demand-nonpayment-period, crt-co-demand-breach-period, crt-co-substantial-violation-notice, crt-co-no-fault-notice) are VERIFIED, and the breach row includes the repeat-violation periods.

---

### crt-co-lake-clerk-filing: OK

These match the location, county, Judges and Staff and Collections pages:
- the address and PO Box 55;
- (719) 293-8100 ext. 9 and fax (719) 293-7420;
- lakeclerks@ as the location's email;
- the hours, the 12:00-1:00 lunch closure and the second-Monday 11:00-12:00 staff meeting;
- the "open to the public Monday-Friday" line;
- Chelsea Hogan, (719) 293-8105, also the Local ADA Coordinator;
- the window hours, payment types, phone line and mail rule ("Cash not accepted by mail.");
- the Collection Investigator Office.

The e-filing lines match the statewide page. 13-40-113.5(1)(b) and (e) are stated rightly, and the fee-waiver line is left to the courts, as in the VERIFIED Eagle and Teller rows. The course is doable and keeps clear of the closed hours.

### crt-co-lake-remote: MINOR (JDF 105 claimed to be what the county page asks; no fallback if connection information doesn't arrive)

The county page's General Information line, the virtual page's prior-approval and livestream lines, Courtroom F's code and the phone line with "pound twice" match. So does the 2022 order's Webex sentence (OCR text, tagged for Lake). 113.5(1)(a), (2) and 113(4)(c) are stated in full. The conflict is confined to residential county court evictions, and outside them the pages, the order and CJD 23-03 apply.

The course says JDF 105 puts a written request on file "as the county page asks". The page asks for "a motion", and the notes rightly say whether JDF 105 is that motion isn't published. The landlord's choice made on the complaint obliges the court to provide connection information (13-40-110(3)(a)). If none arrives, a landlord who planned to appear remotely risks missing the return.

Replace:
> so a written request is on file in advance as the county page asks;
with:
> so a written request is on file in advance (whether JDF 105 is the 'motion' the county page asks for isn't published; in these cases the statute's choice controls); if no connection information from the court has reached you by the day before, be ready to appear in person;

### crt-co-lake-returns-not-published: OK

These match their sources:
- both "No results found." searches;
- one county judge (Division F) and no one under the Magistrate heading;
- 2026-14 (through December 31, 2026, and "compromise" as printed);
- 2026-13's Lake sentence ("Floyed" as printed) and the chief judge's final reassignment;
- 13-40-111(1), 112(3) and 113(4)(a), with "the statute's exceptions";
- Rules 304(b)(2), 312(a) (with "Except as otherwise provided in this Rule and Rule 312.5") and 355(a)-(b).

The course (the summons and court papers control; serving 7 or 14 days ahead; no default before close of business) is safe.

### crt-co-lake-self-help: MINOR (the Colorado Legal Services quote follows the derived txt, not the Word file)

The SRLC paragraph, phone, email, Friday hours, Webex numbers and password match the county page. Claudia Gallardo at the same number for all four counties matches the Judges and Staff page. The Important Links list matches. In the resource list, the Legal and Housing & Immigration entries and both interpreter sentences match the Word file. The course matches the VERIFIED Eagle wording.

The Word file (`lake/media-6731`, word/document.xml) has `<w:t>Colorado Legal Services (civil cases, low-income)</w:t>`, then a run holding `<w:tab/>`, then the hyperlink `coloradolegalservices.org`. The no-space string exists only in the derived `txt/media-6731.txt`, which dropped the tab.

In `quote`, replace:
> Colorado Legal Services (civil cases, low-income)coloradolegalservices.org; (800) 521-6968
with:
> Colorado Legal Services (civil cases, low-income) coloradolegalservices.org; (800) 521-6968

In `notes`, replace:
> Its Legal section prints 'Colorado Legal Services (civil cases, low-income)coloradolegalservices.org' with no space (quoted as printed).
with:
> In the Word file a tab separates 'Colorado Legal Services (civil cases, low-income)' from 'coloradolegalservices.org' (txt/media-6731.txt drops it); the quote gives it as a space.

### crt-co-lake-mediation-not-published: OK

The Important Links line and the listing (no mediation order) match. 13-40-110(1)(a)(I)-(III) and (d) were read today and are stated rightly, including the dismissal without prejudice and the 501(c)(3) and small-landlord exceptions. The course is doable for exempt and non-exempt landlords.

### crt-co-lake-sheriff-service-fees: MINOR (a research phrase in `rule`; a fax course with no number; co-tenants served at another time)

The request routes, the "regardless of successful service" and advance-payment sentences, the three-attempt sentence, the mail and drop-off addresses, the Sheriff page's phone and address, and every fee and zone line match `sheriff-civil.html` and `sheriff-home.html`. Title 30 (104(1)(a.5), (b.5), (c.5), (d.5), (h.5)(I)-(II), (2); 105.5(1)-(2); 106(1); 108; 109; 116(1)) is quoted and stated rightly. 105.5(1)'s "Except as provided in subsection (2)" is kept. The (h.5)(II) and $50 conditions are sized right (open points 4 and 5).

Three fixes:
- "no statute read" is a research phrase. I read 30-1-104 and C.R.C.P. 304 whole today, and neither sets a number of attempts.
- The page names fax but publishes no number, so the course shouldn't send the landlord to fax.
- The course prepays $10 for each other paper "at the same time", which the landlord can't know ahead. The rule already says co-tenants served at different times are separate services. The course should say what that costs, under both readings of (h.5)(II), worded as in the VERIFIED Teller row.

Replace:
> and three attempts are the office's own practice (no statute read sets a number).
with:
> and three attempts are the office's own practice (neither 30-1-104 nor C.R.C.P. 304 sets a number of attempts).

Replace:
> then deliver, mail, fax or email to the sheriff's Civil Process
with:
> then deliver, mail or email (the page names fax but publishes no fax number) to the sheriff's Civil Process

Replace:
> $10 for each other paper served on the same person or at the same address at the same time, and the zone's mileage;
with:
> $10 for each other paper served on the same person or at the same address at the same time, and the zone's mileage (a tenant served at another time is a separate service, at $35, plus the zone's mileage again if served in a later operational period, or in any case under one reading of (h.5)(II));

### crt-co-lake-sheriff-eviction-service: MINOR (notes: the "document posting" line)

These match their sources:
- the $35 notice to quit/FED line, the request routes, the three-attempt sentence and the "Service of Process Questions" link;
- 13-40-108(1)-(2) (older than fifteen; two separate days; three attempts, then posting plus certified mail or courier, for a victim-survivor);
- 110(3.5); 111(1); 112(1)-(3) (diligent effort; first-class mailing by the next business day, alias summons included); 115(1)-(2);
- 38-12-1502(1); 9058(c); ¶ 17;
- Rules 304(b)(2), (c), (d)(1), 355(a)-(b) and 515(a).

The CARES, 1502 and cautious 30-day wording matches the VERIFIED Teller overview row. The course is safe under every reading:
- service by hand or with a family member 18 or older;
- posting only after attempts;
- personal service for rent and damages, and for a victim-survivor;
- the mailing done in any case;
- the return checked and filed before the return date;
- an alias summons if service fails.

The fee table's civil standby section lists "Civil standby-Court ordered or document posting" at "None". It doesn't change the row, but the notes' "doesn't say whether the sheriff posts papers" should mention it.

In `notes`, replace:
> The page doesn't say whether the sheriff posts papers.
with:
> The page doesn't say whether the sheriff posts papers; its fee table's civil standby line, 'Civil standby-Court ordered or document posting', at no fee, doesn't say what documents it posts or whether a summons or notice is among them.

### crt-co-lake-sheriff-writ: MINOR ((gg)'s $200 stated as one limit only)

The writ paragraph (3-5 days' notice, soadmin@), the $60 and "(up to) $200" lines, the zone chart and "Payment may be required in advance" match. These were read whole today and are stated rightly:
- 13-40-122(1)(a)-(c), (a.5), (2), (2.5) and (3)-(4), with the exceptions attached to the SSI, SSDI and Colorado Works 30 days only and the (a.5) opening kept;
- 115(3)'s 49 days;
- (gg)'s transportation, two-hour and detailed-accounting terms;
- 30-1-104(2), 106(1) and 109.

The 3-5 days fit the 10- or 30-day wait, and the course is safe in both.

(gg) reads "For service and execution of any writ of restitution ..., actual expenses not to exceed two hundred dollars", then "Actual transportation costs ... shall only be charged once per location for each service or execution." The second sentence treats service and execution as separate events, so the text admits a limit for each as well as one for both together. The course ("point to" (gg)) is safe under both readings and stays.

Replace:
> but (gg) sets one $200 limit for 'service and execution' together, so for work of two hours or less, more than $200 in actual expenses in all (the $60 and the execution charge together, besides transportation) doesn't fit, and the statute controls;
with:
> but (gg) states its $200 limit once, 'For service and execution', while its transportation sentence speaks of 'each service or execution': if the limit is for service and execution together, then for work of two hours or less more than $200 in actual expenses in all (the $60 and the execution charge together, besides transportation) doesn't fit, and the statute controls; if it applies to the service and to the execution each, the $60 and an execution charge up to $200 fit; which reading is right is for the courts;

In `notes`, replace:
> the page doesn't say whether it posts the writ.
with:
> the page doesn't say whether it posts the writ (its civil standby line, 'Civil standby-Court ordered or document posting', at no fee, doesn't say what it posts).

### crt-co-lake-sheriff-collection-fees: OK

The garnishment, attachment/replevin, general and zone lines match. These are each stated rightly:
- 30-1-104(1)(f) (mileage and actual expenses, no fixed limit), (g) ($20), (i) ($1), (j), (k), (l) (a custodian only on written request), (z) (3%, 2%, 1.5%, $150 cap, the plaintiff or settling person liable) and (ee) ($60);
- 30-1-106(1), 109 and 116(1);
- 13-52-111's ninety days.

No sale line is measured, which is right since the page has none. The course matches the VERIFIED Teller and Eagle collection rows.

### crt-co-lake-sc-not-published: OK

These match their sources:
- the search, the one county judge and no magistrate;
- the county page's motion line and the virtual page's prior-approval line;
- 2024-6's small claims exception and its listing tag for Lake;
- the sheriff's $35, $20 and three-attempt lines.

13-6-410, 13-6-411.5(1)-(3) (read today, with the part 1 contents as in the VERIFIED Teller row) and Rules 504(a), 507, 511(b) and 515(a) are stated rightly. Rule 511(b)'s "seven days prior" appears as "at least seven days before", as in the VERIFIED statewide row, and an objection goes to a judge under 13-6-405(4) and 511(b). Venue is worded as 13-6-411.5 words it, with the cautious course, and says plainly that a moved-away tenant isn't sued in Lake because the rental is there. The course matches the VERIFIED Teller wording.

---

## Contact edits

The 5 new Lake rows (lines 198-202) are identical to `lake/CONTACTS-PROPOSED.csv` (machine-checked) and match the saved pages:
- Clerk and courthouse: the address, PO Box 55, (719) 293-8100 ext. 9, the fax, lakeclerks@ (not a filing address), the hours, lunch closure and staff meeting, Chelsea Hogan, the window and payment lines, the Collection Investigator Office, Courtroom F's code and phone line, and the county page's motion line.
- Self-help: Claudia Gallardo, 970-328-7036, 05selfhelp@, the Friday Webex hours and numbers, no walk-in hours, the interpreter line, and Laurie Mactavish, (970) 328-8566.
- Sheriff: 505 Harrison Ave., PO Box 255 (Attention: Civil Process), (719) 486-1249 from the Sheriff page, soadmin@, no fax number, and the fees and three attempts.
- Small claims clerk: JDF 250 with the fee or a fee waiver request.

Two older 5th JD rows carry notes made stale by this unit, as the drafter listed in the leads. The Lake County Combined Court is also where the district court sits for Lake: the virtual page lists "Lake County Combined Court - Courtroom C", District Court Judge Catherine J. Cheroutes, and the Judges and Staff page lists her for Clear Creek and Lake. Each old text occurs once in the file.

In line 190 (`5th Judicial District, District Court`, clerk, Eagle County Justice Center) `notes`, replace:
> Eagle County's location only; the Clear Creek, Lake and Summit courthouses are later units.
with:
> Eagle County's location. Lake County: the district court sits at the Lake County Combined Court, 505 Harrison Avenue, Leadville (District Court Judge Catherine J. Cheroutes, Courtroom C); see the Lake County Court clerk and courthouse rows. The Clear Creek and Summit courthouses are later units.

In line 192 (`5th Judicial District, District Court`, courthouse, Eagle County Justice Center) `notes`, replace:
> Eagle County's location only; the other counties' courthouses are later units.
with:
> Eagle County's location. Lake County: the Lake County Combined Court, 505 Harrison Avenue, Leadville (see the Lake County Court courthouse row). The Clear Creek and Summit courthouses are later units.

Not an edit: `courts-CO.csv`'s 5th JD next_step still calls Lake a later unit. It isn't a contact row, and the drafter has it as a lead for the merge.
