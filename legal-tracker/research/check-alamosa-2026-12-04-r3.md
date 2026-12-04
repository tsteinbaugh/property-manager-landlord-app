# Independent check, round 3 (last): Alamosa County Court, Small Claims Division, 12th JD

Staging file: `legal-tracker/research/staging/court-alamosa.csv` (16 rows, all NEEDS_REVIEW), with round 1's 24 edits and round 2's 19 edits applied. I checked it on 2026-12-04 from disk only. I fetched nothing and edited nothing but this report. I didn't draft the rows or run rounds 1 or 2. I read every row in full, including `quote`, `citation` and `notes`.

**Counts: 16 checked. OK 10, MINOR 6, SERIOUS 0** (9 edits).

No serious finding. Every fix from rounds 1 and 2 holds and added no error. The MINOR findings are: round 2 isn't recorded in the notes of the five rows it changed beyond notes (which-orders, devices, civility, jury brochure, sheriff); and the jury brochure row's new C.R.C.P. 338 lines leave out 338(b)'s duty to serve the demand on the other parties, while its notes still say the row "speaks only to a landlord's demand", which round 2 made untrue.

What I did:
- **Quotes.** I used my own script, not the drafter's or the earlier checkers'. Each quote is split on `[...]`, NFKC folded, curly quotes and dashes folded, whitespace collapsed. The sources were every file in `courts/alamosa/txt/` (`.ocr.txt` included), the Douglas copy of the statewide E-Filing for Non-Attorneys page, every `rules/lexis/` file cut at its first "Annotations"/"ANNOTATION" line, and C.R.S. 2026 titles 13, 18, 24 and 30 with page headers removed and every ANNOTATION block cut to the next section heading. **All 174 pieces were found in page, order, rule or statute text, and each piece's hits match the source its row cites** (for example the jury row's two 338 pieces only in `crcp-338.txt`, the sheriff row's three 13-40-112 pieces and its 30-1-106 piece only in titles 13 and 30). Three planted near misses ("before the appearance date" without "on or", "within 7 days" for 14, "serves the complaint" for "files the complaint") were all caught. I then applied this report's 9 edits to a scratch copy. Every "old" text occurs exactly once in its row and field, and all 175 pieces of the fixed rows are found the same way.
- **Round 2's fixes, re-read against the texts:**
  - Jury brochure: C.R.C.P. 338 read whole (rule text; (a)-(e)). The added rule line matches (b)'s first sentence and (c) in full, and the course's tenant-demand step matches (c) ("files and serves a notice of waiver ... within 14 days after service of the demand"). C.R.S. 13-71-144(1) read whole (both versions of (a) and (b), and (c)): $98 in county court until July 1, 2027 and $93 from then; (c)'s "Each party ... who does not affirmatively waive, in writing ... shall pay the jury fee" and the demanding, nonpaying party's waiver are stated rightly. 13-71-145 and 13-40-113.5(1)(a) unchanged and right. Round 2 asked for 113.5(1)(c)(II) to be checked: it bars "an e-filing fee, service fee, or any other fee associated with the filing of motions, answers, or documents that are filed by a defendant", so it can bear only on a tenant's jury fee; the row's landlord steps are unaffected. The VERIFIED `crt-co-arap-fed-jury-money-only` leaves that point to the courts, and the row's notes should say so (below). The one gap: 338(b) also says the demanding party "shall serve the demand on all other parties", and the course doesn't tell the landlord to.
  - Sheriff: 13-40-112 read whole ((1)-(4)). The two added quote pieces are verbatim from (1) and (2), and the course's victim-survivor and next-business-day mailing steps match them. The citation now names 112(1)-(3), as the VERIFIED Otero sheriff row does. 30-1-106(1) unchanged and right.
  - Which orders: "orders tagged for all six counties reach the other five counties' courts too" is plain words and matches the listing (every item tagged for the six counties).
  - Devices: 2024-02 read in full. The non-courtroom line now carries section 2's own exception ("except for authorized law enforcement officers and security personnel"), and the GoPro line section 4's.
  - Civility: the notes' new sentence matches the row's rule.
  - Round 1 is recorded in the notes of the nine rows it changed.
- **Rows read fresh.** Every order and page the rows quote was read in its saved text (OCR for 2003-06 and 2011-04, whose dates and hours lines I read in the OCR; rounds 1 and 2 compared them with the page images). Higher law read today in the official 2026 text with annotations cut: C.R.S. 13-40-110(1) (whole), 111(1), 112 (whole), 113.5 (whole), 13-71-144(1), 30-1-106(1); C.R.C.P. 338 (whole) and 411(a)-(b), rule text only. Checked in particular:
  - 2016-06's effective date is September 1, 2016 (paragraph on posting), as the row's `effective_date` has it.
  - 2013-03 paragraph 2 limits carrying to on-duty certified officers, and paragraph 6 has the sheriffs enforce it, as the row says.
  - 2017-02 paragraph 6 limits the disposal petition to "The district attorney, defense counsel, or attorney for submitting party", and paragraph 7 gives the 30-day notice.
  - 2020-03 (FED return dates on or after June 1, 2020) and 2020-09 ("FED related hearings") are the COVID orders the which-orders row names; 2021-01 "amends or supersedes" them.
  - The mediation row's restatement of 13-40-110(1)(a)(I)-(III) and (d) is complete for a landlord's filing; the slides' lines are verbatim and kept as education.
  - The clerk-filing row's "registering and opting in" is the statewide page's own ("You must register ...", "Remember to 'Opt-In' ...").
  - The self-help row's interpreter step matches the VERIFIED Otero and Montrose rows.
- **Pointer ids.** Every `crt-`, `co-` and `edu-` id in `rule`, `notes`, `citation` and `lease_row` exists, and every one outside the staging file is VERIFIED (machine-checked).
- **Conflicts.** Unchanged and still sized no wider than the texts: the prior-approval line and the brochure's in-person line against 13-40-113.5(1)(a), each limited to residential actions in county court, with the statute controlling; the fee-waiver e-filing bar against 113.5(1)(b) left to the courts with a course that works under either reading; the differences (hours; 2010-01 vs. 2024-02; small claims as "e-filed"; the coordinator's two first names) rightly not called conflicts. No lower layer switches off a higher one.
- **The clerk; plain words.** No row sends the landlord to the clerk for an answer or tells them to research the court (the closures row's call to the clerk is 2016-06's own rescheduling step; the remote row's approval is the page's own rule outside 113.5; the sheriff page's "can be researched" is quoted as the page's words). `rule` carries no process words beyond row ids.

---

## FINDINGS

### crt-co-12jd-which-orders-govern: MINOR (round 2 not recorded)

Round 2 changed `rule` ("later units"). The row is otherwise right.

In `notes`, replace:
> Round 1 (check-alamosa-2026-12-04-r1.md) applied 2026-12-04 by Claude Code.
with:
> Round 1 (check-alamosa-2026-12-04-r1.md) applied 2026-12-04 by Claude Code. Round 2 (check-alamosa-2026-12-04-r2.md) applied 2026-12-04 by Claude Code.

### crt-co-12jd-filing-efiling-hours: OK

2017-01, 2003-06 (OCR), 2011-04 (OCR; "Amended September 9, 2011"; public hours 8 to noon and 1 to 4, clerks to 5), 2021-01's counter line, both pages' 8-to-5 hours, C.R.C.P. 305.5(o) and 13-40-113.5(1)(b) match. Neither round changed this row's rule.

### crt-co-12jd-ao-2016-06-closures: OK

2016-06 read in full; the effective date, notice steps and rescheduling steps match. Round 1's backward-counting course is right under 306(a). Round 1 is recorded; round 2 changed only the notes.

### crt-co-12jd-devices: MINOR (round 2 not recorded)

Round 2's fix is verbatim from section 2 and right.

In `notes`, replace:
> Round 1 (check-alamosa-2026-12-04-r1.md) applied 2026-12-04 by Claude Code.
with:
> Round 1 (check-alamosa-2026-12-04-r1.md) applied 2026-12-04 by Claude Code. Round 2 (check-alamosa-2026-12-04-r2.md) applied 2026-12-04 by Claude Code.

### crt-co-12jd-ao-2020-01-civility: MINOR (round 2 not recorded)

Round 2 rewrote a notes sentence to match round 1's wording; it is accurate now.

In `notes`, replace:
> Round 1 (check-alamosa-2026-12-04-r1.md) applied 2026-12-04 by Claude Code.
with:
> Round 1 (check-alamosa-2026-12-04-r1.md) applied 2026-12-04 by Claude Code. Round 2 (check-alamosa-2026-12-04-r2.md) applied 2026-12-04 by Claude Code.

### crt-co-12jd-courthouse-conduct: OK

2013-03 (recital, paragraphs 1, 2, 5 and 6) and 2012-03 match. Neither round changed this row.

### crt-co-12jd-transcripts-recordings: OK

2005-06, 2003-09, 2011-02, the policy and C.R.C.P. 411(a)-(b) match; round 1's record-fee deposit is in 411(a) ("the deposit by the appellant of an estimated fee in advance for preparing the record") and 411(b). Round 1 is recorded; round 2 changed only the notes.

### crt-co-12jd-exhibits: OK

2017-02 (paragraphs 2 and 4-7, and the table) and 2015-02 match. Round 1 is recorded; round 2 changed only the notes.

### crt-co-12jd-jury-brochure: MINOR (338(b)'s service of the demand; notes out of date; round 2 not recorded)

- **C.R.C.P. 338(b)** reads in full: "A demand for trial by jury must be made on or before the appearance date. The demand may be made orally at the time of appearance or endorsed on the face of the complaint or answer. The demanding party shall pay the requisite jury fee at the time the demand is made and shall serve the demand on all other parties." Round 2 brought in the first sentence. The course tells the landlord when to demand and to pay, but not to serve the demand, and (c)'s 14 days for the other party run from that service.
- **Notes.** "the row speaks only to a landlord's demand" was true at drafting; since round 2 the row also gives the landlord's step when the tenant demands. The notes should also record that whether 13-40-113.5(1)(c)(II) reaches a tenant's jury fee is for the courts, as the VERIFIED Arapahoe row says; it doesn't touch the landlord's fee.

Replace:
> in county court the demand is made on or before the appearance date, and once a party demands a jury,
with:
> in county court the demand is made on or before the appearance date, with the fee paid at the same time, and the demanding party serves the demand on all other parties; once a party demands a jury,

Replace:
> or file JDF 205 first, and don't count on getting it back;
with:
> or file JDF 205 first, serve the demand on the tenant, and don't count on getting it back;

In `quote`, replace:
> A demand for trial by jury must be made on or before the appearance date. [...] When a party
with:
> A demand for trial by jury must be made on or before the appearance date. [...] The demanding party shall pay the requisite jury fee at the time the demand is made and shall serve the demand on all other parties. [...] When a party

In `notes`, replace:
> The brochure doesn't say whether a tenant in an eviction pays the jury fee; the row speaks only to a landlord's demand.
with:
> The brochure doesn't say whether a tenant in an eviction pays the jury fee; since round 2 the row states the landlord's own demand and, when the tenant demands, the landlord's fee or waiver (C.R.C.P. 338(c)). Whether C.R.S. 13-40-113.5(1)(c)(II), which bars fees for documents a defendant files in a residential eviction in county court, reaches a tenant's jury fee is for the courts (as in crt-co-arap-fed-jury-money-only); it bears only on the tenant's fee, not the landlord's.

In `notes`, replace:
> Drafted 2026-12-04; no independent check yet.
with:
> Drafted 2026-12-04; no independent check yet. Round 2 (check-alamosa-2026-12-04-r2.md) applied 2026-12-04 by Claude Code.

### crt-co-alamosa-clerk-filing: OK

The location, county and Judges and Staff pages, the statewide e-filing page's lines (Douglas copy) and 113.5(1)(b) match; the fee-waiver point is left to the courts with a course that works either way. Neither round changed this row.

### crt-co-alamosa-civil-return-dates: OK

The return line, both county judges and the site search match. 13-40-111(1), 112(3) and C.R.C.P. 312(a) (with its 304(e) exception) are stated in full; the 8-day window always holds a Wednesday. Neither round changed this row.

### crt-co-alamosa-remote: OK

The prior-approval and livestream lines, the four meeting codes and the dial-in number match the Virtual Courtrooms page. 113(4)(c), 113.5(1)(a) and (2) are stated in full, and the conflict is sized to residential county court actions. Neither round changed this row.

### crt-co-alamosa-self-help: OK

Both pages, both Mizell names, the Call4All line, the links and the slides' panel (a county judge, a private attorney and the Center for Restorative Programs, facilitated by Colorado Legal Services) match. Neither round changed this row.

### crt-co-alamosa-mediation-not-published: OK

13-40-110(1)(a)(I)-(III) and (d) read again; the row matches them. The slides' lines are verbatim and kept as education, and the course follows the court's papers. Round 1 is recorded; round 2 changed only the notes.

### crt-co-alamosa-sheriff-not-published: MINOR (round 2 not recorded)

Round 2's quote pieces and citation are right (see above).

In `notes`, replace:
> Round 1 (check-alamosa-2026-12-04-r1.md) applied 2026-12-04 by Claude Code.
with:
> Round 1 (check-alamosa-2026-12-04-r1.md) applied 2026-12-04 by Claude Code. Round 2 (check-alamosa-2026-12-04-r2.md) applied 2026-12-04 by Claude Code.

### crt-co-alamosa-sc-not-published: OK

507, 515(a), 511(b), 13-6-410 and the two orders' small claims lines match. Round 1 is recorded; round 2 changed only the notes.

---

## Spot-check: five high-stakes rows

1. `crt-co-12jd-jury-brochure` (after this report's fix): C.R.C.P. 338(a)-(c) (rule text); C.R.S. 13-71-144(1)(b) (both versions) and (1)(c); 13-40-113.5(1)(a) and (1)(c)(II); the brochure's fee and in-person lines.
2. `crt-co-alamosa-sheriff-not-published`: C.R.S. 13-40-112(1)-(4); 30-1-106(1); the Sheriff page's hours and "unincorporated" line.
3. `crt-co-alamosa-mediation-not-published`: C.R.S. 13-40-110(1)(a)(I)-(III), (b) and (d).
4. `crt-co-alamosa-remote`: C.R.S. 13-40-113.5(1)(a) and (2); 13-40-113(4)(c); the Virtual Courtrooms page's prior-approval line.
5. `crt-co-alamosa-civil-return-dates`: C.R.S. 13-40-111(1); 13-40-112(3); C.R.C.P. 312(a); the county page's Wednesday return line.
