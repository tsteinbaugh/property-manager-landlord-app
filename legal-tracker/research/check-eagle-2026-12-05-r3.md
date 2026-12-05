# Independent check, round 3: Eagle County Court, Small Claims Division, 5th JD

Staging file: `legal-tracker/research/staging/court-eagle.csv` (14 rows, all NEEDS_REVIEW, with rounds 1 and 2 applied). I checked it on 2026-12-05 from disk only. I fetched nothing and edited nothing but this report. I didn't draft the rows or run rounds 1 or 2. I read every row in full, including `quote`, `citation` and `notes`.

**Counts: 14 checked. OK 9, MINOR 3, SERIOUS 2** (one issue in two rows; 20 edits in staging; 1 contact edit).

SERIOUS (one issue, two rows):
- **crt-co-eagle-sheriff-guides-outdated** and **crt-co-eagle-sheriff-eviction-papers:** Neither row has C.R.S. 38-12-1502(1) (2025): "A landlord who initiates an eviction proceeding for nonpayment of rent against a tenant shall comply with the notice requirements set forth in 15 U.S.C. sec. 9058 (c), as enacted into law on March 27, 2020, notwithstanding any changes in federal law". The VERIFIED `crt-co-cares-adopted-state` states this state duty and leaves to the courts whether it reaches only covered dwellings.
  - Round 2's fix to `crt-co-eagle-sheriff-guides-outdated` added a new error. The row now says "with no thirty-day period in the state statute". A state statute does incorporate the 30 days for nonpayment evictions. Under one reading it does so for every Colorado landlord, not only at a CARES-covered property.
  - Both rows' courses give the 30 days only "at a CARES Act covered property". Under the broad reading of 1502(1), a landlord at an uncovered property who files a nonpayment eviction after the ten-day demand risks dismissal, the outcome in 2023 CO 24. So the courses aren't safe under every reading the texts admit.
  - The fix states 1502(1), leaves its reach to the courts as the VERIFIED row does, and gives the cautious course: in any nonpayment eviction, file no sooner than 30 days after serving the demand.

MINOR:
- **crt-co-5jd-which-orders-govern:**
  - `rule` says "the other three counties' courts are later units", a research-process note in landlord-facing text. It moves to `notes`.
  - The notes say 2026-13's "text is effective September 15, 2026". Its heading's "Effective:" line says February 1, 2026, and only its last paragraph says September 15, 2026.
- **crt-co-eagle-sheriff-service-fees:** The several-papers sentence gives only 30-1-105.5(1). (1) applies "Except as provided in subsection (2)", and (2) governs a county with a zone or ZIP-code mileage structure. The row leaves open whether the sheet's "Zone Mileage Charge" is such a structure ((h.5)(II)), so (2) belongs beside (1). Other VERIFIED sheriff rows state both. The course is unchanged under either.
- **crt-co-eagle-sc-not-published:** The course says "if none does, file in the county where one does". For a tenant who has left Colorado (lesson 6), "the county where one does" isn't a Colorado county. The row never says what the VERIFIED `co-rule-small-claims-venue-check-before-filing` says: where no Colorado county qualifies, small claims has "no nonresident or plaintiff's-county option". The fix adds that and points to the VERIFIED row.
- **Plain words (rolled into the SERIOUS edits):** both sheriff rows say "covered residential premises" for the for-cause law (38-12-1303(1)), right next to "a property covered by the federal CARES Act". A landlord could read the two "covered"s as the same. The edits name the for-cause premises plainly.

What I did:
- **Quotes.** I wrote and ran my own script (`python3 -I`, paths as arguments, in the scratchpad), not the drafter's or the earlier checkers'.
  - Normalization: each quote split on `[...]`, NFKC folded, curly quotes and dashes folded, zero-width spaces, soft hyphens and BOMs dropped, whitespace collapsed. Each piece is tried as is, with a hyphen at a line break joined, and with the hyphen kept and the line joined.
  - Sources:
    - every `courts/eagle/txt/*.txt` (the copied E-Filing page included) and `ocr/media-5609/p-*.txt`;
    - every `rules/lexis/*.txt`, cut at its first "Annotations"/"ANNOTATION" line;
    - C.R.S. 2026 titles 2, 13, 18, 24, 30 and 38, with page headers removed and every ANNOTATION block cut to the next section heading;
    - `federal/usc-15-9058.htm` (tags stripped);
    - the 2023 CO 24 opinion PDF from `CO/opinions/`, extracted with pdftotext into the scratchpad.
  - **All 282 pieces are found, none only in an annotation.** Each piece's source matches its citation: 2-4-108 only in title 2; 13-x only in title 13; 18-12 only in title 18; 30-1 only in title 30; 38-12 only in title 38; each C.R.C.P. piece in its own rule file; the 9058 piece in the U.S.C. file (and quoted in the opinion); ¶ 17 only in the opinion; the 2022 rescission in its OCR pages; the orders and sheriff lines in their own files.
  - **Planted negatives: 23 pieces, all caught; 2 positive controls found.** None repeats rounds 1 or 2.
    - Two annotation-only pieces, each confirmed present in the raw file and absent once annotations are cut: title 13's 13-40-122 annotation "Sheriff subject to minimum standard of", and the Rule 304 comment "An unsworn declaration which complies with the Act is sufficient to prove service under Rule 304(g)."
    - A made-up sentence.
    - Near misses:
      - 9058(c) at "31 days" and 2023 CO 24 ¶ 17 at "ten days' notice";
      - 30-1-106(2) "located in any state" and 304(d)(1) "authorized by appointment or by statute";
      - (e.5)(II) nonresidential at "five days";
      - Courtroom 2's code as 2591 700 5860 and the coordinator's meeting number ending 7751;
      - 13-6-411.5(1) "has a place of business";
      - 122(1)(a) "twenty-four hours" and (gg) "once per trip";
      - Rule 515(a) "at least fourteen days" and 13-52-111 "one hundred twenty days";
      - the staff-meeting closure from 3:30 and El Jebel "Fridays only 9 a.m. - 5 p.m.";
      - late charges "at 2%" and "Postage $3.50";
      - 2-4-108(1) with included and excluded swapped, and Rule 306(a)(1) "excluding holidays";
      - 105.3(1)(c) "used for court hearings" and 13-6-410 "a reasonable fee".
  - With the 20 edits below applied to a scratch copy, every old text occurs exactly once in its row and field (machine-checked). All 285 pieces are found. The three new pieces are 38-12-1502(1) (twice, title 38 only) and 30-1-105.5(2) (title 30 only).
- **Higher law read today** (official text, annotations cut):
  - 15 U.S.C. 9058(a)-(c), whole;
  - 2023 CO 24, ¶¶ 1-4, 10-17;
  - C.R.S. 13-40-104(1)(d)-(e.8), 107 (whole), 108 (whole), 110(1)-(3.5), 112 (whole), 113(4), 113.5 (whole) and 122(1)-(4);
  - C.R.S. 13-6-411.5 (whole), 2-4-108 (whole) and 18-12-105.3 (whole), with 18-12-214(3.5);
  - C.R.S. 30-1-104(1)(a)-(gg), (1.5), (2), and 30-1-105.5, 106, 109 and 116 (each whole);
  - C.R.S. 38-12-1302(1)(a)-(c), 1303(1)-(2) and 1502 (whole);
  - C.R.C.P. 304(d), 306(a), 312(a), 338(b)-(d) and 511(b), rule text only;
  - 5th JD orders 2026-9, 2026-10, 2026-12, 2026-13, 2026-14 and 26-8, read whole, and the 2022 rescission, OCR pp. 2-3;
  - the Eagle location, El Jebel location and county pages, Judges and Staff, the virtual page, and the sheriff's Civil page, information sheet and 2021 document (for the contact rows).
- **Pointer ids.** Every `crt-`, `co-` and `edu-` id in `rule`, `notes`, `citation` and `lease_row` exists (machine-checked against the staging file, `court-rules-CO.csv` and `lease-clauses.csv`). Every one outside the staging file is VERIFIED ("co-tenants" is a word). The ids my edits add, `crt-co-cares-adopted-state` and `co-rule-small-claims-venue-check-before-filing`, exist and are VERIFIED. I read `crt-co-cares-30-day-notice`, `crt-co-cares-covered-property`, `crt-co-cares-adopted-state`, `crt-co-small-claims-venue`, `co-rule-503-a-small-claims-venue`, `co-rule-small-claims-venue-check-before-filing` and the two other small claims venue rows the Eagle row points to.

**Rounds 1 and 2: each fix holds, except the one round 2 sentence above.**
- **15 U.S.C. 9058(c) and 2023 CO 24.**
  - (c)(1) is quoted and stated rightly, and the covered-property summary matches (a)(2) and (a)(4)-(5).
  - ¶ 10 says a live (c) "controls over Colorado's ten-day-notice requirement".
  - ¶ 13 says "although the Moratorium Provision expired, the Notice Provision did not".
  - ¶ 17 is quoted verbatim, and ¶ 3 has the 23-day filing.
  - Stating the 30 days "before filing" at a covered property for every ground matches (c)'s text and ¶ 17, and the VERIFIED Adams and La Plata rows.
  - The only error is the "state statute" sentence (SERIOUS above).
- **13-40-104(1)(d)-(e.5).**
  - The three- and five-day exceptions match (d) and (e).
  - (e.5)(II)'s ten, three and five days match. Its nonresidential limb says "a subsequent violation", not "the same condition", but no landlord course turns on it. No edit.
- **C.R.C.P. 304(d)(1).** The agent route ("or by delivering a copy to a person authorized by appointment or by law to receive service of process") matches word for word. The course (personal or abode service) stays narrower than the rule and safe.
- **30-1-106(2)-(3).** The principal-office condition, the published procedures and "for nonpayment of a fee upon demand or other good cause shown" match.
- **Exhibits.** The fee-waiver step is doable and is safe under both readings of the bar.
- **Round 1's fixes** (clerk notes, returns notes, the $35 notice both ways, the $20 kept, the workplace route, the 10- or 30-day posting date, (gg)'s $200 cap, the Facts guide measurements and the narrowed 2-4-108 / Rule 306(a) hedge) still hold. 306(a)(1) and 2-4-108(1)-(2) both count every day and move only a last day on a weekend or legal holiday.

**Fresh checks:**
- **Conflicts.** Each stated conflict quotes both sides, has the rule above controlling, and is sized no wider than both texts:
  - the Webex discretion and prior approval against 113.5(1)(a), limited to residential county court evictions;
  - 2026-9 against 18-12-105.3(1)(c), (2), (5) and 214(3.5)(b), sized to firearms;
  - the fee-waiver bar, for the courts;
  - the refusal of service and the late charge against 30-1-106;
  - copies, postage, mileage, standby, cancellation, the (j)/(a.5) split and the (x)/(y) commissions, each conditional;
  - the outdated guides.
  The one gap is 38-12-1502(1), in the SERIOUS finding.
- **Small claims venue.** Stated only as 13-6-411.5 words it. (1) is read whole; (2) is stated with "the defendant's property"; a landlord's own use of (2) is left to the courts, with the cautious course. The lesson 6 sentence is there. The minor fix covers a tenant who has left Colorado.
- **The clerk; researching the court.** No row sends the landlord to the clerk for an answer or tells them to research the court. "Follow the court's papers in your case" and the sheriff fee-bill steps (30-1-109) are the method's course.
- **Plain words.** Besides the "later units" and "covered premises" fixes, `rule` carries only row ids and the site-search sentences, as the VERIFIED rows do. The VERIFIED `crt-co-montezuma` district row carries "(a later unit)" in `rule` too; that is outside this file, so there's no edit here.
- **Courses.** Apart from the SERIOUS finding, each course is doable and safe under every reading the row admits. That includes the writ course (the 10- or 30-day wait, daylight, inside the 49 days, the 24-hour cancellation at 970-328-8502), the jury fee course, the mediation course (110(1)(a)(I)-(III) and (d) read today) and prepaying the sheriff.

---

## FINDINGS

### crt-co-5jd-which-orders-govern: MINOR (research-process note in `rule`; 2026-13's effective dates in notes)

The listing (9 items, each tagged for all four counties), 2026-12 (effective September 15, 2026; "may decline"), 2026-14 ("compromise" as printed), 26-8 and the 2022 Webex sentence match their files. The 113.5(1)(a) conflict is sized right.

"the other three counties' courts are later units" is a note about the research plan, not something a landlord acts on. 2026-13 has two effective dates: the heading's "Effective: February 1, 2026" and the last paragraph's "This Order shall be effective September 15, 2026".

Replace:
> (crt-co-eagle-clerk-filing); the other three counties' courts are later units. Orders tagged

with:
> (crt-co-eagle-clerk-filing). Orders tagged

In `notes`, replace:
> Saved eagle/cjo-list-p0.html (9 items, no further pages)

with:
> The Clear Creek, Lake and Summit county courts are later units. Saved eagle/cjo-list-p0.html (9 items, no further pages)

In `notes`, replace:
> 2026-13's listing date is 02/01/2026 and its text is effective September 15, 2026 (signed that day).

with:
> 2026-13's listing date and the 'Effective' line in its heading are February 1, 2026, and its last paragraph makes it effective September 15, 2026 (signed that day).

### crt-co-5jd-ao-2026-9-exhibits: OK

The order's runs match `media-21231.txt`: "Counsel shall be responsible for uploading all exhibits", the three days' notice to the Sheriff's Office, the sheath rule and paragraph 8's photographs. 18-12-105.3(1)(c), (2)(a)-(e), (3) and (5) and 214(3.5)(b), read today, are stated rightly. (2)(e)'s parking-area exception covers only a permit holder's concealed handgun, as stated. Round 2's fee-waiver step holds.

### crt-co-5jd-ao-2024-6-recordings: OK

The quoted runs match `media-13828.txt` and 13-6-410. The course is safe under both readings of the small claims exception.

### crt-co-eagle-clerk-filing: OK

The address, P.O. Box, phones, fax, hours, staff-meeting closure, El Jebel hours and "call the Eagle location Monday through Thursday" line match the location pages. The county page's "limited hours of service" and its "(970) 328-6373" line match. So do the window hours, payment types and E-Filing lines. 113.5(1)(b) and (e), read today, are stated rightly. The course is doable under every reading.

### crt-co-eagle-remote: OK

The virtual page lines, the meeting codes, the phone line and the livestream line match. 113.5(1)(a) and (2), read today, are stated in full, and 113(4)(c) applies "after an answer". The conflict is confined to residential county court evictions. The course follows JDF 105 and the 48-hour rule.

### crt-co-eagle-returns-not-published: OK

The following match their sources, read today:
- 2026-10: Balten gets 6-0 plus all El Jebel cases from August 1, 2026; Causey gets 1-5.
- 2026-13: Causey and Balten take each other's recusals, then Floyd, and the Chief Judge decides.
- 2026-14.
- 13-40-111(1) and 112(3).
- C.R.C.P. 312(a), with its "Except as otherwise provided" clause, and 338(b)-(c).

The jury fee course (pay or waive within 14 days) is safe.

### crt-co-eagle-self-help: OK

The coordinator's number, email, Friday hours and Webex details match. So do Claudia Gallardo and Laurie Mactavish (Judges and Staff) and the interpreter lines (media/6652).

### crt-co-eagle-mediation-not-published: OK

The row matches 13-40-110(1)(a)(I), (II)(A)-(B), (III)(A)-(B) and (d), read today. The course is doable for both exempt and non-exempt landlords.

### crt-co-eagle-sheriff-service-fees: MINOR (30-1-105.5(2) left out beside an open zone-mileage reading)

The fee sheet lines match (zero-width spaces folded), and so do the information sheet's lines. 30-1-104(1)(a.5), (b.5), (c.5), (h.5)(I)-(II), (2), 106(1)-(3), 109 and 116(1), read today, are stated rightly. Round 2's 106(2)-(3) sentence holds.

30-1-105.5(1) opens "Except as provided in subsection (2) of this section". (2) reads: "If a county has adopted a zone- or zip code-based mileage fee structure, ... the sheriff shall charge the single zone- or zip code-based mileage fee for the first process and an additional ten dollars for each subsequent process served." The row leaves open whether the sheet's "Zone Mileage Charge" is an (h.5)(II) structure, so it should give both subsections. Other VERIFIED sheriff rows state (2). The course ("only $10 was charged for each one after the first") is safe under both.

Replace:
> it charges the highest fee for the first and $10 for each one after (30-1-105.5(1));

with:
> it charges the highest fee for the first and $10 for each one after (30-1-105.5(1)), or, where the county has adopted a zone or ZIP code mileage structure under (h.5)(II), the single zone mileage fee for the first and $10 for each one after (30-1-105.5(2));

In `quote`, replace:
> for the first process and an additional ten dollars for each subsequent process served. [...] No sheriff shall refuse

with:
> for the first process and an additional ten dollars for each subsequent process served. [...] If a county has adopted a zone- or zip code-based mileage fee structure, as that term is described in section 30-1-104 (1)(h.5)(II), when any sheriff serves two or more papers on the same person, or serves papers on different persons at the same time and place in the same action, the sheriff shall charge the single zone- or zip code-based mileage fee for the first process and an additional ten dollars for each subsequent process served. [...] No sheriff shall refuse

In `citation`, replace:
> 30-1-105.5(1),

with:
> 30-1-105.5(1)-(2),

### crt-co-eagle-sheriff-eviction-papers: SERIOUS (38-12-1502(1) missing; course gives the 30 days only at a CARES-covered property)

The sheriff's lines and the statute and rule statements match: 13-40-108(1)-(2), 110(3.5), 112(1)-(3), 115(1)-(2), and 304(c)-(d)(1) with round 2's agent route.

**Serious.** (2) lists the notice periods "set by law", with the 30 days only "at a property covered by the federal CARES Act". It leaves out C.R.S. 38-12-1502(1), quoted at the top of this report. The VERIFIED `crt-co-cares-adopted-state` states the duty unconditionally, and its notes leave to the courts whether it reaches only covered dwellings:
- 1502(1)'s subject is "A landlord who initiates an eviction proceeding for nonpayment of rent", which points to every landlord.
- 9058(c)'s requirements are those of "The lessor of a covered dwelling unit", and 1502(2) helps landlords tell "whether any of the landlord's properties are a covered dwelling". Both point to the covered scope.

Under the broad reading, every nonpayment eviction in Colorado needs the 30 days before filing. So the course "30 days before filing at a CARES Act covered property" isn't safe at an uncovered property. The fix states 1502(1), leaves its reach to the courts, and adds the cautious course. The same edit names the for-cause premises plainly, so "covered" isn't read as CARES coverage.

Replace:
> crt-co-cares-covered-property), with cause required for covered residential premises (38-12-1303(1); crt-co-for-cause-required);

with:
> crt-co-cares-covered-property); a state statute also has every landlord who starts an eviction for nonpayment of rent comply with the notice requirements of 9058(c) as enacted in 2020, and whether that reaches a property the federal law doesn't cover is for the courts (C.R.S. 38-12-1502(1); crt-co-cares-adopted-state); and cause is required for the residential premises the for-cause law covers (those 38-12-1302(1) doesn't exempt) (38-12-1303(1); crt-co-for-cause-required);

Replace:
> use the period the law sets, on the JDF notice forms (30 days before filing at a CARES Act covered property);

with:
> use the period the law sets, on the JDF notice forms (30 days before filing at a CARES Act covered property; in any eviction for nonpayment of rent, the cautious course is to file no sooner than 30 days after serving the demand);

In `quote`, replace:
> provides the tenant with a notice to vacate;

with:
> provides the tenant with a notice to vacate; [...] A landlord who initiates an eviction proceeding for nonpayment of rent against a tenant shall comply with the notice requirements set forth in 15 U.S.C. sec. 9058 (c), as enacted into law on March 27, 2020, notwithstanding any changes in federal law that may occur or may have occurred subsequent to this date.

In `citation`, replace:
> 38-12-1303(1); C.R.C.P.

with:
> 38-12-1303(1), 38-12-1502(1); C.R.C.P.

In `notes`, replace:
> 112, 115 and 38-12-1303 read 2026-12-05

with:
> 112, 115, 38-12-1303 and 38-12-1502 read 2026-12-05

### crt-co-eagle-sheriff-writ: OK

The fee lines, the 2021 document's lines and the cancellation lines match. 13-40-122(1)(a)-(c), (a.5), (2)-(4) and (2.5), 115(3), 30-1-104(1)(gg), (1.5), (2) and 106(1), read today, are stated rightly. The $200 cap and the conditional mileage, standby and cancellation lines are sized to (gg). The course is doable and safe under each reading.

### crt-co-eagle-sheriff-collection-fees: OK

The fee and Sales page lines match. 30-1-104(1)(a.5), (f), (g), (i)-(m), (r)-(t), (x)-(z), (ee), 106(1), 109 and 13-52-111 are stated rightly against the text read today.

The arithmetic checks:
- 1% of $7,500 = $75;
- $75 ÷ 0.07 ≈ $1,071.43;
- the 6% band tops out at $60.

The conditional $60 lines and the $75 sale fee are sized to the texts.

### crt-co-eagle-sheriff-guides-outdated: SERIOUS (round 2 added "no thirty-day period in the state statute"; 38-12-1502(1) missing; plain-words "covered")

The quoted statements match `sheriff-eviction-process.txt` and `sheriff-landlord-tenant-facts.txt`. Round 1's and round 2's measurements hold (see above), except the following.

**Serious.** Round 2's edit has the row say the ten-day demand comes "with no thirty-day period in the state statute". C.R.S. 38-12-1502(1) (2025) has every landlord who starts a nonpayment eviction comply with 9058(c)'s notice requirements. So a state statute does carry a thirty-day period, at least at covered dwellings, and under one reading for every nonpayment eviction; the VERIFIED `crt-co-cares-adopted-state` leaves that reach to the courts. Under the broad reading, the sheriff's "thirty days ... before the landlord can seek additional remedy in the courts" is the period for every nonpayment case. The row's course (30 days only at a CARES-covered property) is then unsafe at an uncovered property.

The fix:
- narrows the sentence to 13-40-104, which really has no thirty-day period;
- adds 1502(1) with its reach left to the courts;
- gives the cautious course;
- replaces "covered residential premises" and "covered premises" (the for-cause law, 38-12-1303(1)), which now sit next to the CARES "covered property", with plain wording.

Replace:
> with no thirty-day period in the state statute; but at a property covered

with:
> with no thirty-day period in 13-40-104; but at a property covered

Replace:
> so at such a property the document's thirty days is still the period, though not for the reason it gives;

with:
> so at such a property the document's thirty days is still the period, though not for the reason it gives; and since 2025 a state statute has every landlord who starts an eviction for nonpayment of rent comply with the notice requirements of 9058(c) as enacted in 2020 (C.R.S. 38-12-1502(1); crt-co-cares-adopted-state), and whether that reaches a property the federal law doesn't cover is for the courts, so the cautious course in any eviction for nonpayment of rent is to file no sooner than 30 days after serving the demand;

Replace:
> for covered residential premises a landlord may not serve

with:
> for the residential premises the for-cause law covers (those 38-12-1302(1) doesn't exempt) a landlord may not serve

Replace:
> so for covered premises the end of a lease term

with:
> so for those premises the end of a lease term

Replace:
> and at a property covered by the CARES Act give 30 days' notice before filing (crt-co-cares-30-day-notice).

with:
> and at a property covered by the CARES Act give 30 days' notice before filing (crt-co-cares-30-day-notice); in any eviction for nonpayment of rent, the cautious course is to file no sooner than 30 days after serving the demand (C.R.S. 38-12-1502(1); crt-co-cares-adopted-state).

In `quote`, replace:
> A landlord of a property covered by the CARES Act must give thirty days' notice before filing for FED in Colorado.

with:
> A landlord of a property covered by the CARES Act must give thirty days' notice before filing for FED in Colorado. [...] A landlord who initiates an eviction proceeding for nonpayment of rent against a tenant shall comply with the notice requirements set forth in 15 U.S.C. sec. 9058 (c), as enacted into law on March 27, 2020, notwithstanding any changes in federal law that may occur or may have occurred subsequent to this date.

In `citation`, replace:
> 38-12-1303(1), (2)(c);

with:
> 38-12-1303(1), (2)(c), 38-12-1502(1);

In `notes`, replace:
> Compare crt-co-montezuma-sheriff-faq-outdated and crt-co-pueblo-sheriff-faq-procedure.

with:
> C.R.S. 38-12-1502 read whole in the official 2026 text (title 38); its reach beyond covered dwellings is left to the courts, as in the VERIFIED crt-co-cares-adopted-state. Compare crt-co-montezuma-sheriff-faq-outdated and crt-co-pueblo-sheriff-faq-procedure.

### crt-co-eagle-sc-not-published: MINOR (course silent where no Colorado county qualifies)

The search result, 13-6-410, 13-6-411.5(1)-(2) as worded and Rules 504(a), 507, 511(b) and 515(a) match. Venue is stated only as 13-6-411.5 words it.

The course's "if none does, file in the county where one does" leaves a landlord whose former tenants all now live out of state (lesson 6) without the point that matters. Colorado small claims then has no county to use. The VERIFIED `co-rule-small-claims-venue-check-before-filing` says "small claims has no nonresident or plaintiff's-county option".

Replace:
> and if none does, file in the county where one does (co-rule-small-claims-tenant-left-state-after-filing, co-rule-small-claims-tenant-residence-unknown);

with:
> and if none does, file in the Colorado county where one does; where none lives, works, studies or has a business office anywhere in Colorado, small claims has no nonresident or plaintiff's-county option (co-rule-small-claims-venue-check-before-filing, co-rule-small-claims-tenant-left-state-after-filing, co-rule-small-claims-tenant-residence-unknown);

---

## Contact edits

**Line 185 (Eagle County Court, clerk, El Jebel), `notes`.** Round 2's hand-applied edit left out the period before the next sentence.

Replace:
> not the clerk's window No page says which location

with:
> not the clerk's window. No page says which location

The other 8 Eagle and 5th JD contact rows (lines 184 and 186 to 192) match the saved pages:
- the addresses and P.O. Boxes (El Jebel's box lists "In Person and Mailing Address: 20 Eagle County Drive Suite B");
- the phones, fax numbers, hours and staff-meeting closure;
- the Clerk of Court's two emails (location page; Judges and Staff with 970-328-8584);
- Collections 970-328-8562 and 5thCollections@;
- the coordinator, the Family Court Facilitator (970-328-8566) and the Court Executive (Michael Pisciotta, 970-328-4487);
- the Webex codes;
- the sheriff's numbers: 970-328-8502 on the information sheet, 970-328-8500 x3 on the Civil page and ext 2 in the 2021 document;
- the sheriff's general email, fee lines and return line.

The sheriff's hours are rightly "Not published". "later units" in the contact rows' `notes` is fine there.

---

## Spot-check

1. **Nonpayment notice, 30 days** (`crt-co-eagle-sheriff-guides-outdated`, `crt-co-eagle-sheriff-eviction-papers`): 15 U.S.C. 9058(a)(1)-(2), (c); 2023 CO 24 ¶¶ 3, 10, 13, 17; C.R.S. 38-12-1502(1)-(2); 13-40-104(1)(d).
2. **Small claims venue** (`crt-co-eagle-sc-not-published`): C.R.S. 13-6-411.5(1)-(3); C.R.C.P. 503(a), 515(a).
3. **Writ timing** (`crt-co-eagle-sheriff-writ`): C.R.S. 13-40-122(1)(a), (a.5), (b), (c); 13-40-115(3).
4. **Sheriff's writ and service fees** (`crt-co-eagle-sheriff-writ`, `crt-co-eagle-sheriff-service-fees`): C.R.S. 30-1-104(1)(a.5), (b.5), (gg), (2); 30-1-105.5(1)-(2); 30-1-106(1)-(3).
5. **Remote choice and e-filing in an eviction** (`crt-co-eagle-remote`, `crt-co-eagle-clerk-filing`, `crt-co-5jd-ao-2026-9-exhibits`): C.R.S. 13-40-113.5(1)(a), (b), (e), (2); 13-40-113(4)(c).
