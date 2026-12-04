# Independent check, round 2: Alamosa County Court, Small Claims Division, 12th JD

Staging file: `legal-tracker/research/staging/court-alamosa.csv` (16 rows, all NEEDS_REVIEW), with round 1's 24 edits applied. I checked it on 2026-12-04 from disk only. I fetched nothing and edited nothing but this report. I didn't draft the rows or run round 1. I read every row in full, including `quote`, `citation` and `notes`.

**Counts: 16 checked. OK 6, MINOR 10, SERIOUS 0** (19 edits).

No serious finding. Every round 1 fix holds and added no error. The MINOR findings are: round 1 isn't recorded in the notes of the 9 rows it changed; `crt-co-12jd-which-orders-govern` has a process word in `rule` ("later units"); `crt-co-12jd-devices` drops the order's own exception in the non-courtroom line, the same kind round 1 fixed in the GoPro line; `crt-co-12jd-ao-2020-01-civility`'s notes still describe the pre-round-1 wording; `crt-co-12jd-jury-brochure` quotes 13-71-144(1)(c)'s "Each party ... shall pay the jury fee" without stating it, and leaves out C.R.C.P. 338(b)-(c) (when to demand; what a landlord does when the tenant demands); `crt-co-alamosa-sheriff-not-published` now states 13-40-112(1)-(2) in its course but cites and quotes only 112(3).

What I did:
- **Quotes.** I used my own script, not the drafter's or round 1's. Each quote is split on `[...]`, NFKC folded, curly quotes and dashes folded, whitespace collapsed. The sources were every file in `courts/alamosa/txt/` (`.ocr.txt` included), the Douglas copy of the statewide E-Filing for Non-Attorneys page, every `rules/lexis/` file cut at its first "Annotations"/"ANNOTATION" line, and C.R.S. 2026 titles 13, 18, 24 and 30 with every ANNOTATION block cut (to the next section heading) and page headers removed. **All 170 pieces were found in page, order, rule or statute text, and each piece's hits match the source its row cites.** I then applied this report's 19 edits to a scratch copy. Every "old" text occurs exactly once in its row and field, and all 174 pieces of the fixed rows are found the same way.
- **Round 1's fixes, re-read against the texts:**
  - Mediation: C.R.S. 13-40-110(1) read whole ((a)(I)-(III), (b)-(f), (2), (3), (3.5), (4)). The fixed rule matches it: the benefits test; (II)(A)'s non-disclosure in answer to the landlord's written inquiry; (III)(A)-(B)'s 501(c)(3) and small-landlord exemptions; (d)'s dismissal without prejudice. It also matches `crt-co-mediation-affidavit` and `co-form-mandatory-mediation-odr` (both VERIFIED). The tenant's voluntary waiver ((1)(b)) isn't an affidavit ground, and it is carried by the pointed-to `co-form-mandatory-mediation-odr`. Leaving it out of this row makes the row stricter, not wrong.
  - Sheriff: 13-40-112 read whole. The added course matches (1) (personal service only after written or actual victim-survivor notice), (2) (posting only after diligent effort at personal service; the first-class mailing no later than the next business day after filing) and (3), and it matches the VERIFIED `crt-co-summons-service` and the Otero sheriff row. 30-1-106(1) is quoted rightly and supports offering the fee, not any amount. Only the citation and quote lag (below).
  - Closures: C.R.C.P. 306(a)(1)-(2) read (rule text). "Backward when measured before an event" makes a closure on the last day of a backward-counted period move the deadline earlier. The fix is right.
  - Devices: 2024-02 read in full. Both round 1 additions are verbatim.
  - Civility: 2020-01 read in full. Paragraph 4 says "cases governed by the Rules of Civil Procedure", and the fixed parenthetical is accurate.
  - Transcripts: C.R.C.P. 411(a)-(b) read. The record-fee deposit and its quote are verbatim.
  - Exhibits: 2017-02 paragraph 6 and its table read. The petition is limited to "district attorney, defense counsel, or attorney for submitting party". The fix is right.
  - Small claims: C.R.C.P. 511(b) read. "At least seven days" matches the VERIFIED `co-rule-511-b-small-claims-magistrate`.
  - Which orders: I counted the listing pages myself (10+10+10+10+10+10+3 = 63 items). No title names mediation, eviction or small claims. 2021-01 "amends or supersedes CJAO 2020-03, CJAO 2020-06, CJAO 2020-09" (read).
- **Orders and pages read in full** (text layer, or OCR where it's a scan): 2024-02, 2021-01 (counter hours and supersession), 2020-01, 2017-02, 2017-01, 2016-06, 2015-02, 2013-03, 2012-03, 2011-04 (OCR), 2011-02, 2010-01, 2005-06, 2003-09, 2003-06 (OCR). Also read: the Transcript Ordering Policy, the jury brochure, the clinic slides, and the county, self-help, Judges and Staff, Virtual Courtrooms and Sheriff pages.
- **Higher law read** (official 2026 C.R.S. on disk, annotations cut; rule text only for the C.R.C.P.): 13-40-110 (all), 111 (all), 112 (all), 113.5 (all), 13-71-144(1), 30-1-106 and 107. C.R.C.P. 306(a), 338 (all), 411(a)-(b) and 511.
- **Pointer ids.** Every `crt-`, `co-` and `edu-` id in `rule`, `notes`, `citation` and `lease_row` exists, and every one outside the staging file is VERIFIED (machine-checked). That includes `crt-co-arap-fed-jury-money-only`, which a fix below adds to notes.
- **Conflicts.** These are unchanged since round 1 and still sized no wider than the texts:
  - The prior-approval line and the brochure's in-person line conflict with 13-40-113.5(1)(a). Each conflict is limited to residential actions in county court (113.5(1)'s opening words, read), and the statute controls.
  - The fee-waiver e-filing bar against 113.5(1)(b) is left to the courts, with a course that works under either reading.
  - The differences (hours; 2010-01 vs. 2024-02; small claims as "e-filed"; the coordinator's two first names) are rightly not called conflicts.
  - No lower layer switches off a higher one.
- **The clerk; plain words.** No row sends the landlord to the clerk for an answer or tells them to research the court:
  - The closures row's "call the clerk ... or go to the window" is 2016-06's own rescheduling step.
  - The remote row's "get the court's approval" is the page's own rule outside 113.5.
  - The sheriff page's "can be researched" is quoted as the page's words.

  Apart from "later units" (below), `rule` carries no process words beyond row ids and the site-search sentences the VERIFIED rows also carry.

---

## FINDINGS

### crt-co-12jd-which-orders-govern: MINOR (a process word in `rule`; round 1 not recorded)

"the other five counties' courts are later units" is research language in landlord-facing text. The VERIFIED 16th, 7th and 6th JD rows say instead that orders tagged for all the counties reach their county courts. Round 1 changed this row (63 items; the COVID orders; 2020-07's statute), and the notes still end "no independent check yet".

Replace:
> the other five counties' courts are later units, and the district rows apply to them too.
with:
> orders tagged for all six counties reach the other five counties' courts too.

In `notes`, replace:
> Drafted 2026-12-04; no independent check yet.
with:
> Drafted 2026-12-04; no independent check yet. Round 1 (check-alamosa-2026-12-04-r1.md) applied 2026-12-04 by Claude Code.

### crt-co-12jd-filing-efiling-hours: OK

2017-01 read in full. Its scope, effective dates, paper-file line, counsel's duties, self-represented paper filing at no charge, and the $50.00 fee after notice all match. 305.5(o) matches. 2003-06 and 2011-04 match their OCR, which round 1 checked against the images. 2021-01's counter line and the pages' 8-to-5 hours match. 113.5(1)(b) is quoted in full. Round 1 didn't change this row.

### crt-co-12jd-ao-2016-06-closures: MINOR (round 1 not recorded)

2016-06 read in full and matches. Round 1's course line is right under 306(a)(1), and nothing else is wrong.

In `notes`, replace:
> Drafted 2026-12-04; no independent check yet.
with:
> Drafted 2026-12-04; no independent check yet. Round 1 (check-alamosa-2026-12-04-r1.md) applied 2026-12-04 by Claude Code.

### crt-co-12jd-devices: MINOR (the non-courtroom exception; round 1 not recorded)

Section 2 of 2024-02 says "except for authorized law enforcement officers and security personnel, no person shall" photograph, record or stream "unless specifically permitted to do so by judicial officer or security personnel". The rule drops the exception. The quote carries it. This is the same narrowing round 1 fixed in section 4's line.

Replace:
> but no photographs, recordings or live streaming without a judicial officer's or security's permission;
with:
> but no one other than authorized law enforcement officers and security personnel may take photographs, make recordings or live stream without a judicial officer's or security's permission;

In `notes`, replace:
> Drafted 2026-12-04; no independent check yet.
with:
> Drafted 2026-12-04; no independent check yet. Round 1 (check-alamosa-2026-12-04-r1.md) applied 2026-12-04 by Claude Code.

### crt-co-12jd-ao-2020-01-civility: MINOR (notes describe the old wording; round 1 not recorded)

Round 1 replaced "(a district court case)" with "(the order names C.R.C.P. 16, 37 and 121, district court rules)". The notes still say the row "confines that part to district court cases with an attorney", which it no longer does.

In `notes`, replace:
> weren't checked for a conferral duty in this row, so the row confines that part to district court cases with an attorney.
with:
> weren't checked for a conferral duty in this row; since round 1 the row names the rules as the order does and calls them district court rules, without saying the order reaches district court cases only.

In `notes`, replace:
> Drafted 2026-12-04; no independent check yet.
with:
> Drafted 2026-12-04; no independent check yet. Round 1 (check-alamosa-2026-12-04-r1.md) applied 2026-12-04 by Claude Code.

### crt-co-12jd-courthouse-conduct: OK

2013-03 (recital A; paragraphs 1, 2, 5 and 6) and 2012-03 read in full and match. Round 1 didn't change this row.

### crt-co-12jd-transcripts-recordings: MINOR (round 1 not recorded)

2005-06, 2003-09, 2011-02 and the policy (items 1-13) match. Round 1's 411(a)-(b) additions are verbatim and right.

In `notes`, replace:
> Drafted 2026-12-04; no independent check yet.
with:
> Drafted 2026-12-04; no independent check yet. Round 1 (check-alamosa-2026-12-04-r1.md) applied 2026-12-04 by Claude Code.

### crt-co-12jd-exhibits: MINOR (round 1 not recorded)

2017-02 (paragraphs 2 and 4-7, and the table) and 2015-02 match. Round 1's petition fix is right.

In `notes`, replace:
> Drafted 2026-12-04; no independent check yet.
with:
> Drafted 2026-12-04; no independent check yet. Round 1 (check-alamosa-2026-12-04-r1.md) applied 2026-12-04 by Claude Code.

### crt-co-12jd-jury-brochure: MINOR (each party's jury fee; C.R.C.P. 338(b)-(c))

The brochure, 13-71-144(1)(b) (both versions), 13-71-145 and 113.5(1)(a) are rightly quoted and stated. Two gaps:
- **13-71-144(1)(c).** The quote opens with "Each party to an action who does not affirmatively waive, in writing, the right to a trial by jury on all issues which are so triable shall pay the jury fee", but the rule states only the demanding party's fee and waiver.
- **C.R.C.P. 338** (read, rule text). In county court, (b) has the demand made "on or before the appearance date", and (c) has every other party pay the jury fee "unless such other party files and serves a notice of waiver of the right to trial by jury within 14 days after service of the demand". The course tells a landlord how to demand a jury but not when, and says nothing about a tenant's demand. The landlord is the party that must pay or waive.

The statewide `co-form-fees-county-civil-money` and the VERIFIED `crt-co-arap-fed-jury-money-only` already state 338(c) and the $93 fee from July 1, 2027. The course should give the $93 too, since the row's own rule does. Whether a jury is available on possession in an eviction stays with the statewide rows. The 338(c) step applies whenever a jury is demanded.

Replace:
> waives the jury for the demanding, nonpaying party (C.R.S. 13-71-144(1)(b), (c));
with:
> waives the jury for the demanding, nonpaying party, and each party that doesn't affirmatively waive a jury in writing pays the fee (C.R.S. 13-71-144(1)(b), (c)); in county court the demand is made on or before the appearance date, and once a party demands a jury, every other party also pays the jury fee unless it files and serves a notice of waiver within 14 days after service of the demand (C.R.C.P. 338(b)-(c));

Replace:
> pay $98 with the demand (or file JDF 205 first), and don't count on getting it back;
with:
> make the demand on or before the appearance date and pay $98 with it ($93 from July 1, 2027), or file JDF 205 first, and don't count on getting it back; if the tenant demands a jury, pay the jury fee or file and serve a written waiver of a jury within 14 days after the demand is served on you;

In `quote`, replace:
> such expenses shall be taxed as costs in the suit against the unsuccessful party.
with:
> such expenses shall be taxed as costs in the suit against the unsuccessful party. [...] A demand for trial by jury must be made on or before the appearance date. [...] When a party to an action has exercised the right to demand a trial by jury, every other party to such action shall also pay the requisite jury fee unless such other party files and serves a notice of waiver of the right to trial by jury within 14 days after service of the demand.

In `citation`, replace:
> C.R.S. 13-71-144(1)(b)-(c), 13-71-145, 13-40-113.5(1)(a)
with:
> C.R.S. 13-71-144(1)(b)-(c), 13-71-145, 13-40-113.5(1)(a); C.R.C.P. 338(b)-(c)

In `notes`, replace:
> Compare co-cjd-23-03-trials-in-person.
with:
> C.R.C.P. 338(b)-(c) read 2026-12-04 by the round 2 checker from the saved Lexis page (rules/lexis/crcp-338.txt), rule text only; whether there is a jury on possession in an eviction is for the courts (crt-co-arap-fed-jury-money-only). Compare co-cjd-23-03-trials-in-person.

### crt-co-alamosa-clerk-filing: OK

The location, county and Judges and Staff pages match. So do the statewide e-filing page's three lines (Douglas copy) and 113.5(1)(b). The fee-waiver point is left to the courts, with a course that works either way. Round 1 didn't change this row.

### crt-co-alamosa-civil-return-dates: OK

The return line, both county judges and the site search match. 13-40-111(1), 112(3) and C.R.C.P. 312(a) (with its 304(e) exception) are stated in full. The window holds: days 7 to 14 are 8 consecutive days, so every window has at least one Wednesday. Round 1 didn't change this row.

### crt-co-alamosa-remote: OK

The prior-approval and livestream lines, the four meeting codes and the dial-in number match the Virtual Courtrooms page. 113(4)(c), 113.5(1)(a) and (2) are stated in full, and the conflict is sized to residential county court actions. Round 1 didn't change this row.

### crt-co-alamosa-self-help: OK

Both pages, both Mizell names, the Call4All line, the links and the slides' panel match. Round 1 didn't change this row.

### crt-co-alamosa-mediation-not-published: MINOR (round 1 not recorded)

The fix holds (see "Round 1's fixes" above). The slides' lines are verbatim and kept as education, and the course stays within the court's papers. The notes do record that the round 1 checker read the statute, but not that round 1 changed the row.

In `notes`, replace:
> Drafted 2026-12-04; no independent check yet.
with:
> Drafted 2026-12-04; no independent check yet. Round 1 (check-alamosa-2026-12-04-r1.md) applied 2026-12-04 by Claude Code.

### crt-co-alamosa-sheriff-not-published: MINOR (citation and quote lag the course; round 1 not recorded)

Since round 1, the course states the next-business-day mailing and the victim-survivor rule in its own words (13-40-112(1)-(2)), but `citation` names only 112(3) and the quote carries only 112(3). The VERIFIED Otero sheriff row cites 13-40-112(1)-(3).

In `quote`, replace:
> Personal service or service by posting shall be made at least seven days before the day for appearance specified in such summons [...] No sheriff
with:
> If a defendant provides the plaintiff with written or actual notice that the defendant is a victim-survivor of unlawful sexual behavior, stalking, domestic violence, or domestic abuse, the plaintiff shall only perfect service through personal service to the defendant who provided the written or actual notice. [...] In addition, the plaintiff shall mail, no later than the next business day following the day on which the plaintiff files the complaint, a copy of the summons, or, in the event that an alias summons is issued, a copy of the alias summons, and a copy of the complaint to the defendant at the premises by postage prepaid, first-class mail. [...] Personal service or service by posting shall be made at least seven days before the day for appearance specified in such summons [...] No sheriff

In `citation`, replace:
> C.R.S. 13-40-112(3), 30-1-106(1)
with:
> C.R.S. 13-40-112(1)-(3), 30-1-106(1)

In `notes`, replace:
> Drafted 2026-12-04; no independent check yet.
with:
> Drafted 2026-12-04; no independent check yet. Round 1 (check-alamosa-2026-12-04-r1.md) applied 2026-12-04 by Claude Code.

### crt-co-alamosa-sc-not-published: MINOR (round 1 not recorded)

507, 515(a), 511(b), 13-6-410 and the two orders' small claims lines match. The "at least" fix is right.

In `notes`, replace:
> Drafted 2026-12-04; no independent check yet.
with:
> Drafted 2026-12-04; no independent check yet. Round 1 (check-alamosa-2026-12-04-r1.md) applied 2026-12-04 by Claude Code.

---

## For round 3

- Check the jury brochure row's new 338(b)-(c) lines against the rule text and against 113.5(1)(c)(II): that section bars fees for documents a defendant files in a residential eviction, which bears only on a tenant's fee, not the landlord's.
- Check the sheriff row's added 112(1)-(2) quote pieces.
- Record round 2 in the notes of every row it changes.
- At sync, the decision log's "Which orders govern Alamosa County" still says 62 items (round 1's log entry already corrects it to 63).
