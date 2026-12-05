# Independent check, round 2: Delta County Court, Small Claims Division, 7th JD (two orders)

Staging file: `legal-tracker/research/staging/court-delta.csv` (12 rows, all NEEDS_REVIEW, with round 1's edits applied). I checked it on 2026-12-05 from disk only. I fetched nothing and edited nothing but this report. I didn't draft the rows or run round 1. I read every row in full, including `quote`, `citation` and `notes`.

**Counts: 12 checked. OK 8, MINOR 4, SERIOUS 0** (16 edits in staging; no contact edits).

No SERIOUS findings. All 16 of round 1's staging edits are in place and hold, apart from the two points below that they left open (eviction papers, writ). The four MINOR findings:
- **crt-co-7jd-ao-2003-02-weapons:** the row sizes the statute only by 18-12-105.3(1)(c). Subsection (1)(b) also bars firearms "on the property or within any building in which" a local government's governing body has its chambers, or an elected member has an official office, unless the local government permits it ((4)(b)). The Delta County page puts the Board of County Commissioners "within the building complex". So the statute may reach the county parts the order's recital carves out. The course (firearm securely stored in the vehicle, (5)) is safe either way.
- **crt-co-7jd-ao-2000-03-media-coverage:** the order says the clerk "shall make all reasonable efforts to [bring] the request to the immediate attention" of the judicial officer. The row says the clerk "brings" it, which is firmer than the text. Clerk's duty only; nothing changes for the landlord.
- **crt-co-delta-sheriff-eviction-papers:** round 1's new course has the landlord get a copy of the return from the sheriff and "file it yourself if the sheriff hasn't forwarded it". It dropped the check of the court's file, the only way to know whether the return was forwarded. (The notes still say "so the course has the landlord check the file".) The course also doesn't say what to do with a late or non-found return. Unlike the VERIFIED Montrose row, it doesn't ask for personal service when rent or damages are sought (crt-co-posting-possession-only). The sheriff's method of service isn't published.
- **crt-co-delta-sheriff-writ-fee:** round 1's wording of 30-1-104(1.5) says a county contracts with a private provider for serving writs "only where" that costs less. The statute says a county "shall contract" where it costs less, and sets no "only". This makes the rule narrower than its text. The landlord's course is unaffected.

Bookkeeping, not findings: the five rows round 1 changed don't carry the "Round 1 (check-delta-2026-12-05-r1.md) applied ..." note that the Montrose unit's rows do. Each row's notes still end "Drafted 2026-12-04; no independent check yet." The edits below add it to all five (in the weapons, eviction papers and writ rows, together with this round's note).

What I did:
- **Quotes.** I wrote and ran my own script, not the drafter's or round 1's (`-I`, paths as arguments). Each quote is split on `[...]`, NFKC folded, curly quotes and dashes folded, whitespace collapsed. A second variant joins hyphens at line breaks.
  - Sources: every file in `courts/delta/txt/` and `courts/delta/ocr/*.txt`, `chrome-sheriff-2026-12-05.txt`, every file in `courts/montrose/txt/`, and every `rules/lexis/*.txt` cut at its first "Annotations"/"ANNOTATION" line. Statutes: C.R.S. 2026 titles 13, 18, 24, 29, 30 and 38, with page headers removed and every ANNOTATION block cut to the next section heading.
  - **All 160 pieces are found in page, order, sheet, rule or statute text, none only in an annotation.**
  - Planted negatives, 14 pieces, all caught:
    - Annotation-only pieces: the title 30 annotation "This section is penal and must be" and "Assumed to be classified by population." (both confirmed present in the raw title 30 file, so the cut is what catches them), and the C.R.C.P. 304 2020 comment sentence (found in the cut-off annotation part).
    - Near misses on round 1's new text: "for each service attempt" for "each daily service attempt"; "highest bidder" in (1.5); a deputy "or a disinterested party" for the writ; "mail the return to you"; county offices "within the courthouse"; and "A courthouse or any building used for court proceedings".
    - Other near misses: "at the same location" for 105.5's "same time and place"; "twenty-five dollars" in (g); "two round trip mileage fees"; a 5:00 p.m. close.
  - I then applied this report's 16 edits to a scratch copy. Every "old" text occurs exactly once in its row and field. All 165 pieces of the fixed rows are found, including the new ones: 18-12-105.3(1)(b) and (4)(b), 29-1-102(12), 2000-03's paragraph C, and the Eviction Process page's "You can call the Civil Office at 970-874-2011 to check status of your service request." (Chrome transcript).
- **Scanned order.** I compared 2003-02 page 1 (`ocr/media-13638/p-1.png`) with the quote: the heading and recital A's "It does not apply to other parts of Courthouses utilized for other county operations." match.
- **Higher law read today** (official 2026 text, annotations cut):
  - C.R.S. 18-12-105.3 (whole), 18-12-214(3.5) and (4), 29-1-102(12) and (13).
  - C.R.S. 13-40-108, 13-40-110(1)-(3.5), 13-40-112, 13-40-113.5 and 13-40-122(1).
  - C.R.S. 30-1-104(1)(h.5), (j), (1.5); the other title 30 paragraphs through their quoted text in place.
  - 7th JD order 2000-03 (whole) and the Chrome transcript (whole).
- **Pointer ids.** Every `crt-`, `co-` and `edu-` id in `rule`, `notes`, `citation`, `quote` and `lease_row` exists (79 ids, machine-checked). Every id outside the staging file is VERIFIED; the only hit that didn't resolve was the word "co-tenant". I read the content of crt-co-7jd-efiling-paper-fax, crt-co-7jd-ao-2023-04-return-remote, crt-co-form-jdf105-remote-48-hours, crt-co-posting-possession-only and crt-co-7jd-transcripts-recordings. Each says what the Delta rows say it does.
- **Consistency with VERIFIED rows.** The remote row matches crt-co-montrose-remote, conflict sentence included. The returns, self-help and small claims rows follow the Montrose rows. The sheriff rows follow the Logan, Otero and Montrose measures. The exception is the eviction-papers course, above.
- **Conflicts.** Each is sized no wider than the texts and quotes both sides, with the statute said to control. Conditional ones are stated as conditional:
  - the weapons carve-out (now also under (1)(b));
  - prior remote approval against 113.5(1)(a);
  - the fee-waiver e-filing bar, left to the courts;
  - per-day mileage, with both readings of "regardless of how many attempts" (round 1's fix holds);
  - small refunds against 106(1);
  - the cancellation fee under (gg);
  - garnishment $25 against (g);
  - the flat sale and collection lines against (x), (y) and (z) (the thresholds re-computed: 7% of $1,428.58 is $100.00; 1% and 1.5% of $10,000);
  - the certificate of mailing and the bill of sale, conditional.
  I checked (x)'s "on all sums bid over three thousand dollars, one percent" as a rate on the whole bid, not on the part over $3,000. The parallel bracket wording in (y), and the $20 flat under $3,000, support the row's reading.
- **The clerk; plain words; the landlord's course.**
  - No row sends the landlord to the clerk for an answer or tells them to research the court. The call to the sheriff's civil office in my eviction-papers edit is the sheriff's own published status line, for the landlord's own service.
  - `rule` carries no process words beyond row ids and citations.
  - Every course is something a landlord can do and is safe under each reading the row admits, once the eviction-papers edit is applied. On the garnishment course ("pay $20.00"): the sheriff's own 2026 schedule says $20, and 30-1-106(1) bars refusing service when the lawful fee is tendered. I kept it.
- **Contacts.** Round 1's two hand edits are applied: the Delta `sheriff_civil` and `courthouse` notes read as round 1 gave them. No further contact edits.

---

## FINDINGS

### crt-co-7jd-ao-2003-02-weapons: MINOR (18-12-105.3(1)(b) left out of the statute's reach; round notes)

Round 1's fixes hold: the page's "within the building complex" and (1)(c)'s "A courthouse or any other building or portion of a building used for court proceedings" are both stated as written, and the image note is right.

The gap is (1)(b). It bars knowingly carrying a firearm "on the property or within any building in which" (I) "The chambers or galleries of a local government's governing body are located" or (III) "The official office of any elected member of a local government's governing body ... is located", "Unless permitted by a local government, as described in subsection (4)(b)". A county is a local government ((6)(b)). Its governing body is the board "in which the legislative powers of the local government are vested" (29-1-102(12), which (6)(a) adopts). The Delta County page lists "the Board of County Commissioners" among the county offices "within the building complex".

So for the county parts of the complex the order's recital carves out, the statute may bar firearms through (1)(b) as well as (1)(c). That depends on where the commissioners sit and on whether the county has permitted carrying, and neither is published. The order is still sized right as a carve-out that can't permit what the statute bars. The course (a firearm left at home or securely stored in the vehicle, (5)) is safe under every reading.

Replace:
> and in any other building the portion used for court proceedings. Whether
with:
> and in any other building the portion used for court proceedings; and, unless the county permits it by ordinance or other law, the statute also bars firearms 'on the property or within any building in which' a local government's governing body has its chambers or an elected member of it has an official office (18-12-105.3(1)(b), (4)(b)), and a county's governing body is the board in which its legislative powers are vested (29-1-102(12)), which the page places 'within the building complex'. Whether

Replace:
> Whether Delta's county offices are in the courthouse itself or another building of the complex isn't published,
with:
> Whether Delta's county offices, the commissioners' among them, are in the courthouse itself or another building of the complex, and whether the county has permitted firearms there, isn't published,

In `quote`, replace:
> A courthouse or any other building or portion of a building used for court proceedings. [...]
with:
> A courthouse or any other building or portion of a building used for court proceedings. [...] Unless permitted by a local government, as described in subsection (4)(b) of this section, on the property or within any building in which: (I) The chambers or galleries of a local government's governing body are located; [...] (III) The official office of any elected member of a local government's governing body or of the chief executive officer of a local government is located; or [...] A local government may enact an ordinance, regulation, or other law that permits a person to carry a firearm at a place described in subsection (1)(b) of this section. [...] "Governing body" means a board, council, or other elected or appointed body in which the legislative powers of the local government are vested. [...]

In `citation`, replace:
> C.R.S. 18-12-105.3(1)(c), (2), (3), (5), 18-12-214(3.5)(b)
with:
> C.R.S. 18-12-105.3(1)(b)-(c), (2), (3), (4)(b), (5), 18-12-214(3.5)(b), 29-1-102(12)

In `notes`, replace:
> Drafted 2026-12-04; no independent check yet.
with:
> Drafted 2026-12-04; no independent check yet. Round 1 (check-delta-2026-12-05-r1.md) applied 2026-12-05 by Claude Code. Round 2 (check-delta-2026-12-05-r2.md): 18-12-105.3(1)(b) added (the county commissioners' chambers and offices are in the building complex; no Delta County ordinance permitting firearms was read); 29-1-102(12) read 2026-12-05 in the official 2026 text.

### crt-co-7jd-ao-2000-03-media-coverage: MINOR (clerk's duty stated firmer than the order)

Paragraphs A and B match, and Rule 3 is rightly left unstated. Paragraph C reads "shall provide a copy of Rule 3 to the person who files the request, and also shall make all reasonable efforts to the request to the immediate attention of the judicial officer [judge or magistrate] charged with conducting the proceeding". The verb is missing in the order itself. The row's "brings the request to the judicial officer's attention" drops "all reasonable efforts". It doesn't touch the landlord's course.

Replace:
> The clerk gives the requester a copy of Rule 3 and brings the request to the judicial officer's attention.
with:
> The clerk gives the requester a copy of Rule 3 and makes all reasonable efforts to bring the request to the immediate attention of the judicial officer conducting the proceeding.

In `quote`, replace:
> shall provide a copy of Rule 3 to the person who files the request [...]
with:
> shall provide a copy of Rule 3 to the person who files the request, and also shall make all reasonable efforts to the request to the immediate attention of the judicial officer [judge or magistrate] charged with conducting the proceeding which is the subject of the request. [...]

In `notes`, replace:
> The order's '[judge or magistrate]' brackets are its own.
with:
> The order's '[judge or magistrate]' brackets are its own, and so is the missing verb in paragraph C ('make all reasonable efforts to the request to the immediate attention'), read as 'bring'.

### crt-co-delta-sheriff-eviction-papers: MINOR (round 1's course dropped the court-file check; late or non-found return; personal service for money)

Round 1 rightly found that for a Delta case the landlord gets the sheriff's "statement", not the return. But its replacement course ("get a copy of the return from the sheriff's civil office ... and file it yourself if the sheriff hasn't forwarded it") gives the landlord no way to learn whether the sheriff forwarded it. The step it replaced, checking the court's file, was that way. The notes still say "so the course has the landlord check the file", which no longer matches the course.

The course also stops at "check that it shows service at least 7 days before". It doesn't say what to do if the return doesn't show that, or comes back non-found. Under 13-40-112(3) service must be at least seven days before the appearance, and 112(2) contemplates an alias summons.

The sheriff's pages don't say whether it serves in person or posts, and after posting only the judgment is for possession only (crt-co-posting-possession-only). The VERIFIED crt-co-montrose-sheriff-eviction-service has the landlord ask for personal service when money is sought. The Delta course doesn't.

The Eviction Process page gives 970-874-2011 "to check status of your service request". That is the sheriff's own route for the landlord's own service, not a question about the court. Everything else (13-40-108, 112, 304(b)(2), (c), (d)(1), 355(a)-(b), 515(a), the disinterested-party lines) is right.

Replace:
> early enough for three daily attempts before the 7-day mark;
with:
> early enough for three daily attempts before the 7-day mark; if you want rent or damages in the judgment as well as possession, ask on the form for personal service, since after posting only the judgment is for possession only (crt-co-posting-possession-only);

Replace:
> so before the return date get a copy of the return from the sheriff's civil office (970-874-2011), check that it shows service at least 7 days before the return date, and file it yourself if the sheriff hasn't forwarded it
with:
> so before the return date call the sheriff's civil office (970-874-2011, the number its Eviction Process page gives to check the status of service), check the court's file for the return, and if it isn't there, get a copy from the sheriff and file it yourself; check that the return shows service at least 7 days before the return date; if it doesn't, or the return is non-found, don't rely on it: the tenant has to be served again for a later appearance date (13-40-112(2) provides for an alias summons), with posting only after a qualified server's diligent effort at personal service and never for a tenant who has given victim-survivor notice

In `quote`, replace:
> as a courtesy to individuals, we will forward the completed Return of Service to the Delta Courts for filing and mail the statement to you.
with:
> as a courtesy to individuals, we will forward the completed Return of Service to the Delta Courts for filing and mail the statement to you. [...] You can call the Civil Office at 970-874-2011 to check status of your service request.

In `notes`, replace:
> Drafted 2026-12-04; no independent check yet.
with:
> Drafted 2026-12-04; no independent check yet. Round 1 (check-delta-2026-12-05-r1.md) applied 2026-12-05 by Claude Code. Round 2 (check-delta-2026-12-05-r2.md): the course checks the court's file again (the sheriff mails only its statement), covers a late or non-found return, and asks for personal service when money is sought.

### crt-co-delta-sheriff-writ-fee: MINOR (30-1-104(1.5) reworded narrower than its text; round notes)

30-1-104(1.5): "If the cost of serving any writ of restitution or order of possession of premises may be provided at a lower cost to a county by a private provider, such county shall contract with a private provider pursuant to a competitive bidding system ... The provisions of this subsection (1.5) shall not be deemed to authorize that services related to the execution of any writ ... be provided through private contracting."

Round 1's text ("it has a county contract with a private provider for serving writs only where that costs the county less") reads a limit ("only") into a duty. The rest of round 1's fix holds: the deputy-only line fits (1.5) and 13-40-122(1)(c). The timing, (gg), the cancellation condition and the victim-survivor filing step all match the texts read today.

Replace:
> (it has a county contract with a private provider for serving writs only where that costs the county less, which no source read shows for Delta)
with:
> (it requires a county to contract with a private provider, by competitive bidding, for serving writs where that would cost the county less; no source read shows such a contract in Delta)

In `notes`, replace:
> Drafted 2026-12-04; no independent check yet.
with:
> Drafted 2026-12-04; no independent check yet. Round 1 (check-delta-2026-12-05-r1.md) applied 2026-12-05 by Claude Code. Round 2 (check-delta-2026-12-05-r2.md): 30-1-104(1.5) worded as a duty to contract where cheaper, not a limit.

### crt-co-delta-sheriff-service-fees: OK (round notes only)

Round 1's edits hold. Both readings of "regardless of how many attempts are actually made" are given. The form's "each daily service attempt" sentence is quoted from the Chrome transcript. 105.5's "same time and place" is in the course, and the notes are current. The (h.5)(I)/(II) sizing and the 106(1) refund conflict are right. Only the round 1 note is missing.

In `notes`, replace:
> Drafted 2026-12-04; no independent check yet.
with:
> Drafted 2026-12-04; no independent check yet. Round 1 (check-delta-2026-12-05-r1.md) applied 2026-12-05 by Claude Code.

### crt-co-delta-sheriff-collection-fees: OK (round notes only)

Round 1's notes edits are in place. Every fee line matches the Fees and Civil Process pages, and the measures against (a.5), (f), (g), (j), (r), (s), (t), (x), (y), (z), (ee) and (ff) are right. Only the round 1 note is missing.

In `notes`, replace:
> Drafted 2026-12-04; no independent check yet.
with:
> Drafted 2026-12-04; no independent check yet. Round 1 (check-delta-2026-12-05-r1.md) applied 2026-12-05 by Claude Code.

### crt-co-delta-clerk-filing: OK

The address, Room 338, the 3rd floor (from the sheriff's page), hours, phone, fax, email, clerk and payment lines match the saved pages. The email-filing line and its three unknowns are stated rightly. 97-2's "only means" is rightly a difference, not a conflict. 13-40-113.5(1)(b) and (e) are stated as read today, and the fee-waiver point is left to the courts. The course (new cases and fees at the counter; later no-fee papers by email well before a deadline, or at the counter; paper with a fee waiver) is safe under every reading of the page.

### crt-co-delta-returns-not-published: OK

The search results, the Division A judge and the empty Magistrate heading match. 2023-04, 2008-06, 2005-04 and 2026-03 (Division A to F) match their texts. 13-40-111(1) and C.R.C.P. 312(a), with its 304(e) exception, are complete. "Treat the eviction return as the tenant's answer deadline unless the court's papers set a hearing" fits 2023-04's own "The return date is not a court proceeding" (crt-co-7jd-ao-2023-04-return-remote), and the course follows the court's papers.

### crt-co-delta-remote: OK

The page lines and Division A code match. 13-40-113.5(1)(a) (with the 48-hour discretion), (2) and 113(4)(c) are complete. The conflict is limited to residential county court evictions, and the wording matches the VERIFIED Montrose row. Relying only on Courtroom A is right.

### crt-co-delta-self-help: OK

The coordinator, facilitator, links, interpreter sentence, forms line and the two Pro Bono lines match. The statewide pointers say what the row says.

### crt-co-delta-mediation-not-published: OK

13-40-110(1)(a)(I)-(III) and (d), read whole today, are stated rightly, including the 501(c)(3) and small-landlord grounds. (b) and (c) are rightly left to the statewide rows. No 7th JD order is on mediation. The course is sound.

### crt-co-delta-sc-not-published: OK

The search result, email line, 2005-04 line and the sheriff's county-only line match. C.R.C.P. 507, 511(b) ("at least seven days", as the VERIFIED co-rule-511-b row reads it), 515(a) and C.R.S. 13-6-410 are right. The course checks venue first (lesson 6).
