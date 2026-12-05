# Independent check, round 3: Lake County Court, Small Claims Division (5th JD)

Staging file: `legal-tracker/research/staging/court-lake.csv` (10 rows, all NEEDS_REVIEW, rounds 1 and 2 applied). I checked it on 2026-12-05 (machine date 2026-12-04) from disk only. I fetched nothing, ran no backend tests and edited nothing but this report. I didn't draft the rows or run rounds 1 and 2. I read every row in full, including `quote`, `citation` and `notes`. This is the last round.

**Counts: 10 checked. OK 7, MINOR 3, SERIOUS 0** (5 edits in staging, in 3 rows; no contact edits).

No SERIOUS findings. The three MINOR findings:
- **crt-co-lake-sheriff-eviction-service:** says a default in a money case or small claims needs a return proving service "14 or 15 days before the court date". Rules 355(a) and 515(a) say "at least". The fix adds "at least" and says which number goes with which case.
- **crt-co-lake-sc-not-published:** the venue sentence says "the recovery of a deposit". 13-6-411.5(2) says "the recovery of a security deposit". The brief asks for venue only as the statute words it. The fix restores "security".
- **crt-co-lake-sheriff-writ:** the rule quotes the page's "Payment may be required in advance." but never measures it. The fix adds 30-1-116(1) (fees collected in advance "if the same can be ascertained") to the rule, quote and citation, as the service-fee row and the VERIFIED writ-fee rows (Mesa, Fremont, Garfield, La Plata, Montrose, Otero) do.

What I did:
- **Saved sources.** All 13 files in `courts/lake/SOURCES.txt` match their recorded SHA-256. `FAILURES.txt` records no failure.
- **Quotes.** I wrote and ran my own scripts (`python3 -I`, paths as arguments, in the scratchpad). I didn't use the drafter's builder or the scripts from rounds 1 and 2.
  - Normalization:
    - NFKC folding;
    - curly quotes and dashes folded;
    - zero-width spaces, soft hyphens, BOMs and non-breaking spaces handled;
    - whitespace collapsed.
  - Each piece is tried three ways: with a lowercase hyphen at a line break joined, with the hyphen kept and the line joined, and as is.
  - HTML is read straight from the saved pages in two forms: every tag stripped to a space, and inline tags stripped to nothing (block tags to a space). The second form is needed for "date</strong>." on the county page.
  - The resource list is read from the Word file itself (`word/document.xml`, `<w:tab/>` as a space).
  - C.R.S. titles 2, 13, 24, 30 and 38 have every ANNOTATION block cut to the next section heading, and page headers removed. `rules/lexis/*.txt` are cut at their first "Annotations"/"ANNOTATION" line.
  - The rest: the Eagle unit's `txt/` copies of 2026-13, 2026-14, 2024-6, the 2022 rescission (OCR) and the statewide e-filing page; `federal/usc-15-9058.htm`; and the 2023 CO 24 PDF (`pdftotext -layout`).
  - **163 pieces; 162 found as written, none only in an annotation.**
    - The one other piece is the sheriff's two-column address table ("Mail Process to:Drop Process at: ..."). Its cells, read from the HTML, give every word and number in the quote's order (`Mail Process to:` | `Drop Process at:` | each address line). Only the run-together spacing differs, and the notes say so. Acceptable, as rounds 1 and 2 found.
  - Each piece's source matches its row's citation:
    - each court page, the listing, the Word file and the sheriff's two pages in their own files;
    - each order in its own file;
    - 13-x only in title 13, 30-1 only in title 30, 38-12-1502 only in title 38;
    - each C.R.C.P. piece in its own rule file;
    - 9058(c) in the U.S.C. file (and in the opinion, which quotes it), and ¶ 17 only in the opinion. I confirmed the "must give thirty days' notice" sentence sits in ¶ 17.
  - **Planted tests: 40 negatives, all caught.** None repeats a test from the drafter or rounds 1 and 2:
    - ext. 8; the first Monday; lunch to 1:30; fax 293-7402; Courtroom F code 6494; "permit or deny"; Thursday office hours; meeting number 7751; two weeks for an interpreter;
    - unserved papers $25; a second process $15; not-court-ordered $40; execution $250; "5-7 days"; four attempts; Zone 3 $15.50;
    - (gg) "three hundred dollars" and "once per attempt"; (b.5) "thirty dollars"; (h.5)(II) "number of papers";
    - 108 "older than eighteen" and "three separate days"; 122(1)(b) "fourteen days"; 115(3) "forty-five days"; 13-52-111 "sixty days"; 13-6-411.5(2) "plaintiff's property";
    - 504(a) "ten days"; 312(a) "90 days"; 113(4)(a) "five days"; 110 "ten or fewer"; 2024-6 "civil proceedings"; 2026-13 "Floyd" for "Floyed"; 2026-14 "2027"; 9058(c) "60 days"; 1502 "2021";
    - Colorado Legal Services at (800) 521-6986; "you can E-File" with a fee waiver; (g) "twenty-five dollars"; sheriff (719) 486-1294; a made-up "The SRLC can provide legal advice."
  - **Annotation-only pieces: 3, each found in the raw file and gone once annotations are cut:**
    - title 13's 13-40-122 annotation, "Sheriff subject to minimum standard of";
    - title 30's 30-1-106 annotation, "This section is penal and must be";
    - Rule 312's annotation, "Applied in Abts v. Bd. of Educ., 622 P.2d 518 (Colo. 1980)."
  - **Positive controls: 2 found** ((a.5)'s "but not more than thirty-five dollars" and the $75 attachment/replevin line).
  - With the 5 edits below applied to a scratch copy, each old text occurs exactly once in its row and field, and so does each new text (machine-checked). The new writ quote piece is found in title 30 with annotations cut.
- **Round 2's fixes, read against the texts myself (official 2026 text, annotations cut):**
  - **30-1-104(1)(a.5)**, read whole: "For serving and returning a summons or other writ of process in other than a criminal action not specified in this section, with or without complaint attached, on each party served, ..., actual expenses, but not more than thirty-five dollars".
    - A motion is not a summons. Whether it is "other writ of process" is open, as for a notice. The service-fee row now treats a motion and a notice alike, and no longer says a motion fits. The fix holds.
    - It added no new claim. The "order" line still says it fits, as in the VERIFIED `crt-co-eagle-sheriff-service-fees` (which treats orders the same way). I leave it.
    - The course's "$35 for the first tenant's summons" and its "$50 for a court paper" trigger, pointing to (a.5), stay right.
  - **30-1-104(1)(gg)**, read whole:
    - its limit is stated once, "For service and execution of any writ of restitution or order of possession of premises, ... actual expenses not to exceed two hundred dollars", with more allowed "if the work performed exceeds two hours in duration";
    - a fee may be charged "after the sheriff has provided a detailed accounting";
    - transportation is charged "only ... once per location for each service or execution".

    The writ course's new parenthesis is sound. Its trigger is "more than $200 in all ... for work of two hours or less" if the limit covers service and execution together, or "more than $200 for either one" if it covers each. That matches the rule's two readings and adds no claim. Under either reading the landlord only asks for the accounting and fee bill, which is safe. The fix holds.
  - **Earlier rounds' fixes I re-read:**
    - (h.5)(I)-(II) and 30-1-105.5(1)-(2): both readings of the per-attempt mileage, and (1)'s "Except as provided in subsection (2)";
    - (b.5) and (d.5): $20 for a summons or subpoena not served;
    - C.R.C.P. 304 (whole): no number of attempts;
    - 13-40-113.5(1)(a): the remote fallback.

    All still hold.
- **Higher law read fresh** (official 2026 text, annotations cut; C.R.C.P. rule text only):
  - C.R.S. 13-40-108, 110 (whole), 111 (whole), 112, 113 (whole), 113.5 (whole), 115 and 122 (whole);
  - C.R.S. 13-6-410 and 13-6-411.5;
  - C.R.S. 13-52-111;
  - C.R.S. 30-1-104 (whole, (1)(a) to (gg), (1.5) and (2)), 105.5, 106, 108, 109 and 116;
  - C.R.S. 38-12-1502 (whole);
  - C.R.C.P. 304(b)-(d), 312(a), 343(i), 355, 504 (whole), 507, 511 and 515(a);
  - 15 U.S.C. 9058(c), and 2023 CO 24 ¶ 17;
  - 5th JD orders 2026-13 (the recusal paragraphs) and 2026-14 (whole);
  - Lake's order listing (nine items, each tagged for Lake; no order on mediation, filing, e-filing, fees, closures, evictions or small claims).

  Every statement in the rows matches, apart from the three MINOR findings. The conditions and exceptions are kept, including:
  - 122(1)(a)'s "Except as provided in subsection (1)(a.5)";
  - the (I)-(II) exceptions attached to the SSI, SSDI and Colorado Works 30 days only;
  - 112(2)'s "Except as provided in subsection (1)";
  - 113(4)(a)'s exceptions;
  - 110(1)(a)(III)'s two exemptions.

  38-12-1502(1)'s reach is left to the courts, with the cautious 30-day course.
- **Pointer ids.** I machine-checked every `crt-`, `co-` and `edu-` id in `rule`, `notes`, `citation` and `lease_row`: 78 distinct ids. Each exists, in staging or in `court-rules-CO.csv`, and every merged one is VERIFIED.
  - I read these pointed-to rows: 5th JD which-orders and 2024-6, CARES adopted-state, complaint remote, JDF 105, CJD 23-03, JDF 109, cure until judgment, JDF 100 property county, mediation affidavit, writ property immunity, and the two small claims venue rows (tenant left the state; residence unknown).
  - Each says what the Lake row relies on.
- **Plain words and routing.**
  - No `rule` field has a research or process phrase.
  - No row sends the landlord to the clerk with questions or tells them to research the court. The remaining contacts are doable steps: a fee question to the sheriff before a levy, and calling the court on a disconnection (13-40-113.5(2)).
  - Every course is safe under each reading its row admits:
    - the remote JDF 105 course, with the in-person fallback;
    - the posting only after attempts on two separate days;
    - the cautious 30 days in any nonpayment eviction;
    - the first-class mailing done in any case;
    - service at least 7 days before the return;
    - the venue course in the county where a defendant lives, works, studies or has a business office.
- **Consistency with VERIFIED rows.** The rows match their Eagle and Teller models. The one wording difference I correct here ("a deposit") also appears in three VERIFIED rows (lead below).

---

### crt-co-lake-clerk-filing: OK

These all match the location, Judges and Staff, Collections and county pages:
- the address, PO Box 55, ext. 9, the fax, lakeclerks@ (not a filing route), the hours;
- the daily 12-1 lunch closure and the second-Monday 11-12 closure;
- Chelsea Hogan, the payment lines and the Collection Investigator Office.

The e-filing page's three lines and 13-40-113.5(1)(b) and (e) are stated rightly. The fee-waiver line is left to the courts, as in the VERIFIED rows. The course keeps clear of the closed hours.

### crt-co-lake-remote: OK

13-40-113.5(1)(a) and (2), 13-40-113(4)(c), 13-40-110(3)(a) and Rule 343(i) are stated rightly. The conflict is confined to residential county court evictions, with the statute controlling. The course is safe under every reading, including if JDF 105 isn't the county page's "motion". "Judge Scott" is kept to notes, rightly: every other saved page and 2026-12/13 name Chris Floyd.

### crt-co-lake-returns-not-published: OK

2026-14 (through December 31, 2026; "compromise" as printed) and 2026-13 are stated rightly. 2026-13's Lake paragraph is followed by "the Chief Judge will make the final reassignment determination". 13-40-111(1), 112(3), 113(4)(a) "with the statute's exceptions", and Rules 304(b)(2), 312(a) and 355(a)-(b) are stated rightly.

### crt-co-lake-self-help: OK

The SRLC paragraph, the Webex numbers, Claudia Gallardo, the resource list entries and both interpreter sentences match. That includes the Word file's tab, read as a space. The interpreter course matches the VERIFIED Eagle and Teller self-help rows.

### crt-co-lake-mediation-not-published: OK

13-40-110(1)(a)(I)-(III) and (d) are stated rightly, including the (II)(A) written inquiry, both exemptions and the dismissal without prejudice. The wording matches the VERIFIED `crt-co-eagle-mediation-not-published`.

### crt-co-lake-sheriff-service-fees: OK

Round 2's motion fix holds (above). Every fee, zone and attempt line matches `sheriff-civil.html`, and the contact block matches `sheriff-home.html`. These are stated rightly, each with its conditions:
- (a.5), (b.5), (c.5), (d.5), (h.5)(I)-(II) and (2);
- 30-1-105.5(1)-(2);
- 30-1-106(1), 108, 109 and 116(1).

### crt-co-lake-sheriff-eviction-service: MINOR (default needs service "at least" 14 or 15 days before)

Everything else is stated rightly and the course is safe:
- 13-40-108(1)-(2), 110(3.5), 111(1), 112(1)-(3), 115(1)-(2) and 38-12-1502(1);
- 9058(c) and ¶ 17;
- Rules 304(b)(2), (c) and (d)(1), and 355(b).

Rule 355(a) requires a return proving service "at least 14 days before the appearance date", and Rule 515(a) "at least fifteen days prior to the trial date". The row drops "at least", so it reads as an exact day.

Replace:
> in a county money case or small claims only on a return proving service 14 or 15 days before the court date (355(a); 515(a))
with:
> in a county money case or small claims only on a return proving service at least 14 days (a money case) or at least 15 days (small claims) before the court date (355(a); 515(a))

### crt-co-lake-sheriff-writ: MINOR (the page's payment in advance isn't measured)

Round 2's fix holds (above). These are stated rightly:
- 13-40-115(3), 13-40-122(1)(a)-(c), (a.5), (2)-(4) and (2.5)(a)(III), (b);
- 30-1-104(1)(gg) and (2), 30-1-106(1) and 109.

The rule quotes "Payment may be required in advance." but never measures it. 30-1-116(1) has every fee collected "in advance, if the same can be ascertained". The fix states it, as the VERIFIED writ-fee rows do, and claims nothing about how an advance meets (gg)'s accounting. The course is unchanged: the $60 and any advance the office asks, plus the accounting and a fee bill.

Replace:
> and no 'greater sum' may be charged (30-1-106(1)).
with:
> no 'greater sum' may be charged (30-1-106(1)); and fees are collected in advance where they can be worked out (30-1-116(1)), which the page's 'Payment may be required in advance' fits.

In `quote`, replace:
> No pet animal shall be removed from the premises during the execution of a writ of restitution and left unattended on public or private property.
with:
> No pet animal shall be removed from the premises during the execution of a writ of restitution and left unattended on public or private property. [...] every officer shall collect every fee, as prescribed, for services performed by him or her in advance, if the same can be ascertained,

In `citation`, replace:
> 30-1-106(1), 30-1-109
with:
> 30-1-106(1), 30-1-109, 30-1-116(1)

### crt-co-lake-sheriff-collection-fees: OK

These are stated rightly:
- the garnishment, attachment/replevin, general and zone lines;
- 30-1-104(1)(f), (g), (i), (j), (k), (l), (z) and (ee), with (z) giving 3%, 2% or 1.5%, the $150 cap, and liability on the plaintiff or settling person;
- 30-1-106(1), 109 and 116(1);
- 13-52-111's ninety days.

No sale line is measured, which is right since the page has none.

### crt-co-lake-sc-not-published: MINOR (venue sentence says "a deposit" for the statute's "a security deposit")

13-6-410 and 13-6-411.5(1) and (3) are stated rightly, and so are Rules 504(a), 507, 511(b) ("at least seven days before", as the VERIFIED row words it) and 515(a). The cautious venue course and the no-Colorado-county course follow the VERIFIED rows.

13-6-411.5(2) reads "including, but not limited to, actions involving claims for the recovery of a security deposit or for damage to property arising from a landlord-tenant relationship". The row's "the recovery of a deposit" changes the statute's words in the one place the brief asks them kept. The fix is one word. The course is unchanged.

Replace:
> including claims for the recovery of a deposit or for damage to property
with:
> including claims for the recovery of a security deposit or for damage to property

---

## Contact edits

None. Lines 198-202 (the 5 Lake rows) and the Lake notes in lines 190 and 192 (5th JD clerk and courthouse) match the saved pages:
- the address, PO Box 55, ext. 9, the fax, lakeclerks@, the hours and both closures;
- Chelsea Hogan, the payment lines and the Collection Investigator Office;
- Courtroom F's code and phone line, and Courtroom C with Judge Cheroutes;
- the SRLC Webex details, Claudia Gallardo, the interpreter line and Laurie Mactavish;
- the sheriff:
  - the street and mailing addresses;
  - (719) 486-1249, from the Sheriff page; the Civil Process page gives no phone;
  - soadmin@;
  - "by fax (no number published)": no fax number or office hours are on either saved sheriff page, so "Not published" is right;
  - every fee, and zone mileage of $7.50 to $14.50;
  - three attempts, and 3-5 days for a writ;
- the small claims clerk: JDF 250, at the counter or by mail.

## Lead for a targeted fix to VERIFIED rows (not changed here)

Three merged rows say "the recovery of a deposit" where 13-6-411.5(2) says "the recovery of a security deposit":
- `crt-co-eagle-sc-not-published`;
- `crt-co-teller-sc-not-published`;
- `crt-co-montezuma-sheriff-faq-outdated`.

The same one-word fix fits each. No course changes.

## Spot-check

1. **Small claims venue:** `crt-co-lake-sc-not-published`. Read C.R.S. 13-6-411.5(1)-(3) whole, with the part 1 index of title 38, article 12 (38-12-101 to -106), and C.R.C.P. 515(a) (venue checked before a default).
2. **The CARES 30 days and the state statute:** `crt-co-lake-sheriff-eviction-service`. Read 15 U.S.C. 9058(c), 2023 CO 24 ¶ 17, and C.R.S. 38-12-1502(1)-(2).
3. **Writ timing, expiry and pets:** `crt-co-lake-sheriff-writ`. Read C.R.S. 13-40-122(1)(a)-(c) and (a.5) (the 48 hours; 10 days, or 30 for SSI, SSDI or Colorado Works with the (I)-(II) exceptions attached to that 30 only; 30 for a documented victim-survivor), 122(2.5), and 13-40-115(3) (49 days).
4. **Sheriff fees:**
   - `crt-co-lake-sheriff-writ`: C.R.S. 30-1-104(1)(gg) (one $200 limit stated "For service and execution", read both ways; the detailed accounting; transportation once per location for each service or execution) and 30-1-116(1).
   - `crt-co-lake-sheriff-service-fees`: 30-1-104(1)(a.5), (b.5) and (h.5)(II) ("regardless of the number of attempts ... during a sheriff's operational period"), and 30-1-105.5(1)-(2).
5. **Notice and summons service:** `crt-co-lake-sheriff-eviction-service`, and `crt-co-lake-remote` for 113.5. Read C.R.S. 13-40-108(1)-(2) (two separate days before posting; the victim-survivor three attempts plus posting and certified mail), 13-40-112(1)-(3) (only personal service for a victim-survivor; diligent effort before posting; first-class mailing by the next business day after filing; 7 days before the return), and 13-40-113.5(1)(a) (the remote choice; the court's discretion within 48 hours).
