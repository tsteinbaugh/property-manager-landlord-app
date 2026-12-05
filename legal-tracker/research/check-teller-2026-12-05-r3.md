# Independent check, round 3 (the last): Teller County Court, Small Claims Division (4th JD)

Staging file: `legal-tracker/research/staging/court-teller.csv` (11 rows, all NEEDS_REVIEW, rounds 1 and 2 applied). I checked it on 2026-12-05 from disk only. I fetched nothing and edited nothing but this report. I didn't draft the rows or run rounds 1 or 2. I read every row in full, including `quote`, `citation` and `notes`.

**Counts: 11 checked. OK 7, MINOR 4, SERIOUS 0** (7 staging edits; 1 contact edit).

No SERIOUS findings. Every round 2 fix holds and adds no new error. The four MINOR findings:
- **crt-co-teller-sheriff-service-fees:** 30-1-105.5 is stated as two rules that both apply ("..., and in a county with a zone or ZIP-code structure ..."). (1) opens "Except as provided in subsection (2) of this section", so in a ZIP-code county (2) applies instead. Whether (2) then replaces only (1)'s mileage charge or the service-fee charge too is open. The schedule's $10 fits under every reading, so the conclusion stands; only the statement of the statute is wider than its text. Round 2's parenthetical is also narrower than (h.5)(II): mileage comes again for a co-tenant served in a later operational period under either reading, not only "under one reading". And "(none was read)" is a research note in `rule`; the same point is already in `notes`.
- **crt-co-teller-sheriff-writ:** "the statutes read set no posting before execution" is a research phrase in `rule`. Restated as what the two statutes say. I read 13-40-115 and 13-40-122 whole: neither mentions posting a writ.
- **crt-co-teller-fed-cmo-exhibits:** "isn't settled by the texts read" is a research phrase in `rule`. Restated by naming the orders and listings.
- **crt-co-teller-sc-not-published:** round 2 added the contents of title 38, article 12, part 1. The `notes` don't record that part's index being read, so this is a source note only, not a round note.

What I did:
- **Quotes.** My own script (`python3 -I`, paths as arguments, in the scratchpad), not the drafter's builder or an earlier round's.
  - Normalization: each quote split on `[...]`; NFKC folding; curly quotes and dashes folded; no-break spaces, soft hyphens, zero-width spaces and BOMs handled; whitespace collapsed. Each source is tried three ways: as is, with a hyphen at a line break joined, and with the hyphen kept and the line joined.
  - HTML read straight from the saved pages with my own tag stripper (block tags break lines; script and style skipped). PDFs (`teller/*.pdf`, `media-18360`, the 2023 CO 24 opinion) through `pdftotext -layout`.
  - Sources: every `courts/teller/*.html`, `*.pdf`, `media-18360` and `txt/*.txt`; every `courts/el-paso/txt/*.txt` (not `.raw.txt`) and `cjo-listing-p*.html`; `courts/eagle/txt/e-filing-non-attorneys.txt`; every `rules/lexis/crcp-*.txt` and `small-claims-*.txt`, each cut at its first "Annotations"/"ANNOTATION" line; C.R.S. 2026 titles 2, 13, 24, 30 and 38 with page headers removed and every ANNOTATION block cut to the next indented section heading (or PART/ARTICLE heading); `federal/usc-15-9058.htm`.
  - **All 222 pieces found, none only in an annotation.** Each piece's source matches its citation:
    - Teller pages, the CMO (media-18360), and the sheriff's page, schedule and form.
    - 2018-03, 2025-06, 2022-7, 2022-16 and the mediation papers, each in its own El Paso file.
    - The listing tags in `cjo-list-p0.html` and El Paso listing pages 1, 4, 5 and 6.
    - Statutes in their own titles: 13-x in title 13, 24-11-110 in title 24, 30-1 in title 30, 38-12 in title 38.
    - Each rule piece in its own rule file; 9058 in the U.S.C. file; ¶ 17 only in the opinion.
  - I checked the media ids in the citations against El Paso's `SOURCES.txt` and the listing links: 15002 (2022-7), 15015 (2022-16), 14985 (2018-03), 17661 (2025-06), 7233 and 7234 (mediation papers).
  - **Planted negatives: 81 pieces, all caught; 3 positive controls found.** None repeats an earlier round's.
    - Six annotation-only pieces, each found in the raw file and gone once annotations are cut:
      - title 13, 13-40-122's annotation: "Section limits time of enforcement of";
      - title 13, after 13-6-411.5: "Salutary purposes of informal traffic";
      - title 30, 30-1-106's annotation: "And it denounces a penalty of 50";
      - title 38, 38-12-103's annotation: "Purpose of section. From a consideration";
      - Rule 304's editor's note: "Justice Boatright did not participate in the decision to amend this rule";
      - Rule 355's annotation: "Applied in Bachman v. County Court, 43 Colo. App. 175, 602 P.2d 899 (1979)."
    - A made-up sentence (the sheriff accepts civil papers at the courthouse window in Cripple Creek).
    - 74 near misses:
      - courthouse hours to 4:30 p.m.; fax 719-284-4624; Option 5; window from 7:00; the weather notice dated December 4; 2022-7 resetting to "the next day" (not "next business day"); 5 p.m. the day before;
      - the CMO's 2 copies, "three days prior", access code 2591 215 3026, "19 June 2026"; eviction returns at 1:00 p.m.; money returns on Tuesdays; 2018-03's "within 28 days"; 2025-06 superseding 2018-02; 2025-06 tagged for Teller on the listing;
      - walk-in hours to 4:00 p.m.; Lori McLeod 719-689-6921; county civil mediation $150; small claims mediation $50; 2022-16 "to require mediation", dated 07/06/2023, "conducted in person"; 13-40-110 "no more than ten total rental units";
      - summons $40.00; a $15.00 additional-person fee; Cripple Creek $13.00; Victor 15.00; Civil Division hours from 8:00; writ serve/post 65.00, execute 75.00; replevin levying 75.00; sale deposit 750.00; garnishments 25.00;
      - writ issued after 24 hours, posted 24 hours ahead, "Effective June 28, 2022"; the overview's "5/20/2018", a server over 21, "5 days prior";
      - (b.5) "fifteen dollars"; (gg) "two hundred fifty dollars", "three hours", "twice per location"; 105.5 "fifteen dollars"; (z) "one hundred dollars"; (x) "two percent"; 13-52-111 "sixty days";
      - 13-40-108 "older than eighteen", "three separate days", "two attempts"; 107.5(4) "five days"; 1502 "may comply", "March 27, 2021"; ¶ 17 "fourteen days'"; 9058(c) "60 days"; 1303(3) "sixty days"; Rule 304(c) "twenty-one years";
      - 122(1)(b) "fourteen days"; 115(3) "forty-five days"; (a.5) "sixty days";
      - Rule 504(a) "fourteen days"; 411.5(1) "a student at any school"; 411.5(2) "the plaintiff's property"; Rule 511(b) "ten days"; 113(4)(a) "five days"; 113.5(1)(a) "seventy-two hours"; Rule 312(a) "35 days"; Rule 355(a) "21 days"; 24-11-110 "at a different time"; Rule 306(a)(1) "count backward when ... after"; 113.5(2) "two weeks";
      - the county page's e-filing "in small claims cases"; the statewide page's "(DR) and small claims cases".
    - Positive controls: "Writ of Restitution – Execute 60.00", the Wednesday 9:00 a.m. money return line, and "80816 Florissant 8.00".
  - Every old text in the fixes below occurs exactly once in its row and field (machine-checked).
- **Round 2's fixes, read against the texts myself** (official 2026 C.R.S., annotations cut):
  - 30-1-104(1)(h.5)(I)-(II), read whole: (II)'s "shall be charged for all papers served in the zone or zip code regardless of the number of attempts or actual mileage traveled by a sheriff within the zone or zip code during a sheriff's operational period" does admit both readings, and the row now gives both and leaves the choice to the courts. The fix holds. The parenthetical is the MINOR point above.
  - 30-1-105.5(1)-(2), read whole: see the MINOR finding.
  - 13-40-122(1)(a)-(a.5), read whole: (1)(a) opens "Except as provided in subsection (1)(a.5) of this section, a court shall not issue a writ of restitution ... until forty-eight hours after the time of the entry of the judgment". (a.5) says nothing about the 48 hours; it adds the victim-survivor statement and the 30 days. The restored opening and "how that affects the wait is for the courts" match the VERIFIED co-form-jdf109-writ-stay. The quote edit holds (all pieces found), and the course (wait for the writ to issue) is safe under any reading.
  - 30-1-104(1)(z), read whole: "after writ of execution, attachment, or replevin has been placed in his or her hands and levy or demand for payment has been made on the proper party ... but the fee in no case shall exceed the sum of one hundred and fifty dollars; and the plaintiff or any person making any settlement shall be liable to the sheriff for such fees". The new sentence matches it, and the quote edit holds.
  - 13-6-411.5(1)-(3), read whole, and the title 38 article 12 index:
    - Part 1, "Security Deposits - Wrongful Withholding", runs 38-12-101, 102, 102.5, 103, 104, 105 (late fees) and 106 (pet security deposit and rent); part 2 starts at 38-12-200.1.
    - "38-12-101 to -106: security deposits, late fees and pet deposits and pet rent" is right. It matches the VERIFIED crt-co-small-claims-venue and crt-co-eagle-sc-not-published as fixed in round 2.
    - The venue sentences match the statute: (1) "any defendant", (2) "the defendant's property". (2)'s reach for a landlord's claim is left to the courts, with the cautious course; the moved-away and no-Colorado-county sentences are present.
- **Other higher law read today** (official 2026 text, annotations cut):
  - C.R.S. 13-6-405(4); 13-40-104(1) whole and (4)(a), 108, 110(1), 112, 113(4), 113.5 whole, 115(3), 122(1)-(2.5); 30-1-104 whole, 105.5, 106; 38-12-1502(1) as quoted.
  - C.R.C.P. 304(b)(2), (c), (d)(1); 306(a)(1)-(2).
  - CJO 2022-7 whole (item 4 is in-custody transport, not a civil condition); CJO 2018-03 and 2025-06 on CD/DVD exhibits (both say it, as the row states).
- **Pointer ids.** All 89 distinct `crt-`, `co-` and `edu-` ids in `rule`, `notes`, `citation`, `quote` and `lease_row` exist: 8 in staging, the rest in `court-rules-CO.csv`, every one VERIFIED. "co-tenants" is a word, not an id. No staging id is already merged.
  - I read the rule text of the pointed-to rows the Teller rows lean on hardest, and each says what the Teller row uses it for: crt-co-4jd-cjo-22-07-closures, co-form-jdf109-writ-stay, crt-co-cares-adopted-state, crt-co-cares-30-day-notice, crt-co-4jd-cjo-2025-06-exhibits, crt-co-4jd-transcripts-no-audio, crt-co-elpaso-sc-mediation-fee, crt-co-4jd-mediation-office-fees, crt-co-4jd-cjo-22-13-clerk-default-writ, crt-co-form-jdf105-remote-48-hours, crt-co-small-claims-representation, crt-co-4jd-business-affidavit, co-cjd-23-03-trials-in-person, co-rule-511-b-small-claims-magistrate, co-rule-small-claims-venue-check-before-filing, crt-co-small-claims-venue, crt-co-eagle-sc-not-published, co-rule-small-claims-tenant-left-state-after-filing, co-rule-small-claims-tenant-residence-unknown.
  - I also compared every merged row's wording of 30-1-105.5 (La Plata, Logan, Eagle and Delta state (2) as "or"/"instead" for a ZIP or zone county).

**Fresh checks:**
- **Conflicts.** Each stated conflict quotes both sides, has the rule above controlling, and is sized no wider than the texts:
  - prior approval vs. 113.5(1)(a), in residential county court evictions only;
  - the December 3 notice vs. 2022-7 and 113.5(1)(a), conditional: whether a hearing went ahead lawfully is for the court;
  - the fee-waiver e-filing bar, for the courts;
  - "can post this notice" vs. 13-40-108(1)-(2), and the overview's notice periods vs. 104(1)(d)-(e.5), (j), 107.5(4), 9058(c), ¶ 17, 1502(1) and 1303;
  - the 10-day writ wait vs. the 30-day cases; "to the curb" vs. 122(2.5);
  - non-service vs. (b.5); the $500 deposit vs. 116(1) and 106(1).
  - Where a text admits two readings, the row gives both: (h.5)(II), 122(1)(a)/(a.5), 2025-06 vs. 2018-03, and 1502(1)'s reach. The one gap is 105.5's exception (MINOR above).
- **Small claims venue.** Stated as 13-6-411.5 words it (see above).
- **The clerk; researching the court.** No row sends the landlord to the clerk for an answer or tells them to research the court. Contacts are given for filing, the coordinator and the sheriff. The fee questions go to the sheriff under the landlord's 30-1-109 right to a certified fee bill.
- **Plain words.** Apart from the three research phrases above, `rule` carries plain statements, row ids and the site-search sentences, as the VERIFIED rows do. Research notes are in `notes`.
- **Courses.** Each course is doable and safe under every reading the row admits:
  - closure: join by Webex at the scheduled time; if no hearing is held, appear at the same time on the next open business day; file early when a storm is forecast;
  - exhibits: two business days ahead is never later than Rule 306(a)(1)'s backward count from "at least two days prior" (trial on a Monday: Thursday vs. Friday; midweek: the same day);
  - notices: the 30-day cautious course in any nonpayment eviction, and personal service with posting only after two separate days' attempts;
  - service: personal service for rent or damages; first-class mailing by the next business day; the return filed before the return date;
  - writ: 10 or 30 days, daylight, inside the 49 days, pets to the tenant or animal control;
  - collection: the 90-day return, the fee bill, the limits named;
  - small claims: file where a defendant lives, works, studies or has a business office; no plaintiff's-county option; service at least 15 days before trial.
- **Returns.** Any span of days 7 to 14 after issue (eight consecutive days) holds a Thursday, so the Thursday return fits 13-40-111(1).

**Leads for targeted fixes to VERIFIED rows (not part of this staging file):**
- Other merged sheriff rows that state 30-1-105.5(1) and (2) joined by "and" rather than (1)'s "Except as provided in subsection (2)" (confirmed in crt-co-mesa-sheriff-civil-service and crt-co-douglas-sheriff-service-request; Morgan and Otero word it in pieces and need a read). A precision point only. Not searched row by row.

---

## FINDINGS

### crt-co-teller-clerk-filing: OK

The address, P.O. box, phone, fax, hours ("except for State Holidays" on the county page only), Clerk of Court, general-questions email, window hours (7:30-5 on both the Collections page and the location page), payment types, Options 3 and 4, collections line and the e-filing lines match the saved pages and the statewide page. The December 3 notice matches the location page. 2022-7 is stated as worded, with item 4 rightly left out (in-custody transport). 113.5(1)(a), (b) and (e), Rule 306(a)(1)-(2) and 24-11-110 are stated rightly, with the direction of the count. The reset step matches 2022-7 and the VERIFIED closures row.

### crt-co-teller-fed-cmo-exhibits: MINOR (a research phrase in `rule`)

The Division T order matches `txt/media-18360.txt`. 2018-03 and 2025-06 match their files: pro se exhibits uploaded by staff, audio and video on CD or DVD before or within 21 days after (both orders), physical evidence returned with a receipt and photographs within 21 days. The captions, tags and supersession sentence are stated no wider than the listing and orders. 113(4)(a)-(b), 113.5(1)(a)-(b) and Rule 306(a)(1) are stated rightly, and the two-business-day course is safe. "The texts read" is a process phrase.

Replace:
> isn't settled by the texts read

with:
> isn't settled by the two orders or the district's listings

### crt-co-teller-remote: OK

The virtual page's livestream warning, prior-approval sentence, Courtroom T's code and the phone line match, as do the CMO's paragraphs 1 and 5. 113.5(1)(a) and (2), 113(4)(c) (confirmed as (4)(c) in the statute) and Rule 343(i) are stated as worded. The conflict is confined to residential county court evictions, with CJD 23-03 applying outside them.

### crt-co-teller-returns: OK

The return lines, one county judge and an empty Magistrate heading, and both "No results found." searches match. 13-40-111(1), 112(3), 113(4)(a), Rules 304(b)(2), 312(a), 355(a)-(b) and 2022-7 are stated rightly.

### crt-co-teller-self-help: OK

The coordinator's name, phone, email and walk-in hours match the county page. Judges and Staff lists her with the phone only. The Important Links and the Family Court Facilitator heading match.

### crt-co-teller-mediation-not-published: OK

2022-16's policy sentences and listing tag (page 4, both counties), the Mediation Office's "mandatory" sentence, "C – Eviction" and the $100 fee match. 13-40-110(1)(a)(I)-(III) and (d), read whole, are stated rightly; (II)(B), "does not receive", is the row's "or doesn't receive them". The course is doable for exempt and non-exempt landlords.

### crt-co-teller-sheriff-service-fees: MINOR (105.5(1)'s exception to (2) dropped; the mileage parenthetical narrower than (h.5)(II); a research note in `rule`)

The mail-in instructions, the schedule's lines, the $10 sentence, the mileage chart, the form's lines and title 30 match.
- 30-1-105.5(1) begins "Except as provided in subsection (2) of this section"; (2) applies "If a county has adopted a zone- or zip code-based mileage fee structure". The row joins the two with "and", as if both always apply. Whether (2) replaces (1) entirely in a ZIP-code county, or only its mileage, is open. Under every reading the schedule's $10 for each further person, with one mileage fee, is at or under the limit. So the conclusion stands.
- Round 2's parenthetical says mileage comes again for a co-tenant served at another time "under one reading". It comes again under either reading when the service falls in a later operational period.
- "(none was read)" is a research note; `notes` already says no commissioners' resolution was read.

Replace:
> it charges the highest fee for the first and $10 for each one after, and in a county with a zone or ZIP-code structure the single mileage fee for the first and $10 for each one after (30-1-105.5(1)-(2)); the schedule's 'additional service fee of $10.00' for each further person served at the same time and address fits;

with:
> it charges the highest fee for the first and $10 for each one after, except that in a county with a zone or ZIP-code structure it charges the single mileage fee for the first and $10 for each one after (30-1-105.5(1)-(2)); whether (2) there replaces only (1)'s mileage charge or its service-fee charge as well is for the courts; the schedule's 'additional service fee of $10.00' for each further person served at the same time and address, with one mileage fee, is no more than either reading allows and fits;

Replace:
> (a tenant served at another time is a separate service, at $35, plus the ZIP code's mileage fee again under one reading of (h.5)(II))

with:
> (a tenant served at another time is a separate service, at $35, plus the ZIP code's mileage fee again if served in a later operational period, or in any case under one reading of (h.5)(II))

Replace:
> fits (II) if a commissioners' resolution sets its figures (none was read) and

with:
> fits (II) if a commissioners' resolution sets its figures and

### crt-co-teller-sheriff-eviction-overview: OK

The overview's three steps and the form's return line match. 13-40-108(1)-(2) is stated rightly: posting after attempts on two separate days; for a victim-survivor, three attempts, then posting plus certified mail or courier. So are 104(1)(d)-(e.5) and (j), 107.5(4), 110(3.5), 111(1), 112(1)-(3), 115(1)-(2), 38-12-1303(1), (3) and 1502(1), 9058(c), ¶ 17, and Rules 304(b)(2), (c), (d)(1), 355(a)-(b) and 515(a). The summary sentence on the page's "10 days" lists only the ten-day periods the statute sets. It keeps the CARES and 1502 conditions, and its 1502 hedge matches the VERIFIED crt-co-cares-30-day-notice and crt-co-cares-adopted-state.

### crt-co-teller-sheriff-writ: MINOR (a research phrase in `rule`)

The overview's writ lines, the two $60 lines and the mileage chart match. 13-40-122 is stated rightly, read whole: (1)(a)'s restored opening; the 10- and 30-day waits, with the exceptions attached to the SSI, SSDI and Colorado Works 30 only; (a.5)'s statement and 30 days; daylight; (1)(c); (2)-(4); (2.5). So are 115(3), (gg), 104(2), 106(1) and 109, and the course is safe under every reading. Neither 13-40-115 nor 13-40-122 mentions posting a writ, so the posting finding is right, but "the statutes read" is a process phrase.

Replace:
> the statutes read set no posting before execution

with:
> neither 13-40-115 nor 13-40-122 sets a posting before execution

### crt-co-teller-sheriff-collection-fees: OK

The schedule lines match. (f), (g), (i), (j), (k), (l), (m), (r), (s), (t), (x), (y), (z) (as fixed in round 2), (ee) and (gg) are stated as worded. The replevin "(Order of Possession)" reading and the $500 deposit measurement hold, and 13-52-111's ninety days matches. The course's questions go to the sheriff under 30-1-109, not to the clerk.

### crt-co-teller-sc-not-published: MINOR (a source note missing for round 2's part 1 gloss)

The return lines, the search, the Judges and Staff headings, the $60 small claims mediation fee, the Mediation Office sentence and the sheriff's lines match. 13-6-410 and 13-6-411.5(1)-(3) are stated rightly. So are Rules 504(a), 507, 511(b) (as the VERIFIED row words it, with 13-6-405(4)'s rereferral to a judge) and 515(a), and the venue course is safe. Round 2's "38-12-101 to -106: security deposits, late fees and pet deposits and pet rent" is right against the official part 1 index, but `notes` doesn't record that title 38 was read.

In `notes`, replace:
> C.R.S. 13-6-410 and 13-6-411.5 read 2026-12-05 in the official 2026 text.

with:
> C.R.S. 13-6-410 and 13-6-411.5 read 2026-12-05 in the official 2026 text; the part 1 index of title 38, article 12 (38-12-101 to 38-12-106, 'Security Deposits - Wrongful Withholding', with 38-12-105 on late fees and 38-12-106 on pet deposits and rent) read the same day.

---

## Contact edits

The 5 Teller rows (lines 193-197) and the 4th JD rows (lines 25-29) match the saved pages:
- Clerk and courthouse: address and P.O. box, 719-689-7360, hours, tellerclerkgeneral@ (for general questions, not filing), fax 719-284-4642, Sheila Griffin, the return days, window hours and payment options (Options 3 and 4), and jury line 719-689-7366 (location page).
- Self-help: Lori McLeod, 719-689-6912, her email and the walk-in hours.
- Sheriff: 11400 Highway 24 and P.O. Box 27, Divide; 719-304-5704; 9:00-5:30; Janice Hellman; the mail-in items and fees; no email.
- Round 1's notes in lines 26 and 27 are in place.

Not an edit: every saved coloradojudicial.gov page carries a site-wide photo caption, "Self-Help Center - Room S116 at the El Paso County Judicial Building". The El Paso Self-Help Center page and the Judicial Building location page both say Room S101, which line 27 uses.

One edit. The small claims clerk row's filing line leaves out the fee waiver that the Teller County Court clerk row (line 193) and crt-co-teller-clerk-filing include. The old text occurs once in the file.

In line 197 (`Teller County Court, Small Claims Division`, clerk) `how_to_file`, replace:
> File JDF 250 with the fee at the clerk's counter or by mail to P.O. Box 997.

with:
> File JDF 250 with the fee or a fee waiver request at the clerk's counter or by mail to P.O. Box 997.

---

## Spot-check

1. **Small claims venue**: crt-co-teller-sc-not-published. Read C.R.S. 13-6-411.5(1)-(3), C.R.C.P. 503(a) and 515(a), and the title 38, article 12, part 1 index (38-12-101 to -106).
2. **The CARES 30 days and 38-12-1502**: crt-co-teller-sheriff-eviction-overview. Read 15 U.S.C. 9058(c), 2023 CO 24 ¶ 17, C.R.S. 38-12-1502(1)-(2), and 13-40-104(1)(d), (e), (e.5) and (j).
3. **Writ timing and pets**: crt-co-teller-sheriff-writ. Read C.R.S. 13-40-122(1)(a)-(c), (a.5) and (2.5) (the exceptions attached to the SSI, SSDI and Colorado Works 30 days only), and 13-40-115(3) (49 days).
4. **Service fees, ZIP mileage and several people**: crt-co-teller-sheriff-service-fees, crt-co-teller-sheriff-writ. Read C.R.S. 30-1-104(1)(a.5), (b.5), (h.5)(I)-(II), (gg) and (2), 30-1-105.5(1)-(2), and 30-1-106(1).
5. **Remote choice and the closure order**: crt-co-teller-remote, crt-co-teller-clerk-filing. Read C.R.S. 13-40-113.5(1)(a)-(b), (e) and (2), and 4th JD CJO 2022-7 (Closures, conditions 1-4 and the 4 p.m. deadline), with C.R.C.P. 306(a)(1)-(2).
