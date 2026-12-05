# Independent check, round 2: Lake County Court, Small Claims Division (5th JD)

Staging file: `legal-tracker/research/staging/court-lake.csv` (10 rows, all NEEDS_REVIEW, round 1 applied). I checked it on 2026-12-05 from disk only. I fetched nothing, ran no backend tests and edited nothing but this report. I didn't draft the rows or run round 1. I read every row in full, including `quote`, `citation` and `notes`.

**Counts: 10 checked. OK 8, MINOR 2, SERIOUS 0** (2 edits in staging; no contact edits).

No SERIOUS findings. The two MINOR findings:
- **crt-co-lake-sheriff-service-fees:** the row says the $35 fee for serving a motion "fits". (a.5) covers "a summons or other writ of process". A motion is not a summons, and whether it is "other writ of process" is the same open question the row already leaves to the courts for a notice. So the rule is wider than the text for motions. The fix treats a motion the same way as the notice.
- **crt-co-lake-sheriff-writ:** round 1 made the rule give both readings of (gg)'s $200 limit (one limit for service and execution together, or one for each). But the course still tells the landlord to object to "more than $200 in all ... for work of two hours or less", which is the one-limit reading only. Asking for the accounting and fee bill is still safe either way. The fix makes the course's trigger state both readings, to match the rule.

What I did:
- **Quotes.** I wrote and ran my own script (`python3 -I`, paths as arguments, in the scratchpad), not the drafter's builder or round 1's script.
  - Normalization:
    - each quote split on `[...]`;
    - NFKC folding;
    - curly quotes and dashes folded;
    - zero-width spaces, soft hyphens and BOMs dropped;
    - whitespace collapsed.
  - Each piece is tried in three forms: with a lowercase hyphen at a line break joined, with the hyphen kept and the line joined, and as is. C.R.S. page headers ("-N-", "Colorado Revised Statutes 2026", "Title NN - ...") are removed before matching.
  - HTML is read straight from the saved pages, with tags stripped both inline and as blocks. The resource list is read from the Word file itself (`lake/media-6731`, word/document.xml, with `<w:tab/>` read as a space), not from `txt/`.
  - Sources:
    - every `courts/lake/*.html` and `media-6731`;
    - the Eagle unit's `txt/` copies of 2026-13 (media-21444), 2026-14 (media-21445), 2024-6 (media-13828), the 2022 rescission (media-5609.ocr) and the statewide E-Filing for Non-Attorneys page;
    - every `rules/lexis/*.txt`, cut at its first "Annotations"/"ANNOTATION" line;
    - C.R.S. 2026 titles 2, 13, 24, 30 and 38, with every ANNOTATION block cut to the next section heading;
    - `federal/usc-15-9058.htm`;
    - the 2023 CO 24 opinion PDF (`pdftotext -layout`).
  - **163 pieces; 162 found as written, and none only in an annotation.**
    - The one other piece is the sheriff's "Mail Process to:Drop Process at: ... 80461Lake County Sheriff's Office ...". It is the page's two-column address table: the saved HTML has the cells `Mail Process to:` | `Drop Process at:`, then each address with `<br>` line breaks. No single way of flattening the table gives the quote's spacing. Every word and number is on the page in that order. The row's notes say the cells run together as printed. Acceptable, as round 1 found.
    - Round 1's corrected Colorado Legal Services piece now matches the Word file.
  - Each piece's source matches its citation:
    - the county, location, Judges and Staff, Collections, virtual and listing pages, each in its own file;
    - the sheriff's lines in `sheriff-civil.html`, and the office contact block in `sheriff-home.html`;
    - 2026-13, 2026-14, 2024-6 and the 2022 order in their own files;
    - 13-x only in title 13, 30-1 only in title 30, and 38-12-1502 only in title 38;
    - each C.R.C.P. piece in its own rule file (304, 312, 343, 355, 504, 507, 511, 515);
    - 9058(c) in the U.S.C. file (and in the opinion, which quotes it), and ¶ 17 only in the opinion.
  - **Planted tests: 50 negatives, all caught; 2 annotation-only pieces, each found in the raw file and gone once annotations are cut; 2 positive controls found.** None repeats the drafter's or round 1's.
    - Annotation-only pieces:
      - title 13's 13-40-122 annotation, "Section limits time of enforcement of";
      - Rule 355's annotation, "Applied in Bachman v. County Court, 43 Colo. App. 175, 602 P.2d 899 (1979)." (also in 359 and 411, all after "Annotations").
    - Made-up sentences: requests submitted "online through the county portal"; the SRLC "can provide legal advice".
    - Near misses:
      - Courtroom F code 2661 419 6490; SRLC hours to 2:00 p.m.; SRLC meeting number 2661 263 7715; interpreter at (970) 328-8536;
      - execution "(up to) $300.00"; Zone 2 $8.50; "3-5 business days";
      - 122(1)(b) "fourteen days"; 115(3) "sixty days";
      - (g) "thirty dollars"; (z) "one hundred and twenty-five dollars"; (ee) "fifty dollars"; (2) "includes mileage"; 105.5 "five dollars"; 108 "some public place"; 116(1) "in arrears";
      - (h.5)(I) "for each mile traveled" (dropping "actually and necessarily"); (gg) "once per attempt" with the full lead-in;
      - 108(1) "three separate days"; 112(2) "second business day"; 112(3) "five days"; Rule 304(c) "who may be a party";
      - 110(1)(a)(III)(B) "six or fewer"; 110(1)(d) "must be pleaded";
      - 113.5(1)(a) "twenty-four hours"; 113.5(2) "ten days"; 113(4)(a) "fourteen days";
      - Rule 312(a) "90 days"; 355(a) "21 days"; 504(a) "ten days"; 515(a) "C.R.C.P. 502";
      - 13-6-411.5(1) with "owns property"; 13-6-410 "a reasonable fee";
      - 2024-6 "except for civil proceedings"; 2026-14 "December 31, 2027"; 2026-13 "Judge Dunkelman"; the 2022 order "permit or deny";
      - 9058(c) "60 days"; ¶ 17 "sixty days'"; 1502 "or other charges";
      - fax (719) 293-7240; Hogan (719) 293-8106; "third Monday"; phone payments "ext 7"; e-filing "small claims cases"; sheriff (719) 486-1294;
      - the three-attempt sentence without "or the business no longer exists";
      - Colorado Legal Services at (800) 521-6986 in the corrected form.
    - Positive controls: "Service and Return of Writ of Attachment/Writ of Replevin $75.00" and 13-52-111's "All executions shall be made returnable ninety days after date".
  - With the 2 edits below applied to a scratch copy, each old text occurs exactly once in its row and field, and so does each new text (machine-checked). The edits change no quote and add no id.
- **Round 1's fixes, read against the texts myself (official 2026 text, annotations cut):**
  - 30-1-104(1)(gg): its limit is stated once ("For service and execution of any writ of restitution ..., actual expenses not to exceed two hundred dollars"). Its last sentence charges transportation "once per location for each service or execution". The two readings in the writ row are fairly drawn and left to the courts, and the conditional is sized right. The fix added no new error to the rule. The course is the remaining gap (MINOR below).
  - 30-1-104(1)(h.5)(I)-(II): the service-fee row's new co-tenant line gives the right result under both readings. Under the per-paper reading, a co-tenant's paper served at another time draws its own zone fee even within one operational period. Under the per-zone reading, it draws one only in a later period. The $35 for a separate service is (a.5)'s limit, and 30-1-105.5(1)-(2) reach only service "at the same time and place".
  - 30-1-104(1)(b.5): a return on a summons not served, "for each party", up to $20. It is stated rightly, for a summons only.
  - 30-1-105.5(1) opens "Except as provided in subsection (2)". The row's "whether (2) there replaces only (1)'s mileage charge or its service-fee charge as well is for the courts" stands, as in the VERIFIED Teller row.
  - C.R.C.P. 304 (whole, rule text): no number of attempts anywhere. (e) speaks only of "due diligence" and "further attempts" for substituted service. 30-1-104 sets none either, so the new "neither 30-1-104 nor C.R.C.P. 304 sets a number of attempts" is true.
  - 13-40-113.5(1)(a): the "shall allow" choice, and the court's discretion only for a change within 48 hours. The remote row's new fallback (be ready to appear in person if no connection information has come by the day before) is safe under every reading. It also fits 13-40-110(3)(a): on filing, the court gives the plaintiff the information for the plaintiff's chosen participation. The new parenthesis no longer claims JDF 105 is the county page's "motion".
  - The self-help quote and notes now match the Word file (a tab between the runs).
  - The "Civil standby-Court ordered or document posting ... None" line is on `sheriff-civil.html` under the Civil Standby table, as both new notes sentences say.
- **Higher law read fresh** (official 2026 text, annotations cut; C.R.C.P. rule text only):
  - C.R.S. 13-40-108, 110, 111, 112, 113, 113.5, 115 and 122, each whole;
  - C.R.S. 13-6-410, 13-6-411.5 and 13-52-111;
  - C.R.S. 30-1-104 ((1)(a) to (l), (x) to (gg), (1.5), (2)), 105.5, 106, 108, 109 and 116;
  - C.R.S. 38-12-1502 (whole);
  - C.R.C.P. 304 (whole), 504 (whole) and 511(b);
  - 5th JD order 2026-13 around the Lake and final-reassignment paragraphs.

  Every statement in the rows matches. Two notes:
  - 13-40-122(1)(a)'s "Except as provided in subsection (1)(a.5)" is kept, and the (I)-(II) exceptions are attached to the SSI, SSDI and Colorado Works 30 days only.
  - 13-6-411.5 is worded as the statute words it, with the cautious course.
- **Saved pages read again:**
  - the Lake county page's General Information, Please Note, SRLC and Important Links sections;
  - the virtual page's Lake entries (Courtroom C and F, and the Spanish interpretation line, which match the remote row's notes);
  - the sheriff's Civil Process page whole: request routes, address table, Civil Standby text, Writ paragraph, and every fee and zone line.
- **Pointer ids.** Every `crt-`, `co-` and `edu-` id in `rule`, `notes`, `citation`, `quote` and `lease_row` exists, in the staging file or in `court-rules-CO.csv` (machine-checked). Every one outside staging is VERIFIED. The only other hit was the ordinary word "co-tenants".
- **Plain words and routing.** No `rule` field has a research or process phrase. "Judicial Branch site searches ... 'No results found.'" is a statement of what is published, as in the VERIFIED Teller and Eagle rows. No row sends the landlord to the clerk with questions or tells them to research the court. The two remaining contacts are both doable steps, not research:
  - the collection row's "ask the office before a levy what it will charge" (a question to the sheriff about its own fee, as in the VERIFIED Eagle and Teller rows);
  - the remote row's "call the court at once" on a disconnection (13-40-113.5(2)).
- **Consistency with VERIFIED rows.** These match their VERIFIED models:
  - the service-fee row's two-reading wording matches `crt-co-teller-sheriff-service-fees`;
  - the writ row's structure matches `crt-co-teller-sheriff-writ`;
  - the small claims venue course matches `crt-co-teller-sc-not-published`;
  - the CARES and 38-12-1502 course matches `crt-co-teller-sheriff-eviction-overview`.

  One difference: the VERIFIED Eagle and Teller writ rows end their courses with "more than $200 plus transportation for work of two hours or less", the one-limit reading. That is round 1's Eagle lead, already in the decision log. I make no edit here outside this staging file.

---

### crt-co-lake-clerk-filing: OK

The address, PO Box 55, phone, fax, email, hours, lunch closure, second-Monday staff meeting, Clerk of Court, payment lines and Collection Investigator Office all match the saved pages. 13-40-113.5(1)(b) and (e) are stated rightly. The fee-waiver e-filing line is left to the courts, as in the VERIFIED Eagle and Teller rows. The course keeps clear of the closed hours and is safe ("don't email or fax pleadings").

### crt-co-lake-remote: OK

Round 1's fix holds and adds no new error. 13-40-113.5(1)(a), (2), 13-40-113(4)(c) and 13-40-110(3)(a) are stated rightly. The conflict is confined to residential county court evictions, and outside them the pages, the 2022 order and CJD 23-03 apply. The Courtroom F code, the phone line and the notes' Courtroom C and Spanish line details match the virtual page.

### crt-co-lake-returns-not-published: OK

The searches, the one county judge and empty Magistrate heading, 2026-14 and 2026-13 all match their sources. On 2026-13: the Lake paragraph, followed by "the Chief Judge will make the final reassignment determination". 13-40-111(1), 112(3), 113(4)(a) (with "the statute's exceptions"), Rules 304(b)(2), 312(a) and 355(a)-(b) are stated rightly. The course is safe.

### crt-co-lake-self-help: OK

Round 1's quote fix matches the Word file, and the notes now describe it rightly. The SRLC paragraph, Webex numbers, coordinator, resource-list entries and both interpreter sentences match. I found no walk-in self-help hours on any saved Lake page, as the row says.

### crt-co-lake-mediation-not-published: OK

13-40-110(1)(a)(I)-(III) and (d) were read whole. The (II)(A) written-inquiry ground, the 501(c)(3) and small-landlord exceptions, and the dismissal without prejudice are stated rightly. The course is doable for exempt and non-exempt landlords.

### crt-co-lake-sheriff-service-fees: MINOR (the $35 for a motion is said to fit (a.5))

Round 1's three fixes hold (above). Every page line and statute statement matches, except one. The page's "$35.00" line is "Summons, Notice, Motion & Order, etc.", and the row says "the $35 summons, motion and order fees ... fit". (a.5) covers "a summons or other writ of process ... not specified in this section". A motion isn't a summons. Whether it is "other writ of process" is the same question the row already leaves to the courts for a notice. Saying it fits is wider than the text. (The order stays as it is, as in the VERIFIED Eagle row.) The course is unaffected.

Replace:
> So the $35 summons, motion and order fees, the $60 subpoena and payment in advance fit; the $35 notice (a notice to quit included) fits (a.5) if a notice to quit is 'other writ of process', and otherwise
with:
> So the $35 summons and order fees, the $60 subpoena and payment in advance fit; the $35 for a notice (a notice to quit included) or a motion fits (a.5) if such a paper is 'other writ of process', and otherwise

### crt-co-lake-sheriff-eviction-service: OK

13-40-108(1)-(2), 110(3.5), 111(1), 112(1)-(3), 115(1)-(2), 38-12-1502(1), 9058(c), ¶ 17 and Rules 304(b)(2), (c), (d)(1), 355(a)-(b) and 515(a) are stated rightly. That includes 304(d)(1)'s workplace and authorized-person service and 112(2)'s "Except as provided in subsection (1)". Round 1's notes sentence on the "document posting" line matches the page. The course is safe under every reading:
- notice in hand or with a household member older than fifteen, and posting only after attempts on two separate days;
- the CARES and 1502 cautious 30 days;
- personal service for rent and damages, and only personal service for a victim-survivor;
- the first-class mailing done in any case;
- the return checked and filed before the return date;
- an alias summons if service fails.

### crt-co-lake-sheriff-writ: MINOR (the course's trigger gives only the one-limit reading of (gg))

Round 1's two-reading sentence in the rule holds against (gg)'s text, and so does its notes sentence. 13-40-115(3), 13-40-122(1)(a)-(c), (a.5), (2)-(4) and (2.5), 30-1-104(2), 106(1) and 109 are stated rightly.

The course still ends "pointing to 30-1-104(1)(gg) and 30-1-106(1) if charged ... more than $200 in all besides transportation for work of two hours or less". Under the reading the rule now gives as open (a limit for each), $60 plus up to $200 is lawful. Pointing to (gg) then is harmless, since the landlord only asks for the accounting and fee bill. But the course states one reading as the ground, against its own rule. The fix keeps the course and adds both readings.

Replace:
> more than $200 in all besides transportation for work of two hours or less, or mileage
with:
> more than $200 in all besides transportation for work of two hours or less (if the limit is for service and execution together; if it is for each, more than $200 for either one), or mileage

### crt-co-lake-sheriff-collection-fees: OK

The garnishment, attachment/replevin, general and zone lines match. These were read and are stated rightly:
- 30-1-104(1)(f), (g), (i), (j), (k), (l), (z) (3%, 2%, 1.5%, the $150 cap, and the plaintiff or settling person liable) and (ee);
- 30-1-106(1), 109 and 116(1);
- 13-52-111's ninety days.

No sale line is measured, which is right since the page has none.

### crt-co-lake-sc-not-published: OK

The search, the one county judge and no magistrate, the county page's motion line, the virtual page's prior-approval line, 2024-6 and its listing tag, and the sheriff's lines all match. These were read and are stated rightly:
- 13-6-410;
- 13-6-411.5(1)-(3), in the statute's words, with the cautious course and the no-Colorado-county course;
- Rules 504(a), 507, 511(b) (as "at least seven days before", like the VERIFIED statewide row) and 515(a).

The course's "by the sheriff or another adult who isn't a party" fits Rule 504(b) (personal service under 304(c)-(e)). The clerk's certified mail under 504(c) is another route the row doesn't need.

---

## Contact edits

None. The 5 Lake rows (lines 198-202) match the saved pages. The two 5th JD notes round 1 changed (lines 190 and 192) now point to the Lake rows and are right. Checked against the saved pages:
- Clerk and courthouse:
  - the address, PO Box 55, phone, fax, lakeclerks@, the hours, lunch closure and staff meeting, Chelsea Hogan, and the payment lines;
  - Courtroom F's code and phone line, and Courtroom C with Judge Cheroutes.
- Self-help: the Webex numbers and password, Claudia Gallardo, the interpreter line, and Laurie Mactavish.
- Sheriff: the street and mailing addresses, (719) 486-1249 from the Sheriff page, soadmin@, "by fax (no number published)" (as the page says), and every fee, zone and attempt line.
- Small claims clerk: JDF 250 with the fee or a fee waiver request, at the counter or by mail.
