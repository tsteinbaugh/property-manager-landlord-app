# Independent check, round 2: Teller County Court, Small Claims Division (4th JD)

Staging file: `legal-tracker/research/staging/court-teller.csv` (11 rows, all NEEDS_REVIEW, round 1 applied). I checked it on 2026-12-05 from disk only. I fetched nothing and edited nothing but this report. I didn't draft the rows or run round 1. I read every row in full, including `quote`, `citation` and `notes`.

**Counts: 11 checked. OK 7, MINOR 4, SERIOUS 0** (7 edits in staging; no contact edits).

No SERIOUS findings. The four MINOR findings:
- **crt-co-teller-sheriff-service-fees:** round 1's new parenthetical ("a tenant served at another time is a separate service, at $35 and mileage") contradicts the row's own reading of 30-1-104(1)(h.5)(II), under which the ZIP fee is charged once for the papers served in that ZIP code during an operational period. The text admits two readings: "shall be charged for all papers served in the zone or zip code regardless of the number of attempts ... during a sheriff's operational period" can mean a flat fee for each paper, or one fee for all the papers in the period (30-1-105.5(2) leans toward the first, since it would be needed only if each paper otherwise carried its own fee). The row should give both, and the parenthetical should follow. This is the "a fix can add a new error" pattern, caught before merge; the course stays safe (a landlord who pays mileage again can ask for a fee bill).
- **crt-co-teller-sheriff-writ:** "the court can't issue the writ until 48 hours after judgment" drops 13-40-122(1)(a)'s opening "Except as provided in subsection (1)(a.5) of this section". The VERIFIED co-form-jdf109-writ-stay keeps it and leaves its effect to the courts. The course is safe under either reading.
- **crt-co-teller-sheriff-collection-fees:** (z) is stated narrower than its text (only "a writ of execution"; the paragraph also covers attachment and replevin), and drops its last clause, which a landlord needs: "the plaintiff or any person making any settlement shall be liable to the sheriff for such fees". A landlord who settles with the former tenant after a levy owes the commission.
- **crt-co-teller-sc-not-published:** "part 1 of article 12 of title 38 (the security deposit law)" glosses the part narrower than it is. Part 1 (38-12-101 to -106) also holds late fees (38-12-105) and the pet deposit and pet rent limits (38-12-106); the VERIFIED co-rule-503-a-small-claims-venue and co-rule-509-b3-small-claims-property-manager word it that way. The course doesn't rely on (2), so this is MINOR.

What I did:
- **Quotes.** My own script (`python3 -I`, paths as arguments, in the scratchpad), not the drafter's builder or round 1's.
  - Normalization: each quote split on `[...]`; NFKC folding; curly quotes and dashes folded; zero-width spaces, soft hyphens and BOMs dropped; whitespace collapsed. Each source is tried as is, with a hyphen at a line break joined, and with the hyphen kept and the line joined.
  - HTML read straight from the saved pages with my own tag stripper (block tags break lines, inline tags add nothing; script and style skipped). PDFs through `pdftotext -layout`.
  - Sources: every `courts/teller/*.html`, `*.pdf`, `media-18360` and `txt/*.txt`; every `courts/el-paso/txt/*.txt` (not `.raw.txt`) and `cjo-listing-p*.html`; `courts/eagle/txt/e-filing-non-attorneys.txt`; every `rules/lexis/crcp-*.txt` and `small-claims-*.txt`, each cut at its first "Annotations"/"ANNOTATION" line; C.R.S. 2026 titles 2, 13, 24, 30 and 38 with page headers removed and every ANNOTATION block cut to the next section heading; `federal/usc-15-9058.htm`; the 2023 CO 24 opinion PDF.
  - **All 222 pieces found, none only in an annotation.** Each piece's source matches its citation (Teller pages, CMO media-18360, the sheriff's page, schedule and form; 2018-03, 2025-06, 2022-7, 2022-16 and the mediation papers in their own El Paso files; the listing tags in `cjo-list-p0.html` and El Paso listing pages 1, 4, 5 and 6; 13-x only in title 13, 24-11-110 in title 24, 30-1 in title 30, 38-12 in title 38; each rule piece in its own rule file; 9058 in the U.S.C. file; ¶ 17 only in the opinion).
  - **Planted negatives: 67 pieces, all caught; 2 positive controls found.** None repeats the drafter's 33 or round 1's 40.
    - Five annotation-only pieces, each found in the raw file and gone once annotations are cut: title 13's 13-40-104 annotation "Doctrine of retaliatory eviction not", title 38's "Purpose. The security deposit act was", title 30's "Only statutory fees collected. Since the", the Rule 306 comment's "Under the Rule of Seven, a day is a day", and Rule 312's "Applied in Abts v. Bd. of Educ., 622 P.2d 518 (Colo. 1980)."
    - A made-up sentence (the sheriff takes civil papers at the courthouse window in Cripple Creek).
    - Near misses:
      - courthouse hours to 4:30; fax 719-284-4643; phone payments Option 2; the December 3 notice dated 12-04-2026; e-filing for "small claims cases";
      - 2022-7 reset to the next day the courthouse "is closed", "5 p.m." the day before, and the listing date 02/14/2023;
      - the CMO's "three days prior", defendants marking with numbers, "09 July 2026"; 2018-03's "within 28 days"; 2025-06 superseding "2018-02"; 2025-06 tagged for Teller on the listing;
      - Courtroom T code 2591 251 3062; phone 720-650-7646; eviction returns on Fridays; money returns at 10:00 a.m.; Rule 312(a) "35 days";
      - walk-in hours to 4:30; the coordinator's email at a .gov domain; 2022-16 "often delays"; 13-40-110 "no more than ten total rental units";
      - summons $30.00; subpoena 65.00; a $5.00 additional-person fee; Cripple Creek $16.00; Civil Division hours from 8:00; (a.5) "thirty dollars"; (b.5) "twenty-five dollars"; 105.5 "fifteen dollars";
      - the overview's "5/20/2020", a server over 21, "5 days prior"; 13-40-108 "older than sixteen"; 104(1)(d) exempt "seven days"; ¶ 17 "fifteen days"; 1502 "may comply"; 1303(3) "sixty days"; Rule 304(c) "a party to the action"; 112(2) "third business day";
      - writ issued after "72 hours", posted "72 hours" ahead, "Effective June 28, 2022", serve/post 50.00; 115(3) "forty-five days"; (gg) "three hundred dollars" and "three hours";
      - replevin levying 75.00; sale deposit 1000.00; (y) "seven percent" in the middle band; (z) "two hundred dollars"; 13-52-111 "thirty days";
      - small claims mediation $75; 411.5(1) "a student at any school"; Rule 504(a) "twenty days"; Rule 507 "within seven days"; Rule 511(b) "five days"; Rule 306(a)(1) "except holidays"; 24-11-110 "at a different time"; 113.5(1)(a) "seventy-two hours"; 113(4)(a) "fourteen days"; 113(4)(b) "that the court requests".
    - Positive controls: "Writ of Restitution – Execute 60.00" and the Wednesday 9:00 a.m. money return line.
  - With the 7 edits below applied to a scratch copy, every old text occurs exactly once in its row and field (machine-checked), and all 222 pieces are still found (the two quote edits lengthen existing pieces with the statute's own adjoining words).
- **Round 1's fixes, read against the texts myself:**
  - 13-40-104(1)(e.5) and (j), read whole: (e.5)(II) makes a residential repeat-violation termination effective ten days after notice (three nonresidential or employer-provided, five exempt); (j)(I) sets ten days' notice describing the conduct (three and five for the same exceptions), for disturbing others, a nuisance, or negligent damage. 2023 CO 24 ¶ 17 ("A landlord of a property covered by the CARES Act must give thirty days' notice before filing for FED in Colorado") isn't limited to nonpayment, so "only at a property the CARES Act doesn't cover" for every ten-day notice is no wider than the texts. 38-12-1303(2)(g) and (m) make the repeat-violation and (j) grounds causes, so the for-cause law doesn't change those periods. The overview fix holds and adds no error.
  - 30-1-104(1)(b.5) ("a return on a summons in other than a criminal action not served ... not more than twenty dollars") and (d.5) (subpoenas): the "summons not served" wording holds.
  - 30-1-105.5(1)-(2), read whole: the $10 per further person at the same time and address fits either reading. The new parenthetical is the MINOR finding above.
  - CJO 2022-7, read whole: a full-day closure resets every scheduled case "automatically ... to the same time on the next business day that the courthouse is open", with the 4 p.m. agreement exception (item 4, in-custody transport, isn't a civil matter). The added course step matches it and the VERIFIED crt-co-4jd-cjo-22-07-closures ("without a new notice"). The "except for State Holidays" correction matches: only the county page has those words.
  - CJO 2025-06, read whole: captioned "EL PASO COUNTY COMBINED COURT, FOURTH JUDICIAL DISTRICT, STATE OF COLORADO", signed by Chief Judge Erin Sokol, superseding 2007-06, 2010-01, 2016-02, 2018-03 and Amended 2018-03. The caption fix holds. El Paso listing page 1 tags 2025-06 and 2025-05 "El Paso County" only; page 6 tags 2018-03 for both counties; Teller's page 0 runs 2025-07 (10/28/2025) then 2025-03 Amended (02/03/2025). The reach question is stated no wider than these.
- **Higher law read today** (official 2026 text, annotations cut): C.R.S. 13-6-410, 13-6-411.5; 13-40-104 (to (4)(b)), 108, 110(1)-(4), 111, 112, 113, 113.5, 115, 122 (whole); 13-52-111; 24-11-110; 30-1-104 (whole), 105.5, 106, 107, 108, 109, 116; 38-12-1303(1)-(3)(b), 38-12-1502 (whole); the part 1 headings of title 38 article 12. C.R.C.P. 304 and 306 (rule text). 15 U.S.C. 9058(c) as quoted in 2023 CO 24 ¶ 10; the opinion's ¶¶ 1-17. 4th JD orders 2018-03, 2022-7 and 2025-06, whole; the Division T CMO, whole.
- **Pointer ids.** Every `crt-`, `co-` and `edu-` id in `rule`, `notes`, `citation`, `quote` and `lease_row` (116 references) exists in the staging file, `court-rules-CO.csv` or `lease-clauses.csv`, and every one outside staging is VERIFIED ("co-tenants" is a word). I read the rule text of every pointed-to row; each says what the Teller row leans on it for.

**Fresh checks:**
- **Conflicts.** Each stated conflict quotes both sides, has the rule above controlling, and is sized no wider than the texts: prior approval vs. 113.5(1)(a) (residential county court evictions only); the December 3 notice vs. 2022-7 and 113.5(1)(a) (conditional: whether a hearing went ahead lawfully is for the court); the fee-waiver e-filing bar (for the courts); "can post this notice" vs. 13-40-108(1)-(2); the notice periods; the 10-day writ wait vs. the 30-day cases; "to the curb" vs. 122(2.5); non-service vs. (b.5); the $500 deposit vs. 116(1) and 106(1). The two-readings gaps are the (h.5)(II) and 122(1)(a)/(a.5) points above.
- **Small claims venue.** Stated as 13-6-411.5 words it: (1) whole; (2) with "the defendant's property"; a landlord's use of (2) left to the courts with the cautious course; the moved-away and no-Colorado-county sentences present. Only the part 1 gloss is off (MINOR).
- **The clerk; researching the court.** No row sends the landlord to the clerk for an answer or tells them to research the court; contacts are given for filing, the coordinator and the sheriff, and the fee-bill and deposit questions go to the sheriff under 30-1-109.
- **Plain words.** `rule` carries plain statements, row ids and the site-search sentences, as the VERIFIED rows do; research notes are in `notes`.
- **Courses.** Each course is doable and safe under every reading the row admits, including the closure course (join by Webex; if no hearing is held, appear at the same time on the next open business day), the exhibit course (two business days ahead is never later than Rule 306(a)(1)'s backward count from "at least two days prior"), the 30-day cautious course in any nonpayment eviction, the writ course (10 or 30 days, daylight, inside 49 days, pets) and the small claims course.

**Leads for targeted fixes to VERIFIED rows (not part of this staging file):**
- `crt-co-eagle-sc-not-published` has the same "(the security deposit law)" gloss, and `crt-co-arap-sc-venue-where-property` has "(38-12-101 to 38-12-106, the security deposit part)"; both narrower than part 1's contents as the VERIFIED co-rule-503-a-small-claims-venue words it.
- Other merged sheriff writ rows may state 122(1)(a)'s 48 hours without its "Except as provided in subsection (1)(a.5)" opening; not searched.

---

## FINDINGS

### crt-co-teller-clerk-filing: OK

The address, P.O. box, phone, fax, hours (the county page alone adding "except for State Holidays"), Clerk of Court, general-questions email, window hours, payment types, Options 3 and 4, collections line and the e-filing lines match the county, location, Judges and Staff and Collections pages and the statewide page. The December 3 notice matches the location page. 2022-7, 113.5(1)(a), (b) and (e), Rule 306(a)(1)-(2) and 24-11-110 are stated rightly, with the direction of the count. Round 1's reset step matches 2022-7 and the VERIFIED closures row and adds no error. The delayed-opening rule is in the pointed-to crt-co-4jd-cjo-22-07-closures.

### crt-co-teller-fed-cmo-exhibits: OK

The Division T order matches `txt/media-18360.txt` line by line (in person or Webex under 113.5; 3 copies in person; by Webex, filed and copies served at least two days before trial; numbers and letters; the Webex code; 09 June 2026), and the county page links it as media/18360. 2018-03 and 2025-06 match their files: pro se exhibits uploaded by the Clerk's Office or division staff, audio and video on a CD or DVD before or within 21 days after, physical evidence returned with a receipt and photographs within 21 days. Round 1's caption fix holds. 113(4)(a)-(b), 113.5(1)(a)-(b) and Rule 306(a)(1) are stated rightly.

### crt-co-teller-remote: OK

The virtual page's livestream warning, prior-approval sentence, Courtroom T's code and the phone line match, as do the CMO's paragraphs 1 and 5. 113.5(1)(a) and (2), 113(4)(c) and Rule 343(i) are stated as worded; the conflict is confined to residential county court evictions, with CJD 23-03 applying outside them.

### crt-co-teller-returns: OK

The Thursday 1:30 p.m. and Wednesday 9:00 a.m. lines, one county judge and an empty Magistrate heading, and both "No results found." searches match. 13-40-111(1), 112(3), 113(4)(a), Rules 304(b)(2), 312(a), 355(a)-(b) and 2022-7 are stated rightly. Any 7-to-14-day window holds a Thursday.

### crt-co-teller-self-help: OK

The coordinator's name, phone, email and walk-in hours match the county page; Judges and Staff lists her for Teller with the phone only; the Important Links and the Family Court Facilitator heading match. Pointers say what the row uses them for.

### crt-co-teller-mediation-not-published: OK

2022-16's policy sentences and listing tag (page 4, both counties), the Mediation Office's "mandatory" sentence, "C – Eviction" and the $100 fee match. 13-40-110(1)(a)(I)-(III) and (d) are stated rightly. The course is doable for exempt and non-exempt landlords.

### crt-co-teller-sheriff-service-fees: MINOR (two readings of (h.5)(II); round 1's parenthetical takes the other one)

The mail-in instructions, the schedule's lines, the $10 sentence, the mileage chart, the form's lines and Title 30 match. (II) reads: "The applicable single mileage fee for a zone or zip code shall be charged for all papers served in the zone or zip code regardless of the number of attempts or actual mileage traveled by a sheriff within the zone or zip code during a sheriff's operational period." That can mean a flat fee charged for each paper, whatever the attempts, or one fee covering all papers served there in the period. 105.5(2), which gives the first paper the ZIP fee and each later one $10, would be needed only on the first reading. The row states only the second, and round 1's parenthetical states only the first. Both should be given.

Replace:
> and each fee is charged once for the papers served in that ZIP code during an operational period, not again for each attempt;

with:
> and each fee is charged without regard to the number of attempts; whether (II) means one mileage fee for each paper served or one fee for all the papers served in that ZIP code during an operational period is for the courts;

Replace:
> (a tenant served at another time is a separate service, at $35 and mileage)

with:
> (a tenant served at another time is a separate service, at $35, plus the ZIP code's mileage fee again under one reading of (h.5)(II))

### crt-co-teller-sheriff-eviction-overview: OK

The overview's three steps, the form's return line, 13-40-108(1)-(2), 104(1)(d)-(e.5) and (j), 107.5(4), 110(3.5), 111(1), 112(1)-(3), 115(1)-(2), 38-12-1303(1), (3) and 1502(1), 9058(c), ¶ 17, and Rules 304(b)(2), (c), (d)(1), 355(a)-(b) and 515(a) match. Round 1's rewritten summary sentence holds (see above): every ten-day notice it lists is one the statute sets, ¶ 17 reaches every FED at a covered property, and the 1502 hedge now matches the row's own clause. The CARES and cautious 30-day wording matches the VERIFIED crt-co-cares-30-day-notice and crt-co-cares-adopted-state.

### crt-co-teller-sheriff-writ: MINOR (122(1)(a)'s exception dropped)

The overview's writ lines, the two $60 lines and the mileage chart match. 13-40-122 read whole: (1)(a) opens "Except as provided in subsection (1)(a.5) of this section, a court shall not issue a writ of restitution ... until forty-eight hours after the time of the entry of the judgment". The VERIFIED co-form-jdf109-writ-stay keeps the exception and leaves its effect to the courts. The rest (the 10- and 30-day waits with the exceptions attached to the SSI 30 only, (a.5)'s statement and 30 days, daylight, (1)(c), (2)-(4), (2.5), 115(3), (gg), 104(2), 106(1), 109) is stated rightly, and the course is safe under either reading.

Replace:
> (1) the court can't issue the writ until 48 hours after judgment,

with:
> (1) except as (1)(a.5) provides (how that affects the wait is for the courts; co-form-jdf109-writ-stay), the court can't issue the writ until 48 hours after judgment,

In `quote`, replace:
> a court shall not issue a writ of restitution upon any judgment entered

with:
> Except as provided in subsection (1)(a.5) of this section, a court shall not issue a writ of restitution upon any judgment entered

### crt-co-teller-sheriff-collection-fees: MINOR ((z) narrowed; its settlement-liability clause dropped)

The schedule lines match; (f), (g), (i), (j), (k), (l), (m), (r), (s), (t), (x), (y), (ee) and (gg) are stated as worded; the replevin reading and the $500 deposit measurement hold; 13-52-111's ninety days matches. (z) reads "after writ of execution, attachment, or replevin has been placed in his or her hands and levy or demand for payment has been made on the proper party ... but the fee in no case shall exceed the sum of one hundred and fifty dollars; and the plaintiff or any person making any settlement shall be liable to the sheriff for such fees".

Replace:
> On money collected or settled without sale after a levy or demand on a writ of execution, the commission is 3%, 2% or 1.5% by amount, never more than $150 ((z));

with:
> On money collected or settled without sale after a writ of execution, attachment or replevin is in the sheriff's hands and a levy or demand for payment has been made, the commission is 3%, 2% or 1.5% by amount, never more than $150, and the plaintiff or anyone making the settlement is liable to the sheriff for it ((z));

In `quote`, replace:
> but the fee in no case shall exceed the sum of one hundred and fifty dollars;

with:
> but the fee in no case shall exceed the sum of one hundred and fifty dollars; and the plaintiff or any person making any settlement shall be liable to the sheriff for such fees;

### crt-co-teller-sc-not-published: MINOR (part 1 glossed as only the security deposit law)

The county page's return lines, the search, the Judges and Staff headings, the $60 small claims mediation fee, the Mediation Office sentence and the sheriff's lines match. 13-6-410, 13-6-411.5(1)-(3), Rules 504(a), 507, 511(b) (as the VERIFIED row words it) and 515(a) are stated rightly, and the venue course is safe. Title 38, article 12, part 1 runs 38-12-101 to -106 and includes 38-12-105 (late fees) and 38-12-106 (pet deposit and pet rent limits).

Replace:
> part 1 of article 12 of title 38 (the security deposit law)

with:
> part 1 of article 12 of title 38 (C.R.S. 38-12-101 to -106: security deposits, late fees and pet deposits and pet rent)

---

## Contact edits

None. The 5 Teller rows (lines 193-197) match the saved county, location, Judges and Staff, virtual, Collections and sheriff pages, schedule and form: address and P.O. box, 719-689-7360, hours, tellerclerkgeneral@ (for general questions, not filing), fax, Sheila Griffin, return days, window hours and payment options, jury line 719-689-7366; Lori McLeod, 719-689-6912, her email and walk-in hours; the Civil Division's 11400 Highway 24 and P.O. Box 27, Divide, 719-304-5704, 9:00-5:30, mail-in items and fees, no email; the small claims clerk. Round 1's edits to lines 26 and 27 are in place and correct.
