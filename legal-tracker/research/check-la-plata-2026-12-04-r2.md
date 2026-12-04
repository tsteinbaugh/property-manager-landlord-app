# Independent check, round 2: La Plata County Court, Small Claims Division, 6th JD, La Plata County Sheriff

Staging file: `legal-tracker/research/staging/court-la-plata.csv` (16 rows, all NEEDS_REVIEW). I checked it on 2026-12-04 from disk only. I fetched nothing and edited nothing but this report. I didn't draft the rows or run round 1. I read every row in full, including `quote`, `citation` and `notes`.

**Counts: 16 checked. OK 7, MINOR 9, SERIOUS 0.**

MINOR: `crt-co-6jd-ao-2005-8-recordings`, `crt-co-6jd-ao-2021-24-devices`, `crt-co-la-plata-sheriff-civil-service`, `crt-co-la-plata-sheriff-notice-sheet`, `crt-co-la-plata-sheriff-eviction-service`, `crt-co-la-plata-sheriff-writ-timing`, `crt-co-la-plata-sheriff-writ-fee`, `crt-co-la-plata-sheriff-collection-fees`, `crt-co-la-plata-sc-not-published`.

What I did:
- **Round 1's fixes.** I parsed all 20 fix blocks in `check-la-plata-2026-12-04-r1.md` and checked each "with" text against the current row and field. 17 are in place word for word, and none of their "old" texts remains. The other 3 (the `notes` edits in civil service, collection fees and small claims) were replaced by the transcript correction, as the decision log says; I read the notes that replaced them (findings below). None of round 1's edits added an error.
- **Quotes.** I used my own script, not the drafter's or round 1's. It splits each quote on `[...]`, applies NFKC, folds curly quotes and dashes, and collapses whitespace. It then searches for each piece in:
  - `courts/la-plata/txt/`, `ocr/` and `chrome/`;
  - `courts/douglas/txt/` (the statewide E-Filing for Non-Attorneys page);
  - `rules/lexis/`;
  - C.R.S. 2026 titles 13, 30 and 38.

  All 157 pieces were found verbatim. I checked the 10 new quote pieces proposed below the same way, and all 10 are in the full fee transcript or 30-1-104. A planted negative (a $30.00 release of levy, and "thirty-five dollars" for a certificate of redemption) was caught.
- **Related ids.** Every `crt-`, `co-` and `edu-` id in `rule` and `notes` exists in `court-rules-CO.csv` or the staging file (0 missing). Every "old" text below occurs exactly once in its row and field.
- **Sheriff transcripts.** Only the transcripts are on disk; `SOURCES.txt` records each PDF's URL, size and SHA-256 but no page image. So, like round 1, I treated `chrome/sheriff-civil-fees.txt` (now the full table, 50 lines), `sheriff-evictions.txt` and `sheriff-request-form.txt` as the source text. The six sheriff rows still tell "the checker" to compare the transcripts with the PDFs' images, which no check can do from disk. The fixes below make that note current.
- **The levy lines, against C.R.S. 30-1-104 (whole section read again, official 2026 text):**
  - **Certificate of Levy, Purchase, or Redemption, $30.00.** It fits:
    - (m) certificate of levy: actual expenses, not more than thirty dollars;
    - (dd) certificates of levy on shares "or otherwise": the same;
    - (s) certificates of sale, which I read as the "Purchase" certificate: the same;
    - (ff) certificate of redemption: the same.
  - **Notice of Hearing, Levy, or Sheriff's Sale (orange posting), $35.00.** No paragraph names serving such a notice. The closest is (a.5), "a summons or other writ of process in other than a criminal action not specified in this section", capped at thirty-five dollars, so the line fits. Advertising property for sale is a separate charge under (r): actual expenses up to thirty dollars, besides the actual cost of the advertising. The list has no line for it.
  - **Release of Levy or Attachment, $35.00.** No paragraph names it, and it fits (a.5) the same way.
  - **Other lines.** None is a conflict. I also checked the other lines a row relies on: $75.00 writ of execution under (j), uncapped; $20.00 garnishment under (g); the $35.00 civil summons, demand, notice to quit and FED lines under (a.5); the $20.00 return not served under (b.5); the $60.00 subpoena under (c.5); and the writ of restitution $35.00 plus $60.00 an hour plus the $60.00 order for possession under (gg). The full table has no mileage, custody or commission line, as the rows now say.
  - **What the row still lacks.** The collection-fees row now names the three levy lines, but it doesn't measure them against the statute or quote them, and its notes still hold round 1's instruction ("Round 2: check ..."). Fixes below.
- **Higher law re-read for this round** (official 2026 C.R.S. and the saved rules):
  - 13-40-104(1)(e.5)(II) and (j)(I), including the three- and five-day cases;
  - 13-40-107.5(4)(a)-(b);
  - 13-40-113.5(1)-(2);
  - 13-40-118;
  - 13-40-122(1)(a), (a.5), (b), (c);
  - 30-1-104 (whole);
  - C.R.C.P. 507 and 511(b).
- **Conflicts.** Each is still sized right, and in each the statute or rule above controls; no lower layer switches off a higher one. The conflicts are:
  - remote participation;
  - 2005-8 against 13-6-410;
  - 2021-15 against 341(a)(1);
  - the fee-waiver e-filing bar, left for the courts;
  - the sheriff's three-day demand and contents list;
  - posting and "five working days";
  - the writ sheet's omissions;
  - "each attempted service".
- **Notes on round 1's records.** The 8 rows changed in round 1 still end "Drafted 2026-12-04; no independent check yet." with no round 1 record. Garfield round 3 caught the same miss. The fixes below add the record.
- **Decision log, not a row.** The section "La Plata sheriff rows from the Chrome reads" says the small claims row's notes record "the fee list has no small claims line". See the small claims finding: that holds only for a line *labeled* small claims.

---

## FINDINGS

### crt-co-6jd-which-orders-govern: OK

The listing (21 items), the county tags and dates, the three courthouse addresses and the orders read by title are as round 1 found them. "No results found." is rightly called weak evidence.

### crt-co-6jd-ao-2005-8-recordings: MINOR (notes don't record round 1)

Round 1's two edits hold. The `rule` calls the form undated with no current page restating it, and the `notes` say it is no older than the order. These are all correct:
- 13-6-410;
- 13-40-117(1);
- 13-40-118 (deposit "at the time of the filing thereof", "the appeal is not perfected", and affirmance on the appellee's motion);
- 411(b)'s 42 days.

In `notes`, replace:
> Drafted 2026-12-04; no independent check yet.
with:
> Drafted 2026-12-04; no independent check yet. Round 1 (check-la-plata-2026-12-04-r1.md) applied 2026-12-04 by Claude Code.

### crt-co-6jd-ao-2021-24-devices: MINOR (notes don't record round 1)

Round 1's edit holds: the five exclusions now match the OCR. These also match the order:
- the scope list (security screening areas, lobbies, elevators, judges' chambers, clerk's, court and probation offices, and the hallways next to them);
- the north-courtroom rule.

In `notes`, replace:
> Drafted 2026-12-04; no independent check yet.
with:
> Drafted 2026-12-04; no independent check yet. Round 1 (check-la-plata-2026-12-04-r1.md) applied 2026-12-04 by Claude Code.

### crt-co-6jd-ao-2021-15-county-dismissal: OK

The order's text matches the OCR. 341(a)(1) and (a)(2) are stated in full. The two-dismissal conflict and the cautious course are sized right.

### crt-co-la-plata-clerk-filing: OK

The address, phone, email and hours match the pages. 113.5(1)(b) ("If either party is pro se, the party may file a motion or other documents ... electronically") is quoted and stated accurately. Whether it meshes with the fee-waiver bar is left for the courts.

### crt-co-la-plata-closures: OK

The closures and early-close dates match the county page. The 306(a) reading is right. The notes are current: the December 24 and 25 closures are still ahead, and the rest have passed.

### crt-co-la-plata-returns-not-published: OK

The judges, divisions and magistrate match. 13-40-111(1) and C.R.C.P. 312(a) are stated with both exceptions.

### crt-co-la-plata-remote: OK

113.5(1)(a) is stated in full, including the 48-hour discretion, and so are (2) and 113(4)(c). The landlord line's "at least 48 hours ahead" is the cautious course, and it points to the VERIFIED JDF 105 row.

### crt-co-la-plata-self-help: OK

The coordinator, her counties and the linked pages match. The roster is rightly described only as linked.

### crt-co-la-plata-sheriff-civil-service: MINOR (notes list "the fee list's other lines" as if complete; stale note to the checker; no round 1 record)

Round 1's `rule` and `quote` edits hold, and 30-1-105.5(2) is quoted verbatim. The transcript correction's note ("The transcript now has the full table ...; it has no mileage line") is right: the 50-line table has no mileage line.

But the next sentence, "The fee list's other lines: a distraint warrant ..., the writ lines ..., the collection lines ..., and a civil standby", reads as a full list. The full table also has criminal, subpoena, deed, interrogatory, petition, dissolution, dependency and other lines.

In `notes`, replace:
> The fee list's other lines:
with:
> Other lines on the fee list include

In `notes`, replace:
> the quotes are checked against those transcripts, so the checker should compare them with the PDFs' images.
with:
> the quotes are checked against those transcripts; the page images weren't saved, so the independent check took the transcripts as the source text.

In `notes`, replace:
> Drafted 2026-12-04; no independent check yet.
with:
> Drafted 2026-12-04; no independent check yet. Round 1 (check-la-plata-2026-12-04-r1.md) applied 2026-12-04 by Claude Code.

### crt-co-la-plata-sheriff-notice-sheet: MINOR (landlord line can be read to rule out 107.5's three-day notice; stale note; no round 1 record)

Round 1's edits hold:
- (e.5) now has the three-day and five-day cases, matching 104(1)(e.5)(II) word for word;
- (j) has them too, matching (j)(I) ("three days' notice ... five days' notice");
- the exempt-agreement conditions are in the landlord line;
- the self-contradicting note is gone.

The landlord line now opens "don't use a three-day demand for a residential tenant unless it's employer-provided housing". The row itself states that a substantial violation ends any tenancy "three days after service of written notice to terminate tenancy" (13-40-107.5(4)(a)), and that applies to residential tenancies too. A landlord with a substantial violation could read the line as barring that notice. The VERIFIED `crt-co-adams-sheriff-notice-periods` limits the same point to "a three-day rent demand".

In `rule`, replace:
> don't use a three-day demand for a residential tenant unless it's employer-provided housing;
with:
> don't use a three-day demand for rent, a lease violation or a nuisance for a residential tenant unless it's employer-provided housing (a three-day notice to terminate for a substantial violation is a different notice, 13-40-107.5);

In `notes`, replace:
> the quotes are checked against those transcripts, so the checker should compare them with the PDFs' images.
with:
> the quotes are checked against those transcripts; the page images weren't saved, so the independent check took the transcripts as the source text.

In `notes`, replace:
> Drafted 2026-12-04; no independent check yet.
with:
> Drafted 2026-12-04; no independent check yet. Round 1 (check-la-plata-2026-12-04-r1.md) applied 2026-12-04 by Claude Code.

### crt-co-la-plata-sheriff-eviction-service: MINOR (stale note; no round 1 record)

Round 1's edit holds. The 'orange posting' lines are quoted, called the sheriff's unexplained code, and not read as a posting practice. These are all as stated:
- 112(1)-(4);
- 115(1)-(2);
- 108(1)-(2);
- the citation-slip readings.

In `notes`, replace:
> the quotes are checked against those transcripts, so the checker should compare them with the PDFs' images.
with:
> the quotes are checked against those transcripts; the page images weren't saved, so the independent check took the transcripts as the source text.

In `notes`, replace:
> Drafted 2026-12-04; no independent check yet.
with:
> Drafted 2026-12-04; no independent check yet. Round 1 (check-la-plata-2026-12-04-r1.md) applied 2026-12-04 by Claude Code.

### crt-co-la-plata-sheriff-writ-timing: MINOR (stale note; no round 1 record)

Round 1's edit holds, and the line now matches 122(1)(a), (a.5) and (b):
- (a.5)'s statement and 30-day wait, with no small-landlord exception;
- the benefits case with its (I) and (II) exceptions, kept apart;
- daytime execution;
- 115(3)'s 49 days.

In `notes`, replace:
> the quotes are checked against those transcripts, so the checker should compare them with the PDFs' images.
with:
> the quotes are checked against those transcripts; the page images weren't saved, so the independent check took the transcripts as the source text.

In `notes`, replace:
> Drafted 2026-12-04; no independent check yet.
with:
> Drafted 2026-12-04; no independent check yet. Round 1 (check-la-plata-2026-12-04-r1.md) applied 2026-12-04 by Claude Code.

### crt-co-la-plata-sheriff-writ-fee: MINOR (stale note to the checker)

The full table confirms the three lines: writ of restitution $35.00 'ASAP'; execution $60.00 per hour 'BY APPT'; order for possession $60.00 '5 days'. (gg) and (2) are stated in full. $155 and $275 are correct. Not calling the per-deputy question a conflict is right. The row wasn't changed in round 1, so it needs no round record.

In `notes`, replace:
> the quotes are checked against those transcripts, so the checker should compare them with the PDFs' images.
with:
> the quotes are checked against those transcripts; the page images weren't saved, so the independent check took the transcripts as the source text.

### crt-co-la-plata-sheriff-collection-fees: MINOR (the three levy lines named but not measured or quoted; notes keep round 1's instruction; stale note; no round 1 record)

Round 1's (z) edits hold: the demand-for-payment trigger and the plaintiff's or settler's liability are in `rule` and `quote`, word for word. The transcript correction is right. The full table has:

> Certificate of Levy, Purchase, or Redemption | 30.00 | ASAP [...] Notice of Hearing, Levy, or Sheriff's Sale (orange posting) | 35.00 | ASAP [...] Release of Levy or Attachment | 35.00 | ASAP

It has no custody or commission line. The row names these lines but measures only the $75 writ against the statute. Measured against 30-1-104, all three fit:
- $30 against (m), (s), (dd) and (ff), each "not more than thirty dollars";
- the two $35 lines against (a.5)'s "not more than thirty-five dollars" for process "not specified in this section".

The sale-advertising fee in (r) is separate. The notes still read "Round 2: check ...", an instruction to the checker rather than a record.

In `rule`, replace:
> So the $75 for a writ of execution isn't shown to exceed the statute, though a levy can cost more.
with:
> So the $75 for a writ of execution isn't shown to exceed the statute, though a levy can cost more. The levy lines fit the statute too: making a certificate of levy, a certificate of sale or a certificate of redemption is actual expenses up to $30 (104(1)(m), (s), (dd), (ff)), which the $30.00 line meets (its 'Purchase' read as the certificate of sale); no paragraph names serving a notice of hearing, levy or sale or a release of levy, so each is measured against the $35 limit for serving a summons or other writ of process in a civil action not otherwise specified (104(1)(a.5)), which the $35.00 lines meet; and advertising property for sale is charged separately, actual expenses up to $30 besides the actual cost of the advertising (104(1)(r)).

In `quote`, replace:
> Writ of Continuing Garnishment | 20.00 | ASAP [...] For serving garnishee summons
with:
> Writ of Continuing Garnishment | 20.00 | ASAP [...] Certificate of Levy, Purchase, or Redemption | 30.00 | ASAP [...] Notice of Hearing, Levy, or Sheriff's Sale (orange posting) | 35.00 | ASAP [...] Release of Levy or Attachment | 35.00 | ASAP [...] For serving and returning a summons or other writ of process in other than a criminal action not specified in this section, with or without complaint attached, on each party served, in counties of every class, actual expenses, but not more than thirty-five dollars; [...] For serving garnishee summons

In `quote`, replace:
> and actual expenses; [...] For making return on execution
with:
> and actual expenses; [...] For making and filing for record a certificate of levy on attachment or other cases, in counties of every class, actual expenses, but not more than thirty dollars; [...] For advertising property for sale, besides the actual cost of the advertising, in counties of every class, actual expenses, but not more than thirty dollars; [...] For making certificates of sale previous to execution of deed, or on sales of personal property, in counties of every class, actual expenses, but not more than thirty dollars; [...] For making certificates of levy on shares, or otherwise, in counties of every class, actual expenses, but not more than thirty dollars; [...] For executing certificate of redemption, in counties of every class, actual expenses, but not more than thirty dollars; [...] For making return on execution

In `citation`, replace:
> C.R.S. 30-1-104(1)(g), (j), (y), (z), (ee), 30-1-109
with:
> C.R.S. 30-1-104(1)(a.5), (g), (j), (m), (r), (s), (y), (z), (dd), (ee), (ff), 30-1-109

In `notes`, replace:
> Round 2: check the $30.00 certificate of levy and $35.00 notice of levy or sale lines against 30-1-104.
with:
> Round 2 measured the three levy lines against 30-1-104(1)(a.5), (m), (r), (s), (dd) and (ff) (official 2026 text): the $30.00 certificate line is at the $30 limits; no paragraph names serving a notice of hearing, levy or sale or a release of levy, so (a.5)'s $35 limit for other civil process is the closest, and the $35.00 lines are at it; the list has no line for advertising a sale ((r)). None is called a conflict.

In `notes`, replace:
> the quotes are checked against those transcripts, so the checker should compare them with the PDFs' images.
with:
> the quotes are checked against those transcripts; the page images weren't saved, so the independent check took the transcripts as the source text.

In `notes`, replace:
> Drafted 2026-12-04; no independent check yet.
with:
> Drafted 2026-12-04; no independent check yet. Round 1 (check-la-plata-2026-12-04-r1.md) applied 2026-12-04 by Claude Code.

### crt-co-la-plata-sc-not-published: MINOR ("no small claims line" is wider than the full table supports; no round 1 record)

Round 1's 515(a) edit holds, in `rule` and `quote`. 507 and 511(b) ("seven days prior to the first scheduled trial date") match the saved rules.

The notes now rest on the full table and say it "has no small claims line". The table has:

> Notice & Summons to Appear | 35.00 | 15 days

The small claims summons is the Notice, Claim and Summons to Appear for Trial, which must be served at least 15 days before trial. So this line may be the small claims summons, though it isn't labeled. Nothing in `rule` depends on this, and the $35 is within (a.5) either way. The drafting log's "the fee list has no small claims line" has the same overreach; that's a log note, not a row.

In `notes`, replace:
> has no small claims line; it charges
with:
> has no line labeled small claims (its 'Notice & Summons to Appear' line, $35.00 with a serve time of '15 days', may be the small claims Notice, Claim and Summons to Appear for Trial, but the list doesn't say so); it charges

In `notes`, replace:
> Drafted 2026-12-04; no independent check yet.
with:
> Drafted 2026-12-04; no independent check yet. Round 1 (check-la-plata-2026-12-04-r1.md) applied 2026-12-04 by Claude Code.
