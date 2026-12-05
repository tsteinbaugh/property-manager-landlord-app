# Independent check, round 3 (last): Logan County Court, Small Claims Division, 13th JD (two orders)

Staging file: `legal-tracker/research/staging/court-logan.csv` (13 rows, all NEEDS_REVIEW), with rounds 1 and 2 applied (18 edits each). I checked it on 2026-12-04 from disk only. I fetched nothing and edited nothing but this report. I didn't draft the rows or run rounds 1-2. I read every row in full, including `quote`, `citation` and `notes`.

**Counts: 13 checked. OK 7, MINOR 6, SERIOUS 0** (12 edits).

There is no serious finding. Rounds 1 and 2 hold and added no error. The MINOR findings:
- `crt-co-logan-sheriff-eviction-papers`:
  - Round 2's notice step says 13-40-108(2) "has it posted ... and sent by certified mail". It doesn't say that the statute puts the mailing on the landlord, and the sheriff's sheet lists no mailing for a notice.
  - The notes pair HB 25-1168's two effective dates with the wrong sections.
- `crt-co-logan-sheriff-writ-fee`: 13-40-122(1)(c) isn't stated. It has a deputy who executes a writ, on or off duty, charge the sheriff's office's rates under 30-1-104(1)(gg). That bears on the "+ Move out" charge.
- `crt-co-logan-sheriff-collection-fees`: the row measures the release of levy as "serving" under (a.5). The sheet has the release recorded with the clerk, not served, and no paragraph of 30-1-104 names it.
- `crt-co-logan-mediation-not-published`: the course's "unless an exemption applies, request mediation" can be read to call for mediation when the tenant doesn't receive the benefits, or didn't disclose them in writing in answer to the inquiry. 13-40-110(1)(a)(II) excuses mediation in both cases.
- Round 2 isn't recorded in the notes of the five rows it changed beyond notes: `crt-co-logan-clerk-filing`, `crt-co-logan-sheriff-service-fees`, `crt-co-logan-sheriff-eviction-papers`, `crt-co-logan-sheriff-writ-fee` and `crt-co-logan-sheriff-collection-fees`. As in the Otero and Alamosa round 3, I don't ask for the record where round 2 changed only notes (2026-1, 15-02, self-help).

What I did:
- **Rounds 1-2.**
  - **Parsing:** I parsed every fix block in both reports with my own script (18 each). Every round 2 "with" text is in its row and field, and no "old" text is left except where the new text contains it. Three round 1 "with" texts are no longer verbatim; round 2 rewrote each of them on purpose: the victim-survivor step, the eviction-papers citation and the writ quote.
  - **Re-reads:** I read each fix against its source again (below).
- **Quotes.** I used my own script, not the drafter's or an earlier checker's.
  - **Method:** each quote is split on `[...]`, NFKC folded, curly quotes and dashes folded, and whitespace collapsed. A line-break hyphen is joined only as a fallback.
  - **Sources:**
    - every file in `courts/logan/txt/`;
    - the Douglas copy of the statewide E-Filing for Non-Attorneys page;
    - the second amended 2021-17 (`courts/kit-carson/ao-2021-17-2nd-amended-efiling.pdf`, text layer extracted fresh);
    - every `rules/lexis/` file, cut at its first "Annotations"/"ANNOTATION" line;
    - C.R.S. 2026 titles 13, 24, 30 and 38, with page headers removed and every ANNOTATION block cut to the next section heading.
  - **Result:** all 148 pieces are found in page, order, sheet, rule or statute text. Each piece's hits match the source its row cites. Only one piece needed the hyphen join: "Clerks of court shall refuse ...", whose "e-filing" the PDF breaks across a line. That piece is found only in the second amended order. "Clerks of court shall reject e-mailed ..." is also found only there. The superseded media-5767 says "may refuse" and "will reject".
  - **Planted pieces:** six were all caught:
    - the title 30 annotation line "This section is penal and must be";
    - "fourteen days" for 122(1)(b)'s ten;
    - "fifteen dollars" for 105.5(1)'s ten;
    - "Clerks of court may refuse" (media-5767's wording);
    - "three separate days" for 108(1)'s two;
    - "Release of Levy $30.00" for the sheet's $35.00.

    Two control pieces were both found: the new 122(1)(c) piece below and 304(d)(1)'s abode sentence.
- **The eviction-papers row's notice-service steps**, against 13-40-108 read whole (official 2026 text, annotation cut) and C.R.C.P. 304(b)(2).
  - **108(1):**
    - delivery to "a known tenant occupying the premises";
    - leaving it with "a person or a member of the tenant's family who is older than fifteen years of age, residing on or in charge of the premises";
    - posting only "in case no one is on the premises after attempts at personal service at least once on two separate days".

    The rule states all three rightly.
  - **108(2):** "the landlord shall make all reasonable efforts" at personal service on the tenant who gave notice, and after three failed attempts "the landlord shall perfect service by posting ... and by serving the notice to the tenant through certified mail or through any commercial mail courier if the notice includes a receipt or other documentation demonstrating proof of delivery". The rule states it rightly. Round 2's course parenthetical is right in substance, but it leaves the mailing's actor unsaid (below).
  - **304(b)(2):** completed JDF 102 and JDF 101, a blank JDF 103 and a blank JDF 108, at least seven days before the return. Round 2's course list matches it and the VERIFIED `co-rule-304-b2-fed-papers-served`.
  - **Summons steps:** I also read 304(d)(1) and 13-40-112(1)-(4) whole again. The "Abode" reading and the summons steps hold.
- **The writ row**, against 13-40-122(1)(a), (a.5), (b), (c) and 30-1-104(1)(gg), (2), read whole.
  - **Timing:** (a)'s 48 hours opens "Except as provided in subsection (1)(a.5)". (a.5) sets no issuance wait of its own, so the 48-hour sentence is right.
  - **The 30-day waits:** (a.5)'s request statement and 30-day wait are stated rightly in the rule and the course. So are (b)'s 10 days, its SSI/SSDI/Colorado Works 30 days "as specified in the writ", and the two exceptions (by pointer to `crt-co-writ-timing`).
  - **(gg):** "besides actual transportation costs", actual expenses "not to exceed two hundred dollars", more only past two hours, and the fee only "after" a detailed accounting, with transportation once per location. All are stated rightly, and (2) excludes mileage from actual expenses.
  - **The "+ Move out" point:** it is sized conditionally, as the texts allow.
  - **(c):** not stated (below).
- **The service-fees row's arithmetic**, against 30-1-104(1)(a.5), (b.5), (c.5), (h.5) and 30-1-105.5(1)-(2).
  - **One paper in Sterling:** $35.00 + $5.00 = $40.00.
  - **Several papers:** 105.5(1) gives "the highest individual fee allowable pursuant to section 30-1-104 for the first process and an additional ten dollars for each subsequent process". For these papers that fee is (a.5)'s $35. So two papers on one tenant, or papers on two tenants at the same time and place, come to $35.00 + $10.00 before mileage, and the course's "$10.00 for each paper after the first" is right.
  - **Zone structure:** 105.5(2)'s alternative is stated as conditional on a zone structure.
  - **The mileage figure:** Sterling's $5.00 at $0.55 a mile is about 9.1 miles before any return fee and postage, as the notes say.
  - **Round 2's course fix** ("for a paper served on one person") removed the contradiction.
- **Other higher law read** in the official 2026 text, annotations cut:
  - C.R.S. 13-40-110(1) whole; 13-40-113(3)-(4); 13-40-113.5 whole.
  - C.R.S. 24-11-101(1)-(2) and 24-11-110.
  - C.R.S. 30-1-104 whole (with (1.5) and (2)); 105.5; 106; 108; 109.
  - C.R.C.P. 304 (whole), 306(a), 355 (whole) and 504, rule text only.
  - The second amended 2021-17, whole.
  - 15-02, recitals 1-15 and paragraphs 1-13.
  - 2026-1, whole, with the Attachment 1 image (`ocr/media-21153/q-3.png`): the red area is east of the building, beside the District Court and Probation Office labels.
  - The sheriff's pricing sheet, whole.
- **Dates.** November 25, 2026 is a Wednesday and November 27 a Friday (Thanksgiving is November 26). December 24, 2026 is a Thursday, so the closures row's December 23 example is right.
- **Pointer ids.** Every `crt-`, `co-` and `edu-` id in `rule`, `notes`, `citation` and `lease_row` exists. Every one outside the staging file is VERIFIED (machine-checked).
- **Conflicts.** All are sized no wider than the texts:
  - remote approval against 113.5(1)(a), limited to residential county court actions;
  - 2021-17 and the fee-waiver line against 113.5(1)(b), (e), with the latter for the courts;
  - the return fee and postage against (a.5), (2) and 106(1), conditional;
  - "+ Move out" against (gg), conditional;
  - the $75.00 Notice of Levy, conditional between (j) and (a.5);
  - posting against 112(2) and 108.

  No lower layer switches off a higher one, and where the texts don't mesh the row quotes both and says the statute controls.
- **The clerk; plain words.** No row sends the landlord to the clerk for an answer. 15-02's "contact the Clerk of Court" is the order's own route, stated as such, and the course uses a motion. The remote row's call to the court on a disconnection follows 113.5(2). `rule` carries no process words beyond row ids.

---

## FINDINGS

### crt-co-13jd-ao-2026-1-security-zones: OK

The rule matches the order read whole and the map image: the recitals, red areas, posting and signage ("will be"), enforcement and trespass, the chief judge's power over the attachments, and "without impairing the general public's ability to access the courts". The course relies on posted signs, which the order provides for. Round 1 is recorded; round 2 changed notes only.

### crt-co-13jd-ao-2015-02-devices: OK

I read recitals 1-15 and paragraphs 1-13. The rule's restatements are right:
- ¶1's presumption and use bar, with its confinement to the court's areas by recital 12 and ¶10;
- ¶2's courtroom bar and silent modes (computer speakers "shall");
- ¶3, and ¶4's second sentence;
- ¶7's attorney exception and recital 15's definition;
- ¶8's two routes, quoted as the order's own words;
- ¶9, ¶10 and ¶13.

It is still listed and not rescinded.

### crt-co-logan-clerk-filing: MINOR (notes: round 2 not recorded)

Round 2's quote pieces are verbatim to the second amended order. The notes now say media-5767 is the superseded original, and the course matches the order read whole:
- "Clerks of court shall refuse";
- pro se parties "shall e-file" once CCE is open to their case class, and otherwise may file on paper;
- "All returns of service shall be filed electronically".

13-40-113.5(1)(b), (e) is read rightly.

In `notes`, replace:
> Round 1 (check-logan-2026-12-04-r1.md) applied 2026-12-04 by Claude Code.
with:
> Round 1 (check-logan-2026-12-04-r1.md) applied 2026-12-04 by Claude Code. Round 2 (check-logan-2026-12-04-r2.md) applied 2026-12-04 by Claude Code.

### crt-co-logan-returns-not-published: OK

The search result and the Judges and Staff listing match. 13-40-111(1) and 112(3) are quoted rightly. 113(4)(a)'s trial setting is carried "with the statute's exceptions" (waiver, good cause, a remote party's disconnection, the substantial-violation carve-out). C.R.C.P. 312(a) is stated in full, including the 304(e) case. The magistrate's consent rules are in the VERIFIED 2019-A row as pointed to.

### crt-co-logan-remote: OK

The page lines match. 13-40-113.5(1)(a), (2) and 113(4)(c) are stated in full, within 113.5(1)'s opening words ("a residential action filed in county court"). The approval rule applies outside those cases, under CJD 23-03.

### crt-co-logan-closures: OK

24-11-101(1)-(2) and 24-11-110 match the official text, and so does C.R.C.P. 306(a)(1)-(2). The backward-counting course covers a last day that moves back onto a closure from a weekend or holiday (the gap Otero's round 3 found), and is safe under either reading of a half-day closure.

### crt-co-logan-self-help: OK

The Sherlock hours, phone, email and coordinator, the clinic flyers (the last 2026 Call4All date is November 18, with no clinic in December; the judgment clinic's last 2026 date was December 2) and the childcare line match. Round 1 is recorded; round 2 changed notes only.

### crt-co-logan-mediation-not-published: MINOR (course broader than 13-40-110(1)(a)(II))

The rule states 13-40-110(1)(a)(I)-(III) and (1)(d) rightly, and "doesn't wait for the tenant to ask" is right. But the course says "unless an exemption applies, request mediation through the Office of Dispute Resolution". A landlord may read "exemption" as only (III)'s nonprofit and small-landlord grounds. Under (II), though, no mediation is needed when the tenant doesn't receive the benefits, or didn't disclose them in writing in answer to the landlord's written inquiry. The course should follow the affidavit's grounds.

Replace:
> send the written inquiry about benefits and, unless an exemption applies, request mediation through the Office of Dispute Resolution;
with:
> send the written inquiry about benefits and, unless the affidavit can truthfully state one of the no-mediation grounds above, request mediation through the Office of Dispute Resolution;

### crt-co-logan-sheriff-service-fees: MINOR (notes: round 2 not recorded)

The arithmetic holds (above). The return-fee point is sized conditionally against (a.5), (2) and 106(1), and 105.5(2) is conditional on a zone structure. The $5.00 notary charge and personal checks are left to the courts. Round 2's course fix removed the contradiction.

In `notes`, replace:
> Round 1 (check-logan-2026-12-04-r1.md) applied 2026-12-04 by Claude Code.
with:
> Round 1 (check-logan-2026-12-04-r1.md) applied 2026-12-04 by Claude Code. Round 2 (check-logan-2026-12-04-r2.md) applied 2026-12-04 by Claude Code.

### crt-co-logan-sheriff-eviction-papers: MINOR (who mails a notice; HB 25-1168 dates; round 2 not recorded)

Rounds 1-2 hold against 13-40-108, 13-40-112 and C.R.C.P. 304(b)(2), (d)(1) (above).
- **Who mails a notice.** 108(2) says "the landlord shall perfect service by posting ... and by serving the notice to the tenant through certified mail or through any commercial mail courier". The course's "13-40-108(2) then has it posted on the premises and sent by certified mail" doesn't say who sends it. The sheet's notice lines offer "Personal/Post" and no mailing, so a landlord could assume the sheriff's posting completes service.
- **HB 25-1168 dates.** The notes say "13-40-108(2) and 13-40-112(1) were amended by HB 25-1168 (May 22 and August 6, 2025)". The source notes in the 2026 text say otherwise: 108 was amended as a whole, effective August 6, 2025, and 112(1) and (2) effective May 22, 2025. The note pairs the dates with the wrong sections.

Replace:
> 13-40-108(2) then has it posted on the premises and sent by certified mail or a commercial courier with proof of delivery);
with:
> 13-40-108(2) then has the landlord perfect service by posting it on the premises and also sending it by certified mail or a commercial courier with proof of delivery; the sheet lists no mailing for a notice, so send it yourself);

In `notes`, replace:
> 13-40-108(2) and 13-40-112(1) were amended by HB 25-1168 (May 22 and August 6, 2025)
with:
> 13-40-108 (the whole section, effective August 6, 2025) and 13-40-112(1)-(2) (effective May 22, 2025) were amended by HB 25-1168

In `notes`, replace:
> Round 1 (check-logan-2026-12-04-r1.md) applied 2026-12-04 by Claude Code.
with:
> Round 1 (check-logan-2026-12-04-r1.md) applied 2026-12-04 by Claude Code. Round 2 (check-logan-2026-12-04-r2.md) applied 2026-12-04 by Claude Code.

### crt-co-logan-sheriff-writ-fee: MINOR (13-40-122(1)(c) not stated; round 2 not recorded)

Round 2's (a.5) citation, request step and quote are verbatim and right (above). One gap: 13-40-122(1)(c) says a writ "may be executed by the county sheriff's office in which the property is located by a sheriff, undersheriff, or deputy sheriff ... while off duty or on duty at rates charged by the employing sheriff's office in accordance with section 30-1-104 (1)(gg)". The sheet doesn't say what "+ Move out" is, and it may well be deputy time. (c) confirms that time is charged at (gg) rates whether the deputies are on or off duty, which supports the row's measure. The VERIFIED Douglas, La Plata and Otero rows state (c).

Replace:
> than the fees allowed by law (30-1-106(1)). The $35.00 is within (gg).
with:
> than the fees allowed by law (30-1-106(1)); and a sheriff, undersheriff or deputy who executes the writ, on or off duty, does so at the rates the sheriff's office charges under (gg) (13-40-122(1)(c)). The $35.00 is within (gg).

In `citation`, replace:
> 13-40-122(1)(a), (a.5), (b)
with:
> 13-40-122(1)(a), (a.5), (b), (c)

In `quote`, replace:
> must be executed by the officer in the daytime between sunrise and sunset.
with:
> must be executed by the officer in the daytime between sunrise and sunset. [...] Any writ of restitution governed by this section may be executed by the county sheriff's office in which the property is located by a sheriff, undersheriff, or deputy sheriff, as described in section 16-2.5-103 (1) or (2), while off duty or on duty at rates charged by the employing sheriff's office in accordance with section 30-1-104 (1)(gg).

In `notes`, replace:
> Round 1 (check-logan-2026-12-04-r1.md) applied 2026-12-04 by Claude Code.
with:
> Round 1 (check-logan-2026-12-04-r1.md) applied 2026-12-04 by Claude Code. Round 2 (check-logan-2026-12-04-r2.md) applied 2026-12-04 by Claude Code.

### crt-co-logan-sheriff-collection-fees: MINOR (release of levy; round 2 not recorded)

Round 2's "without sale" is verbatim to (z). The paragraph readings are right: (f), (g), (j), (m), (r), (s), (t), (ee) and (ff), and the conditional $75.00 Notice of Levy. One gap: the row says the sheet's lines include "serving ... a release" at (a.5)'s $35 limit. The sheet's line is "Release of Levy $35.00 Record w/Clerk": recorded with the clerk, not served. (a.5) is "For serving and returning a summons or other writ of process ... not specified in this section", and no paragraph of 30-1-104 names a release of levy. The $35.00 doesn't exceed (a.5)'s limit, so nothing turns on it. The row should still say what the sheet says and how it is measured.

Replace:
> a show cause notice to revive a judgment or a release at the $35 limit for other civil process ((a.5)).
with:
> a show cause notice to revive a judgment at the $35 limit for other civil process ((a.5)); no paragraph names a release of levy (the sheet has it recorded with the clerk, not served), so it is measured against that same $35 limit, which $35.00 doesn't exceed.

In `notes`, replace:
> Round 1 (check-logan-2026-12-04-r1.md) applied 2026-12-04 by Claude Code.
with:
> Round 1 (check-logan-2026-12-04-r1.md) applied 2026-12-04 by Claude Code. Round 2 (check-logan-2026-12-04-r2.md) applied 2026-12-04 by Claude Code.

### crt-co-logan-sc-not-published: OK

The search result, the Sherlock line and the sheet's small claims line match. C.R.C.P. 504, 507, 511(b) and 515(a) are stated rightly; "at least seven days" is the VERIFIED 511(b) row's reading. 13-6-410 is verbatim. Every statewide pointer exists and is VERIFIED.

---

## Edits checked on a scratch copy

I applied this report's 12 edits to a scratch copy of the staging file:
- Every "old" text occurs exactly once in its row and field.
- All quote pieces of the fixed rows are found by the same script (149 pieces, 0 missing). The one new piece, 13-40-122(1)(c), is found only in title 13.
- Every pointer id still exists.

## Spot-check: five high-stakes rows

1. `crt-co-logan-sheriff-eviction-papers`: C.R.S. 13-40-108 (whole), 13-40-112(1)-(4), 13-40-111(1); C.R.C.P. 304(b)(2), (d)(1), 355(a)-(b), 515(a).
2. `crt-co-logan-sheriff-writ-fee`: C.R.S. 13-40-122(1)(a), (a.5), (b), (c); 30-1-104(1)(gg), (2); 30-1-106(1); 13-40-115(3).
3. `crt-co-logan-sheriff-service-fees`: C.R.S. 30-1-104(1)(a.5), (b.5), (c.5), (h.5), (2); 30-1-105.5(1)-(2); 30-1-106(1); 30-1-116(1); 30-1-109.
4. `crt-co-logan-clerk-filing`: 13th JD Administrative Order 2021-17 (second amended, October 19, 2023), whole; C.R.S. 13-40-113.5(1)(b), (e); the statewide E-Filing for Non-Attorneys page's fee-waiver and eviction lines.
5. `crt-co-logan-mediation-not-published`: C.R.S. 13-40-110(1)(a)(I)-(III), (b), (d).
