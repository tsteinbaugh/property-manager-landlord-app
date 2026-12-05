# Independent check, round 3 (last): Routt County Court, its Small Claims Division, and the Routt County Sheriff

Staging file: `legal-tracker/research/staging/court-routt.csv` (14 rows, all NEEDS_REVIEW): 6 county court rows, 6 Routt County Sheriff rows (filed under Routt County Court) and 2 Small Claims Division rows. I checked it on 2026-12-05 from disk only. I fetched nothing, ran no backend tests, didn't use git and edited nothing but this report. I didn't draft the rows or run rounds 1 and 2. I read every row in full, including `quote`, `citation` and `notes`.

**Counts: 14 checked. OK 12, MINOR 2, SERIOUS 0** (2 edits in staging; no contact edits).

No SERIOUS findings. Round 2's fixes hold and add no new error:
- **The lien row's whole-house course** matches 38-20-102(3)(a) ("rooms or apartments") and the VERIFIED edu-landlord-lien-co ("assume it may not, and plan on an ordinary money claim instead"). Not holding, selling or disposing of property under the lien is lawful under either reading of (3)(a), so the course is safe under both. Suing for what's owed is always open (38-20-113).
- **The new quotes and citations** are verbatim and each sits under the section its row cites:
  - 13-40-107(1) and (2)(d) in the eviction-info row;
  - 30-1-104(1)(ee) in the writ row, with (ee) now in `citation`;
  - (l)'s twelve-dollar sentence in the collection row;
  - 38-20-107(1)'s installment sentence in the lien row;
  - 50 U.S.C. 3958(c) in the lien row.
- **The statements built on them** are no wider or narrower than the text:
  - three days for a week-to-month tenancy or a tenancy at will, only where 107(1) reaches;
  - $60 for a return on execution;
  - $12 a day of twelve hours, only on written request;
  - the installment option "at the option of the lienholder";
  - "knowingly ... or attempts to do so", a fine or up to a year.

The two MINOR findings:
- **crt-co-routt-sheriff-landlord-lien:** the rule states 116(2) in full. But the course's abandoned-property step stops at sending the fifteen-day notice. It leaves out keeping the notice and receipt for a year and publishing the notice if it comes back unclaimed. A landlord who follows only the course could dispose of property without substantially complying, which costs the property's value, at least $100, and attorney fees (107(2)).
- **crt-co-routt-sheriff-writ:** item (4) says storage costs are "recovered by disposing of it under the landlord's lien". 13-40-122(4) says "under any lien rights the landlord has". After round 2's whole-house fix to the lien row, the writ row's wording assumes a lien that a whole-house landlord should assume it may not have.

What I did:
- **Quotes.** I wrote and ran my own scripts (`python3 -I`, paths as arguments, in `chk-routt-r3/` in the scratchpad). I didn't use the drafter's builder or the earlier rounds' scripts.
  - Normalization: each quote is split on `[...]`; NFKC folding; curly quotes and dashes folded; zero-width spaces, soft hyphens and BOMs dropped; whitespace collapsed. Each piece is tried with a lowercase hyphen at a line break joined, with the hyphen kept and the line joined, and as is. Matching is case-sensitive.
  - HTML goes through my own parser (script and style skipped; block tags become a space, inline tags dropped; entities unescaped). Every PDF goes through my own `pdftotext` runs, plain and `-layout`, not the `txt/` copies.
  - Sources:
    - every `courts/routt/*.html` and `*.pdf`;
    - `eagle/txt/e-filing-non-attorneys.txt`;
    - every `rules/lexis/*.txt`, cut at its first "Annotations"/"ANNOTATION" line;
    - C.R.S. 2026 titles 13, 18, 24, 30 and 38, with page headers dropped and every ANNOTATION block cut to the next section heading;
    - `federal/*.htm` and the 2023 CO 24 opinion PDF.
  - **All 335 pieces are found, none only in an annotation.**
  - Each statute piece was mapped to the section it sits under and compared with its row's `citation`. Every cited section has a quoted piece, and every quoted section is cited (the lien row's 112 to 115 fall in its cited "38-20-111 to 38-20-116(2)"). The page, sheet and handbook pieces are each found only in the files their citations name.
  - **Planted tests: 24 near misses and 3 annotation-only pieces, all caught; 6 positive controls found.** None repeats the drafter's 58 or the earlier rounds'.
    - Near misses, aimed mostly at round 2's new text:
      - 13-40-107(2)(d) "at least five days"; 107(1) "(1)(c)" in place of "(1)(d)";
      - (ee) "fifty dollars"; (l) "ten dollars" and "per diem of eight hours";
      - 38-20-107(1) "at the option of the owner", an extension "not to exceed sixty days", "forty-five days";
      - 3958(c) "not more than two years" and "willfully"; 3958(a)(1) "60 days thereafter";
      - 102(3)(a) "rooms, apartments, or houses";
      - 116(2) records kept "two years" and a receipt "signed by any adult";
      - 109(1) "one hundred dollars" for keeping; 108(2) "five nor more than ten days";
      - 110(3.5) "the landlord may disclose";
      - the lien sheet's "Landlord liens are executed by the Sheriff's Office.";
      - Tuesday evictions; a $45.50 deputy rate; a .755 mileage rate;
      - "15 minutes early" for small claims mediation;
      - 38-12-510(2) "two times the monthly rent";
      - (gg) "three hundred dollars".
    - Annotation-only pieces, each found in the raw title text and absent once annotations are cut:
      - title 30's "Farmers Union Milling &" (under 30-1-104);
      - title 13's "Allegation held one of material facts" (under 13-40-110);
      - title 38's "Section is in derogation of common law" (under 38-20-102).
    - Positive controls: 107(1)'s installment sentence, 3958(c), (ee), (l)'s twelve-dollar sentence, 110(3.5) and 13-40-107(2)(d).
  - Each fix's old text below occurs exactly once in its field and in the row (machine-checked). Neither fix adds rule text that needs a new quote: 116(2) and 13-40-122(4) are already quoted whole in their rows.
- **Statutes and rules read for this check** (official 2026 text, annotations cut):
  - C.R.S. 38-20-102, 107, 108, 109, 111 to 116;
  - 13-40-107, 110(3.5) and 122 (whole);
  - 38-12-1302(1), 1501, 1502;
  - 30-1-104 (whole);
  - 13-22-311;
  - 50 U.S.C. 3958 (whole).
- **The lien row against edu-landlord-lien-co.** The two rows agree on:
  - who has the lien;
  - the exclusions and no attorney fees;
  - the 30 and 60 days and the 30-day extension;
  - judgment before sale;
  - the 10 a.m. to 4 p.m. auction;
  - the $90 cap;
  - the abandonment presumption and its 15-day notice;
  - the 107(2) penalty;
  - the 38-12-510 trap.

  The house doubt is stated the same way in both, and the course now follows edu's cautious course.
- **Pointer ids.** Every `crt-co-*`, `co-*` and `edu-*` id in `rule`, `citation`, `notes` and `lease_row` exists in `court-rules-CO.csv`, the staging file or `lease-clauses.csv`. (The regex hit "co-tenants" is an English word, not an id.) No staging id is already merged. Both court names are in `courts-CO.csv`.
- **Plain words and safety.**
  - No `rule` carries research notes. I scanned for process words: round, checker, drafted, corpus, fetched, file names, VERIFIED.
  - No row sends the landlord to the clerk with questions or asks them to research the court. The pre-filing date call and the sheriff calls are the court's and the office's own published steps.
  - Every course is doable and safe under every reading. The two MINOR fixes tighten the lien row's abandoned-property steps and the writ row's lien wording.
- **Settled points.** I didn't reopen any settled point from the Moffat, Teller or Routt logs:
  - the pre-filing date call;
  - the 9-noon and 2-4 window;
  - the remote course;
  - the CARES and 1502 wording;
  - the handbook measurements;
  - the (gg) readings;
  - the (y) reading.

---

## FINDINGS

### crt-co-routt-clerk-filing: OK

These match their pages:
- the address, 970-879-5020 and ext. 7, and routtclerk@;
- the three hour statements, and the 9-noon and 2-4 window inside all of them;
- Carmma Parkison;
- the email guidelines;
- Opt. #7 and the mail and online payment lines;
- the statewide e-filing lines.

13-40-113.5(1)(b), (e) are quoted and stated rightly.

### crt-co-routt-eviction-returns: OK

The page's two eviction lines match word for word. These are stated rightly:
- 13-40-111(1), 112(3) and 113(1)(a), (4)(a);
- 24-11-110;
- C.R.C.P. 303.1(b), 304(b)(2), (c), 316.5(b) and 355(b).

The 113.5 reference rests on the pointer to crt-co-routt-remote.

### crt-co-routt-money-returns: OK

The Thursday 2:00 PM line matches. These are stated rightly:
- 13-22-311(1)-(4), read today;
- 13-6-102;
- C.R.C.P. 312(a), 316(b) and 355(a).

### crt-co-routt-remote: OK

The virtual page's lines, both meeting codes and 720-650-7664 match. 13-40-113.5(1)(a), (2) and 113(4)(c) are stated in full, with the statute controlling only in residential county court evictions.

### crt-co-routt-self-help: OK

Every statement matches the county page and Judges and Staff, including meeting # 2591 679 6541 and Stella Munoz.

### crt-co-routt-eviction-mediation-not-published: OK

13-40-110(1)(a), (d) are stated rightly, and the course is the VERIFIED Moffat course.

### crt-co-routt-sheriff-service-fees: OK

These are stated rightly, against 30-1-104 (whole, read today), 105.5, 106, 108, 109 and 116(1):
- (a.5), (b.5), (c.5), (d.5), (h.5)(I)-(II) and (2);
- both readings of (h.5)(II) for a second attempt;
- the conditional phone-attempt and notary lines;
- 105.5(1) yielding to (2).

Every figure and number matches the sheet and the two pages. The course keeps "a tenant served at another time is a separate service".

### crt-co-routt-sheriff-eviction-service: OK

These are stated rightly:
- 13-40-108(1)-(2);
- 110(3.5) (quoted: the piece breaks "victim-survivor" across a line);
- 111(1);
- 112(1)-(3);
- 115(1)-(2);
- C.R.C.P. 304(b)(2), (c), (d)(1), (g)(1), 355(a)-(b) and 515(a).

The course's sheriff timing and alias-summons steps are safe under every reading.

### crt-co-routt-sheriff-eviction-info: OK

Round 2's 13-40-107 pieces are in `quote`, verbatim, and 107 is in the notes' list of sections read. The 107 sentence is right:
- 107(1) reaches nonresidential property and the residential premises 38-12-1302(1)(a), (b), (d), (e) and (f) exempt (short-term rentals, owner-occupied, employer-provided housing, tenants under twelve months, tenants not known to the landlord);
- (2)(d) gives "at least three days" for a tenancy of a week to under a month or at will.

The "3-day" summary's limits read correctly. Its 38-12-1502 caveat is attached only to employer-provided housing, which is right, since part 15's "landlord" is 38-12-502(5)'s.

### crt-co-routt-sheriff-writ: MINOR (item (4) assumes the landlord has a lien)

Round 2's (ee) fix holds. "For making return on execution, in counties of every class, actual expenses, but not more than sixty dollars;" is in `quote`, (ee) is in `citation`, and the parenthesis "(ee)'s $60 is for a return on an execution" matches it. These are stated rightly:
- 13-40-122 (whole, read today): the (a.5) opening, the exceptions attached only to the SSI, SSDI and Colorado Works 30 days, daylight execution and (1)(c);
- 115(3)'s 49 days;
- (gg)'s two readings;
- (1.5) and (2).

One wording point. 13-40-122(4) lets a landlord who stores the property recover storage costs by disposing of it "under any lien rights the landlord has under part 1 of article 20 of title 38". The row says "under the landlord's lien". After round 2, the lien row tells a landlord who rents a whole house to one household to assume the lien may not reach it. The writ row should keep the statute's conditional wording and point there.

In `rule`, replace:
> recovered by disposing of it under the landlord's lien or by requiring payment before the tenant takes it back
with:
> recovered by disposing of it under any lien rights the landlord has under part 1 of article 20 of title 38 (if you rent a whole house to one household, assume you may have none: crt-co-routt-sheriff-landlord-lien) or by requiring payment before the tenant takes it back

(13-40-122(4) is already quoted whole in this row: "the landlord may either dispose of the personal property under any lien rights the landlord has under part 1 of article 20 of title 38, C.R.S., or the landlord may allow the tenant to recover the personal property after paying the reasonable storage charges incurred by the landlord.")

### crt-co-routt-sheriff-landlord-lien: MINOR (the course's abandoned-property step leaves out 116(2)'s records and publication)

Round 2's fixes hold.
- **The whole-house course.** 38-20-102(3)(a) gives the lien to "Any person who rents furnished or unfurnished rooms or apartments for the housekeeping purposes of the person's tenants". The row leaves the house question to the courts, and the course has a whole-house landlord not hold, sell or dispose of property under the lien, by foreclosure or as abandoned property, and sue instead. That's lawful under either reading, and it matches the VERIFIED edu-landlord-lien-co. "Where you do rely on the lien" scopes the remaining steps rightly.
- **107(1)'s installment sentence** is quoted verbatim. The rule's "at the landlord's option" and "the cautious course counts from the first unpaid rent" fit "at the option of the lienholder".
- **3958(c)** is quoted verbatim from `usc-50-3958.htm`, and the rule's "knowingly acting contrary to that, or trying to, is a federal crime punishable by a fine, up to a year in prison, or both" matches it. 3958(a)(2) brings a lien "for any other reason" within (a)(1), so the landlord lien is covered.
- **The notes** now match round 1's venue text.
- **The rest, read whole today:**
  - 102(3)(a)-(c);
  - 107(1)-(3);
  - 108(1)(c)-(e) and (2) (three to five days);
  - 109(1) (ten days' notice, the lienor's county, cash, 10 a.m. to 4 p.m., $90, the residue);
  - 111 to 115;
  - 116(1)-(2);
  - 13-40-122(4);
  - 38-12-510.

  All are stated no wider or narrower than the text.

One gap in the course. Item (6) of the rule states 116(2) in full. But the course's abandoned-property step says only "wait until the property is presumed abandoned and send the fifteen-day notice by registered or certified mail signed by the addressee only". 116(2) also requires:
- "The lienholder shall maintain in his records for a period of one year a copy of said notice together with the return receipt signed by the addressee, or, if said notice is returned unclaimed, said notice and the proof of return unclaimed shall be so maintained";
- "If the written notice is returned unclaimed, the lienholder shall publish said notice at least one day in a newspaper in the county in which the property is located or, if no newspaper is published in that county, then a newspaper in some adjoining county."

Selling or disposing "without substantially complying with this article" costs the property's value, at least $100, and attorney fees (107(2)). The statute sets no deadline for the publication; publishing before any sale or disposal is the course that is safe under every reading.

In `rule`, replace:
> or wait until the property is presumed abandoned and send the fifteen-day notice by registered or certified mail signed by the addressee only;
with:
> or wait until the property is presumed abandoned and send the fifteen-day notice by registered or certified mail, return receipt requested, signed by the addressee only, keep the notice and the receipt (or the proof of return unclaimed) for a year, and, if the notice comes back unclaimed, publish it at least one day in a newspaper in the county where the property is (or an adjoining county if none is published there) before you sell or dispose of anything;

(38-20-116(2) is already quoted whole in this row, and "38-20-111 to 38-20-116(2)" is cited.)

### crt-co-routt-sheriff-collection-fees: OK

Round 2's (l) fix holds. "such custodian or deputy shall receive twelve dollars per diem of twelve hours, or fraction thereof, which shall be taxed as costs in the case;" is in `quote`, and the rule's "at $12 a day of twelve hours" and "only on the plaintiff's written request" match. These are stated rightly, against 30-1-104 (whole, read today):
- (f), (g), (i), (j), (k), (m), (r), (s), (t), (x), (y), (z), (ee) and (ff);
- the (y) reading of the sheet's extra five-percent clause;
- (z)'s $150 limit and who is liable;
- 13-52-111 and C.R.C.P. 403 to 304(c).

### crt-co-routt-sc-returns-mediation: OK

The small claims line, Courtroom 1A and the magistrate entry match. These are stated rightly, read today:
- 13-22-311(1) and (4): the abuse bar, five days, and no denial for nonpayment;
- 13-6-102, 406, 410 and 411.5(1)-(2);
- Rules 504, 507, 511(b), 512(a) and 515(a).

The venue wording and lesson 6 match the VERIFIED Moffat row.

### crt-co-routt-sc-handout-2011: OK

Every handbook quote is found only in the 9-page PDF. `rule` carries the VERIFIED crt-co-moffat-sc-handout-2011's settled measurements, with the county name and the added mediation sentence.

---

## Contact edits

None. I checked the Routt rows at lines 211-215 of `court-contacts-CO.csv` against the saved pages and sheets:
- **clerk:**
  - 1955 Shield Drive, Unit 200;
  - 970-879-5020 and ext. 7, and routtclerk@;
  - the three hour statements;
  - the email guidelines;
  - Opt. #7;
  - Carmma Parkison and her titles;
  - the Thursday money returns.
- **self-help:** 14SelfHelp@, Stella Munoz, meeting # 2591 679 6541#.
- **courthouse:**
  - the Courtroom 1A and 2A codes and 720-650-7664;
  - the security check-in "BETWEEN 8:00AM AND 5:00PM" for protection orders, on the location page.
- **small claims clerk:** the in-person 1A line and the 30 minutes.
- **sheriff_civil:**
  - 2027 Shield Drive, Suite #1;
  - 870-5527 on both pages, 870-5508 on the Sheriff page, 879-1090;
  - fax 970.870.5525 and 870.5503 on the information sheet and fee letterhead, and "879-5503" in the fee sheet's zone line;
  - both hour statements;
  - Sheriff Doug Scherar;
  - every fee figure.

  The Sheriff page's "primary jurisdiction over the following areas/cities" (the unincorporated county, Clark, Milner, Phippsburg and Yampa) is about law enforcement, not civil service, and the row rightly doesn't limit service by it.

Leads, not edits (as in round 2):
- The sheriff_civil row's "Measured in ..." list could also name crt-co-routt-sheriff-eviction-info and crt-co-routt-sheriff-landlord-lien.
- Its `how_to_file` could say the pages don't state how or to whom fees are paid.

Lead for VERIFIED rows (not this unit): these merged rows speak of the landlord lien or lien rights without the whole-house caution that edu-landlord-lien-co and this unit's lien row now carry:
- crt-co-pueblo-sheriff-faq-liens;
- crt-co-writ-property-immunity;
- crt-co-larimer-sheriff-removed-property;
- crt-co-douglas-sheriff-removed-property;
- crt-co-pueblo-sheriff-writ-execution;
- crt-co-mesa-sheriff-property-pets;
- crt-co-broomfield-bpd-property-pets.

A targeted fix could add a pointer to edu-landlord-lien-co's cautious course where a row's course tells a landlord to dispose of property under the lien.

---

## Spot-check

Five high-stakes rules, read against the official 2026 text:
1. **38-20-102(3), 107(1)-(3), 108(1)-(2), 109(1), 111 to 116(2).**
   - The lien's holders ("rooms or apartments"; trailer space) and its exclusions.
   - Thirty days unpaid, sixty to file, thirty more by agreement, the installment option at the lienholder's choice.
   - The complaint's contents; an appearance three to five days after the summons issues.
   - Judgment before sale, ten days' notice, a cash auction from 10 a.m. to 4 p.m., the $90 cap, the residue.
   - The abandonment presumption, the fifteen-day notice signed by the addressee only, a year's records, publication if unclaimed.

   The lien row matches, apart from the course gap above.
2. **50 U.S.C. 3958(a)(1)-(2), (c).** No foreclosure or enforcement during service or 90 days after without a prior court order. "Lien" includes a lien "for any other reason". A knowing act or attempt brings a fine, up to a year, or both. The lien row matches.
3. **13-40-107(1)-(2) with 38-12-1302(1), 1501 and 1502(1).** 107's reach. Three days for a tenancy of a week to under a month or at will. Part 15's landlord is 38-12-502(5)'s. The eviction-info row matches.
4. **13-40-122(1)-(4).** 48 hours with (a.5)'s exception. Daylight. 10 days, and 30 with the exceptions attached only to the benefits 30. Sheriff, undersheriff or deputy. The pet steps. The landlord's immunity, no storage duty, and recovery of storage costs "under any lien rights the landlord has". The writ row matches, apart from the wording point above.
5. **30-1-104(1)(ee), (gg), (l), (y), (z), (1.5), (2).**
   - $60 for a return on execution.
   - (gg)'s $200, the two-hour exception, the detailed accounting, transportation once per location for each service or execution.
   - A custodian only on written request at twelve dollars per diem of twelve hours.
   - 5, 6 and 7 percent, never more than $100.
   - 3, 2 and 1.5 percent, never more than $150.
   - Actual expenses exclude mileage.

   The writ and collection rows match.
