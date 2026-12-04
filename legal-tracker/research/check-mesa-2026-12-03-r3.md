# Independent check, round 3 (last): Mesa County Court, Small Claims Division, 21st JD, Mesa County Sheriff

Staging file: `legal-tracker/research/staging/court-mesa.csv` (16 rows). Checked 2026-12-03 from disk only. I did not edit the CSV.

**Counts: 16 checked. OK 15, MINOR 1, SERIOUS 0.**

What I did:
- **Quotes.** I split every quote on `[...]` and folded curly quotes, dashes and whitespace. I searched each piece in `courts/mesa/txt/` and `ocr/`, the Douglas copy of the statewide E-Filing for Non-Attorneys page, `rules/`, and the C.R.S. 2026 texts. All pieces were found, each in the source the row cites.
- **AO 15-03 against the page image.** I rendered `ao-15-03-transcripts.pdf` (media/15903) at 100 dpi. The quoted sentences match the image word for word:
  - "This district has no court reporters."
  - "This district is unable to provide copies ... The district may impose a reasonable charge for this service."
  - The § V.E.2.C. / § V.E.(1) references and "deems in his or her sole discretion to present extraordinary circumstances".
  - The order is dated "29th day of July, 2015" and says it is "replacing 05-07".
- **AO 15-03 against 13-6-410.** For small claims appeals the statute makes a tape recording enough "upon the payment of a nominal fee by the appellant". The order won't give copies of recordings as a matter of course. So the order and the statute don't mesh for small claims appeals, and "The statute controls for small claims appeals" is sized right. I also read 117(1), 118 and 120 in full. The row states them correctly: the deposit at filing or the appeal is "not perfected"; later deposits or "shall affirm" on the appellee's motion; and 120 for appeals from district court.
- **Higher law read in full** (official 2026 text):
  - 13-6-405, 410, 411.5 and 501.
  - 13-40-104(1)(d)-(e), 106, 107, 108, 111, 112, 113(4), 113.5, 115, 117, 118, 120 and 122.
  - 30-1-104 (all of (1), and (2)), 105.5, 106, 109 and 116.
  - 38-12-1302 and 1303.
  - 38-20-102, 107, 109 and 116.
  - C.R.C.P. 507, 511 and 515.
- **Round 1 and 2 rows:**
  - **sheriff-notices.** 106(1)-(4) is now complete, including the nine-month repayment plan. 108(1)-(2) is right: older than fifteen, residing on or in charge of the premises; posting after attempts on two separate days; for a victim-survivor, three attempts, then posting plus certified mail or a courier.
  - **sheriff-writ-fee.** $193.50 + $126 = $319.50, and the order of possession reaches $75 + $126 = $201. "Actual expenses" exclude mileage under (2), the detailed accounting and once-per-location rules are in (gg), and 116(1), 106(2) and 109 are stated correctly.
  - **clerk-filing.** The rule and the quote now carry the page's lines on DR/eviction only, the fee-waiver bar and "cannot be started in CCE". The 113.5(1)(b) note matches the statute.
  - **ao-2024-10-magistrates.** The two readings are stated, and the landlord line says "a magistrate". 13-6-501(5) is quoted exactly. The small claims difference rests on 13-6-405(4) and C.R.C.P. 511(b): a timely written objection, seven days before the first trial date.
  - **sc-not-published.** The note now matches the Judges and Staff and Virtual Courtrooms pages.
  - **sheriff-property-pets.** 38-20-102(3)(a)-(b), 107(1) and (3), 109(1) and 116(1)-(2) match the statute.
  - **sheriff-writ-execution.** 13-40-122 read whole: (1)(a), (a.5), (b), (2), (2.5), (3) and (4); the 49-day expiry is at 115(3).
  - **fed-hearings-not-published.** 113(4)(a) is stated with its carve-out and the victim-survivor proviso, and (a.5) is mandatory.
  - **sheriff-pamphlet-summons.** One landlord-line timing slip; see below.
- **Related ids.** Every `crt-`, `co-` and `edu-` id in the rules and notes exists in `court-rules-CO.csv` or a staging file. Each one in `court-rules-CO.csv` is VERIFIED.

---

## MINOR

### crt-co-mesa-sheriff-pamphlet-summons: MINOR (landlord line ties the mailing to posting, but the mailing deadline comes first)

C.R.S. 13-40-112(2):
> In addition, the plaintiff shall mail, no later than the next business day following the day on which the plaintiff files the complaint, a copy of the summons, or, in the event that an alias summons is issued, a copy of the alias summons, and a copy of the complaint to the defendant at the premises by postage prepaid, first-class mail.

The mailing is due by the next business day after filing. The server posts only after a diligent effort at personal service has failed, which usually comes later. A landlord who follows "if posting, mail ... the day you file" and only learns later that posting is needed will already have missed the mailing deadline. The row's own rule text, and the landlord line in crt-co-mesa-sheriff-civil-service ("mail the summons and complaint yourself by the next business day after filing"), state the mailing without that condition.

Replace:
> if posting, mail the summons and the complaint first-class to the premises the day you file;

with:
> mail the summons and the complaint first-class to the premises no later than the next business day after you file, since the mailing is due before you know whether the server will have to post;

---

## OK

| Row | Why it is OK |
|---|---|
| crt-co-21jd-which-orders-govern | The listing's five items and dates (10/07/2025, 12/13/2024, 10/30/2024, 11/12/2021, 07/29/2015) match. The 2024-08 and 2021-17 texts are as described. The section menu has no local rules, and the "No results found." searches are as described. "Weak evidence" is kept in the notes. |
| crt-co-21jd-email-filing | Every guideline matches the county page: legible and complete, signed, case number, PDF or Word, ID, the rejection lines, and "not considered filed" until the response arrives. The DR exclusion and the 970-257-3640 line also match. The new-case fee course is stated as a cautious course. |
| crt-co-21jd-ao-2025-02-civil-assignment | Paragraphs 2, 6, 11, 14 and 17 match the text. The order commences October 10, 2025, was signed October 7, 2025, and supersedes 2024-04. Division 8 takes Rule 120 cases and appeals from county court. |
| crt-co-21jd-ao-2024-10-magistrates | The order's text, its date and the orders it supersedes match. The magistrates' current divisions match both pages (Garcia: District Court Magistrate, Division 6; Hardin: County Court Magistrate, Division 7). 13-6-501(5), 13-6-405(4) and C.R.C.P. 511(b) are stated correctly. |
| crt-co-21jd-ao-15-03-transcripts | The quote matches the page image and the text layer. The statute sizing is right (see above). 13-40-117(1), 118 and 120 are stated correctly. |
| crt-co-mesa-clerk-filing | Address, hours, phones and email match. The county page's e-filing lines and the statewide page's lines (DR/eviction only, the fee-waiver bar, registration and opt-in, "cannot be started in CCE") match. The 113.5(1)(b) note is right. |
| crt-co-mesa-fed-hearings-not-published | The divisions, judges and magistrate match. The 13-40-111(1) default bar and 7-14 day return are right. 113(4)(a) (waiver, good cause, justification, disconnection, the substantial-violation and 38-12-203(1)(f) carve-out with its proviso) and (a.5) are stated correctly. |
| crt-co-mesa-remote | The page's prior-approval and livestream lines match. The Webex codes for Divisions 1, 2, 6, 7, 14 and 15, the 720-650-7664 number, and Divisions 5 and 11's other numbers match. 113.5(1)(a) and (2) are stated correctly, and the "statute controls" point is limited to residential evictions in county court. |
| crt-co-mesa-self-help | The emails and phones, the two coordinators (970-257-3663, 970-257-8764), the phone sheet entries, the pamphlet's no-legal-advice line and its pointer to the clerk for forms all match. |
| crt-co-mesa-sheriff-civil-service | These all match: contacts, hours (9 to 4), the email "inquiries only" line, payment types, the fees, the zones, and the information sheet's attempts and refund lines. (a.5) $35 and (b.5) $20 are right. (h.5)(II) is limited to one operational period. 105.5(1)-(2) and 13-40-112 are stated correctly. |
| crt-co-mesa-sheriff-writ-fee | The fee schedule lines, the move-out fee sentence and (gg), (2), 106(2), 109 and 116(1) are all correct, and so is the arithmetic. |
| crt-co-mesa-sheriff-writ-execution | The pamphlet and writ form statements match. 122(1)(a), (a.5) and (b), and 115(3), are stated correctly. The landlord line carries (a.5). |
| crt-co-mesa-sheriff-property-pets | The pamphlet and form quotes match. 122(2), (2.5), (3) and (4) are stated correctly, and so are the 38-20 lien limits, foreclosure timing, sale procedure ($90 keeping cap) and abandoned-property notice. |
| crt-co-mesa-sheriff-notices | The Evictions FAQ and pamphlet quotes match. The 107(1)-(2) periods and their reach (1302(1)(a), (b), (d), (e), (f)) are right. 1303(1), (3) (90 days; 45 for an active-duty landlord or spouse) and (5) are right, as are 104(1)(d)-(e) (10/3/5 days), 106(1)-(4) and 108(1)-(2). The "doesn't mesh" points are sized right. |
| crt-co-mesa-sc-not-published | The search result and the AO 2024-10 attribution match. 511(b), 507 and 515(a) (proof of service at least fifteen days before trial; venue under C.R.C.P. 503) are stated correctly. The AO 15-03 / 13-6-410 line is right. |
