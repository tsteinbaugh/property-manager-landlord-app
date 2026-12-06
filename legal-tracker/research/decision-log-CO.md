# Court research decision log: Colorado

A section per layer and per court. Rows are in `court-rules-CO.csv`; staging files from agents are merged there.

## Federal and statute layers (2026-12-01)

Rows: `staging/statutes-federal.csv` (66 rows: 12 federal, 54 state statute; all NEEDS_REVIEW, each quote checked verbatim by script against the saved text).

### What was read
- **Federal** (govinfo.gov U.S. Code, 2024 edition, saved in `~/court-corpus-build/CO/federal/` with URL, time and SHA-256 in `SOURCES.txt`): 15 U.S.C. 9058 (CARES Act § 4024); 50 U.S.C. 3911, 3931, 3951, 3958 (SCRA definitions, default-judgment affidavit, eviction stay, storage liens); 15 U.S.C. 1692a, 1692i (FDCPA definitions and debt-collector venue). 3932 and 3953 were saved but no rows drawn from them (3932 is the general stay, which 3931(f) points to; 3953 is mortgages). uscode.house.gov's `view.xhtml` granule URLs returned 404, so govinfo's link service was used.
- **Colorado** (official C.R.S. 2026 PDFs already in `~/local-corpus-build/CO/_state/statutes/`; title 13 SHA-256 4f8bd50b...e647eb, title 38 47c371d7...b69178b03, title 5 1d739626...5274a1, per its `MANIFEST.sha256`): title 13 article 40 in full (13-40-101 to -128; current numbering: notices 104/106/107/107.5/108, jurisdiction 109, complaint 110, PII 110.2 (from 2027-01-01), suppression 110.5, summons 111, service 112, answer 113, remote 113.5, delay 114, judgment and cure 115, dismissal 116, appeal 117/118/120/121, civil rules 119, writ 122, fees 123); county court 13-6-103/104/105; small claims 13-6-401 to -417; 13-1-124, -125, -127; 13-52-102; 13-54-102, -104; 13-54.5-101, -102, -105; 13-80-101, -102, -103.5, -108, -118; 5-12-102; 5-16-103; 38-12-101 to -106 (part 1, to see what "arising under part 1" covers), 38-12-1302, -1303, -1502. No statute had to be downloaded.
- Not read (other agent's layer): C.R.C.P. 4, 54(h)/354(h) revival, 98/398 venue, 103 garnishment, 301-411 county court rules, 501-521 small claims rules, JDF forms.

### The out-of-state venue finding (lesson 6)
What the statutes say, in order:
1. **Small claims venue is fixed by statute, at filing.** C.R.S. 13-6-411.5(1): a small claims case "shall be brought in the county in which any defendant at the time of filing of the claim resides, is regularly employed, is a student at an institution of higher education, or has an office for the transaction of business." Former tenants who live and work only in Florida when the claim is filed have no Colorado county under (1). That fits the magistrate ending the claim.
2. **The deposit exception.** 13-6-411.5(2): "actions arising under part 1 of article 12 of title 38, C.R.S., including, but not limited to, actions involving claims for the recovery of a security deposit or for damage to property arising from a landlord-tenant relationship, may be brought in the county in which the defendant's property that is the subject of the action is situated." Part 1 is the security deposit and late fee part (38-12-101 to -106). The exception turns on "the defendant's property": in a tenant's deposit suit the landlord is the defendant and the rental is the landlord's property, so the text fits that case. In a landlord's suit the defendant is the tenant, who doesn't own the rental. A claim for unpaid rent is not named and does not arise under part 1. This matches the magistrate's line ("a deposit dispute is an exception, a claim beyond the deposit is not"). Whether a landlord's claim for damage beyond the deposit can use (2) because of the "damage to property arising from a landlord-tenant relationship" words is **for the courts**; the "defendant's property" wording cuts against it.
3. **Waiver.** 13-6-411.5(3): a defendant who "appears and defends a small claims action on the merits at trial" waives the objection. So a venue defect is lost only if the tenants defend on the merits. (Worth asking Taylor whether his tenants appeared; see needs-taylor.)
4. **Venue is not jurisdiction.** The long-arm statute, 13-1-124(1)(c), submits any person, "whether or not a resident", to Colorado courts for a claim "arising from ... the ownership, use, or possession of any real property situated in this state". A tenant who lived in the Colorado rental used and possessed it, so by the text Colorado courts can reach the tenant for rent and damage claims after the move; 13-1-125(1) allows personal service outside Colorado "with the same force and effect as if the summons had been personally served within this state". Due process limits in a given case are for the courts. The long-arm statute does not pick a county or override the small claims venue rule.
5. **Other Colorado routes the text leaves open** (none settled here): (a) a county court civil case (up to $25,000, 13-6-104(1)), whose venue is set by Supreme Court rule (13-6-103), i.e. C.R.C.P. 398, which the court-rules agent should quote, especially what it says when no defendant lives in Colorado; (b) the money claim inside the eviction case itself: 13-40-115(2) has the court find rent and damages, but only "after personal service" (posting gives possession only, 13-40-115(1)), and in county court the total is capped at $25,000 (13-40-109, 13-6-104(2)); (c) a collection agency: the FDCPA lets a debt collector sue where the consumer "signed the contract sued upon" or resides (15 U.S.C. 1692i(a)(2)), but small claims bars assignees (13-6-407(1)). Suing in Florida under Florida law isn't researched here.
6. **Time limits for whatever route Taylor takes:** rent arrears six years (13-80-103.5(1)(b)); contract three years (13-80-101(1)(a)); tort two years (13-80-102(1)(a)). Which applies to damage beyond the deposit depends on how it's pleaded (for the courts; cautious course: two years from discovery). Tolling for absence (13-80-118) applies only while the person is "not subject to service of process", which long-arm service may defeat, so don't count on it.

The Legal Tracker rule this supports: before a small claims filing, compare the defendant's county of residence, work, school or business at the filing date with the court's county. If none is in Colorado, small claims is out for rent and damages (a deposit claim the tenant brings is different). Then show the county court and out-of-state service route as a "check with the court rules" step, not a recommendation, until C.R.C.P. 398 is read.

### Proposed targeted fixes to library rows (not edited)
1. **`edu-post-writ-possessions-co`**: (a) The 30-day writ delay is stated as applying to a tenant who "receives SSI or Social Security disability benefits". 13-40-122(1)(b) also covers Colorado Works cash assistance, and excepts a substantial-violation judgment and "a landlord with five or fewer single-family rental homes and no more than five total rental units". Fix: add Colorado Works and both exceptions, and the 48-hour bar on issuing the writ (1)(a). (b) "If you do not store it, the property must remain available for the tenant to reclaim from the public right-of-way" has no support in 13-40-122, and no such text is in titles 13 or 38 of the 2026 C.R.S. Fix: remove the sentence, or replace it with what the statute says (no duty to store, 13-40-122(3)). Local ordinances may say something about belongings on the curb; that's for local-law research.
2. **`edu-for-cause-eviction-co`**: the owner-residence exemption is stated without its limits. 38-12-1302(1)(b) covers only a single-family home (with or without an ADU), duplex or triplex that is "not a multifamily property of four or more dwelling units", and (1)(f) adds tenants not known to the landlord. Fix: add the single-family/duplex/triplex limit.
3. Checked against the statute and matching: `edu-mandatory-mediation-co`, `edu-cure-and-eviction-grounds-co` (the part compared), `edu-eviction-record-sealing-co`, `edu-entity-landlord-court-representation-co`, `edu-writ-pet-animal-duties-co`, `edu-cares-act-notice`, `edu-cares-act-notice-co`, `edu-scra-eviction-protections` (except the 2026 dollar figure, which wasn't re-read), `edu-debt-collectors-federal`. A small wording point in the entity row: in small claims an attorney may also appear "as permitted by supreme court rule" (13-6-407(2)(a)(II)), and if one does the other side may have counsel (13-6-407(4)). "Rather than by a lawyer" is a little too absolute, but this is optional.

### Notes for the merge
- `lease_row` is blank where no library row covers the topic (jurisdiction, venue, judgments, limitations, collection mechanics).
- 13-6-407(3) still cites the repealed Soldiers' and Sailors' Civil Relief Act; the SCRA rows govern.
- 13-40-110.2 takes effect 2027-01-01; its row carries that effective date.

## Statewide court rules and forms (2026-12-01)

[Court research] Layer 3, Colorado Judicial Branch site (coloradojudicial.gov) only. Staged rows: `staging/statewide-rules.csv` (65 rows, all NEEDS_REVIEW: 36 `statewide-rule`, 29 `statewide-form`). Topics: `topics-court-CO.csv` (29 topics).

**What was saved** (`~/court-corpus-build/CO/`, each file's URL, UTC time and SHA-256 in that folder's `SOURCES.txt`; one request at a time, 6 s apart; no 429/503, no blocks, no CAPTCHA):
- `rules/`: the adopted rule-change listing (29 pages, `rule-changes-adopted-p0..p28.html`, 1997-2026) and the orders that touch the county court and small claims rules: 2025(26) new Rule 303.1 (FED commencement, eff. 2026-03-16); 2025(22) Rules 343(i), 411; 2025(03), 2025(01), 2024(21) Rules 304(b)(2), 311; 2024(09) Rules 312, 312.5(e), 316.5; 2024(05) Rule 343; 2022-12 Rule 355 and Form 1A; 2022-02 Rules 304(k), 312, 404; 2021-21 Rules 304, 312.5(a)-(d), 316.5; 2020-33 Form 1A; 2020-01 Rule 509(b)(1); 2019-06 Rules 80/380; 2017-04 Rule 365; 2011-08 Rule 516; 2010-06 Rules 307, 354(h); 2008-17 Rule 503(a); 2007-14 Chapter 25; 2007-02 Rule 520; 2001(16) small claims Rules 501-521 (redline). Also `policies-fees-misc.html`.
- `rules/cjd/`: CJDs 13-01, 11-01 (eff. 2026-01-01), 06-01, 06-03 (English), 98-01 (Mar. 2026 table), 05-01 (eff. 2026-11-09), 04-07, 23-03, 85-22 (Jan. 2026), 08-05, 95-02.
- `forms/`: residential-evictions page, housing and small claims list pages, list of fees, small claims Opening a Case / Getting Sued / appeal pages, collecting a judgment, mandatory pre-eviction mediation page; form pages and PDFs for JDF 98, 99 A, 99 B, 99 C, 100, 101, 102, 103, 105, 106 A, 107 A, 107 B, 108, 109, 205, 206, 248, 250. Rows drafted so far from 98, 99 A, 100, 101, 102, 107 A, 109, 248, 250; the rest are saved for the next pass.

**What couldn't be reached from this site:** the compiled Colorado Rules of Civil Procedure. The Judicial Branch publishes rule-change orders only; its "Policies, Fees and Miscellaneous" page links the free LexisNexis site (`lexisnexis.com/hottopics/colorado/`) for compiled law and rules. Not fetched (Lexis is a known shell block; logged in `needs-taylor.md`). So: Rule 398 (county court venue) has no order on the site at all in 1997-2026; Rules 304(c)-(j), 305.5 (county court e-filing), 306, 338, 379, 383, 403, 411(a) and the current text of 501-521 are only partly visible through old orders. Every row citing a pre-2020 order says to confirm the compiled text on Lexis before VERIFIED.

**How the 2001 and 2008 redlines were read:** the 2001(16) and 2008(17) orders are redlines with no clean copy, and text extraction runs struck words into the text. Each quoted page was rendered and checked by eye; struck words are left out of quotes at `[...]`. Rule 503(a) (2008): "landlord/tenant relationship" is struck and "security deposit dispute" added, so only a security deposit dispute (or a restrictive covenant case) may be filed in the property's county. A rent or damages claim goes where a defendant lives, works, has an office or studies. That is Taylor's lesson 6.

**Which forms are mandatory, and how we know:**
- FED: C.R.C.P. 304(b)(2) (Rule Change 2025(03)) names the papers to serve at least 7 days before the return date: completed JDF 102 and JDF 101, blank JDF 103 and blank JDF 108. In the same sentence it says the court "shall accept" other forms meeting 13-40-110, 13-40-111 and other statutes. So the JDF set is the default packet, not a content mandate: what is mandatory is the statutory content and the four papers. JDF 102 is CRCCP Form 1A (the form appended to the rules) combined with the former JDF 186 SC.
- Notices (JDF 99 A/B/C): the guide and the residential-evictions page say to "use" them, but no rule found makes them mandatory. Their content is statutory (statutes layer).
- Small claims: Rule 506(a) (2001 order, checked on the rendered page) has claims and responses filed "in the manner and form prescribed by Forms appended to these rules". The 2001 order struck the form number, but the 2008 order lists JDF 250 as the amended appended form, so the appended JDF 250 is the required small claims form (confirm the current 506 on Lexis).
- CJD 13-01 defines "approved forms" (SCAO forms on the website, forms in the rules, local forms) but makes none mandatory, and warns that a judge may require a change or a different form.

**Conflicts between layers (plan item 5):**
- JDF 248 (Guide to Small Claims, R: Dec. 14, 2023) says to file "where the Defendant lives, works, or where the property is located", which is wider than Rule 503(a). The rule controls (row `co-form-jdf248-venue-conflict`).
- The residential-evictions page still says a tenant ordered out is "usually given 48 hours". JDF 109 and 13-40-122(1) give 10 days, or 30 for qualifying tenants. The form and the statute control.
- Rule 316.5(a) (2024) names JDF 185 SC for document requests, while Rule 304(b)(2) (2025) names JDF 108. Check the compiled rule.
- The ODR mediation page leaves out "in response to a written inquiry from the complainant", which JDF 101's statutory text includes.
- CJD 23-03 (2023) makes trials presumptively in person. For residential FED, Rule 343(i) (2025) defers to 13-40-113.5. The statute controls.

**Lease-library rows:** pointers only; nothing in the lease library was rewritten. No full comparison against the lease rows was done tonight. The staged rows that point to edu-eviction-record-sealing-co, edu-mandatory-mediation-co, edu-eviction-hardship-stay-co and edu-writ-pet-animal-duties-co found nothing that plainly contradicts those rows' titles; reading their body text against these sources is a review step.

**Not done tonight:** rows from JDF 103, 105, 106 A, 107 B, 108, 205, 206, 99 B, 99 C (saved); the small claims appeal and collecting-a-judgment pages (saved); JDF 251, 252, 256 and the mediation certificate (not fetched); CJD 05-01 has no eviction-specific text (suppression is statutory); the translated CJD 06-03 copies (not fetched).

## Statute rows: round 1 fixes (2026-12-01)

[Court research] Findings: `check-statutes-2026-12-01-r1.md` (24 rows). Each cited section was re-read in the 2026 C.R.S. text (`~/local-corpus-build/CO/_state/statutes/`) or the saved U.S. Code pages (`~/court-corpus-build/CO/federal/`) before the row was changed. Every new or changed quote was compared to the source text by script (each `[...]` fragment, whitespace and page headers normalized): all match. All rows stay NEEDS_REVIEW. `staging/statutes-federal.csv` now has 67 rows (one added).

### Garate (finding 1)
Read the opinion itself from the Judicial Branch site: the site search for "Garate" led to the case page (`/node/1195`, case 23SA34) and its PDF (`/sites/default/files/2024-01/23SA34.pdf`). Saved in `~/court-corpus-build/CO/opinions/` with URL, UTC time and SHA-256 in `SOURCES.txt` (with the opinions index page and the case page). One request at a time, 6 seconds apart; no block. The site's "past opinions" link goes to research.coloradojudicial.gov, a vLex app; it was not used.

What the court held (Arvada Vill. Gardens, LP v. Garate, 2023 CO 24, en banc, May 15, 2023, original proceeding from Jefferson County Court): 15 U.S.C. 9058(c) did not expire with the moratorium in 9058(b): "although the Moratorium Provision expired, the Notice Provision did not" (¶ 13). If (c) is in effect, "it controls over Colorado's ten-day-notice requirement" by conflict preemption (¶ 10). Conclusion: "A landlord of a property covered by the CARES Act must give thirty days' notice before filing for FED in Colorado. Because Landlord did not do so, the action is dismissed." (¶ 17). The facts were a ten-day pay-or-surrender demand and a filing 23 days later (¶ 3), on a property the opinion calls covered because the tenant's Section 8 voucher paid rent (¶ 2). The opinion does not discuss grounds other than nonpayment, so the row leaves that question to the courts with the cautious course (30 days before filing on any ground on a covered property). The annotation's summary matches the opinion.

### Rows changed
1. `crt-co-cares-30-day-notice`: rule gains the Colorado holding; citation adds 2023 CO 24, ¶¶ 10, 13, 17; notes replace "whether (c) still applies ... is for the courts" with the quoted holding and pin cites, keep "other grounds" as for the courts, and tell the Legal Tracker not to file until 30 days after the notice on a covered property.
2. `crt-co-victim-survivor-defense`: rule adds the tenant's seven days to accept or propose a plan (failing waives the defense), the court's duty to vacate a judgment on an accepted plan, and no judgment while an agreed plan is in place except after a (4)(e)(I)(B) default; quote extended (contiguous text); notes add the default steps and (4)(c) (no waiver in a lease).
3. `crt-co-fdcpa-collector-venue`: notes rewritten. 1692i only narrows where a collector may sue (1692i(b)); Colorado's own venue and jurisdiction rules still apply; an assignee can't use small claims (13-6-407(1)); the signing place is permitted, not guaranteed.
4. `crt-co-substantial-violation-notice`: rule now says "endangers a person, or willfully and substantially endangers property", and adds the landlord's burden (preponderance), the guest-or-invitee defense and the victim-survivor bar (with possession still available against the person responsible); quote adds (3)(a)-(b) and (5)(a), (b)(II), (c)(I); citation 13-40-107.5(3), (4), (5); notes list (3)(c) and (5)(b)(I)'s deletion.
5. `crt-co-answer-defenses`: rule adds (1)(b) (a victim-survivor's motion: relief from judgment, vacating any judgment or writ, at least seven days to answer) and the "no delay prejudicial to the defendant" condition in (2); quote is now (1) to (3) without gaps.
6. `crt-co-judgment-interest`: rule adds 5-12-106 (appealed money judgment affirmed, or modified or reversed with a money judgment entered: interest from the first trial court judgment, compounded annually, at the secretary of state's January 1 rate, two points above the discount rate, rounded, never below eight percent; personal injury excepted); quote and citation add 5-12-106(1)-(3); "not read" removed from the notes.
7. `crt-co-small-claims-representation`: the assignee bar now keeps its exception (court-appointed personal representative, conservator or guardian); the nonprofit-corporation clause added; quote adds (1) and the nonprofit words.
8. `crt-co-notice-terminate-periods`: the pointer to `crt-co-no-fault-notice` now resolves (new row below); also points to `crt-co-for-cause-required`.
9. `crt-co-record-suppression`: the outside-attorney access sentence now carries its limits ((5)(c), (d)); the victim-survivor sentence now carries the documentation and safety-risk conditions and the pre-August 6, 2025 records ((3)(b)); the AG access is limited to investigating state law it enforces ((6)); quote extended.
10. `crt-co-scra-military-service-defined`: effective_date 2023-12-22 (Pub. L. 118-31 inserted "Space Force" in (2)); notes list the 2003 enactment and 2004 amendment.
11. `crt-co-fdcpa-landlord-own-debt`: rule rewritten. Exclusion (F) is for collecting debts owed to another, to the extent originated by the collector or not in default when obtained; the landlord conclusion now rests on the "owed or due another" and "principal purpose" words; quote adds (F)'s opening and (i)-(ii).
12. `crt-co-county-court-venue-by-rule`: notes' parenthetical now "any county court civil case filed outside the small claims division" (up to $25,000; small claims is concurrent), and 13-6-303 (venue within a county sitting at more than one place is fixed by court rule) added.
13. `crt-co-fed-court-jurisdiction`: notes give both readings of the certification sentence and add 13-6-104(2)'s monthly-rental-value limit on county court jurisdiction.
14. `crt-co-summons-timing`: lease_row changed from `edu-eviction-record-sealing-co` to `edu-eviction-service-party-co`, which covers serving the summons at least seven days before the appearance (related; no library row covers summons timing). The finding suggested `edu-mandatory-mediation-co` or blank; the service row is closer.
15. `crt-co-small-claims-venue`: lease_row blanked; notes record the possible education gap for lesson 6.
16. `crt-co-small-claims-filing-cap`: notes add the (2) exception (state-supported colleges collecting loans or other obligations, thirty a month statewide); no landlord exception.
17. `crt-co-cares-covered-property`: rule adds that the 1-4 family loan must be secured by a first or subordinate lien on the property; quote adds (a)(4)(A).
18. `crt-co-scra-eviction-court-order`, `crt-co-scra-storage-lien`: effective_date 2010-10-13 (Pub. L. 111-275 amended (c), which each row cites, generally); notes say so.
19. `crt-co-scra-default-affidavit`: effective_date 2008-01-28 (Pub. L. 110-181 inserted the child custody words in (a), which the quote includes).
20. `crt-co-for-cause-required`: notes' list of no-fault grounds adds history of late rent (38-12-1303(3)(f)) and points to the new row.
21. Optional notes from the OK list: `crt-co-cares-adopted-state` (effective date confirmed from the C.R.S. source note; the Garate holding referenced), `crt-co-long-arm-real-property` and `crt-co-service-outside-state` (lease_row is related only: the library row applies the same sections to an out-of-state landlord).

### Row added
- `crt-co-no-fault-notice` (notice-no-fault, state-statute, C.R.S. 38-12-1303(3), (5), lease_row `edu-for-cause-eviction-co`): the six no-fault grounds, the 90-day notice (45 days for a move-in by a landlord on active military duty or a spouse), filing only after service and the tenant's failure to vacate, the notice's legal and factual basis, and what counts as a late payment for (3)(f). Notes give the per-ground conditions and 38-12-1305, -1306. Drafted after the check, so round 2 should read it.

### Findings rejected (in part)
- Item 20, for `crt-co-scra-military-defendant`, `crt-co-scra-false-affidavit` and `crt-co-scra-reopen-default`: effective_date kept at 2003-12-19. The 2008 amendment (Pub. L. 110-181 § 584(a)) only inserted ", including any child custody proceeding," in subsection (a) (the U.S. Code's amendment note); these rows cite (b)(2), (b)(3), (c), (d) and (g), whose text dates from 2003. A note on each row says so. The convention used: effective_date is the date the current text of the cited subsections took effect.
- Item 14: took a different lease_row than proposed (above).
- No other finding rejected.

### Proposed targeted fixes to library rows (not edited)
1. **`edu-cares-act-notice-co`**: the body says "Colorado court decisions are not covered here", but the Colorado Supreme Court has decided that the federal notice is still in effect. Fix: replace that sentence with "The Colorado Supreme Court has held that the federal 30-day notice did not end with the 2020 moratorium, and that a landlord of a covered property must give 30 days' notice before filing an eviction in Colorado; a case filed 23 days after a ten-day demand was dismissed (Arvada Village Gardens, LP v. Garate, 2023 CO 24)." In the first bullet, after "does not help you in Colorado", add "(Colorado's Supreme Court has held that it still applies to covered properties)". In the cautious-course paragraph, add "and do not file until those 30 days have passed". Change "The duty covers nonpayment evictions only" to "The Colorado statute covers nonpayment evictions only; on a covered property, whether the federal notice also reaches other evictions is for the courts, so give it before any eviction there." Notes: add the case, ¶¶ 10, 13, 17, read from coloradojudicial.gov 2026-12-01.
2. **`edu-cares-act-notice`** (federal row, every state): "Courts disagree about whether it still applies" stays true nationally, but in Colorado the companion row now carries the holding; no change needed beyond fix 1 (the CO segment of its notes could mention 2023 CO 24).

## Forms: remaining JDF rows (2026-12-01)

[Court research] Layer 3, forms only. Rows: `staging/forms.csv` (22 rows, all `statewide-form`, NEEDS_REVIEW, ids `crt-co-form-*`). Every quote segment was checked by script against the PDF's text layer (whitespace and checkbox glyphs ignored; the stored quote is the PDF's own wording and punctuation), and the two places where the text layer was unclear were read on the rendered page (JDF 99 B p. 2 service section; JDF 252A p. 1, where "immediately" and "within 14 days" are alternative checkboxes). The statute comparisons were read in the C.R.S. 2026 text in `~/local-corpus-build/CO/_state/statutes/`; small claims rules in the 2001(16) and 2007(02) orders in `~/court-corpus-build/CO/rules/`. Nothing in `statewide-rules.csv` was edited; rows already drafted there (JDF 98, 99 A, 100, 101, 102, 107 A, 109, 248, 250) weren't repeated.

**Forms and rows:** JDF 99 B (4: nonrenewal periods, substantial and repeat violations, service shared with 99 C, required statements shared with 99 C), 99 C (3: grounds and proof, move-out date, who is exempt), 103 (3: defenses, mediation defense, filing and service), 105 (1), 106 A (2: terms, suppression), 107 B (2: judgment order, interrogatories), 108 (1), 205 (1), 206 (1), 1337 (1), 251 (1), 252A/252B (1), 256 (1).

**Fetched tonight** (coloradojudicial.gov, one request at a time, 6-7 s apart, no 429/503, no blocks; saved to `~/court-corpus-build/CO/forms/` with URL, UTC time and SHA-256 in `SOURCES.txt`): the Certificate of Mediation Compliance page and JDF 1337 (R: Aug. 25, 2026); JDF 251 Notice of Removal (R3/18), JDF 252A (R3/18), JDF 252B (2024-04 upload, R3/18 footer), JDF 256 Notice of Representation by Attorney (1/18). JDF 251, 252A and 256 aren't on the current small claims forms list page; they were found with the site's own public search (`/search?search_api_fulltext=...`, three searches) as 2023-07 uploads. The self-help forms index's filter posts to an `/admin/` path, so it wasn't used.

**Which are mandatory:**
- JDF 99 B and 99 C carry the header "JDF forms are an optional resource"; no rule requires them. Their content is statutory (13-40-106, -107, -107.5, 38-12-1303).
- JDF 103 and 108 (blank copies the landlord serves), 105, 106 A, 107 B: Rule 304(b)(2) names 101, 102, 103 and 108 but says the court "shall accept" other forms meeting the statutes, so all are optional in form.
- JDF 205/206: optional; CJD 98-01 governs. JDF 1337: optional and not eviction-specific; the eviction's mediation statement is the complaint affidavit (13-40-110(1)(a)).
- JDF 251, 252A/B, 256: the small claims appendix (forms JDF 249 through 260, Rule Change 2001(16)) makes them the rule forms, so treated as required in small claims. Two caveats in the rows: Rule 508(c)(2) asks for removal "in the answer" without naming a form (and in 2001 JDF-251 was the attorney-transfer form), and the collecting-a-judgment page also offers Form 7A for small claims interrogatories. Confirm the current appendix on Lexis.

**Where a form and a statute or rule differ (the statute or rule controls; each is in the row):**
1. JDF 99 B says one personal-service attempt is enough before posting a substantial-violation notice. 13-40-108(1) allows posting only after attempts "at least once on two separate days", with no exception (a substantial-violation notice is under 13-40-104(1)(d.5)). Cautious course: two attempts for every notice. This one matters most for the Legal Tracker's notice steps.
2. JDF 99 B and 99 C leave out the victim-survivor service rule (13-40-108(2): three attempts, then posting plus certified mail or courier). JDF 99 A has it.
3. JDF 99 B's exemption list leaves out 38-12-1302(1)(f) and the "not a multifamily property of four or more" limit; JDF 99 C leaves out the four-unit limit. JDF 99 B measures the 12 months "at the time of move out", which the statute doesn't say (for the courts; the form's reading is the cautious one).
4. JDF 99 C leaves out conditions 38-12-1303(3) places on the landlord: move-in within three months and no relisting for 90 days (landlord use), the property types for the sale ground, no repairs ground for habitability or retaliatory repairs, the cure-period payment exclusion for late payments, and conversion to nonresidential use. It applies "after the rental agreement term ends" to every ground, while (3)(e) has no end-of-term words (the form is the cautious course).
5. JDF 99 B's substantial-violation boxes are narrower than 13-40-107.5(3) ("endangers the person ..."), and JDF 103's are worded differently ("purposefully", "or could result").
6. JDF 103 citation slips: cure periods cited to 13-40-106 (they're in 13-40-104(1)(d), (e)); the mediation defense to "13-40-110(d)" (it's (1)(d)); the CARES 30 days to 9058(a)(2) (the notice rule is (c)). JDF 103 frames the mediation disclosure as the tenant's own written notice; 13-40-110(1)(a)(II)(A) speaks of a disclosure "in response to a written inquiry from the complainant". Cautious course: the landlord asks in writing and keeps the record.
7. JDF 105 says the remote/in-person change "must" be filed 48 hours ahead or the court can reject it; 13-40-113.5(1)(a) has the party contact the court, with a late change at the court's discretion.
8. JDF 108's order line applies 96 hours to all requested documents; the statute's 96 hours (38-12-507(2)(d)(I)) is for habitability documents when that defense is raised. Cautious course: deliver everything ordered 96 hours before trial.
9. JDF 106 A's list of who may see a suppressed record is shorter than 13-40-110.5(1), (5), (6), and a victim-survivor's own suppression motion (110.5(3)(b)) isn't mentioned.
10. JDF 205 leaves out 13-16-103(1): a fee-waived party who wins gets judgment for the waived costs.

**Revision dates differ from file paths** (noted in rows): JDF 105 (R: Jan. 2, 2023; 2025-02 path), 106 A (R: Jan. 11, 2024; 2024-05), 107 B (R: Feb. 9, 2024; 2024-09), 205 (R: Apr. 2, 2024; 2026-11).

**Lease-library rows:** pointers only, nothing rewritten. The 99 B/99 C exemption gaps match the fix already proposed for `edu-for-cause-eviction-co` in the statutes section above; no new fix proposed.

**Not done:** C.R.C.P. 69/369 (interrogatories), 508 and 520 compiled text (Lexis, already in `needs-taylor.md`); the "Motion for Entry of Judgment upon Stipulation" and "Order re Stipulated Agreement" form pages, the JDF 104 Unlivable Conditions Affidavit, JDF 254 and the Spanish copies (not fetched).

## Statute rows: round 2 fixes (2026-12-01)

Applied the ten minor findings in `check-statutes-2026-12-01-r2.md` to `staging/statutes-federal.csv`. Each cited section was re-read first (2026 C.R.S. titles 5, 13 and 38; the saved U.S. Code pages for 15 U.S.C. 1692a and 1692i; the Garate PDF). None rejected; two were reworded against the text, as noted. Field-by-field diff: only these 10 rows and the fields named changed; header, order and line endings unchanged.

1. `crt-co-cares-30-day-notice` (rule): "a case filed sooner is dismissed" now "the court dismissed a case filed 23 days after a ten-day demand" (Garate ¶¶ 3, 17; the jurisdiction argument at ¶ 4 was not decided).
2. `crt-co-fdcpa-collector-venue` (rule): split by kind of action, not kind of debt (1692i(a)(1)-(2)).
3. `crt-co-substantial-violation-notice` (rule, notes): the carve-back is against "a tenant or lessee of the premises who is responsible" (13-40-107.5(5)(c)(II)).
4. `crt-co-judgment-interest` (rule, quote, citation, notes): before-judgment sentence rewritten to separate (1)(a) and (1)(b) and keep the 13-21-101 exception. Reworded from the check's fix: the "to payment or judgment, whichever comes first" endpoint is tied to (1) only, since (2) has none; (2) is stated in its own sentence. (1) and (2) added to the quote verbatim; citation now 5-12-102(1), (2), (4). 13-21-101(1) read for its subject (personal injury tort damages).
5. `crt-co-small-claims-representation` (rule, citation): attorney sentence narrowed to (2)(a)(II)'s list, a (3) appointment, or supreme court rule; whether an attorney-member may appear for an LLC is for the courts. Citation adds (3).
6. `crt-co-record-suppression` (rule): the victim-survivor must file a motion or petition (13-40-110.5(3)(b)).
7. `crt-co-fdcpa-landlord-own-debt` (effective_date, notes): 1986-07-09 (Pub. L. 99-361 is the current text of (6)); note added. `crt-co-fdcpa-collector-venue` stays 1978-03-20.
8. `crt-co-no-fault-notice` (notes): (3)(c)(III) disability extension added; (3)(b)(I)(E) return offer stated in full; cross-reference to 13-40-106 and 13-40-108 (both name 38-12-1303) added; "not yet independently checked" now "checked at round 2". The check's "mediation statement" description of 13-40-106 was not used; the note says "what it must say, its language and signature".
9. `crt-co-trial-setting` (rule, citation): (4)(a.5) added, stated as a tenant who raises the 13-40-104(4)(a) defense (the text's trigger is asserting the defense); citation now 13-40-113(4)(a), (a.5), (b).
10. `crt-co-fed-appeal-stay-rent-deposit` (rule, notes): the notes' 13-40-117(3) quote runs to "13-40-118, 13-40-120, and 13-40-123"; the rule names both findings.

**Rows edited (for round 3):** crt-co-cares-30-day-notice, crt-co-fdcpa-collector-venue, crt-co-substantial-violation-notice, crt-co-judgment-interest, crt-co-small-claims-representation, crt-co-record-suppression, crt-co-fdcpa-landlord-own-debt, crt-co-no-fault-notice, crt-co-trial-setting, crt-co-fed-appeal-stay-rent-deposit. All stay NEEDS_REVIEW; no lease_row changed. The check's optional notes (victim-survivor documentation, SCRA (4) and 3958(c) quote) were not applied. `check-court-research.py`: OK.

## Statewide rows: round 1 fixes (2026-12-01)

Findings: `check-statewide-2026-12-01-r1.md` (27 to fix, 11 note suggestions, one new row suggested). Each source was read again before each change: the rule-change orders (clean halves where the order has one; page images rendered at 150 dpi and viewed for 2001(16) pp. 3, 6, 7, 9, 12, 13 and 2008(17) p. 1), the CJDs, the JDF forms and Judicial Branch pages saved in `~/court-corpus-build/CO/`, and the 2026 C.R.S. (13-6-407, 13-6-411.5, 13-32-101, 13-40-106, -109, -110, -112, -115, -122; 5-12-102, 5-12-106). Nothing was fetched. Every row stays NEEDS_REVIEW.

### Small claims venue (G3)
C.R.S. 13-6-411.5 was read whole. (1): the county where any defendant, at filing, resides, is regularly employed, is a student at an institution of higher education, or has an office for the transaction of business. (2): actions to enforce restrictive covenants and actions arising under part 1 of article 12 of title 38, "including, but not limited to, actions involving claims for the recovery of a security deposit or for damage to property arising from a landlord-tenant relationship, may be brought in the county in which the defendant's property that is the subject of the action is situated." (3): a defendant who appears and defends on the merits at trial waives any objection. The statute sits above Rule 503(a), whose 2008 text says "arising from a security deposit dispute". The rows now say: a rent claim falls under (1); the statute's (2) is broader than the rule; whether a landlord's own property-damage claim can use (2), given the words "defendant's property", is for the courts, and the cautious course is to file where a defendant lives, works, studies or has a business office. The same applies to property managers: 13-6-407(2)(b) gives the representation right only in actions under part 1 of article 12 of title 38, narrower than Rule 509(b)(3).

### Changes
1. `co-rule-303-1-fed-summons-issue`: rule now keeps "only after the case has been docketed" and "all process is issued by the clerk unless the rules provide otherwise", each as its own sentence. lease_row blanked (the service row isn't about issuing the summons).
2. `co-rule-304-b2-fed-papers-served`: notes add 13-40-110(1)(a) (standard form) and (1)(f) (the court "shall accept" a different form that meets the section), and the "optional resource" header, which is on JDF 99 A, B and C but not on the saved JDF 101 or 102. lease_row kept (see rejections).
3. `co-rule-312-5-e-tender-full-payment`: rule uses the rule's own words ("any rent that remains due under the rental agreement") and a separate sentence for the broader statute (repayment-plan rent, 13-40-115(4), amended by HB 25-1168; non-waivable, (5)); mesh note quotes it. lease_row changed to `edu-cure-until-judgment-co`, which states this right (better than the checker's "acceptable, or blank").
4. `co-rule-316-5-a-request-documents`: notes explain JDF 108 is the renumbered JDF 185 SC (2024(21) redline "JDF 185 SC08", clean "JDF 108"; the JDF 108 page title).
5. `co-rule-316-5-c-discovery-at-pretrial`: rule and quote now carry the discovery order's terms (C.R.C.P. 30-36 fill gaps), no protective orders after the conference, and compliance disputes resolved at trial with sanctions (2024(09) clean half).
6. `co-rule-411-d-appeal-briefs`: rule adds the extension of time, oral argument, "unknown and undiscoverable" new evidence that "might affect the outcome", and the 25-page exclusions and self-represented handwritten briefs; quote is now continuous through (2); citation 411(d)(1)-(2).
7. `co-rule-355-a-default-venue-check`: notes say Rule 398 has no order "found by title" (G2).
8. `co-rule-355-b-fed-default-possession`: lease_row blanked; the record-suppression link is kept in notes as related only.
9. `co-rule-503-a-small-claims-venue` (serious): quote now continuous ("arising from a security deposit dispute", no "[...]"); rule rewritten for G3, exceptions each in their own sentence; citation adds 13-6-411.5(1)-(2); notes quote both texts, drop "Matches Taylor's lesson 6 exactly" for "Relevant to lesson 6", and qualify "no later order".
10. `co-rule-520-b-small-claims-attorneys`: rule adds the Rule 520(a) exceptions (13-6-407, Rule 509(b)(2): an attorney pro se or as the entity's own officer, employee, general partner or member; a court-appointed attorney for a servicemember, 13-6-407(3); the other party's right to counsel then, 13-6-407(4)); quote adds 520(a) (2001 p. 13 image, struck "(C)" left out); citation adds 520(a) and 13-6-407(2)-(4); notes add JDF 250's attorney-plaintiff exception.
11. `co-cjd-13-01-approved-forms`: notes add G4 (FED forms default, small claims forms required by Rule 506(a)).
12. `co-cjd-13-01-self-help-limits`: the "[...]" at the page break removed; quote adds (b)(5) and the not-confidential sentence; rule adds (a)(24)'s "without advising whether ... applicable"; citation widened to Role (a)(8), (11), (24), (b) and "Assistance by Self-Help Personnel is not the Practice of Law".
13. `co-cjd-11-01-efile-return-date`: citation Sec. XII and XII.A (Sec. VIII is in camera review); rule and quote add "Courts are not required to reject documents that are identified in Attachments A and B."
14. `co-cjd-06-03-interpreters-parties`: notes add Sec. VIII (no costs to a party in interest) and I.M's definition (includes witnesses and victims). Topic kept (no interpreter topic exists).
15. `co-cjd-23-03-trials-in-person`: notes add IV.D's conditions and Sec. I's local policies (check at each pilot court).
16. `co-cjd-85-22-appealed-judgment-interest`: rule now carries 5-12-106's conditions (no written rate agreement; appeal by the judgment debtor; affirmed, or modified or reversed with a money judgment directed; from the first trial court judgment; compounded annually; each year's certified rate; 13-21-101 excepted). **Found beyond the checker:** 5-12-106(2)(b) says the rate "shall be no lower than the percentage authorized in section 5-12-102 (4)(b)", which is 8%. The directive lists 6% for 2026 (and 2% to 7% in other years). The rule says so, and that the statute controls; the statute row `crt-co-judgment-interest` already says "never below eight percent". The checker's proposed "2026: 6%" alone was not used.
17. `co-cjd-98-01-costs-not-waivable`: notes drop the added "only" and state Sec. V as written ("may pay"; the party "may be responsible"; a party's own process server is the party's cost).
18. `co-rule-509-b3-small-claims-property-manager` (serious): rule rewritten for 13-6-407(2)(b); whether a manager can rely on the wider rule for rent alone is for the courts, cautious course stated; citation adds the statute; mesh note quotes it.
19. `co-rule-509-a-small-claims-real-party`: the exception now has its own sentence; the application sentence kept as "a collection agency or other assignee can't file", plus 13-6-407(5) (assigning or hiring counsel after judgment isn't limited); citation adds 13-6-407(1), (5).
20. `co-rule-503-b-small-claims-consent-venue`: notes quote 13-6-411.5(3).
21. `co-rule-515-a-small-claims-default-venue`: notes now say "a rent claim, and possibly a damage claim".
22. `co-rule-504-a-small-claims-service-15-days` (serious): the page 3 image shows "(PART 2)," struck, so it's out of the quote; the earlier "quoted words are not struck" note is corrected. Quote now also carries (b)(1)'s sheriff wording and C.(1)'s certified-mail sentence (page 6 image: "JDF-250" and "and in the file" struck, left out). Rule says "the sheriff of the county where service is made or the sheriff's deputy" and "return receipt requested to be signed by the addressee only". Citation (a), (b)(1), (c)(1)-(2). Notes: wait on Rule Change 2006-04.
23. `co-rule-511-a-small-claims-no-jury`: lease_row blanked.
24. `co-rule-517-a-small-claims-no-auto-stay`: rule's last sentence and the quote now follow the adopted text ("Colorado Rules of Civil Procedure APPLICABLE IN COUNTY COURT"; struck "County Court" left out, p. 13 image).
25. `co-form-fees-county-civil-money`: notes corrected (13-32-101(1)(c)(V) is only the tenant's no-fee rule; the plaintiff's county money fee is (1)(c)(III.5), "See also 13-32-101(9)"; the landlord's FED fee to confirm with the court). lease_row blanked.
26. `co-form-small-claims-limit-and-venue-guide`: notes say the page matches the rule but not the broader statute.
27. `co-form-mandatory-mediation-odr`: notes add 13-40-110(1)(c) (ODR schedules within 14 days), (1)(a)(II)(A) (written inquiry) and (1)(d) (affirmative defense, dismissal without prejudice).
28. `co-form-jdf100-file-in-property-county`: notes add 13-40-109.
29. `co-form-jdf100-landlord-fees`: notes now say the $95-$496 range doesn't reconcile with the fee list ($145 + $98 = $243) and must not be used.
30. `co-form-jdf100-posting-no-money-judgment`: the second "[...]" (other-column text) removed; notes add 13-40-112(2).
31. `co-form-jdf102-primary-language`: rule now says the footer requires it, no statute found does for the summons, and 13-40-106(3) covers the notice, for a language the landlord knows or has reason to know; notes corrected. lease_row changed to `edu-translation-duty-co`, with the caveat that it covers the notice.
32. `co-form-jdf102-jury-fee-nonrefundable`: notes mark the lease_row as related only.
33. `co-form-jdf101-county-court-25000`: notes add 13-40-109's FED limit (quoted).
34. `co-form-jdf101-mediation-certification`: notes drop "narrower" for the five-units checkbox; the real gap (no written inquiry) kept.
35. `co-form-jdf109-writ-stay`: rule rewritten from 13-40-122(1): 48 hours to issue; 10 days to execute, daytime only; 30 days for benefit recipients except a substantial-violation judgment or a landlord with five or fewer single-family homes and no more than five units (each its own sentence); 30 days for a documented victim-survivor, no small-landlord exception. Citation adds the statute. Notes: the "48 hours" page text is the issue wait, missing the execution limits.
36. `co-form-jdf98-server-qualification`: "records service fees (private process server or sheriff)".
37. `co-form-jdf107a-30-day-stay`: lease_row now `edu-eviction-hardship-stay-co;edu-dv-repayment-plan-co`.
38. `co-form-jdf250-venue-oath` (serious): rule's last sentence limited to a rent claim, with the statute pointer for damage claims; notes corrected (2001 strikes "JDF-250" from 506(a); JDF 250 is the appended form per 2008(17)).
39. `co-form-jdf250-attorney-notice-removal`: rule and quote add "If the Plaintiff(s) is/are an attorney, you also may be represented by an attorney without filing a notice of representation."
40. `co-form-jdf248-venue-conflict` (serious): rule rewritten (guide also leaves out business office and student; the statute and rule both control; the statute's and the rule's property-county classes stated separately; a rent claim can be ended for venue, Rule 515(a)); citation adds 13-6-411.5. Notes: the guess "very likely how Taylor's claim reached the Colorado property county" removed; it is now a question in `needs-taylor.md`.
41. `co-form-jdf248-service-15-days-not-self`: notes add the mesh with Rule 504(b)(1) (any non-party adult not a family member; the rule controls).
42. `co-form-jdf99a-cure-periods-and-service`: "a family member (over 15) who also lives there" (the form's words); notes add the "optional resource" header.
43. G2/G5 notes on every C.R.C.P. row: the 2001-order rows now say "no later order found by title" with the 2006-04 gap, and every rule row says it waits on the compiled rule (Lexis) before VERIFIED.

### Row added
- `co-rule-506-a-small-claims-forms-required` (approved-forms, statewide-rule; C.R.C.P. 506(a), Rule Change 2001(16) p. 7, checked on the page image; 2008(17) Appendix). Claims and responses are filed in the manner and form the appended forms prescribe and signed under penalty of perjury; the appended claim form is JDF 250. The saved text supports it. Waits on Lexis.

### Findings rejected (in whole or part)
- `co-rule-304-b2-fed-papers-served` lease_row: kept. `edu-eviction-service-party-co` states that the summons and complaint must be served at least seven days before the appearance date, the subject of this rule (unlike 303.1(b), where it was blanked).
- `co-cjd-06-03-interpreters-parties` topic: kept at remote-participation, because `topics-court-CO.csv` has no interpreter topic.
- `co-form-jdf102-jury-fee-nonrefundable` lease_row: kept as related only (noted), not blanked.
- `co-cjd-85-22-appealed-judgment-interest`: the checker's proposed rule ("2026: 6%") was taken only with the 8% floor of 5-12-106(2)(b) added (above).
- `co-rule-503-a-small-claims-venue`: the checker's "Whether a landlord's damage claim against a former tenant falls in that class" was kept as "is for the courts", and the rule doesn't state an answer.
- No other finding rejected.

### Also done
- `needs-taylor.md`: the Rule Change 2006-04 fetch (and its correction; also open 2007-14 and 2009-15) for next session; a correction to the earlier "only a security deposit dispute" item; questions for the pilot comparison (which guide or form he used to pick the county; whether the claim included damage).
- Check script: `python3 scripts/legal-tracker/check-court-research.py` passes.

### Rows edited (for round 2)
co-rule-303-1-fed-summons-issue, co-rule-304-b2-fed-papers-served, co-rule-312-a-civil-appearance-date, co-rule-312-5-e-tender-full-payment, co-rule-316-5-a-request-documents, co-rule-316-5-b-trial-7-to-10-days, co-rule-316-5-c-discovery-at-pretrial, co-rule-343-i-remote-eviction, co-rule-411-d-appeal-briefs, co-rule-312-5-a-fed-answer-and-appear, co-rule-312-5-b-c-fed-motions-waiver, co-rule-355-a-default-venue-check, co-rule-355-b-fed-default-possession, co-rule-355-c-default-at-trial, co-rule-304-k-service-26-weeks, co-rule-503-a-small-claims-venue, co-rule-520-b-small-claims-attorneys, co-cjd-13-01-approved-forms, co-cjd-13-01-self-help-limits, co-cjd-11-01-efile-return-date, co-cjd-06-03-interpreters-parties, co-cjd-23-03-trials-in-person, co-cjd-85-22-appealed-judgment-interest, co-cjd-98-01-costs-not-waivable, co-rule-509-b1-small-claims-entity-rep, co-rule-509-b3-small-claims-property-manager, co-rule-509-a-small-claims-real-party, co-rule-503-b-small-claims-consent-venue, co-rule-515-a-small-claims-default-venue, co-rule-504-a-small-claims-service-15-days, co-rule-511-a-small-claims-no-jury, co-rule-510-a-small-claims-no-discovery, co-rule-517-a-small-claims-no-auto-stay, co-rule-519-small-claims-appeal, co-rule-506-a-small-claims-forms-required (new), co-form-fees-county-civil-money, co-form-small-claims-limit-and-venue-guide, co-form-mandatory-mediation-odr, co-form-jdf100-file-in-property-county, co-form-jdf100-landlord-fees, co-form-jdf100-posting-no-money-judgment, co-form-jdf102-primary-language, co-form-jdf102-jury-fee-nonrefundable, co-form-jdf101-county-court-25000, co-form-jdf101-mediation-certification, co-form-jdf109-writ-stay, co-form-jdf98-server-qualification, co-form-jdf107a-30-day-stay, co-form-jdf250-venue-oath, co-form-jdf250-attorney-notice-removal, co-form-jdf248-venue-conflict, co-form-jdf248-service-15-days-not-self, co-form-jdf99a-cure-periods-and-service. (53 rows; 14 of them changed only by the G2/G5 note.)

### Rows that wait on the compiled rules (Lexis, Taylor's Chrome)
All 29 C.R.C.P. rows: co-rule-303-1-fed-commencement, co-rule-303-1-fed-summons-issue, co-rule-304-b2-fed-papers-served, co-rule-312-a-civil-appearance-date, co-rule-312-5-e-tender-full-payment, co-rule-316-5-a-request-documents, co-rule-316-5-b-trial-7-to-10-days, co-rule-316-5-c-discovery-at-pretrial, co-rule-343-i-remote-eviction, co-rule-411-d-appeal-briefs, co-rule-312-5-a-fed-answer-and-appear, co-rule-312-5-b-c-fed-motions-waiver, co-rule-355-a-default-venue-check, co-rule-355-b-fed-default-possession, co-rule-355-c-default-at-trial, co-rule-304-k-service-26-weeks, co-rule-503-a-small-claims-venue, co-rule-520-b-small-claims-attorneys, co-rule-509-b1-small-claims-entity-rep, co-rule-509-b3-small-claims-property-manager, co-rule-509-a-small-claims-real-party, co-rule-503-b-small-claims-consent-venue, co-rule-515-a-small-claims-default-venue, co-rule-504-a-small-claims-service-15-days, co-rule-511-a-small-claims-no-jury, co-rule-510-a-small-claims-no-discovery, co-rule-517-a-small-claims-no-auto-stay, co-rule-519-small-claims-appeal, co-rule-506-a-small-claims-forms-required. Highest priority (orders with no clean copy: 2001(16), 2007(02), 2008(17)): 503(a), 503(b), 504, 506(a), 509(a), 509(b)(3), 510(a), 511(a), 515(a), 517(a), 519, 520. Rule 504 also waits on Rule Change 2006-04. Also read on Lexis: Rule 398 (venue) and 305.5(d). The CJD, form and Judicial Branch page rows don't wait on Lexis.

## Statute and federal rows: closed (2026-12-01, overnight, Claude Code)
- Round 3 (`check-statutes-2026-12-01-r3.md`): 8 OK, 2 minor. Both fixed by Claude Code after reading the sections whole (rule 80: rows edited after the last check are read against the statute): `crt-co-no-fault-notice` notes now keep 38-12-1303(3)(d)(I)(C)'s two conditions (the landlord produces evidence; the multiple-listing came after the move-out date); `crt-co-fed-appeal-stay-rent-deposit` now labels 13-40-118 and -120 as the rent deposits and 13-40-123 as damages, fees and costs, and cites 13-40-123.
- Optional notes points from round 3 not applied (not errors).
- Spot-check, read against the 2026 C.R.S. by Claude Code: 13-6-411.5 (small claims venue), 13-40-104(1)(d) (rent demand periods, no waiver), 13-40-111(1) (summons 7 to 14 days, no default before close of business), 13-40-122(1) (48 hours, 10/30 days, both exceptions, victim-survivor 30 days), 13-6-403(1)(a) ($7,500). All match their rows.
- All 67 rows VERIFIED, last checked 2026-12-02. Not yet merged into `court-rules-CO.csv` (merged with the statewide and forms rows once those close).

## Weld County Court and 19th JD (2026-12-01)
Phase 3 pilot, court 1 (Taylor's court). 44 rows in `staging/court-weld.csv`, all NEEDS_REVIEW, last checked 2026-12-02: 36 court layer (Weld County Court 27, its Small Claims Division 9; the Court Information Center row is filed under Weld County Court though its source is the small claims handout) and 8 district layer (19th JD administrative orders). Every quote was machine-checked against the saved text; quotes leave out footnote numbers and page footers that fall inside a sentence. Only additions or differences from the statewide layers are drafted; statewide rows are pointed to by id.

### Saved (`~/court-corpus-build/CO/courts/weld/`, URL, UTC time and SHA-256 in `SOURCES.txt`)
- Weld County Court: FED Case Management Order (Magistrate Goldstein, Rev. 08/12/2025), the civil Money Memo (Aug. 13, 2025, with Attachment A), the 19th JD Small Claims Handout (Rev. 6-25). All three have extractable text. The court page itself was already saved (`courts/weld-county.html`).
- Chief Judge Orders and Directives listing, all 11 pages (109 orders). Fetched 14 that could touch landlord cases: AO 13-06 (county court civil e-filing), AO 13-05 (district civil e-filing), AO 2020-04 (no appeal cost bond), AO 2023-05 (post-PHEL operations), AO 14-06 (balances of $10 or less waived), AO 11-01 (court bank accounts and registry), the two 2001 orders (legal services fee waiver; no fax filing), AO 10-03 and AO 2026-02 (civil recusal reassignment), AO 2019-04 and AO 13-11 (judge assignments), AO 11-02 (a criminal bond schedule, despite its title) and AO 2021-09 (juvenile fees). The 2001 orders and AO 10-03 are scans with no text layer: OCR'd at 300 dpi (`weld/ocr/`), and the two quoted ones checked against the page images. The other 95 orders are criminal, juvenile, probate, water, bond, jury or staffing orders by title.
- Pages: virtual courtrooms (Division C meeting 2598 002 2612 matches the CMO), Collections (court fines, costs and restitution only; not a landlord's judgment), Legal Postings (C.R.C.P. 120 foreclosure notices only), judges and staff, Centennial Center location, Summons/Ticket FAQs (traffic and criminal), Find an ODR Mediator, the statewide "Cases for $25,000 or Less" and "E-Filing for Non-Attorneys" pages, and the Weld sheriff page on weld.gov.
- No rows from: AO 10-03 and 2026-02 (internal reassignment), AO 2019-04 and 13-11, AO 11-02, AO 2021-09, the ticket FAQs, Legal Postings, Collections. The CMO's Weld County Housing Stability Program referral (970-400-6427) has no topic in `topics-court-CO.csv`; noted here only.

### Couldn't reach or not found
- **No 19th JD local rules** were found: the Weld pages list none, and the site search returned "No results found" for local rules. The published chief judge orders are the district layer. (CJD 11-01 states one of its purposes is "to eliminate potentially conflicting local rules".)
- **The sheriff's civil process page** (fees, how a writ is executed) isn't on weld.gov: the weld.gov sheriff page says only "Civil Unit / Serves civil papers issued by the courts" and links to `weldsheriff.com/Divisions/Patrol/Civil-Unit`, outside the sites allowed for this pass. Not fetched; logged in `needs-taylor.md`. To navigate there, the weld.gov home page was fetched once and then deleted from the corpus (it was not a source).
- The 19th JD ODR mediator roster is on a vendor site (`roster.state-reg-mountain.tylerapp.com`), not fetched.
- No Weld page on FED writs, fee schedules beyond the statewide list, or the trial scheduling order the CMO mentions.
- Rules the Weld documents cite but that are on Lexis only (adds to the existing Lexis item): C.R.C.P. 121 §1-14(1)(f) (originals), 312(d), 343(h), 407 (contempt), 411 (the small claims handout's 14 days), and the Colorado Rules for Magistrates (consent).

### Where a court practice and a rule above don't mesh (each row quotes both; the rule above controls)
1. `crt-co-weld-money-interest-zero-default`: the money memo says a blank post-judgment interest rate on the PPJ makes it 0%; C.R.S. 5-12-102(4)(b) gives 8% compounded annually where no rate is specified. Cautious course: always write the rate.
2. `crt-co-weld-ao-13-06-county-civil-efile` (district vs. court): AO 13-06 lets originals be paper-filed "prior to or on the return date"; the money memo says the court "no longer accepts original contracts on the summons return date". The AO is the higher layer; filing early satisfies both. The same AO's "paper format until further notice" for self-represented parties is overtaken by the statewide e-filing page (non-attorney e-filing in eviction and DR cases only) and the CMO.
3. `crt-co-weld-money-original-contracts`: the memo treats an electronic contract as a lost instrument "Notwithstanding changes to C.R.C.P. Rule 121 §1-14(1)(f)"; the rule wasn't read (Lexis). Matters for e-signed leases.
4. `crt-co-weld-ao-2023-05-appearance-method`: the AO leaves the method of appearance to the judicial officer; 13-40-113.5(1)(a) gives each party the choice in a residential eviction.
5. `crt-co-weld-fed-cmo-answer-end-of-day`: the CMO allows the eviction answer by end of business on the return day; 13-40-113(1) and Rule 312.5(a) say at or before the return day and time (within the statute's "day", and the rule lets the court fix the date).
6. `crt-co-weld-fed-cmo-trial-prep`: the CMO requires "pre-trial disclosures and exchanges"; Rule 316.5(c) allows eviction discovery only if asked for at the pretrial conference. Whether the exchanges are discovery the CMO doesn't say.
7. `crt-co-weld-money-alias-pluries`: the court's 28-day dismissal deadlines vs. Rule 304(k)'s 26 weeks with a good-cause extension.
8. `crt-co-weld-money-webex`: liberal remote trial appearances vs. CJD 23-03's in-person baseline (fits the directive's good-cause exception).
9. `crt-co-weld-money-tagged-orders`: the court allows tagged orders "Notwithstanding" Rule 121 §1-26(15)(c), 305.5(q)(3) and CJD 11-01; the CJD says courts aren't required to reject, so it fits.
10. `crt-co-weld-sc-service-advice`: the handout leaves out Rule 504(b)(1)'s bar on a party's family member serving.
11. `crt-co-weld-sc-unserved-moved-defendant`: the handout says a case may need transfer when a defendant has moved; 13-6-411.5(1) and Rule 503(a) fix venue at filing, and the handout doesn't address a move out of Colorado.
12. `crt-co-weld-sc-response-fees`: the handout's default list vs. Rule 515(a) (venue check before default).
13. `crt-co-weld-sc-default-set-aside-appeal`: the handout's flat 30 days drops Rule 515(c)'s "good cause" and "within a reasonable period"; its appeal cite ("CRCCP 4 and CRCCP 5") isn't the rule the statewide layer names (Rule 519, 13-6-410, Rule 411).
14. `crt-co-weld-ao-14-06-small-balances-waived` and `crt-co-weld-ao-01-legal-services-fee-waiver`: district fee practices beside CJD 98-01 and JDF 205; not settled whether they fit within the directive.
15. `crt-co-weld-money-return-statewide-guide`: the statewide self-help page says to come back on the return date; Weld's money return is a non-appearance event. Neither is a rule; the row says to ask the clerk.

### Money claim against a former tenant who has moved (lesson 6; for the pilot comparison, nothing decided)
- The only Weld source that speaks to a moved defendant is the small claims handout's "If the other person has moved, the case may need to be transferred to that new county" (row 11 above). Nothing in the Weld or 19th JD sources addresses a defendant who has left Colorado.
- For a county court money case, the money memo says the magistrate reviews "proper venue" and "proper service (times and methods)" before any judgment (`crt-co-weld-money-documents-and-review`), applying Rule 355(a)'s venue check under Rule 398(c) (Lexis).
- The 28-day alias and pluries clock (`crt-co-weld-money-alias-pluries`) is what a landlord trying to locate and serve a moved tenant runs against in a Weld money case.
- Which court and venue fit Taylor's facts is left to the pilot comparison and the questions already in `needs-taylor.md`.

### Check
- `python3 scripts/legal-tracker/check-court-research.py` passes (CO: 151 courts, 199 rule rows).

## Statewide rows: round 2 fixes (2026-12-01)

Findings: `check-statewide-2026-12-01-r2.md` (66 rows checked; 6 to fix, 4 optional). Sources read again before each change: the 2026 C.R.S. table of contents and headings for part 1 of article 12 of title 38 (38-12-101 to 38-12-106: 101 legislative declaration, "security deposits and late fees"; 102 definitions, including "late fee"; 102.5 deposit maximum; 103 and 104 return of deposit; 105 late fees; 106 pet security deposit and pet rent; part 2 starts at 38-12-200.1); 13-6-411.5 whole; 13-6-403(1); 13-6-407(2); 13-6-411(1); 13-40-110(1)(a)-(d); and Rule Change 2001(16) p. 10, rendered at 150 dpi and viewed (Rule 510: struck heading "NO DEPOSITIONS, DISCOVERY STATEMENTS, DISCLOSURE AND PRE-TRIAL CONFERENCES.", struck "and" after "Depositions,", added "DISCLOSURE STATEMENTS, AND PRE-TRIAL CONFERENCES", struck "SUBPOENAS."; Rule 509(b)(3) all added capitals). All six rows stay NEEDS_REVIEW; last checked 2026-12-02.

### Changes
1. `co-rule-503-a-small-claims-venue` (R2-G1): "(the security deposit statute)" is now "(C.R.S. 38-12-101 to -106: security deposits, late fees and pet deposits and pet rent)"; after the damage-claim "is for the courts" sentence, added "Whether a claim for late fees or pet rent arises under part 1 is also for the courts; the cautious course is the same." Quote unchanged.
2. `co-rule-509-b3-small-claims-property-manager` (R2-G1): same part 1 description; "gives the same right only in" is now "gives the same right in", followed by "outside that class the statute's general rule applies, under which an individual owner represents himself or herself and an entity appears through its own officer, member or employee (13-6-407(2)(a)(I))" (the statute itself doesn't say "only"); the late-fee/pet-rent sentence added after the rent "is for the courts" sentence. Quote unchanged (p. 10 image).
3. `co-form-jdf248-venue-conflict` (R2-G1): rule's "actions under the security deposit statute" is now "actions arising under part 1 of article 12 of title 38 (security deposits, late fees and pet deposits and pet rent)"; notes add the late-fee/pet-rent sentence and that part 1 includes 38-12-105 and 38-12-106.
4. `co-rule-510-a-small-claims-no-discovery`: quote (a) now continuous ("Depositions, discovery, DISCLOSURE STATEMENTS, AND PRE-TRIAL CONFERENCES shall not be permitted ..."); the one "[...]" kept skips the struck "SUBPOENAS." heading in (b). Notes say so.
5. `co-form-mandatory-mediation-odr`: rule now says ODR "must schedule the mediation no later than 14 calendar days after the landlord's request (13-40-110(1)(c))", and the mediation applies if the tenant receives the benefits "unless the tenant did not disclose (or declined to disclose) in writing in response to the landlord's written inquiry (13-40-110(1)(a)(II)(A))". Quote (the page's own words) unchanged.
6. `co-form-jdf250-claim-limits`: notes' statute pointer is now "$7,500 in 13-6-403(1)(a) (exclusive of interest and costs); no more than two claims per month and eighteen per year in a county's small claims court, with the plaintiff's certification, in 13-6-411(1)". The checker's wording was taken, with "exclusive of interest and costs" added from (1)(a).

### Findings rejected or not applied
- None of the six rejected.
- The four optional points (316.5(b) longer quote, 506(a) contents line in notes, the limit-and-venue guide's notes, 109's (a.5) note) were not in this pass's scope and were not applied; they are not errors.

### Proposed targeted fix to the lease library (not edited)
- `edu-entity-landlord-court-representation-co` bodyText: "in an action arising under part 1 of article 12 of title 38, which covers security deposit and property damage disputes, a property manager ..." would become "in an action arising under part 1 of article 12 of title 38 (security deposits, late fees and pet deposits and pet rent), including security deposit and property damage disputes, a property manager ...". Reason: part 1 runs from 38-12-101 to 38-12-106 and includes 38-12-105 (late fees) and 38-12-106 (pet deposit and pet rent); 13-6-407(2)(b)'s "including, but not limited to" is kept by "including". Notes already quote 13-6-407(2)(b) verbatim; no notes change needed. For Taylor's go-ahead as a scalpel fix.

### Also done
- Field diff against the pre-edit copy: only these six rows changed (rule, quote, notes, last_checked as listed); header, row order and LF line endings unchanged.
- `python3 scripts/legal-tracker/check-court-research.py` passes (CO: 151 courts, 199 rule rows, OK).

### Rows edited (for round 3)
co-rule-503-a-small-claims-venue, co-rule-509-b3-small-claims-property-manager, co-form-jdf248-venue-conflict, co-rule-510-a-small-claims-no-discovery, co-form-mandatory-mediation-odr, co-form-jdf250-claim-limits

## Forms rows: round 1 fixes (2026-12-01)

Applied the round-1 check (`check-forms-2026-12-01-r1.md`) to `staging/forms.csv`. Sources read before each change: the form PDFs (text layer, JDF 99 B, 99 C, 103, 205 raw order, 252A, 1337 caption), C.R.S. 2026 13-40-104 (1)(d)-(e.5), (4)(a), (5)(c)-(d); 13-40-106 whole; 13-40-107(3); 13-40-107.5(4); 13-40-108 whole; 13-40-113.5(1)(a)-(c); 38-12-1302 whole; 38-12-1303(3)(f); Rule Change 2001(16) pp. 1, 7-8, 13-14 as page images (strikes visible). All rows stay NEEDS_REVIEW.

Changes (the report's summary says 10 rows, but its list has 12 fix entries; all 12 applied):
- `crt-co-form-jdf99b-nonrenewal-periods` (notes): added gap (3), the master tenant and the "residential premises or the owner's adjacent property" test (1302(1)(b)); placed after gap (2) rather than between (1) and (2), so the numbering reads in order.
- `crt-co-form-jdf99b-substantial-repeat` (notes): 104(1)(e.5)(II)'s 5-day (exempt residential agreement, 104(5)(d)) and 3-day (employer-provided) periods, with 10 as the cautious course; 104(4)(a) bars possession for a repeat violation caused by documented abuse.
- `crt-co-form-jdf99b-99c-service` (notes): 108(1) doesn't name a 13-40-107 notice (for the courts; same cautious course); 108(2) effective August 6, 2025, after the forms' May 1, 2025 revision.
- `crt-co-form-jdf99b-99c-required-statements` (rule, notes): the written-notice step is the form's, not 106(2)'s; the footer's primary-language wording differs from 106(3) (for the courts; form's reading is cautious; statute controls); 106 reaches 13-40-104 and 38-12-1303 notices only, and its reach to a 107 notice is for the courts.
- `crt-co-form-jdf99c-grounds-and-proof` (rule): late-payment ground reworded to match the form and 1303(3)(f)(II).
- `crt-co-form-jdf99c-who-is-exempt` (notes): master tenant and the premises-or-adjacent-property test.
- `crt-co-form-jdf103-filing-and-service` (rule): the 48 hours is the form's; under 113.5(1)(a) a later change is the court's call.
- `crt-co-form-jdf108-documents-96-hours` (lease_row): `habitability-notice-co` replaced by `edu-tenant-records-co` (the habitability-records row); the notice-address clause doesn't fit.
- `crt-co-form-jdf205-motion-to-waive` (quote): "[...]" added where the raw text has "eFiling and eService Fees (when available)." between Copy and Jury Fees.
- `crt-co-form-jdf1337-mediation-certificate` (notes): Sec. 1 roles vs. caption roles.
- `crt-co-form-jdf251-removal` (notes, rule): "treat it as required" removed (Rule 508(c)(2) names no form; the request is "in the answer"); the optional rule addition applied (seven days before the first scheduled trial date, with the other court's filing fee). Also corrected the notes' description of JDF-251 in 2001: the page image shows the whole old Rule 520(b) attorney-transfer text, the only place JDF-251 appears, struck by that order.
- `crt-co-form-jdf252-interrogatories` (notes): "treat it as required" removed. The checker's wording ("Rule 518(a) names the 252 forms") was not used as written: the 2001 page image (p. 13) shows "JDF-252(a), JDF-252(b), and JDF-252(c)" struck from 518(a), which now reads "pursuant to forms appended to these rules" for a debtor present in court at judgment. The row's earlier quote of 518(a) naming the forms was removed for the same reason. 518(b)(2) names no form.

Rejections: none outright; the 252 fix was applied in substance with the corrected reading of 518(a). Optional items not applied: 99 C's "may only be 45 days" note and 103's employer-housing 3-day note (rows OK; no change needed); 108's (2)(d)(III) detail (not needed for the form row).

Rows edited (for round 2): `crt-co-form-jdf99b-nonrenewal-periods`, `crt-co-form-jdf99b-substantial-repeat`, `crt-co-form-jdf99b-99c-service`, `crt-co-form-jdf99b-99c-required-statements`, `crt-co-form-jdf99c-grounds-and-proof`, `crt-co-form-jdf99c-who-is-exempt`, `crt-co-form-jdf103-filing-and-service`, `crt-co-form-jdf108-documents-96-hours`, `crt-co-form-jdf205-motion-to-waive`, `crt-co-form-jdf1337-mediation-certificate`, `crt-co-form-jdf251-removal`, `crt-co-form-jdf252-interrogatories`. Field diff checked: only these rows and fields changed; header, order and LF line endings unchanged. `check-court-research.py`: OK.

## Statewide rows: round 3 and dates (2026-12-01, 11:59 PM)
- Round 3 (`check-statewide-2026-12-02-r3.md`): six rows, no serious errors; M1-M5 applied by Claude Code after reading 13-6-407(2)(a)(I)-(II) and 13-6-403(1)(a)-(b) whole: 509(b)(3) now says active member or full-time employee (partnership, nonprofit variants) and cites (2)(a)(I); JDF 248 adds the 13-6-411.5(3) waiver and cites C.R.C.P. 515(a); the ODR row cites 13-40-110(1)(a), (1)(c); JDF 250's $7,500 pointer adds (1)(b)(II)-(IV). Rows edited after the last check: those four (rule 80).
- The statewide rows stay NEEDS_REVIEW: 29 C.R.C.P. rows wait on the compiled rules (Lexis, Taylor's Chrome), Rule 504 also on Rule Change 2006-04.
- **Dates:** tonight's rows, queue dates and log headings were written as 2026-12-02 (the UTC date); corrected to 2026-12-01 (Mountain time). Some check-file names still carry 2026-12-02.

## Forms rows: round 2 fixes (2026-12-02)

Applied the round-2 check (`check-forms-2026-12-02-r2.md`, 4 minor findings) to `staging/forms.csv`. Sources read before each change: C.R.S. 2026 38-12-1303 whole (text layer); JDF 99 C, 251 and 252A (text layer); Rule Change 2001(16) pp. 8, 13 and 14 rendered at 150 dpi so the struck words show.

Changes (all four applied):
- `crt-co-form-jdf99c-grounds-and-proof` (notes): added two conditions the form leaves out: (3)(f)(I) counts late payments only "during the period of the rental agreement" (the form says only "late with more than two rent payments"), and (3)(c)(I)(C) asks whether a "substantially equivalent unit is vacant and available ... in the same building", not only one the landlord owns (the form says "owned by the Landlord").
- `crt-co-form-jdf251-removal` (rule, first sentence): the deadline and fee now attach to the counterclaim and answer, not to JDF 251, as in 508(c)(2) on the p. 8 image ("file the counterclaim together with the answer ... at least seven days before the FIRST SCHEDULED TRIAL date", removal requested "in the answer", the complaint filing fee "IN THE COURT TO WHICH THE CASE HAS BEEN REMOVED"); JDF 251 is the notice of the request (its text: "have/has requested").
- `crt-co-form-jdf252-interrogatories` (notes): JDF 252A's motion and order cite "Rule 518(a)" for a later motion on an unsatisfied judgment, though 518(a) (p. 13 image) covers a debtor "present in court" at judgment and the post-judgment order is 518(b)(2); the rule controls.
- `crt-co-form-jdf256-attorney-notice` (notes): "upon payment of the appropriate docket fee" was in the text before Rule Change 2001(16), which struck it from 520(b) (p. 14 image), not in the 2001 text.

Rejections: the optional rule change for `crt-co-form-jdf99c-grounds-and-proof` ("no substantially equivalent unit vacant and available in the same building") was not applied: the rule describes what the form asks, and the form says "owned by the Landlord"; the statute's wider test is now in the notes, which say the statute controls.

All four rows stay NEEDS_REVIEW, last_checked 2026-12-02. Rows edited (for a round 3): `crt-co-form-jdf99c-grounds-and-proof`, `crt-co-form-jdf251-removal`, `crt-co-form-jdf252-interrogatories`, `crt-co-form-jdf256-attorney-notice`.

## Weld County Sheriff, Civil Unit (2026-12-02, Claude Code)
- Fetched once: https://www.weldsheriff.com/Divisions/Patrol/Civil-Unit (the sheriff's official site, linked from weld.gov), saved as `courts/weld/weldsheriff-civil-unit.html` with SHA-256 in SOURCES.txt.
- Two rows in `staging/court-weld-sheriff.csv` (kept apart from `court-weld.csv` while that file is in its check): prepaid service and mileage fees (amounts not posted), and the tenants' dates of birth asked for eviction scheduling. Sheriff's practice, filed under Weld County Court; the statutes control.
- Not on the page: fee amounts, how a writ is executed or how long scheduling takes. Ask the Civil Unit or find a fee schedule in a later pass.

## Weld rows: round 1 fixes (2026-12-02)

Claude Code applied `check-weld-2026-12-02-r1.md` to `staging/court-weld.csv` after reading each source again (C.R.S. 5-12-102, 5-12-106, 13-40-111, 13-40-113, 13-40-113.5 and 13-16-103 in the 2026 statutes; CJD 23-03; CJD 98-01 as amended April 2025; the money memo, FED CMO, handout and orders; 2001_16.pdf page 12 image). All 44 rows stay NEEDS_REVIEW, last_checked 2026-12-02. Rewritten with Python csv (header, order and LF line endings unchanged; field diff: last_checked 44, notes 17, rule 13, citation 1).

Convention (decided by Claude Code on the checker's question): a 19th JD chief judge or administrative order keeps layer "district" and court "19th Judicial District, District Court", the body that issued it; its rule text now opens by saying which courts it governs (for example "This order governs Weld County Court civil cases."). Applied to all eight district rows.

Changes:
- Rule wider than source or dropped exception, fixed: `money-alias-pluries` (partly served cases only; no relief asked means dismissal, no CLAD); `money-interest-zero-default` (rule and note now carry "Except as provided in section 5-12-106", the variable-rate clause, and the 5-12-106 appeal rate, never below 8%); `ao-11-01-court-registry` (paragraph 5 good-cause denial); `money-tagged-orders` ("should" enter the address); `money-contempt-citation` ("orally on the record"); `ao-2023-05-appearance-method` ("requires" self-screening); `fed-cmo-remote-or-person` (microphones muted except when speaking).
- Meshes added, quoting both, the rule above controlling: `money-webex` and `money-contempt-citation` (contempt hearings presumptively in person under CJD 23-03 IV.A.1.s; the memo's WebEx hearings rest on the IV.D deviation; garnishment flexible under IV.B.1.g); `fed-cmo-trial-prep` (13-40-113(4)(b) mandatory document exchange, and the (4)(a) exceptions; Rule 316.5(c) kept as secondary); `sc-response-fees` (Rule 515(a) preconditions and Rule 507's fee-at-response; the "or list" sentence removed, since the rule uses "or" too); `sc-service-advice` (the clerk mails under Rule 504 C.(a)(1); personal service is the plaintiff's election under (d)); `ao-13-06` (13-40-113.5(1)(b) and the statewide "cannot be started in CCE": a self-represented party e-files into an eviction already filed, files a money case on paper); `ao-13-05` (13-40-113.5 is county court only; district court self-represented e-filing in an eviction is for the clerk); `ao-01-legal-services-fee-waiver` (CJD 98-01's JDF 203 process now does the same statewide and controls; the order's 13-60-103 is now 13-16-103; process server fees can't be waived); `ao-2023-05` (CJD 23-03's lists post-date the order); `money-return-statewide-guide` (the statewide "If you fail to appear, your case may be dismissed").
- Claimed conflicts removed: `fed-cmo-answer-end-of-day` (13-40-111(1) bars a default for possession before close of business on the appearance day; the CMO matches it); `ao-14-06` (an efficiency waiver, not an indigency waiver under CJD 98-01 III).
- `sc-default-set-aside-appeal`: citation now Rule 515(d) (relabeled from (c) by Rule Change 2001(16); confirm on Lexis).
- `clerk-no-email-fax`: self-represented e-filing narrowed to an eviction already filed.
- AO 2003-07 fetched (https://www.coloradojudicial.gov/media/6470, 2026-12-02T07:06:19Z, SHA-256 a91a79f7...ba53ba7; saved `court-corpus-build/CO/courts/weld/ao-2003-07-mandatory-adr-dr.pdf`, a scan, OCR in `weld/ocr/`, checked against the page image). Order Regarding Mandatory ADR, dated Oct. 6, 2003 (the list shows 03/01/2003; the order supersedes one of March 1, 2000): it reaches only evidentiary hearings in domestic relations (Titles 14 and 19) and minor guardianship (Title 15). It doesn't bind landlord cases, so no row; both mediation rows now say so.

Rejected:
- `sc-collect-yourself` note fix: the saved `collections-payments-d19.html` does mention restitution ("The 19th Judicial District Collections Department enforces, and collects restitution, fines, and costs ordered by the court"), so the note stays.

Rows edited (23): clerk-no-email-fax, fed-cmo-remote-or-person, fed-cmo-answer-end-of-day, fed-cmo-trial-prep, money-return-answer-mediation, sc-trial-day-mediation, money-alias-pluries, money-webex, money-contempt-citation, money-interest-zero-default, money-tagged-orders, sc-service-advice, sc-response-fees, sc-default-set-aside-appeal, money-return-statewide-guide, ao-13-06-county-civil-efile, ao-13-05-district-civil-efile, ao-2020-04-no-appeal-cost-bond, ao-2023-05-appearance-method, ao-14-06-small-balances-waived, ao-01-legal-services-fee-waiver, ao-11-01-court-registry, ao-01-no-fax-filing (all prefixed `crt-co-weld-`). The 14 Lexis waits are unchanged. `check-court-research.py`: OK.

## Weld rows: round 2 fixes (2026-12-02)

Claude Code applied `check-weld-2026-12-02-r2.md` to `staging/court-weld.csv` and `staging/court-weld-sheriff.csv` after reading each source again: C.R.S. 5-12-102, 5-12-106, 30-1-104, 13-40-112, 13-40-113.5, 13-6-411.5 and 13-6-415 whole (2026 statutes); the money memo p. 5; AO 13-06 para. 4; CJD 23-03 IV.A-E; CJD 98-01 III-V (amended April 2025); 2001_16.pdf (Rules 504(b)(1), 515(a)); the saved sheriff Civil Unit page. All rows stay NEEDS_REVIEW, last_checked 2026-12-02. Rewritten with Python csv (header, order and line endings unchanged: court-weld.csv LF, court-weld-sheriff.csv CRLF; field diff: court-weld.csv rule 7, notes 5, citation 2, quote 1; sheriff file rule 2, notes 2, quote 1).

Changes:
- Serious, `money-interest-zero-default`: the rule's 5-12-106 exception was wider than the statute (it reached any appealed judgment, including one on a lease that sets a rate). Now: 5-12-106 applies only "where there is no written agreement as to the rate of interest" and the debtor appeals a money judgment that is affirmed, or modified or reversed with a money judgment to be entered; Secretary of State rate, never below 8%. Citation adds 5-12-106.
- `money-contempt-citation`: alias citation now carries the "not served" condition and the court's reservation to deny where the plaintiff can't or isn't trying to locate the defendant; quote extended to those memo sentences (verbatim, p. 5).
- `ao-13-06-county-civil-efile`: mesh (2) narrowed: para. 4 reaches only negotiable instruments and controls for them; a lease isn't one, so the memo's advance mailing stands for a lease. Pointer added to `money-original-contracts` notes.
- `sc-response-fees`: Rule 515(a) quoted as amended ("prior to the trial date"; struck word left out).
- `sc-default-set-aside-appeal`: citation now just "C.R.C.P. 515(d)" (the relabeling note stays in notes).
- `ao-01-legal-services-fee-waiver`: note adds CJD 98-01 V (court may pay the sheriff from mandated costs where it ordered service and delivered the papers; a party delivering to the sheriff "may be responsible", one using another server "shall be responsible"; the checker's "pays the fees" was slightly wider, so the directive's own words are used).
- Cross-cutting, the controlling rule in the rule text: `money-webex` and `money-contempt-citation` (CJD 23-03 contempt hearings presumptively in person unless notice plus good-cause factors); `ao-13-06` (13-40-113.5(1)(b) e-filing into an eviction already filed controls over para. 3); `sc-unserved-moved-defendant` (13-6-411.5(1) venue at filing controls, with the (2) option named, and the handout silent on a defendant who left Colorado); `sc-service-advice` (Rule 504(b)(1) family-member bar); `ao-2023-05` (CJD 23-03's lists control outside the eviction statute; for unlisted proceedings the officer decides under IV.E, considering the Section VI factors and subject to C.R.C.P. 343, worded from IV.E rather than the checker's "discretion covers").
- `sc-unserved-moved-defendant` note: 13-6-411.5(2) now quoted whole (security deposit and landlord-tenant property damage claims, in the county where "the defendant's property that is the subject of the action is situated"); the old note named only deposit disputes. How "the defendant's property" applies to a landlord's claim against a tenant is for the courts.
- `sheriff-prepaid-fees`: quote extended (verbatim, the "**NOTE**" marker replaced by "[...]"); rule adds "or has anything unique" and that 30-1-104 caps the fees and controls; notes add 30-1-104(1)(a.5) ($35), (b.5) ($20), (c.5) ($60), (h.5) mileage, (gg) writ of restitution ($200 plus transportation, more over two hours, after a detailed accounting) and (2); "who else may serve" fixed: 13-6-415 only says certified mail or personal service "as provided by the rules of procedure for the small claims court", so the server rule is C.R.C.P. 504(b)(1) (2001 order text; compiled rule and Rule Change 2006-04 on Lexis); eviction summons "as in any civil action" (13-40-112(1); county court C.R.C.P. 304, not read, Lexis) and posting under 13-40-112(2). "Not yet independently checked" removed.
- `sheriff-eviction-dob`: rule no longer says the landlord is asked; the page doesn't say from whom (cautious course: have the dates ready). Note points to the 30-1-104(1)(gg) writ fee cap. "Not yet independently checked" removed.

Rejected or not applied:
- `fed-cmo-trial-prep` optional (4)(a.5) addition: not needed for accuracy (checker's own note); left for a later pass.
- Checker's "presumably whoever schedules the eviction, usually the landlord" wording for `sheriff-eviction-dob`: not used, since no source says who usually schedules it.

Rows edited (13, for round 3): money-interest-zero-default, money-contempt-citation, money-webex, ao-13-06-county-civil-efile, money-original-contracts, sc-service-advice, sc-response-fees, sc-default-set-aside-appeal, ao-2023-05-appearance-method, ao-01-legal-services-fee-waiver, sc-unserved-moved-defendant, sheriff-prepaid-fees, sheriff-eviction-dob (all prefixed `crt-co-weld-`). The 14 Lexis waits are unchanged. `check-court-research.py`: OK.

## Denver County Court (2026-12-02)
Phase 3 pilot, court 2. 20 rows in `staging/court-denver.csv`, all NEEDS_REVIEW, last checked 2026-12-02: 19 court layer (Denver County Court 17, its Small Claims Division 2) and 1 district layer (Denver District Court). Every quote was machine-checked against the saved text (whitespace and Unicode normalization only; the charter quote drops line-break hyphens). Only additions or differences from the statewide layers are drafted; statewide rows are pointed to by id.

### Denver County Court's status and which rules apply
- **Outside the state system for organization, administration and money, not for law or procedure.** Colo. Const. art. VI, § 19: county court organization and practice are uniform within a class, "provided, however, that the organization and administration of the county court of the city and county of Denver shall be as provided in the charter and ordinances"; § 26: §§ 16, 20, 23, 24 and 25 don't apply to Denver county judges, whose number, selection, qualifications, term, tenure and removal are set by the charter and ordinances (mayoral appointment upheld, *Francis v. County Court*, 1971, in the annotation). C.R.S. 13-3-104(1): the state funds all courts of record "except for county courts in the city and county of Denver and municipal courts"; 13-6-201(2)(a): Denver is Class A alone; 13-6-205: term and selection by charter; 13-5.3-101: different discipline authority; 13-90-114: interpreter accounts audited and paid by the state "except for the Denver county court".
- **Jurisdiction and procedure are the state's.** Charter § 4.2.5: the court has the civil jurisdiction "provided by the constitution or general laws of the State of Colorado to be had or exercised by County Courts"; § 4.2.1: it performs all acts the constitution or general laws require of county courts (it also acts as Denver's municipal court, § 4.2.6). Art. VI, § 21 gives the supreme court rule-making power over "the administration of all courts" and civil practice and procedure. Charter § 4.3.1: the presiding judge (named by the Mayor each year), with a majority of the judges, may adopt written rules "not inconsistent with law, the Charter and ordinances ... or the Colorado Rules of Civil or Criminal Procedure". D.R.M.C. § 14-108(a): civil magistrates' authority is "as provided for by the general laws of the State of Colorado and rules promulgated by the Supreme Court of Colorado". The statewide small claims rules name Denver's presiding judge (Rule 520, 2001 order). **So every statewide statute, county court rule (C.R.C.P. 301-411), small claims rule (501-521) and JDF form row applies in Denver County Court.** It isn't part of Colorado Courts E-Filing (JDF 100, 102, 103 say so) and has its own system, DCC eFile.
- **Chief Justice Directives:** no source read says whether each CJD binds Denver County Court. Its own pages apply CJD 05-01 (records), CJD 23-02 (recording), CJD 26-01 (livestream pause) and the self-represented litigant coordinator directive (CJD 13-01), so the rows treat CJDs as applying. Cautious course: follow them.
- **No published local rules or orders.** The site map (`page-sitemap.xml`, `post-sitemap.xml`) lists 29 pages and 25 posts: no local rules, administrative or presiding judge orders, FED or small claims page, fee schedule, or mediation or eviction-assistance page. Practices come from the civil, eFile, contact, court (appeals), virtual court, interpreter, records, public portal and judicial officers pages and the 2025 annual report.
- **Denver District Court:** not a combined court (district page); 13-5-103(1) (the 2nd JD is Denver); 13-6-310(1) (county court appeals go to the district court of that district). Its listed orders (AO 2023-02, AO 2022-06, Joint CJOs 26-01, 26-02, 19-04, Amended Joint CJO 18-01, CJO 19-03, three e-filing mandates) weren't read (no new coloradojudicial.gov fetches); by title none governs county court civil or eviction cases. One district row (`dist-not-combined`).

### Saved (`~/court-corpus-build/CO/courts/denver/`, URL, UTC time and SHA-256 in `SOURCES.txt`)
- denvercountycourt.org (19 requests, one at a time, at least 6 seconds apart, no 429 or 503): civil, forms, efile, contact, court, virtual-court, interpreter, services, data, public, judicial-officers, accessibility, technical-difficulties pages; the three sitemaps; posts on the 2.5% card fee and "x" (an empty placeholder post); the 2025 Annual Report PDF (its text layer is font-encoded; PDF pages 13-16 OCR'd at 200 dpi, `denver/ocr/`). The home and about pages were already saved.
- denvergov.org (2 requests): the Sheriff Department page and its Facilities, Requests & Services page.
- Already on disk and read: Colorado Constitution (crs2026-title-00), C.R.S. titles 13, 24 and 30, and the Denver charter and Revised Municipal Code (Municode export Taylor saved, `local-corpus-build/CO/denver/code/`, decoded text `denver-fixed.txt`; charter Art. IV and D.R.M.C. ch. 14).
- No rows from: services (YouTube advisement links), public portal features other than pro se e-filing, accessibility beyond ASL and CART, technical-difficulties, the "x" post, specialty courts (criminal), the about page's history (1965 founding), Judge Blackett's biography (an eviction clinic with "a city housing agency"; no details or order), and 13-40-128(2) (Denver's duty to report eviction data; noted in the records row).

### Couldn't reach or not found
- **Forms table:** loaded by the site's `ajax.php` (internal data endpoint, not used); the page says forms are "under internal review". Logged in `needs-taylor.md`.
- **Denver Sheriff's Civil Processes page:** not fetched (two-request limit). Sheriff rows use D.R.M.C. §§ 14-122 and 14-123. Logged.
- **Denver District Court orders and local forms:** titles only (no coloradojudicial.gov fetches tonight). Logged.
- Not opened: the Public Portal and DCC eFile applications, Teams links, YouTube advisement videos.
- Lexis-only rules the Denver pages lean on: C.R.C.P. 411(a) (the page's 35 days to docket in district court) and C.R.C.P. 6/306 (computing time around closures). Added to the Lexis item.

### Where a court practice and a rule above don't mesh (each row quotes both or names both; the rule above controls)
1. `crt-co-den-appeal-transcript-deposit`: the court sends transcripts to an outside transcriber ($200 deposit, paid to the transcriber, "cannot be waived", or the appeal "may be considered abandoned"); 13-6-311(2)(a) has electronically recorded proceedings transcribed in the county clerk's office or under the clerk's supervision, and 13-6-410 lets a small claims tape recording satisfy the transcript for a nominal fee. Whether the transcriber's charge is a waivable cost under CJD 98-01 is for the courts. Cautious course: pay within 14 days; in small claims also ask for the recording under 13-6-410.
2. `crt-co-den-civil-appeal-deadlines`: the page puts the designation of transcript and the transcript deposit inside the 14 days with the notice and bond; 13-6-311(1) sets 14 days for the notice and bond only and makes the record-fee deposit a condition of the stay. Following the page satisfies both. The 35-day docketing deadline is Rule 411 (Lexis; unchecked). The page calls C.R.C.P. 411 "Colorado Rules of County Court Civil Procedure Rule 411".
3. `crt-co-den-closures-vs-legal-holidays`: Denver closes on four days that aren't C.R.S. 24-11-101 legal holidays in 2026 (César Chávez observed, Indigenous Peoples' Day, the day after Thanksgiving, July 3) and lists Frances Cabrini Day, a legal holiday, as "Judges Only". 24-11-101(2) continues a return day falling on a legal holiday to the next day; a closure that isn't a legal holiday isn't covered. Cautious course: avoid any day on either list.
4. `crt-co-den-dcc-efile-attorneys`: DCC eFile isn't the Judicial Branch system that CJD 11-01 and Rule 305.5(d) were written for (7-business-day rejection); whether DCC applies them isn't stated. Its 3% processing fee is a card charge; the tenant's no-fee rule (13-40-113.5, 13-32-101(1)(c)(V)) controls. The page states mandatory attorney e-filing without citing an order.
5. `crt-co-den-records-sealed-eviction-access`: the page says "sealed"; 13-40-110.5 "suppressed". The statute controls who may see the case.
6. `crt-co-den-civil-case-types-limits`: the page says "Forced Entry and Detainer"; the statute is forcible entry and detainer. Naming only.
7. `crt-co-den-interpreters`: Denver pays its own interpreters (13-90-114 leaves it out of state payment); CJD 06-03 says courts pay for all parties. The Denver page names no charge, so it fits; a request needs the case number and court date, so a landlord requests after filing.
8. `crt-co-den-sc-mandatory-mediation`: mandatory small claims mediation rests on a magistrate's practice (biography and annual report), not a written order; no statewide rule requires or bars it, and Rule 501(c) asks each small claims court for "expeditious resolution". Fits; details (who attends, a party who skips it) are unstated.
9. `crt-co-den-sheriff-writ-fee` and `crt-co-den-sheriff-service-fees`: D.R.M.C. § 14-123 sets flat fees ($120 for a writ's first two hours; $35 a party served; $20 a return not served) where 30-1-104 says "actual expenses" up to $200, $35 and $20; 30-1-104(2) has the fee fixed by ordinance within the limits, so it fits.

### Money claim against a former tenant who has moved (lesson 6; nothing decided)
- No Denver source addresses a defendant who has moved, in or out of Colorado. The statewide venue rows govern (`co-rule-503-a-small-claims-venue`, `crt-co-small-claims-venue`, `crt-co-long-arm-real-property`, `crt-co-service-outside-state`). Denver adds only where to file (`crt-co-den-sc-filing-venue-denver`) and the foreign-judgment route for collecting another state's judgment in Denver (`crt-co-den-foreign-judgments`).

### Check
- `python3 scripts/legal-tracker/check-court-research.py`: OK (CO: 151 courts, 221 rule rows).
- Charter quotes (sections 4.2.1, 4.2.5, 4.3.1) checked against OCR of the rendered PDF pages 558-559, since the export's text layer for Part 2 of Article IV is font-encoded.

## Weld rows: round 3 fixes (2026-12-02)

Claude Code applied `check-weld-2026-12-02-r3.md` (last round under rule 80; no serious problems, eight minor) to `staging/court-weld.csv` and `staging/court-weld-sheriff.csv` after reading each source again: the money memo p. 5; the 19th JD small claims handout pp. 1-2; AO 2023-05 (both pages); the 2001 legal services order (OCR, with Exhibit A); CJD 23-03 (whole); CJD 98-01 (amended April 2025: I-VIII and the procedures, including 2.a-c on JDF 203 and 4 on appeals); 2001_16.pdf Rules 503 and 515 (text layer; page 3 viewed as a 150 dpi image: Rule 503(a)'s landlord/tenant sentence is inserted text, not struck); C.R.S. 13-6-411.5, 13-40-112, 13-40-113.5 and 30-1-104 whole (2026 statutes). All eight applied; none rejected. All rows stay NEEDS_REVIEW, last_checked 2026-12-02. Rewritten with Python csv (header, order and line endings unchanged: court-weld.csv LF, court-weld-sheriff.csv CRLF; field diff: court-weld.csv rule 6, notes 6, quote 2; sheriff file notes 2, citation 1).

Changes (all prefixed `crt-co-weld-`):
- `money-contempt-citation`: quote extended with the memo's next three sentences (warrant denial and bond conditions, PR bonds, fugitive information sheet; verbatim, p. 5); the rule sentence now matches them, including the court's reservation to deny warrants or set bond conditions.
- `money-webex`: the rule's last sentence now names trials as well as contempt hearings: presumptively in person under CJD 23-03 unless the court finds good cause (or gives notice and considers the good-cause factors); the directive controls.
- `sc-response-fees`: quote extended with "[...] It is filed at the same time the response is filed. The filing fee with a counterclaim is $31 or $46." (handout p. 2, verbatim); the rule now says that under C.R.C.P. 515(a), which controls, a default also needs proof of proper service at least 15 days before trial and the court satisfied that venue is proper.
- `ao-2023-05-appearance-method`: 13-40-113.5(1)(a)'s 48-hour exception added to the rule as its own sentence and quoted in notes.
- `ao-01-legal-services-fee-waiver`: the rule now carries CJD 98-01: the JDF 203 process statewide for the client of an attorney of an LSC-funded agency or a pro bono non-profit entity, and it controls; only costs owed to the state are waived; process server fees can't be waived (V: the court may pay the sheriff from mandated costs where it ordered service and delivered the papers). Worded "LSC-funded agency or pro bono non-profit entity" from 2.a-b rather than the checker's "any LSC-funded or pro bono provider", since bar, Access to Justice and law school programs go through court staff on JDF 205 (1.a), not JDF 203.
- `sc-unserved-moved-defendant`: venue words now follow 13-6-411.5(1) ("any defendant" resides, is regularly employed, is a student at an institution of higher education, or has an office for the transaction of business, at filing); the rule names the landlord-tenant option in 411.5(2) and Rule 503(a) and the waiver by defending on the merits (411.5(3); Rule 503(b)). Notes quote the 2001 Rule 503(a) landlord/tenant sentence and 503(b); "for the courts" now covers only what the texts leave open: whether a landlord's small claim for rent or damages beyond the deposit may be brought where the rental is, under the rule's wider words ("arising from a landlord/tenant relationship", "the subject real property") or the statute's narrower ones (part 1 of article 12 of title 38, "the defendant's property"). Bears on lesson 6; nothing decided.
- `sheriff-prepaid-fees`: notes add 13-40-112(1)'s victim-survivor exception (quoted; personal service only, posting then unavailable since (2) opens "Except as provided in subsection (1)") and (2)'s next-business-day first-class mailing by the plaintiff, each as its own sentence; citation now "Weld County Sheriff's Office, Civil Unit page; C.R.S. 30-1-104".
- `sheriff-eviction-dob`: the (gg) note now says the writ fee is actual expenses up to $200 plus actual transportation costs (charged once per location for each service or execution), more if the work takes over two hours, charged after a detailed accounting.

### Rows edited after the last check (rule 80)
Read each against the text at sync:
- `crt-co-weld-money-contempt-citation`: Weld money memo (Aug. 13, 2025) p. 5; CJD 23-03 IV.A.1(s), IV.D.
- `crt-co-weld-money-webex`: CJD 23-03 IV.A.1(b) and (s), IV.D, VI; memo pp. 3-4.
- `crt-co-weld-sc-response-fees`: 19th JD small claims handout pp. 1-2; C.R.C.P. 515(a) (2001_16.pdf pp. 11-12); C.R.C.P. 507.
- `crt-co-weld-ao-2023-05-appearance-method`: C.R.S. 13-40-113.5(1)(a); AO 2023-05 paras. 1-4; CJD 23-03 IV.A.1, IV.B.1, IV.E.
- `crt-co-weld-ao-01-legal-services-fee-waiver`: CJD 98-01 III, IV, V and procedures 2.a-c and 4; the 2001 order and Exhibit A.
- `crt-co-weld-sc-unserved-moved-defendant`: C.R.S. 13-6-411.5(1), (2), (3); C.R.C.P. 503(a), (b) (2001_16.pdf p. 3); handout p. 1.
- `crt-co-weld-sheriff-prepaid-fees`: C.R.S. 13-40-112(1), (2); 30-1-104(1)(a.5), (b.5), (c.5), (h.5), (gg), (2); 13-6-415; C.R.C.P. 504(b)(1) (2001 text).
- `crt-co-weld-sheriff-eviction-dob`: C.R.S. 30-1-104(1)(gg); 13-40-122.

The Lexis waits are unchanged (compiled Rules 503, 507, 515, 304, 343, 407 among them). `check-court-research.py`: OK (CO: 151 courts, 221 rule rows).

## Weld rows: closed for tonight (2026-12-02, Claude Code)
- Rows edited after round 3 read by Claude Code against the text: ao-2023-05 (13-40-113.5(1)(a) read whole: the choice and the 48-hour discretion match), sheriff-prepaid-fees, sc-unserved-moved-defendant. One change: sc-unserved described 13-6-411.5(2) as a "landlord-tenant option", wider than the text; now "for restrictive-covenant claims and claims under the security deposit part of the landlord-tenant law".
- The Weld rows stay NEEDS_REVIEW: 14 wait on the compiled rules (Lexis). The rest are ready for VERIFIED at the merge into `court-rules-CO.csv`, after the pilot comparison with Taylor's case.

## Denver County Court rows: round 1 fixes (2026-12-02)

Claude Code applied `check-denver-court-2026-12-02-r1.md` (3 serious, 11 minor) to `staging/court-denver.csv` after reading each source again: Colo. Const. art. VI, §§ 1, 19, 26 (crs2026-title-00); C.R.S. 13-3-104, 13-5.3-101(9), 13-6-101, 13-6-311, 13-6-411.5, 13-40-110(1)(a), 13-40-110.5, 13-40-113.5, 13-40-118, 13-53-102, 13-53-103 (title 13); 24-11-101, 24-11-110 with its annotations (title 24); 30-1-104, 30-1-105.5 (title 30); 38-12 part 1 heading (title 38); Denver Charter § 4.3.1 (denver-fixed.txt); CJD 13-01 (Role of Self-Help Personnel (a)); CJD 98-01 § III; annual report OCR p. 16; the saved data page's CORA section. All 20 rows stay NEEDS_REVIEW, last_checked 2026-12-02. Rewritten with Python csv (header, order and LF line endings unchanged; field diff: notes 14, rule 11, citation 9, quote 5).

Changes (all prefixed `crt-co-den-`):
- `status-charter-rules` (serious): the rule now opens that Denver County Court is one of the state's county courts (art. VI, § 1; 13-6-101), with only its organization and administration (§ 19), its judges (§ 26) and its funding (13-3-104(1)) Denver's; last sentence "organization, administration, judges and funding". Quote now carries the § 4.3.1 heading; citation adds art. VI, § 1, 13-6-101, 13-3-104(1); notes quote § 1 and 13-6-101 and cite 13-5.3-101(9)(c) with its words.
- `filing-in-person` (serious): practice versus statute, both quoted, statute controls: 13-40-113.5(1)(b) lets a pro se tenant e-file an answer and either pro se party e-file motions and other documents in a residential eviction; Denver offers no such route; ask the clerk. (1)(e) added: the court serves a tenant's paper filing on the landlord, free. "Files in person" now "the court's page names in-person filing" (the page doesn't refuse mail).
- `closures-vs-legal-holidays` (serious): 24-11-110 now covers a closure that isn't a legal holiday (continued to the next full business day), quoted; 24-11-101(2)'s last sentence (process may be issued or served on holidays) added; annotations (Morin, 2021 COA 55, on limitations; Banos, on a Sunday appearance) noted as annotations. Cautious course kept. Whether "Judges Only" Cabrini day is a closed office is unclear; 24-11-101 covers it as a legal holiday.
- `self-help-center`: the directive is now quoted from CJD 13-01 (a)(9) (record information on approved forms for disability, language or literacy barriers); the annual report's "verbatim" wording is kept as the court's description; the directive controls.
- `appeal-transcript-deposit`: the 13-6-311(2)(a) "difference" restated as not a conflict (the transcriber can work under the clerk's supervision; how the outside service fits is for the courts); the 13-6-410 small claims difference stays, statute controls; the waiver note now quotes CJD 98-01 § III (transcript fees can't be waived), so the page matches the directive; "is for the courts" on waiver dropped.
- `records-sealed-eviction-access`: page ("providing proof") versus 13-40-110.5(5) (a written or electronic affirmation, with purpose limits), both quoted, statute controls; (6) attorney-general access noted; eviction count cite corrected to printed p. 15 (PDF p. 16), 2025 line, commercial separate; CORA page-charge note.
- `dcc-efile-attorneys`: the 3% fee is on card payments; cites 13-40-113.5(1)(c)(II) with its words; points to `filing-in-person` for the e-filing right.
- `civil-appeal-deadlines`: rent deposits limited to nonpayment-of-rent evictions (13-40-118, "founded upon section 13-40-104 (1)(d)").
- `foreign-judgments`: 13-53-103 and 13-53-102(1) quoted; rule adds that the county court takes only a judgment within its limits.
- `sheriff-writ-fee`: the detailed-accounting condition now attaches to any fee under the paragraph; note that it applies to writs from any court served in Denver.
- `sheriff-service-fees`: 30-1-105.5(2) quoted (zip-code mileage once, $10 each further paper); "not read" removed.
- `sheriff-collection-fees`: 30-1-104(1)(g), (j), (z), (ee) compared; all within; citation added.
- `sc-mandatory-mediation`: the pre-eviction mediation cite is 13-40-110(1)(a) (`crt-co-mediation-affidavit`), not 13-40-110.5.
- `sc-filing-venue-denver`: contradiction removed. Rent claims follow the defendant (13-6-411.5(1)); part 1 of article 12 of title 38 claims may also go where "the defendant's property that is the subject of the action" is; waiver by defending on the merits (411.5(3)) added.

Rejected or changed from the checker's wording:
- `sc-filing-venue-denver`: the checker's "a claim arising under 38-12-101 to -106 ... may also be filed where the property is" wasn't used as written. It reads wider than 13-6-411.5(2), which says "the defendant's property". The row follows `co-rule-503-a-small-claims-venue` (whether a landlord's own claim for damage to the rental can use the exception is for the courts; cautious course: file where a defendant lives, works, studies or has a business office) and the Weld wording settled tonight.
- `civil-returns-teams` optional 13-40-113.5(2) note: not added; the row already points to `crt-co-remote-participation`, which carries (2).
- Everything else applied.

### Rows edited after round 1 (for round 2)
status-charter-rules, filing-in-person, dcc-efile-attorneys, self-help-center, closures-vs-legal-holidays, civil-appeal-deadlines, appeal-transcript-deposit, records-sealed-eviction-access, foreign-judgments, sheriff-writ-fee, sheriff-service-fees, sheriff-collection-fees, sc-mandatory-mediation, sc-filing-venue-denver (14, all prefixed `crt-co-den-`). Unchanged: civil-case-types-limits, civil-fees-state-schedule, courtroom-reassignment, civil-returns-teams, interpreters, dist-not-combined. Lexis waits unchanged (Rule 411, C.R.C.P. 6/306, Rule 305.5). `check-court-research.py`: OK (CO: 151 courts, 221 rule rows).

## Denver County Court rows: round 2 fixes (2026-12-02)

Applied the 8 minor findings of `check-denver-court-2026-12-02-r2.md` to `staging/court-denver.csv`, each source re-read first (Denver Charter § 4.3.1; `efile.html` "Organization Types, Filing & Access"; C.R.S. 24-11-110 with its annotations; 13-6-311 whole; 13-40-117; 13-53-102, -103 and 13-6-104; D.R.M.C. §§ 14-10 (column order checked with `cols.py`, PDF p. 1060), 14-123(a)(15), (d); CJD 98-01 §§ III, IV). All rows stay NEEDS_REVIEW; last_checked 2026-12-02. Field diff: only the fields below changed.

Changes (all prefixed `crt-co-den-`):
- `status-charter-rules`: rule now follows the charter's "shall": the presiding judge "must, with a majority of the judges, adopt written rules for the court, which may not be inconsistent with" state law, the charter and ordinances, or the C.R.C.P. Citation adds art. VI, § 21 (optional item taken; § 21 read: rules for "the administration of all courts" and "practice and procedure in civil and criminal cases").
- `dcc-efile-attorneys`: "a private landlord without a lawyer files on paper (the page's Government type, for agencies the court finds eligible, states no attorney requirement)"; the Government (Fee Exempt) sentence added to the quote, verbatim.
- `closures-vs-legal-holidays`: rule adds, as its own sentence, that whether 24-11-110 moves a statute-of-limitations deadline is for the courts (a Court of Appeals case says it doesn't), with the cautious course to file a money claim before a closure on the last day. Notes add Morin's second annotation line verbatim ("Neither C.R.C.P. 6(a) nor this section extends ...").
- `civil-appeal-deadlines`: rule adds 13-6-311(1)(b)'s new-trial extension (14 days after the motion is decided, appeal limited to what the motion raised; not in small claims). Optional item taken: 13-40-117(3) (the party not appealing may ask for an additional undertaking, ordered only after a hearing).
- `foreign-judgments`: "a judgment on a claim over $25,000 goes to district court"; whether costs, attorney fees or interest count toward the limit is for the courts (cautious course: file a judgment totaling over $25,000 in district court). Citation adds 13-6-104.
- `sheriff-writ-fee`: "Fees are paid in advance where the amount can then be worked out, unless ..." (§ 14-123(d), "if the amount can then be ascertained").
- `sheriff-collection-fees`: levy costs now "plus mileage, other actual expenses, and actual inventory, custody and transport costs" (§ 14-123(a)(15)).
- `civil-fees-state-schedule` (notes only): CJD 98-01 § III limits waiver to "fees and expenses owed to the state", and Denver's fee revenue is "credited to the city's general fund" (§ 14-10(b)), so the directive doesn't settle whether Denver waives its own fees; ask the clerk (JDF 205).

Rejected or not taken:
- `sheriff-service-fees` optional 30-1-104(1)(h.5)(II) cite and `sc-filing-venue-denver` optional quote of 13-6-411.5(2): not taken (both rows OK; the optional items add nothing a landlord relies on, and a quote-field change would need round 3 to recheck an OK row).
- Everything else applied as the checker wrote it.

### Rows edited after round 2 (for round 3)
status-charter-rules, dcc-efile-attorneys, closures-vs-legal-holidays, civil-appeal-deadlines, foreign-judgments, sheriff-writ-fee, sheriff-collection-fees, civil-fees-state-schedule (8, all prefixed `crt-co-den-`). Lexis waits unchanged (Rule 411, C.R.C.P. 6/306, Rule 305.5). `check-court-research.py`: OK (CO: 151 courts, 221 rule rows).

## Kit Carson County Court and 13th JD (2026-12-02)
Phase 3 pilot, court 3 (the rural court). 14 rows in `staging/court-kit-carson.csv`, all NEEDS_REVIEW, last checked 2026-12-02: 9 court layer (Kit Carson County Court 7, its Small Claims Division 2) and 5 district layer (13th JD orders; court "13th Judicial District, District Court", each rule opening with the courts the order governs). Every quote was machine-checked against the saved text (whitespace and quote-mark normalization; one footnote marker left out, noted in the row). Only additions or differences from the statewide layers are drafted; statewide rows are pointed to by id.

### Saved (`~/court-corpus-build/CO/courts/kit-carson/`, URL, UTC time and SHA-256 in `SOURCES.txt`)
- coloradojudicial.gov, 25 requests, one at a time, at least 6 seconds apart, no 429 or 503: the Kit Carson County page; Chief Judge Orders and Directives for the county (topic 39), all 4 pages (40 orders); 12 orders and policies; the self-help clinic flyer (media 6726); the combined court location page; the 13th JD Collections page; Virtual Courtrooms (the livestream URL serves the same page, same SHA-256); Judges and Staff; Cases of Interest (empty); a site search for 13th JD local rules.
- Orders read: AO 2020-G (FED: CARES assertion before a summons issues), AO 2021-17 (second amended e-filing, Oct. 2023), AO 2013 county court civil e-filing (ICCES), AO 2013-C (expedited district civil assignment, including FED), AO 2013-F and AO 2007-A (scans, OCR at 300 dpi in `kit-carson/ocr/`; nothing quoted from them), AO 2019-A (Division E), policy 2016-A-2 (recordings and transcripts), AO 2021-E amended Nov. 2025 (transcripts sealed; the 2021 original is a Word file, saved, not used), AO 2015-04 (court-fine collections only; no row). The other 28 listed orders are criminal, juvenile, jury, judicial-complaint, public administrator, bond, staffing or acting chief judge orders by title; AO 2023-2 enjoins one named person from filing pro se (no row).
- Listing defect: media/5785 (listed as the 2013 district court civil e-filing order) serves the same file as media/5784 (county court civil), same SHA-256.
- No rows from: the Collections page (court fines and fees, payment plans, collections investigators; not a landlord's judgment), Judges and Staff (used in notes: one county judge, six district divisions A-F, a magistrate), Cases of Interest, the location page beyond hours and the stale fair closures.

### What a rural court lacks next to Weld and Denver (a finding)
- **No FED case management order, no eviction return-day schedule.** The only scheduling line is "County Court Civil return dates are the second Tuesday of the month at 1:30 P.M." A monthly date can't always meet 13-40-111(1)'s 7-to-14-day window (`fed-return-date`); the statute controls, ask the clerk.
- **No money docket memo** (Weld's list of what to file for a default and the court's review), **no small claims handout, trial days or mediation practice** (Weld requires trial-day mediation; Denver's magistrate sends cases to mediation). Statewide rules and forms are all there is (`sc-no-local-information`).
- **No posted virtual meeting numbers;** remote appearance only with the court's permission, which doesn't mesh with 13-40-113.5(1)(a) in evictions or CJD 23-03's flexible list in other civil cases (`in-person-unless-permission`, `sc-in-person-trial`). No district order on virtual appearances (CJD 23-03 VIII.B lets a chief judge only expand them).
- **No local rules** (site search: "No results found"), no eviction or self-help page of the court's own, no sheriff link. Self-help is one district coordinator by appointment and a monthly library clinic by computer link whose linked flyer is the 2023 schedule.
- **What it has that the others don't:** AO 2020-G, a district FED filing order still listed and not rescinded: the clerk issues no eviction summons without the landlord's assertion that the CARES Act and no other governmental order bars the case. Its own end condition turns on whether CARES section 4024 "remains in effect, as amended"; *Garate* (2023 CO 24) held the notice provision didn't expire. Cautious course: file the assertion with every 13th JD eviction (`ao-2020-g-fed-cares-assertion`). Highest-stakes row in this court; a landlord following only the statewide packet would miss it.
- **Older, thinner orders:** several are from 2013-2016 with stale addresses (251 16th Street) and old links (courts.state.co.us); AO 2019-A expects no magistrate, but a magistrate is listed now, and it counts five district divisions where the judges page lists six.

### Where a court practice and a rule above don't mesh (each row quotes both; the rule above controls)
1. `crt-co-kc-fed-return-date`: monthly civil return date vs. 13-40-111(1) (7 to 14 days after issue) and 13-40-112(3).
2. `crt-co-kc-in-person-unless-permission`: permission to appear virtually vs. 13-40-113.5(1)(a) (party's choice in a residential eviction) and CJD 23-03 III.B, IV.B (flexible appearance without prior authorization).
3. `crt-co-kc-ao-2021-17-efiling`: "pro se parties shall e-file" vs. 13-40-113.5(1)(b) ("may") and (1)(e) (court serves a pro se tenant's paper filing free); an eviction can't be started in CCE.
4. `crt-co-kc-ao-2016-a-2-transcripts`: recordings "merely tools", not handed out vs. 13-6-410 (a small claims tape recording satisfies the transcript on a nominal fee) and 13-6-311(2)(a); whether the policy lets the court refuse the recording is for the courts.
5. `crt-co-kc-closures`: posted closures (Nov. 27, noon closings) that aren't 24-11-101 legal holidays.
6. `crt-co-kc-ao-2020-g-fed-cares-assertion`: whether the order is still in effect is for the courts (its own condition, read with *Garate*); filing the assertion satisfies it either way.

### Couldn't reach or not found
- **Kit Carson County Sheriff:** `www.kitcarsoncounty.org` redirects to `kitcarsoncounty.colorado.gov`, which answered 403 (a CloudFront "request could not be satisfied" page) to one plain request. Not retried, no workaround; logged in `needs-taylor.md`. No sheriff rows.
- Not opened: Find Dockets (party names), the statewide FAQs, Holidays, Interpreter, Transcript Request and Find a Mediator pages (statewide; mediator page already saved under weld), Colorado Judicial Online Payments.
- Not read: CJD 05-03 (court reporting; the two transcript orders rest on it), the Colorado Rules for Magistrates and C.R.C.P. 369, 6/306 (Lexis).

### Money claim against a former tenant who has moved (lesson 6; nothing decided)
- No Kit Carson or 13th JD source addresses a defendant who has moved, in or out of Colorado. The statewide venue rows govern (`co-rule-503-a-small-claims-venue`, `crt-co-small-claims-venue`, `crt-co-long-arm-real-property`, `crt-co-service-outside-state`). A small claims trial in Kit Carson is in person unless the court allows otherwise (`sc-in-person-trial`), which a moved tenant would face too.

### Check
- `python3 scripts/legal-tracker/check-court-research.py`: OK (CO: 151 courts, 235 rule rows).

## Denver County Court rows: round 3 fixes, applied by Claude Code (2026-12-02)
Round 3 (`check-denver-court-2026-12-02-r3.md`) was the last; no serious errors. Claude Code read each source and applied the three minor fixes (rule 80):
- civil-fees-state-schedule: added C.R.S. 13-16-103(1) (read whole: a judge of any court may excuse a poor person from costs; costs recovered first if that party wins); removed the unsourced "Fees are paid at the clerk's office when filing".
- civil-appeal-deadlines: 13-40-117(3) read whole; the row now carries the finding (substantial likelihood of harm, not adequately protected by the bond and the 13-40-118, -120, -123 requirements) as well as the hearing.
- sheriff-collection-fees: "over $500 and under $1,000", as D.R.M.C. 14-123 and 30-1-104(1)(z) say (both read). An amount of exactly $500 or $1,000 falls in neither bracket in either text; the row doesn't fill that gap.
The Denver rows stay NEEDS_REVIEW: three wait on Lexis (Rule 411, C.R.C.P. 6/306, Rule 305.5); the rest are ready for VERIFIED at the merge, after the pilot comparison with Taylor's case.

## Kit Carson rows: round 1 fixes (2026-12-02)

Claude Code applied `check-kit-carson-2026-12-02-r1.md` (no serious, 10 minor) to `staging/court-kit-carson.csv` after reading each source again: the saved collections page (`collections-payments-d13.html`) and judges page; AO 2020-G whole with its attachment; AO 2021-17 (2d am.) pp. 1-3; policy 2016-A-2 whole; AO 2021-E (amended) whole; AO 2019-A paras. 6, 9, 11; AO 2013-F on the page image (pdftoppm -r 150, pp. 1-3); CJD 23-03 III.B, IV.A, IV.B.1, IV.D, IV.E, V; C.R.S. 13-40-111 and 24-11-101 (whole), 13-6-311 (whole); *Garate* ¶¶ 13, 17; 15 U.S.C. 9058(c); the statewide E-Filing for Non-Attorneys page (saved under weld/); `co-rule-312-a-civil-appearance-date`'s quote. All 14 rows stay NEEDS_REVIEW, last_checked 2026-12-02. Rewritten with Python csv (header, order and LF line endings unchanged; field diff: rule 10, notes 8).

Changes (all prefixed `crt-co-kc-`):
- `civil-return-money`: Rule 312(a)'s exceptions added on their own sentences ("except as Rules 312 and 312.5 provide"; under Rule 304(e) mail or publication service the 63-day limit doesn't apply and the appearance is at least 14 days after service is complete).
- `in-person-unless-permission`: flexible appearances are "subject to C.R.C.P. 43 and 343"; new sentence: the judicial officer may change any presumptive type with notice after the Section VI factors (IV.D). Notes quote IV.B.1's opening and IV.D.
- `sc-in-person-trial`: "subject to C.R.C.P. 43 and 343" added; new sentence on IV.D. Notes quote IV.D and record that C.R.C.P. 343 and the small claims rules weren't read (Lexis).
- `clerk-hours-email`: "the clerk will send them to e-filing" now "the clerk will reject an emailed pleading and direct them to e-file" (AO 2021-17 p. 1, quoted in notes). Notes: the inference about filing hours replaced; the court and location pages give the clerk's hours, the Collections page's 8-to-5 hours are for in-person payments.
- `closures`: begins "(as of December 2026: ...)" so it isn't read as a standing schedule; the legal-holiday sentence now carries 24-11-101(1)'s governor/President exception, quoted in notes, with the page's Nov. 11 and Dec. 25 noted as legal holidays.
- `ao-2020-g-fed-cares-assertion`: rule adds that the order speaks to clerks, a landlord's attorney may issue the summons under 13-40-111(1), and the cautious course is the same; "and sign the assertion only when it is true" added. Notes: the assertion is sworn; sign only when true (for a covered property, after the 30-day notice has run, per *Garate* ¶ 17 and 9058(c)(1)); para. 2 and 13-40-111(1) quoted.
- `ao-2021-17-efiling`: "A self-represented party can't start an eviction in CCE" (the source is the non-attorney page); the order's p. 2 duty to keep the court told of a current address added (optional item taken), quoted in notes.
- `ao-2016-a-2-transcripts`: "treats recordings as not to be handed out" replaced with what the policy says (wary of releasing recordings: off-record comments, no victim redaction; sends parties to the transcript); the dispute sentence now says the policy points to the appellate rules (C.A.R. 10(e) "e.g."), and in a county court appeal objections go to the county judge within 14 days of the clerk's written notice (13-6-311(2)(b), quoted in notes).
- `ao-2021-e-transcripts-sealed`: both exceptions added (the Managing Court Reporter's supervision if the preparer isn't available; prior permission from the court, reporter, transcriber or Managing Court Reporter). Also, on reading para. 2: the judicial officer allows otherwise "after consultation with the Managing Court Reporter", now in the rule.
- `ao-2019-a-district-civil-assignment`: para. 9's exception added (discovery disputes and dispositive motions in a Division E civil case go to the Division E judge throughout the district; quoted in notes). Notes: the magistrate serves all seven counties; "2013-F is overtaken" replaced: 2013-F (Nov. 1, 2013) is still listed and not rescinded, 2019-A para. 11 only expected no magistrate, so 2013-F may again govern referrals; its para. 2 (C.R.M. governs) quoted.

Rejected or changed from the checker's wording:
- `fed-return-date` optional rewording: not taken; the row's "A once-a-month date can't always fall inside that window" is accurate and the checker marked it OK.
- `ao-2020-g-fed-cares-assertion` optional "every 13th JD eviction": not taken; the row is Kit Carson's and already opens with the seven counties the order governs.
- `ao-2021-e-transcripts-sealed`: the checker's "transcriber" kept; the order says "transcriptionist" in the permission list and "transcriber" elsewhere, and the rule paraphrases.

### Rows edited after round 1 (for round 2)
civil-return-money, in-person-unless-permission, sc-in-person-trial, clerk-hours-email, closures, ao-2020-g-fed-cares-assertion, ao-2021-17-efiling, ao-2016-a-2-transcripts, ao-2021-e-transcripts-sealed, ao-2019-a-district-civil-assignment (10, all prefixed `crt-co-kc-`). Unchanged: fed-return-date, sc-no-local-information, self-help-coordinator, free-legal-clinic. Lexis waits unchanged (C.R.C.P. 312, 343, 369, 6/306, small claims rules, C.R.M.). `check-court-research.py`: OK (CO: 151 courts, 235 rule rows).

## Kit Carson rows: round 2 fixes (2026-12-02)

Claude Code applied `check-kit-carson-2026-12-02-r2.md` (no serious, 5 minor) to `staging/court-kit-carson.csv` after reading each source again: CJD 23-03 IV.A.1(q), IV.B.1, IV.D, IV.E; C.R.S. 24-11-101 (whole), 13-6-311 (whole), 13-6-410 (whole); the saved court page's closures and Free Legal Help text; the clinic flyer (self-help-clinic-6726.pdf) whole; AO 2021-E (amended) para. 3. All 14 rows stay NEEDS_REVIEW, last_checked 2026-12-02. Rewritten with Python csv (header, order and line endings unchanged; field diff: rule 5, notes 5).

Changes (all prefixed `crt-co-kc-`):
- `in-person-unless-permission`: "Rule 369 hearings" now uses the directive's words, "Civil Rule of Procedure 69 hearings (read here as reaching their county court counterpart, C.R.C.P. 369)". The unlisted-proceedings sentence adds "subject to C.R.C.P. 43 and 343 (CJD 23-03 IV.E)" (optional item taken); IV.E quoted in notes.
- `closures`: the parenthetical now names the page's full-day legal-holiday closures (Nov. 11, Nov. 26, Dec. 25) besides the half days and Nov. 27; 24-11-101(2)'s Sunday exception added (continued to the next business day if the next day is a Sunday); new sentence: the statute doesn't bar issuing or serving process on a legal holiday. Notes quote (2) through its last sentence.
- `free-legal-clinic`: notes say which source each part of the quote comes from (first sentence the court page; from "By computer link" on the 2023 flyer). Optional item taken: the rule adds the flyer's "information only, and is no substitute for legal representation" (quoted in notes).
- `ao-2016-a-2-transcripts`: the 13-6-311 sentence now covers only the designated parts and runs once the estimated record fee is deposited (13-6-311(1)(b), (2)(a), quoted in notes). Cautious course now: designate the evidence and deposit the estimated record fee with the notice of appeal, and in a small claims appeal also ask for the recording under 13-6-410.
- `ao-2021-e-transcripts-sealed`: the merged sentence split as the order has it: the party is responsible for paying the copy fee to the reporter or transcriber, and attaching a transcript to a filing "could result" in copy fees for each party served (para. 3's last sentence quoted in notes).

Changed from the checker's wording:
- `in-person-unless-permission`: "Civil Rule of Procedure 69" (the directive's words) rather than the checker's "Civil Rule 69".
- `ao-2016-a-2-transcripts`: the checker's cautious course applied "ask for the recording under 13-6-410" to every county court appeal; 13-6-410 is small claims only, so that part is limited to a small claims appeal.

Not taken (optional, rows the checker marked OK and outside this pass): the clerk-hours-email sentence on filing a new eviction, the 2020-G wording, and 2013-F's Rule 6, C.R.M. pointer.

### Rows edited after round 2 (for round 3)
in-person-unless-permission, closures, free-legal-clinic, ao-2016-a-2-transcripts, ao-2021-e-transcripts-sealed (5, all prefixed `crt-co-kc-`). Lexis waits unchanged (C.R.C.P. 312, 343, 369, 6/306, small claims rules, C.R.M.).

## Kit Carson rows: round 3 fixes, applied by Claude Code (2026-12-02)
Round 3 (`check-kit-carson-2026-12-02-r3.md`) was the last: one serious, two minor. Claude Code read each source whole and applied the fixes (rule 80):
- closures (serious): C.R.S. 24-11-110 read; a non-holiday closure does continue a filing, appearance or return to the next full business day. Whether a half-day closure or a phone-only day counts as "closed" is for the courts. Same fix as Denver's row.
- in-person-unless-permission: CJD 23-03 IV.A.1's good-cause exception and V's motion route added (both read).
- ao-2016-a-2-transcripts: 13-6-311(2)(a)'s stenographic branch (lodge the reporter's transcript within 42 days) and (2)(b)'s objections wording (read whole).
Lesson for the next courts: 24-11-110 was missed twice (Denver, Kit Carson); every closures row reads it with 24-11-101.
The Kit Carson rows stay NEEDS_REVIEW: five wait on Lexis; the rest are ready for VERIFIED at the merge.

## Kit Carson sheriff rows (2026-12-02 morning)
The Sheriff's Civil Process Fees sheet (effective March 1, 2024) and Civil Process Information Sheet were read in Taylor's Chrome; the county site refuses plain requests. Two rows were drafted: crt-co-kc-sheriff-service-fees and crt-co-kc-sheriff-writ-fee. Round 1 check (check-kit-carson-sheriff-2026-12-02-r1.md) found two serious errors and seven minor ones. Serious: 30-1-105.5(2)'s condition was dropped (it applies only to papers on the same person, or at the same time and place in the same case), and small claims' family-member exclusion from servers was dropped (C.R.C.P. 504(b)(1)). Claude Code read each fix against the source and applied all nine; 30-1-106(1) and (d.5) were read too. Rows NEEDS_REVIEW; a round 2 can follow.

## Lexis reads and reviews A and B (2026-12-02)
- **Lexis read:** in Taylor's Chrome, after he cleared the terms box and the CAPTCHA, one agent saved 139 compiled rule pages to court-corpus-build/CO/rules/lexis/ (current through October 12, 2026): county court (Chapter 25), small claims (Chapter 26), C.R.C.P. 6, Rule 121 § 1-14, the Rules for Magistrates and Denver County Court's local rules. Claude Code added C.R.C.P. 3.1.
- **Review A (17 county court rows):**
  - 11 match, 5 had minor fixes, and 1 serious fix. The serious one: co-cjd-11-01-efile-return-date gave the CJD's "7 business days" as Rule 305.5(d), which says 7 days counted under Rule 306 and reaches only cases commenced under Rule 303. The cautious course is now stated.
  - All 17 VERIFIED.
  - New rows: co-rule-398-c-county-civil-venue, co-rule-398-d-venue-objection-timing, co-rule-411-a-notice-of-appeal-bond, co-rule-306-a-time-computation. Rule 398(c)(1)'s nonresident clause lets a county court money claim against a tenant who left Colorado be tried in the county the complaint designates (lesson 6).
- **Review B (22 small claims and form rows):**
  - 8 match, 13 had minor fixes, and 1 serious fix. The serious one: co-rule-504-a quoted the 2001 "by whom served" text. Since Rule Change 2006-04, personal service follows C.R.C.P. 304(c), and the family-member bar is gone.
  - That bar had been repeated in crt-co-weld-sc-service-advice, crt-co-weld-sheriff-prepaid-fees and (from this morning's Kit Carson round 1 fix 6, which leaned on the old quote) crt-co-kc-sheriff-service-fees. All three were corrected.
  - **Lesson:** a quoted older order is not the current rule. Read the compiled text before a fix leans on another row's quote.
  - 19 VERIFIED. Three form rows (JDF 251, 252, 256) stay NEEDS_REVIEW until the Chapter 26 forms appendix is read.
- **Claude Code's checks:** every fix was read against the saved rule text before applying it.

## New statewide rows, round 1 (2026-12-02)
Check of co-rule-398-c, 398-d, 411-a and 306-a (check-statewide-new-2026-12-02-r1.md): three serious, eight minor.
- **Serious:**
  - 398(c): its own exceptions were in the notes only. 398(a) covers real property (whether a money claim alone qualifies is for the courts); 398(c)(5) lets a damage claim in tort be tried where the tort happened.
  - 398(c): the consumer-contract definition was read wider than its "goods ... services ... debt" text. The $25,000 test is the total initially payable under the lease.
  - 411(a): it left out the new-trial extension (Rule 359(b); C.R.S. 13-6-311(1)(b)).
- Claude Code read each source and applied all eleven fixes. The rows stay NEEDS_REVIEW; a round 2 can follow.

## Lexis review C (2026-12-02)
- **Review C (20 court-layer rows: Weld, the Weld sheriff, Kit Carson, Denver; `lexis-review-2026-12-02-c.md`):**
  - 6 match (notes only), 11 had minor fixes, and 3 serious fixes. The serious ones all leaned on old rule text:
    - crt-co-weld-sc-service-advice and crt-co-weld-sheriff-prepaid-fees still quoted the 2001 Rule 504(b)(1) family-member bar ("a landlord's relative must not serve") in their notes, with 343ab4f's correction tacked on after. Both passages now quote the current 504(b) and 304(c) (any non-party aged 18 or older), and the appended corrections are gone.
    - crt-co-weld-sc-unserved-moved-defendant read the 2001 Rule 503(a) ("arising from a landlord/tenant relationship") as possibly letting a rent or damages claim be filed where the rental is. Rule Change 2008(17) narrowed it to "a security deposit dispute". The notes now quote the current rule; the cautious course is to file a rent or damages claim where the former tenant lives (lesson 6, matching the magistrate).
  - The Rules for Magistrates (C.R.M. 3, 5, 8, 9; C.R.S. 13-6-501(5)): a county court magistrate needs every party's waiver for trials, motions hearings, defaults, C.R.C.P. 355 judgments and post-judgment proceedings, and a county court waiver is never deemed from silence or a failure to appear. Contempt needs none. This reaches both Weld dockets (Division C), so crt-co-weld-money-magistrate-consent's notes were fixed too (outside the 20).
  - C.R.C.P. 306(a) counts any weekday the court is closed as a legal holiday when computing a county court period, counting backward for a step due before an event. Both closures rows now say so.
  - 15 VERIFIED. Six stay NEEDS_REVIEW: crt-co-weld-fed-cmo-trial-prep (the unpublished trial scheduling order), crt-co-weld-money-documents-and-review (C.R.S. 13-1-124, long-arm), crt-co-weld-money-original-contracts (C.R.S. 4-3-309 and 13-25-113), crt-co-kc-ao-2021-17-efiling (C.R.C.P. 121 § 1-26), crt-co-kc-ao-2019-a-district-civil-assignment and crt-co-weld-money-magistrate-consent (clerk questions in needs-taylor.md).
- **New Denver rows (NEEDS_REVIEW):** crt-co-den-lr-8-magistrates, crt-co-den-lr-7-set-aside-same-judge, crt-co-den-lr-6-advisement-60-days (Denver County Court local rules, Section I) and crt-co-den-jo-26-02-electronic-devices (Joint Order 26-2). Section II of the local rules covers only city ordinance infractions, so it has no row.
- **Claude Code's checks:** every fix was read against the saved rule, order or statute before applying it, and every quote in the four new rows was matched against its saved file (JO 26-2's signature page was read on the page image). Small changes from the report's text:
  - 13-22-311's example of compelling reasons now keeps both halves (costs above the relief sought, and earlier attempts that failed).
  - Kit Carson's 304(k) sentence now says the court extends the time on good cause.
  - The JO 26-2 row says civil cases are filed at the City and County Building, which a saved page supports, instead of saying they are heard there.
  - crt-co-weld-sc-default-set-aside-appeal now gives Lexis as the source of its 515(d) quote.
  - The report's optional small claims magistrate sentence for the Weld small claims rows wasn't added: no saved Weld source says a magistrate hears Weld small claims, so it's a clerk question.
- **Lesson:** the same as Review B's. A correction tacked onto a stale quote leaves the row contradicting itself, so replace the stale passage instead.

## New rows, round 2 (2026-12-02)
Check of ten new rows: the four statewide rows (round 2), the two Kit Carson sheriff rows (round 2) and four Denver rows (first check) (check-new-rows-2026-12-02-r2.md): one serious, eight minor.
- **Serious:**
  - Kit Carson sheriff: the fee sheet lists "Summons/Complaint" and "Evictions" ($100 plus mileage) separately and never says what "Evictions" covers. Both rows now say so and tell the landlord to ask the Sheriff's Office (719-346-8934) what the $100 covers. The caps stay: serving a civil summons, an eviction summons included, is actual expenses up to $35 for each party served (30-1-104(1)(a.5)); the writ is up to $200 (gg).
- **Minor:**
  - Kit Carson: the statute texts the rows rely on are now in `quote`, and the duplicate "CORRECTED" sentence is gone.
  - 398(c): 398(a) and (c)(3)(D) added to `quote`; "signed or entered into by any defendant".
  - 398(d): the court's own-motion dismissal keeps its trigger (no venue facts stated, or facts showing the county is wrong); 398(c)(3)(C) and 355(a) quoted.
  - 411(a): 359(a) quoted; the 13-40-118 example adds the continuing rent deposit during the appeal.
  - Denver LR 8: C.R.M. 5(b)-(c) and 13-6-501(5) both stated and quoted; whether a magistrate may act on contempt in a county court case no one has waived is for the courts.
  - Denver LR 7: the fraud ground is the other party's misconduct, and Rule 360(b) reaches any final judgment, including a 355(a) default on the appearance date.
  - JO 26-2: the courthouse parenthetical now rests on the district's page (traffic and civil matters, no mention of evictions or small claims), and the media and law-enforcement exceptions are stated.
- Claude Code read each fix against its source (the sheet image, the saved rules and order, the 2026 C.R.S.) and applied all nine. The rows stay NEEDS_REVIEW for round 3. crt-co-den-lr-6-advisement-60-days and co-rule-306-a-time-computation were sound and weren't edited.

## Pilot comparison fixes (2026-12-02)
From the misses in `pilot-comparison-CO.md` (section 2). Claude Code read each source before changing a row: the compiled rules on Lexis (`rules/lexis/`, current through October 12, 2026), `rules/Rule_Change_2006-04.pdf` and its correction, the 2026 C.R.S. (title 13), and the saved Weld pages. Each edited row's notes say "Pilot comparison fix 2026-12-02 (rule 80: read against the source)."
- **Miss 2 (JDF 248 service):** `co-form-jdf248-service-15-days-not-self` no longer quotes the 2001 Rule 504(b)(1) family-member bar. Its mesh note now quotes the current 504(b) and 304(c) (any person 18 or older who isn't a party, anywhere in the United States), and the row says the rule is wider than the guide and controls. It also says the guide's sheriff "where the Defendant lives or works" would be an out-of-state sheriff for a tenant who has moved. The row stays NEEDS_REVIEW.
- **Miss 3 (stale notes):**
  - `crt-co-small-claims-service` pointed to "C.R.C.P. 503; court-rules agent". It now points to 504(c)(1): the clerk mails to "the address supplied or designated by the plaintiff", with no in-state limit in the text, and personal service may be made anywhere in the United States (304(c)).
  - Rule Change 2006-04 has been saved and read. It amends C.R.C.P. 4, 304 and 504 only (504(b) and (c)(3)), and its correction fixes a typo in Rule 4(f). The "listed but not saved" sentence is replaced in the nine small claims rows that carried it (503(b), 506(a), 509(a), 509(b)(3), 510(a), 511(a), 515(a), 517(a), 519). In `co-rule-504-a-small-claims-service-15-days` it's replaced with what the order changed, and the "read 2006-04 before relying" sentence is gone. "Probably 504(c)(1)-(2)" now says Lexis confirms the numbering.
  - `crt-co-fdcpa-collector-venue`: Rule 398 is read (`co-rule-398-c-county-civil-venue`), and 398(c)(3)(D) defers to 15 U.S.C. 1692i.
  - The search for other settled "not read" notes turned up six more, all fixed:
    - `co-rule-398-c-county-civil-venue`: 1692a(6) and 1692i are read in the federal rows.
    - `co-rule-503-a-small-claims-venue`: "confirm on Lexis before VERIFIED" was already done.
    - `crt-co-form-jdf107b-interrogatories`: the "69/369 not read" sentence came before the later note that 369 was read.
    - `crt-co-kc-sheriff-service-fees`: its round 1 list still described the family-member bar as a fix. It now says that fix was undone.
    - `crt-co-county-court-civil-limit` and `crt-co-county-court-venue-by-rule`: Rule 398 is now quoted in `co-rule-398-c-county-civil-venue`.
    - `crt-co-fed-appeal-stay-rent-deposit`: Rule 411 is now in `co-rule-411-a-notice-of-appeal-bond`.
  - Other statutes-layer pointers to the "court-rules agent" have no row yet and were left alone: the JDF demand, complaint and summons forms, C.R.C.P. 4, 301-411 generally, 512, 54(h)/354(h) and 103.
- **Miss 1 (new row, NEEDS_REVIEW):** `co-rule-small-claims-venue-check-before-filing` (venue-moved-tenant) says what to check before filing against former tenants, and it quotes 13-6-411.5(1)-(3) and Rules 503(a), 515(a) and 398(c)(1):
  - A defendant's residence, regular work, higher-education studies or business office must be in the county on the filing date.
  - The court checks venue before a default and won't enter judgment otherwise.
  - The deposit exception (13-6-411.5(2), worded more narrowly in 503(a)) is covered. Whether damage beyond the deposit qualifies is for the courts, with the cautious course stated.
  - Where no Colorado county qualifies, the row points to the county court route under 398(c)(1).

  The row says no more than the rows it draws on, which its notes list.
- **Miss 4 (new row, NEEDS_REVIEW):** `co-rule-511-b-small-claims-magistrate` (small-claims-procedure) covers the small claims magistrate. It quotes C.R.C.P. 511(b), C.R.S. 13-6-405 and C.R.M. 3(f)(3), 5(f), 8(b)(1)(C) and 9:
  - A magistrate may hear small claims, with a judge's powers except under C.R.M. 5.
  - The statute provides for small claims magistrates in Class A and Class B counties (Weld is Class B, 13-6-201(2)).
  - No consent is needed. A party may object in writing, with the magistrate, seven days before the first scheduled trial date, and the case then goes to a judge.
  - The judgment is the court's and is appealed the same way.

  13-6-501(5) is stated only as the contrast with county court, where every party must waive. Whether a magistrate hears Weld small claims stays a clerk question. The Weld small claims rows don't point to the new row yet.
- **Miss 6 (one sentence):** `crt-co-weld-clerk-no-email-fax` now says a self-represented small claims plaintiff in Weld may file on paper with the clerk. The sentence rests on two things:
  - the statewide E-Filing for Non-Attorneys page (DR and eviction cases only, quoted in `crt-co-weld-ao-13-06-county-civil-efile`, read again);
  - the row's own "No email or fax pleadings accepted".

  It doesn't rest on AO 13-06. Paragraph 1 was read, and the order covers county court civil cases "designated with a 'C' in the case number". No saved source says whether that reaches small claims. So the sentence went on the clerk row, not the AO row. The row stays NEEDS_REVIEW.
- **Not done:** miss 5 (how a case ended for venue is closed) and miss 7 (the 398 rows' second check) weren't in this pass.
- **Status:** no verification_status changed. The VERIFIED rows that were edited had only their notes changed.

## Round 3 fixes and close (2026-12-02)
From `check-court-rows-2026-12-02-r3.md`, the last independent check round (15 rows, 14 minor findings, "No serious errors"). Claude Code read each fix's source before applying it (rule 80): the 2026 C.R.S. (13-6-411.5, 13-6-413, 13-40-118, 30-1-104, 24-11-110, title 38 part 1), the saved Lexis rules (503, 515, 359, 398, 511, C.R.M. 5, Denver LR 6-8), the Kit Carson sheet images, the JO 26-2 OCR, the Weld court page, money memo, E-Filing for Non-Attorneys page and AO 13-06, and JDF 248. Edits were made with a csv script after a byte-exact round-trip check, each old text asserted to occur once in its cell.
- **Applied as written:** findings 1-11, 13 and 14.
- **Applied with a wider wording, finding 12** (`crt-co-den-jo-26-02-electronic-devices`): the check's "used only by the Mayor's office or City Council" leaves out the Parr Widener Community Room, which the order lists without tying to either, and the order's "so long as the use ... does not interfere with or disrupt the business of the Courts". The rule now gives the order's own list and condition.
- **Finding 1 applied to `co-rule-503-a-small-claims-venue` too** (targeted fix): "The statute above the rule" and "the statute controls" are out; Rule 515(a) is quoted and cited; which controls where the statute and the rule differ is for the courts, with the cautious course already in the row. Its rule text changed, so it went to NEEDS_REVIEW and was closed after the re-read. The word-for-word difference is recorded in the notes of both venue rows:
  - general rule: same four grounds; the statute opens "Except as provided in subsection (2)" and words and orders the grounds differently;
  - exception: the statute covers restrictive covenants and "actions arising under part 1 of article 12 of title 38 ... including, but not limited to, ... claims for the recovery of a security deposit or for damage to property arising from a landlord-tenant relationship", brought where "the defendant's property that is the subject of the action is situated"; the rule covers restrictive covenants or an action "arising from a security deposit dispute", brought where "the subject real property is located";
  - waiver: the statute's defendant "shall be deemed to have waived any objection to the place of trial permitted under this section"; the rule's (503(b)) "agrees to the place of trial".
- **Other rows:** a search of every staging file's `rule` column found no other row that sets 13-6-411.5 against Rule 503 as "the statute controls". The other "the statute controls" sentences (in about 15 rows) weren't reviewed in this pass and were left alone.
- **VERIFIED 2026-12-02 (16):** co-rule-398-c-county-civil-venue, co-rule-398-d-venue-objection-timing, co-rule-411-a-notice-of-appeal-bond, co-rule-306-a-time-computation, co-rule-small-claims-venue-check-before-filing, co-rule-511-b-small-claims-magistrate, co-form-jdf248-service-15-days-not-self, co-rule-504-a-small-claims-service-15-days (already VERIFIED; note added), co-rule-503-a-small-claims-venue, crt-co-kc-sheriff-service-fees, crt-co-kc-sheriff-writ-fee, crt-co-den-lr-8-magistrates, crt-co-den-lr-7-set-aside-same-judge, crt-co-den-lr-6-advisement-60-days, crt-co-den-jo-26-02-electronic-devices, crt-co-weld-clerk-no-email-fax. Each row's quotes match the source, its rule is no wider than its sources, and nothing it relies on is unread. Questions only a court could settle (which of 13-6-411.5 and Rule 503 controls; the damage, late fee and pet rent exception; a money claim "affecting real property"; a lease as a "consumer contract"; magistrate contempt without a waiver; the magistrate reach of Denver LR 6 and 7; the Kit Carson notary and per-page charges) are stated in the rules as for the courts, with the cautious course.
- **crt-co-weld-clerk-no-email-fax closed, not left open:** whether AO 13-06 reaches the small claims division is still unanswered, but the row doesn't depend on it. AO 13-06 paragraph 3 says "A party who is not represented by an attorney shall continue to file documents in the traditional paper format until further notice", so a self-represented plaintiff files on paper either way; JDF 248 Step 1(b) says "Bring the form to the courthouse to file."
- **Still open:** none of the rows this check covered. Unread items named in their notes (C.R.M. Chapter 38 Rule 3 and C.R.S. 18-9-111 and 18-9-117 for JO 26-2; the Lexis annotations on indigent appellants for Rule 411; Kit Carson's two unopened Sheriff pages) aren't relied on by any rule.
- `python3 scripts/legal-tracker/check-court-research.py CO`: "CO: 151 courts, 247 rule rows / OK".

## Pilot-miss rows, round 1 (2026-12-02 afternoon)
- **Rows checked:** `crt-co-refile-after-venue-dismissal` (13-80-111), and two new rows from Taylor's case: `co-rule-small-claims-tenant-residence-unknown` (before filing) and `co-rule-small-claims-tenant-left-state-after-filing` (after a failed Colorado service). The fresh agent's report is `check-pilot-miss-rows-2026-12-02-r1.md`.
- **Serious, fixed:** both new rows stated the residence rule without the property-county exception (13-6-411.5(2); 503(a)), and their 13-6-411.5(1) quotes left out "Except as provided in subsection (2)" with no elision mark. Both now open with the exception. The after-filing row's default sentence now states 515(a)'s precondition, not an outcome.
- **Minor, fixed:**
  - "each" changed to "any" defendant.
  - "only by appearing" changed to the rules' wording.
  - A refused certified-mail notice is still service (504(c)(2)).
  - 13-80-111 is limited to Colorado's article 80 periods and applies only to a dismissal on those grounds.
  - The service sentence now covers 304(d)(1), (e) and (g), and 515(a)'s proof of service.
- **Optional, adopted:** the clerk's notices go to the address you supply; the constitutional limit is named in the "for the courts" hedge; a pointer to 13-80-118 and the tolling row; the 398(c)(3) note; the refiling row's open question is now whether a given dismissal was on venue grounds (annotation leads in the notes, not read).
- **Read before fixing:** Claude Code read the cited text (13-80-111, 13-80-118, C.R.C.P. 304(c)-(g), 504(c)) before applying the fixes. Round 2 follows.

## Pilot-miss rows, round 2 (2026-12-02 afternoon)
- The report is `check-pilot-miss-rows-2026-12-02-r2.md`. The reader is new and didn't read round 1.
- **Serious, fixed:** the after-filing row's refiling sentence dropped 13-80-111's condition that the first case was filed in time. It is restored.
- **Minor, fixed:**
  - "Doesn't extend another state's time limit" is replaced with "depends on that state's law". The statute is silent on that point.
  - "Which may show" replaces "which shows".
  - The refiling row's text now carries the "for the courts" hedge and the cautious count from the order's date. It also says the new case needs its own proper venue.
  - The residence row also asks about work, school or a business office.
  - The after-filing row:
    - adds the waiver (13-6-411.5(3));
    - adds 304(e)'s three findings;
    - lists 304(d)(1)'s workplace people in full;
    - adds concealment and "don't count on" tolling (13-80-118);
    - adds that the trial stays on its date unless continued (512(a), read);
    - is rewritten in four sections for length.
- **Not taken:** round 2's suggested split of the residence row reworded the waiver as "only by appearing". Round 1 had removed that wording as going beyond the text, so the split kept round 1's wording. Round 3 follows.

## Pilot-miss rows, round 3 and close (2026-12-02 afternoon)
- The report is `check-pilot-miss-rows-2026-12-02-r3.md`, by a new reader. Nothing Serious. The refiling row was clean.
- **Minor, fixed:**
  - The residence row's exception now names damage claims arising from a landlord-tenant relationship.
  - The after-filing row:
    - uses the statute's four venue grounds in full;
    - gives 304(e)'s other conditions (no 304(f) mail or publication; "appropriate under the circumstances") and the court's order to mail;
    - limits concealment after accrual to "while not subject to service of process" (13-80-118);
    - says "arising from that ownership, use or possession";
    - marks the cut quotes with "[...]";
    - takes its effective date from 304(g), 2020-04-17.
- **Read before closing:** Claude Code read the round 3 edits against the source (rule 80).
- **Status:** all three rows are VERIFIED.

## Review D: forms rows closed (2026-12-02 evening)
- **Why a review, not a fourth check round:** the rows had already had their check rounds. They were held until the pilot comparison, and some were checked before the compiled rules were read. Review D reads each open row against the current saved text: the form, the 2026 C.R.S., the CJDs and the Lexis rules. It flags stale rules or notes.
- **Forms:** report `review-d-forms-2026-12-02.md`. 18 rows: 10 ready, 8 minor fixes, none serious or blocked.
- **Fixes:**
  - CARES 30-day pointers on the two JDF 99 B rows.
  - JDF 99 C's stricter move-out date.
  - The JDF 104 affidavit isn't required by 38-12-507(2)(b); one quote was reordered.
  - The 13-40-113(4)(a) exceptions. The report missed the remote-disconnection ground, which Claude Code added.
  - JDF 91 is named.
  - 13-40-122(1)(a), (a.5) and (b) are separated.
  - JDF 205's fee list is now given as the form's. CJD 98-01 IV and III state the law.
- **Read before applying:** Claude Code read 13-40-113(4)(a), 13-40-122(1), 15 U.S.C. 9058(c), 38-12-507(2)(b), 38-12-1303(3), CJD 98-01 III and IV, C.R.C.P. 316.5(b) and the JDF 205 text.
- **Status:** all 18 forms rows are VERIFIED.

## Review D: Weld rows closed (2026-12-02 evening)
- **Report:** `review-d-weld-2026-12-02.md`. 35 rows: 21 ready, 14 fixes (2 serious), none blocked.
- **Serious, fixed:**
  - **magistrate-consent:** the PPJ is the plaintiff's consent, not "a party's". The rule now states C.R.S. 13-6-501(5): every party must waive on the record, and the statute controls. It also states C.R.M. 3(f)(2). The clerk question no longer holds the row.
  - **tagged-orders:** C.R.C.P. 305.5(q)(3) and 121 § 1-26(15)(c) say a non-editable proposed order "shall be rejected", and CJD 11-01's discretion can't excuse that. Whether a tagged stipulation is a "proposed order" is for the courts. The cautious course is a separate editable proposed order.
- **Minor, fixed:**
  - Wording that was softer or firmer than the memo: attorney fees ("favorably consider"); bankruptcy ("please state"); continuance (an unopposed motion is also allowed); interpreter ("may").
  - The 5-12-106(1) personal-injury exception.
  - AO 13-06's court field is now Weld County Court.
  - The C.A.R. 7 $250 is attributed to the order's 2020 quotation.
  - AO 11-01: the requester's 90-day attestation.
  - Notes: 303(b); 113(4)(a.5); 304(k)'s ending; 4-3-309 read; AO 13-06 para. 4 controls for negotiable instruments.
- **Added from the Denver review:** `crt-co-weld-sc-trial-day-mediation` now states C.R.S. 13-22-311 (read whole; a county court is a court of record, 13-6-102). Whether the trial-day program is a referral under it is for the courts.
- **Read before applying:** Claude Code read C.R.S. 13-6-501(5), 13-40-113(4)(a.5), 13-22-311 and 13-6-102; C.R.M. 3(f)(2); C.R.C.P. 305.5(q)(3) and 121 § 1-26; the money memo; AO 13-06 and AO 11-01.
- **Status:** all 35 Weld rows (34 court, 1 sheriff) are VERIFIED.
- **Still open, but no row depends on them:** the unpublished trial scheduling order; how Weld gets a non-appearing defendant's waiver (clerk); C.R.C.P. 121 § 1-11 and the current C.A.R. 7 (not saved).

## Review D: Denver and Kit Carson rows closed (2026-12-02 evening)
- **Report:** `review-d-denver-kit-carson-2026-12-02.md`. 27 rows: 15 ready, 12 fixes (1 serious), none blocked.
- **Serious, fixed:** `crt-co-den-sc-mandatory-mediation` now states C.R.S. 13-22-311, with the same text as the Weld trial-day row:
  - no referral where a party claims abuse and won't mediate;
  - a five-day objection for compelling reasons;
  - no party may be barred from proceeding for not paying the mediator.
  - Whether the program is a referral under 13-22-311 is for the courts.
- **Minor, fixed:**
  - **Charter row:** it now names Denver County Court's local rules (1995), which give way to statute and Supreme Court rules. Rule 520(c) is cited from the compiled text.
  - **Transcript row:** the "abandoned" consequence is attributed to the court page.
  - **Records:** the 13-40-110.5(3) suppression end is added.
  - **Sheriff:** billing accounts "may be set up"; the percentage fee's conditions are added.
  - **Venue:** Rule 503(a)'s narrower wording is added beside the statute.
  - **Joint orders:** JO 26-1 and 26-2 are read and stated.
  - **Kit Carson transcripts:** CJD 05-03 (amended effective 2026-11-01) is read. The statute controls over VI.D.2.b and VI.D.3 in a small claims appeal (13-6-410).
  - **Kit Carson provisions:** renumbered to VI.D.1.b, VI.F.4 and VI.G.3.
  - **Magistrates:** the full no-consent list in C.R.M. 6(c)(1).
- **Changed from the report:**
  - Row ids were kept out of the rule text.
  - The CJD 05-03 Appendix A per-page figures weren't stated. The table's columns don't extract cleanly, so the row points to Appendix A instead.
- **Read before applying:** Claude Code read CJD 05-03 VI.D, C.R.M. 6(c), 13-40-110.5(3), 13-22-311 and 13-6-102.
- **Status:** all 27 rows are VERIFIED.
- **Still open, no row depends on it:** whether the 13th JD magistrate sits in Kit Carson County Court or small claims (clerk); Denver Sheriff's Civil Processes page.

## Review D: statewide rows closed; every staged row VERIFIED (2026-12-02 evening)
- **Report:** `review-d-statewide-2026-12-02.md`. 30 rows: 8 ready, 22 minor fixes, none serious or blocked. The reviewer wrote the 29 exact replacements to a fixes file in the session scratchpad. Claude Code read every rule, quote and citation change before applying it.
- **Fixes:**
  - **Fees from July 1, 2027:** the 2027 versions of 13-32-101(1) and 13-71-144(1) change the fees, and 13-32-101(10) adds a $10 court security surcharge (read). Both fee rows say to recheck then. JDF 100's $95 floor settles the landlord's FED fee step.
  - **Garnishment:** the fee is $45 for each garnishee (13-32-104(1)(j)). The $20 satisfaction line is now in the quote.
  - **CJD 23-03:** the IV.D deviation conditions; 13-40-113.5 is county court only and gives each party the choice.
  - **Mediation:** the tenant's waiver, which can't be in the lease (13-40-110(1)(b)).
  - **JDF 102:** only a Spanish copy is posted; Rule 312.5(a) requires an appearance at the summons date; 13-40-110.5(3)(b).
  - **Writs:** the (a.5) exception to the 48-hour rule; the landlord's pet duties under 122(2.5)(a)(III); the (a.5) statement.
  - **JDF 250:** "rent alone", with the deposit-balance question for the courts; Rule 520(b)'s "first scheduled trial date".
  - **JDF 248:** 515(a)'s precondition; 8% unless a contract sets a rate (5-12-102(4)); Rule 511(a).
  - **JDF 99 A:** the exempt-agreement definition (13-40-104); 13-40-108's broader service.
  - Note and citation corrections on CJD 13-01, CJD 85-22 and 13-6-403.
- **Read before applying:** 13-32-101 (both versions of (1), and (10)); 13-32-104(1); 13-40-104 (definition); 13-40-108; 13-40-110(1)(b); 13-40-113.5(1); 13-40-122(2.5); 5-12-102(4); C.R.C.P. 312.5(a).
- **Result:** all 250 staged court rows are VERIFIED (`check-court-research.py CO`: OK).
- **Next:** merge staging into `court-rules-CO.csv` (Phase 3 close). Phase 4 waits for Taylor.
- **Clerk questions still open, no row depends on them:** the Weld default waiver; the Kit Carson magistrate; the Weld trial scheduling order. They are in needs-taylor.md.

## Merge into court-rules-CO.csv; pilot courts RESEARCHED (2026-12-02 evening)
- **Merge:** all 250 VERIFIED rows from the seven staging files are now in `court-rules-CO.csv` (LF), ordered by layer: federal 12, state-statute 56, statewide-rule 45, statewide-form 51, district 14, court 72.
  - Within a layer, rows keep their file order.
  - Columns are unchanged.
  - Every id is unique.
  - Each row read back from the written file matched its source row.
  - Line breaks inside cells from the CRLF files were normalized to LF.
- **Staging files removed** with `git rm` (git history keeps them). Earlier check reports and log entries that name `staging/...` are history. The rows' `notes` were left as written.
- **courts-CO.csv:** the nine pilot courts (Weld, Denver and Kit Carson: district, county and small claims) went from CHECKING to RESEARCHED, checked 2026-12-02. Each next_step gives its row count and what is still open.
  - The 13th JD row says only Kit Carson County was checked: the district's orders reach all seven counties, but each county's own court and sheriff are Phase 4.
- `check-court-research.py CO`: "CO: 151 courts, 250 rule rows / OK".
- **Phase 3 (pilot) is closed for court research.** Phase 4 waits for Taylor's go-ahead.
- **Open, no row depends on them:** the three clerk questions in needs-taylor.md.
- **For wrap-up:** docs/court-research.md's "Files" section doesn't describe the staging step. Note there that staging files merge into `court-rules-<ST>.csv` once every row is VERIFIED.

## Phase 4: the queue in busiest-first order (2026-12-02, 9:20 PM)
Taylor gave the go-ahead for Phase 4 at 9:12 PM.
- **Source:** the Judicial Branch's FY2024 Annual Statistical Report, Table 32, "County Court Civil Filings by Case Type", the Forcible Entry and Detainer (FE) column (`https://www.coloradojudicial.gov/sites/default/files/2025-06/FY2024-Annual-Statistical-Report.pdf`, linked from the Annual Statistical Reports page; FY2024 is the latest listed). Saved with its SHA-256 in `~/court-corpus-build/CO/phase4-order-2026-12-02/`. The parsed FE figures sum to 41,482, the table's State Total.
- **Order:** `phase4-order-CO.csv`, 61 units, by FY2024 eviction filings, highest first. A court with more than one location (Arapahoe at Centennial and Littleton, Larimer and Loveland, Boulder and Longmont, Garfield and Rifle, Eagle and Basalt, Montrose and Nucla, Rio Blanco at Meeker and Rangely) is counted as one county. The first unit in each district not yet read is "new district plus first county" (20), and the rest are "county only (district read)" (41), as the pilot projection expected. Denver County Court isn't in the table (it sits outside the state system), and it's already researched with Weld and Kit Carson.
- **Top ten:** Arapahoe (10,232), Adams (7,943), El Paso (7,245), Jefferson (4,130), Larimer (1,940), Douglas (1,888), Boulder (1,423), Pueblo (1,233), Mesa (682), Broomfield (557).
- **District numbering:** the FY2024 table lists Douglas, Elbert and Lincoln under the 18th. The queue, built in Phase 1 from the Branch's current court list, has them in the 23rd. The queue's district is used for the unit kind. When the 23rd's unit runs, read its own page for when it took them over.
- **Not used:** renter-occupied homes by county. The plan names it only as a fallback when the Branch publishes no case counts.

## Arapahoe County Court and 18th JD (2026-12-02, Phase 4 unit 1, started)
Phase 4, unit 1 (busiest first). 28 rows in `staging/court-arapahoe.csv`, all NEEDS_REVIEW, last checked 2026-12-02: 21 court layer (Arapahoe County Court 16, its Small Claims Division 5) and 7 district layer (18th JD chief judge orders and policies; court "18th Judicial District, District Court"). Every quote was machine-checked against the saved text (whitespace and quote-mark normalization; the one scan's quotes are from OCR, see below). Only additions or differences from the statewide layers are drafted; statewide rows are pointed to by id. No independent check yet.

### Saved (`~/court-corpus-build/CO/courts/arapahoe/`, URL, UTC time and SHA-256 in `SOURCES.txt`)
- coloradojudicial.gov only, 33 requests, one at a time, first 2026-12-03T04:15:23Z, last 2026-12-03T04:26:13Z (UTC), no 403, 429 or 503, no `FAILURES.txt`. Text extractions in `arapahoe/txt/` (`pdftotext -layout` and plain), OCR in `arapahoe/ocr/`.
- Court pages: the Arapahoe County page, Virtual Courtrooms & Conferences, Judges and Staff, Collections & Payments (court fines only; no row), Self-Help Resources (its landlord-tenant link is coloradohousingconnects.org, not official; not fetched), both location pages.
- Court documents: Legal Notice About Eviction Cases (media/21533; the "Eviction Notice" link, media/6953, is the same file, same SHA-256), Additional FED/Eviction Resources (21746), the FED returns WebEx sheet (14223), County Civil Case? (money cases, 21535), Small Claims Basic Information (21536), Littleton County Court Filing Schedule (6959), Access to the Virtual Courtroom (20912; a district division's sheet, no row), How to Request a Hearing Transcript (20001), the 18th JD freelance court reporter policy (17528), the Self-Help flyer (16380). Several "PDF" links serve Word .docx files (6959, 20912, 17528, 20001); text read from `document.xml`.
- Chief Judge Orders and Directives listing for the district (topic 11), all 5 pages (about 45 orders). Fetched 9: CJO 25-01 (adopting prior orders for the new Arapahoe-only district), 25-05 (mandatory attorney e-filing), 26-02 (closures), 23-09 (magistrates), 17-02 (exhibits), 16-08 ($10 balances; fines and costs only, no row), 14-04 (traffic dismissals, no row), 12-09 (official transcripts; a scan, OCR'd at 300 dpi, quotes from the OCR to be checked against the page images in round 1) and the Second Amended AO on reported vs. recorded cases. The rest are criminal, juvenile, grand jury, bond, public administrator, jury, weapons or appointment orders by title.

### Findings
- **The 18th JD is Arapahoe only since January 14, 2025** (Douglas, Elbert and Lincoln went to the 23rd). CJO 25-01 says which earlier orders survive; anything not on its list is no longer in force (`crt-co-18jd-cjo-25-01-arapahoe-only`). Older orders still name four counties.
- **No 18th JD local rules:** none on the court pages, and the site search for "18th judicial district local rules" returned "No results found." (`search-18th-local-rules.html`). The chief judge orders are the district layer (as in Weld and Kit Carson).
- **Evictions and money cases are at the Littleton courthouse** (1790 W. Littleton Blvd.); small claims must be filed there. FED returns Mon, Tue, Thu, Fri at 9:30 a.m. (80 new cases per firm per day); money returns Mon, Wed, Fri at 10:00 and 2:00 (50 per attorney per day). The FED return is not a hearing: a WebEx room is open for questions, and a contested case gets a Notice of Hearing.
- **Small claims mediation is ordered,** set up by the plaintiff, $60 a side to the mediator (Weld's is a free trial-day volunteer; Denver's magistrate refers).

### Where a court practice and a rule above don't mesh (each row quotes both or points to the statewide row; the rule above controls)
1. `crt-co-arap-fed-return-not-hearing`: a mailed answer "must arrive at the court before your Summons date" vs. Rule 312.5(a) and 13-40-113(1) (on or before / at or before the day).
2. `crt-co-arap-fed-default-no-attend`: "if you do not attend, a default judgment will be entered" vs. 13-40-113.5(2) (no default for a remote party's disconnection).
3. `crt-co-arap-fed-continuances`: "No continuances are allowed unless the landlord agrees" vs. 13-40-113(4)(a) (good cause, justification, tenant waiver, disconnection) and 13-40-114.
4. `crt-co-arap-fed-writ-wait`: the notice's 10/30 days drops 13-40-122's conditions (48 hours, from judgment, the small-landlord and substantial-violation exceptions, daytime). A summary, not a conflict.
5. `crt-co-arap-money-return-answer`: mail "at least seven days prior" and "not accepted and filed into the case until fees are paid" vs. Rule 312(a)'s on-or-before.
6. `crt-co-arap-virtual-prior-approval`: virtual appearance only with prior approval vs. 13-40-113.5(1)(a) in evictions (and Rule 343(i)).
7. `crt-co-arap-sc-venue-where-property`: "where the property is located" vs. 13-6-411.5 and Rule 503(a) (property county only for a deposit or covenant case). **Lesson 6:** a landlord following the sheet could file a rent-and-damages claim against a moved tenant in Arapahoe small claims where venue isn't proper. Round 1 must read 13-6-411.5(2) in full (its text mentions "damage to property arising from a landlord-tenant relationship").
8. `crt-co-arap-sc-basic-limits`: "8% compounded annually" without 5-12-102's written-contract exception.
9. `crt-co-arap-transcripts-no-audio` and `crt-co-18jd-cjo-12-09-certified-transcripts`: no audio copies vs. 13-6-410 (small claims appeal on the tape recording).
10. `crt-co-arap-sc-service-mediation`: the $60 mediator fee "unless you are declared indigent" beside CJD 98-01 (only State costs are waivable); how it works is a clerk question.

### Not reached or not found (what's left to do)
- **Arapahoe County Sheriff civil process page** (arapahoeco.gov): not linked from any court page read, so not fetched. Find its link (or have Claude Code fetch it) before sheriff rows.
- Not read: BBP 17-03 and 14-02 (exhibits), BBP 22-01 (outstanding court registry funds), BBP 12-04 (civil jury reimbursement), the 2016 AO on exemption from e-filing: listed in CJO 25-01 but not posted on the listing. The Spanish versions of the court pages. Find Dockets, the ODR mediator roster.
- Statute and rule cross-checks the rows flag for round 1: 13-40-114 and C.R.C.P. 338 (eviction jury, `fed-jury-money-only`), 38-12-507 (habitability registry deposit, `fed-habitability-registry`), Rule 312.5(b)-(c) timing (`fed-service-challenge`), 13-6-411.5(2) (`sc-venue-where-property`), 13-5-123.2 (the district split), the $50 attorney scanning fee against the fee schedule and CJD 11-01, CJD 05-03, the Colorado Rules for Magistrates (Lexis).
- Then the independent check, rounds 1-3 (SOP rule 80), and a spot-check of about five high-stakes rows (venue, continuances, default, return date, transcripts).
- Clerk questions (for `needs-taylor.md` at wrap-up; not written there in this pass): whether an emailed money-case answer is filed on the day sent; who the small claims mediators are and how the indigent exception to the $60 fee works; whether BBP 14-02 still governs small claims exhibits; whether a recording is released for a small claims appeal under 13-6-410.

### Check
- `python3 scripts/legal-tracker/check-court-research.py CO`: OK (CO: 151 courts, 278 rule rows).
- **Usage (Claude Code):** the unit 1 agent used 175,241 tokens and 46 tool calls in 11.6 minutes (9:14 to 9:26 PM). Its four clerk questions are now in needs-taylor.md.
- **District split confirmed:** per the agent's reading of CJO 25-01, the 18th JD has been Arapahoe County only since January 14, 2025. This settles the Phase 4 order's district-numbering note; round 1 rereads the order.

## Arapahoe rows: round 1 (2026-12-02, 9:33 PM)
- Report: `check-arapahoe-2026-12-02-r1.md`. All 28 rows checked: 20 OK, 5 MINOR, 3 SERIOUS. Quotes verbatim (CJO 12-09 against the page scan); every statewide id exists; CJO 25-01 supports every "adopted" claim but BBP 14-02's.
- SERIOUS: `crt-co-arap-sc-venue-where-property` (13-6-411.5(2) reaches "damage to property arising from a landlord-tenant relationship"; waiver under (3) and Rule 503(b) missing), `crt-co-arap-fed-jury-money-only` (possession jury is for the courts, 13-40-115(2), Rule 338), `crt-co-arap-fed-habitability-registry` (38-12-507(2)(c), (2)(g)(I): no deposit to raise the defense).
- **Fixes not applied tonight:** the window ends at 10 PM, and each fix needs the statute read by Claude Code first. Next research day: read 13-6-411.5, 13-40-113(4), 13-40-115(2), 38-12-507(2), C.R.C.P. 312.5 and 338, apply round 1, then rounds 2-3.
- **Statewide venue rows checked by Claude Code (9:36 PM):** `crt-co-small-claims-venue`, `co-rule-503-a-small-claims-venue`, `co-rule-small-claims-venue-check-before-filing` and `co-rule-small-claims-tenant-residence-unknown` already carry 13-6-411.5(2)'s wider wording (deposit recovery and damage to property arising from a landlord-tenant relationship), and the first two the waiver. Only the Arapahoe row was narrower; no statewide fix.
- Usage: the round 1 checker ran 9:27 to 9:33 PM.

## Arapahoe rows: round 1 fixes applied (2026-12-03)
- Claude Code read each source in the official text before editing (rule 80): C.R.S. 13-6-411.5(1)-(3), 13-40-113(4)(a) and (a.5), 13-40-115(2), 38-12-507(2)(a)-(d) and (2)(g)(I) (C.R.S. 2026); C.R.C.P. 312(a), 312.5(b)-(c), 338(a)-(b). Round 1's quotes match.
- Applied all 3 SERIOUS and 5 MINOR fixes as written in `check-arapahoe-2026-12-02-r1.md`. Two wording changes by Claude Code: the habitability row's last sentence says the 38-12-507(2)(d) documentation is given "when the other side asks" (the statute ties it to a 13-40-111(6)(b) request); the venue row drops "(lesson 6)" from `rule` (a team note).
- `crt-co-18jd-cjo-17-02-exhibits`: the BBP 14-02 doubt is now "not published" in notes, not a clerk question (no clerk questions, 2026-12-02).
- **No statewide court row for 38-12-507(2):** the lease library's VERIFIED `edu-rent-into-court-co` already states it (no bond, no expense, no prior remedy; registry payment within 30 days after the amount is set). After round 2, set `lease_row` on `crt-co-arap-fed-habitability-registry` to it.
- Round 2 started 2026-12-03 (`check-arapahoe-2026-12-03-r2.md`).
- Usage: weekly usage 0% at the session's start (sent by the LLT Research app).

## Arapahoe rows: rounds 2 and 3, spot-check, merge (2026-12-03)
- **Round 2** (`check-arapahoe-2026-12-03-r2.md`): 15 OK, 12 MINOR, 1 SERIOUS. The serious one: the venue row dropped 13-6-411.5(2)'s "the defendant's property". Whether a landlord suing a former tenant can use (2) at all is now stated as for the courts, with the cautious course. Claude Code read every source first (13-40-113(1)(a), 13-40-113.5(1) and (1)(c)(II), 13-40-114, 38-12-507(2)(d) and (h), 24-11-110, C.R.C.P. 338(c), C.R.M. 9) and applied all 13 fixes. Office questions are restated as not published, with the cautious course.
- **Statewide targeted fix:** `crt-co-delay-bond` said "require that party"; 13-40-114 says "require either of the parties". Corrected.
- **The habitability row** points to the lease library's `edu-rent-into-court-co`; no statewide court row was needed.
- **Round 3** (`check-arapahoe-2026-12-03-r3.md`, the last): 20 OK, 8 MINOR, 0 SERIOUS. Claude Code read the sources (13-5-119(1), 13-5-123.1(1), 13-5-123.2, C.R.M. 7 as amended Jan. 2, 2026, C.R.C.P. 6(a), 5-12-102(4)(a), 38-12-507(2)(d)(II)-(III) and (h)) and applied all 8.
- **Spot-check** by Claude Code against the official text: venue (13-6-411.5, Rule 503), continuances (13-40-113(4)), default (13-40-113.5(2)), return date (Rule 312.5(a), 13-40-113(1)) and transcripts (13-6-410, 13-6-311(2)'s 42 days). All match.
- **Merge:** the 28 rows are VERIFIED and in `court-rules-CO.csv` (district 7, court 21), read back after writing. The staging file was removed with `git rm`. The 18th JD, Arapahoe County Court and its Small Claims Division are RESEARCHED (checked 2026-12-03); their next_step lists what is open (the sheriff's civil process page; BBPs not posted). Guard: check-court-research OK.
- **Usage:** rounds 2 and 3 took about 200,000 and 176,000 agent tokens (6.4 and 6.0 minutes).

## Adams County Court and 17th JD (2026-12-03, Phase 4 unit 2)
Phase 4, unit 2 (busiest first). 14 rows in `staging/court-adams.csv`, all NEEDS_REVIEW, last checked 2026-12-03: 12 court layer (Adams County Court 11, six of them the Adams County Sheriff's practice filed under the court it serves, as in Weld and Kit Carson; its Small Claims Division 1) and 2 district layer (court "17th Judicial District, District Court"). Every quote was machine-checked against the saved text: each piece split on `[...]`, whitespace collapsed, curly quotes and dashes folded, and Unicode compatibility folding (the sheriff's PDFs print "ff" and "ffi" as ligatures). No scans (every file has a text layer of 20 words or more), so no OCR. Only additions or differences from the statewide layers are drafted; statewide rows are pointed to by id. No independent check yet.

### Saved (`~/court-corpus-build/CO/courts/adams/`, URL, UTC time and SHA-256 in `SOURCES.txt`)
- 24 requests, one at a time, at least 5 seconds apart, first 2026-12-03T21:15:24Z, last 21:21:47Z; no 403, 429 or 503, no `FAILURES.txt`. Text in `adams/txt/` (`pdftotext -layout` and plain `.raw.txt`; HTML main content as text). `adams/ocr/` is empty.
- coloradojudicial.gov (18): the Adams County page (topic 9); its Virtual Courtrooms, Judges and Staff, Bond Hearing Schedule, Cases of Interest (empty) and Justice Center location pages; the 17th JD WebEx sheet for all divisions (media/18160, rev. 10.18.26); the 2026 free legal clinics flyer (media/19981); the Statewide Housing Resources list (media/8456; outside organizations, no row); the Collections & Payments page for the 17th (court fines; no row); the Chief Judge Orders and Directives listing for Adams (topic 9), for Broomfield (topic 15, the district's other county, read only to look for district orders) and unfiltered; the Broomfield County page (only for its topic number); three site searches.
- Adams County Sheriff (6): adcogov.org/sheriff (redirects to the county's "Our County" page, which links the sheriff's own site); adamssheriffco.gov home, Civil Process page, Eviction Information page and PDF, Civil Fee Schedule (UA26) and the Civil Service Information Sheet. The page's contact form shows a CAPTCHA field; nothing was blocked.

### Findings
- **No 17th JD chief judge orders or local rules are published.** The listing returns no orders for Adams (topic 9) or Broomfield (topic 15), and the unfiltered listing shows none either; site searches for "17th judicial district local rules", "17th judicial district chief judge order" and "Adams chief judge order" return "No results found." (the site search also failed for Arapahoe's local rules, so it is weak evidence). The district layer is two statements the district publishes on the Adams page and flyer: no audio recordings except when required by law, and the shared collection clinic. No row for the absence; it is recorded here.
- **The court publishes almost nothing for landlords:** one courthouse (Justice Center, Brighton; clerk closed to the public 12 to 1 on the fourth Wednesday), a Residential Evictions section that only links statewide forms and outside help, a "Protection Orders & Small Claims" section that reads "Information to come.", and an "Adams Evictions Returns" WebEx room on the district's sheet. What the return date is, and which division hears evictions, aren't published; the rows send the landlord to the summons and the court's notices in the case.
- **The sheriff is the richest source:** service requests in person or by mail only, addresses must be in Adams County, prepaid fees within the 30-1-104 caps, zip-code mileage under Resolution 2014-116, a $200 writ fee from January 1, 2026, and an execution practice where the landlord hires movers, must be present and must clear the unit in about an hour or the deputy may cancel.

### Where a court practice and a rule above don't mesh (each row quotes the practice and states the rule above; the rule above controls)
1. `crt-co-adams-sheriff-notice-periods`: the sheriff's "three days" for a rent demand and "ten days" for "bad tenancy" vs. 13-40-104(1)(d) (ten days residential), (1)(e), (e.5), (j), 13-40-107.5(3) (three days for a substantial violation) and part 13. **Highest stakes:** a landlord following the sheet serves a residential rent demand that doesn't meet the statute.
2. `crt-co-adams-sheriff-summons-service-sheet`: "not an immediate family member" (stricter than C.R.C.P. 304(c)); posting without 13-40-112(2)'s next-business-day mailing or (1)'s victim-survivor personal-service rule; C.R.C.P. 4 cited for county court.
3. `crt-co-adams-sheriff-writ-fee`: a flat $200 plus zip mileage, prepaid, no refund after scheduling vs. 30-1-104(1)(gg) (actual expenses up to $200 plus actual transportation costs, charged after a detailed accounting); whether a flat prepaid fee meets (gg) is for the courts.
4. `crt-co-adams-virtual-prior-approval`: prior approval for any virtual appearance vs. 13-40-113.5(1)(a) in county court residential evictions (and C.R.C.P. 343(i)).
5. Not a conflict, noted in the row: `crt-co-17jd-transcripts-no-audio` (no audio "except when required by law" beside 13-6-410's tape recording for a small claims appeal; whether the appellant gets a copy is for the courts).

### Read for the rows (official text on disk)
- C.R.S. 2026: 13-40-104(1)(c)-(j), 13-40-106(1)-(3), 13-40-112(1)-(4), 13-40-113.5(1)-(3), 13-40-122(1)-(4), 13-6-410; 30-1-104(1)(a)-(gg), (1.5), (2); 30-1-108; 30-1-116.
- C.R.C.P. 304(c)-(e) and (k) (`rules/lexis/crcp-304.txt`).
- Statewide VERIFIED rows taken as given and pointed to (not re-read against their sources): the notice, service, writ, remote, small claims, self-help and collection rows named in each row.

### Not reached or not found (what's left to do)
- Not fetched: the Prohibited Items sheet (media/16281), the Spanish pages, the statewide forms category, Find Dockets, the ODR mediator list, the transcript and records request forms (statewide), Adams County Resolution 2014-116 (county site), and the sheriff's Spanish form and Protection Order page.
- Not published (stated in the rows with the cautious course): what the Adams eviction return date is and which division hears it; Adams small claims practice (mediation, trial days); whether the 17th JD releases a recording for a small claims appeal.
- Left for the checker: whether the sheriff's "Demand" and "Notice" fees ($35 plus mileage) are for landlord notices and fall under 30-1-104(1)(a.5); whether its $66-an-hour deputy time for an "Order for Possession" reaches a writ of restitution or order of possession of premises ((gg)); C.R.C.P. 4(c) (not on disk) against the sheet's family-member line in a district court eviction.
- The mobile home paragraph of the sheriff's sheet is a park eviction (out of the app's scope); no row.
- Then the independent check, rounds 1-3 (SOP rule 80), and a spot-check of about five high-stakes rows (notice periods, summons service, writ fee, writ execution, virtual approval).

### Check
- Quote check: 0 missing pieces across 14 rows.
- `python3 scripts/legal-tracker/check-court-research.py CO`: OK (CO: 151 courts, 292 rule rows).

## Adams rows: round 1 (2026-12-03)
- Report: `check-adams-2026-12-03-r1.md`. 14 rows: 4 OK, 9 MINOR, 1 SERIOUS. All 55 quote pieces are verbatim; every id exists.
- **SERIOUS, `crt-co-adams-sheriff-notice-periods`:** the row cited 13-40-107.5(3), which is the definition; the three-day rule is (4)(a). It also said a three-day rent demand never meets 13-40-104(1)(d) for a residential tenancy, but employer-provided housing is residential and has three days. The (e.5) and (j) periods had dropped their three-day and five-day variants and (j)'s specific-conduct requirement, and the CARES Act 30 days was missing. The rule is replaced.
- **MINOR:**
  - The courthouse's interpretation line.
  - The return date's cautious course: attend.
  - The WebEx phone line.
  - Sheriff fees: 30-1-116(1)'s billing-account exception (30-1-106(2)), 30-1-105.5(2)'s multiple-papers fee, the 30-1-109 fee bill, and the full mailing address.
  - Summons sheet: the three-day notice and 13-40-115(1)-(2).
  - The transcripts sentence that contradicted itself.
  - The clinic's Zoom/Webex wording.
- Claude Code read every source before applying: 13-40-104(1)(d), (e), (e.5), (j) and (5)(c); 13-40-107.5(4)(a); 13-40-115(1)-(2); 30-1-105.5(2), 30-1-106(2), 30-1-109, 30-1-116(1). It also checked that the ids the new text names exist. All fixes applied.
- **Drafter's questions:**
  - The sheriff's $35 "Demand"/"Notice" fee has no 30-1-104 paragraph for serving a landlord's demand. Whether it is lawful there is for the courts, and no row states it.
  - The $66 an hour deputy time is tied on its face to orders for possession, attachments and levies, not to the writ of restitution.
  - C.R.C.P. 4 is not on disk.
- **Not checked:** Adams County Resolution 2014-116, which is not on disk.
- Round 2 started.

## Adams rows: round 2 (2026-12-03)
- Report: `check-adams-2026-12-03-r2.md`. 14 rows: 10 OK, 3 MINOR, 1 SERIOUS. Round 1's fixes are applied correctly; two of them brought in new problems, both fixed here.
- **SERIOUS, notice periods:** the CARES sentence now carries Arvada Vill. Gardens v. Garate, 2023 CO 24, ¶ 17 ("must give thirty days' notice before filing for FED in Colorado"). Claude Code read it on the saved opinion. The landlord line adds that no notice under 30 days works at a covered property.
- **MINOR:**
  - The return-date cautious course now names JDF 105's 48 hours for remote attendance.
  - 30-1-104(1)(j)'s custodial and transportation costs, read.
  - The repeated clinic date removed.
- Round 3 next.

## Adams rows: round 3, spot-check, merge (2026-12-03)
- **Round 3** (`check-adams-2026-12-03-r3.md`, the last): 13 OK, 1 MINOR, 0 SERIOUS. The minor fix restores "material" in the 13-40-104(1)(e) sentence ("contrary to any material condition or covenant"; read).
- **Spot-check** by Claude Code against the official text, all matching:
  - notice periods: 13-40-104(1)(d), (e), (e.5), (j); 13-40-107.5(4)(a); Garate ¶ 17;
  - summons service: 13-40-112(1)-(3);
  - writ fee: 30-1-104(1)(gg);
  - remote appearance: 13-40-113.5(1)(a);
  - sheriff fees: 30-1-104(1)(j), 30-1-105.5(2), 30-1-106(2), 30-1-116(1).
- **Merge:** the 14 rows are VERIFIED and in `court-rules-CO.csv` (district 2, court 12), read back after writing. The staging file was removed with `git rm`. The 17th JD, Adams County Court and its Small Claims Division are RESEARCHED (checked 2026-12-03); Broomfield is a later unit. Guard: check-court-research OK.
- **Usage:** drafting took 237,000 agent tokens (13.8 minutes); rounds 1-3 took 204,000, 178,000 and 144,000.
- **Next unit:** El Paso County Court and the 4th JD (rank 3).

## El Paso County Court and 4th JD (2026-12-03, Phase 4 unit 3)
Phase 4, unit 3 (busiest first). 29 rows in `staging/court-el-paso.csv`, all NEEDS_REVIEW, last checked 2026-12-03: 21 court layer (El Paso County Court 19, six of them the El Paso County Sheriff's practice filed under the court it serves, as in Weld, Kit Carson and Adams; its Small Claims Division 2) and 8 district layer (court "4th Judicial District, District Court"). Every quote was machine-checked against the saved text: each piece split on `[...]`, whitespace collapsed, curly quotes and dashes folded, Unicode compatibility folding; 0 missing pieces. Every file has a text layer of 20 words or more, so `el-paso/ocr/` is empty. Only additions or differences from the statewide layers are drafted; statewide rows are pointed to by id. No independent check yet. Teller County Court is a later unit; it appears here only where a 4th JD order names it.

### Saved (`~/court-corpus-build/CO/courts/el-paso/`, URL, UTC time and SHA-256 in `SOURCES.txt`)
- 67 requests, one at a time, at least 5 seconds apart, first 2026-12-03T21:47:24Z, last 21:58:42Z; no 403, 429 or 503. One 404 (`FAILURES.txt`): the El Paso "Mediation - El Paso & Teller Counties" page, a dead link; the district mediation page has the same documents. Text in `el-paso/txt/` (`pdftotext -layout` and plain `.raw.txt`; HTML as text).
- coloradojudicial.gov (61, the 404 included): the El Paso County page (topic 27); Self Help Resources, Self-Help Center, Forms for El Paso County ("Settings for All Case Types"), Bond Hearing Schedule, Judges and Staff, virtual courtrooms and Judicial Building location pages; Magistrate Paprzycki's Division CVL page (the "Civil Returns" link) and the CVL Eviction Appearance page; the Division CVL Operations Order (May 26, 2026), County Civil Calendar Instructions (revised May 28, 2026), Advisement for Eviction, Advisement for Money Cases, the court's Eviction Answer Form, Request for Documents, FED Eviction Stipulation, C.A.R.E.S. Act Affidavit (FCF 135), Responding to Eviction and CARE flyers, the answer tool flyer; the County Court in-person order (two links, same file); the Business Affidavit Notice and SCF 101; the 4th JD mediation page and five of its documents; the statewide pre-filing mediation page; the Chief Judge Orders and Directives listing for the district, all 7 pages (about 65 orders), and 19 orders; two site searches.
- El Paso County Sheriff (6): epcsheriffsoffice.com home and Civil Unit page; its four linked documents, hosted at public.powerdms.com and served as plain PDFs (Service Fees & Guidelines, Eviction Process Information, Landlord Pamphlet, Resolution No. 10-286).

### Findings
- **No 4th JD local rules are published.** None are linked from the court pages, and the site search for "4th judicial district local rules" returns "No results found." (weak evidence, as for Arapahoe and Adams). The chief judge orders are the district layer. Orders read for rows: 2025-06 (exhibits; supersedes 2018-03, still listed), 2025-05 (civil recorded without a reporter), 2025-01 and 2022-9 (transcripts), 2022-16 (ordered FED mediation), 2022-13 (clerks enter defaults and issue writs in county court), 2022-7 (closures), 2018-02 (subpoenas). Read, no row: the two APT docket orders (appeals assignment inside the court), 2022-12 and 2022-19 (rescissions; 2022-12 rescinds 2021-9, which the County Court in-person order still cites), 2021-19 (Rule 69 examinations, a district court rule not on disk; county court collection is C.R.C.P. 369), 2023-9 (unpaid filing fees in closed cases), 2017-01 (recording ban, quoted in a row), 2018-04 (pro bono), 2013-2 (clerks rule on fee waivers), 07-06 (reassignment). The rest are criminal, juvenile, bond, probate, jury or appointment orders by title.
- **Division CVL runs every county civil return.** Evictions and money cases (under $25,000) go to Division CVL, presided over by magistrates. Returns and pre-trials are non-appearance: the plaintiff must be reachable by phone at the return time, and trials are by Webex unless a party asks to be in person (defendants' in-person eviction trials are on Wednesdays in S102). The operations order fixes the summons times and limits (pro se FED Tuesday to Thursday at 9:30 a.m., 20 a day) and requires the court's own advisement to be served with the papers.
- **The sheriff publishes the most landlord-facing detail, some of it outdated or wrong:** a 10-business-day service lead time, a flat $200 writ fee plus zip-code mileage, a one-hour eviction slot, and two documents with notice periods that don't match the statutes.
- **Small claims:** El Paso publishes nothing of its own beyond SCF 101 and the district mediation fee ($60 a party).

### Where a court or sheriff practice and a rule above don't mesh (each row quotes the practice and states the rule above; the rule above controls)
1. `crt-co-elpaso-sheriff-notice-sheet`: "you can post the JDF 99B with the notice being posted 10 days before filing" vs. 13-40-107(2), 13-40-107.5(4)(a), 13-40-104(1)(e.5), 38-12-1303 (90 days no-fault) and Garate's 30 days; it also drops 13-40-108(2)'s victim-survivor service. **Highest stakes.**
2. `crt-co-elpaso-sheriff-landlord-pamphlet`: a "(three, ten, or number of days as stated in the rental agreement)" notice vs. 13-40-104(1)(d); the landlord calling the Humane Society vs. 13-40-122(2.5); removed property "considered abandoned" vs. 13-40-122(2)-(4).
3. `crt-co-elpaso-fed-summons-return-date`: the summons's place must read "NON-APPEARANCE" vs. 13-40-111(1)'s "a place named in the summons"; whether it meets the statute is for the courts.
4. `crt-co-elpaso-sheriff-service-request`: a 10-business-day lead time vs. the 7-to-14-day summons and 7-day service rule (13-40-111(1), 13-40-112(3)).
5. `crt-co-elpaso-sheriff-writ-fee`: flat $200 plus mileage, no refund after posting, $20 cancellation, vs. 30-1-104(1)(gg)'s actual expenses after a detailed accounting; whether a flat fee meets (gg) is for the courts.
6. `crt-co-elpaso-return-day-answer-fees`: "file and pay the fees" vs. 13-40-113.5(1)(c)(II) (no fee for a defendant's filings in a county court residential eviction).
7. `crt-co-elpaso-request-for-documents`: 3 business days and a flat bar on unproduced documents vs. 13-40-113(4)(b) and 38-12-507(2)(d) (96 hours; exclusion only on substantial prejudice).
8. `crt-co-elpaso-fed-advisement-content`: the served advisement's cure, trial-setting and writ statements drop the statutes' conditions (13-40-115(4)-(5), 13-40-113(4)(a), 13-40-122(1)). A summary, not a conflict.
9. `crt-co-elpaso-fed-stipulation`: "48 hours after entry ... have the Sheriff remove" and "to issue immediately" vs. 13-40-122(1) (48 hours to issue; 10 or 30 days to execute).
10. `crt-co-elpaso-cares-affidavit`: FCF 135 asks only about a covered mortgage and a "thirty (30) day Demand for Compliance or Possession" vs. 15 U.S.C. 9058(a)(2) (covered housing programs and the rural voucher program too) and 9058(c) (a 30-day notice to vacate, before filing in Colorado).
11. `crt-co-4jd-business-affidavit`: an LLC's manager "(not a property manager or other employee)" vs. 13-1-127(1)(i)'s officer ("a person generally or specifically authorized by an entity"); and its "any court proceeding" vs. 13-6-407 in small claims. Whether the court may refuse a representative the statute allows is for the courts.
12. `crt-co-elpaso-in-person-notice-scope`: "All matters in County Court are in-person" links an order limited to M, T and CR cases; 13-40-113.5(1)(a) governs evictions.
13. Not a conflict, noted in the row: `crt-co-4jd-transcripts-no-audio` ("audio recordings are not available" beside 13-6-410's tape recording for a small claims appeal; for the courts).

### Read for the rows (official text on disk)
- C.R.S. 2026: 13-1-127; 13-6-212(1)-(2); 13-6-410; 13-40-104(1)(d)-(j); 13-40-107(1)-(3); 13-40-107.5(4); 13-40-108; 13-40-111; 13-40-112; 13-40-113; 13-40-113.5; 13-40-114; 13-40-115; 13-40-122; 30-1-104; 30-1-105.5; 30-1-106; 30-1-109; 30-1-116; 38-12-507(2)(b)-(d); 38-12-1303 (notice periods).
- C.R.C.P. 301, 304(c), 312.5, 316.5, 355, 369 and C.R.M. 3(f), 8 (`rules/lexis/`); 15 U.S.C. 9058 (`federal/usc-15-9058.htm`).
- Statewide VERIFIED rows taken as given and pointed to (not re-read against their sources): the notice, summons, writ, remote, CARES, small claims, representation, forms and collection rows named in each row.

### Not reached or not found (what's left to do)
- Not fetched: the Spanish pages and advisements, the eviction and money advisement videos, Find Dockets, the statewide Transcript and Records Request forms, the mediator contact pages, the Squatter, Rule 365 and Replevin advisements (not landlord-tenant), the District Court Civil setting schedule, and coloradolegalservices.org (not official).
- Not published (stated in the rows with the cautious course): how a pro se landlord sends a CVL trial notice; whether El Paso small claims cases are ordered to mediation; whether CJO 2022-16's ordered FED mediation is in use while the diversion program is suspended; whether the district releases a recording for a small claims appeal.
- Left for the checker: whether the sheriff's "Order for Possession" execution fee ($544+) is replevin only (as it appears) or reaches an order of possession of premises under 30-1-104(1)(gg); the $35 demand and notice fees (no 30-1-104 paragraph names a landlord's demand; no row states their lawfulness, as in Adams); the CVL page's fee line, which may be generic.
- The court's own Eviction Answer Form (7 pages) was saved, not compared line by line with JDF 103; the mobile home lines in the sheriff's papers are park evictions (out of scope); no rows.
- Then the independent check, rounds 1-3 (SOP rule 80), and a spot-check of about five high-stakes rows (sheriff notice sheet, summons place, sheriff lead time, writ fee, business affidavit).

### Check
- Quote check: 0 missing pieces across 29 rows (`~/court-corpus-build/CO/tools/build-el-paso-staging.py`, which also checks that every id a row names exists).
- `python3 scripts/legal-tracker/check-court-research.py CO`: OK (CO: 151 courts, 321 rule rows).

## El Paso rows: round 1 (2026-12-03)
- Report: `check-el-paso-2026-12-03-r1.md`. 29 rows: 22 OK, 6 MINOR, 1 SERIOUS. All 125 quote pieces verbatim.
- Every fix was applied after Claude Code read the text: 13-40-104(1)(e), 13-40-111(4)(c), 13-40-113.5(1)(a), 13-40-115(4)-(5), 13-40-122(1)(a.5); Garate ¶ 17 (read earlier today).
- **SERIOUS, the sheriff's landlord pamphlet:** the row now gives the breach notice (10/3/5 days) and the CARES Act 30 days before filing, and the landlord line names the 30 days.
- **MINOR:**
  - The non-appearance returns don't mesh with 13-40-113.5(1)(a) and 111(4)(c); the statute controls, and the 48-hour line is added.
  - The advisement row adds 13-40-122(1)(a.5).
  - The stipulation's no-judgment options keep the unwaivable right to pay until judgment.
  - The drop-off hours sit under the Jury Commissioner's Office.
  - The $25,000 pointer now goes to crt-co-county-court-civil-limit.
  - The self-help page says "allow 48 hours".
- Round 2 next.

## El Paso rows: round 2 (2026-12-03)
- Report: `check-el-paso-2026-12-03-r2.md`. 24 OK, 5 MINOR, 0 SERIOUS. Five of round 1's seven fixes were clean; two needed text repairs.
- Fixes applied after Claude Code read 13-40-113.5(1)(a) and 13-1-127(1)(a), (2), (2.3):
  - **Advisement:** the doubled "and" removed.
  - **Pro se filing:** a missing full stop added.
  - **Habitability hearings:** the order's Webex-only setting doesn't mesh with 13-40-113.5(1)(a); the statute controls, and the row says how to ask to appear in person.
  - **Business affidavit:** the landlord sentence carries 13-1-127's conditions. The statute's "no more than three owners" is used, not the report's "members".
  - **Exhibits:** CJO 2025-06's receipt, photographs and 21 days added.
- Round 3 (last) next.

## Jefferson rows: drafting (2026-12-03)
Phase 4, unit 4 (busiest first): Jefferson County Court, its Small Claims Division and the 1st JD. 21 rows in `staging/court-jefferson.csv`, all NEEDS_REVIEW, last checked 2026-12-03: 18 court layer (Jefferson County Court 17, five of them the Jefferson County Sheriff's practice filed under the court it serves, as in Weld, Kit Carson, Adams and El Paso; its Small Claims Division 1) and 3 district layer (court "1st Judicial District, District Court"). Every quote was machine-checked against the saved text: each piece split on `[...]`, whitespace collapsed, curly quotes and dashes folded, Unicode compatibility folding; 0 missing pieces (`~/court-corpus-build/CO/tools/build-jefferson-staging.py`, which also checks that every id a row names exists). Only additions or differences from the statewide layers are drafted; statewide rows are pointed to by id. No independent check yet. Gilpin County Court (also 1st JD) is a later unit; it appears here only where a Jefferson page or 1st JD order names it.

### Saved (`~/court-corpus-build/CO/courts/jefferson/`, URL, UTC time and SHA-256 in `SOURCES.txt`)
- 68 requests, one at a time, at least 5 seconds apart, first 2026-12-04T00:55:17Z, last 01:11:03Z; no 403, 429 or 503. One 404 (`FAILURES.txt`): the court's County Resources link to the sheriff's Civil Unit (`jeffco.us/832/Civil-Unit`), a dead link; the sheriff's own site has the pages. Text in `jefferson/txt/` (`pdftotext -layout` and plain `.raw.txt`; HTML as text).
- coloradojudicial.gov (62): the Jefferson County page (topic 37); its Evictions and Civil Information, Clerk of Court Office, Local Forms and Legal Resources, Free Legal Clinics, County Resources, 1st JD (bond and warrant return information), Judges and Staff, Virtual Courtrooms and Jefferson Combined Court location pages; the eviction instructions for parties without attorneys (REV 3/24/26), for attorneys and for tenants; the FED (Eviction) Packet; the Division H Procedure for Civil Money Cases (January 2025), the Procedure for Civil Money Cases sheet and the pro se money instructions; the County Civil Money Demand Starting Packet; the Standing Order to Answer Interrogatories; the local forms (Blank Return Docket, Affidavit of Mailing, Motion to Quash, Motion for Satisfaction of Judgment, Motion for Authorization of Representation by a Corporate Officer, Notice to Set Hearing (Div H), Notice of Mediation, Small Claims JDF 250 (Response Only), Petition for Review of Magistrate Order, Flexible Caption); the Hearing Setting Schedule; the wedding sheet (media/15331, no row); Courtroom Basics and Presenting Evidence brochures; Jefferson County Housing Assistance (outside organizations, no row); the JDF 4 transcript form (two links, same file); the Chief Judge Orders and Directives listing for topic 37, all 11 pages (about 105 orders), and 13 orders; two site searches.
- Jefferson County Sheriff (5, plus the 404): `jeffco.us/sheriff` (redirects to jeffcosheriffco.gov), its Services page, the Civil Process page (fees and July 13, 2026 ZIP mileage), the Eviction Process page and the Civil Process Information Sheet page. The sheet's blank PDF comes from the site's `/api/generate-civil-pdf` endpoint, an internal data endpoint, so it was not fetched.
- **OCR:** ten of the chief judge orders are scans with no text layer (2015-5, 2016-13, 2017-10, 2019-06, 2019-07, 2020-05, 2020-15, 2020-20, 2022-03, 2026-01; 2020-19 is a scan too, not OCR'd): OCR'd at 300 dpi with tesseract into `jefferson/ocr/`. Three are quoted (2016-13, 2017-10, 2022-03), checked against the OCR text; the checker should compare the quoted lines with the page images.

### Findings
- **No 1st JD local rules are published.** None are linked from the court pages, and the site search for "1st judicial district local rules" returns "No results found." (weak evidence, as for Arapahoe, Adams and El Paso). The chief judge orders are the district layer. Orders read for rows: 2022-03 (mandatory e-filing, amended July 10, 2023), 2017-10 (certified transcripts only, no audio), 2016-13 (closures). Read, no row: 2025-06 (all magistrates may exercise any magistrate function) and 2019-06 (judge cross-assignments), which only affect who hears a case; 2019-07 (summons return dates for traffic and misdemeanor cases only); 2020-05 (FED filings through May 1, 2020, expired by its terms), 2020-15 (SB 20-211 debt collection, for that law's duration) and 2020-20 (CDC eviction order procedures; the CDC order ended in 2021), all spent; 2021-08 (court reporter priorities, criminal and juvenile); 2026-01 (administrative delegation); 2015-5 (ICCES e-filing, overtaken by 2022-03). The rest are VALE board, juvenile, criminal, probate, jury, bond and appointment orders by title.
- **Division H runs county civil.** Evictions and money cases are in Division H, Courtroom 360. In evictions the return date is the tenant's answer deadline, not a hearing, but parties may join a Webex room or come in, attorneys must appear, and the court expects both sides to mediate (an outside scheduling service, virtual) before trial. In money cases the court orders mediation once an answer is filed and sets nothing until the certificate of compliance is filed; default motions are due 2 weeks after the return date.
- **The sheriff's eviction page is short and wrong on service:** it lets a landlord post the notice on the door as a first choice and leaves out the summons posting conditions; its fees ($130 eviction, $35 posting, ZIP mileage) are within the 30-1-104 caps but flat.
- **Small claims:** Jefferson publishes nothing of its own beyond the defendant's response form, whose removal fees are out of date.

### Where a court or sheriff practice and a rule above don't mesh (each row quotes the practice and states the rule above; the rule above controls)
1. `crt-co-jefferson-sheriff-notice-service`: "You may personally serve this to the defendant or post it on the door of the property" vs. 13-40-108(1) (posting only after no one is there on attempts on two separate days; leaving with a household member over 15) and (2) (victim-survivor: personal service, then posting plus certified mail or courier). **Highest stakes.**
2. `crt-co-jefferson-sheriff-summons-service`: posting the F.E.D. and mailing a copy with none of 13-40-112's conditions (diligent effort first; mailing by the next business day after filing; victim-survivor personal service only; at least 7 days before the appearance).
3. `crt-co-1jd-cjo-2022-03-efiling`: "Parties who are not represented by an attorney shall continue to file documents in paper format" and the clerk "will not mail or serve copies to attorneys of record" vs. 13-40-113.5(1)(b), (e) (pro se e-filing, and court service of a pro se tenant's paper filings, in a county court residential eviction).
4. `crt-co-1jd-transcripts-no-audio`: CJO 2017-10's "Copies of the audio will not be provided" vs. 13-6-410 (a tape recording satisfies the transcript for a small claims appeal; JDF 4 offers it for $35); whether the district must provide it is for the courts.
5. `crt-co-jefferson-sheriff-writ-fee`: flat $130 execution and $35 posting plus ZIP mileage vs. 30-1-104(1)(gg) (actual expenses up to $200 after a detailed accounting; transportation once per location for each service or execution); whether a flat fee meets (gg) is for the courts.
6. `crt-co-jefferson-sc-response-form`: the form's removal fees (County $85/$105/$135, District $235) vs. the Judicial Branch fee list under 13-32-101 ($95/$115/$145; $265).
7. Differences, not called conflicts, stated in the rows: `crt-co-jefferson-interrogatories-standing-order` (14 days from service and answers to the creditor, vs. C.R.C.P. 369(d)'s 14 days after receipt and answers mailed or filed with the court; the landlord line counts from the later); `crt-co-jefferson-corporate-officer-motion` (the form omits 13-1-127(2)(a)'s $15,000 limit); `crt-co-jefferson-self-help` (the Court Resource Center's hours differ between pages).

### Read for the rows (official text on disk)
- C.R.S. 2026: 13-1-127(1)(a), (1)(i), (2), (2.3); 13-6-410; 13-40-108; 13-40-111; 13-40-112; 13-40-113; 13-40-113.5; 13-40-114; 13-40-115(1)-(3); 13-40-122(1)-(4); 30-1-104(1)(a)-(h.5), (gg), (1.5), (2); 30-1-106; 30-1-109; 30-1-116; 30-11-107(1)(t).
- C.R.C.P. 304(b), 312(a), 316.5(b), 369 (`rules/lexis/`); the Judicial Branch fee list (`forms/list-fees.html`, saved 2026-12-02).
- Statewide VERIFIED rows taken as given and pointed to (not re-read against their sources): the notice, summons, trial, remote, mediation, default, SCRA, writ, representation, small claims, fee and self-help rows named in each row.

### Not reached or not found (what's left to do)
- Not fetched: the Spanish pages and forms, the 2026 clinic schedule and waivers, the Records Request Form (media/21665), the Local Legal Resource and lower-cost attorney lists, the district civil packets, Find Dockets, the Collections & Payments page (court fines), the Presiding Juvenile Judge orders, the Traffic and Criminal and Problem Solving Courts pages, the Cases of Interest page, the outside mediation scheduling link (bit.ly/lhjeffco) and coloradolegalservices.org (not official).
- Not published (stated in the rows with the cautious course): who provides Division H's eviction mediation and what it costs, and whether it is ordered; whether a pro se landlord must serve the court's eviction instructions; whether a commissioners' resolution sets the sheriff's ZIP mileage (30-1-104(1)(h.5)(II)); whether the district releases a small claims recording.
- Left for the checker: the three quoted scans against their page images; whether the Division H Procedure's "Procedure Advisement sheet" is the "Procedure for Civil Money Cases" sheet (media/8459), as assumed in the notes only; whether posting and execution of a writ are one "service or execution" for (gg)'s once-per-location transportation charge (no row states it); the sheriff's "and all other occupants" advice (no statewide row; the row leaves it to the court's judgment and writ).
- Then the independent check, rounds 1-3 (SOP rule 80), and a spot-check of about five high-stakes rows (sheriff notice service, sheriff summons service, pro se e-filing, writ fee, default motion).

### Contacts
- `court-contacts-CO.csv`: 8 rows, each from published pages named in `source_file`: Jefferson County Court (clerk, self_help, courthouse, sheriff_civil), its Small Claims Division (clerk) and the 1st JD (clerk, self_help, courthouse). `python3 scripts/legal-tracker/check-court-contacts.py`: OK (CO: 48 rows).

### Check
- Quote check: 0 missing pieces across 21 rows.
- `python3 scripts/legal-tracker/check-court-research.py CO`: OK (CO: 151 courts, 342 rule rows).

## Jefferson rows: round 1 (2026-12-03)
- **Report:** `check-jefferson-2026-12-03-r1.md`. 2 serious, 9 minor, 10 OK. All 80 quote pieces were verbatim, and the three quoted chief judge order scans match their page images.
- **Serious, both "For a landlord:" lines:**
  - summons service: mail the summons and complaint in every case by the next business day after filing, since whether posting will be needed isn't known by then; and serve a victim-survivor tenant only personally (13-40-112(1)-(2));
  - notice service: for a victim-survivor tenant, personal service on that tenant, then after three failed attempts posting plus certified mail or courier (13-40-108(2)).
- **Minor:**
  - sc-response-form: the form's fees are the statute's docket fees; the fee list adds the 13-32-101(9) equal justice fee;
  - mediation is expected, not optional;
  - the tenant instructions sheet is named;
  - both money-case sheets are served;
  - pro se e-filing in an eviction, with the cautious 7 business days;
  - the hearsay line qualified;
  - remote appearance at a contempt hearing in an eviction case;
  - writ fee: a set fee isn't itself the gap;
  - the return-date wording.
- **Applied** by Claude Code after reading 13-40-108(2), 112(1)-(2), 113.5(1)(a)-(b), 115(1), 13-32-101(9) and 30-1-104(2) in the official 2026 text. Guard OK.

## Jefferson rows: round 2 (2026-12-03)
- **Report:** `check-jefferson-2026-12-03-r2.md`. 0 serious, 5 minor, 16 OK. Round 1's fixes held, apart from two refinements.
- **Applied** by Claude Code after reading the sources:
  - div-h-settings: the 48-hour limit added, and the notes squared with the remote-appearance line (13-40-113.5(1)(a));
  - courtroom-basics: the unread business-records exception dropped; admission of a record is for the judge under the CRE;
  - transcripts-no-audio: the order's own CJD 05-03 § V(E) exception;
  - sc-response-form: the two local forms that also serve small claims;
  - sheriff-writ-execution: "should", not "must".
- Guard OK. Round 3 next.

## Jefferson rows: round 3, spot-check, merge (2026-12-03)
- **Round 3** (`check-jefferson-2026-12-03-r3.md`, the last): 20 OK, 1 minor, 0 serious.
  - The fix: the sheriff takes only a check or money order with mailed papers, per its page, read by Claude Code before applying.
- **Spot-check:** while applying rounds 1 and 2, Claude Code read the official text behind the five highest-stakes rows, and each matches:
  - notice service, 13-40-108(1)-(2);
  - summons service, 13-40-112(1)-(2), 115(1);
  - pro se filing, 13-40-113.5(1)(a)-(c);
  - filing fees, 13-32-101(9);
  - writ fee, 30-1-104(2).
- **Merge:** the 21 rows are VERIFIED and in `court-rules-CO.csv` (court 18, district 3), read back after writing. The staging file was removed with `git rm`. The 1st JD, Jefferson County Court and its Small Claims Division are RESEARCHED. Guard OK.
- **Contacts:** 8 rows are in `court-contacts-CO.csv`. Process servers are in `process-servers-by-court-CO.csv`.
- **Next unit:** rank 5, Larimer County Court (8th JD).

## Larimer rows: drafting (2026-12-03)
Phase 4, unit 5 (busiest first): Larimer County Court (Fort Collins and the Loveland location), its Small Claims Division and the 8th JD. 19 rows in `staging/court-larimer.csv`, all NEEDS_REVIEW, last checked 2026-12-03: 16 court layer (Larimer County Court 13, four of them the Larimer County Sheriff's practice filed under the court it serves, as in Weld, Kit Carson, Adams, El Paso and Jefferson; its Small Claims Division 3) and 3 district layer (court "8th Judicial District, District Court"). Every quote was machine-checked against the saved text: each piece split on `[...]`, whitespace collapsed, curly quotes and dashes folded, Unicode compatibility folding; 0 missing pieces (`~/court-corpus-build/CO/tools/build-larimer-staging.py`, which also checks that every id a row names exists). Only additions or differences from the statewide layers are drafted; statewide rows are pointed to by id. No independent check yet. Jackson County Court (also 8th JD) is a later unit; it appears here only where an 8th JD order or page names it.

### Saved (`~/court-corpus-build/CO/courts/larimer/`, URL, UTC time and SHA-256 in `SOURCES.txt`)
- 55 requests, one at a time, at least 5 seconds apart (`tools/fetch-larimer.sh`), first 2026-12-04T01:42:19Z, last 01:52:12Z; no 403, 404, 429 or 503 (no `FAILURES.txt`). Text in `larimer/txt/` (`pdftotext -layout` and plain `.raw.txt`; HTML as text; the PowerPoint's slide text extracted to `txt/eviction-return-presentation.txt`).
- coloradojudicial.gov (51): the Larimer County page (topic 42); the Justice Center and Loveland location pages; Virtual Courtrooms; Judges and Staff; the Guide to Eviction Procedures and Remote Participation (12/25); the Eviction Return Date Presentation (media/21155, served as a .pptx with audio; renamed in `SOURCES.txt`); County Court Setting Procedures (August 2025); District Court Setting Procedures (04/16/2026, no row); the "Rules" link (media/4125: the 8th JD Nominating Commission's rules, no row); the district overview (Rev 6/9/2026); the Small Claims handout; the Court Resource Center and Ask-a-Lawyer sheets; Courtroom 3A rules (media/17328, a district courtroom now listed as vacant; no row); magistrate and district case assignments 2026; the simplified sealing slides (criminal records, no row); Collections & Payments; the Chief Judge Orders and Directives listing for topic 42, all 8 pages (about 75 orders), and 22 orders; two site searches.
- Larimer County Sheriff (larimer.gov, 4): the sheriff home page, the Civil Process / Sheriff's Sales page, the Civil Process Intake Form and the Eviction Preparation checklist. The page's ZIP-code fee chart is a Google Sheets file (docs.google.com), not an official site, and was not fetched.
- **Blocked:** none. Not fetched as not official: larimerbar.org (Access to Justice link), the Google Sheets fee chart, the LCBA flyer on squarespace.
- **OCR and scans:** two orders have no text layer and were OCR'd at 300 dpi with tesseract into `larimer/ocr/` (2005-03, probation community service; 2018-6 amended, court reporters in non-criminal district cases); neither is quoted. Seven quoted orders are page images with an embedded OCR text layer (one image per page): AO 2007-05, 2019-3, 2019-6, 2019-16, 2019-2 (credit cards), 2016-7 and 2016-11. Quotes were checked against that layer (which reads "LI" for L1 and "CF1" for CFI; the quotes skip those words), so **the checker should compare the quoted lines with the page images.**

### Findings
- **No 8th JD local rules are published.** The county page's "Rules" link is the nominating commission's rules, and the site search for "8th judicial district local rules" returns "No results found." (weak evidence, as for the other districts). The administrative orders are the district layer. Orders read for rows: 2007-05 (the county court sits in Loveland), 2019-3 and 2019-6 (file at either location; Fort Collins cases may be moved to Loveland after the return), 2025-02 (volunteer FED mediators), 2025-06 (magistrates in small claims), 2016-11 (small claims e-filing), 2019-16 (mandatory e-filing), 2023-1 amended May 26, 2026 (transcripts and audio), 2019-2 (credit cards), 2016-7 (closures). Read, no row: 2019-7 (petitions for review of a magistrate's order go to the Chief Judge; served under the 2019-09 listing title, media/6426; who hears a review only), 2019-9 and 2019-15 (rescissions), 2019-1 (file stamping), 2021-6 (after-hours Title 19), 2025-03 (public administrator), 2018-6 amended (district court reporters), 2005-03 (probation), 2015-03 (records custodian), 2007-03 (criminal and traffic boundaries), the 2023-01 original (superseded), 2020-07 (prohibited conduct). The rest are criminal, juvenile, probate, bond, jury, appointment or administrative orders by title.
- **Two filing locations, one court.** Evictions and money cases may be filed in Fort Collins (Division C) or Loveland (Division LC); returns are Tuesday and Thursday at 9:00 a.m. for evictions; the clerk may move Fort Collins cases to Loveland after the return.
- **Eviction papers are written for tenants.** The guide and the presentation treat the return date as an answer deadline, not a hearing; nothing published tells landlords what to do at the return. Two statements in them don't mesh with 13-40-113 and 113.5 (below).
- **A volunteer FED mediation program exists** by administrative order, with no published sign-up or referral steps.
- **The sheriff publishes the most landlord-facing detail:** writ posted within 5 business days, scheduling by call-back, a one-hour eviction with a crew guide, $60 posting and $125 execution plus mileage and hourly per-deputy fees after an hour, and a "reasonable time" for removed property.
- **Small claims:** the court's handout overstates two limits (interest and costs in the $7,500; personal service only) and lists a registered agent as a business's representative; magistrates hear small claims; the transcripts order keeps the 13-6-410 audio exception.

### Where a court or sheriff practice and a rule above don't mesh (each row quotes the practice and states the rule above; the rule above controls)
1. `crt-co-larimer-fed-hearing-after-answer`: "A COUNTY COURT JUDGE WILL CONSIDER ... TO DETERMINE IF A HEARING NEEDS TO BE SET" vs. 13-40-113(4)(a) and C.R.C.P. 316.5(b) (the court shall set trial 7 to 10 days after the answer, with the statute's exceptions). **Highest stakes.**
2. `crt-co-larimer-sheriff-removed-property`: removed property "must remain for a 'reasonable time'" and the checklist's agreement to allow it vs. 13-40-122(3) (no duty to store, inventory or maintain; immunity) and (2) (immunity for following the officer's lawful directions); whether the sheriff's direction is a lawful direction under (2) is for the courts.
3. `crt-co-larimer-sheriff-writ-fee`: per-hour, per-deputy fees after one hour, a $60 no-show or on-scene cancellation fee and a late-cancellation charge, with no detailed accounting mentioned, vs. 30-1-104(1)(gg), (2) ($200 actual expenses unless the work exceeds two hours; accounting first; transportation once per location).
4. `crt-co-larimer-fed-answer-service`: a tenant who answers "USING THE EFILING SYSTEM OR MAIL" must serve the landlord vs. 13-40-113.5(1)(e) (the court serves any physical filing by a pro se tenant).
5. `crt-co-8jd-ao-2019-16-efiling`: parties without attorneys file "in paper format, except as otherwise authorized" vs. 13-40-113.5(1)(b), (e); the order's own exception leaves room for the statute.
6. `crt-co-larimer-sc-filing`: "$7,500 (including penalties, interest and costs)" vs. 13-6-403(1)(a) (exclusive of interest and costs); "(Owner, Registered Agent, etc.)" vs. 13-6-407(2)(a)-(b).
7. `crt-co-larimer-sc-service-exhibits`: "must be personally served" vs. 13-6-415 and C.R.C.P. 504 (certified mail by the clerk too).
8. Differences, not called conflicts, stated in the rows: `crt-co-larimer-fed-remote-participation` (filing JDF 105 vs. the statute's "contacting the court"; the filing is the cautious course); `crt-co-larimer-sheriff-writ-scheduling` (the tenant section says posting the writ "is not required", the landlord section says the unit posts it); `crt-co-larimer-filing-locations` (AO 2019-6's "Conference Room 305" vs. the 2025 setting procedures' courtrooms); `crt-co-8jd-ao-2016-7-closures` (whether an early clerk's-office closing extends a deadline is for the courts).

### Read for the rows (official text on disk)
- C.R.S. 2026: 13-6-303; 13-6-403; 13-6-405; 13-6-407; 13-6-410; 13-6-411.5; 13-6-415; 13-40-108; 13-40-111(1); 13-40-112; 13-40-113; 13-40-113.5; 13-40-115(3); 13-40-122; 30-1-104 (all of (1)(a)-(k), (gg), (1.5), (2)); 30-1-109.
- C.R.C.P. 306(a) and 316.5 (`rules/lexis/`).
- Statewide VERIFIED rows taken as given and pointed to (not re-read against their sources): the summons, service, default, SCRA, remote, trial, mediation, writ, representation, small claims, venue, fee and self-help rows named in each row.

### Not reached or not found (what's left to do)
- Not fetched: the Spanish pages, Find Dockets, Cases of Interest, Jury, Probation, the statewide self-help forms pages, the Record Request and Transcript Request pages (JDF 4 is on disk from Jefferson), Courtroom 1A and 3A resource links not linked as files, the LCBA flyer and larimerbar.org (not official), the sheriff's Google Sheets fee chart, the Civil Standby and Sheriff's Sales listings.
- Not published (stated in the rows with the cautious course): how an eviction is referred to the volunteer mediation program, and whether it is ordered; whether a landlord must attend the eviction return; whether the court serves a tenant's mailed answer; how soon the court sets trial after an answer; the sheriff's hourly deputy rate and whether a commissioners' resolution sets its ZIP-code mileage (30-1-104(1)(h.5)(II)); whether small claims may be filed in Loveland.
- Left for the checker: the seven quoted scans against their page images; whether "physically" in 13-40-113.5(1)(e) reaches a mailed answer (the row reads it on its face and calls the statute controlling); whether posting and execution are one "service or execution" for (gg)'s once-per-location transportation charge (no row states it).
- Then the independent check, rounds 1-3 (SOP rule 80), and a spot-check of about five high-stakes rows (hearing after answer, removed property, writ fee, answer service, small claims filing).

### Contacts
- `court-contacts-CO.csv`: 10 rows, each from published pages named in `source_file`: Larimer County Court (clerk in Fort Collins, clerk in Loveland, self_help, two courthouses, sheriff_civil), its Small Claims Division (clerk) and the 8th JD (clerk, self_help, courthouse). `python3 scripts/legal-tracker/check-court-contacts.py`: OK (CO: 58 rows).

### Check
- Quote check: 0 missing pieces across 19 rows.
- `python3 scripts/legal-tracker/check-court-research.py CO`: OK (CO: 151 courts, 361 rule rows).

## Larimer rows: round 1 (2026-12-03)
- **Report:** `check-larimer-2026-12-03-r1.md`. 1 serious, 3 minor, 15 OK. All 110 quote pieces verbatim, and the 7 scanned orders match their page images.
- **Serious: `sheriff-removed-property`.** Claude Code read 13-40-122 whole and 38-20-116(1)-(2).
  - The row is rewritten with no "doesn't mesh": the sheriff's "reasonable time" for property left outside isn't storage, so it doesn't conflict with (3)'s no-duty-to-store rule.
  - (3)'s loss-or-damage immunity follows "Such storage", so whether it reaches property left at the curb is for the courts.
  - The (2) immunity turns on following the officer's lawful directions.
  - Storing for costs means disposing of the property under the title 38 lien (a 30-day abandonment presumption and 15 days' certified mail notice).
  - The landlord line now tells landlords to follow the deputy's directions.
- **Minor:**
  - return-date: default after posting gives possession only, the next-day mailing, and victim-survivor personal service;
  - hearing-after-answer: a trial 7 to 10 days after the answer, a possible pretrial conference with 316.5(b) sanctions, and what to do if no setting arrives;
  - AO 2019-16: dated by hand September 5, 2019.
- **Outside this unit, for wrap-up:** state lease row `edu-post-writ-possessions-co` says unstored property "must remain available ... from the public right-of-way". No statute read supports that. It's a targeted fix, after reading 13-40-122 against it.

## Larimer rows: round 2 (2026-12-03)
- **Report:** `check-larimer-2026-12-03-r2.md`. 2 serious, 2 minor, 15 OK.
- **Serious: `sheriff-removed-property`.** The title 38 sentence now carries the lien's limits:
  - what it secures, and which items it excludes (38-20-102(3)(a));
  - access to remove property the lien doesn't cover (102(3)(b));
  - disposal without suit only for abandoned property, with the good-faith condition and the 15-day certified notice, publication and one-year records (107(3), 116);
  - otherwise a foreclosure action within 60 days and a sale on judgment (107(1), 109(1));
  - the owner's value-plus-$100-and-fees remedy (107(2)).
  The landlord line was rewritten to match.
- **Serious: `sc-filing`.** The landlord line no longer invites using the security deposit venue exception for rent or damage beyond the deposit; it points to co-rule-small-claims-venue-check-before-filing (Taylor's lesson 6).
- **Minor:** 2019-16 now names C.R.C.P. 305.5(c)(2) pro se e-filing registration; the mediator "may see" the case file.
- Each fix was applied after Claude Code read its source. Guard OK.
- **For wrap-up:** statewide `crt-co-writ-property-immunity` carries the short lien wording without its limits. It's a targeted fix candidate, alongside `edu-post-writ-possessions-co`.

## Larimer rows: round 3, spot-check, merge (2026-12-03)
- **Round 3** (`check-larimer-2026-12-03-r3.md`, the last): 18 OK, 1 minor, 0 serious.
  - The fix: removed-property's foreclosure sale now carries 38-20-109(1)'s conditions: public auction for cash, the owner's copy of the notice, the $90 cap on keeping costs, and the surplus returned.
  - Applied by Claude Code after reading 109(1) whole.
- **Spot-check:** Claude Code read the official text behind five high-stakes rows, and each matches:
  - removed property: 13-40-122 whole; 38-20-102, 107, 109 and 116;
  - trial after answer: 13-40-113(4)(a), with the waiver, good-cause and remote-disconnection exceptions;
  - writ fee: 30-1-104(1)(gg), plus the "actual expenses" definition, which excludes mileage;
  - return date and default: 13-40-112(1)-(2), 115(1);
  - pretrial conference: C.R.C.P. 316.5(b).
- **Merge:** the 19 rows are VERIFIED and in `court-rules-CO.csv`, read back after writing:
  - Larimer County Court: 13;
  - its Small Claims Division: 3;
  - the 8th JD: 3.

  The staging file was removed with `git rm`. The three courts are RESEARCHED. Guards OK.
- **Contacts:** 10 rows in `court-contacts-CO.csv`. Process servers are in `process-servers-by-court-CO.csv`.
- **For wrap-up:** targeted fixes to `crt-co-writ-property-immunity` (the lien's limits) and `edu-post-writ-possessions-co` (the public right-of-way sentence).
- **Next unit:** rank 6 in `phase4-order-CO.csv`.

## Douglas rows: drafting (2026-12-03)
Phase 4, unit 6 (busiest first): Douglas County Court (Castle Rock), its Small Claims Division and the 23rd JD, District Court. 23 rows in `staging/court-douglas.csv`, all NEEDS_REVIEW, last checked 2026-12-03:
- court layer, Douglas County Court: 18 (seven of them the Douglas County Sheriff's practice, filed under the court it serves, as in the earlier units);
- court layer, its Small Claims Division: 1;
- district layer, "23rd Judicial District, District Court": 4.

Every quote was machine-checked against the saved text (each piece split on `[...]`, whitespace collapsed, curly quotes and dashes folded, Unicode compatibility folding): 0 missing pieces. One piece, the writ brochure's "As soon as the Writ is issued it is enforceable", matched only with spaces removed, because the PDF's text layer letter-spaces that justified line. The build script is `~/court-corpus-build/CO/tools/build-douglas-staging.py`; it also checks that every id a row names exists. Only additions or differences from the statewide layers are drafted; statewide rows are pointed to by id. No independent check yet. Elbert and Lincoln County Courts (also 23rd JD) are later units; they appear here only where a 23rd JD order names them.

### Saved (`~/court-corpus-build/CO/courts/douglas/`, URL, UTC time and SHA-256 in `SOURCES.txt`)
- 43 requests, one at a time, at least 5 seconds apart (`tools/fetch-douglas.sh`), first 2026-12-04T02:17:50Z, last 02:24:40Z; no 403, 404, 429 or 503 (no `FAILURES.txt`). Text in `douglas/txt/` (`pdftotext -layout` and plain `.raw.txt`; HTML as text; the two Word files through `tools/docx2txt.py`).
- coloradojudicial.gov (35): the Douglas County page (topic 25), the courthouse location page, Virtual Courtrooms, Judges and Staff, the 23rd JD Douglas page, Collections & Payments D23, E-Filing for Non-Attorneys; the Notice Regarding Eviction Cases, the Notice Regarding County Civil Money Cases (Rev 7/25), Civil Return Dates 2026 (a .docx served as media/16425) and 2027, the Self-Help information sheet (Updated 4/2026), the Douglas FAQs, the virtual appointment flyer, Records Request information, JDF 4 (media/2775), three self-help attachments (no rows); the Chief Judge Orders listing for topic 25 (3 pages, 24 orders) and 10 orders (26-01, a .docx; 25-02, 25-04, 25-11, 25-21, 25-22, 25-27, 25-29, 25-34, 25-38); site searches for "Douglas small claims", "23rd judicial district local rules" and "Douglas eviction" (all "No results found.").
- Douglas County Sheriff (dcsheriff.net, 8): the home page, the Civil page, Civil Fees, Mileage Fees, Records Fees and Costs, the Civil Process Information Sheet, The Eviction Process brochure (Revised 08/09/2023) and the Sheriff's Requirements for Writs of Restitution brochure (Revised 02/22/2020).
- **Blocked:** none. Not fetched: Douglas County Resolution 010-014 (the sheriff's fee resolution; county records not searched), the "derces-implementation-guidelines" PDF linked from the Civil page (not read; its subject isn't clear from its name), the Spanish pages, Find Dockets, Cases of Interest, Jury, Probation, the statewide self-help pages the sheet links, and the 23rd JD orders on jury, grand jury, Elbert facilities, misconduct complaints, weapons, wills, appointments and probate (by title).
- **OCR and scans:** none needed. Every PDF has a text layer (the orders' images are signatures and seals). **For the checker:** the two sheriff brochures are tri-fold and the eviction notice is three-column, so quotes were checked against the plain (non-layout) text; compare those with the PDFs' panels. The letter-spaced writ brochure line above should be compared with the PDF.

### Which orders govern Douglas County (the task's question)
- The 23rd JD has its own orders listing (24 orders, nearly all dated January 14, 2025). None adopts, continues or rescinds an 18th JD order.
- The 18th JD's CJO 25-01 adopts its listed orders and best business practices "only as it pertains to Arapahoe County" where they include Douglas, Elbert or Lincoln.
- No published document says whether any pre-2025 18th JD order still governs Douglas cases.
- The 23rd has re-enacted several subjects under its own numbers: reporters (25-21), closures (25-34), devices (25-22) and interchangeable judges (25-27).
- No 23rd JD local rules are published.
- One leftover 18th JD name: the eviction-return Webex room is `d18-doug-evictionreturns`.
- The row is `crt-co-23jd-which-orders-govern`. Its landlord line: follow the 23rd's posted orders and the papers in the case, not 18th JD orders.

### Findings
- **The court's eviction notice is written for tenants, and four of its statements don't match the statutes** (below).
- **Return dates are published by year:** county court evictions any weekday at 9:30 a.m., no more than 14 days out; money cases weekdays at 9:30 a.m., 30 to 35 days out; for 2027, district court evictions Monday or Tuesday.
- **Filing:** in person at the clerk's window or by mail. Self-represented e-filing in an eviction opens only after an in-person filing. No faxes.
- **Remote appearances:** the court's pages require the court's prior approval, which doesn't mesh with 13-40-113.5 in residential county court evictions.
- **The sheriff's brochures are stale (2020 and 2023):** the writ "enforceable" as soon as issued, posting a notice when no one is home, no victim-survivor rules, and pets handed to the Humane Society or neighbors.
- **Small claims:** no Douglas-specific procedures are published. The current assignments order names no small claims officer.

### Where a court or sheriff practice and a rule above don't mesh (each row quotes the practice and states the rule above; the rule above controls)
1. `crt-co-douglas-fed-notice-lease-ended`: "the only defense to eviction for a lease that has ended is proof of a new lease or ... extended" vs. 38-12-1303(1)-(3) and 1302(1) (cause required for covered tenants). **Highest stakes.**
2. `crt-co-douglas-fed-answer-fee`: a "$80" answer fee or a fee waiver vs. 13-32-101(1)(c)(V) (no fee for an eviction answer) and 13-40-113.5(1)(c)(II).
3. `crt-co-douglas-fed-notice-habitability-deposit`: past-due rent into the registry "when you file your answer" vs. 38-12-507(2)(c), (g), (h).
4. `crt-co-douglas-fed-notice-continuances`: "No continuances are allowed unless the landlord agrees" vs. 13-40-113(4)(a), (a.5), 113.5(2), 114 and 38-12-507(2)(d)(II).
5. `crt-co-douglas-remote-participation`: prior approval to appear virtually, the judicial officer's discretion, and "if you do not attend, a default judgment will be entered" vs. 13-40-113.5(1)(a), (2), for residential county court evictions only.
6. `crt-co-douglas-sheriff-writ-timing`: "As soon as the Writ is issued it is enforceable" (2020) vs. 13-40-122(1)(b)'s 10 or 30 days. The court's notice states the 10 and 30 days but leaves out the exceptions and the victim-survivor 30 days.
7. `crt-co-douglas-sheriff-brochure-service-rules`: posting a notice "If no one is present", with no victim-survivor rules, vs. 13-40-108(1)-(2) and 112(1). The brochure's mailing "the day following" filing is stricter than the next business day and meets it. Its small claims suggestion carries the venue caution.
8. `crt-co-douglas-sheriff-pets`: the Humane Society, neighbors or pet stores vs. 13-40-122(2.5) (the officer calls animal control).
9. `crt-co-douglas-sheriff-writ-fee` ("may not mesh"): $135 plus mileage, a $100 execution fee, another $100 to reschedule and $40 an hour after two hours vs. 30-1-104(1)(gg). On their face these fit the $200/two-hour cap; the detailed accounting and a second execution fee are for the courts.
10. Differences, not called conflicts:
    - `crt-co-douglas-fed-return-deadline`: a mailed answer must "arrive ... before your Summons date" vs. "at or before the day" (113(1)(a)) and the close of business (111(1)).
    - `crt-co-douglas-sheriff-removed-property`: property "should be available" at the right-of-way isn't storage, per the Larimer rounds; the (2) and (3) immunity questions are for the courts; the lien is stated with its limits.

### Read for the rows (official text on disk)
- C.R.S. 2026:
  - 13-5-123.1; 13-5-123.2;
  - 13-6-410;
  - 13-32-101(1)(c)(III.5), (IV), (V), (9);
  - 13-40-108; 13-40-111(1); 13-40-112; 13-40-113; 13-40-113.5; 13-40-114; 13-40-115; 13-40-118; 13-40-122 (whole);
  - 24-11-110 (opening);
  - 30-1-104 (whole); 30-1-105.5; 30-1-109;
  - 38-12-507(2); 38-12-1302; 38-12-1303(1)-(3);
  - 38-20-102(3); 38-20-107; 38-20-116(1)-(2).
- 18th JD CJO 25-01 (the Arapahoe copy) for its Arapahoe-only clause.
- Statewide VERIFIED rows taken as given and pointed to: summons, service, default, SCRA, trial setting, remote, writ, pets, cause, no-fault, fees, small claims, venue, transcripts, time computation and self-help rows, each named in its row.
- Not read, so no row states them: C.A.R. 10(b), C.R.C.P. 107, the county civil continuance rules, 13-71-144 (the jury fee) and 35-80-102(10) (pet animal).

### Not reached or not found (what's left to do)
- **Not published** (each row states the cautious course):
  - whether a landlord without an attorney may start an eviction by mail;
  - whether a landlord must attend the eviction return;
  - which officer hears small claims now;
  - whether the $100 execution fee is part of the sheriff's $135;
  - the sheriff's Civil Section hours;
  - whether any pre-2025 18th JD order still applies in Douglas.
- **For the checker:**
  - the tri-fold and three-column quotes against the PDFs, and the letter-spaced writ line;
  - whether the court notice's lease-ended FAQ is rightly treated as a conflict even though it is addressed to tenants;
  - whether `crt-co-douglas-sheriff-writ-fee` should say "may not mesh" or be a plain difference.
- **For wrap-up (outside this unit):**
  - the statewide E-Filing for Non-Attorneys page says a party with a fee waiver "can't E-File", against 13-40-113.5(1)(b), (c)(II) for eviction defendants;
  - the open fixes to `crt-co-writ-property-immunity` and `edu-post-writ-possessions-co` (the Douglas writ brochure uses the same "public right-of-way" wording).
- **Then** the independent check, rounds 1-3 (SOP rule 80), and a spot-check of about five high-stakes rows: lease ended, answer fee, writ timing, remote participation and notice service.

### Contacts
- `court-contacts-CO.csv`: 8 rows, each from published pages named in `source_file`:
  - Douglas County Court: clerk, self_help, courthouse and sheriff_civil;
  - its Small Claims Division: clerk;
  - the 23rd JD: clerk, self_help and courthouse.
- `python3 scripts/legal-tracker/check-court-contacts.py`: OK (CO: 66 rows).

### Check
- Quote check: 0 missing pieces across 23 rows (1 matched only without spaces, flagged above).
- `python3 scripts/legal-tracker/check-court-research.py CO`: OK (CO: 151 courts, 384 rule rows).

## Douglas rows: round 1 (2026-12-03)
- **Report:** `check-douglas-2026-12-03-r1.md`. 1 serious, 7 minor, 15 OK. All quotes verbatim; the notice and both sheriff brochures match their page images.
- **Serious: `sheriff-writ-timing`.** The landlord line now carries 13-40-122(1)(a.5): with a documented victim-survivor defense, the writ request must say so and that the writ isn't executable for 30 days, with no small-landlord exception. It also says when to mark the 30-day box, and that the writ expires after 49 days (13-40-115(3)).
- **Minor:**
  - fed-return-deadline: the Webex room has no stated time; the 113(1)(b) relief is for a victim-survivor motion;
  - civil-return-dates: avoid September 12 to 15, 2027 (the sheet's dates and weekdays don't match);
  - fed-notice-lease-ended: file a no-fault case only after the notice's deadline passes (1303(5)(a));
  - habitability: the 96 hours is for providing documents. Claude Code added (III)'s condition that documents are limited at trial only for a late delivery without good cause that substantially prejudices the other side;
  - writ fee: $235 would exceed the cap if the $100 is charged on top;
  - records-transcripts: 13-6-311 stated directly;
  - which-orders-govern: only 10 of the 24 orders were read.
- Each fix was applied after Claude Code read its source. Guard OK.

## Douglas rows: round 2 (2026-12-03)
- **Report:** `check-douglas-2026-12-03-r2.md`. 0 serious, 7 minor, 16 OK, plus round 1 leftovers.
- **Applied** by Claude Code after reading each source:
  - writ-timing: a documented victim-survivor defense means the 30-day box, with no small-landlord exception;
  - habitability: repaired the verbless clause my round 1 edit left; added 507(2)(h)'s 14-day pay window and the frivolous-defense exception; 13-40-118 limited to county court nonpayment appeals;
  - continuances: "to the extent practicable";
  - money-case-notice: fees change July 1, 2027 (13-32-101 2027 version, 13-1-505 surcharge); "received", not "served with";
  - service-request: 30-1-105.5(2) ZIP-code mileage;
  - records-transcripts and which-orders-govern: claims sized to what was read;
  - round 1's citation and notes edits applied.
- **Correction:** the 49-day writ expiry is 13-40-115(3), not 122(3). Fixed in the notes and in the round 1 entry above.
- Guard OK.

## Douglas rows: round 3, spot-check, merge (2026-12-03)
- **Round 3** (`check-douglas-2026-12-03-r3.md`, the last): 21 OK, 2 minor, 0 serious.
  - habitability: the rent deposit on appeal also covers district court appeals (13-40-120). 13-40-121 was read; it only covers paying deposited rent out.
  - answer-fee: the related id moved to the 113.5 sentence.
  - Both applied after Claude Code read the sources.
- **Spot-check:** Claude Code read the official text behind five high-stakes rows, and each matches:
  - answer fee: 13-32-101(1)(c)(V), 13-40-113.5(1)(c)(II);
  - writ timing: 13-40-122(1)(a.5), 115(3);
  - lease ended: 38-12-1303(5)(a);
  - habitability: 38-12-507(2)(d), (h);
  - writ fee and service: 30-1-104(1)(gg), 30-1-105.5.
- **Merge:** the 23 rows are VERIFIED and in `court-rules-CO.csv`, read back after writing:
  - Douglas County Court: 18;
  - its Small Claims Division: 1;
  - the 23rd JD: 4.

  The staging file was removed with `git rm`. The three courts are RESEARCHED. Guards OK.
- **Contacts:** 8 rows in `court-contacts-CO.csv`.
- **For wrap-up:** two leads.
  - The Douglas notice's $80 answer fee conflicts with 13-32-101(1)(c)(V). It's a court practice, not a statewide row, so there's nothing to fix in the library.
  - The 2027 return-date sheet's weekday mismatch.
- **Next unit:** rank 7, Boulder County Court (20th JD).

## Boulder rows: drafting (2026-12-03)
Phase 4, unit 7 (busiest first): Boulder County Court (Boulder and the Longmont location), its Small Claims Division and the 20th JD, District Court (Boulder County only). 20 rows in `staging/court-boulder.csv`, all NEEDS_REVIEW, last checked 2026-12-03:
- court layer, Boulder County Court: 12 (two of them the Boulder County Sheriff's practice, filed under the court it serves, as in the earlier units);
- court layer, its Small Claims Division: 3;
- district layer, "20th Judicial District, District Court": 5.

Every quote was machine-checked against the saved text (each piece split on `[...]`, whitespace collapsed, curly quotes and dashes folded, Unicode compatibility folding): 0 missing pieces, none matched only without spaces. The build script is `~/court-corpus-build/CO/tools/build-boulder-staging.py`; it also checks that every id a row names exists. Only additions or differences from the statewide layers are drafted; statewide rows are pointed to by id. No independent check yet.

### Saved (`~/court-corpus-build/CO/courts/boulder/`, URL, UTC time and SHA-256 in `SOURCES.txt`)
- 57 requests, one at a time, at least 5 seconds apart (`tools/fetch-boulder.sh`), first 2026-12-04T02:57:51Z, last 03:08:35Z; no 403, 404, 429 or 503 (no `FAILURES.txt`). Text in `boulder/txt/` (`pdftotext -layout` and plain `.raw.txt`; HTML as text through `tools/h2t.py`).
- coloradojudicial.gov (51): the Boulder County page (topic 69); Evictions (the "schedule changes" link served the same page, saved twice); Small Claims (the `/topic/69/small-claims` link served the same page, saved twice); the 20th JD page (bond hearing times only); the Boulder and Longmont location pages; Free Classes and Legal Resources; Judges and Staff; Virtual Courtrooms; Collections & Payments D20; the county court assignment dockets for 2026 and 2027 (no row); the Chief Judge Orders and Directives listing, all 9 pages (82 orders); 18 orders in 20 files (20-108 in both the October 3, 2025 version the county page links and the January 16, 2026 amendment on the listing; 21-116, which the listing serves as media/276, the same bytes as the county page's media/190; 05-102, 03-106, 03-101, 03-105, 03-110, 01-101, 10-101, 11-101, 11-102, 19-102, 19-103, 20-101, 20-109, 20-113, 24-103, 26-101); the small claims brochure, sample case management order, handbook, rules copy, collection instructions and mediation sheet; the self-represented litigant coordinator brochure; the free legal clinics sheet.
- Boulder County Sheriff (bouldercounty.gov, 6): `departments/sheriff/` (landed on the sheriff's jobs page; saved as `sheriff-home.html`, no row), the sheriff's section page, Court Related Services (no row), the Civil Section page, Civil Section Balance Dues and Evictions and Writs of Restitution.
- **Blocked:** none. Not fetched: the sheriff's Colorado.gov payment page (third-party payment vendor), the internal-data paths of any site (none used), the Spanish pages and brochure, Find Dockets, Cases of Interest, Jury, Probation, Legal Postings (Rule 120 and domestic relations notices), the district court rotation and assignment dockets, the statewide self-help forms and fee pages the county pages link, the Boulder County Bar Association pages and Google Forms link (not official), Bridge to Justice and the city mediation programs (outside organizations), 20-114 (freelance court reporters), 26-102 (clerk appointment) and the rest of the listing by title (criminal, juvenile, probate, domestic relations, jury, bond and appointment orders).
- **OCR and scans: the checker should compare these quotes with the page images.** Eleven PDFs have no text layer and were OCR'd at 300 dpi with tesseract into `boulder/ocr/` (`tools/ocr-boulder.sh`): 21-116, 03-106, 03-101, 03-110, 01-101, 10-101, 11-101, 19-102, 19-103, 20-101, and pages 2-9 of 20-108 (both versions; page 1 has a text layer). Quoted from OCR text:
  - 20-108's attachment, "Preparing for Eviction Court" and the mediation sheet (pages 3-7), in `crt-co-boulder-fed-return-mediation`, `crt-co-boulder-fed-handout-answer-trial` and `crt-co-boulder-fed-handout-writ-48-hours`;
  - 21-116 sec. E (and sec. C), in `crt-co-boulder-fed-remote` and `crt-co-boulder-civil-returns`;
  - 03-106 paras. 1, 2, 6 and 13, in `crt-co-20jd-ao-03-106-efiling`.
  - 10-101 sec. A, in `crt-co-boulder-clerk-filing`.
  The small claims brochure is a tri-fold; its quotes were checked against the plain (non-layout) text, so compare those with the PDF's panels too.

### Which orders govern Boulder County
- The 20th JD is Boulder County only, with one county court sitting in Boulder and Longmont. It publishes no local rules: none are linked from the county or district pages, the 20th JD page lists only bond hearing times, and the site search wasn't run for this unit (weak evidence, as for the earlier districts). AO 03-110 (2019) says it replaced "Twentieth Judicial District Local Rule 5-1", so the district once had local rules; none is published now.
- The chief judge's administrative orders are the district layer. Orders read for rows: 20-108 (eviction procedures), 05-102 (county civil), 21-116 (operations), 03-106 (e-filing), 10-101 (email to judicial assistants), 11-102 (exhibits), 20-113 and 24-103 (audio and reporters), 03-105 (weather), 20-109 (expired debt-collection order). Read, no row: 26-101 (delegation of administrative authority), 01-101 (rotation of county judges to Longmont), 03-101 (county court memorandum of operation: criminal dockets, and civil trial days that only affect the docket), 03-110 (probate clerk authority), 20-101 (staff hours; business hours 8:00 a.m.-5:00 p.m.), 11-101 (no recording in courtrooms; devices on silent), 19-102 (no picketing or soliciting at the courthouses) and 19-103 (civility). The county page and Evictions page link the October 3, 2025 version of 20-108, which the January 16, 2026 amendment on the listing replaces; the county page still names 21-116 (June 18, 2021) as outlining current operations. Row: `crt-co-20jd-which-orders-govern`.

### Findings
- **Evictions are centralized and capped.** Since November 7, 2025 every eviction is filed and heard in Boulder (Friday mornings); filing closes the Wednesday before the Friday return (4:00 p.m. in person, 5:00 p.m. e-filed); the court takes at most 65 eviction filings a week (15 pro se, 50 law firm, 30 per firm). With a 7-day service minimum, a filing on the deadline leaves about two days to serve.
- **The return is an appearance with mediation.** The court orders mediation on the morning of the first appearance if the parties haven't mediated; two named programs (EPRAS, Bridge to Justice) are authorized to see suppressed eviction records.
- **The court's own eviction handout (attached to 20-108) is out of date on the answer, the trial and the writ** (below).
- **County money cases** follow AO 05-102 (2012): Wednesday returns in Boulder and Friday returns in Longmont at 1:30 p.m. (the order says 2:00 p.m. for Longmont), clerk defaults when the plaintiff appears, a 35-day Delay Prevention Order otherwise, and ADR within 63 days after an answer with mediators capped at $50 per party per hour.
- **The sheriff publishes little:** Civil Section hours, email submission, zone-based round-trip mileage, a $160 eviction fee plus mileage, and "several weeks" to schedule against the writ's 49 days. No posting, property or pet practice is published.
- **Small claims:** the 2022 brochure, the 2016 sample CMO and the 2014 mediation sheet disagree on whether trial follows mediation the same day; the brochure's filing cap leaves out the 18-a-year limit; the Small Claims page links 2008, 2011 and 2013 statewide materials, one with obsolete form numbers.

### Where a court or sheriff practice and a rule above don't mesh (each row quotes the practice and states the rule above; the rule above controls)
1. `crt-co-boulder-fed-handout-writ-48-hours`: "the tenant will have 48 hours to move out" and the writ lets the sheriff remove the tenant "as early as 48 hours" vs. 13-40-122(1)(b) (no execution of a residential writ until 10 days after judgment, 30 days for SSI, SSDI or Colorado Works tenants with the statute's exceptions) and (1)(a.5) (30 days for a documented victim-survivor defense, no small-landlord exception). **Highest stakes.**
2. `crt-co-boulder-fed-handout-answer-trial`: the judge has a tenant with "a legal defense" file an answer at the return and sets trial "within the next week" / "usually within 5 days" vs. 13-40-113(1)(a) (answer at or before the return), 113(4)(a)-(a.5) and C.R.C.P. 316.5(b) (trial 7 to 10 days after the answer, with the statute's exceptions).
3. `crt-co-boulder-fed-remote`: the Virtual Courtrooms page's "prior approval from the court" vs. 13-40-113.5(1)(a), (2) in residential county court evictions; the district's own 20-108 para. 5 follows the statute.
4. `crt-co-20jd-ao-03-106-efiling`: pro se parties "shall continue to file documents in the traditional paper format" vs. 13-40-113.5(1)(b), (e); the county page itself now allows pro se e-filing in evictions.
5. `crt-co-20jd-ao-20-113-audio`: an audio recording "may not be used as the official record" vs. 13-6-410 (a tape recording satisfies the transcript for a small claims appeal).
6. Differences, not called conflicts, stated in the rows:
   - `crt-co-boulder-fed-filing-deadline-cap`: the "Wednesday ten days prior" count (nine calendar days by the plain count) and the unpublished handling of filings over the weekly cap;
   - `crt-co-boulder-civil-returns`: 05-102's 2:00 p.m. Longmont return vs. the county page's 1:30 p.m.; "default judgment will be entered by the clerk" with the statewide venue and SCRA checks still applying;
   - `crt-co-boulder-sheriff-civil-service`: "zone system" mileage charged "on a round trip, per mile basis", while 30-1-104(1)(h.5) has either per-mile mileage or a single zone fee set by commissioners' resolution; which one applies isn't published;
   - `crt-co-boulder-sheriff-writ`: $160 plus mileage is within 30-1-104(1)(gg) on its face; whether charging it without the detailed accounting meets (gg) is for the courts;
   - `crt-co-boulder-sc-brochure`: "No more than two Small Claims cases ... during a month" leaves out 13-6-411(1)'s eighteen a year;
   - `crt-co-boulder-sc-service-mediation`: the three small claims papers disagree with each other on mediation, trial and proof of service; the CMO in the case controls;
   - `crt-co-boulder-sc-dated-materials`: the 2013 collection sheet's "JDF 105" and "JDF 108" are now eviction forms.

### Read for the rows (official text on disk)
- C.R.S. 2026:
  - 13-1-505(1);
  - 13-6-410; 13-6-411;
  - 13-32-101(1)(c)(IV) (current and 2027 versions), (9), (10);
  - 13-40-104(1)(d); 13-40-108; 13-40-110.5; 13-40-111; 13-40-112; 13-40-113; 13-40-113.5; 13-40-115; 13-40-118; 13-40-120; 13-40-122 (whole);
  - 30-1-104 (all of (1)(a)-(h.5), (gg), (1.5), (2)); 30-1-105.5; 13-32-104(1)(i).
- C.R.C.P. 304(c), 355, 504, 505, 506, 508, 512 and 515 (`rules/lexis/`).
- Statewide VERIFIED rows taken as given and pointed to: summons, service, default, SCRA, trial setting, remote, mediation, writ, pets, suppression, fees, small claims, venue, appeal and self-help rows, each named in its row.
- Not read, so no row states them: CJD 89-1 (cited by 05-102), CJD 05-01 and 05-03 (cited by 20-113 and 24-103), CJD 11-01 and C.R.C.P. 121 section 1-26 (cited by 03-106 and 11-102), 13-1-127 (an LLC landlord's representation; the weekly cap's "pro se" and "law firm" categories don't name it), title 13 article 80 (the brochure's limitation periods) and 38-20 (no Boulder page states a storage or lien practice).

### Not reached or not found (what's left to do)
- **Not published** (each row states the cautious course):
  - what happens to an eviction filing once the week's cap is reached;
  - who mediates on the morning of the eviction return, and at what cost;
  - which courtroom hears the Friday eviction returns;
  - whether a landlord's rent-and-damages suit is a "collection case" under 05-102;
  - the sheriff's mileage method and any commissioners' resolution, its fee schedule for serving papers, and its posting, property and pet practice at an eviction;
  - whether Longmont takes money or small claims filings in person.
- **For the checker:**
  - the OCR'd quotes above against the page images, and the tri-fold brochure against its panels;
  - whether the "Wednesday ten days prior" reading (the Wednesday of the week before the return) is the right cautious course;
  - whether the handout rows are rightly treated as court statements that don't mesh, given the handout was written by the city mediation services but attached to the chief judge's order.
- **Then** the independent check, rounds 1-3 (SOP rule 80), and a spot-check of about five high-stakes rows: the 48-hour writ handout, the answer-and-trial handout, the filing deadline and cap, remote participation and the e-filing order.

### Contacts
- `court-contacts-CO.csv`: 10 rows, each from published pages named in `source_file`:
  - Boulder County Court: clerk (Boulder), clerk (Longmont), self_help, two courthouses and sheriff_civil;
  - its Small Claims Division: clerk;
  - the 20th JD: clerk, self_help and courthouse.
- `python3 scripts/legal-tracker/check-court-contacts.py`: OK (CO: 76 rows).

### Check
- Quote check: 0 missing pieces across 20 rows.
- `python3 scripts/legal-tracker/check-court-research.py CO`: OK (CO: 151 courts, 404 rule rows).

## Boulder rows: round 1 (2026-12-03)
- **Report:** `check-boulder-2026-12-03-r1.md`. 0 serious, 6 minor, 14 OK. All quotes verbatim, and the scanned orders and brochure match their page images.
- **Applied** by Claude Code after reading each source:
  - clerk-filing: "must" phone on urgent email (AO 10-101 A.7); in-person filing named only at the Boulder office;
  - filing deadline: a landlord without an attorney can't start an eviction by e-filing, so the 5:00 p.m. e-filing deadline is through an attorney;
  - answer-trial: 113(4)(a)'s "is a result of" kept;
  - small claims: the brochure's 7-day answer deadline called a conflict with C.R.C.P. 507/515(a);
  - which-orders-govern: "links no local rules", not "publishes none";
  - 20-113-audio: 13-40-118's "shall affirm".
- Guard OK.

## Boulder rows: round 2 (2026-12-03)
- **Report:** `check-boulder-2026-12-03-r2.md`. 0 serious, 2 minor, 18 OK. Round 1's six fixes hold.
- **Applied** by Claude Code after reading the sources:
  - suppressed-records: the 13-40-110.5(5)-(6) access (an attorney with a party's permission; the attorney general);
  - weather closures: C.R.C.P. 306(a)'s backward count for periods before an event, such as service at least 7 days before the return.
- Guard OK. Round 3 next.

## Boulder rows: round 3, spot-check, merge (2026-12-03)
- **Round 3** (`check-boulder-2026-12-03-r3.md`, the last): 19 OK, 1 minor, 0 serious.
  - The fix: answer-trial now allows an earlier trial on a tenant's waiver, or in a substantial-violation or 38-12-203(1)(f) case outside the victim-survivor proviso (13-40-113(4)(a)).
  - Applied by Claude Code after reading the section.
- **Spot-check:** Claude Code read the official text behind five high-stakes rows, and each matches:
  - writ timing: the handout's "48 hours", against 13-40-122(1)(a), (a.5) and (b), and 115(3);
  - trial after answer: 113(4)(a);
  - remote and pro se filing: 113.5(1)-(2);
  - appeal deposit: 13-40-118 and 120;
  - suppressed records: 110.5(5)-(6).

  Rules 507, 515(a) and 306(a)(1) were also read.
- **Merge:** the 20 rows are VERIFIED and in `court-rules-CO.csv`, read back after writing:
  - Boulder County Court: 12;
  - its Small Claims Division: 3;
  - the 20th JD: 5.

  The staging file was removed with `git rm`. The three courts are RESEARCHED. Guards OK.
- **Contacts:** 10 rows in `court-contacts-CO.csv`.
- **Next unit:** rank 8, Pueblo County Court (10th JD).

## Pueblo rows: drafting (2026-12-03)
Phase 4, unit 8 (busiest first): Pueblo County Court, its Small Claims Division and the 10th JD, District Court (Pueblo County only). 23 rows in `staging/court-pueblo.csv`, all NEEDS_REVIEW, last checked 2026-12-03:
- court layer, Pueblo County Court: 16 (seven of them the Pueblo County Sheriff's practice, filed under the court it serves, as in the earlier units);
- court layer, its Small Claims Division: 1;
- district layer, "10th Judicial District, District Court": 6.

Every quote was machine-checked against the saved text (each piece split on `[...]`, whitespace collapsed, curly quotes and dashes folded, Unicode compatibility folding): 0 missing pieces, none matched only without spaces. The build script is `~/court-corpus-build/CO/tools/build-pueblo-staging.py`; it also checks that every id a row names exists. Only additions or differences from the statewide layers are drafted; statewide rows are pointed to by id. No independent check yet.

### Saved (`~/court-corpus-build/CO/courts/pueblo/`, URL, UTC time and SHA-256 in `SOURCES.txt`)
- 39 requests through `tools/fetch-pueblo.sh`, one at a time, at least 5 seconds apart, first 2026-12-04T03:42:44Z, last 03:51:41Z. Before that, two plain-curl probes (no file kept) looked for the sheriff's site: `county.pueblo.org/sheriffs-office` answered **403**, so that site was stopped and logged in `FAILURES.txt`; `www.pueblosheriff.com` (the sheriff's official site) answered 200 and was then fetched through the script. Text in `pueblo/txt/` (`pdftotext -layout` and plain `.raw.txt`; HTML through `tools/h2t.py`).
- coloradojudicial.gov (26): the Pueblo County page (topic 57); the Pueblo Combined Court location page; the 10th JD page (bond hearing times only); Judges and Staff; Virtual Courtrooms; Collections & Payments D10; the FAQs page (no row); the county court's Notice to Attorneys, "Procedures in Pueblo County Court Civil Cases" (Revised 04/08/2026, media/6817, linked as "County Court Civil Procedures"); the Chief Judge Orders and Directives listing, all 4 pages (34 items); 10 orders (26-01, 23-02, 18-05, 18-02, 16-07, 15-14, 15-13, 15-12, 13-06, 11-04); one legal notice (a public sale notice; scanned, no row); site searches for "Pueblo small claims", "10th judicial district local rules" and "Pueblo eviction" (all "No results found.").
- Pueblo County Sheriff (pueblosheriff.com, 13): the home page, Law Enforcement, Civil / Fugitive, Civil Fees, Eviction, Writ of Restitution, Services (no row), Landlord / Tenant Issues, Landlord Liens, Lease Termination, and the FAQ pages for Eviction (TID=16), Liens (TID=17) and Lease Termination (TID=19).
- **Blocked:** county.pueblo.org (403 on the first request; not retried, no workaround). Nothing on coloradojudicial.gov or pueblosheriff.com was refused.
- Not fetched: the foreclosure legal notices on the county page, Cases of Interest, Jury, Probation, the bond and court visitor forms, the old courts.state.co.us links in the Notice (Webex list, ODR program page), the sheriff's other landlord-tenant pages (The Lease, Moving In, Peace & Quiet, Repairs & Maintenance, Security Deposit, Bankruptcy & Foreclosure) and its sheriff web contact form, and the orders listed by title in `crt-co-10jd-which-orders-govern`.
- **OCR and scans: the checker should compare these quotes with the page images.** Four orders have no text layer and were OCR'd at 300 dpi with tesseract into `pueblo/ocr/` (`tools/ocr-pueblo.sh`): 18-02 (2 pages, quoted in `crt-co-10jd-ao-18-02-efiling`), 16-07 (2 pages, quoted in `crt-co-10jd-ao-16-07-closures`), 15-12 and 15-14 (read, no row). The public sale notice is a scan and wasn't OCR'd (no row). Every other quoted PDF has a text layer.
- Copied for the quote check: `pueblo/txt/jdf102.txt` is `pdftotext -layout` of the statewide `forms/JDF102.pdf` (saved 2026-12-02); `crt-co-10jd-ao-18-02-efiling` also quotes the statewide E-Filing for Non-Attorneys page saved in the Douglas unit.

### Which orders govern Pueblo County
- The 10th JD is Pueblo County only: one district court and one county court in the Pueblo Combined Court (Dennis Maes Judicial Building).
- No local rules are linked from the county or 10th JD pages, and the site search found none (weak evidence, as for the earlier districts).
- The chief judge's 34 listed orders (1991-2026) include none on evictions, county civil money cases or small claims. Rows: 18-02 (e-filing), 18-05 (transcripts), 16-07 (closures), 13-06 (notice to set), 23-02 (fee waiver review). Read, no row: 15-13, 15-12, 15-14, 26-01, 11-04.
- The county court's working rules are in its Notice to Attorneys (Revised 04/08/2026): assignments, Webex, interpreters, civil returns, garnishee and contempt hearings, FED times, mediation, filing standards, trials. Row: `crt-co-10jd-which-orders-govern`.

### Findings
- **All county civil and FED cases are in Division 304** (Judge Silva). FED returns are Mondays and Thursdays: 8:30 a.m. on the county page, 8:30 a.m. for attorney cases and 9:30 a.m. for pro se cases in the Notice. County money returns are Mondays and Wednesdays at 1:30 and 2:00 p.m.
- **The Notice still points to the 6/22 eviction summons.** The statute's summons contents changed in 2024 and 2025, and the current JDF 102 is dated August 8, 2025.
- **Remote appearances:** the Virtual Courtrooms page requires prior approval and the Notice a motion, but the Notice's FED section follows the statute (choice marked on the complaint or answer).
- **The sheriff's landlord-tenant FAQ pages are far out of date:** three-day demands, no-cause evictions, 10-day notices to vacate, a 5-to-10-day summons, five days' service, an answer fee, "48 hours to vacate", and a lien exemption list without pets.
- **The sheriff's fees:** a writ of restitution at $60 to serve plus $150 executed ("Combined Total - $210.00"), above (gg)'s $200 cap for a two-hour eviction; ZIP-code mileage "charged for every attempt", against (h.5)(II).
- **Small claims:** nothing Pueblo-specific is published.

### Where a court or sheriff practice and a rule above don't mesh (each row quotes the practice and states the rule above; the rule above controls)
1. `crt-co-pueblo-sheriff-faq-notices`: three-day nonpayment and cure periods, "No Cause" eviction on a 10-day notice to vacate, posting without the two-day attempts, and rent accepted only within the notice vs. 13-40-104(1)(d)-(e), 38-12-1303(1)-(3), (5), 13-40-107, 13-40-108 and 13-40-115(4). **Highest stakes.**
2. `crt-co-pueblo-sheriff-faq-procedure`: a 5-to-10-day summons, five days' service, an answer fee, and "48 hours to vacate" before the sheriff evicts vs. 13-40-111(1), 112(1), (3), 13-32-101(1)(c)(V), 113.5(1)(c)(II) and 122(1)(a)-(b). Its same-day mailing meets the next-business-day rule.
3. `crt-co-pueblo-sheriff-faq-lease-termination`: periodic tenancies ended "for any reason or for no reason at all" on 10-day, one-month or three-month notices vs. 38-12-1303(1)-(3) and 13-40-107(2), with posting under 13-40-108.
4. `crt-co-pueblo-fed-summons-form`: the Notice's "C.R.C.C.P. Form 1A (rev 6/22)" vs. 13-40-111(1), (4), (6)(d)-(e) (amended 2024 and 2025) and the current JDF 102 (R: August 8, 2025).
5. `crt-co-pueblo-remote`: "prior approval from the court" and a motion and proposed order vs. 13-40-113.5(1)(a), (2) in residential county court evictions.
6. `crt-co-pueblo-sheriff-writ-fee`: $210 combined for serving and executing a writ vs. 30-1-104(1)(gg)'s $200 for work within two hours; keeping the execution fee on a late cancellation is for the courts.
7. `crt-co-pueblo-sheriff-civil-service`: ZIP-code mileage "charged for every attempt" vs. 30-1-104(1)(h.5)(II) ("regardless of the number of attempts") and (h.5)(I) (actual miles).
8. `crt-co-pueblo-sheriff-faq-liens`: the exempt list leaves out pet animals vs. 38-20-102(3)(a) (and 13-40-122(2.5)); the lien's other limits stated from 38-20-102(3), 107, 109(1) and 116.
9. `crt-co-10jd-ao-18-05-transcripts`: only a transcriptionist's transcript is the record for appeal, no audio copies vs. 13-6-410 (a tape recording satisfies the transcript for a small claims appeal).
10. Differences, not called conflicts, stated in the rows:
    - `crt-co-pueblo-fed-dockets`: 8:30 a.m. (county page) vs. 9:30 a.m. for pro se cases (Notice); the summons controls;
    - `crt-co-10jd-ao-18-02-efiling`: "pro se litigants do not have access to electronic filing" is out of date for evictions (13-40-113.5(1)(b), (e)), but the paper option is permissive;
    - `crt-co-pueblo-sheriff-writ-execution`: the Writ page is silent on timing and pets, which the statute supplies;
    - `crt-co-10jd-ao-18-05-transcripts`: whether a transcriptionist meets 13-6-311(2)(a)'s preparation in the clerk's office is for the courts;
    - `crt-co-pueblo-civil-returns`: the answer "by 4 pm" on the return day is within C.R.C.P. 312(a).

### Read for the rows (official text on disk)
- C.R.S. 2026:
  - 13-1-505(1);
  - 13-6-311(1)-(2); 13-6-410;
  - 13-32-101(1)(c)(V) (current and 2027 versions);
  - 13-40-104(1)(c)-(e.8); 13-40-107; 13-40-108; 13-40-109 (opening); 13-40-110(1)(a)-(b); 13-40-110.5; 13-40-111 (whole, with its source note); 13-40-112; 13-40-113(1); 13-40-113.5; 13-40-114; 13-40-115(1)-(4); 13-40-117; 13-40-118; 13-40-120; 13-40-122 (whole);
  - 30-1-104(1)(a)-(l), (h), (h.5), (gg), (1.5), (2); 30-1-105.5; 30-1-106;
  - 38-20-102; 38-20-107; 38-20-109; 38-20-116(1)-(2).
- C.R.C.P. 306(a) and 312 (`rules/lexis/`); JDF 102 (R: August 8, 2025).
- Statewide VERIFIED rows taken as given and pointed to: summons, service, notice, demand, for-cause, no-fault, mediation, trial setting, remote, writ, pets, property, appeal, fees, fee waiver, collection, small claims, venue, time computation and self-help rows, each named in its row.
- Not read, so no row states them: C.R.C.P. 403 (garnishee hearings; the row states only the Notice's words), C.R.C.P. 121 section 1-26, 303(a), 305 and 305.5 and CJDs 05-01, 11-01 and 95-01 (cited by the Notice or the orders), 30-11-107(1)(t) (the county mileage rate), 13-40-104(1)(c) beyond its text above, 13-32-101(9) (as stated in the VERIFIED Douglas and Boulder rows) and the bill histories of the FAQ's outdated rules.

### Not reached or not found (what's left to do)
- **Not published** (each row states the cautious course):
  - whether the clerk takes filings by mail or email;
  - which division hears small claims, and on what days;
  - whether a commissioners' resolution sets the sheriff's ZIP-code mileage;
  - whether the sheriff charges both the $60 and $150 writ fees on one visit (the page's "Combined Total" reads that way);
  - the Civil Section's email (a web form only).
- **For the checker:**
  - the OCR'd quotes (18-02, 16-07) against the page images;
  - whether the sheriff's FAQ rows are rightly treated as practices that don't mesh, given the pages call themselves "only a guide";
  - whether `crt-co-pueblo-sheriff-writ-fee` should call $210 a conflict, given the page doesn't say both fees are always charged;
  - whether `crt-co-pueblo-fed-summons-form` is a conflict (the Notice names an old form) or a difference (the court may still accept the current JDF 102).
- **Then** the independent check, rounds 1-3 (SOP rule 80), and a spot-check of about five high-stakes rows: the FAQ notice periods, the FAQ 48 hours and summons timing, the summons form, the writ fee and remote participation.

### Contacts
- `court-contacts-CO.csv`: 8 rows, each from published pages named in `source_file`:
  - Pueblo County Court: clerk, self_help, courthouse and sheriff_civil;
  - its Small Claims Division: clerk;
  - the 10th JD: clerk, self_help and courthouse.
- `python3 scripts/legal-tracker/check-court-contacts.py`: OK (CO: 84 rows).

### Check
- Quote check: 0 missing pieces across 23 rows.
- `python3 scripts/legal-tracker/check-court-research.py CO`: OK (CO: 151 courts, 427 rule rows).

## Pueblo rows: round 1 (2026-12-03)
- **Report:** `check-pueblo-2026-12-03-r1.md`. 1 serious, 5 minor, 17 OK. All quotes verbatim; the AO 18-02 and 16-07 OCR matches the page images.
- **Serious: `sheriff-faq-notices`.** The FAQ's "no written notice when the term ends" is now sized:
  - for part 13 premises, holding over isn't a cause, so ending a tenancy at the end of the term needs a for-cause ground or a 90-day no-fault notice (38-12-1303(2)(c), (3), (5));
  - for exempt premises, 13-40-107(1) has the landlord serve a non-renewal notice, and 107(4) excuses only the tenant;
  - "exempt residential premises" is now spelled out (38-12-1302(1)).
- **Minor:**
  - dockets: (a.5) turns on asserting the 104(4)(a) defense, and the four categories are kept;
  - ZIP-code mileage: within one operational period;
  - lease termination: fixed-term non-renewal and 107(4);
  - liens: the 102(3)(b) access duty;
  - 18-05: no deposit at filing means the appeal isn't perfected, and a missed later deposit means affirm.
- **The checker's answers:**
  - the $210 writ fee is $10 over the cap (mileage is billed separately);
  - pets are the only item the FAQ's exempt list leaves out;
  - AO 18-05 conflicts with 13-6-410 only in small claims appeals.
- Each fix was applied after Claude Code read its source. Guard OK.

## Pueblo rows: round 2 (2026-12-03)
- **Report:** `check-pueblo-2026-12-03-r2.md`. 0 serious, 5 minor, 18 OK. Round 1's end-of-term analysis holds for covered and exempt premises.
- **Applied** by Claude Code after reading each source:
  - faq-notices: 1302(1)(e) is about how long the tenant has been a tenant, not the lease length (my round 1 wording followed the checker's misreading); the 45-day notice for an active-duty landlord's or spouse's move-in (1303(3)(c)(II)), worded by Claude Code from the subsection rather than "some military move-ins";
  - faq-lease-termination: "exempt residential premises" spelled out;
  - faq-procedure: 112(1)'s notice trigger;
  - faq-liens: 109(1)'s $90 keeping-cost cap and the residue;
  - which-orders-govern: 18-02 and 13-06 reach county civil cases.
- Guard OK.

## Pueblo rows: round 3, spot-check, merge (2026-12-03)
- **Round 3** (`check-pueblo-2026-12-03-r3.md`, the last): 19 OK, 4 minor, 0 serious.
  - faq-liens: the sale notice is delivered to the owner (mailed only if the owner lives outside the county), and the residue goes to the owner;
  - lease-termination: notes;
  - civil-service: 30-1-105.5's highest fee and same-person case;
  - dockets: the (a.5) citation.

  Applied after Claude Code read the sources.
- **Spot-check:** Claude Code read the official text behind five high-stakes rows while applying rounds 1 to 3, and each matches:
  - end of term: 38-12-1302(1), 1303(2)(c), (3), (5); 13-40-107(1), (4);
  - appeal deposit: 13-40-118;
  - trial timing: 113(4)(a), (a.5);
  - ZIP mileage and service fees: 30-1-104(1)(h.5)(II), 105.5;
  - lien: 38-20-102(3), 109(1).
- **Merge:** the 23 rows are VERIFIED and in `court-rules-CO.csv`, read back after writing:
  - Pueblo County Court: 16;
  - its Small Claims Division: 1;
  - the 10th JD: 6.

  The staging file was removed with `git rm`. The three courts are RESEARCHED. Guards OK.
- **Blocked:** county.pueblo.org answered 403 to a plain request. It wasn't retried or worked around; the sheriff's own site served everything.
- **Next unit:** rank 9, Mesa County Court (21st JD).

## Mesa rows: drafting (2026-12-03)
Phase 4, unit 9 (busiest first): Mesa County Court (Grand Junction), its Small Claims Division and the 21st JD, District Court (Mesa County only). 16 rows in `staging/court-mesa.csv`, all NEEDS_REVIEW, last checked 2026-12-03:
- court layer, Mesa County Court: 10 (six of them the Mesa County Sheriff's practice, filed under the court it serves, as in the earlier units);
- court layer, its Small Claims Division: 1;
- district layer, "21st Judicial District, District Court": 5.

Every quote was machine-checked against the saved text (each piece split on `[...]`, whitespace collapsed, curly quotes and dashes folded, Unicode compatibility folding): 0 missing pieces, none matched only without spaces. The build script is `~/court-corpus-build/CO/tools/build-mesa-staging.py`; it also checks that every id a row names exists. Only additions or differences from the statewide layers are drafted; statewide rows are pointed to by id. No independent check yet.

### Saved (`~/court-corpus-build/CO/courts/mesa/`, URL, UTC time and SHA-256 in `SOURCES.txt`)
- 32 requests through `tools/fetch-mesa.sh`, plain curl, one at a time, at least 5 seconds apart, first 2026-12-04T04:20:19Z, last 04:27:31Z. Text in `mesa/txt/` (`pdftotext -layout`; HTML through `tools/h2t.py`).
- coloradojudicial.gov (17): the Mesa County page (topic 45; it is also the 21st JD's page in the by-district list); the Mesa County Justice Center location page; Judges and Staff; Virtual Courtrooms (and its "Appearing Virtually" link, the same page); Collections & Payments D21; the Chief Judge Orders and Directives listing (one page, 5 items); all 5 orders (2025-02, 2024-10, 2024-08, 2021-17, 15-03 as media/5783) plus 15-03 as linked from the county page (media/15903); the Frequently Requested Phone Numbers sheet; site searches for "Mesa small claims", "21st judicial district local rules" and "Mesa eviction" (all "No results found.").
- Mesa County Sheriff (www.mesacounty.us; sheriff.mesacounty.us redirects there) (15): the sheriff home page, Services, Divisions, Support Services, Civil Process, Evictions, Court-Ordered Civil Standby (no row), FAQ and How Do I (no eviction content beyond a link), and the PDFs: The Eviction Process pamphlet (2024), MCSO Civil Fees for Service (Revised January 1, 2024; two links, the same file), the Writ of Restitution - Eviction Procedures form (Revised December 2019; two links, same text, different files) and the Civil Process Information Sheet (Revised 2024).
- **Blocked:** nothing. `FAILURES.txt` records that no request was refused.
- Not fetched: Cases of Interest, Jury, Probation, the bond hearing schedule, the divorce clinic page, the statewide interpreter, transcript, mediator and records request pages linked from the county page, the sheriff's Protection Orders, Court Services and Records pages, and the mobile home eviction instructions (a phone line only).
- **OCR and scans: the checker should compare these quotes with the page images.** AO 15-03 exists only as a one-page scan: media/15903 carries the scanner's own text layer (quoted in `crt-co-21jd-ao-15-03-transcripts`), and media/5783 has none. Both were OCR'd at 300 dpi with tesseract into `mesa/ocr/` (`tools/ocr-mesa.sh`) for comparison. Every other quoted PDF has a text layer.
- Copied for the quote check: `crt-co-mesa-clerk-filing` quotes the statewide E-Filing for Non-Attorneys page saved in the Douglas unit; `crt-co-mesa-sc-not-published` quotes the saved Lexis C.R.C.P. 507 and 515.

### Which orders govern Mesa County
- The 21st JD is Mesa County only: one district court and one county court in the Mesa County Justice Center.
- No local rules are linked from the county page, and the site search found none (weak evidence, as for the earlier districts).
- The chief judge's 5 listed orders include none on evictions, county civil money cases or small claims procedure. Rows: 2025-02 (district civil assignment; county court appeals to Division 8), 2024-10 (magistrates: small claims, and FED and civil money trials with consent, in Division 6), 15-03 (transcripts). Read, no row: 2024-08 (competency docket), 2021-17 (security and conduct).
- Unlike Pueblo, the county court publishes no civil procedures notice: no FED docket days, return times or mediation program. Row: `crt-co-mesa-fed-hearings-not-published`.

### Findings
- **Email filing:** the 21st JD takes emailed documents at MesaCourtDocuments@judicial.state.co.us, checked twice a day; a document isn't filed until the court responds. How a filing fee is paid by email isn't published, so the row's cautious course is the clerk's window for a new case.
- **Self-represented e-filing** in eviction cases is offered to "named parties to a case"; the statewide page says an eviction can't be started in CCE. Fee waiver requests must be on paper.
- **AO 2024-10's magistrate names are out of date** (Hardin in Division 6, Garcia in 7; the staff pages now list Garcia in 6 and Hardin in 7); the division assignments stand.
- **The sheriff's materials are current on writ timing** (48 hours, 49 days) and summons service, unlike Pueblo's FAQ, but point to 13-40-107 for every notice and allow posting when no one is home.
- **The sheriff's fees:** zone mileage "per attempt", with the customer prepaying a chosen number of attempts; writ fees of $193.50 (Zone 1) and $219.00 (Zone 2) including mileage and one hour for two deputies, then $63 an hour per deputy.
- **Small claims:** nothing Mesa-specific is published beyond AO 2024-10's Division 6 assignment.

### Where a court or sheriff practice and a rule above don't mesh (each row quotes the practice and states the rule above; the rule above controls)
1. `crt-co-mesa-sheriff-notices`: "initiated by posting or serving ... Notice to Vacate, Notice to Quit; For time constraints, see State Statute 13-40-107" and posting "If no one is present" vs. 13-40-107(1) (exempt and nonresidential premises only), 38-12-1302(1), 1303(1), (3), (5) (cause; 90-day no-fault, 45 for an active-duty move-in), 13-40-104(1)(d)-(e) and 13-40-108 (two days' attempts; victim-survivor service). **Highest stakes.**
2. `crt-co-mesa-remote`: "prior approval from the court" vs. 13-40-113.5(1)(a), (2) in residential county court evictions.
3. `crt-co-mesa-sheriff-civil-service`: zone mileage "per attempt" and a prepaid number of attempts vs. 30-1-104(1)(h.5)(II) ("regardless of the number of attempts" within an operational period).
4. `crt-co-mesa-sheriff-writ-fee`: $63 an hour per deputy after the first hour vs. 30-1-104(1)(gg)'s $200 cap for work within two hours (and its detailed accounting); the base writ fees aren't called a conflict (they include mileage, not broken out); a late-cancellation move-out fee is for the courts.
5. `crt-co-21jd-ao-15-03-transcripts`: no copies of recordings as a matter of course vs. 13-6-410 (a tape recording satisfies the transcript for a small claims appeal); small claims appeals only.
6. Differences, not called conflicts, stated in the rows:
    - `crt-co-mesa-sheriff-property-pets`: "The statute states the property must remain for a 'reasonable amount of time'" isn't in the current 13-40-122, which gives no duty to store and immunity for following the officer's lawful directions; how long is reasonable is for the courts; the pamphlet's pet line is completed from 122(2.5); the lien's limits from 38-20-102(3), 107, 109(1), 116;
    - `crt-co-mesa-sheriff-pamphlet-summons`: "next day" mailing of "a copy of the summons" vs. 13-40-112(2)'s summons and complaint by the next business day (the pamphlet is never later), and the victim-survivor personal-service rule (112(1)) the pamphlet leaves out;
    - `crt-co-mesa-clerk-filing`: the county page's self-represented e-filing in eviction cases vs. the statewide "An Eviction case cannot be started in CCE";
    - `crt-co-21jd-ao-2024-10-magistrates`: the order's consent requirement matches 13-6-501(5); only its names are out of date.

### Read for the rows (official text on disk)
- C.R.S. 2026:
  - 13-6-410; 13-6-501(5);
  - 13-40-104(1)(d)-(e); 13-40-107; 13-40-108; 13-40-111(1); 13-40-112; 13-40-113(4)(a), (a.5); 13-40-113.5; 13-40-115; 13-40-117; 13-40-118; 13-40-122 (whole);
  - 30-1-104(1)(a.5), (b.5), (h), (h.5), (gg), (1.5), (2); 30-1-105.5; 30-1-106(1);
  - 38-12-1302(1); 38-12-1303(1)-(3);
  - 38-20-102(1)-(3); 38-20-107; 38-20-109; 38-20-116(1)-(2).
- C.R.C.P. 507 and 515 (`rules/lexis/`).
- Statewide VERIFIED rows taken as given and pointed to: summons, service, posting, notice, demand, for-cause, no-fault, mediation, trial setting, remote, writ, pets, property, appeal, magistrate, fee waiver, small claims, venue, time computation and self-help rows, each named in its row.
- Not read, so no row states them: C.R.M. 6 and 8 (named by AO 2024-10), CJD 05-03 (named by AO 15-03), 13-40-120 and 38-12-1303(5) beyond the VERIFIED rows that state them, C.R.C.P. 306(a) beyond co-rule-306-a-time-computation, 30-11-107(1)(t), 30-10-520 (cited by the pamphlet), Resolution MCM 2023-47, and the subpoena and other fees on the schedule.

### Not reached or not found (what's left to do)
- **Not published** (each row states the cautious course):
  - FED docket days, return times and the division that hears evictions;
  - how a filing fee is paid for an emailed new case, and whether the clerk takes filings by mail;
  - which magistrate now sits in Division 6, and on what days small claims are heard;
  - how much of each writ fee is mileage, and the move-out fee's amount.
- **For the checker:**
  - the AO 15-03 quote (scanner text layer) against the page image;
  - whether `crt-co-mesa-sheriff-writ-fee` rightly calls only the hourly charge a conflict;
  - whether `crt-co-mesa-sheriff-notices` is rightly a conflict given the pages call themselves a general guide;
  - whether `crt-co-mesa-sheriff-property-pets` should call the "reasonable amount of time" statement a conflict.
- **Then** the independent check, rounds 1-3 (SOP rule 80), and a spot-check of about five high-stakes rows: the notices pointer and posting, the zone mileage, the writ fee, remote participation and the writ timing.

### Contacts
- `court-contacts-CO.csv`: 8 rows, each from published pages named in `source_file`:
  - Mesa County Court: clerk, self_help, courthouse and sheriff_civil;
  - its Small Claims Division: clerk;
  - the 21st JD: clerk, self_help and courthouse.
- `python3 scripts/legal-tracker/check-court-contacts.py`: OK (CO: 92 rows).

### Check
- Quote check: 0 missing pieces across 16 rows.
- `python3 scripts/legal-tracker/check-court-research.py CO`: OK (CO: 151 courts, 443 rule rows).

## Mesa rows: round 1 (2026-12-03)
- **Report:** `check-mesa-2026-12-03-r1.md`. 1 serious, 6 minor, 9 OK. All quotes verbatim; AO 15-03 matches its page image.
- **Serious: `sheriff-notices`.** The pamphlet's list of notice contents is now sized against 13-40-106(1)-(4):
  - the description of the violation and the premises;
  - the SSI, SSDI and Colorado Works mediation statement;
  - the language rule;
  - the victim-survivor repayment-plan statement for rent demands.
  
  The pamphlet's ageless "other occupant" is measured against 108(1)'s "older than fifteen", and 108(2)'s victim-survivor service steps and the CARES Act 30-day notice are added.
- **Minor:**
  - writ fee: the order of possession's hourly charge over $200; advance fees and certified fee bills (30-1-116(1), 106(2), 109); the base fees read as $186 plus zone mileage, under the cap;
  - clerk-filing: non-attorneys can e-file only domestic relations and eviction cases;
  - property-pets: 38-20-116's good faith, one-year records and publication;
  - writ-execution: the (a.5) writ statement;
  - fed-hearings: (a.5) worded the right way round;
  - pamphlet-summons: venue as in the statewide row.
- Each fix was applied after Claude Code read its source. Guard OK.

## Mesa rows: round 2 (2026-12-03)
- **Report:** `check-mesa-2026-12-03-r2.md`. 0 serious, 5 minor, 11 OK. Round 1's fixes hold.
- **Applied** by Claude Code after reading each source:
  - sheriff-notices: 106(4)'s nine-month repayment plan;
  - writ fee: the order of possession passes $200 at two deputy-hours ($201);
  - clerk-filing: registering and opting in, the statewide page's fee-waiver bar (quote added), and a note that whether that bar meshes with 113.5(1)(b) is for the courts;
  - AO 2024-10 and sc-not-published: no division named. The Judges and Staff page and the Virtual Courtrooms page list the magistrates in different divisions.
- **Correction:** the clerk-filing quote edit first went into the rule text by mistake; it was moved to the quote column.
- Guard OK.

## Mesa rows: round 3, spot-check, merge (2026-12-03)
- **Round 3** (`check-mesa-2026-12-03-r3.md`, the last): 15 OK, 1 minor, 0 serious.
  - The fix: pamphlet-summons now mails the summons and complaint by the next business day after filing, in every case (13-40-112(2)).
  - Applied after Claude Code read the subsection.
- **Spot-check:** Claude Code read the official text behind five high-stakes rows while applying rounds 1 to 3, and each matches:
  - notice contents and service: 13-40-106(1)-(4), 108(1)-(2);
  - writ fee: 30-1-104(1)(gg), 106(2), 109, 116(1);
  - summons mailing: 112(2);
  - lien disposal: 38-20-116;
  - writ statement: 122(1)(a.5).
- **Merge:** the 16 rows are VERIFIED and in `court-rules-CO.csv`, read back after writing:
  - Mesa County Court: 10;
  - its Small Claims Division: 1;
  - the 21st JD: 5.

  The staging file was removed with `git rm`. The three courts are RESEARCHED. Guards OK.
- **Next unit:** rank 10, Broomfield County Court (17th JD, county only).

## Broomfield rows: drafting (2026-12-03)
Phase 4, unit 10 (busiest first): Broomfield County Court, its Small Claims Division, and the Broomfield Police Department's Civil Unit (Broomfield's sheriff function). 11 rows in `staging/court-broomfield.csv`, all NEEDS_REVIEW, last checked 2026-12-03:
- court layer, Broomfield County Court: 10 (six of them the Civil Unit's practice, filed under the court it serves, as the sheriffs' practices are in the earlier units);
- court layer, its Small Claims Division: 1;
- district layer: 0. The 17th JD rows (`crt-co-17jd-*`, from the Adams unit) were not redrafted. No 17th JD document applies to Broomfield differently: the Broomfield page carries the same district statements (no audio recordings except when required by law; the free clinics flyer), the same WebEx sheet (same SHA-256) and no chief judge orders (topic 15 listing empty, as in the Adams unit).

Every quote was machine-checked against the saved text (each piece split on `[...]`, whitespace collapsed, curly quotes and dashes folded, Unicode compatibility folding, zero-width spaces dropped): 0 missing pieces, none matched only without spaces. The build script is `~/court-corpus-build/CO/tools/build-broomfield-staging.py`; it also checks that every id a row names exists. Only additions or differences from the statewide layers are drafted; statewide rows are pointed to by id. No independent check yet.

### Saved (`~/court-corpus-build/CO/courts/broomfield/`, URL, UTC time and SHA-256 in `SOURCES.txt`)
- 21 requests through `tools/fetch-broomfield.sh`, plain curl, one at a time, at least 5 seconds apart, first 2026-12-04T04:52:53Z, last 04:56:49Z; 20 saved. Text in `broomfield/txt/` (`pdftotext -layout` and plain `.raw.txt`; HTML through `tools/h2t.py`).
- coloradojudicial.gov (10): the Broomfield County page (topic 15); the Broomfield Combined Courts location page; Judges and Staff; Virtual Courtrooms; the "17th Judicial District - Broomfield" page (bond hearing time only, no row); the Chief Judge Orders and Directives listing (empty); Cases of Interest (empty); the 17th JD WebEx sheet (media/18160); site searches for "Broomfield eviction" and "Broomfield small claims" (both "No results found.").
- City and County of Broomfield, www.broomfield.org (10): the Police Civil Unit page; Police Divisions and Units; the police home page; the Civil Unit FAQs; the Eviction Procedures and Guidelines (April 2025, 11 pages); the simplified Civil Fee Schedule (February 2024); the full Civil Fee Schedule (Resolution 2011-152); the Information for Service form; the 2026 mileage zone map; and Ordinance No. 2269 as published (DocumentCenter/View/48037: Municipal Code chapter 2-60, approved on second reading May 13, 2025).
- **Blocked:** nothing refused. `FAILURES.txt` records one DNS failure, not a block: the Civil Unit page links the full fee schedule at `http://co-broomfield.civicplus.com/DocumentCenter/View/2308`, a host that didn't resolve; the same path on www.broomfield.org served it.
- Not fetched: Jury, Probation, the bond schedule, the Prohibited Items sheet (media/16284), the child care and parenting class pages, the statewide forms, transcript, records and interpreter pages, the Google map tool, Broomfield's rental assistance and resources pages, and the Broomfield Municipal Code itself (code compliance; the codified 2-60-060).
- **OCR and scans: the checker should compare with the page image.** The 2026 zone map (`bpd-zone-map.pdf`) is one image with no text layer; OCR'd at 150 dpi with tesseract into `broomfield/ocr/zone-map.txt`; its legend shows the same five zone fees ($7, $3, $2, $4, $6) as the schedules. No row quotes it. Every quoted PDF has a text layer.
- Copied for the quote check: `crt-co-broomfield-courthouse` quotes the statewide E-Filing for Non-Attorneys page saved in the Douglas unit; `crt-co-broomfield-sc-not-published` quotes the saved Lexis C.R.C.P. 507 and 515; Colo. Const. art. XX, sec. 11 is from the official 2026 text (`crs2026-title-00.txt`).

### Who serves civil process and executes writs in Broomfield
- Broomfield has no sheriff's office. Colo. Const. art. XX, sec. 11: Broomfield's ordinances "shall designate the officers who shall perform the acts and duties required of county officers". Ordinance No. 2269's text of Municipal Code 2-60-060: "The police department includes all municipal police functions and all county sheriff functions, including but not limited to court security, jail management, and civil process." The Civil Unit page: "All evictions in Broomfield are executed by the Broomfield Police Department Civil Unit."
- The codified section wasn't read (only the ordinance as published, approved on second reading, "effective seven days after publication following final passage"). The rows say "as set out in Ordinance No. 2269".
- **30-1-104 applies to "sheriffs".** Whether it binds Broomfield's police department in its sheriff function isn't settled by the statutes read. Broomfield's own fee schedule says it is "pursuant to C.R.S. 30-1-104" and "30-1-116", and the eviction guide cites 30-1-104(1)(gg), so the rows measure Broomfield's fees against the sections it cites and say so (`crt-co-broomfield-bpd-civil-process` notes). (h.5)(II) has zone fees set by a board of county commissioners' resolution; Broomfield's council resolution for the June 2026 zones wasn't found or read.

### Findings
- **The court publishes almost nothing for landlords,** as in Adams: one courthouse; a "Protection Orders & Small Claims" section reading "New content here. Under construction."; a Residential Evictions section linking statewide forms and outside help; a "Broomfield Eviction Returns" WebEx room on the district sheet; "contact the Clerk's Office for questions related to Civil Returns on monetary cases". The Clerk's Office closes 11:30 to 12:30 daily. No filing email.
- **The Civil Unit is the richest source:** service in person, by mail or by email (unlike Mesa); Broomfield addresses only; $35 / $20 plus a zone fee; a $200 writ deposit with itemized charges; a two-hour limit with the landlord supplying workers; property to the public right of way; a 72-hour code compliance warning.

### Where a court or Civil Unit practice and a rule above don't mesh (each row quotes the practice and states the rule above; the rule above controls)
1. `crt-co-broomfield-bpd-notices`: the guide's "anywhere from 3 to 30 days", "A Notice to Quit may let the tenant know the lease period is ending", and "served or posted", against:
   - 38-12-1303(1), (2)(c), (3), (5) (cause; 90 days no-fault, 45 for an active-duty move-in) and 1302(1);
   - 13-40-107(1)-(2) (91 days for exempt tenancies of a year or more);
   - 13-40-104(1)(d)-(e), 106(1)-(4) (contents, with 106(4)'s nine-month repayment plan);
   - 108(1)-(2) (older than fifteen; attempts on two separate days; victim-survivor: three attempts, then posting plus certified mail or courier);
   - the CARES Act 30 days.
   **Highest stakes.**
2. `crt-co-broomfield-bpd-writ-fee`: the full schedule's note (2), keeping a difference under $25 between actual costs and the deposit "to administrative costs", vs. 30-1-104(1)(gg) (actual expenses, detailed accounting) and 30-1-106(1) ("nor shall he or she charge, demand, or receive any greater sum"). The itemized charges adding past $200 within two hours aren't called a conflict, since the guide bills extra only past two hours.
3. `crt-co-broomfield-virtual-prior-approval`: "prior approval" vs. 13-40-113.5(1)(a), (2) in county court residential evictions.
4. Differences, not called conflicts, stated in the rows:
   - `crt-co-broomfield-bpd-summons-guide`: "typically ... at least 10-14 days" vs. 13-40-111(1)'s 7 to 14; the guide leaves out 112(2)'s next-business-day mailing, 112(3)'s seven days (Rule 306(a)), 112(1)'s victim-survivor personal-service rule, and 115(1)'s possession-only judgment on posting;
   - `crt-co-broomfield-bpd-property-pets`: the guide's "minimum standard of care" beside 13-40-122(2)'s "lawful directions"; the lien's limits (38-20-102(3)(a)-(b), 107, 109(1), 116); the landlord's pet posting duty (122(2.5));
   - `crt-co-broomfield-bpd-civil-process`: the FAQ's "$2.00 per person, per location" mileage, out of date beside the posted zone fees;
   - `crt-co-broomfield-court-resource-center`: two different Thursday closed hours on the same page.

### Read for the rows (official text on disk)
- C.R.S. 2026:
  - 8-4-123; 13-6-501(5);
  - 13-40-104(1)(d)-(e); 13-40-106; 13-40-107; 13-40-108; 13-40-111(1); 13-40-112; 13-40-113.5; 13-40-115; 13-40-122 (whole);
  - 30-1-104 (whole), 30-1-105.5, 30-1-106 to 30-1-111, 30-1-116;
  - 38-12-1302(1); 38-12-1303(1)-(3);
  - 38-20-102, 38-20-107, 38-20-109, 38-20-116(1)-(2).
- Colo. Const. art. XX, secs. 10 and 11; C.R.S. 13-5-118 (the 17th JD is Adams and Broomfield).
- C.R.C.P. 507 and 515 (`rules/lexis/`).
- Statewide VERIFIED rows taken as given and pointed to: notice, demand, for-cause, no-fault, service, summons, posting, remote, trial setting, writ, pets, property, small claims, venue, time computation, fee waiver and self-help rows, each named in its row.
- Not read, so no row states them: the Broomfield Municipal Code (codified 2-60-060; code compliance), Resolution 2011-152 itself and any zone resolution, 16-2.5-103, 30-11-107(1)(t), 38-12-1303(5) beyond the VERIFIED row, C.R.C.P. 306(a) beyond co-rule-306-a-time-computation, CJD 23-03 beyond its row.
- Read, no row: the guide's mobile home section (park evictions, out of scope) and its section on removing a former employee under 8-4-123 (no court case; the civil standby fee, $66 an hour for two officers, has no 30-1-104 paragraph, for the courts if it matters).

### Not reached or not found (what's left to do)
- **Not published** (each row states the cautious course):
  - FED return-date practice, docket days, mediation and the division that hears evictions;
  - who hears small claims, and on what days;
  - which of the two Thursday closed hours is current;
  - the council's adoption of the June 2026 zones.
- **For the checker:**
  - whether `crt-co-broomfield-bpd-writ-fee` rightly calls note (2)'s $25 retention a conflict, and rightly doesn't call the itemized charges one;
  - whether `crt-co-broomfield-bpd-notices` is rightly a conflict given the guide calls itself general information;
  - whether the rows say no more about 30-1-104 reaching Broomfield's police department than the statutes support;
  - the zone map OCR against the page image (no row quotes it).
- **Then** the independent check, rounds 1-3 (SOP rule 80), and a spot-check of about five high-stakes rows: the notices, the writ fee, remote participation, summons service and writ execution.

### Contacts
- `court-contacts-CO.csv`: 5 rows, each from published pages named in `source_file`:
  - Broomfield County Court: clerk, self_help, courthouse and sheriff_civil (the Police Department's Civil Unit);
  - its Small Claims Division: clerk.
- `python3 scripts/legal-tracker/check-court-contacts.py`: OK (CO: 97 rows).

### Check
- Quote check: 0 missing pieces across 11 rows.
- `python3 scripts/legal-tracker/check-court-research.py CO`: OK (CO: 151 courts, 454 rule rows).

## Broomfield rows: round 1 (2026-12-03)
- **Report:** `check-broomfield-2026-12-03-r1.md`. 0 serious, 8 minor (9 edits in 6 rows), 5 rows fully OK.
  - The notices row is sized right against 38-12-1302, 1303 and 13-40-104 to 108.
  - The under-$25 refund retention is a real conflict with 30-1-106(1), which bars charging "any greater sum" than the fees allowed. Claude Code read 106 whole.
- **Applied** by Claude Code after reading each source:
  - authority: no "separate sheriff's office" claim, and Ordinance 2269's "as far as applicable" kept;
  - writ fee: measured against the statute Broomfield's own guide and schedule cite;
  - civil process: the 7-day service deadline placed correctly;
  - summons: the landlord line made consistent, and posting supports only a possession judgment;
  - writ execution: "all other occupants" attributed to the guide, and the 72-hour warning no longer called municipal code;
  - property and pets: 38-20-107(1)'s sixty days;
  - small claims: 515(a)'s venue and evidence clause.
- Guard OK.

## Broomfield rows: round 2 (2026-12-03)
- **Report:** `check-broomfield-2026-12-03-r2.md`. 0 serious, 13 minor (16 edits in 8 rows), 3 rows fully OK.
- **Applied** by Claude Code after reading each source:
  - Ordinance 2269: the saved copy is the first-reading version (published April 2025), so the rule says it sets out the code unchanged for a May 13 second reading. It doesn't claim the approval, since that line was printed before the vote.
  - The six rows' leftover "no separate sheriff's office" notes are removed.
  - 30-1-116(1)'s "if the same can be ascertained".
  - The city council does a board of county commissioners' duties under Colo. Const. art. XX, sec. 12, read in the official C.R.S. title 00 text.
  - 38-20-109(1): posting only where the county has no newspaper; 107(1)'s extension of up to 30 days by agreement.
  - 13-40-113.5(1)(b) lets either party without an attorney (landlords too) e-file motions and other papers, so the fee-waiver bar is framed as "doesn't mesh, for the courts".
  - 13-6-410 is in the small claims citation.
- Guard OK. Round 3 next.

## Broomfield rows: round 3, spot-check, merge (2026-12-03)
- **Round 3** (`check-broomfield-2026-12-03-r3.md`, the last): 10 OK, 1 minor (a line-break space in a quote), 0 serious.
- **Spot-check:** Claude Code read the official text behind five high-stakes rows while applying rounds 1 to 3, and each matches:
  - refund retention: 30-1-106 whole;
  - authority: Colo. Const. art. XX, sec. 12, and Ordinance 2269's first-reading copy;
  - e-filing: 13-40-113.5(1)(b);
  - small claims default: C.R.C.P. 515(a);
  - lien: 38-20-107(1), 109(1).
- **Merge:** the 11 rows are VERIFIED and in `court-rules-CO.csv`, read back after writing:
  - Broomfield County Court: 10;
  - its Small Claims Division: 1.

  The staging file was removed with `git rm`. Both courts are RESEARCHED; the 17th JD stays with the Adams unit. Guards OK.
- **Contacts:** 5 rows in `court-contacts-CO.csv`.
- **Next unit:** rank 11, Fremont County Court (11th JD).

## Fremont rows: drafting (2026-12-03)
Phase 4, unit 11 (busiest first): Fremont County Court (Cañon City), its Small Claims Division and the 11th JD, District Court (Chaffee, Custer, Fremont and Park; the other three county courts are later units, and the district rows apply to them). 15 rows in `staging/court-fremont.csv`, all NEEDS_REVIEW, last checked 2026-12-03:
- court layer, Fremont County Court: 9 (four of them the Fremont County Sheriff's practice, filed under the court it serves, as in the earlier units);
- court layer, its Small Claims Division: 1;
- district layer, "11th Judicial District, District Court": 5.

Every quote was machine-checked against the saved text (each piece split on `[...]`, whitespace collapsed, curly quotes and dashes folded, Unicode compatibility folding): 0 missing pieces, none matched only without spaces. The build script is `~/court-corpus-build/CO/tools/build-fremont-staging.py`; it also checks that every id a row names exists. Only additions or differences from the statewide layers are drafted; statewide rows are pointed to by id. No independent check yet.

### Saved (`~/court-corpus-build/CO/courts/fremont/`, URL, UTC time and SHA-256 in `SOURCES.txt`)
- 44 requests through `tools/fetch-fremont.sh`, plain curl, one at a time, at least 5 seconds apart, first 2026-12-04T05:19:27Z, last 05:25:31Z; 41 saved. Text in `fremont/txt/` (`pdftotext -layout`; HTML through `tools/h2t.py`).
- coloradojudicial.gov (36): the Fremont County page (topic 29); the Fremont Combined Court location page; Judges and Staff; Virtual Courtrooms; Self-Help Resources; Collections & Payments D11; the bond hearing page (no row); the Chief Judge Orders and Directives listing, all 8 pages (73 items); 14 directives (26-01, 16-04, 18-03, 17-05, 17-06, 17-03, 17-02, 17-01, 16-05, 08-03, 08-02, 06-02, 02-01, 00-02); media/6593 (linked as "Chief Justice Directive 23-02"; it is CJD 23-03); the Legal Resource Day flyer (media/20385); the Ask an Attorney flyer (media/16240); the 2026 Free Legal Clinics flyer (media/19190); site searches for "Fremont eviction", "Fremont small claims" and "11th judicial district local rules" (all "No results found.").
- Fremont County Sheriff (5): the county's home page www.fremontco.com (to find the sheriff's link); fremontsheriff.org (home); the Civil Process page and its two PDFs (the 2026 civil fee and mileage schedule, the Civil Process Information Form) on crimewatch.net, the host the county site links for the sheriff's pages.
- **Blocked:** coloradojudicial.gov answered **403** to media/16238 (the Self-Help page's "Free Legal Clinics" link) at 05:25:25Z. One request already queued in the same loop (media/19190) went out 6 seconds later; after that, no further request went to coloradojudicial.gov in this unit, and nothing was retried or worked around. Logged in `FAILURES.txt`.
- Not blocks (also in `FAILURES.txt`): www.fremontco.gov didn't resolve (a wrong guess at the county's host; the county is www.fremontco.com); the sheriff home's relative civil-process link answered 404 on fremontsheriff.org, and the same path on crimewatch.net, the host the county site links, served it.
- Not fetched: Cases of Interest, Jury, Probation, the "11th Judicial District Webex and Phone Conference Information" link (/livestream-and-virtual-courtrooms?topic=29), the Webex participant controls PDF, the interpreter, transcript (JDF 4), records and mediator pages, the remaining directives (read by title: criminal, juvenile, jury, security and personnel matters), the sheriff's other pages, and any Fremont County commissioners' resolution on the sheriff's zone fees (not searched for).
- **OCR and scans:** none. Every saved PDF has a text layer; no page image needs comparing. The flyers are laid out in columns, so their quotes are short pieces.
- Copied for the quote check: `crt-co-fremont-clerk-filing` and `crt-co-11jd-cjd-08-03-district-efiling` quote the statewide E-Filing for Non-Attorneys page saved in the Douglas unit; `crt-co-11jd-cjd-17-01-cost-bonds` and `-18-03-recordings` quote the saved Lexis C.R.C.P. 411; `crt-co-fremont-money-returns` quotes C.R.C.P. 312(a); `crt-co-fremont-sc-not-published` quotes C.R.C.P. 507 and 515.

### Which orders govern Fremont County
- The 11th JD is Chaffee, Custer, Fremont and Park Counties; Fremont's district and county courts share the Fremont Combined Court and its clerk's office.
- No local rules are linked from the county page, and the site search found none (weak evidence, as for the earlier districts).
- The chief judge's 73 listed directives (1989-2026) include none on evictions, county civil money cases or small claims. Rows: 18-03 (no audio recordings), 17-01 (no cost bond for civil appeals), 16-05 (closures), 08-03 (attorneys' mandatory e-filing in district court civil cases, with 17-02 on original documents). Read, no row: 26-01, 16-04, 17-03, 17-05, 17-06, 06-02 (stated in the 18-03 row), 08-02, 02-01, 00-02. Row: `crt-co-11jd-which-orders-govern`.
- The county court publishes only its return days: "County Civil Money - Monday at 9:00 a.m." and "County Court FED - Thursday at 9:00 a.m." No civil procedures notice, mediation program or small claims page.

### Findings
- **Filing:** pleadings may be faxed (719-204-2275), mailed or brought in; "Emailed pleadings will not be accepted or docketed." The county page flags e-filing for non-attorneys in DR and FED cases; an eviction still can't be started in CCE.
- **One county judge** (Robak, Division A) and a County Court Magistrate (Talbot, Division C); who hears FED and small claims isn't published.
- **The sheriff's office is closed Fridays**, takes papers until 3:00 p.m. for same-day processing, charges zone mileage for each attempt (recommending three prepaid attempts), and keeps refunds under $5. Its writ fee ($155 plus mileage) and order of possession deposit ($200, actual expenses) are within 30-1-104(1)(gg). No eviction-day procedure is published.
- **The district gives no audio recordings** (18-03), as Pueblo and Mesa.

### Where a court or sheriff practice and a rule above don't mesh (each row quotes the practice and states the rule above; the rule above controls)
1. `crt-co-fremont-sheriff-civil-service`: zone mileage "calculated on a roundtrip for each service attempt", with one-, two- and three-attempt columns, vs. 30-1-104(1)(h.5)(II) ("regardless of the number of attempts" within an operational period) and (h.5)(I) (actual miles).
2. `crt-co-fremont-sheriff-refund-under-5`: no refund of an overpayment under $5.00 vs. 30-1-106(1) ("any greater sum") and 30-1-116(1) (fees in advance "if the same can be ascertained"); the same conflict as Broomfield's under-$25 retention.
3. `crt-co-fremont-remote`: "prior approval from the court" vs. 13-40-113.5(1)(a), (2) and 113(4)(c) in residential county court evictions.
4. `crt-co-11jd-cjd-18-03-recordings`: no audio recordings vs. 13-6-410 (a tape recording satisfies the transcript for a small claims appeal); small claims appeals only.
5. `crt-co-fremont-clerk-filing`: the statewide page's fee-waiver e-filing bar vs. 13-40-113.5(1)(b); whether they mesh is for the courts (as in Mesa and Broomfield).
6. Differences, not called conflicts, stated in the rows:
   - `crt-co-fremont-sheriff-eviction-posting`: the form's "posted on the final attempt? YES or NO" is a choice the statutes limit: posting only after diligent effort, never on a victim-survivor who gave written or actual notice (112(1)), mailing by the next business day after filing in every case (112(2)), 7 days before the return counted backward (112(3), Rule 306(a)), possession only after posting (115(1)); for notices, two separate days of attempts and the victim-survivor steps of 108(2);
   - `crt-co-11jd-cjd-17-01-cost-bonds`: the directive names only C.A.R. 7; whether it reaches the C.R.C.P. 411(a) appeal bond (which for a defendant also secures the judgment) is for the courts; the 13-40-118 rent deposit is separate;
   - `crt-co-11jd-cjd-08-03-district-efiling`: pro se parties file on paper in district court; 13-40-113.5(1)(b) reaches only county court residential actions, so no conflict;
   - `crt-co-fremont-sheriff-writ-fee`: within (gg); the detailed accounting and once-per-location transportation are stated from the statute.

### Read for the rows (official text on disk)
- C.R.S. 2026:
  - 13-6-410; 13-6-501(5);
  - 13-40-108; 13-40-111(1); 13-40-112; 13-40-113(1), (4); 13-40-113.5; 13-40-115; 13-40-118; 13-40-122(1)-(2);
  - 30-1-104 (whole), 30-1-105.5, 30-1-106, 30-1-109, 30-1-116; 30-11-107(1)(t).
- C.R.C.P. 312(a), 411, 507, 515 (`rules/lexis/`).
- Statewide VERIFIED rows taken as given and pointed to: summons, service, posting, notice service and contents, mediation, trial setting, remote, writ, pets, property, appeal, magistrate, fee, fee waiver, county civil venue and limit, small claims, venue, time computation and self-help rows, each named in its row.
- Not read, so no row states them: C.A.R. 7 (named by 17-01), C.R.M. 7(b) (named by 26-01), CJDs 05-01, 05-03, 95-01, C.R.C.P. 121 § 1-26 beyond the directives' quotations, 13-40-106 and 13-40-120 beyond the VERIFIED rows that state them, any Fremont commissioners' resolution on zone fees, and the federal standard mileage rate behind the sheriff's $.725.

### Not reached or not found (what's left to do)
- **Not published** (each row states the cautious course):
  - who hears FED returns and small claims (the county judge or the County Court Magistrate), and small claims days;
  - how a filing fee is paid with a mailed or faxed new case;
  - the sheriff's eviction-day procedure, how many attempts and days come before posting "on the final attempt", and whether a commissioners' resolution sets the zone fees.
- **For the checker:**
  - whether `crt-co-fremont-sheriff-refund-under-5` is rightly a conflict (the refund policy is the county finance office's, stated on the sheriff's page);
  - whether `crt-co-fremont-sheriff-civil-service` should measure the per-attempt zone fees against (h.5)(I) as well as (II), given the schedule cites the per-mile rate;
  - whether `crt-co-11jd-cjd-17-01-cost-bonds` rightly leaves the reach of 17-01 to C.R.C.P. 411(a) bonds "for the courts";
  - whether `crt-co-fremont-sheriff-eviction-posting` is rightly a difference, not a conflict.
- **Then** the independent check, rounds 1-3 (SOP rule 80), and a spot-check of about five high-stakes rows: the eviction posting choice, the zone mileage, the refund retention, remote participation and the writ fee.

### Contacts
- `court-contacts-CO.csv`: 8 rows, each from published pages named in `source_file`:
  - Fremont County Court: clerk, self_help, courthouse and sheriff_civil;
  - its Small Claims Division: clerk;
  - the 11th JD (Fremont location only): clerk, self_help and courthouse.
- `python3 scripts/legal-tracker/check-court-contacts.py`: OK (CO: 105 rows).

### Check
- Quote check: 0 missing pieces across 15 rows.
- `python3 scripts/legal-tracker/check-court-research.py CO`: OK (CO: 151 courts, 469 rule rows).

## Fremont rows: round 1 (2026-12-03 night)
- **Report:** `check-fremont-2026-12-03-r1.md`, worked from disk only. 0 serious, 8 minor (11 edits), 7 OK. The high-stakes conflicts are sized right: zone mileage, the under-$5 refund, remote, 18-03 against 13-6-410, 17-01, and 08-03.
- **Applied** by Claude Code after reading each source:
  - 113(1)(b): "asserts", not "shows";
  - Thursday returns usually fit, but not around closure days such as December 24, 2026;
  - 113(4)(c) applies after an answer;
  - eviction-posting: the summons mailing is now stated as tied to posting, with mailing in every case as the cautious course; 108(2)'s steps given in full;
  - 116(1)'s billing-account exception;
  - "Chief Justice Directive 05-03" (17-06 voided the district's own 05-03);
  - "@ 3:00" as the page puts it;
  - 17-02 reaches all district and county court cases.
- Guard OK.

## Fremont rows: round 2 (2026-12-03 night)
- **Report:** `check-fremont-2026-12-03-r2.md`. 0 serious, 1 minor, 14 OK. All 11 of round 1's edits hold.
- **Applied:** writ-fee now carries 30-1-116(1)'s billing-account exception (30-1-106(2)), matching the refund row. Claude Code read both earlier in this session.
- Guard OK. Round 3 next.

## Fremont rows: round 3, spot-check and merge (2026-12-03 night)
- **Report:** `check-fremont-2026-12-03-r3.md`. 0 serious, 5 minor (6 edits), 10 OK. All 96 quote pieces are verbatim.
- **Applied** by Claude Code after reading each source:
  - money-returns: C.R.C.P. 312(a)'s exceptions, including Rule 304(e)'s appearance date at least 14 days after service by publication or mail;
  - eviction-posting: "written or actual notice" (13-40-112(1));
  - writ-fee: "within the statute's cap", noting that the schedule is silent on the detailed accounting 30-1-104(1)(gg) requires;
  - 17-01: C.R.C.P. 411(a)'s record-fee deposit and docketing in the district court within 35 days;
  - which-orders-govern: Directive 26-01 covers district court magistrates only.
- **Spot-check** by Claude Code against the 2026 C.R.S.: sheriff-civil-service ((h.5)(I)-(II); "during a sheriff's operational period"), refund-under-5 (30-1-106(1), 116(1)), remote (113.5(1)(a)), eviction-posting (112(1)-(2)), writ-fee ((gg)'s $200, two hours and detailed accounting). All match.
- **Merged:** 15 rows VERIFIED into court-rules-CO.csv in layer order, with a read-back: Fremont County Court 9, Small Claims 1, 11th JD 5. The staging file is removed. The three courts are RESEARCHED. Chaffee, Custer and Park county pages are still unread.
- **Next unit:** rank 12, Garfield, which needs coloradojudicial.gov. It's paused after the 403 until Taylor says the site may be tried again (needs-taylor.md).

## Garfield rows: drafting (2026-12-04)
Phase 4, unit 12 (busiest first): Garfield County Court (Glenwood Springs, plus the Associate Court in Rifle), its Small Claims Division and the 9th JD, District Court (Garfield, Pitkin and Rio Blanco; the Pitkin and Rio Blanco county courts are later units, and the district rows apply to them). 18 rows in `staging/court-garfield.csv`, all NEEDS_REVIEW, last checked 2026-12-04:
- court layer, Garfield County Court: 11 (six of them the Garfield County Sheriff's practice, filed under the court it serves, as in the earlier units);
- court layer, its Small Claims Division: 1;
- district layer, "9th Judicial District, District Court": 6.

Every quote was machine-checked against the saved text (each piece split on `[...]`, whitespace collapsed, curly quotes and dashes folded, Unicode compatibility folding): 0 missing pieces, none matched only without spaces; a planted wrong piece was caught (negative test). The build script is `~/court-corpus-build/CO/tools/build-garfield-staging.py`; it also checks that every id a row names exists. Only additions or differences from the statewide layers are drafted; statewide rows are pointed to by id. No independent check yet.

### Saved (`~/court-corpus-build/CO/courts/garfield/`, URL, UTC time and SHA-256 in `SOURCES.txt`)
- 47 requests through `tools/fetch-garfield.sh`, plain curl, one at a time, at least 5 seconds apart, first 2026-12-04T20:04:12Z, last 20:14:30Z; all 47 answered 200 and were saved. Text in `garfield/txt/` (`pdftotext -layout`; HTML through `tools/h2t.py`). coloradojudicial.gov answered normally throughout; no 403, 429, CAPTCHA or bot page (`FAILURES.txt` records none).
- coloradojudicial.gov (39): the Garfield County page (topic 30); the Garfield County Courthouse and Rifle Associate Court location pages; Judges and Staff; Virtual Courtrooms (and the county page's "Link to Virtual Courtrooms By Judge", a byte-identical page); Collections & Payments D09; the Chief Judge Orders and Directives listing, all 6 pages (60 items); 22 orders (25-09, 25-08, 25-06, 25-05, 25-01, 24-03, 23-06, 23-02, 20-02, 20-05, 20-09, 17-03, 05-07, 16-01, 14-02, 11-01, 10-03, 09-02, 08-03, 03-05, 93-4, 05-06) plus the county page's own link to 20-02 (the same file); site searches for "Garfield eviction", "Garfield small claims" and "9th judicial district local rules" (all "No results found.").
- Garfield County Sheriff (8): the county's home page www.garfield-county.com (canonical www.garfieldcountyco.gov; to find the sheriff's link); www.garcosheriff.com (home); the Civil, Civil Process Fees and Evictions pages; the Civil Process Information Sheet, the REQUIRED Eviction Acknowledgment Form (Landlord Stipulations and Responsibilities for Evictions) and the 2021 Rental Assistance flyer.
- Not fetched: Cases of Interest, Jury, Probation, the weekend bond and bond hearing pages, the record-search forms (media/6673, 6674), the judicial nominating pages, JDF 4 and the statewide transcript request page, the interpreter, ADA, records and Find a Mediator pages, the Civil Standby sheet, the sheriff's other pages, the remaining orders (read by title: criminal, juvenile, dependency, domestic relations, probate, water, jury, bond and personnel matters), and any Garfield commissioners' resolution on the sheriff's ZIP-code mileage (not searched for).
- **OCR and scans:** five orders are scans with no text layer and were OCR'd at 300 dpi with tesseract (`tools/ocr-garfield.sh`; `garfield/ocr/`, copied to `txt/*.ocr.txt`, marked OCR): 17-03, 08-03, 03-05, 93-4, 05-06. 23-06 has a poor embedded text layer ("Cotnty", "firsrnamed"), so it was OCR'd again and page 1 compared with the page image; the ZIP lists and the "only be accepted" sentence match. The quotes from 23-06 are checked against the fresh OCR. Every other saved PDF has a text layer.
- Copied for the quote check: `crt-co-garfield-clerk-filing` and `crt-co-9jd-ao-10-03-district-efiling` quote the statewide E-Filing for Non-Attorneys page saved in the Douglas unit; `crt-co-garfield-ao-23-06-location` quotes the Jefferson eviction packet (media/14796) for the "C" case number; `crt-co-9jd-ao-05-07-recordings` quotes the saved Lexis C.R.C.P. 411; `crt-co-garfield-returns-not-published` quotes C.R.C.P. 312(a); `crt-co-garfield-sc-not-published` quotes C.R.C.P. 507 and 515.

### Which orders govern Garfield County
- The 9th JD is Garfield, Pitkin and Rio Blanco Counties. Garfield County Court has two locations, Glenwood Springs (109 8th St.) and the Special Associate County Court in Rifle (200 E. 18th St.); the district court sits in Glenwood Springs.
- No local rules are linked from the county page, and the site search found none (weak evidence, as for the earlier districts).
- The chief judge's 60 listed orders (1990-2026) include none on eviction, county civil money or small claims procedure. Rows: 05-07 (no copies of recordings; transcripts), 10-03 (attorneys' mandatory e-filing in district court civil cases), 16-01 (closures), 23-02 (devices in court facilities), 20-02 (WebEx procedures, linked from the county page) and 23-06 (which Garfield County Court location takes a county civil case, by the defendant's ZIP code). Read, no row: 25-08 (district case assignments; supersedes 25-05), 25-09, 25-06, 24-03, 14-02, 09-02, 25-01, 17-03, 11-01, 08-03 (the older Garfield ZIP list), 93-4, 03-05, 05-06, 20-05 and 20-09. Row: `crt-co-9jd-which-orders-govern`.
- The county court publishes no return days, civil procedures notice, mediation program or small claims page.

### Findings
- **Two locations, assigned by ZIP code (AO 23-06):** county civil "C" cases go to Glenwood Springs (81601, 81623) or Rifle (81647, 81652, 81650, 81635) by the first-named defendant's residence and "shall only be accepted for filing in the proper Court"; small claims may be filed at either. The order is silent on unlisted Garfield ZIP codes (81630 De Beque, 81637 Sweet Water, post office boxes) and on defendants outside the county; the row says to follow where the clerk accepts the case and the court's papers. That evictions are "C" cases rests on the Judicial Branch's Jefferson eviction packet example ("26C00123").
- **Filing:** in person; the pages don't publish email or fax filing. Glenwood is open 8:00 to 4:50; Rifle closes 12:00 to 1:00.
- **Two county judges** (Pototsky in Rifle, Division I; Roff in Glenwood Springs, Division K), no county court magistrate listed; who hears FED and small claims isn't published.
- **Recordings:** the district doesn't copy recordings (05-07), as Pueblo, Mesa and Fremont; transcript requests go by email to Courtreporter09@, and e-filing a request doesn't reach the transcriber.
- **The sheriff** has two civil offices (Glenwood for the East Division, the Rifle Annex for the West), is open Monday to Friday with a 4:00 close on Wednesdays, prices mileage by ZIP code with three attempts included, takes a $200 writ deposit, requires a signed eviction acknowledgment form, and publishes eviction-day duties (crew size, bags, curb, vehicles towed, 24 hours' notice to cancel).

### Where a court or sheriff practice and a rule above don't mesh (each row quotes the practice and states the rule above; the rule above controls)
1. `crt-co-garfield-sheriff-civil-service`: ZIP-code mileage figures that "include three (3) service attempts" with "additional fees" for more, described as "actual mileage traveled", plus more for miles outside city limits, vs. 30-1-104(1)(h.5)(I) (actual miles) and (II) (a single ZIP-code fee "regardless of the number of attempts or actual mileage" within an operational period, set by commissioners' resolution).
2. `crt-co-garfield-sheriff-writ-timing`: the writ "normally not effective until ten (10) days after the courts issue it" and "not effective until 48 hours after issuance" vs. 13-40-122(1)(a), (a.5), (b) (48 hours after judgment before issue; 10 or 30 days after judgment before execution).
3. `crt-co-garfield-sheriff-property-pets`: "The Plaintiff or their representative is responsible for animals and/or pets" vs. 13-40-122(2.5) (the officer inspects, gives pets to the tenant or calls animal control; no pet left unattended).
4. `crt-co-garfield-remote`: "prior approval from the court" vs. 13-40-113.5(1)(a), (2) and 113(4)(c) in residential county court evictions (as in Fremont).
5. `crt-co-9jd-ao-05-07-recordings`: no copies of recordings vs. 13-6-410 (a tape recording satisfies the transcript for a small claims appeal); small claims appeals only.
6. `crt-co-garfield-clerk-filing`: the statewide page's fee-waiver e-filing bar vs. 13-40-113.5(1)(b); whether they mesh is for the courts (as in Mesa, Broomfield and Fremont).
7. Differences, not called conflicts, stated in the rows:
   - `crt-co-garfield-sheriff-eviction-service`: notices and the FED packet "can be served personally, or can be posted"; the statutes limit posting (13-40-108's two separate days and the victim-survivor steps; 13-40-112's diligent effort, personal service only for a victim-survivor, mailing by the next business day after filing, 7 days before the return); the sheriff's three attempts on different dates fit the two-day rule;
   - `crt-co-garfield-sheriff-writ-fee`: a $200 deposit with a $60 posting fee, two deputies, $64 an hour and fees for rescheduling, measured against (gg)'s $200 actual-expense limit for the first two hours, detailed accounting and once-per-location transportation; whether a rescheduled eviction is a new "execution" is for the courts;
   - `crt-co-garfield-sheriff-property-pets`: removed property "considered abandoned" vs. 13-40-122(2)-(4) and 38-20-116 (the lien's thirty-day presumption and fifteen days' certified notice before disposal);
   - `crt-co-garfield-ao-23-06-location`: a within-county choice of location, not venue;
   - `crt-co-9jd-ao-10-03-district-efiling`: pro se parties file on paper in district court; 13-40-113.5(1)(b) reaches only county court residential actions;
   - `crt-co-9jd-ao-20-02-webex`: the 2020 order's premise (all hearings by WebEx) and access codes are out of date; the current page's prior-approval rule and codes govern.
   - Fits the statute, no conflict: the under-$1.00 refund policy (refunded on request), the $35, $20, $60 and $20 service fees and the $10 further paper (30-1-104(1)(a.5), (b.5), (c.5), (g), 30-1-105.5), and the 49-day writ expiry (13-40-115(3)).

### Read for the rows (official text on disk)
- C.R.S. 2026:
  - 13-1-117, 13-1-118 (cited by 16-01); 13-6-410;
  - 13-40-108; 13-40-111(1); 13-40-112; 13-40-113(4)(c); 13-40-113.5; 13-40-115; 13-40-117; 13-40-118; 13-40-122;
  - 30-1-104 (whole), 30-1-105.5, 30-1-106, 30-1-108, 30-1-109, 30-1-116;
  - 38-20-116(1)-(2).
- C.R.C.P. 312(a), 411, 507, 515 (`rules/lexis/`).
- Statewide VERIFIED rows taken as given and pointed to: summons, service, posting, notice service and contents, mediation, trial setting, remote, writ timing and expiry, pets, property, appeal, magistrate, fee, fee waiver, county civil venue and limit, small claims, venue, time computation and self-help rows, each named in its row.
- Not read, so no row states them: CJD 05-03 (named by 05-07), CJD 08-04 (named by 16-01), C.R.C.P. 107 and C.R.S. 18-9-111, 18-9-117 (named by 23-02), C.R.C.P. 121 § 1-26 (named by 10-03), C.R.M. 6, 13-40-120 beyond the VERIFIED row that states it, the state towing rules for vehicles left at an eviction, any Garfield commissioners' resolution on mileage, and the mileage rate behind the sheriff's $0.50 a mile.

### Not reached or not found (what's left to do)
- **Not published** (each row states the cautious course):
  - FED and county civil return days, who hears FED and small claims, and small claims days;
  - whether either location takes emailed or faxed pleadings, and how a filing fee is paid by mail;
  - where 23-06 sends a case whose first-named defendant's ZIP code isn't listed or who lives outside the county;
  - whether a commissioners' resolution sets the sheriff's ZIP-code mileage; how the $200 writ deposit is settled after a cancellation.
- **For the checker:**
  - whether `crt-co-garfield-sheriff-civil-service` rightly measures the ZIP-code figures against both (h.5)(I) and (II), given the page calls them both "ZIP Code specific" and "actual mileage";
  - whether `crt-co-garfield-sheriff-property-pets` rightly calls the pets statement a conflict (the form's "plan in place" could be read as the landlord's access duty under (2.5)(a)(III)) and the "abandoned property" statement a difference;
  - whether `crt-co-garfield-sheriff-writ-fee` rightly leaves rescheduling charges "for the courts";
  - whether the "C" designation evidence (the Jefferson packet's example case number) is enough for `crt-co-garfield-ao-23-06-location` to say evictions are included.
- **Then** the independent check, rounds 1-3 (SOP rule 80), and a spot-check of about five high-stakes rows: the ZIP-code mileage, the writ timing, the pets, remote participation and 23-06's location rule.

### Contacts
- `court-contacts-CO.csv`: 12 rows, each from published pages named in `source_file`:
  - Garfield County Court: clerk (Glenwood Springs, Rifle), self_help, courthouse (Glenwood Springs, Rifle) and sheriff_civil (Glenwood Springs office, Rifle Annex);
  - its Small Claims Division: clerk (Glenwood Springs, Rifle);
  - the 9th JD (Garfield location only): clerk, self_help and courthouse.
- `python3 scripts/legal-tracker/check-court-contacts.py`: OK (CO: 117 rows).

### Check
- Quote check: 0 missing pieces across 18 rows.
- `python3 scripts/legal-tracker/check-court-research.py CO`: OK (CO: 151 courts, 487 rule rows).

## Garfield rows: round 1 (2026-12-04)
- **Report:** `check-garfield-2026-12-04-r1.md`, worked from disk only. 0 serious, 10 minor (17 edits), 8 OK. The checker's 28 quoted source pieces were machine-checked by Claude Code against the Garfield texts, the 2026 C.R.S. and the saved rules (0 missing) before applying.
- **Applied:**
  - district e-filing: points to `crt-co-closely-held-entity-rep` for a landlord without an attorney;
  - closures: a process word removed from `rule`;
  - AO 23-06: evictions "appear to be included" as "C" cases (one sample case number isn't enough to state it), with a cautious course that works either way;
  - remote: 113(4)(c) applies after an answer (as in Fremont);
  - sheriff civil service: the mileage conflict narrowed (the three attempts are on different dates, so (h.5)(II) doesn't bar a fee for a further set; only extra miles "outside city limits" in the same ZIP code clearly fail (II), and a fixed figure regardless of miles fails (I)); 30-1-116(1)'s "if the same can be ascertained"; ask for a certified fee bill (30-1-109);
  - eviction service: mailing tied to posting (112(2), as in Fremont); two separate days of attempts for notices; 108(2)'s "all reasonable efforts" and courier option;
  - writ timing: counting from issue ends later than counting from judgment, so the tenant's time isn't cut, but the sheriff may count from issue; the "48 hours after issuance" and the missing 30-day cases are the faults;
  - writ fee: ask for the deposit's unused balance (30-1-106(1));
  - eviction day and property: 38-20-116's good-faith and notice conditions, and the same cautious course in both rows (store the property, follow the lien statute; whether 13-40-122(2)'s immunity covers discarding it is for the courts).
- **Correction (round 2):** round 1 also asked for six edits to `quote` and `citation` (written as "Add to `quote` ...", "widen the 116(1) piece ..."). Claude Code's apply script recognized only "Replace:" blocks and skipped them without an error, so this entry overstated what was applied. Round 2 restated them; the script now applies "In `field`, replace:" blocks and refuses any fix line it doesn't recognize.
- Guard OK. Round 2 next.

## Garfield rows: round 2 (2026-12-04)
- **Report:** `check-garfield-2026-12-04-r2.md`, worked from disk only. 0 serious, 10 minor (21 edits), 8 OK. Round 1's 17 `rule` edits hold.
- **Applied** after machine-checking the 12 new quote pieces against the saved sources (0 missing):
  - round 1's six skipped edits: 113(4)'s "After an answer is provided" piece (remote); the civil page's per-mile round-trip piece (civil service); 30-1-106(1) in `citation` and `quote` (writ fee); 38-20-116(1), (2) widened to the good-faith condition, "signed by the addressee only" and publication (property and pets);
  - 30-1-116(1)'s opening exception for 30-1-106(2) billing accounts (civil service, writ fee; as Fremont round 2);
  - a units slip in the civil-service mileage sentence;
  - 13-40-108(2)'s "all reasonable efforts" sentence added to the eviction-service quote;
  - notes: round 2 asked for each changed row's notes to record rounds 1 and 2; round 3 found five rows (remote, sheriff civil service, eviction service, writ fee, property and pets) where that wasn't done, and this line overstated it. Fixed in round 3.
- Guard OK. Round 3 next.

## Garfield rows: round 3, spot-check and merge (2026-12-04)
- **Report:** `check-garfield-2026-12-04-r3.md`. 0 serious, 9 minor (11 edits), 9 OK. All 167 quote pieces are verbatim; every pointer id exists; round 1's late quote and citation edits hold.
- **Applied:**
  - which-orders-govern: AO 25-08's advisement and return-filing dockets are criminal, not eviction returns;
  - clerk filing: evictions "appear to be" "C" cases, matching the 23-06 row;
  - returns: C.R.C.P. 312(a)'s exceptions, including Rule 304(e) (as Fremont);
  - eviction service: "written or actual notice" (13-40-112(1), as Fremont);
  - notes: the five rows' round 2 record; 10-03's paragraph numbers.
- **Spot-check** by Claude Code against the 2026 C.R.S. and the saved orders: writ timing (13-40-122(1)(a), (a.5), (b): 48 hours after judgment before issue, 10 or 30 days after judgment before execution, daytime only); property and pets (122(2), (2.5): officer inspects, tenant or animal control takes the pets, none left unattended; landlord immunity for following the officer's directions); eviction service (112(1)-(4): personal service only for a victim-survivor who gave written or actual notice, posting after diligent effort, mailing by the next business day); remote (113.5 and 113(4)(c), after an answer); AO 23-06 (ZIP lists; "C" cases only in the proper location; small claims at either). All match.
- **Merged:** 18 rows VERIFIED into court-rules-CO.csv with a read-back (the 9th JD's 6 after the 11th JD's district rows; Garfield County Court's 11 and its Small Claims Division's 1 at the end). The staging file is removed. The three courts are RESEARCHED. Pitkin and Rio Blanco county pages are later units.
- **Next unit:** rank 13, La Plata County Court and the 6th JD.

## La Plata rows: drafting (2026-12-04)
Phase 4, unit 13 (busiest first): La Plata County Court (Durango), its Small Claims Division and the 6th JD, District Court (Archuleta, La Plata and San Juan; the Archuleta and San Juan county courts are later units, and the district rows apply to them). 11 rows in `staging/court-la-plata.csv`, all NEEDS_REVIEW, last checked 2026-12-04:
- district layer, "6th Judicial District, District Court": 4;
- court layer, La Plata County Court: 6 (one of them the La Plata County Sheriff's practice, filed under the court it serves, as in the earlier units);
- court layer, its Small Claims Division: 1.

Every quote was machine-checked against the saved text (each piece split on `[...]`, whitespace collapsed, curly quotes and dashes folded, Unicode compatibility folding): 79 pieces, 0 missing, none matched only without spaces; a planted wrong piece was caught (negative test, `--negative-test`). The build script is `~/court-corpus-build/CO/tools/build-la-plata-staging.py`; it also checks that every id a row names exists. Only additions or differences from the statewide layers are drafted; statewide rows are pointed to by id. No independent check yet.

### Saved (`~/court-corpus-build/CO/courts/la-plata/`, URL, UTC time and SHA-256 in `SOURCES.txt`)
- 26 requests through `tools/fetch-la-plata.sh`, plain curl, one at a time, at least 5 seconds apart, first saved 2026-12-04T20:53:09Z, last 21:00:47Z (the three 403s at 20:58:01-20:58:13Z). Text in `la-plata/txt/` (`pdftotext -layout`; HTML through `tools/h2t.py`).
- coloradojudicial.gov (20, all 200; no 403, 429, CAPTCHA or bot page): the La Plata County page (topic 40); the La Plata County Courthouse location page; Judges and Staff; Virtual Courtrooms; Collections & Payments D06; the Chief Judge Orders and Directives listing, all 3 pages (21 items); 8 orders (2021-24, 2021-21, 2021-22, 2021-15, 2022-2, 17-15, 2009-1, 2005-8); the statewide Transcript Request page the county page links; site searches for "La Plata eviction", "La Plata small claims" and "6th judicial district local rules" (all "No results found.").
- **lpcgov.org (La Plata County's own site, which hosts the sheriff's pages; 6 requests):** the county home page, the Sheriff's Office page and its Civil Process page answered 200. The three PDFs that page links (Civil Fees updated 04.29.2026; Civil Process Request Form, April 2024; Information on Evictions and Writs of Restitution) each answered **403**. The fetch loop sent the second and third PDF requests (6 and 12 seconds after the first 403) before it stopped, which it shouldn't have; nothing more has gone to lpcgov.org. Logged in `la-plata/FAILURES.txt` and `needs-taylor.md` ("La Plata County's site (lpcgov.org) answered 403 ..."). The 403 bodies weren't saved.
- Not fetched: Cases of Interest, Jury, Probation, the Weekend Bond Hearing page, the parenting class list, the 6th JD ODR mediator roster (an outside application), JDF 4 itself, the interpreter, ADA, records and Find a Mediator pages, the sheriff's contact page and other pages, the "State of Colorado Eviction Forms" link (courts.state.co.us), the Archuleta and San Juan county pages (later units), and the 13 orders read by title only (criminal advisements, warrants, juvenile transport, tribal court civil commitments, bond schedule, administrative authority, traffic tickets, misdemeanor filings).
- **OCR and scans:** six orders are scans with no text layer and were OCR'd at 300 dpi with tesseract (`tools/ocr-la-plata.sh`; `la-plata/ocr/`, copied to `txt/*.ocr.txt`, marked OCR): 2021-24, 2021-21, 2021-22, 2021-15, 2022-2, 17-15. 2005-8 (21 pages) has a poor embedded text layer ("kanscripts", "ChiefJustice"), so its pages 1-3 (the order and the La Plata Combined Court recording form) were OCR'd again; the quotes from 2005-8 are checked against the fresh OCR. 2009-1 has a usable text layer.
- Copied for the quote check: `crt-co-la-plata-clerk-filing` quotes the statewide E-Filing for Non-Attorneys page saved in the Douglas unit; `crt-co-6jd-ao-2005-8-recordings` quotes the saved Lexis C.R.C.P. 411; `crt-co-la-plata-returns-not-published` quotes C.R.C.P. 312(a); `crt-co-6jd-ao-2021-15-county-dismissal` quotes C.R.C.P. 341(a); `crt-co-la-plata-closures` quotes C.R.C.P. 306(a); `crt-co-la-plata-sc-not-published` quotes C.R.C.P. 507 and 515.

### Which orders govern La Plata County
- The 6th JD is Archuleta, La Plata and San Juan Counties. La Plata has one location, the La Plata County Courthouse (1060 East Second Ave, Suite 106, Durango), where both the district court and the county court sit; the building also houses federal court offices and a courtroom the federal court sometimes uses (2021-24).
- No local rules are linked from the county page, and the site search found none (weak evidence, as for the earlier districts).
- The chief judge's 21 listed orders (2005-2023) include none on eviction or small claims procedure, and none on weather closures. Rows: 2005-8 (transcripts; no copies of recordings without a court order; with 2021-22 on filing transcripts), 2021-24 (devices in court facilities) and 2021-15 (a plaintiff's pre-answer motion to dismiss in county court civil cases becomes a C.R.C.P. 341(a)(1) notice, dismissed by the clerk's minute order). Read, no row: 2021-21 (pro se filing in domestic relations cases: in person, by mail or e-filing), 2022-2 (magistrates in family law cases), 17-15 (JDF 208 in criminal cases), 2009-1 (payment order across criminal and traffic cases). Row: `crt-co-6jd-which-orders-govern`.
- The county court publishes no return days, civil procedures notice, mediation program or small claims page.

### Findings
- **Filing:** in person in Durango; the clerk's office is open 7:30 to 4:30 and closed at 3:00 on seven listed 2026 staff-meeting dates. No email, fax or mail filing is published for civil cases (2021-21's mail filing is domestic relations only).
- **Two county judges** (Reynolds, Division A; Schmittel, Division B) and a District Court Magistrate (Law); who hears FED and small claims isn't published.
- **Dismissal before an answer (2021-15):** the clerk may treat a plaintiff's motion to dismiss without prejudice as a Rule 341(a)(1) notice and close the case by minute order. Useful for a landlord whose tenant paid or left before the return.
- **Recordings:** the district bars copies of recordings without good cause and a court order, and won't arrange listening (2005-8), but the order's own 2005 La Plata form sells a listening CD ($10 search fee and $35 a hearing). Transcripts start only after payment arrangements; only a court-designated transcriptionist's transcript is accepted; transcripts from an e-filed case are filed in it (2021-22).
- **Remote:** the county page says to appear in person "unless previously authorized", and the virtual page requires prior approval, as in Garfield and Fremont.
- **The sheriff's** Civil Process page gives the office (283 Girard Street), the phone, Monday-to-Friday service, the information needed (a physical address and a place of employment), La Plata addresses only and fees paid before any attempt. Its fee list, request form and eviction information couldn't be read (403), so La Plata has no sheriff fee, writ or eviction-day rows yet.

### Where a court or sheriff practice and a rule above don't mesh (each row quotes the practice and states the rule above; the rule above controls)
1. `crt-co-la-plata-remote`: "Parties should appear in person ... unless previously authorized" and "prior approval from the court" vs. 13-40-113.5(1)(a), (2) and 113(4)(c) in residential county court evictions (as in Garfield and Fremont).
2. `crt-co-6jd-ao-2005-8-recordings`: no copies of recordings without a court order vs. 13-6-410 (a tape recording satisfies the transcript for a small claims appeal); small claims appeals only.
3. `crt-co-6jd-ao-2021-15-county-dismissal`: the clerk's minute order dismisses "without prejudice" vs. C.R.C.P. 341(a)(1)'s two-dismissal rule (a notice of dismissal by a plaintiff who has once dismissed an action on the same claim is an adjudication on the merits); and the rule's window closes when an answer is filed or served, whichever first.
4. `crt-co-la-plata-clerk-filing`: the statewide page's fee-waiver e-filing bar vs. 13-40-113.5(1)(b); whether they mesh is for the courts (as in Mesa, Broomfield, Fremont and Garfield).
5. Differences, not called conflicts, stated in the rows:
   - `crt-co-6jd-ao-2005-8-recordings`: the order and its own attached form disagree on CDs; which one the clerk follows today isn't published;
   - `crt-co-la-plata-closures`: the listed closed days count as legal holidays under C.R.C.P. 306(a)(2); a 3:00 early close isn't a day the court is closed.
   - Fits the statute, no conflict: the sheriff's fees in advance (30-1-116(1), with its 30-1-106(2) billing-account exception).

### Read for the rows (official text on disk)
- C.R.S. 2026:
  - 13-6-410;
  - 13-40-111(1); 13-40-113(4)(c); 13-40-113.5; 13-40-117; 13-40-118;
  - 30-1-104(1)(gg), 30-1-106, 30-1-109, 30-1-116.
- C.R.C.P. 306(a), 312(a), 341(a), 411, 507, 515 (`rules/lexis/`).
- Statewide VERIFIED rows taken as given and pointed to: summons, service, posting, notice service, mediation, trial setting, remote, writ timing, expiry, pets and property, appeal, magistrate, fee, fee waiver, county civil venue and limit, civil rules in FED, small claims, venue, time computation and self-help rows, each named in its row.
- Not read, so no row states them: CJD 05-03 as now amended (2005-8 attaches the 2005 text, not relied on), C.R.C.P. 107 and C.R.S. 18-9-111, 18-9-117 (named by 2021-24), 13-40-120 beyond the VERIFIED row that states it, and the sheriff's three PDFs.

### Not reached or not found (what's left to do)
- **Not published** (each row states the cautious course):
  - FED and county civil return days, who hears FED and small claims, and small claims days;
  - whether civil pleadings may be emailed, faxed or mailed, and how a filing fee is paid by mail;
  - whether the clerk today sells listening CDs (the 2005 form) or follows 2005-8's bar;
  - a weather closure policy.
- **Blocked:** the sheriff's fee list, request form and eviction information (403; `needs-taylor.md`). If Taylor's Chrome can open them, add the sheriff fee, writ and eviction-day rows (as Garfield's) before round 1 or as a later targeted addition.
- **For the checker:**
  - whether `crt-co-6jd-ao-2021-15-county-dismissal` rightly calls the minute order's "without prejudice" a conflict with 341(a)(1)'s two-dismissal rule, and whether its reading of "before the service or filing of an answer" is right; whether the order reaches FED cases (the row says it appears to, through `crt-co-fed-civil-rules-apply`);
  - whether `crt-co-la-plata-closures` rightly treats a 3:00 early close as an ordinary day under 306(a)(2);
  - whether `crt-co-6jd-ao-2005-8-recordings` rightly reports the 2005 form's CD charges as the form's, not a current practice;
  - whether `crt-co-la-plata-sheriff-civil-service` says too much about statewide limits for a row whose practice is mostly unread.
- **Then** the independent check, rounds 1-3 (SOP rule 80), and a spot-check of about five high-stakes rows: the dismissal order and Rule 341, remote participation, the recordings and 13-6-410, the closures and 306(a), and the sheriff's fees in advance (30-1-116, 30-1-106).

### Contacts
- `court-contacts-CO.csv`: 8 rows, each from published pages named in `source_file`:
  - La Plata County Court: clerk, self_help, courthouse and sheriff_civil (283 Girard Street; no email published);
  - its Small Claims Division: clerk;
  - the 6th JD (La Plata location only): clerk, self_help and courthouse.
- `python3 scripts/legal-tracker/check-court-contacts.py`: OK (CO: 125 rows).

### Check
- Quote check: 0 missing pieces across 11 rows (79 pieces); negative test caught the planted piece.
- `python3 scripts/legal-tracker/check-court-research.py CO`: OK (CO: 151 courts, 498 rule rows).

### La Plata sheriff rows from the Chrome reads (2026-12-04)
- **Sources:** the sheriff's three PDFs, refused to the shell (403), were read in Taylor's Chrome through Claude in Chrome at 21:08-21:09 UTC (lpcgov.org redirects them to the county's web host, cms9files.revize.com); the viewer had no text layer, so they were transcribed verbatim from page images, with the bytes hashed in the page: `la-plata/chrome/sheriff-civil-fees.txt` (fee list, 4/29/2026), `sheriff-evictions.txt` (Information on Evictions and Writs of Restitution, file stamp May 2020), `sheriff-request-form.txt` (Civil Process Information Sheet, April 2024); URL, time, size and SHA-256 at the end of `SOURCES.txt`. Each row's `source_url` is the lpcgov.org link the Civil Process page gives. Nothing was fetched for these rows. This supersedes the drafting section's "Blocked" item and its line that La Plata has no sheriff fee, writ or eviction-day rows.
- **Rows** (`staging/court-la-plata.csv`, now 16, all NEEDS_REVIEW; built by `~/court-corpus-build/CO/tools/build-la-plata-staging.py`):
  - updated `crt-co-la-plata-sheriff-civil-service`: the information sheet, the $35/$20/$60/$20 service fees against 30-1-104(1)(a.5), (b.5), (c.5), (g), 30-1-105.5's $10 further paper, the mileage methods in (h.5), fees in advance and the fee bill;
  - added `crt-co-la-plata-sheriff-notice-sheet`, `-eviction-service`, `-writ-timing`, `-writ-fee`, `-collection-fees`;
  - `crt-co-la-plata-sc-not-published`: notes only (the fee list has no small claims line; a civil summons is $35).
- **Where the sheriff's sheets and the statutes don't mesh (each row quotes both; the statute controls):**
  1. `notice-sheet`: a "three days" demand (citing 104(1)(d)-(e)) vs. ten days residential, three nonresidential or employer-provided, five exempt residential (13-40-104(1)(d), (e), (5)(c)-(d); ten days since HB 19-1118, before the sheet's file stamp); "used only when the tenant has failed to meet the obligations" vs. the no-fault notice under 38-12-1303; the contents list vs. 13-40-106(1)-(4) as it stands (specific description, date and time, mediation statement, language, repayment-plan statement); CARES Act 30 days.
  2. `eviction-service`: posting tied to "If no money judgment is sought" vs. 13-40-112(2) (posting after diligent effort, whatever is sought; mailing by the next business day) and 13-40-115(1)-(2) (what turns on the method is the money judgment); "at least five working days, not including Sundays and holidays" vs. 112(3)'s seven days (since SB 12-175), counted under C.R.C.P. 306(a); "13-40-12" and "38-40-112" read as 13-40-112, and the return cited to 13-40-113 is 112(3)'s endorsement; personal service only for a victim-survivor who gave written or actual notice (112(1)); notices: 13-40-108's two separate days and the victim-survivor steps.
  3. `writ-timing`: the sheet's 48 hours fits 13-40-122(1)(a), but it omits the 10- or 30-day wait after judgment, the victim-survivor statement and daytime execution (122(1)(a), (a.5), (b)) and the 49-day expiry (115(3)).
  4. `civil-service`: "the statutory rate for each attempted service" fits as mileage per trip ((h.5)(I)) or the $20 return; read as a further $35 per attempt, it doesn't fit (a.5); the mileage method used isn't published.
  - Fits the statute, not called a conflict: the service fees at the caps; $35 writ posting plus $60 an hour and the $60 order for possession within (gg)'s $200 for two hours at the printed rates (the row says why a per-deputy rate could pass it); $20 garnishments ((g)); $75 writ of execution (levy is mileage and actual expenses, (j)); "Only Sheriff's officers can execute" (122(1)(c)).
  - Not relied on: the colors, "orange posting" and "Pink if $$" (the sheriff's own codes, not explained); the distraint warrant and civil standby lines; the mobile home park points (park lots have their own rules).
- **Read for the rows (official 2026 text on disk):** C.R.S. 13-40-104(1)(d), (e), (e.5), (j), (5), and its Source note; 13-40-106; 13-40-108; 13-40-110(1); 13-40-111(1); 13-40-112 and its Source note; 13-40-113(1); 13-40-115; 13-40-122(1)-(2.5) and its Source note; 30-1-101(1)(d) (La Plata is a fourth-class county); 30-1-104; 30-1-105.5; 30-1-106; 30-1-108; 30-1-109; 30-1-116. Statewide VERIFIED rows pointed to, not restated beyond what each row needs.
- **For the checker:** compare the transcripts with the PDFs' images (the quote check can only match the transcripts); whether the civil-service row sizes "each attempted service" right; whether the writ-fee row is right not to call the per-hour rate a conflict when the number of deputies isn't published; whether the eviction-service row's "cautious course is to mail in every case" (as Garfield) and its reading of the sheet's citation slips are right; whether the collection row reads (g) rightly for a writ of continuing garnishment.
- **Check:** quote check 153 pieces across 16 rows, 0 missing (the six sheriff rows: 80 pieces, 0 missing), none matched only without spaces; the script's planted negative test caught its piece, and four planted near-miss pieces in the sheriff rows ("ten days" for "three days", $65.00 for $60.00, "seven working days", "each actual service only") were each caught. Every id a row names exists. `python3 scripts/legal-tracker/check-court-research.py CO`: OK (CO: 151 courts, 503 rule rows).

## La Plata rows: round 1 (2026-12-04)
- **Report:** `check-la-plata-2026-12-04-r1.md`. 0 serious, 8 minor (20 edits; the report's summary says 23, a miscount: it holds 20 fix blocks, all applied), 8 OK. All 153 quote pieces verbatim (checker's own script); every pointer id exists. The drafter's open points agreed: 2021-15's two-dismissal conflict and "whichever first occurs"; the 3:00 early close as an ordinary day; the writ fee's per-deputy point not a conflict ($155 and $275 correct); mail in every case; "13-40-12" and "38-40-112" read as 13-40-112; 104(1)(g) covering continuing garnishment.
- **Applied:** 2005-8's form undated and its CD charges not restated on any current page; 2021-24's three missing exclusions; 30-1-105.5(2) zone or ZIP mileage; notice sheet ((e.5), (j) periods, the exempt-agreement condition, a self-contradicting note); eviction service (no reading of the "orange posting" code); writ timing ((a.5)'s victim-survivor statement; exceptions kept apart from it); collection fees ((z)'s demand-for-payment trigger and settlement liability); small claims (515(a): the return proves service at least 15 days before trial).
- **Transcript correction (Claude Code):** the checker noted the fee transcript was an excerpt (landlord lines only). That was Claude Code's transcription choice, though the whole table had been read. The transcript is rewritten to the full table from the same page images (50 lines; the excerpt kept in the scratchpad), and the collection-fees row's "no levy, custody, sale or commission charges" was wrong: the table has a certificate of levy ($30.00), a notice of hearing, levy or sheriff's sale ($35.00) and a release of levy ($35.00). The row now names them; three rows' notes updated; round 2 checks the levy lines against 30-1-104.

## La Plata rows: round 2 (2026-12-04)
- **Report:** `check-la-plata-2026-12-04-r2.md`. 0 serious, 9 minor (22 edits, all applied), 7 OK. Round 1's 17 row edits hold; its 3 notes edits were superseded by the transcript correction. 157 quote pieces verbatim; pointer ids exist.
- **Levy lines against 30-1-104:** all fit. $30.00 certificate of levy, purchase or redemption is the $30 limit in (m), (s), (dd), (ff); the $35.00 notice of hearing, levy or sale and the $35.00 release of levy or attachment are at (a.5)'s $35 for other civil process; advertising a sale is (r), up to $30 plus its cost. Other lines the rows use fit (g), (j), (a.5), (b.5), (c.5), (gg).
- **Applied:** collection fees (the levy measurement and quotes; the "Round 2: check" instruction replaced by the result); notice sheet (the "no three-day demand" line limited to rent, lease-violation and nuisance demands, so it doesn't reach 13-40-107.5's substantial-violation notice); small claims ("Notice & Summons to Appear", $35.00, 15 days, may be the small claims summons, unlabeled); civil service ("other lines" no longer reads as complete); notes (the six sheriff rows no longer ask for an image comparison, which no saved file allows; the 8 rows changed in round 1 record it).
- **Correction to this log:** the sheriff section above says the fee list "has no small claims line"; the full table has the unlabeled "Notice & Summons to Appear" line, as the small claims row now says.

## La Plata rows: round 3, spot-check and merge (2026-12-04)
- **Report:** `check-la-plata-2026-12-04-r3.md`. 0 serious, 4 minor (6 edits, all applied), 12 OK. Rounds 1-2 hold; 166 quote pieces verbatim; pointer ids exist; the checker re-read 13-40-104 to 122, 13-6-405 and 410, 30-1-104 to 116, C.R.C.P. 411(b) and 511(b).
- **Applied:** writ timing (122(1)(a)'s two exceptions reach only the 30-day wait for tenants on benefits; the 10-day wait applies in every case; 30-1-104(1.5) "shall contract"); collection fees ((y) is a sale of personal property; real estate is (x)); 2021-15 notes (13-40-116 read: it covers a dismissal "upon the trial" only); round 2 recorded in two rows' notes.
- **Spot-check** by Claude Code against the 2026 C.R.S., the court rules and the saved order: notice sheet (13-40-104(1)(d): ten days residential, three nonresidential or employer-provided, five exempt, no waiver); writ timing (122(1)(a): 48 hours before issue; the substantial-violation and small-landlord exceptions attach to the 30-day benefits wait; (a.5) victim-survivor statement and 30 days; daytime only); eviction service and remote (13-40-112 and 113.5, as read for Garfield today); 2021-15 dismissal (the order's OCR: the clerk "may treat such a motion as a notice to dismiss pursuant to CRCP 341(a)(1)" and dismisses "without prejudice"; C.R.C.P. 341(a)(1)'s "whichever first occurs" and second-dismissal adjudication quoted verbatim). All match.
- **Merged:** 16 rows VERIFIED into court-rules-CO.csv with a read-back (the 6th JD's 4 after the 9th JD's district rows; La Plata County Court's 11 and its Small Claims Division's 1 at the end). The staging file is removed. The three courts are RESEARCHED.
- **Next unit:** rank 14 in phase4-order-CO.csv.

## Montrose rows: drafting (2026-12-04)
Phase 4, unit 14 (busiest first): Montrose County Court (Montrose, and its Nucla location), its Small Claims Division and the 7th JD, District Court (Delta, Gunnison, Hinsdale, Montrose, Ouray and San Miguel; the other county courts are later units, and the district rows apply to them). 23 rows in `staging/court-montrose.csv`, all NEEDS_REVIEW, last checked 2026-12-04:
- district layer, "7th Judicial District, District Court": 11;
- court layer, Montrose County Court: 11 (six of them the Montrose County Sheriff's practice, filed under the court it serves, as in the earlier units);
- court layer, its Small Claims Division: 1.

Every quote was machine-checked against the saved text (each piece split on `[...]`, whitespace collapsed, curly quotes and dashes folded, Unicode compatibility folding): 283 pieces, 0 missing, none matched only without spaces; a planted wrong piece was caught (`--negative-test`), and five planted near-miss pieces ("seven (7) days" for the sheriff's ten, $65.00 for the $60.00 writ fee, "10 days" for "48 hours" in the writ sheet, "first-class mail" for 2003-05's certified mail, "$24.99" for 97-6's $14.99) were each caught. The build script is `~/court-corpus-build/CO/tools/build-montrose-staging.py` (rows in `montrose-rows.py`); it also checks that every id a row names exists and every source file is on disk. Only additions or differences from the statewide layers are drafted; statewide rows are pointed to by id. No independent check yet.

### Saved (`~/court-corpus-build/CO/courts/montrose/`, URL, UTC time and SHA-256 in `SOURCES.txt`)
- 69 requests through `tools/fetch-montrose.sh`, plain curl, one at a time, at least 5 seconds apart, 2026-12-04T21:38:26Z to 21:47:30Z. Every response was 200; no 403, 429, CAPTCHA or bot page from any site (`montrose/FAILURES.txt` says so; no `needs-taylor.md` item). The script stops all requests to a host at its first non-200 or bot page. Text in `montrose/txt/` (`pdftotext -layout`; HTML through `tools/h2t.py`; .docx through `tools/docx2txt.py`).
- coloradojudicial.gov: the Montrose County page (topic 49); the Montrose County Justice Center and Nucla Montrose Associate Court location pages; Judges and Staff; Virtual Courtrooms; Collections & Payments D07; the Chief Judge Orders and Directives listing, all 18 pages (176 items; index `txt/cjo-index.tsv`); 32 listed orders, the Transcript Ordering Policy (media/16263) and the Pro Bono Resources sheet (media/11998), both linked from the county page; the statewide Transcript Request page; site searches for "Montrose eviction", "Montrose small claims" and "7th judicial district local rules" (all "No results found.").
- montrosecounty.net: the county home page (it links the sheriff's site).
- montrosecountysheriffsoffice.com: the home page, the Civil Process page, the Civil Process Information Sheet (PDF, REV: 6-30-25, text layer), Civil Process - Fees (.docx, July 2025), Execution of a Writ of Restitution - Informational Sheet (.docx, June 2025; its "attached example" Notice of Writ isn't in the file) and the Permits and Fees page.
- Not fetched: the JDF 4 PDF, CJD 05-03, CJD 06-01, CJD 95-02, the interpreter, ADA, records, Find a Mediator and Office of Dispute Resolution pages, the Weekend Bond Hearing page, the 2026 On-Call Judge List, the legal aid programs' sites, the Delta, Gunnison, Hinsdale, Ouray and San Miguel county pages (later units), and the 144 listed orders read by title only.
- **OCR and scans:** 18 orders are Canon scanner files with embedded text layers of mixed quality; all were OCR'd again at 300 dpi with tesseract (`tools/ocr-montrose.sh`; `montrose/ocr/`, copied to `txt/*.ocr.txt`, marked OCR): 2020-18, 2019-03, 2018-04, 2008-05, 2007-02, 2003-05, 2003-04, 2002-05, 2000-07, 97-6, 97-4, 97-2, 96-04, 95-5, the 2008-05 procedures, 2008-04, 2015-03 and 2022-02. 97-2's embedded layer is poor ("IltcJfHi", "bv", "davs"), so its quotes are checked against whichever text reads cleanly; 2003-05, 97-4 and 97-6 are quoted from the fresh OCR. The other orders and the sheriff's files are born digital.
- Copied for the quote check: `crt-co-montrose-clerk-filing` quotes the statewide E-Filing for Non-Attorneys page saved in the Douglas unit; the rows quote C.R.C.P. 121 § 1-26 (Chrome transcription), 304, 306(a), 312(a), 369, 411, 504, 507 and 515 from `rules/lexis/`, and C.R.S. titles 13, 30, 37 and 38 from the official 2026 text in `~/local-corpus-build/CO/_state/statutes/`.

### Which orders govern Montrose County
- The 7th JD is Delta, Gunnison, Hinsdale, Montrose, Ouray and San Miguel Counties. In Montrose County the district court, the county court and Water Court Division 4 sit at the Montrose County Justice Center (1200 North Grand Avenue, Bin A, Montrose). Montrose County Court also sits at Nucla (300 Main Street, the courthouse annex), on 4th Wednesdays, for the part of the county in the Southwestern Water Conservation District (C.R.S. 13-6-208(4), 13-6-209(1), 37-47-103).
- No local rules are linked from the county page, and the site search found none (weak evidence, as for the earlier districts).
- The chief judge's 176 listed items (1995-2026) include one on evictions (2023-04, return dates and remote appearance) and none on small claims. Rows: 2023-04, 2014-2 (no cost bond on civil appeals), 2016-05 (closures, amended December 11, 2025), 2010-05 (devices), 2008-05, 2010-04 and 97-2 (e-filing, paper, faxes), 2018-04 with the Transcript Ordering Policy and 2021-12 (transcripts and recordings), 2010-03 and 95-5 (exhibits), 2003-05 (interrogatories), 97-4 and 97-6 (minute orders, mailing, SASE, overpayments), 96-04 (settlement conferences); 2008-06 (amended July 15, 2026) and 2019-03 (the Montrose associate judge, Beckenhauer, on county civil and small claims) in `crt-co-montrose-returns-not-published`. Read, no row: the CDC moratorium orders (2020-18, 2021-03) and the SB 20-211 collection orders (2020-17, 2021-02), past by their own terms; 2022-02 (COVID measures ended February 28, 2022); 2002-05 (C.R.C.P. 1.1); 2000-07; 2015-03 and 2003-04 (reporters); 2012-02; 2012-01 (staff dress code); 2008-05 originals procedures; 2008-04 (Gunnison) and 2007-02 (Ouray). Row: `crt-co-7jd-which-orders-govern`.
- The county court publishes no return days, civil procedures notice, mediation program or small claims page.

### Findings
- **Filing:** in person at the Justice Center (7:30 to 4:30) or at Nucla on 4th Wednesdays (the Collections page's Nucla hours, Monday to Friday 7:30 to 4:30, differ; the location page's are used). Attorneys must e-file (2008-05, 2010-04); parties without attorneys file on paper; faxes only with approval and never with a fee (97-2).
- **Judges:** County Court Judges Beckenhauer (Division E; county civil and small claims under 2019-03) and Hess (Division D); District Court Magistrate Newman (MD1). Return days aren't published.
- **Remote:** 2023-04 says a return date "is not a court proceeding" (so no remote right at it), and the virtual courtroom page requires prior approval; both measured against 13-40-113.5(1)(a).
- **Recordings:** copies of digital audio only for small claims appeals (2018-04), which fits 13-6-410; transcripts through the clerk on JDF 4, started only after payment arrangements with the transcriber; completed transcripts aren't put in the e-filed case.
- **Interrogatories (2003-05):** the creditor may serve the pattern interrogatories by certified mail or in person, paying only for forms; the attached 2003 rule and statute text are out of date (10 days, $15 + $15).
- **Self-help:** a 7th JD Self-Represented Litigant Coordinator (Trudy Gastineau, 07SRLC@judicial.state.co.us, 970-252-4312) and a Pro Bono Resources sheet.
- **The sheriff:** two civil offices (Montrose-Olathe; Nucla-Naturita, P.O. Box 128, Naturita); an information sheet with every set of papers; a $50 prepayment; $0.76 a mile round trip; $35 per paper served, $10 not-found return, $60 writ of restitution; papers for an eviction summons at least 10 days before the return date; executions not on Fridays, weekends or holidays, with the sheriff's own notice to the tenant at least 48 hours before; the landlord brings movers, and a move over two hours or too few movers means a new date; extra time given after execution means a new eviction case.

### Where a court or sheriff practice and a rule above don't mesh (each row quotes the practice and states the rule above; the rule above controls)
1. `crt-co-7jd-ao-2023-04-return-remote`: a return date "is not a court proceeding" so 113.5(1)(a)'s choice doesn't apply vs. the statute's "at any return, conference, hearing, trial, or other court proceeding".
2. `crt-co-montrose-remote`: the virtual page's prior approval vs. 13-40-113.5(1)(a) in residential county court evictions (as in La Plata, Garfield and Fremont).
3. `crt-co-montrose-sheriff-writ-timing`: "a Writ of Restitution cannot be executed until 48 hours have passed from the court's entry of judgment" vs. 13-40-122(1)(a) (48 hours is when the writ may issue) and (b) (execution not until 10 days after judgment for a residential tenancy, or 30 days for the listed benefits, with the exceptions reaching only the 30-day wait; (a.5) victim-survivor 30 days, no small-landlord exception; daytime only); 115(3)'s 49 days.
4. `crt-co-montrose-sheriff-property-pets`: "the physical removal and storage of the tenant's property is the responsibility of the landlord" vs. 122(3)'s no duty to store; read as the sheriff not moving or storing, it fits.
5. `crt-co-montrose-sheriff-civil-service`: "Refunds under $5.00 will be applied to mileage", if it means an unused balance is kept, vs. 30-1-106(1).
6. `crt-co-montrose-sheriff-collection-fees`: a $35 certificate of levy, if for making it, vs. 104(1)(m), (dd)'s $30; a flat $90 sheriff's sale vs. the bid-based charges in (r), (s), (x), (y).
7. `crt-co-7jd-ao-2003-05-interrogatories`: service by certified mail vs. C.R.C.P. 369(g) ("in accordance with rule 304") and 304(f) (mail only on a verified motion and order, in rem); whether the creditor's service "commences" a supplemental proceeding under 13-32-103(6)(a)'s docket fee is for the courts.
8. `crt-co-montrose-clerk-filing`: the statewide page's fee-waiver e-filing bar vs. 13-40-113.5(1)(b); whether they mesh is for the courts (as in Mesa, Broomfield, Fremont, Garfield and La Plata).
9. Differences, not called conflicts, stated in the rows:
   - `crt-co-7jd-ao-2014-2-cost-bond`: no cost bond names only C.A.R. 7; a county court appeal's bond is C.R.C.P. 411(a)'s;
   - `crt-co-montrose-sheriff-eviction-service`: the sheriff wants papers 10 days before the return date; the statute's service deadline stays 7 days (13-40-112(3));
   - `crt-co-montrose-sheriff-civil-service`: $35 per paper with no mention of 30-1-105.5's $10 for each further paper served at once;
   - `crt-co-7jd-efiling-paper-fax`: 97-2's "only means ... is by e-file" sentence vs. 2008-05's paper filing for parties without attorneys (and C.R.C.P. 121 § 1-26(3)(b), (13));
   - `crt-co-montrose-nucla-location`: the location page's and the Collections page's Nucla hours differ;
   - `crt-co-montrose-sheriff-writ-timing`: the sheet opens "A writ of execution is a legal document" (it describes the writ of restitution).
   - Fits the statute, not called a conflict: the service fees at the (a.5), (b.5), (c.5) caps; the $60 writ of restitution within (gg)'s $200; garnishments with mileage within (g) and (h.5); 2018-04's small claims recordings with 13-6-410; the 10-day lead time.

### Read for the rows (official text on disk)
- C.R.S. 2026:
  - 13-6-208(4), 13-6-209(1), 13-6-410; 13-32-103(6);
  - 13-40-108; 13-40-112; 13-40-113(4)(c); 13-40-113.5; 13-40-115; 13-40-118; 13-40-122;
  - 30-1-104, 30-1-105.5, 30-1-106, 30-1-109, 30-1-116;
  - 37-47-103; 38-20-116(1)-(2).
- C.R.C.P. 121 § 1-26, 304, 306(a), 312(a), 369, 407(c) (opening only), 411, 504, 507, 515 (`rules/lexis/`).
- Statewide VERIFIED rows taken as given and pointed to: summons, service, posting, notice service, mediation, trial setting, remote, writ timing, expiry, pets and property, appeal and rent deposit, magistrate, fees, fee waiver, interrogatories, county civil venue and limit, civil rules in FED, small claims, venue, time computation, self-help and interpreter rows, each named in its row.
- Not read, so no row states them: C.R.C.P. 121 § 1-25 in its current text (97-2 attaches the 2011 text, not relied on), CJD 05-03, CJD 06-01, CJD 95-02, the Records Management Manual (95-5), the county's mileage rate under 30-11-107(1)(t), and the sheriff's Notice of Writ example.

### Not reached or not found (what's left to do)
- **Not published** (each row states the cautious course):
  - FED and county civil return days, and small claims days, at Montrose and Nucla;
  - whether civil pleadings may be emailed (faxes only with approval);
  - whether the sheriff serves eviction summonses in person or by posting, how many deputies attend an execution, and whether a rescheduled execution is charged again;
  - what the sheriff's "CERTIFICATE OF LEVY" and "SHERIFF'S SALE" lines cover;
  - whether a county court eviction is ever set for a settlement conference (96-04).
- **Blocked:** nothing.
- **For the checker:**
  - whether `crt-co-7jd-ao-2023-04-return-remote` rightly calls the order's "not a court proceeding" a conflict with 113.5(1)(a), given the statute's "at any return";
  - whether `crt-co-7jd-ao-2003-05-interrogatories` reads 369(g) and 304(f) rightly in calling certified-mail service unsupported, and rightly leaves the docket-fee question to the courts;
  - whether `crt-co-montrose-sheriff-collection-fees` sizes the certificate-of-levy and sale lines no wider than the list supports;
  - whether `crt-co-montrose-sheriff-civil-service` reads "Refunds under $5.00 will be applied to mileage" both ways fairly;
  - whether `crt-co-7jd-efiling-paper-fax` is right to treat 97-2's "only means" sentence as a difference within the orders rather than a conflict, and whether it should name 97-2 at all without the current § 1-25;
  - whether the OCR-based quotes (2003-05, 97-4, 97-6, 96-04, 97-2) match the PDFs' images.

### Contacts
- `court-contacts-CO.csv`: 10 rows from published pages only: Montrose County Court clerk (Justice Center) and clerk (Nucla), self-help (the 7th JD coordinator), courthouse, and sheriff_civil (Montrose-Olathe and Naturita offices); the Small Claims Division clerk; the 7th JD clerk, self-help and courthouse (Montrose County's location only). The shared fax number (970-252-4309) is in the notes.

### Check
- Quote check: 0 missing pieces across 23 rows (283 pieces); negative test and five near-miss pieces caught; every id a row names exists.
- `python3 scripts/legal-tracker/check-court-contacts.py`: OK. `python3 scripts/legal-tracker/check-court-research.py CO`: OK (CO: 151 courts, 526 rule rows).

## Montrose rows: round 1 (2026-12-04)
- **Report:** `check-montrose-2026-12-04-r1.md`. 1 serious, 10 minor (20 edits, all applied), 12 OK. 283 quote pieces verbatim (287 after the fixes); pointer ids exist; the scans of 2003-05, 97-4, 97-6, 96-04 and 97-2 compared with their page images (two OCR misreadings, cut around).
- **Serious, applied:** 2014-2 cost bond said, in `rule` and `quote`, that Rule 411's cost bond "doesn't apply to indigent plaintiffs". That sentence isn't Rule 411: it is the Lexis annotation on Bell v. Simpson, saved below the rule in `rules/lexis/crcp-411.txt` (confirmed by Claude Code), so the quote check passed it. Removed from `rule` and `quote`; kept in `notes` as a lead only.
- **Pattern check (Claude Code):** every row in court-rules-CO.csv and the Montrose staging file was scanned for any 8-word run from the annotation part of every saved Lexis rule file (1,633 windows) that isn't also in the rule's own text. Only the Montrose row above and one false match (a common phrase in the VERIFIED 11th JD cost-bond row, whose notes say the annotations weren't relied on) came up. No VERIFIED row relies on an annotation. Checkers and drafters are told from now on that the Lexis files hold annotations after the rule text, which are leads only.
- **Minor, applied:** 2023-04's trial line keeps the statute's exceptions; pre-filing mediation not read as required in every case; self-help points to the Office of Dispute Resolution; writ fee ((gg)'s accounting condition covers the $60 too); transcripts (no landlord-pays reading; Rule 411's record-fee deposit); small claims (504(c)(1)); 2003-05 (the $10 court security surcharge, 13-32-103(8); signature date read from the image); 97-4 and 96-04 (OCR misreadings out of the quotes; dates read from the images); exhibits (the claim window against the destruction date).
- **Drafter's questions:** 2023-04 is a conflict ("any return"); 2003-05's certified-mail reading and the docket-fee question for the courts stand; the levy and sale lines are conditional; both readings of "Refunds under $5.00" fair; 97-2 a difference within the orders.

## Montrose rows: round 2 (2026-12-04)
- **Report:** `check-montrose-2026-12-04-r2.md`. 0 serious, 11 minor (16 edits, all applied), 12 OK. Round 1's 20 edits hold; the Bell v. Simpson annotation stays only in `notes`. The checker split each Lexis file into rule text and annotations (and cut ANNOTATION blocks from the C.R.S. titles): all 287 pieces are in rule, order, page or statute text, none only in an annotation; 290 after the fixes.
- **Applied:** notes record round 1 in the 11 rows it changed; 2014-2 cost bond (Rule 411(a)'s record fee deposit and docketing within 35 days with the docket fee; moving to affirm on a missed rent deposit, 13-40-118); 2003-05 notes (13-32-103(6) and (8)); exhibits (claim as soon as the appeal period has passed, and no later than 30 days after judgment where the appeal period ends sooner, as in county court).

## Montrose rows: round 3, spot-check and merge (2026-12-04)
- **Report:** `check-montrose-2026-12-04-r3.md`. 0 serious, 3 minor (5 edits, all applied), 20 OK. Rounds 1-2 hold; 290 quote pieces in rule, order, page or statute text with annotations cut out (none only in an annotation); pointer ids exist; 97-2 checked against its page image. The exhibits claim window is safe under either reading of the 95-5 notice form (county court: claim between day 14 and day 30; district court: on the earliest destruction day).
- **Applied:** exhibits (2010-03's heading says district court but its operative sentence names all civil cases: whether it reaches a county court trial is for the courts); notes record round 2 in two rows.
- **Changed by Claude Code after round 3:** round 3's county court course "ask the clerk whether the court wants them in electronic format" replaced by following the court's papers in the case and having electronic copies ready, which meets the order under either reading (the plan's rule on unpublished court practice: rows never send the landlord to the clerk). Recorded in the row's notes.
- **Spot-check** by Claude Code: 2023-04 (the order's own words: "The return date is not a court proceeding, therefore the language of C.R.S. § 13-40-113.5(1)(a) ... does not apply"; against 113.5(1)(a)'s "at any return", as quoted in the order itself); sheriff writ timing (the writ sheet: "cannot be executed until 48 hours have passed from the court's entry of judgment", against 13-40-122(1), read today: 48 hours is when the writ may issue); sheriff property ("the physical removal and storage of the tenant's property is the responsibility of the landlord", against 122(2)-(3)); 2014-2 cost bond (C.R.C.P. 411(a)'s rule text: notice and bond within 14 days; 13-40-118: rent deposit at filing or the appeal isn't perfected, later deposits as rent comes due, affirmance on the appellee's motion); exhibits (95-5's form: "30 days after judgment is entered and the appeal period has passed"). All match.
- **Merged:** 23 rows VERIFIED into court-rules-CO.csv with a read-back (the 7th JD's 11 after the 6th JD's district rows; Montrose County Court's 11 and its Small Claims Division's 1 at the end). The staging file is removed. The three courts are RESEARCHED.
- **Next unit:** rank 15, Otero County Court (16th JD).

## Otero rows: drafting (2026-12-04)
Phase 4, unit 15 (busiest first): Otero County Court (La Junta; it has no other location), its Small Claims Division and the 16th JD, District Court (Bent, Crowley and Otero; the Bent and Crowley county courts are later units, and the district rows apply to them). 10 rows in `staging/court-otero.csv`, all NEEDS_REVIEW, last checked 2026-12-04:
- district layer, "16th Judicial District, District Court": 4;
- court layer, Otero County Court: 5 (no sheriff rows: the county's site refused the first request, below);
- court layer, its Small Claims Division: 1.

Every quote was machine-checked against the saved text (each piece split on `[...]`, whitespace collapsed, curly quotes and dashes folded, Unicode compatibility folding), with case annotations cut out first: in each saved Lexis rule file everything after the "Annotations"/"ANNOTATION" heading, and in the C.R.S. title texts each ANNOTATION block up to the next section heading. 74 pieces, 0 missing, none matched only without spaces. `--negative-test` plants eight pieces and all eight were caught: a made-up sentence, five near misses ("Tuesday or Wednesday" for the return days, "4:30 p.m." for the 5:00 p.m. hours, "by video only" for 2021-01's "by audio only", "shall be muted" for 2021-03's "turned off", "at least ten days" for 13-40-112(3)'s seven), and two pieces that appear only in annotations (the Rule 306 Rule of Seven comment and a title 13 case annotation; the script confirms both are in the raw files, so the cut is what catches them). The build script is `~/court-corpus-build/CO/tools/build-otero-staging.py` (rows in `otero-rows.py`); it also checks that every id a row names exists and every source file is on disk. Only additions or differences from the statewide layers are drafted; statewide rows are pointed to by id. No independent check yet.

### Saved (`~/court-corpus-build/CO/courts/otero/`, URL, UTC time and SHA-256 in `SOURCES.txt`)
- 14 requests through `tools/fetch-otero.sh`, plain curl, one at a time, at least 5 seconds apart, 2026-12-04T22:24:23Z to 22:29:15Z. The script stops all requests to a host at its first non-200 or bot page. Text in `otero/txt/` (`pdftotext -layout`; HTML through `tools/h2t.py`).
- coloradojudicial.gov (13, all 200; no 403, 429, CAPTCHA or bot page): the Otero County page (topic 51); the Otero Combined Court location page; Judges and Staff; Virtual Courtrooms; Collections & Payments D16; the Chief Judge Orders and Directives listing (one page, three items, no pager); the three orders (media/17743, 17553, 17555); the "Fed Evictions Information" link (the statewide Housing Cases page, /taxonomy/term/451); site searches for "Otero eviction", "Otero small claims" and "16th judicial district local rules" (all "No results found.").
- **oterocounty.colorado.gov (Otero County's own site, which hosts the sheriff's pages; 1 request):** the home page answered **403** at 22:26:34Z. It was the only request to that site; the script blocked the host at once and nothing more went to it. No retry, no workaround; the 403 body wasn't saved. Logged in `otero/FAILURES.txt` and `needs-taylor.md` ("Otero County's site (oterocounty.colorado.gov) answered 403 ..."). The sheriff's Sheriff Services page, Civil Process Information Sheet and Civil Process Fees Quick Guide were located by a web search only and aren't read; nothing from that search is relied on.
- Not fetched: Cases of Interest, Jury, Probation, the Weekend Bond Hearing page, the Record Search Request Form, the Housing Cases category pages, the interpreter, ADA, records and Find a Mediator pages, the statewide Transcript Request page, the Family Court Facilitator's links, the Spanish version of the county page, and the Bent and Crowley county pages and order listings (later units).
- **OCR and scans:** all three orders are Canon scanner files with poor embedded text layers ("ORDPR", "COT NTY", "Sixtcenth"); each was OCR'd again at 300 dpi with tesseract (`tools/ocr-otero.sh`; `otero/ocr/`, page images kept there, copied to `txt/*.ocr.txt`, marked OCR), and every quote from them is checked against the fresh OCR, cut around the words it damaged ("16\"" for 16th, "18-9-1 11", "swrsemployees").
- Copied for the quote check: `crt-co-otero-clerk-filing` quotes the statewide E-Filing for Non-Attorneys page saved in the Douglas unit; the rows quote C.R.C.P. 306(a), 312(a), 507 and 515 from `rules/lexis/` (rule text only) and C.R.S. title 13 from the official 2026 text in `~/local-corpus-build/CO/_state/statutes/` (annotations cut).

### Which orders govern Otero County
- The 16th JD is Bent, Crowley and Otero Counties. In Otero County the district court and the county court sit together at the Otero Combined Court (13 West Third St., Room 207, La Junta); the other courts are the Bent Combined Court (Las Animas) and the Crowley Combined Court (Ordway).
- No local rules are linked from the county page, and the site search found none (weak evidence, as for the earlier districts).
- The listing holds three orders, each tagged for all three counties: 2021-01 (decorum in virtual proceedings), 2021-02 (prohibited conduct in court facilities) and 2021-03 (electronic devices). None is on eviction, civil or small claims procedure, e-filing, recordings, exhibits, bonds or closures. Rows: all three, plus `crt-co-16jd-which-orders-govern`.
- Unlike the 6th and 7th JDs, Otero's own court practices are on the county page itself: civil return dates, a filing-by-email-or-mail notice, closures and self-help.

### Findings
- **Return dates (published):** "Otero County Court - any non-holiday Monday or Wednesday at 2:30 p.m."; "Otero District Court - any non-holiday weekday at 8:15 a.m." The page doesn't say whether the county line covers evictions; every 7-to-14-day eviction window holds a Monday and a Wednesday, so it usually fits 13-40-111(1).
- **Filing:** in person at Room 207, Monday to Friday 8:00 to 5:00. The county page lets "attorneys and pro se parties" email pleadings "to the appropriate county email address" or mail them in cases "not subject to electronic filing", but gives no filing email address and doesn't say which cases those are. The row's cautious course is the clerk's office in person; no email filing; mail early if at all; no audio or video exhibits by email.
- **Judges:** one county judge (Culver, Division 1); District Court Magistrates Brewer (Division D, district civil and protective proceedings) and Fouracre (Division M); who hears county civil, eviction and small claims cases isn't published.
- **Remote:** the Virtual Courtrooms page requires prior approval (as in La Plata, Garfield, Fremont and Montrose); 2021-01 requires video, with audio only on request and at the judge's discretion.
- **Devices:** 2021-03 has devices turned off in courtrooms (the 6th and 9th JD orders have them muted), so a landlord's phone exhibits need the judge's leave.
- **Closures:** a partial-day closure (December 4, 2026, 10:00 to 4:00, the day this was read), Christmas and New Year's Day.
- **Self-help:** 16thSelfHelp@judicial.state.co.us, (719) 383-7152 on the county page; the coordinator (Kathy Tompkins) shows the main number on the Judges and Staff page. "Fed Evictions Information" is the statewide Housing Cases page.

### Where a court practice and a rule above don't mesh (each row quotes the practice and states the rule above; the rule above controls)
1. `crt-co-16jd-ao-2021-01-virtual-decorum`: participants "shall appear via live video and audio connection", with audio only "may request ... Judicial officers will have discretion", vs. 13-40-113.5(1)(a)'s choice to appear "remotely by phone or video" in a residential county court eviction (and 113.5(2) on disconnections).
2. `crt-co-otero-remote`: the virtual page's prior approval vs. 13-40-113.5(1)(a) (as in La Plata, Garfield, Fremont and Montrose).
3. `crt-co-otero-clerk-filing`: the statewide page's fee-waiver e-filing bar vs. 13-40-113.5(1)(b); whether they mesh is for the courts (as in the earlier units).
4. Differences, not called conflicts, stated in the rows:
   - `crt-co-otero-civil-return-dates`: the county page's return line doesn't say whether it covers evictions; a holiday or closure on the only Monday and Wednesday in a 7-to-14-day window would leave none (13-40-111(1) controls);
   - `crt-co-otero-closures`: whether a partial-day closure is a day "when the court is closed" under C.R.C.P. 306(a)(2) is for the courts; the row's course doesn't rely on it moving a deadline;
   - `crt-co-otero-clerk-filing`: the page names "the appropriate county email address" but none is published; the row doesn't treat a staff member's own address as one;
   - `crt-co-otero-self-help`: the two pages give different phones for self-help;
   - `crt-co-16jd-which-orders-govern`: the listing dates 2021-01 06/06/2025 (signed March 26, 2021) and titles 2021-03 "Electronic Equipment Devices".
   - Fits the rule above, not called a conflict: Monday or Wednesday 2:30 returns within 13-40-111(1) and C.R.C.P. 312(a); 2021-03's courtroom rule ("unless otherwise authorized by the Court"); 2021-02.

### Read for the rows (official text on disk)
- C.R.S. 2026: 13-40-111(1); 13-40-112(3); 13-40-113(4)(c); 13-40-113.5.
- C.R.C.P. 121 § 1-26(3)(b), (13); 306(a); 312(a); 507; 515(a) (`rules/lexis/`, rule text only).
- Statewide VERIFIED rows taken as given and pointed to: summons timing, answer, trial setting, mediation, remote, complaint, JDF 105, trials in person, time computation, appearance date, county civil venue and limit, filing county and fees, e-filing return date, fee waiver, self-help limits, interpreters, entity representation, small claims rows, each named in its row.
- Not read, so no row states them: CJD 95-01 (named by 2021-01), C.R.S. 18-9-111 and 18-9-117 and C.R.C.P. 107 (named by 2021-02 and 2021-03), the Supreme Court's media-coverage rule (Chapter 38, Rule 3), and the sheriff's pages.

### Not reached or not found (what's left to do)
- **Not published** (each row states the cautious course):
  - whether the county court's Monday and Wednesday returns include evictions, and who hears county civil, eviction and small claims cases;
  - which cases are "not subject to electronic filing", the "county email address", and when a mailed paper counts as filed;
  - small claims days;
  - a weather or emergency closure policy.
- **Blocked:** the Otero County Sheriff's civil process pages (oterocounty.colorado.gov, 403; `needs-taylor.md`). If Taylor's Chrome can open them, add the sheriff's service, fee, writ and eviction-day rows (as for La Plata) before round 1 or as a later targeted addition.
- **For the checker:**
  - whether `crt-co-16jd-ao-2021-01-virtual-decorum` rightly calls the video requirement a conflict with 113.5(1)(a)'s "by phone or video", and rightly leaves the order's rescheduling sanction alone;
  - whether `crt-co-otero-civil-return-dates` reads the window point rightly (8 consecutive days hold every weekday) and sizes it no wider than the page supports, given the page doesn't say evictions are included;
  - whether `crt-co-otero-clerk-filing`'s cautious course (in person; no email; mail early) fairly reads the county page's email and mail sentence;
  - whether `crt-co-otero-closures` is right to leave the partial-day closure to the courts under 306(a)(2);
  - whether the OCR-based quotes (2021-01, 2021-02, 2021-03) match the PDFs' page images (`otero/ocr/<name>/`).

### Contacts
- `court-contacts-CO.csv`: 7 rows from published pages only: Otero County Court clerk, self_help (16th JD self-help, both phones) and courthouse; the Small Claims Division clerk; the 16th JD clerk, self_help and courthouse (Otero County's location only). No sheriff_civil row (the sheriff's pages weren't read). No filing email is published; fax 719-384-4991 and staff addresses are in the notes.

### Check
- Quote check: 0 missing pieces across 10 rows (74 pieces), annotations cut; eight planted pieces (including two annotation-only pieces) all caught; every id a row names exists.
- `python3 scripts/legal-tracker/check-court-contacts.py`: OK (CO: 142 rows). `python3 scripts/legal-tracker/check-court-research.py CO`: OK (CO: 151 courts, 536 rule rows).

### Otero sheriff rows from the Chrome reads (2026-12-04)
- **Sources:** the county's site refused the shell (403 on its home page, the only request), so Claude Code read the sheriff's Services page (Civil Process panel) and the two PDFs it links in Taylor's Chrome through Claude in Chrome at 22:37-22:38 UTC; the PDFs gave no text in the viewer and were transcribed in full from page images, with the bytes hashed in the page: `otero/chrome/sheriff-services-civil-process.txt` (the panel, verbatim), `sheriff-civil-fees.txt` (Civil Process Fees - Quick Guide, four pages, every line: the 30-1-105.5 paragraph, the fee table, the refund and attempt notes, the writ of restitution refund rule and the zone mileage tables), `sheriff-information-sheet.txt` (Civil Process Information Sheet); URL, time, size and SHA-256 at the end of `SOURCES.txt`. Each row's `source_url` is the page or PDF URL. Nothing was fetched for these rows. This supersedes the drafting section's "Blocked" item, its line that Otero has no sheriff rows, and its contacts line that no sheriff_civil row exists.
- **Rows** (`staging/court-otero.csv`, now 16, all NEEDS_REVIEW, last checked 2026-12-04; built by `~/court-corpus-build/CO/tools/build-otero-staging.py`, sheriff rows in `otero-sheriff-rows.py`; the Small Claims Division's row is now written last):
  - added `crt-co-otero-sheriff-civil-service`, `-payment-and-balances`, `-return-of-service`, `-writ-fee`, `-collection-fees`, `-eviction-not-published` (court layer, Otero County Court);
  - `crt-co-otero-sc-not-published`: rule, quote and citation add the guide's small claims line ($35.00, zone mileage, $20.00 not served) and the return of service; notes updated;
  - `crt-co-16jd-which-orders-govern`: notes only (names the sheriff rows).
- **Where the sheriff's pages and the statutes don't mesh (each row quotes both; the statute controls):**
  1. `payment-and-balances`: 'any individuals or entities who have outstanding balances will need to pay those off and pay any future services in full before service' vs. 30-1-106(1) (no refusal 'when offered or tendered the fees allowed by law for such service'); the statute's step for unpaid billing-account fees is suspending billing privileges (106(3)). Whether a requester with a balance is still a 'person entitled to such service' is noted as for the courts; the row's course works either way.
  2. `civil-service` (conditional): the zone fee charged again for each attempt ('FEES CALCULATED BY ATTEMPTS'; an attempt is a calendar day) vs. (h.5)(II)'s single fee 'regardless of the number of attempts ... during a sheriff's operational period'; it fits only if each attempt is a separate operational period, which neither the statute nor the sheriff defines. Under (h.5)(I) actual miles could be charged per trip, but the zone figures are fixed round trips from a zone center.
  3. `writ-fee` (conditional): writ fees 'non-refundable' for a cancellation under 24 hours vs. (gg)'s actual expenses after a detailed accounting, (2)'s definition and 106(1); keeping more than the actual expenses and transportation incurred doesn't fit.
  4. Differences, not called conflicts, stated in the rows:
     - `civil-service`: the guide's 105.5 paragraph charges the highest individual fee and $10 for each further paper plus the single zone mileage for the first; 105.5(2)'s words name only the zone mileage fee and $10, and the guide reads (1) and (2) together;
     - `civil-service` notes: the zone tables are round-trip miles times $0.53, the 'Mileage -- Civil' line says '.54/mile';
     - `collection-fees`: the (z) commission labeled 'if sale is cancelled', while (z) applies to any money collected or settlement without sale after the writ is in the sheriff's hands and a levy or demand was made;
     - `collection-fees`: two unheaded lines ('*Execution/Levying', '*Return') after the certificate of redemption line, read as the execution lines.
  - Fits the statute, not called a conflict: the $35.00 / $20.00 / $60.00 / $20.00 service, non-service and subpoena fees ((a.5), (b.5), (c.5), (d.5)); payment before service, invoicing and refunds of unused attempts (30-1-116(1), 106(1)); 'it is up to you ... to return a copy of this to the courts' (13-40-112(3)'s endorsement by the server; C.R.C.P. 304(g)(1), 355(a)-(b), 515(a), 305.5(h)(3) put proof before the court on the plaintiff; no rule read puts filing on the sheriff); every collection line within (g), (m), (r), (s), (t), (x), (y), (z), (cc), (dd), (ee), (ff), or at actual expenses under (f), (j), (k).
- **Not published, said plainly** (`eviction-not-published`, pointing to the statewide rows): a fee line naming an eviction (FED) summons, a demand or a notice to quit (the civil summons and 'Notice -- Other' lines are the nearest, unlabeled for evictions); how the sheriff serves eviction papers and its lead time; the writ of restitution's service or execution fee; scheduling, deputies and eviction-day duties; property and pets. Statewide rows: crt-co-summons-service, co-rule-304-b2-fed-papers-served, crt-co-posting-possession-only, crt-co-notice-service-methods, crt-co-writ-timing, crt-co-writ-expires-49-days, crt-co-writ-property-immunity, crt-co-writ-pets, with 13-40-122(1)(c).
- **Read for the rows (official text on disk):** C.R.S. 30-1-104 (all of (1), (1.5), (2)), 30-1-105.5, 30-1-106, 30-1-108, 30-1-109, 30-1-116; 13-40-112, 13-40-115(1)-(3), 13-40-122(1)-(4); C.R.C.P. 304(g)-(h), 305.5(g)-(h), 355, 515(a) (`rules/lexis/`, rule text only). Not read, so no row states them: any county resolution setting the zone fees, the county mileage rate (30-11-107(1)(t)), and the Services page's other panels.
- **For the checker:** whether `civil-service` sizes the per-attempt mileage point right (conditional on the operational period) and is right not to call the 105.5(2) reading a conflict; whether `payment-and-balances` rightly calls refusal over an old balance a conflict with 106(1); whether `writ-fee` is right to make the refund point conditional; whether `collection-fees` reads the two unheaded lines and the (z) label fairly; whether `return-of-service` is right that no rule puts filing the return on the sheriff.
- **Contacts:** `court-contacts-CO.csv` adds an Otero County Court sheriff_civil row (Civil Process Division, 220 E. 2nd Street, La Junta, CO 81050; 719-384-5941, Option 2 in the notes; fax 719-384-2272; no email published), from the Services page and the information sheet transcripts.
- **Check:** quote check 186 pieces across 16 rows, 0 missing, none matched only without spaces, annotations cut (Lexis rule files after their Annotations heading; C.R.S. ANNOTATION blocks); the six sheriff rows add 110 pieces. `--negative-test`: 16 of 16 planted pieces caught, the 8 earlier ones and 8 new: seven near misses in the sheriff rows ($45.00 for the $35.00 civil summons, $4.42 for Zone 6's $4.24, 'regardless of the number of papers' for 'attempts', '48 hours PRIOR' for 24, 'In all cases' for 'In most cases', 'we will attempt service without payment', '$100' for the (z) commission's $150) and one annotation-only piece from title 30 ('This section is penal and must be', confirmed in the raw file). Every id a row names exists; every source file is on disk. `python3 scripts/legal-tracker/check-court-contacts.py`: OK (CO: 143 rows). `python3 scripts/legal-tracker/check-court-research.py CO`: OK (CO: 151 courts, 542 rule rows).

## Otero rows: round 1 (2026-12-04)
- **Report:** `check-otero-2026-12-04-r1.md`. 0 serious, 6 minor (10 edits, all applied), 10 OK. 186 quote pieces verbatim in rule, order, page, sheet or statute text, none only in an annotation; pointer ids exist; OCR quotes of 2021-02 and 2021-03 match their page images.
- **Applied:** 2021-02 dated May 18, 2021 (from the image); 2021-03 notes; closures (finish by the day before a partial-day closure, safe under either reading where a period counts back from an event); sheriff return of service (C.R.C.P. 355(a)'s 14-day check for a county civil money summons); collection fees notes ((r): only the advertising's actual cost); eviction not published (13-40-112(1)'s personal service for a victim-survivor who gave notice; mailing tied to posting under 112(2); 122(1)(a), (2) cited).
- **Drafters' questions agreed:** the 2021-01 video conflict; the clerk-filing course; the partial-day closure for the courts; the conditional per-attempt mileage point; the balance refusal against 30-1-106(1); the conditional writ refund point; no rule puts filing the return on the sheriff.

## Otero rows: round 2 (2026-12-04)
- **Report:** `check-otero-2026-12-04-r2.md`. 0 serious, 7 minor (13 edits, all applied), 9 OK. Round 1's 10 edits hold; 186 quote pieces in rule, order, page, sheet or statute text, none only in an annotation (190 after the fixes); every statewide row pointed to is VERIFIED; the nine zone figures are miles x $0.53 and the per-attempt columns exact.
- **Applied:** 2021-02's quote cut around two OCR misreadings the image doesn't have; closures (round 1's "the day before" was wrong for a Monday closure: counting back under C.R.C.P. 306(a), the last earlier day that isn't a Saturday, Sunday or legal holiday); return of service (7, 14 or 15 days by kind of case); eviction not published (13-40-112(1)-(2) quoted); small claims ("at least seven days before", as the VERIFIED 511(b) row); notes record round 1 in six rows.

## Otero rows: round 3, reads, spot-check and merge (2026-12-04)
- **Round 3:** `check-otero-2026-12-04-r3.md`. 0 serious, 6 minor (9 edits, all applied), 10 OK. Rounds 1-2 hold; 190 quote pieces found, none only in an annotation. Applied: closures (the backward-counting course also covers a last day that moves back onto a partial-day closure from a weekend or holiday, and "the day before" yields to an earlier legal holiday such as Thanksgiving); 2021-03 devices ("in the Court facilities", and section 4's law-enforcement exception, read on the page image); round 2 recorded in five rows' notes.
- **Rule 80 reads (Claude Code):** the two rows round 3 changed in `rule` or `quote` (closures, 2021-03) machine-checked against the county page, Rule 306(a) with its annotations cut and the order's OCR and text layer: 18 pieces, 0 missing; a planted near miss caught.
- **Spot-check (Claude Code, official 2026 C.R.S. text):** payment and balances against 30-1-106(1)-(3) and 30-1-116(1); civil service against 30-1-104(1)(h.5)(II) and 30-1-105.5(1)-(2); eviction not published against 13-40-112(1)-(4) and 13-40-122(1)(a), (a.5), (b), (c); 2021-01 against 13-40-113.5(1)(a), (2); closures against C.R.C.P. 306(a). All match.
- **Merged:** 16 rows VERIFIED into `court-rules-CO.csv` (4 district rows after the 7th JD block, 12 court rows at the end), read back field by field against staging (0 differences; the 526 earlier rows unchanged); staging removed. The 16th JD, Otero County Court and its Small Claims Division are RESEARCHED in `courts-CO.csv`. Guard: 151 courts, 542 rule rows OK.

## Alamosa rows: drafting (2026-12-04)
Phase 4, unit 16 (busiest first): Alamosa County Court (Alamosa; no other location), its Small Claims Division and the 12th JD, District Court (Alamosa, Conejos, Costilla, Mineral, Rio Grande and Saguache; the other five county courts are later units, and the district rows apply to them). 16 rows in `staging/court-alamosa.csv`, all NEEDS_REVIEW, last checked 2026-12-04:
- district layer, "12th Judicial District, District Court": 9;
- court layer, Alamosa County Court: 6 (one of them the sheriff, filed under the court it serves, as in the earlier units);
- court layer, its Small Claims Division: 1.

Every quote was machine-checked against the saved text (each piece split on `[...]`, whitespace collapsed, curly quotes and dashes folded, Unicode compatibility folding), with case annotations cut out first (Lexis rule files after their "Annotations"/"ANNOTATION" heading; C.R.S. ANNOTATION blocks to the next section heading): 165 pieces, 0 missing, none matched only without spaces. `--negative-test` plants twelve pieces and all twelve were caught: a made-up sentence; nine near misses (Thursdays for the Wednesday returns, 4:30 for 2011-04's 4:00 p.m., $25.00 for 2017-01's $50.00, "Expedited (14 days)" for 10, an $89.00 jury fee for $98.00, "for one year after" in 2017-02, a wrong Webex code digit, "Monday through Friday" for the sheriff's Monday through Thursday, "at least ten days" for 13-40-112(3)'s seven); and two pieces found only in annotations (the Rule 306 Rule of Seven comment and a title 13 case annotation; the script confirms both are in the raw files, so the cut is what catches them). The build script is `~/court-corpus-build/CO/tools/build-alamosa-staging.py` (rows in `alamosa-rows.py`); it also checks that every id a row names exists and every source file is on disk. Only additions or differences from the statewide layers are drafted; statewide rows are pointed to by id. No independent check yet.

### Saved (`~/court-corpus-build/CO/courts/alamosa/`, URL, UTC time and SHA-256 in `SOURCES.txt`)
- 59 requests through `tools/fetch-alamosa.sh`, plain curl, one at a time, at least 5 seconds apart, 2026-12-04T23:09:11Z to 23:19:59Z; the script stops all requests to a host at its first non-200 or bot page. Text in `alamosa/txt/` (`pdftotext -layout`; HTML through `tools/h2t.py`; .docx through `tools/docx2txt.py`).
- coloradojudicial.gov (52, all 200; no 403, 429, CAPTCHA or bot page): the Alamosa County page (topic 10); the Alamosa Combined Court location page; Advisements & Local Court Procedure and FAQ (both "under construction"); Court Business Resources; Judges and Staff; Self-Help Resources & Services; Virtual Courtrooms (and the county page's Webex link, the same page); Collections & Payments D12; the 12th JD Transcript Ordering Policy (April 2024); the Chief Judge Orders and Directives listing, all 7 pages (62 items; 63 on a recount in round 1); 29 listed orders (below); the Eviction Clinic PowerPoint (September 2026), the E-Filing Primer and the jury trial brochure linked from the self-help page; site searches for "Alamosa eviction", "Alamosa small claims" and "12th judicial district local rules" (all "No results found.").
- **alamosacounty.colorado.gov (1 request): refused.** The home page failed at the TLS handshake (curl exit 35, "sslv3 alert handshake failure", no HTTP status) at 23:18:48Z. It was the only request to that site; the script blocked the host at once. No retry, no change of client, no workaround. Logged in `alamosa/FAILURES.txt` and `needs-taylor.md` ("Alamosa County's colorado.gov site (alamosacounty.colorado.gov) refused the connection ...").
- www.alamosacounty.org ("Alamosa County, CO | Official Website"; 6, all 200): the home page, Departments, Sheriff (/185/Sheriff), a site search for "civil process" (no results in the saved page; they may load by script, so weak evidence) and the site map (no other sheriff page). A web search (not relied on) found no Alamosa civil process fee schedule.
- Not fetched: the JDF 4 PDF, the live-captioning PDF, Cases of Interest, Jury, Probation, Bond Hearing Schedule, ADA, interpreter, records and Find a Mediator pages, the Warranty of Habitability and mobile home slides, the clinic flyers, the truancy, domestic relations and probate materials, the 33 listed orders read by title only, and the other five counties' pages (later units).
- **OCR and scans:** 2003-02, 2003-06 and 2011-04 are scans with no usable text layer, and the E-Filing Primer is image only; each was OCR'd at 300 dpi with tesseract (`tools/ocr-alamosa.sh`; `alamosa/ocr/`, page images kept; copied to `txt/*.ocr.txt`, marked OCR). 2003-06's OCR reads "12™" for 12th; the quote is cut there. The other orders are born digital (2003-09's recitals are letter-spaced in its text layer; not quoted).
- Copied for the quote check: `crt-co-alamosa-clerk-filing` quotes the statewide E-Filing for Non-Attorneys page saved in the Douglas unit; rows quote C.R.C.P. 305.5(o), 306(a), 312(a), 411(b), 507 and 515(a) from `rules/lexis/` (rule text only) and C.R.S. title 13 from the official 2026 text (annotations cut).

### Which orders govern Alamosa County
- The 12th JD is Alamosa, Conejos, Costilla, Mineral, Rio Grande and Saguache Counties. In Alamosa County the district court and the county court sit together at the Alamosa Combined Court, 8955 Independence Way.
- No local rules are linked from the county page (its "Advisements & Local Court Procedure" page is under construction), and the site search found none (weak evidence, as for the earlier districts).
- The listing holds 63 items (2003-2025; 62 at drafting, corrected in round 1), all tagged for the six counties; none is on eviction or small claims procedure. Read in full: 2025-01, 2024-02, 2023-02, 2022-02, 2022-01, 2021-03, 2021-01, 2020-09, 2020-08, 2020-07, 2020-06, 2020-03, 2020-01, 2018-03, 2017-02, 2017-01, 2016-06, 2015-02, 2014-02, 2013-03, 2012-03, 2011-04, 2011-02, 2010-01, 2005-06, 2004-02, 2003-09, 2003-06, 2003-02. Rows: 2017-01, 2003-06, 2011-04 and 2021-01 (filing); 2016-06 (closures); 2024-02 and 2010-01 (devices); 2020-01 (civility); 2013-03 and 2012-03 (weapons, smoking); 2005-06, 2003-09, 2011-02 and the Transcript Ordering Policy; 2017-02 and 2015-02 (exhibits); and `crt-co-12jd-which-orders-govern`. Read, no row: 2025-01 (civil arrests), 2023-02 (legal advertising), the COVID orders (superseded or ended, except 2021-01's counter hours), 2020-07 (SB 20-211 collection notice "for the duration of SB20-211"), 2018-03 (in camera, criminal), 2014-02 (acting judges), 2004-02 (reporter priorities), 2003-02 (attorney withdrawals).

### Findings
- **Filing:** in person at the clerk's counter; parties without attorneys file on paper, scanned at no charge; attorneys must e-file (2017-01; $50 a paper document after notice, which fits C.R.C.P. 305.5(o)); no fax filings (2003-06). Public hours by order 8:00-noon and 1:00-4:00 (2011-04, 2021-01); the pages say 8:00-5:00.
- **Returns:** "Alamosa County Court Civil Return Dates are set on Wednesdays at 8:30 a.m." (county page); evictions not named.
- **Judges:** County Court Judges Jason Kelly (all six counties) and Daniel Walzl (Alamosa); the virtual page also lists Tamara Sullivan (Costilla County Judge under 2014-02).
- **Remote:** the Virtual Courtrooms page requires prior approval (as in Otero, Montrose, La Plata, Garfield and Fremont); the jury brochure says parties can't appear virtually for a jury trial.
- **Recordings:** copies only for small claims appeals (2005-06), which fits 13-6-410; transcripts through the Transcript Coordinator on JDF 4, started only after payment arrangements.
- **Exhibits:** a party without an attorney leaves physical exhibits with the court through the appeal period; in e-filed cases a photo of each physical exhibit is e-filed in advance; audio and video on flash drive or DVD.
- **Mediation:** no order or program published; the self-help page's Eviction Clinic slides mention court referrals to the Center for Restorative Programs.
- **The sheriff:** the county's Sheriff page publishes no civil process information.

### Where a court practice and a rule above don't mesh (each row quotes the practice and states the rule above; the rule above controls)
1. `crt-co-alamosa-remote`: the virtual page's prior approval vs. 13-40-113.5(1)(a) in residential county court evictions (as in the earlier units).
2. `crt-co-12jd-jury-brochure`: "Parties cannot appear virtually for a jury trial" vs. 13-40-113.5(1)(a)'s "at any ... trial" in a residential county court eviction. The published brochure itself carries a Word comment recording county judges' unease on this point (notes only).
3. `crt-co-alamosa-clerk-filing`: the statewide page's fee-waiver e-filing bar vs. 13-40-113.5(1)(b); whether they mesh is for the courts (as in the earlier units).
4. Differences, not called conflicts, stated in the rows:
   - `crt-co-12jd-filing-efiling-hours`: the orders' public hours (8-noon, 1-4) vs. the pages' 8-5;
   - `crt-co-12jd-devices`: 2010-01's "phone function must be off" vs. 2024-02's muted devices;
   - `crt-co-12jd-exhibits` and `crt-co-alamosa-sc-not-published`: whether small claims cases are "e-filed" cases;
   - `crt-co-alamosa-self-help`: the coordinator named Lisa Mizell on one page and Caitlin Mizell on another; the clinic slides call the writ form "JDF 103" (the Answer);
   - `crt-co-alamosa-civil-return-dates`: the return line doesn't say it covers evictions; a holiday or closure on the only Wednesday in a 7-to-14-day window would leave none (13-40-111(1) controls).
   - Fits the rule above, not called a conflict: 2017-01 with C.R.C.P. 305.5(o); 2005-06 with 13-6-410; the brochure's $98 jury fee and juror meals with 13-71-144(1)(b)-(c) and 13-71-145; Wednesday returns with 13-40-111(1).

### Read for the rows (official text on disk)
- C.R.S. 2026: 13-6-410; 13-40-111(1); 13-40-112(3); 13-40-113(4)(c); 13-40-113.5; 13-71-144(1); 13-71-145.
- C.R.C.P. 305.5(c), (o); 306(a); 312(a); 411(b); 507; 515(a) (`rules/lexis/`, rule text only).
- Statewide VERIFIED rows taken as given and pointed to, each named in its row.
- Not read, so no row states them: CJD 95-01, 05-01, 05-03 (transcript rates and dates), 11-01; C.R.C.P. 121 § 1-25 (faxes); C.R.S. 13-22-311, 18-9-111, 18-9-117, 18-12-214, 30-1-104; SB 20-211.

### Not reached or not found (what's left to do)
- **Not published** (each row states the cautious course): whether the Wednesday returns include evictions, and who hears county civil, eviction and small claims cases; small claims days; whether the court refers eviction cases to mediation; email filing; everything about the sheriff's civil process.
- **Blocked:** alamosacounty.colorado.gov (TLS handshake refused; `needs-taylor.md`). If Taylor's Chrome finds sheriff civil process pages there, add sheriff rows before round 1 or as a later targeted addition.
- **For the checker:**
  - whether `crt-co-12jd-jury-brochure` rightly calls the brochure's in-person line a conflict with 113.5(1)(a), and whether the Word comment belongs in `notes` at all;
  - whether `crt-co-12jd-filing-efiling-hours` sizes the hours difference rightly (orders vs. pages) and is right to rely on 2021-01 (a COVID order not expressly rescinded) only for its counter hours;
  - whether `crt-co-alamosa-mediation-not-published` may quote the clinic slides (court-hosted education, not a rule) as it does, and whether its course stays within "follow the court's papers";
  - whether `crt-co-alamosa-sheriff-not-published`'s course ("paying its fee when you deliver the papers") says more than the page supports;
  - whether 2020-07 (SB 20-211 notice) should get a row: it is still listed and runs "for the duration of SB20-211", whose text and duration weren't read;
  - whether the OCR-based quotes (2003-06, 2011-04) match the page images (`alamosa/ocr/<name>/`).

### Contacts
- `court-contacts-CO.csv`: 8 rows from published pages only: Alamosa County Court clerk, self_help, courthouse and sheriff_civil (the Sheriff's Office, with notes that it names no civil unit and publishes no email); the Small Claims Division clerk; the 12th JD clerk, self_help and courthouse (Alamosa County's location only).

### Check
- Quote check: 0 missing pieces across 16 rows (165 pieces), annotations cut; twelve planted pieces (including two annotation-only pieces) all caught; every id a row names exists; every source file is on disk.
- `python3 scripts/legal-tracker/check-court-contacts.py`: OK (CO: 151 rows). `python3 scripts/legal-tracker/check-court-research.py CO`: OK (CO: 151 courts, 558 rule rows, staging included).

## Alamosa rows: round 1 (2026-12-04)
- **Report:** `check-alamosa-2026-12-04-r1.md`. 1 serious, 8 minor, 7 OK (24 edits, all applied). 165 quote pieces found, none only in an annotation (170 after the fixes); OCR quotes of 2003-06 and 2011-04 match their page images; every pointer id outside staging VERIFIED.
- **Serious, applied:** the mediation row had pre-filing mediation required for a tenant on SSI, SSDI or TANF "who asks"; 13-40-110(1)(a) doesn't turn on the tenant asking. Restated with the statute's exceptions (no written disclosure in answer to the landlord's written inquiry; 501(c)(3) or small landlord) and (1)(d)'s dismissal without prejudice. Claude Code read 13-40-110(1)(a), (d) against the fixed row: it matches. The statewide `crt-co-mediation-affidavit` was already right; the error was the draft's own.
- **Minor, applied:** 63 orders, not 62 (34 read by title only); 2020-03 and 2020-09 dealt with eviction returns and hearings, superseded by 2021-01; closures (don't leave a step counted back from an event to its last day); devices (2024-02's law-enforcement exception and the officer's power beyond the courtroom, as Otero round 3 found); civility (no "(a district court case)"); transcripts (the record-fee deposit under C.R.C.P. 411(a)-(b)); exhibits (only the submitting party's attorney may petition to dispose); sheriff (the next-business-day mailing and the victim-survivor rule; fee course on 30-1-106(1)); small claims ("at least seven days" for a magistrate objection).
- **Drafter's questions:** jury brochure rightly a conflict, the Word comment in notes only; 2021-01's hours safe (2011-04 sets the same); clinic slides fine as education; 2020-07 gets no row (SB 20-211's 24-33.5-704.3 repealed effective September 1, 2022); OCR settled.

## Alamosa rows: round 2 (2026-12-04)
- **Report:** `check-alamosa-2026-12-04-r2.md`. 0 serious, 10 minor, 6 OK (19 edits, all applied). Round 1's fixes hold: the mediation row matches 13-40-110(1) read whole (it leaves out the tenant's voluntary waiver in (1)(b), which the statewide row covers: stricter, not wrong); the sheriff row's service steps match 13-40-112(1)-(3) and 30-1-106(1); 63 orders confirmed. 170 quote pieces found, none only in an annotation (174 after the fixes).
- **Applied:** round 1 recorded in nine rows' notes; "later units" replaced with the VERIFIED district rows' wording; devices (the law-enforcement and security exception outside courtrooms too); civility notes current; jury brochure (13-71-144(1)(c) stated; C.R.C.P. 338(b)-(c): demand on or before the appearance date, and the landlord's 14 days to pay the fee or file and serve a waiver; the fee from July 1, 2027 in the steps); sheriff (13-40-112(1)-(3) cited and quoted, as the Otero row). The drafting section's "62 items" corrected to 63.

## Alamosa rows: round 3, reads, spot-check and merge (2026-12-04)
- **Round 3:** `check-alamosa-2026-12-04-r3.md`. 0 serious, 6 minor (9 edits, all applied), 10 OK. Rounds 1-2 hold; 174 quote pieces found, none only in an annotation (175 after the fixes). Applied: round 2 recorded in five rows' notes; jury brochure (338(b)'s "shall serve the demand on all other parties" in rule, steps and quote; whether 13-40-113.5(1)(c)(II) reaches a tenant's jury fee is for the courts, as the VERIFIED Arapahoe row).
- **Rule 80 reads (Claude Code):** the jury brochure row, the only row round 3 changed in `rule` or `quote`, against C.R.C.P. 338(a)-(e) and C.R.S. 13-71-144(1)(b)-(c) (both fee versions) read in full: it matches.
- **Spot-check (Claude Code, official 2026 text):** jury brochure (338, 13-71-144); civil return dates (13-40-111(1), 112(3)); mediation (13-40-110(1)(a), (d)); sheriff (13-40-112(1)-(4), 30-1-106(1)); remote (13-40-113.5(1)(a), (2), 113(4)(c)). All match.
- **Merged:** 16 rows VERIFIED into `court-rules-CO.csv` (9 district rows after the 16th JD block, 7 court rows at the end), read back against staging (identical apart from status and notes; the 542 earlier rows unchanged); staging removed. The 12th JD, Alamosa County Court and its Small Claims Division are RESEARCHED. Guard: 151 courts, 558 rule rows OK.

## Logan rows: drafting (2026-12-04)
Phase 4, unit 17 (busiest first), county only: Logan County Court (Sterling; no other location) and its Small Claims Division. The 13th JD's district layer was drafted and VERIFIED in the pilot (the Kit Carson rows, `crt-co-kc-ao-*`, court "13th Judicial District, District Court"); those rows govern Logan and aren't redrafted. 13 rows in `staging/court-logan.csv`, all NEEDS_REVIEW, last checked 2026-12-04:
- district layer, "13th Judicial District, District Court": 2 (orders the pilot didn't read);
- court layer, Logan County Court: 10 (four of them the Logan County Sheriff's practice, filed under the court it serves, as in the earlier units);
- court layer, its Small Claims Division: 1.

Every quote was machine-checked against the saved text (each piece split on `[...]`, whitespace collapsed, curly quotes and dashes folded, Unicode compatibility folding), with case annotations cut out first (Lexis rule files after their "Annotations"/"ANNOTATION" heading; C.R.S. ANNOTATION blocks to the next section heading): 141 pieces, 0 missing, none matched only without spaces. `--negative-test` plants fourteen pieces and all fourteen were caught: a made-up sentence; eleven near misses (5:00 p.m. for the clerk's 4:00 close, "8:00 a.m." for the November 27 closure's noon start, $45.00 for the $35.00 FED summons, Sterling $6.00 for $5.00, $0.65/mile for $0.55, "four attempts" for three, "49" changed to 30 days on the writ, "turned off" for 15-02's silent/vibrate/airplane, "June" for 2026-1's August, Tuesday until 5:00 for the Sherlock's 4:00, "at least ten days" for 13-40-112(3)'s seven); and two pieces found only in annotations (the Rule 306 Rule of Seven comment and the title 30 annotation "This section is penal and must be"; the script confirms both are in the raw files, so the cut is what catches them). The build script is `~/court-corpus-build/CO/tools/build-logan-staging.py` (rows in `logan-rows.py`); it also checks that every id a row names exists and every source file is on disk. No independent check yet.

### Saved (`~/court-corpus-build/CO/courts/logan/`, URL, UTC time and SHA-256 in `SOURCES.txt`)
- 22 requests through `tools/fetch-logan.sh` (copied from fetch-alamosa.sh), plain curl, one at a time, at least 5 seconds apart, 2026-12-04T23:48:30Z to 23:53:08Z; the script stops all requests to a host at its first non-200 or bot page. No 403, 429, CAPTCHA, bot page, TLS failure or cookie/JavaScript check from either site; no `FAILURES.txt`, nothing added to `needs-taylor.md`. Text in `logan/txt/` (`pdftotext -layout`; HTML through `tools/h2t.py`).
- coloradojudicial.gov (16, all 200): the Logan County page (topic 44); the Logan County Combined Courts location page; Judges and Staff; Virtual Courtrooms; Cases of Interest (empty); Collections & Payments D13; the Chief Judge Orders and Directives listing, all 5 pages (41 items); three orders (media/21153, 5778, 5767); the Free Call4All clinic flyer (media/21564) and the Statewide 2026 Free Legal Clinics (media/19981); site searches for "Logan eviction" and "Logan small claims" (both "No results found."). The pilot's search for 13th JD local rules ("No results found.") wasn't repeated.
- logancountyco.gov, the county's own site (4, all 200): the Sheriff's Civil Process - Records Info page, the Civil Pricing Sheet ("Civil Process Fees UPDATED 05/2024"), the Civil Process Information Form and the Logan County Sheriff page (no civil content). The county site's HTML is reported by `file` as application/javascript; it is the ordinary page (checked: title "Civil Process - Records Info | Logan County, CO", no challenge text). The page's "please email us" addresses are hidden by the site's e-mail protection script and were decoded locally from the saved page (civils@ and records@logancosheriff.com); no request was made for them. The search result for logancountyso.org (a different Logan County's site) and the old logancosheriff.com pages weren't fetched.
- No scans needing OCR: every PDF has a text layer. Page images were rendered (kept in `logan/ocr/`) to read 2026-1's map attachment and to check the pricing sheet's table columns against its text layer.
- Not fetched: the Spanish page, Jury Information, Probation, Apply for a Public Defender, Records Request, the statewide FAQs, Find a Mediator, interpreter and transcript pages, the Family Resource Center site, and the 13th JD's other county pages (later units).

### District orders: the full listing against the pilot
- The Logan listing (topic 44) has 41 items; the pilot's Kit Carson listing (topic 39, saved 2026-12-02) had 40. Compared by media id, the only new item is **2026-1, Court Security Zones (media/21153, August 7, 2026)**: row `crt-co-13jd-ao-2026-1-security-zones`.
- Read here though the pilot read them by title only: **15-02, Possession of Cell Phones, Computer Devices and Camera Equipment (media/5778, effective September 1, 2015)**, the district's device order, still listed and not rescinded: row `crt-co-13jd-ao-2015-02-devices` (it governs all seven counties, Kit Carson included). And media/5767, listed as "2021-13 ... Bond Hearing" but serving "AO 21-13 (E-Filing)": the original November 3, 2021 version of 2021-17 (district CV, DR, PR), overtaken by the second amended order the pilot read; no row.
- The rest are criminal, juvenile, jury, public administrator, judicial-complaint, acting chief judge, bond or restitution orders by title (2017-01 is a Logan County clerk order for misdemeanor traffic cases), as in the pilot. No 13th JD order is on mediation, virtual appearance, closures or small claims.

### Findings
- **Filing:** the clerk's office is at Room 205, 110 N. Riverview Road, Sterling; the county and location pages agree on Monday-Friday 8:00-12:00 and 1:00-4:00, closed on state holidays (unlike Alamosa, no hours difference). No email or fax filing is published.
- **No return day:** unlike Kit Carson's monthly county civil return date, the Logan page publishes none; one county judge (Ray Ann Brammer, Division 1) and the district magistrate is listed for Logan.
- **Remote:** the same prior-approval line as Kit Carson; no meeting codes or join links at all.
- **Closures:** three half-day closures (Nov. 25, Nov. 27, Dec. 24, noon to 4).
- **Self-help:** an in-person Sherlock three days a week (Tuesday, Wednesday afternoon, Friday) with its own phone; a monthly Call4All phone clinic; the statewide How to Collect a Judgment clinic; free childcare while at court.
- **Sheriff:** a full fee sheet: $35.00 for an FED summons, county summons, small claims summons and notice to quit; town mileage fees $5.00-$20.00 that include a return-of-service fee and postage; at least three attempts; $5.00 notary for out-of-state process; writ of restitution "$35.00 + Move out"; prepayment, no personal checks; Logan County addresses only; returns by mail.

### Where a practice and a rule above don't mesh (each row quotes both; the rule above controls)
1. `crt-co-logan-remote`: prior approval to appear virtually vs. 13-40-113.5(1)(a) in residential county court evictions (as in the pilot and later units).
2. `crt-co-logan-clerk-filing`: 2021-17's "shall e-file" for self-represented parties vs. 13-40-113.5(1)(b), (e) (the pilot's mesh, restated for Logan); the statewide page's fee-waiver e-filing bar vs. 113.5(1)(b), for the courts.
3. `crt-co-logan-sheriff-service-fees`: a return-of-service fee and postage built into the mileage fee, charged on top of a $35.00 "serving and returning" fee already at (a.5)'s limit, vs. 30-1-104(1)(a.5), (h.5), (2) and 30-1-106(1); stated as fitting only if the whole is no more than actual expenses up to $35. The sheet doesn't split out the amount.
4. `crt-co-logan-sheriff-writ-fee` (conditional): "+ Move out" fits only as actual expenses within (gg)'s limit shown in a detailed accounting, or actual transportation.
5. `crt-co-logan-sheriff-collection-fees` (conditional): the $75.00 Notice of Levy fits (j) if it is the levy at actual expenses, but exceeds (a.5)'s $35 if it is only service of a notice.
6. `crt-co-logan-sheriff-eviction-papers`: "Personal/Post Abode" and the notice to quit's "Personal/Post" fit only within 13-40-112(1)-(2)'s and 13-40-108's conditions (diligent effort before posting; the victim-survivor personal-service rules; the landlord's next-business-day mailing; posting a notice only after attempts on two separate days).
7. Differences, not called conflicts: 105.5(1) on the sheet vs. (2) if the town fees are a zone structure; the $5.00 notary charge (for the courts, as Kit Carson's); personal checks refused (whether a check is a tender under 106(1) is for the courts); half-day closures under 306(a)(2) and 24-11-110 (for the courts; the course works either way); "ASAP" for the writ within 13-40-122(1)'s waits.
- Fits, not called a conflict: the $35.00 service fees and $60.00 subpoena ((a.5), (c.5)); three attempts for one mileage fee ((h.5)); prepayment (30-1-116(1)); the writ's 49 days (crt-co-writ-expires-49-days); the FED, money and small claims timing columns; the collection lines within (m), (r), (s), (t), (ee), (ff); 2026-1 and 15-02 (no statute read conflicts).

### Judgment calls
- `crt-co-logan-returns-not-published` and `crt-co-logan-mediation-not-published` are "not published" rows (as Alamosa's): the court's papers in the case control. The mediation row states 13-40-110(1)(a) in full: it doesn't turn on the tenant asking.
- The sheriff's practice is split in four rows (fees; eviction papers and returns; writ; collection) rather than Otero's six; payment terms sit in the fees row.
- 15-02's permission route ("contact the Clerk of Court") is stated as the order's own words; the row's course is the order's other route, a timely motion.
- 2026-1's zone is described only as the map shows it (no legend or street names); the course relies on the posted signs.
- The Sherlock, clinic and childcare items are court-listed resources, not rules.

### Read for the rows (official text on disk)
- C.R.S. 2026: 13-6-410; 13-40-108; 13-40-110(1); 13-40-111(1); 13-40-112; 13-40-113(4)(c); 13-40-113.5; 13-40-122(1)(a)-(b); 24-11-101; 24-11-110; 30-1-104 (all of (1), (1.5), (2)); 30-1-105.5; 30-1-106; 30-1-109; 30-1-116.
- C.R.C.P. 306(a); 312(a); 355(a)-(b); 507; 511(b); 515(a) (`rules/lexis/`, rule text only).
- Not read, so no row states them: CJD 95-01, C.R.S. 13-1-114(2) and 30-10-516 (named by 2026-1); C.R.C.P. 121 § 1-25 (faxes); C.R.C.P. 304(c) for "abode" service; 30-11-107(1)(t) and any county resolution setting the town mileage fees.

### Questions for the checkers
- `crt-co-logan-sheriff-service-fees`: is the return-fee-and-postage point sized right (a conflict to the extent the total exceeds actual expenses up to $35), and is it right not to treat the town fees as a zone structure without the resolution?
- `crt-co-logan-sheriff-collection-fees`: is the $75.00 Notice of Levy rightly left conditional between (j) and (a.5)?
- `crt-co-logan-sheriff-eviction-papers`: does the row read the sheet's timing column ("No more than 14 days/No less than 7 days prior") fairly as the service window, and is it right to leave "Abode" undefined rather than state C.R.C.P. 304(c)?
- `crt-co-13jd-ao-2015-02-devices`: is the row right to confine the "no activation or use" bar to the court's areas (recitals 10 and 12), and to treat 15-02 as in force (listed, not rescinded)?
- `crt-co-13jd-ao-2026-1-security-zones`: is the zone description (east side of the building, from the map) fair, and should the order's posting and trespass sentences be stated more narrowly?
- `crt-co-logan-closures`: the December 24, 2026 example (finish by December 23) for a period counted back.

### Contacts
- `court-contacts-CO.csv`: 8 rows from published pages: Logan County Court clerk, self_help, courthouse and sheriff_civil; the Small Claims Division clerk; the 13th JD clerk, self_help and courthouse at Logan County's location. Phone options (option 7 clerk, option 1 civil process) are in notes; the sheriff's civil email is in notes, not the email field (it is in the page only as a protected link).

### Check
- Quote check: 0 missing pieces across 13 rows (141 pieces), annotations cut; fourteen planted pieces (including two annotation-only pieces) all caught; every id a row names exists; every source file is on disk.
- `python3 scripts/legal-tracker/check-court-contacts.py`: OK (CO: 159 rows). `python3 scripts/legal-tracker/check-court-research.py CO`: OK (CO: 151 courts, 571 rule rows, staging included).
- `courts-CO.csv` statuses unchanged.

## Logan rows: round 1 (2026-12-04)
- **Report:** `check-logan-2026-12-04-r1.md`. 2 serious, 6 minor, 5 OK (18 edits, all applied). 141 quote pieces found (143 after the fixes), none only in an annotation; fee sheet columns and the 2026-1 map match their page images; every pointer id outside staging VERIFIED.
- **Serious, applied:** (1) clerk filing: the course had a self-represented landlord "may" e-file later papers; the 13th JD's 2021-17 (second amended, October 19, 2023; the VERIFIED `crt-co-kc-ao-2021-17-efiling`) reaches "any other district court or county court case class for which e-filing is or becomes available", has pro se parties "shall e-file" there, and clerks "shall refuse" nonconforming papers. Claude Code read the saved copy the drafter used (media/5767, the original 2021-17, district court CV, DR and PR only, "to the maximum extent possible", paper still allowed): it is the superseded version, and the second amended order the pilot row quotes controls; the fix matches it. (2) sheriff eviction papers: "Post Abode" was held to the posting conditions; C.R.C.P. 304(d)(1) (read by Claude Code) makes leaving papers at the usual place of abode with a family member 18 or older personal service, which 13-40-112(1) allows "as in any civil action" without the diligent-effort condition for posting; the victim-survivor step now says hand it to that tenant in person; a nonexistent 304(c)(1)(B) removed from notes; 504 cited; the return of service e-filed.
- **Minor, applied:** service fees ("during a sheriff's operational period"; co-tenants served at the same time and place); collection fees (the sheet's foreclosure sale commission line); writ (the 30-day wait under 13-40-122(1)(a.5)); 2026-1 ("will be" posted; the zone shown as a paved parking area); self-help (both 2026 clinic schedules have run out); 15-02 (paragraph 10 in notes).
- **Drafter's questions:** settled as the report states (return-fee point sized right, town fees not a zone structure; the $75 levy conditional; timing column read fairly; 15-02 confined to the court's areas and in force; 2026-1 fair; the December 23 example right).

## Logan rows: round 2 (2026-12-04)
- **Report:** `check-logan-2026-12-04-r2.md`. 0 serious, 8 minor, 5 OK (18 edits, all applied). Round 1 holds: clerk filing matches the second amended 2021-17 (October 19, 2023) read whole; the "Abode" reading holds against C.R.C.P. 304(d) and 13-40-112(1)-(3) read whole. 143 quote pieces found (148 after the fixes); every pointer id outside staging VERIFIED.
- **Applied:** round 1 recorded in eight rows' notes; clerk filing (the order's pieces in `quote`; media-5767 noted as superseded); service fees ("$35.00 for each paper" squared with the $10.00 for each later paper served at the same time and place); eviction papers (13-40-108(2)'s posting and certified mail after three failed attempts for a notice; C.R.C.P. 304(b)(2)'s papers for the sheriff); writ (13-40-122(1)(a.5) cited, with the landlord's duty to identify a victim-survivor tenant and state the 30-day wait); collection fees ((z) is "without sale").
- **For round 3:** one new 2021-17 piece has "e-filing" broken across a line in the PDF text; it matches with the line-break hyphen joined, as the VERIFIED pilot row quotes it.

## Logan rows: round 3, reads, spot-check and merge (2026-12-04)
- **Round 3:** `check-logan-2026-12-04-r3.md`. 0 serious, 6 minor, 7 OK (12 edits, all applied). Rounds 1-2 hold; 148 quote pieces found (149 after the fixes), the 2021-17 pieces only in the second amended order. Applied: eviction papers (the landlord sends the certified mailing for a victim-survivor notice; HB 25-1168's dates paired right: 13-40-108 August 6, 2025, 112(1)-(2) May 22, 2025); writ (13-40-122(1)(c)); collection fees (release of levy recorded with the clerk, measured against the $35 limit); mediation (the step tied to the affidavit's grounds); round 2 recorded in five rows' notes.
- **Rule 80 reads (Claude Code):** eviction papers against 13-40-108(1)-(2) read whole; writ against 13-40-122(1)(c); mediation against 13-40-110(1)(a); collection fees against the Civil Pricing Sheet's release of levy line. All match.
- **Spot-check (Claude Code):** eviction papers (13-40-108, 112(1)-(4), C.R.C.P. 304(d)(1)); writ (13-40-122(1)(a), (a.5), (b), (c); 30-1-104(1)(gg)); service fees (30-1-104(1)(h.5)(II), 105.5, 106(1), 116(1)); clerk filing (the second amended 2021-17 as quoted in the VERIFIED pilot row; 13-40-113.5(1)(b), (e)); mediation (13-40-110(1)(a), (d)). All match.
- **Merged:** 13 rows VERIFIED (2 district rows after the pilot's 13th JD rows, 11 court rows at the end), read back against staging; earlier rows unchanged; staging removed. Logan County Court and its Small Claims Division RESEARCHED; the 13th JD's queue line notes the two added rows. Guard: 151 courts, 571 rule rows OK.

## Delta rows: drafting (2026-12-04)
Phase 4, unit 18 (busiest first), county only: Delta County Court (Delta; no other location) and its Small Claims Division. The 7th JD's district layer was drafted and VERIFIED in the Montrose unit (`crt-co-7jd-*`, court "7th Judicial District, District Court"); those rows govern Delta and aren't redrafted. 12 rows in `staging/court-delta.csv`, all NEEDS_REVIEW, last checked 2026-12-04:
- district layer, "7th Judicial District, District Court": 2 (orders the Montrose unit read by title only);
- court layer, Delta County Court: 9 (four of them the Delta County Sheriff's practice, filed under the court it serves, as in the earlier units);
- court layer, its Small Claims Division: 1.

Every quote was machine-checked against the saved text (each piece split on `[...]`, whitespace collapsed, curly quotes and dashes folded, Unicode compatibility folding), with case annotations cut out first (Lexis rule files after their "Annotations"/"ANNOTATION" heading; C.R.S. ANNOTATION blocks to the next section heading): 153 pieces, 0 missing, none matched only without spaces. `--negative-test` plants eighteen pieces and all eighteen were caught: a made-up sentence; twelve near misses (5:00 p.m. for the clerk's 4:30 close, "by fax" for the page's email filing, a transposed Division A meeting code, $45 for the $35 service fee, Cedaredge $14.00 for $12.00, "four (4) times" for three, "regardless of the number of papers" for "attempts" in (h.5)(II), $150.00 for the $100.00 writ fee, "24-hour" for the 48-hour cancellation notice, "$20.00" for the Fees page's $25.00 garnishment, $150.00 for the $100.00 real estate sale line, "forty-eight (48) hours" for 2000-03's twenty-four); a made-up permit sentence in the weapons row; "at least ten days" for 13-40-112(3)'s seven; and three pieces found only in annotations (a title 13 case annotation, the title 30 annotation "This section is penal and must be", and the 2020 Rule 304 comment; the script confirms all three are in the raw files, so the cut is what catches them). The build script is `~/court-corpus-build/CO/tools/build-delta-staging.py` (rows in `delta-rows.py`); it also checks that every id a row names exists and every source file is on disk. No independent check yet.

### Saved (`~/court-corpus-build/CO/courts/delta/`, URL, UTC time and SHA-256 in `SOURCES.txt`)
- 19 requests through `tools/fetch-delta.sh` (copied from fetch-logan.sh), plain curl, one at a time, at least 5 seconds apart, 2026-12-05T00:27:33Z to 00:35:36Z UTC (December 4 in Colorado); the script stops all requests to a host at its first non-200 or bot page. Text in `delta/txt/` (`pdftotext -layout`; HTML through `tools/h2t.py`).
- coloradojudicial.gov (16, all 200; no 403, 429, CAPTCHA or bot page): the Delta County page (topic 23); the Delta County Combined Court location page; Judges and Staff; Virtual Courtrooms (and the "Livestream and Virtual Courtrooms" link, the same bytes); Cases of Interest (empty); the Chief Judge Orders and Directives listing's first page (to catch new orders); seven orders (below); site searches for "Delta eviction" and "Delta small claims" (both "No results found.").
- **deltacountyco.gov (Delta County's own site, which hosts the sheriff's pages; 3 requests): stopped answering.** The Civil Process page (/66/Civil-Process) and Civil Process Fees (/793/Civil-Process-Fees) answered 200 and are saved (CivicPlus pages that `file` reports as application/javascript; checked: ordinary page titles, no challenge text). The third, the sheriff's Eviction Process page (/491/Eviction-Process), got no answer (curl timed out, 0 bytes, no HTTP status) at 00:35:36Z; the script blocked the host at once (`BLOCKED-deltacountyco.gov`) and nothing more went to it. No retry, no workaround. Logged in `delta/FAILURES.txt` and `needs-taylor.md` ("Delta County's site (deltacountyco.gov) stopped answering ..."). Not read: Eviction Process, the Request for Service of Process form (/DocumentCenter/View/816, PDF) and Sheriff Sales (/1327/Sheriff-Sales). The sheriff's URLs were found by a web search; nothing from the search is relied on.
- Copied, not re-fetched (`delta/COPIED-FROM.txt`): the Collections & Payments D07 page, the Pro Bono Resources sheet (media/11998) and the Transcript Ordering Policy (media/16263) from the Montrose unit (same URLs, saved the same day); the statewide E-Filing for Non-Attorneys page from the Douglas unit. 7th JD orders 2023-04 and 2008-06 are quoted from the Montrose unit's saved copies.
- Not fetched: the Spanish page, Jury Information, Probation, the 2026 On-Call Judge List (media/16221), the Weekend Bond Hearing Schedule, the statewide FAQs, Find a Mediator, interpreter, ADA, records and transcript pages, the Office of Dispute Resolution page, the forms page (node/1199), the listing's pages 2 to 18 (unchanged; below), and the other four 7th JD counties' pages (later units).
- **OCR and scans:** 2003-02, 2008-01, 2005-04 and 1996-03(A) are Canon scanner files with embedded text layers; 2003-02, 2008-01 and 2005-04 were OCR'd again at 300 dpi with tesseract (`tools/ocr-delta.sh`; `delta/ocr/`, page images kept; copied to `txt/*.ocr.txt`, marked OCR). 1996-03(A)'s 18 pages were stopped partway (page images for pages 1-2 in `delta/ocr/media-14037/`); its embedded text layer was enough to read it by subject (a Delta juvenile intake order bound with 96-03 on public access to records), and nothing from it is quoted. No OCR or other background process was left running. 2000-03 and 2026-03 and 98-02 are born digital.

### District orders: the listing against the Montrose unit
- The Delta listing (topic 23) has the same 18 pages as Montrose's (topic 49); its first page, saved here, holds the same ten newest media ids as the Montrose first page saved earlier the same day (2026-05, 2026-04, 2026-03, 2026-02, 2026-01, 2008-06 amended, 2025-05, 2025-04, 2025-03, 2025-01), so **no order is new since the Montrose unit**. Its index (`montrose/txt/cjo-index.tsv`) was used for the rest.
- Read here though the Montrose unit read them by title only, because they touch courthouse conduct, case assignment or county court: **2003-02** (firearms and dangerous items, amended October 2007; media/13638): row `crt-co-7jd-ao-2003-02-weapons`; **2000-03** (expanded media coverage, amended August 29, 2016; media/13967): row `crt-co-7jd-ao-2000-03-media-coverage`; **2026-03** (recusal and reassignment, July 15, 2026; media/20981) and **2005-04** (case assignments, August 31, 2005; media/13314): stated in `crt-co-delta-returns-not-published`; **98-02** (county judges acting for absent judges, amended July 29, 2022; media/14022), **2008-01** (court security teams, January 24, 2008; media/13112) and **1996-03(A)** (Appointment for Delta County with Addendum; media/14037): read, no row (the court's own docket, staff, security funding, juvenile intake).
- Read by title, no row: the employee administrative leave orders for past Fridays after Thanksgiving (2021-15, 2022-06, 2023-03, 2024-02), the Delta pretrial services orders (2021-08, 2025-04, 2026-01), the earlier versions of 2008-06, 2002-04 (Delta judges in felony cases), 2010-01 (Delta County attorney as examiner of titles), 2022-03 (civil infractions), the jury orders (2025-01, 2025-02, 2006-06, 2000-05, 2000-06), and the records orders (96-03, 2005-05). The e-filing orders were checked for later versions: the civil ones (2008-05 with its procedures, 2010-04, 97-2 amended 2011) are current and in `crt-co-7jd-efiling-paper-fax`; 2022-01 and 2016-04 (amended 2022) are juvenile and criminal.

### Findings
- **Filing:** the clerk's office, 501 Palmer St., #338 (3rd floor of the Delta County Courthouse (the county page places county offices "within the building complex"; corrected in round 1)), Monday to Friday 8:00 to 4:30; phone 970-874-6280, fax 970-874-4306, DeltaClerk@judicial.state.co.us. Unlike Montrose, the Delta page lets parties in cases that can't be e-filed by non-attorneys "file documents by email"; it doesn't say whether that covers a new case or a fee, or when an emailed paper is filed.
- **Judges:** one county judge, Bo A. Zeerip (Division A); no magistrate listed for Delta; county cases go to the county's judge (2008-06, 2005-04); a recusal in Division A goes to Division F (2026-03). No return days published.
- **Remote:** the same prior-approval line; the virtual page is the district's list with every courtroom relabeled "Delta County Combined Court" (only Courtroom A, Zeerip, is Delta's own).
- **Self-help:** the 7th JD coordinator; the Pro Bono sheet; an interpreter "travels to Delta on a regular basis".
- **The sheriff:** $35 per paper, $20 non-found, $10 for a further paper, $5 notary, $100 writ of restitution plus mileage, $50 eviction cancellation without 48 hours' notice; ZIP-code mileage (round-trip miles at $0.40) charged for each daily attempt, three attempts by default; refunds only above $5.00; Delta County addresses only, Request for Service form, DOB or approximate age, physical address; returns for Delta cases forwarded to the court as a courtesy; a sheriff's sale fee table with flat amounts.

### Where a practice and a rule above don't mesh (each row quotes both; the rule above controls)
1. `crt-co-7jd-ao-2003-02-weapons`: the order's recital that it "does not apply to other parts of Courthouses utilized for other county operations" vs. C.R.S. 18-12-105.3(1)(c), which bars firearms in "A courthouse or any other building or portion of a building used for court proceedings" and its adjacent parking areas (a permit holder only in the parking area; secure vehicle storage allowed); the statute reaches the whole courthouse. The order is otherwise stricter than the statute (dangerous items of every kind), which fits.
2. `crt-co-delta-remote`: prior approval vs. 13-40-113.5(1)(a) in residential county court evictions (as in Montrose and the earlier units).
3. `crt-co-delta-clerk-filing`: the statewide page's fee-waiver e-filing bar vs. 113.5(1)(b), for the courts (as in the earlier units).
4. `crt-co-delta-sheriff-service-fees` (conditional): ZIP mileage charged per daily attempt "regardless of how many attempts are actually made" vs. (h.5)(II)'s single fee "during a sheriff's operational period" (fits only if each day is a separate period), or (h.5)(I)'s miles "actually and necessarily traveled" (fits only as far as it matches miles traveled).
5. `crt-co-delta-sheriff-service-fees`: no refund of overpaid fees of $5.00 or less vs. 30-1-106(1) (no "greater sum").
6. `crt-co-delta-sheriff-writ-fee` (conditional): the $50 eviction cancellation fee fits (gg) only as actual expenses shown in the detailed accounting.
7. `crt-co-delta-sheriff-collection-fees`: the Fees page's $25.00 writ of garnishment vs. (g)'s $20 limit (the Civil Process page's $20 fits); the flat $100.00 sale lines vs. (x) and (y)'s capped percentages, and the flat $150.00 "money collected" line vs. (z)'s capped percentages (each fits only where the percentage reaches the cap); conditional: the "certificate of mailing" (no paragraph names it; for the courts) and a personal-property "bill of sale" at $40 (if it is (s)'s certificate, $30 limit).
8. Differences, not called conflicts:
   - `crt-co-delta-clerk-filing`: 97-2's "only means of filing ... is by e-file" (with approved faxes) vs. the page's email filing; the page adds a route, and paper at the counter stays open;
   - `crt-co-delta-sheriff-service-fees`: the two pages differ at exactly $5.00 on refunds, and on the garnishment fee; billing "businesses and other government agencies" goes beyond 30-1-106(2)'s attorneys and collection agencies (no burden on a landlord; notes only); the $5 notary for the courts (as Logan);
   - `crt-co-delta-returns-not-published`: 2026-03's Attachment A names a different magistrate (Gaffney) and Division B judge (Burgemeister) from the virtual page (Newman, Schumacher) (notes only).
   - Fits, not called a conflict: $35 service fees and $20 non-found ((a.5), (b.5)); $35 civil subpoenas ((c.5)); $10 further papers (105.5); advance payment (30-1-116(1)); $100 writ within (gg); 5% personal property under $500 ((y)); $20 real estate under $3,000 ((x)); $30 notice and certificates ((r), (s), (ff)); $30 return ((ee)); three once-a-day attempts with 13-40-108 and 13-40-112; courtesy forwarding of returns (no rule puts filing on the sheriff; the course has the landlord check the file); 2000-03 (Rule 3 not read).

### Judgment calls
- Two district rows only, for orders the Montrose unit read by title; the 7th JD's VERIFIED rows are pointed to, not restated (2023-04 return and remote, e-filing and faxes, closures, devices, exhibits, transcripts, interrogatories, settlement conferences, cost bond).
- The email filing line is read as for parties without attorneys (attorneys must e-file under 2008-05); the course keeps new cases and fees at the counter and has later no-fee papers emailed only well before a deadline, since the page doesn't say when an emailed paper is filed.
- The virtual courtrooms page is treated as a district template: only the Delta county judge's entry is relied on.
- The sheriff's practice is split in four rows (service fees; service steps and returns; writ; collection); without the Eviction Process page, the writ row says what isn't published and points to the statewide writ rows.
- Sale commission thresholds are stated as arithmetic from the statute's percentages (7% of $1,428.58; 1% and 1.5% of $10,000).
- The weapons row states 18-12-105.3 and 214(3.5)(b), read today, rather than the order's recitals on inherent power (not read).

### Read for the rows (official text on disk)
- C.R.S. 2026: 13-6-410; 13-40-108; 13-40-110(1); 13-40-111(1); 13-40-112; 13-40-113(4)(c); 13-40-113.5; 13-40-115(3); 13-40-122(1)(a)-(c); 18-12-105.3; 18-12-214; 30-1-104 (all of (1), (1.5), (2)); 30-1-105.5; 30-1-106; 30-1-108; 30-1-109; 30-1-116.
- C.R.C.P. 304(b)(2), (c), (d)(1); 312(a); 355(a)-(b); 507; 511(b); 515(a) (`rules/lexis/`, rule text only).
- Not read, so no row states them: Supreme Court Rules Chapter 38, Rule 3 (media coverage); CJD 95-01; C.R.C.P. 121 § 1-25 (faxes); C.R.S. 30-11-107(1)(t) and any Delta County resolution setting the ZIP mileage fees; the sheriff's Eviction Process page, request form and Sheriff Sales page.

### Questions for the checkers
- `crt-co-7jd-ao-2003-02-weapons`: is the recital's county-offices carve-out rightly measured against 18-12-105.3(1)(c) ("A courthouse or any other building or portion of a building used for court proceedings"), and is it right to treat the rest of the order (dangerous items beyond firearms) as fitting?
- `crt-co-delta-clerk-filing`: is the email-filing course (new cases and fees at the counter; later no-fee papers by email well before a deadline) a fair reading of the page, and is 97-2's "only means" sentence rightly a difference, not a conflict?
- `crt-co-delta-sheriff-service-fees`: is the per-daily-attempt mileage point sized right under both (h.5)(I) and (h.5)(II), and is the $5.00 no-refund rule rightly a conflict with 30-1-106(1)?
- `crt-co-delta-sheriff-collection-fees`: are the flat sale and collection lines rightly read as flat fees (not caps), with the thresholds right; is the $25 garnishment rightly a conflict given the other page's $20; and are the certificate of mailing and bill of sale rightly left conditional?
- `crt-co-delta-sheriff-writ-fee`: is the cancellation fee rightly conditional under (gg)?
- `crt-co-delta-remote`: is it right to rely only on Courtroom A from a page that relabels the whole district's courtrooms as Delta's?
- Whether the OCR or text-layer quotes of 2003-02 and 2005-04 match the page images (`delta/ocr/<name>/`).

### Contacts
- `court-contacts-CO.csv`: 7 rows from published pages: Delta County Court clerk, self_help, courthouse and sheriff_civil; the Small Claims Division clerk; the 7th JD clerk and courthouse at Delta County's location (the 7th JD self_help row from the Montrose unit already covers the coordinator). No email is published for the sheriff's civil division (email requests only from billing-list accounts).

### Check
- Quote check: 0 missing pieces across 12 rows (153 pieces), annotations cut; eighteen planted pieces (including three annotation-only pieces) all caught; every id a row names exists; every source file is on disk.
- `python3 scripts/legal-tracker/check-court-contacts.py`: OK (CO: 166 rows). `python3 scripts/legal-tracker/check-court-research.py CO`: OK (CO: 151 courts, 583 rule rows, staging included).
- `courts-CO.csv` statuses unchanged.

### Delta: sheriff pages read in Chrome (2026-12-05)
- deltacountyco.gov stopped answering the shell on the third request (no status). Claude Code read the three missed pages in Taylor's Chrome, one page at a time: Eviction Process (HTML hash in SOURCES.txt), Request for Service of Process (one-page PDF, read from the screen image) and Sheriff Sales. Transcript: `~/court-corpus-build/CO/courts/delta/chrome-sheriff-2026-12-05.txt`.
- **Applied before round 1:** `crt-co-delta-sheriff-writ-fee` now says only a deputy executes the writ, with a civil standby during execution; this was measured against 13-40-122(1)(c) and 30-1-104(1.5) (read) and fits. `crt-co-delta-sheriff-eviction-papers` now adds the page's "can be served by a disinterested party" for the notice and the summons, which is permissive and fits 13-40-108 and C.R.C.P. 304(c). Quote pieces were machine-checked with a planted negative test. The form matches the fee pages, and Sheriff Sales is foreclosure procedure, so neither gets a row.

### Delta: round 1 (2026-12-05)
- `check-delta-2026-12-05-r1.md`: 12 rows, 0 serious and minor findings in 5 rows (16 staging edits, all applied; 2 contact notes applied by hand).
  - Weapons order: sized to 18-12-105.3(1)(c), which covers a whole courthouse but only the court portion of any other building.
  - Service fees: both readings of "regardless of how many attempts"; 30-1-105.5's "same time and place".
  - Eviction papers: for a Delta case the sheriff files the return and mails only a statement, so the landlord gets a copy from the civil office.
  - Writ: 30-1-104(1.5) worded as the statute words it.
  - Stale notes updated.
- The checker answered all seven drafting questions and agreed with the drafter's calls.

### Delta: round 2 (2026-12-05)
- `check-delta-2026-12-05-r2.md`: 12 rows, 0 serious, minor findings in 4 rows (16 staging edits, all applied; no contact edits).
  - Weapons: also measured against 18-12-105.3(1)(b) (county governing body's building, unless the county permits).
  - Media order: the clerk "shall make all reasonable efforts".
  - Eviction papers: the check of the court's file restored, with the sheriff's status line, a late or non-found return, and personal service when money is sought.
  - Writ: 30-1-104(1.5)'s "shall contract" worded as the statute words it.
  - Round 1 notes added to the rows it changed.

## Delta rows: round 3, reads, spot-check and merge (2026-12-05)
- **Round 3:** `check-delta-2026-12-05-r3.md`. 0 serious, 4 minor, 8 OK. All 10 staging edits applied, by a small script, because the fix tool stopped at the report's contacts section; nothing had been written before. The 2 contact edits were applied by hand. Rounds 1-2 hold, and all 165 quote pieces were found. Applied:
  - Weapons: the attachment doesn't list firearms; the board's chambers aren't published as being in the complex.
  - Media order: a research note moved out of `rule`.
  - Eviction papers: re-service on an alias summons with its mailing, under 13-40-111(1) and 112(2)-(3), instead of "112(2) provides for an alias summons".
  - Writ: the deputy-only fit stated for execution, and for serving only unless a private provider would cost the county less.
  - Contacts: email filing caution on the 7th JD clerk row; the sheriff's attempt count.
- **Rule 80 reads (Claude Code):** 13-40-111(1), 112(1)-(4) and 115(1)-(2) read whole against the re-service step; 30-1-104(1.5) against the writ row. Both match.
- **Spot-check (Claude Code):** all match.
  - Firearms: 18-12-105.3(1)(b)-(c).
  - Remote: 13-40-113.5(1)(a).
  - Mediation: 13-40-110(1)(a), with the row's grounds.
  - Writ fee: 30-1-104(1)(gg).
  - Eviction service: 13-40-112.
- **Merged:**
  - 12 rows VERIFIED: 2 district rows after the 7th JD block, 10 court rows at the end.
  - Read back field by field against staging; earlier rows unchanged; staging removed.
  - Delta County Court and its Small Claims Division are RESEARCHED; the 7th JD's queue line notes the two added rows.
  - Guard: 151 courts, 583 rule rows OK.

## Morgan rows: drafting (2026-12-05)
Phase 4, unit 19 (busiest first), county only: Morgan County Court (Fort Morgan; no other location) and its Small Claims Division. The 13th JD's district layer is VERIFIED (the pilot's `crt-co-kc-ao-*` rows and the Logan unit's `crt-co-13jd-*` rows, court "13th Judicial District, District Court"); those rows govern Morgan and aren't redrafted. 9 rows in `staging/court-morgan.csv`, all NEEDS_REVIEW, last checked 2026-12-05:
- district layer: 0 (no 13th JD order missing from the earlier units; below);
- court layer, Morgan County Court: 8 (no sheriff rows: the county's site refused the shell);
- court layer, its Small Claims Division: 1.

Every quote was machine-checked against the saved text (each piece split on `[...]`, whitespace collapsed, curly quotes and dashes folded, Unicode compatibility folding, and a hyphen at a line break joined, as in the second amended 2021-17's "e-\nfiling"), with case annotations cut out first (Lexis rule files after their "Annotations"/"ANNOTATION" heading; C.R.S. ANNOTATION blocks to the next section heading): 78 pieces, 0 missing, none matched only without spaces. `--negative-test` plants twenty pieces and all twenty were caught: a made-up sentence; seventeen near misses (Tuesday 8:00 for the location page's 8:30; the clerk's lunch closure to 1:30; a transposed fax number; 2021-17's "shall e-file" changed to "may e-file"; December 11 without "Clerk's Office"; December 24 from 8:00 a.m.; Judge Lishchuk's Division 3 changed to 1; an $85 jury fee for $98/$93; 21 days for Rule 338(c)'s 14; Logan's Sherlock phone for Morgan's coordinator; "Attachment 2 Logan County Justice Center"; "arrested" for "trespassed" in 2026-1; the virtual page's prior-approval sentence turned around; "ten days" for 13-40-112(3)'s seven; "two attempts" for 13-40-108(2)'s three; returns "in paper format" for 2021-17's "electronically"; "fourteen days" for Rule 511(b)'s seven); and two pieces found only in annotations (a title 13 case annotation and the 2020 Rule 304 comment; the script confirms both are in the raw files, so the cut is what catches them). The build script is `~/court-corpus-build/CO/tools/build-morgan-staging.py` (rows in `morgan-rows.py`); it also checks that every id a row names exists and every source file is on disk. No independent check yet.

### Saved (`~/court-corpus-build/CO/courts/morgan/`, URL, UTC time and SHA-256 in `SOURCES.txt`)
- 12 requests through `tools/fetch-morgan.sh` (copied from fetch-delta.sh; its bot-page check now runs on every non-PDF answer, since CivicPlus and similar pages sniff as application/javascript), plain curl, one at a time, at least 5 seconds apart, 2026-12-05T01:16:38Z to 01:19:12Z; the script stops all requests to a host at its first non-200 or bot page. Text in `morgan/txt/` (HTML through `tools/h2t.py`).
- coloradojudicial.gov (11, all 200; no 403, 429, CAPTCHA or bot page): the Morgan County page (topic 50); the Morgan Combined Court location page; Judges and Staff; Virtual Courtrooms; Cases of Interest (empty); the Chief Judge Orders and Directives listing, all 4 pages (40 items); site searches for "Morgan eviction" and "Morgan small claims" (both "No results found."). The Morgan page has no Self-Help section, Sherlock hours, clinic flyer or E-Filing highlight of its own (unlike Logan's), so there was no self-help page to fetch; the coordinator is on Judges and Staff.
- **morgancounty.colorado.gov (Morgan County's own site, which hosts the sheriff's pages): refused.** The first request, the Sheriff's Civil Process page (/civil-process), answered 403 at 01:19:12Z; the script blocked the host at once (`BLOCKED-morgancounty.colorado.gov`) and nothing more went to it. No retry, no cookie jar, no workaround. Logged in `morgan/FAILURES.txt` and `needs-taylor.md` ("Morgan County's site (morgancounty.colorado.gov) refused the shell"). Not read: Civil Process, the Civil Process Fee Schedule (PDF) and the Sheriff's Office page. The URLs were found by a web search; nothing from the search (its snippets included fee figures) is relied on or stated. Kit Carson's county site on the same colorado.gov platform answered 403 in the pilot too.
- Copied, not re-fetched (`morgan/COPIED-FROM.txt`): the Collections & Payments D13 page, 2026-1 (media/21153, with its page images) and 15-02 (media/5778) from the Logan unit; the statewide E-Filing for Non-Attorneys page from the Douglas unit; and a `pdftotext -layout` of the pilot's saved second amended 2021-17 (media/16104).
- Not fetched: the Spanish page, Jury Information, Probation, the Weekend Bond Hearing Schedule and bond hearing office (criminal), the parenting classes PDF, Find Dockets, the statewide FAQs, Find a Mediator, interpreter, ADA, records and transcript pages, and the 13th JD's other four county pages (later units).
- **OCR and scans:** none needed: every saved file is HTML or a born-digital PDF. 2026-1's Attachment 2 (page 4, the Morgan County Justice Center map) was rendered at 100 dpi (`morgan/ocr/media-21153/morgan-p-4.png`) and read on screen. No OCR or other background process was started or left running.

### District orders: the listing against the pilot and Logan
- Morgan's listing (topic 50) has 40 items; Logan's (topic 44, saved 2026-12-04) had 41. Compared by media id, every Morgan item is on Logan's listing; the one Logan item not on Morgan's is the November 12, 2026 amended 2025-1 (CYDC juvenile detention; not tagged for Morgan). **No order is new since the Logan unit, and none is missing from the pilot's and Logan's reads**, so no district row is drafted.
- Already read and VERIFIED: 2020-G (FED CARES assertion), 2021-17 second amended (e-filing; the latest version listed, October 19, 2023; earlier versions 5767, 5784, 5785 and 2007-A superseded), 2016-A-2 (recordings), 2021-E amended (transcripts), 2019-A (Division E), 2013-C and 2013-F (pilot notes), 2015-04 (fines; no row), 15-02 (devices) and 2026-1 (security zones; the district row describes only Logan's Attachment 1, so Morgan's Attachment 2 is a court row here, `crt-co-morgan-security-zones`).
- The rest are criminal, juvenile, jury, public administrator, judicial-complaint, acting chief judge, bond, restitution, traffic and probation orders by title, as in the pilot and Logan. No 13th JD order is on mediation, virtual appearance, closures, small claims, filing fees or weapons. **No weapons order**: so no row is measured against C.R.S. 18-12-105.3 and 214(3.5)(b) (the 7th JD's 2003-02 has no 13th JD counterpart).

### Findings
- **Filing:** the clerk's office at 400 Warner Street, Fort Morgan; the location page gives Monday, Wednesday, Thursday and Friday 8:00 to 4:00 and Tuesday 8:30 to 4:00, and the county page says the Clerk's Office closes daily from noon to 1:00 (the location page doesn't). Phone 970-542-5200 (x4 clerk), fax 970-542-7091, MorganClerksOffice@judicial.state.co.us, Clerk of Court Debra Welsch. No email or fax filing route is published; the course keeps new cases, fees and money or small claims papers at the counter, and later eviction papers (the return included) e-filed under 2021-17.
- **Judges:** one county judge, Milla Lishchuk (Division 3); Magistrate Hockman for all seven counties. No return day published.
- **Remote:** the same prior-approval line as Kit Carson and Logan; no meeting codes.
- **Closures:** Friday, December 11 (the Clerk's Office only, noon to 4), Thursday, December 24 (noon to 4), plus Christmas and New Year's Day, listed under "closed on State Holidays".
- **Self-help:** the 13th JD coordinator for Morgan is Stephanie Mayer (970-542-5252, the same number as Kit Carson's row); no clinics linked.
- **Security zones:** 2026-1's Attachment 2 shades two areas red on the west part of the Justice Center by Warner Street, north and south of the west wing, both shown as paved parking with vehicles; the map also labels the Morgan County Sheriff's Office in the complex.

### Where a practice and a rule above don't mesh (each row quotes both; the rule above controls)
1. `crt-co-morgan-remote`: prior approval vs. 13-40-113.5(1)(a) in residential county court evictions (as in the pilot and later units).
2. `crt-co-morgan-clerk-filing`: the statewide page's fee-waiver e-filing bar vs. 113.5(1)(b), for the courts; 2021-17's "shall e-file" for a self-represented tenant vs. 113.5(1)(b), (e) (the statute controls for the tenant).
3. Differences, not called conflicts: the half-day closures under 306(a) and 24-11-110 (for the courts; the course works either way); the location page's hours without the county page's lunch closure (the course uses both); 2021-17's implied pre-CCE email route vs. no published email filing (the course stays at the counter).

### Judgment calls
- **No sheriff rows.** Without the county's pages, the sheriff's fees, eviction papers, writ and collection practice aren't stated. `crt-co-morgan-service-and-returns` states the statutes and rules on serving an eviction summons and a notice (13-40-108(1)-(2), 111(1), 112(1)-(3), 115(1)-(2); C.R.C.P. 304(b)(2), (c), (d)(1)), the default rules that rest on the return (355(a)-(b), 515(a)), and 2021-17's "All returns of service shall be filed electronically", with the landlord's course: get the return from the server, check it, e-file it, check the case file for it, and re-serve on an alias summons with its mailing if service failed. If the sheriff pages are read in Chrome, the sheriff rows are drafted (measured against 30-1-104 (a.5), (b.5), (c.5), (g), (h.5) "during a sheriff's operational period", (j), (x), (y), (z) "without sale", (gg), (1.5) "shall contract", (2); 105.5 "same time and place"; 106; 109; 116) and this row is checked against them.
- The jury demand rule (C.R.C.P. 338(b)-(c); 13-71-144(1)(b)-(c), both fee versions) is in the returns row, since no Morgan page says anything on juries and a tenant's demand puts a 14-day step on the landlord.
- The self-help row points to the VERIFIED Kit Carson coordinator row for what the coordinator does; the Morgan pages carry only the name and contact.
- The closures row states the December 11 closure as the Clerk's Office's only, as the page words it, and gives both count-back examples (December 10 and December 23).
- The security-zone row is a court row (Morgan's attachment) pointing to the VERIFIED district row, not a new district row.
- Mediation: 13-40-110(1)(a) stated in full (it doesn't turn on the tenant asking), and the landlord's steps follow the affidavit's grounds.

### Read for the rows (official text on disk)
- C.R.S. 2026: 13-6-410; 13-40-108; 13-40-110(1); 13-40-111(1); 13-40-112; 13-40-113(4)(c); 13-40-113.5; 13-40-114; 13-40-115; 13-71-144(1); 24-11-101; 24-11-110.
- C.R.C.P. 304(b)(2), (c), (d)(1); 306(a); 312(a); 338; 355(a)-(b); 507; 511(b); 515(a) (`rules/lexis/`, rule text only).
- 13th JD 2021-17 (second amended) and 2026-1 read whole.
- Not read, so no row states them: CJD 95-01, C.R.S. 13-1-114(2) and 30-10-516 (named by 2026-1); C.R.C.P. 121 § 1-25 (faxes); title 30 (no sheriff sheet to measure); the sheriff's pages.

### Questions for the checkers
- `crt-co-morgan-service-and-returns`: is a court row on service and returns, built from statutes and 2021-17 without the sheriff's practice, the right shape (or should it wait for the Chrome read)? Is the alias-summons course (13-40-111(1), 112(2)-(3), 115(1)) stated right, and is "get the return from the server, e-file it, check the case file" the right course when the server's practice isn't known?
- `crt-co-morgan-returns-not-published`: are Rule 338(c)'s 14 days and 13-71-144(1)(c)'s ten days stated so they don't contradict each other (the first for every other party, the second a waiver for the demanding party)?
- `crt-co-morgan-closures`: the page lists the two half-day closures under "closed on State Holidays"; is it right to read them as the court's own closures, not holidays, and to treat December 11 as the Clerk's Office only?
- `crt-co-morgan-security-zones`: is the description of Attachment 2 (two zones west of the building, north and south of the west wing, by Warner Street) fair on the page image (`morgan/ocr/media-21153/morgan-p-4.png`)?
- `crt-co-morgan-clerk-filing`: is the reading of 2021-17's email sentence (implying emailed pleadings were taken before CCE opened to a case class) rightly kept to notes, with the course at the counter?

### Contacts
- `court-contacts-CO.csv`: 7 rows from published pages: Morgan County Court clerk, self_help and courthouse; the Small Claims Division clerk; the 13th JD clerk, self_help and courthouse at Morgan County's location. No sheriff_civil row (the county's site refused the shell; noted in the courthouse row).

### Check
- Quote check: 0 missing pieces across 9 rows (78 pieces), annotations cut; twenty planted pieces (including two annotation-only pieces) all caught; every id a row names exists; every source file is on disk.
- `python3 scripts/legal-tracker/check-court-contacts.py`: OK (CO: 173 rows). `python3 scripts/legal-tracker/check-court-research.py CO`: OK (CO: 151 courts, 592 rule rows, staging included).
- `courts-CO.csv` statuses unchanged.

### Morgan: sheriff rows from Chrome reads (2026-12-05)
- **Sources:** morgancounty.colorado.gov answered 403 to the shell's first request (01:19 UTC), so Claude Code read the sheriff's Civil Process page, the Civil Process Fee Schedule (2-page PDF, no text in the viewer, transcribed from zoomed screen images) and the Civil Process Information Sheet in Taylor's Chrome, one page at a time, at 01:26 UTC: `~/court-corpus-build/CO/courts/morgan/chrome-sheriff-2026-12-05.txt` (page text verbatim, the schedule transcribed, the sheet described with its heading, address line and footer verbatim), images in `morgan/chrome/fee-schedule-*.png`, hashes in `SOURCES.txt`. Every schedule figure used was checked against the images (the writ's '$200' sits under the mouse pointer on the image; read as $200, matching the transcript and (gg)). The page's 'Learn more about the Eviction Process.' link (/Forms/Forms_List.cfm) shows 'Page not found' (notes only). Nothing was fetched for these rows. This supersedes the drafting section's "No sheriff rows" judgment call and its contacts line.
- **Rows** (`staging/court-morgan.csv`, now 13, all NEEDS_REVIEW, last checked 2026-12-05; built by `build-morgan-staging.py`, rows in `morgan-rows.py`):
  - added `crt-co-morgan-sheriff-service-fees`, `-eviction-papers`, `-writ-fee`, `-collection-fees` (court layer, Morgan County Court; `source_url` the page or PDF);
  - `crt-co-morgan-service-and-returns`: rule names the sheriff's 'POST/PERS' lines and that the sheriff's pages say nothing on returns, and points to the new rows; the course is unchanged except that "the server" now names the sheriff or any adult who isn't a party; quote adds the schedule's FED summons and notice lines; notes say the course was checked against the sheriff's pages and kept;
  - `crt-co-morgan-sc-not-published`: rule adds the sheriff's small claims summons line ($35 plus mileage, 12.00 not served); notes updated.
- **Where the sheriff's pages and the statutes don't mesh (each row quotes both; the statute controls):**
  1. `service-fees` (two readings): 'NON SVC FEE' 12.00 charged instead of the $35 fits (b.5)'s $20; charged on top of it ($47 kept for a paper not served) exceeds (b.5). The column is blank for the eviction summons and notices; (b.5) limits the return on an unserved eviction summons to $20.
  2. `service-fees` (two readings, conditional): the city-limits figures as mileage at $.55 a mile fit (h.5)(I) only as far as they match miles actually and necessarily traveled at no more than the county's rate; as flat zone fees they fit (h.5)(II) only if set by commissioners' resolution, and then once per zone 'during a sheriff's operational period', not for each attempt. The schedule doesn't say once or per attempt, so no conflict is stated on its face.
  3. `writ-fee` (two readings): '$60 / UP TO $200' as up to $200 in all fits (gg) as actual expenses in the detailed accounting; as $60 plus up to $200 (to $260) it exceeds (gg)'s single $200 for 'service and execution' together, for work of two hours or less.
  4. `collection-fees` (conditional): the $60 writ of execution, $75 notice of levy and till-tap '$75 LEVY' fit (j) as the levy at actual expenses, but exceed (a.5)'s $35 if only service; the till-tap's '$60 SVC' exceeds $35 unless it is part of the levy's actual expenses; the flat $100 foreclosure sale commission fits (x) only for bids of $10,000 or more; the $6.90 certified mail of deed is named in no paragraph (for the courts).
  5. Differences, not called conflicts: 'ADDITIONAL DEFENDANTS/SAME ADDRESS' vs. 105.5's 'same time and place' (co-tenants served at different times are separate services); 'due at the time of service' read with the sheet's 30-1-116 footer as due when the papers are handed in; the 60-day refund (106(1) sets no time); the credit card fee (whether it is a 'greater sum' under 106(1) is for the courts; cash, check and certified funds avoid it); the page's pointer to title 38, article 12 (the court steps are title 13, article 40; 13-40-108(1) names the title 38 notices); 'POST/PERS' for a writ (no statute says how the writ is given to the tenant; nothing in the course turns on it).
  - Fits, not called a conflict: the $35 service fees and $60 civil subpoena ((a.5), (c.5)); the FED timeframe with 13-40-111(1) and 112(3); 14 and 15 days with C.R.C.P. 312(a) and 515(a); the writ's 49 days (13-40-115(3)); 'ASAP' within 13-40-122(1)'s waits; the Civil Unit handling writs with 13-40-122(1)(c) and 30-1-104(1.5) ('shall contract' for serving where a private provider costs the county less; no authority for private execution); garnishment $20 ((g)), certificates of levy, sale and redemption $30 ((m), (s), (ff)), notice of sale $30 ((r)), deed $40 ((t)), report and return $60 ((ee)), replevin 'ACTUAL' ((f), (k)), interrogatories, motions, revival and contempt papers $35 ((a.5)), release of levy $35 (measured against (a.5)).
- **Judgment calls:**
  - The 'NON SVC FEE' column is given both readings, though two other lines (criminal subpoena $7.50 / 5.00; juvenile summons $15 / 5.00) match 30-1-104(1)(c)-(d) and (a)-(b) exactly, which supports reading it as kept instead of the service fee (notes only).
  - The city-limits arithmetic (Brush 20 miles, Wiggins 30, Hillrose and Snyder 32 at $.55; Fort Morgan and Log Lane Village not whole miles) is in notes only; no resolution or county mileage rate was read.
  - Civil standby: the page's standby is for defendants of criminal restraining orders (one time, allowed by the court in writing) and of civil kick-out restraining orders; stated in the writ row's notes as not reaching a landlord's eviction on its face, and not extended.
  - The course asks the landlord to write a tenant's victim-survivor notice and a request for personal service (when rent or damages are sought) on the information sheet; the sheet has a box for other information but doesn't ask.
  - The returns course stays as crt-co-morgan-service-and-returns drafted it (get the return from the sheriff's civil office, check it, e-file it under 2021-17, check the file), since the sheriff's pages say nothing about returns.
  - (i) ($1 demand on an unpaid execution) and (l) (a custodian only on the plaintiff's written request, $12 per 12 hours, taxed as costs) are stated in the collection row as statute, with no schedule line; (cc), (dd), (u), (e) and (d) read, not relied on.
- **Read for the rows (official text on disk):** C.R.S. 30-1-104 (all of (1), (1.5), (2)), 30-1-105.5, 30-1-106, 30-1-108, 30-1-109, 30-1-116; 13-40-108, 13-40-111(1), 13-40-112, 13-40-115, 13-40-122(1)-(2.5) (annotations cut); C.R.C.P. 304(b)(2), (c), (d)(1), 312(a), 355(a)-(b), 515(a) (`rules/lexis/`, rule text only). Not read, so no row states them: any Morgan County resolution setting the city-limits figures, the county mileage rate (30-11-107(1)(t)), and any statute on sale timing or subpoena timing.
- **Questions for the checkers:**
  - `crt-co-morgan-sheriff-service-fees`: are both 'NON SVC FEE' readings sized right (the $47 conflict only if charged on top), and is the blank column for the eviction summons rightly measured against (b.5)'s $20? Is it right to state no conflict on the mileage (the schedule doesn't say per attempt)? Is the credit card fee rightly for the courts?
  - `crt-co-morgan-sheriff-eviction-papers`: is the title 38 pointer fairly called a difference, and is the course safe with nothing published on the sheriff's attempts, mailing or returns?
  - `crt-co-morgan-sheriff-writ-fee`: are both readings of '$60 / UP TO $200' fair, and is 'POST/PERS' rightly left without a reading the course depends on? Is the civil standby rightly confined to notes?
  - `crt-co-morgan-sheriff-collection-fees`: is the $60 writ of execution rightly conditional between (j) and (a.5) (Delta's $35 line was measured against (a.5)), and the till-tap's '$60 SVC' rightly over $35 unless part of the levy? Is measuring the foreclosure commission against (x) right?
  - `crt-co-morgan-service-and-returns`: is the course still right now that the sheriff's pages are read?
- **Contacts:** `court-contacts-CO.csv` adds a Morgan County Court sheriff_civil row (Morgan County Sheriff's Office, Civil Unit, 801 E Beaver Ave, Fort Morgan, CO 80701; 970-542-3445, the information sheet's header number, listed there for Administration; hours not published; fax and dispatch in notes; no email published); the courthouse row's note now points to it.
- **Check:** quote check 200 pieces across 13 rows, 0 missing, none matched only without spaces, annotations cut (the four sheriff rows and the two changed rows add 122 pieces). `--negative-test`: 46 of 46 planted pieces caught, the 20 earlier ones and 26 new: 25 near misses in the sheriff and changed rows ($45 for the eviction summons's $35; 20.00 for the small claims 12.00; $.65 a mile; Brush $12.00; 'SAME TIME AND PLACE' for 'SAME ADDRESS'; refunds within 30 days; credit cards with no added fee; (b.5) at thirty-five dollars; 'regardless of the number of papers' in (h.5)(II); a notice to vacate 'PERSONAL'; 'NO LESS THAN 10 DAYS'; five basic steps; a writ valid 30 days; '$60 / UP TO $250'; 'third-highest priority'; (gg) at three hundred dollars; (1.5) 'shall be deemed to authorize'; a civil standby for an eviction plaintiff; garnishment $25; notice of levy $65; deed issuance $30; till-tap '$35 SVC'; (z) at two hundred dollars; the small claims line at 10 days; the FED summons with a 12.00 non-service fee) and one annotation-only piece from title 30 ('This section is penal and must be', confirmed in the raw file). Every id a row names exists; every source file is on disk. `python3 scripts/legal-tracker/check-court-contacts.py`: OK (CO: 174 rows). `python3 scripts/legal-tracker/check-court-research.py CO`: OK (CO: 151 courts, 596 rule rows, staging included).

### Morgan: round 1 (2026-12-05)
- `check-morgan-2026-12-05-r1.md`: 13 rows, 0 serious, minor findings in 5 rows. All 11 staging edits applied; the 3 contact edits applied by hand.
  - Rule 355(a)'s 14 days limited to money cases, and 504(a) cited for the small claims service.
  - Service fees: (h.5)(II)'s wording; mileage in the refund step; the asterisk note.
  - Writ: mileage fits (gg) only as actual costs, once per location.
  - Security zones: placed on the map with parking between them and Warner Street.
- The checker answered every drafting question and agreed with the drafters' calls.

### Morgan: round 2 (2026-12-05)
- `check-morgan-2026-12-05-r2.md`: 13 rows, 0 serious, minor findings in 3 rows. All edits applied:
  - 4 finding edits, applied by the tool.
  - 13 housekeeping notes edits, which record rounds 1 and 2 in every row; applied by script.
  - 2 optional contact edits, applied by hand with the csv module.
- What the findings fixed:
  - Service fees: the refund step limited to an unserved summons under (b.5), and the mileage steps tied to their readings.
  - Eviction papers: the notes now say 504 was read.
  - Small claims: 504(a), not 515(a), for the sheriff's 15 days.
- The checker confirmed round 1's contact edits (a6f453a) are in and right.

## Morgan rows: round 3, reads, spot-check and merge (2026-12-05)
- **Round 3:** `check-morgan-2026-12-05-r3.md`. 0 serious, minor findings in 3 rows (9 edits, all applied); rounds 1-2 hold; 202 quote pieces found.
  - Service and returns: the landlord's disclosure of a consenting victim-survivor on the complaint or with the return (13-40-110(3.5)).
  - Service fees: "actually and necessarily traveled".
  - Collection fees: the 12.00 kept on an unserved show-cause notice is left for the courts, since (b.5) covers only a summons.
- **Rule 80 reads (Claude Code):** all match.
  - 13-40-110(3.5) read whole; the statewide row crt-co-complaint-remote-and-type already carries it, so the VERIFIED Delta and Logan rows are covered through it.
  - 30-1-104(1)(b.5) and (h.5)(I).
- **Spot-check (Claude Code):** all match the rows.
  - 13-40-108(1)-(2), victim-survivor service.
  - 13-40-111(1) and 112(1)-(3), summons timing and service.
  - 13-40-122(1)(a)-(c), writ waits, with 115(3).
  - 30-1-104(1)(b.5), (h.5), (gg), sheriff fees.
  - 13-40-110(1)(a), (3.5), mediation and disclosure.
- **Merged:**
  - 13 court rows VERIFIED at the end, read back field by field; earlier rows unchanged; staging removed.
  - Morgan County Court and its Small Claims Division are RESEARCHED. No district row was added.
  - Guard: 151 courts, 596 rule rows OK.

## Montezuma rows: drafting (2026-12-05)
Phase 4, unit 20 (busiest first): Montezuma County Court (Cortez; no other location), its Small Claims Division and the 22nd JD, District Court (Dolores and Montezuma Counties; the district is new in this unit; Dolores County Court is a later unit, and the district rows apply to it). 17 rows in `staging/court-montezuma.csv`, all NEEDS_REVIEW, last checked 2026-12-05:
- district layer, "22nd Judicial District, District Court": 5;
- court layer, Montezuma County Court: 11 (five of them the Montezuma County Sheriff's practice, filed under the court it serves, as in the earlier units);
- court layer, its Small Claims Division: 1.

Every quote was machine-checked against the saved text (each piece split on `[...]`, whitespace collapsed, curly quotes and dashes folded, Unicode compatibility folding, a hyphen at a line break joined), with case annotations cut out first (Lexis rule files after their "Annotations"/"ANNOTATION" heading; C.R.S. ANNOTATION blocks to the next section heading): 248 pieces, 0 missing, none matched only without spaces (one piece, 2025-01's "Monday-\nFriday", first matched only without spaces and was corrected to the joined form). `--negative-test` plants 45 pieces and all 45 were caught: a made-up sentence; 41 near misses (2024-09: eviction jury trials "including", 72 hours, "may appear by telephone", December 13; 2026-02: "by email or fax", Montezuma "will never accept" Dolores filings; 2018-03: a permit giving the right to carry a handgun, April 12, a statute line on county buildings; 2019-01: other devices allowed; a transposed fax; payments to 4 p.m.; December 23 closure; 7:00 a.m. phones; a transposed meeting code; 24 hours; Judge MacLaren in Division 2; Amy Harris on the county page; notice to quit $35.00; FED $45.00; a $25.00 non-service fee; credit cards; 5 business days; "number of papers" in (h.5)(II); a family member over 18 on the sheriff page; 3, 7 or 30 days; fifteen in Rule 304(d)(1); two attempts in 13-40-108(2); a writ 24 hours after the hearing; $185.00; three hours of labor; (gg) at three hundred dollars; seven days in 13-40-122(1)(b); certificate of levy and purchase at $30.00; (ff) at thirty-five dollars; (i) at thirty dollars; the FAQ's ten days and $85.00 fee; small claims 14 days; Rule 511(b) fourteen days); and three pieces found only in annotations (a title 13 case annotation, the 2020 Rule 304 comment and the title 30 annotation "This section is penal and must be"; the script confirms all three are in the raw files, so the cut is what catches them). The build script is `~/court-corpus-build/CO/tools/build-montezuma-staging.py` (rows in `montezuma-rows.py`); it also checks that every id a row names exists and every source file is on disk. No independent check yet.

### Saved (`~/court-corpus-build/CO/courts/montezuma/`, URL, UTC time and SHA-256 in `SOURCES.txt`)
- 28 requests through `tools/fetch-montezuma.sh` (copied from fetch-morgan.sh), plain curl, one at a time, at least 5 seconds apart, 2026-12-05T02:07:15Z to 02:14:28Z; the script stops all requests to a host at its first non-200 or bot page. Every response was 200; no 403, 429, CAPTCHA, bot page, TLS failure or timeout from any site (`montezuma/FAILURES.txt` says so; no `needs-taylor.md` item). Text in `montezuma/txt/` (HTML through `tools/h2t.py`; `pdftotext -layout`).
- coloradojudicial.gov (19): the Montezuma County page (topic 48); the Montezuma Combined Courts location page; Judges and Staff; Virtual Courtrooms; Cases of Interest (two water/property applications, nothing landlord); Collections & Payments D22; the Chief Judge Orders and Directives listing, both pages (18 items); ten orders (below); site searches for "Montezuma eviction", "Montezuma small claims" and "22nd judicial district local rules" (all "No results found.").
- montezumacounty.gov (Montezuma County's own site, 5): the home page (its Sheriff's Office menu links the civil pages); the sheriff's Civil Division, Civil Fees, Civil FAQS and Writ of Restitution pages.
- montezumacounty.org (1): a May 2025 scan of the Civil Fees page (`sheriff-civil-fees-2025.pdf`), found by a web search; it shows the same figures as the live page, which is relied on. The sheriff URLs on .gov were reached from the county's home page; nothing from the search (its summary included fee figures) is relied on.
- Copied, not re-fetched (`montezuma/COPIED-FROM.txt`): the statewide E-Filing for Non-Attorneys page (Douglas unit, via Morgan).
- Not fetched: the Spanish page, Jury Information, Probation, the Weekend Bond Hearing Schedule, CJD 04-05 and the court visitor sheet, Find a Mediator, interpreter, ADA, records and transcript pages, the virtual courtrooms directory and the phone-join instructions, the Dolores County page (later unit), and the orders read by title only.
- **OCR and scans:** nine orders are scans with no text layer (Canon and PaperPort files): 2024-09, 2026-02, 2025-01, 2024-08, 2023-05, 2019-01, 2018-04, 2018-03 and 2010-04, all OCR'd at 300 dpi with tesseract (`tools/ocr-montezuma.sh`; `montezuma/ocr/`, page images kept; copied to `txt/*.ocr.txt`). The OCR misreads the ordinal "22nd" ("224", "22™4", "2282"), so runs with it aren't quoted; 2026-02's opening sentence was read on the page image ("for 22nd District court cases"). 2026-01 has a poor text layer (bond hearings; nothing quoted); CJD 26-01 is born digital. The OCR ran in the background and finished; no OCR or other background process was left running.

### District orders (the 22nd JD listing, 18 items, 2010-2026)
- No local rules linked from the county page; the site search found none (weak evidence, as for the earlier districts).
- Rows: 2024-09 (Webex procedures), 2026-02 (paper filings and rejection reasons), 2018-03 (security and weapons), 2019-01 with 2018-04 (devices; food and drink), and `crt-co-22jd-which-orders-govern`. 2025-01 (clerk's hours, Montezuma only) is in `crt-co-montezuma-closures` and `-clerk-filing`; 2024-08 (the county judge as acting district judge) in `crt-co-montezuma-returns-not-published`; 2023-05 (post-decree family mediation) in the mediation row.
- Read, no row: 2010-04 (Dolores district filings go to Dove Creek and aren't accepted in Cortez; 2026-02 now lets Montezuma accept Dolores filings when the Dolores court is closed; for the Dolores unit), 2026-01 (bond hearings), CJD 26-01 (livestreaming, criminal). By title only: 2026-03, 2025-06, 2025-05, 2024-05, 2024-04, 2022-08, 2022-07.

### Findings
- **Filing:** the Montezuma Combined Courts, 865 North Park Street, Suite 100, Cortez; 8:00 to 4:30 in person, phones from 7:30 (2025-01); fax 970-565-8516; Montezumaclerk@judicial.state.co.us; Clerk of Court Kacie Lomax. 2026-02 names the counter, U.S. mail and courier as filing routes for parties not required to e-file, and lists twelve rejection reasons (caption, wrong court, illegible, non-party, missing certificate of service or signature, wrong dates on a summons, writs on stayed judgments, defective garnishments, proposed orders in district court, exhibit marking, English).
- **Judges:** County Court Judge MacLaren (Division 1), Magistrate Tarrin (Division 3, both counties), Chief Judge Plewe (2), Judge Furse (4). No return days published.
- **Remote:** 2024-09 lets parties take part in an "Eviction hearing or trial (except jury trials)" by Webex without a written request; other civil proceedings need a written request 48 hours ahead; witnesses need a written request; video only; the virtual page still says prior approval; the county page says "a motion ... at least 48 hours prior". Meeting codes are published for each courtroom.
- **Closures:** December 24 and 25, 2026 and January 1, 2027 (full days); 2025-01's closures for legal holidays, weather, and others approved by the Chief Justice.
- **Self-help:** the coordinator at 970-565-1328, named Amanda Maestas on the county page and Amy Harris on Judges and Staff.
- **Weapons:** 2018-03 bars every weapon from the Combined Courts building, permit or not; screening at the front doors; security won't store weapons.
- **The sheriff:** Civil Division, 730 East Driscoll Street; fees paid with the papers, mileage invoiced after; no credit cards; $20 plus mileage kept if not served; at least 10 business days from receipt to attempt service; the return is mailed back to the requester (so the landlord files it); a cover letter states the rules of service. Fees: $35 summonses, $36 notices, $60 subpoena, $165 writ of restitution service (execution blank), collection and sale lines from $20 to $75. The writ page: writ "issued 48 hours after the hearing", weekday daylight execution, labor to finish in two hours, curb property "considered abandoned", non-refundable fees after posting. The FAQ page is a 1973-era guide (three-day demand, $46 fee, 48 hours to vacate, no-reason evictions).

### Where a practice and a rule above don't mesh (each row quotes both; the rule above controls)
1. `crt-co-22jd-ao-2024-09-webex`: eviction jury trials outside the no-request list; a return not named in paragraph E (conditional: a conflict only if read as needing a written request); witnesses' written request (fits if "the applicable rule" is read with C.R.C.P. 343(i)); video only vs. "by phone or video"; paragraph N's discretion. All against 13-40-113.5(1)(a) in residential county court evictions.
2. `crt-co-montezuma-remote`: the virtual page's prior approval and the county page's 48-hour motion vs. 13-40-113.5(1)(a) (as in the earlier units).
3. `crt-co-montezuma-clerk-filing`: the statewide page's fee-waiver e-filing bar vs. 113.5(1)(b), for the courts (as in the earlier units).
4. `crt-co-22jd-ao-2018-03-weapons`: a person lawfully carrying a weapon is "instructed to leave the building with the weapon" vs. 18-12-105.3(1)(c), (3) (knowingly carrying a firearm into a courthouse is itself a class 1 misdemeanor); otherwise the order is stricter than the statute and fits. The order covers the building only; the statute also reaches the adjacent parking areas (permit holders may carry concealed there; secure vehicle storage allowed).
5. `crt-co-montezuma-sheriff-eviction-papers`: the page's notice "posted ... or served directly" vs. 13-40-108(1)'s posting condition (attempts on two separate days); "the landlord ... may set the time limit at 3, 10, or 30 days" vs. 13-40-104(1)(d)-(e), 13-40-107 and 38-12-1303(1); the summons served on "a family member over age 15" vs. C.R.C.P. 304(d)(1)'s 18 or older (15 is 13-40-108's age, for notices). The sheriff's 10 business days vs. the 7-to-14-day eviction window: a difference (the sheriff's lead time), with the course using another adult server if needed.
6. `crt-co-montezuma-sheriff-service-fees`: notices at $36.00 vs. (a.5)'s $35 (conditional: if a notice is process; if not, no paragraph names it, for the courts); $20 kept on an unserved notice (no paragraph; for the courts).
7. `crt-co-montezuma-sheriff-writ` (conditional): $165 for service with execution unpriced, and "non-refundable even if the tenant vacates", vs. (gg)'s single $200 limit for service and execution and its detailed accounting; "issued 48 hours after the hearing" fits where judgment enters at the hearing, but the page omits 13-40-122(1)(b)'s 10-day (or 30-day) wait before execution; "Monday through Friday ... per state law" (the statute says daytime only; weekdays are the sheriff's schedule, which fits); curb property "considered abandoned" (13-40-122(2)-(4) doesn't say so; immunity for following the officer's directions; no duty to store; pets under (2.5)).
8. `crt-co-montezuma-sheriff-collection-fees`: certificate of purchase $35.00 vs. (s)'s $30; certificate of redemption $35.00 vs. (ff)'s $30; conditional: certificate of levy $75.00 vs. (m)'s $30 (fits only if it includes the levy under (j)); writ of execution $60.00 and notice of levy $75.00 ((j) vs. (a.5)); demand for payment $30.00 vs. (i)'s $1 on an execution; the flat $40.00 sheriff's sale line vs. (x) and (y)'s percentages.
9. `crt-co-montezuma-sheriff-faq-outdated`: three-day rent demand, filing "on the 4th day", 5-to-10-day response, trial in about 5 days, "48 hours to vacate", no cure on a breach, no-reason evictions with old notice periods, $46/$41/$39 fees, small claims venue at the landlord's office, each against the current statute or rule; the $7,500 small claims limit fits 13-6-403.
10. Differences, not called conflicts: the Collections page's 8-to-5 payments vs. the clerk's 4:30 close; the two coordinator names; 2026-02's "22nd District court cases" read as both courts' cases (its list names county court papers); 2010-04 vs. 2026-02 on Dolores filings in Cortez (the later order relaxes it; Dolores unit).
- Fits, not called a conflict: the $35 summonses, $60 subpoena and $20 non-service fee on a summons ((a.5), (c.5), (b.5)); mileage invoiced after service (30-1-116(1)'s "if the same can be ascertained"); garnishment $20 ((g)); attachment and replevin at actual expenses ((f), (j), (k)); notice of sale $30 ((r)); deed $40 ((t)); the deputy serving and executing writs (13-40-122(1)(c), 30-1-104(1.5)); 2018-03's permit sentence with 18-12-214(3.5)(b); 2024-09's eviction hearing and trial list with the statute.

### Judgment calls
- Five district rows: the 22nd JD's VERIFIED layer didn't exist; 2025-01 is tagged for Montezuma only, so it sits in court rows.
- 2024-09 is a district row measured against the statute; the county pages' remote lines are a court row pointing to it. Where a reading turns on whether a return is an "Eviction hearing", the course meets both (file JDF 105 and the order's written request 48 hours ahead).
- 2026-02's "22nd District court cases" read as reaching both the district and county courts, because its rejection list names a summons, a writ of restitution and Dolores County Court; the course meets the order either way.
- The sheriff's practice split in five rows (service fees; eviction papers and returns; writ; collection; the outdated FAQ). No separate statutes-only service row (Morgan's `service-and-returns`): the sheriff's pages say how returns come back (mailed to the requester), so the returns course is in `-sheriff-eviction-papers`.
- The FAQ page gets its own row because it states periods, fees and steps a landlord could rely on; it points to the VERIFIED statewide rows instead of restating them, and leaves its lease-library topics (liens, deposits, rent increases) unmeasured.
- The weapons row states 18-12-105.3 and 214(3.5)(b), read today, rather than the order's recitals on inherent power (not read); (1)(b) is stated as not shown to reach the building (the pages name only the courts and probation there).
- Notarizing the return ($2.00) is stated as optional and not a 30-1-104 fee; no notary statute was read.
- Commission thresholds are arithmetic from the statute's percentages, reading (x)'s 1% as of the whole bid, as the VERIFIED Delta row does.

### Read for the rows (official text on disk)
- C.R.S. 2026 (annotations cut): 13-6-403(1)(a), 13-6-410, 13-6-411.5; 13-40-104(1)(d)-(e.5); 13-40-108; 13-40-110(1), (3.5); 13-40-111(1); 13-40-112; 13-40-113(4); 13-40-113.5; 13-40-115; 13-40-122 (whole); 13-71-144(1); 18-12-105.3 (whole); 18-12-214(3.5); 24-11-101, 24-11-110; 30-1-104 (all of (1), (1.5), (2)), 30-1-105.5, 30-1-106, 30-1-108, 30-1-109, 30-1-116; 38-12-1303(1)-(2).
- C.R.C.P. 304(b)(2), (c), (d)(1); 306(a); 312(a); 338(b)-(c); 343(i); 355(a)-(b); 504(a); 507; 511(b); 515(a) (`rules/lexis/`, rule text only).
- Not read, so no row states them: CJD 95-01, CJD 08-04, Colo. Const. art. VI § 5(3); C.R.S. 18-12-101 and 18-12-106 (named in 2018-03's weapon definition); 30-11-107(1)(t) and any Montezuma County resolution on sheriff's mileage or fees; any notary fee statute; C.R.C.P. 121 § 1-25.

### Questions for the checkers
- `crt-co-22jd-ao-2024-09-webex`: is the return rightly left conditional (an "Eviction hearing" or a proceeding "not listed")? Is reading paragraph C's "applicable rule" with C.R.C.P. 343(i) fair? Is "must appear by video" rightly a conflict with "by phone or video"?
- `crt-co-22jd-ao-2026-02-paper-filings`: is reading "22nd District court cases" as both courts' cases right, and are the summarized table items faithful to the page images (`montezuma/ocr/media-20011/p-1` to `p-4`)?
- `crt-co-22jd-ao-2018-03-weapons`: is the "instructed to leave the building with the weapon" point rightly a conflict sized to firearms (18-12-105.3 reaches firearms only)? Is it right to state (1)(b) as not shown to reach the building?
- `crt-co-montezuma-sheriff-service-fees`: are both readings of the $36.00 notice lines fair (is a landlord's notice to quit "other writ of process" under (a.5))?
- `crt-co-montezuma-sheriff-eviction-papers`: is the "family member over age 15" point rightly a conflict with Rule 304(d)(1) for the summons (15 being 13-40-108's age for notices)? Is the returns course (the sheriff mails the return to the landlord, who files it) right?
- `crt-co-montezuma-sheriff-writ`: are the $165 readings sized right under (gg), including "non-refundable even if the tenant vacates"? Is "considered abandoned" rightly stated only as not in 13-40-122?
- `crt-co-montezuma-sheriff-collection-fees`: are the certificate of purchase and redemption lines rightly called conflicts with (s) and (ff) (is a certificate of purchase a "certificate of sale previous to execution of deed")? Is the $30 demand for payment rightly conditional on (i)?
- `crt-co-montezuma-sheriff-faq-outdated`: is a row on an out-of-date sheriff FAQ the right shape, and does it state each current rule no wider than the statewide rows?
- `crt-co-montezuma-closures`: are the December 2026 count examples right (forward to Monday, December 28; back to Wednesday, December 23)?
- Whether the OCR quotes of 2024-09, 2026-02, 2025-01, 2024-08, 2019-01, 2018-04 and 2018-03 match the page images.

### Contacts
- `court-contacts-CO.csv`: 8 rows from published pages: Montezuma County Court clerk, self_help, courthouse and sheriff_civil; the Small Claims Division clerk; the 22nd JD clerk, self_help and courthouse (Montezuma County's location only). The self-help rows note the two coordinator names. No sheriff civil email is published.

### Check
- Quote check: 0 missing pieces across 17 rows (248 pieces), annotations cut; 45 planted pieces (including three annotation-only pieces) all caught; every id a row names exists; every source file is on disk.
- `python3 scripts/legal-tracker/check-court-contacts.py`: OK (CO: 182 rows). `python3 scripts/legal-tracker/check-court-research.py CO`: OK (CO: 151 courts, 613 rule rows, staging included).
- `courts-CO.csv` statuses unchanged.

### Montezuma: round 1 (2026-12-05)
- `check-montezuma-2026-12-05-r1.md`: 17 rows, 0 serious, minor findings in 7 rows. All 11 staging edits applied; the 2 contact edits applied by hand with the csv module.
  - Notice periods: the 3-day and 5-day exceptions and the substantial-violation notice (13-40-107.5(4)) added in the eviction-papers and FAQ rows, with 13-40-108(2)'s victim-survivor steps.
  - Writ: the abandoned-property point limited to 13-40-122.
  - Weapons: judges and staff are exempt from screening only.
  - Which orders govern: 2024-09 and 2026-02 acknowledged.
  - 2026-02: the full garnishment list and vacated or satisfied judgments.
  - 2018-04: the food exemption is "for a specific function".
  - Contacts: the self_help email completed; the civil deputy added.
- The checker answered all ten drafting questions and agreed with the drafter's readings.

### Montezuma: round 2 (2026-12-05)
- `check-montezuma-2026-12-05-r2.md`: 17 rows, 0 serious, minor findings in 4 rows. All edits applied, with no contact edits:
  - 8 finding edits;
  - 17 notes edits recording round 1, plus a round 2 line added by script.
- What the findings fixed:
  - 2026-02: 13-40-113.5(1)(b) also covers a self-represented party's motions and other documents; the course e-files later eviction papers.
  - 2018-04 and 2019-01: the exact exemption wording, and the court's power to let a phone stay on.
  - Eviction papers: 13-40-107 cited.
  - FAQ: the small claims venue the page names is one 13-6-411.5 allows.
- The checker read the round 1 notice-period fixes against the statutes, and they hold.

## Montezuma rows: round 3, reads, spot-check and merge (2026-12-05)
- **Round 3:** `check-montezuma-2026-12-05-r3.md`. 1 serious, 2 minor, 14 OK (6 edits, all applied); rounds 1-2 hold; 248 quote pieces found.
- **Serious:** `crt-co-montezuma-sheriff-faq-outdated` let a landlord file a property damage claim in small claims where the rental is, even against a tenant who has moved away. That is lesson 6's case. 13-6-411.5(2) speaks of "the defendant's property", and the VERIFIED venue rows leave a landlord's own claim to the courts. The row now restates venue as the statute words it, keeps the cautious course (file where a defendant lives, works, studies or has a business office), points to `co-rule-small-claims-venue-check-before-filing`, and tells the landlord not to use the FAQ page for where to file.
- **Minor:**
  - Writ: 30-1-104(1.5) worded as a duty, and the landlord's pet duties when the tenant is away (13-40-122(2.5)(a)(III)).
  - Remote: the 2024-09 written request 48 hours ahead added to the course.
- **Rule 80 reads (Claude Code):** both match.
  - 13-6-411.5 read whole against the venue fix.
  - 13-40-122(2.5) read whole against the pets step.
- **Spot-check (Claude Code):** all match the rows.
  - Small claims venue: 13-6-411.5.
  - Notice service: 13-40-108(1)-(2).
  - Summons service: 13-40-112(1)-(3).
  - Writ timing, fee and pets: 13-40-122(1)(a)-(c), (2.5); 30-1-104(1)(gg), (1.5).
  - Remote appearance: 13-40-113.5(1)(a), read earlier the same day.
- **Merged:**
  - 17 rows VERIFIED: 5 district rows before the first Denver County Court row, as a new district; 12 court rows at the end.
  - Read back field by field; earlier rows unchanged; staging removed.
  - The 22nd JD, Montezuma County Court and its Small Claims Division are RESEARCHED.

## Eagle rows: drafting (2026-12-05)
Phase 4, unit 21 (busiest first): Eagle County Court (the Eagle County Justice Center in Eagle, plus a limited-hours location at El Jebel), its Small Claims Division and the 5th JD, District Court (Clear Creek, Eagle, Lake and Summit Counties; the district is new in this unit; the other three county courts are later units, and the district rows apply to them). 14 rows in `staging/court-eagle.csv`, all NEEDS_REVIEW, last checked 2026-12-05:
- district layer, "5th Judicial District, District Court": 3;
- court layer, Eagle County Court: 10 (five of them the Eagle County Sheriff's practice, filed under the court it serves, as in the earlier units);
- court layer, its Small Claims Division: 1.

Every quote was machine-checked against the saved text (each piece split on `[...]`, whitespace collapsed, curly quotes and dashes folded, Unicode compatibility folding, a hyphen at a line break joined), with case annotations cut out first (Lexis rule files after their "Annotations" heading; C.R.S. ANNOTATION blocks to the next section heading): 264 pieces, 0 missing. 46 planted negative tests were all caught: a made-up sentence, near misses on every row (for example the FED fee at $45, a transposed Webex code, 16 years for a process server, 60 days for late charges, a $185 refund, "sixty days" in 13-52-111, the plaintiff's property in 13-6-411.5(2), "fourteen days" in Rule 511(b)), and three pieces present only in annotations (title 13's "An actual appearance always cures a", the Rule 304 comment on 304(g), title 30's "This section is penal and must be"), each confirmed present in the raw file first. Tools: `~/court-corpus-build/CO/tools/fetch-eagle.sh`, `ocr-eagle.sh`, `build-eagle-staging.py` (with `--negative-test`) and `eagle-rows.py`.

### Saved (`~/court-corpus-build/CO/courts/eagle/`, URL, UTC time and SHA-256 in `SOURCES.txt`)
- 37 requests through `tools/fetch-eagle.sh` (copied from fetch-montezuma.sh), plain curl, one at a time, at least 5 seconds apart, 2026-12-05T02:55:22Z to 02:59:50Z; the script stops all requests to a host at its first non-200 or bot page. Every response was 200; no 403, 429, CAPTCHA, bot page, TLS failure or timeout from any site (`eagle/FAILURES.txt` says so; no `needs-taylor.md` item).
- coloradojudicial.gov (26): the Eagle County page; the Eagle County Justice Center and Eagle County - El Jebel location pages; Judges and Staff; Virtual Courtrooms (the Livestream link is the same bytes); Cases of Interest; Collections & Payments D05 for Eagle and for El Jebel; the Chief Judge Orders and Directives listing (9 items, one page); the nine orders; the Eagle County Resource List (media/6652, a Word file), Problem Solving Courts (media/21073) and court-appointed counsel in mental health cases (media/19796); site searches for "Eagle eviction", "Eagle small claims", "5th judicial district local rules" and "5th judicial district e-filing" (all "No results found.").
- eaglecounty.us (1): Eagle County's home page, which links eaglesheriff.com as the sheriff's site.
- eaglesheriff.com (10): the home page; Civil; Landlord/Tenant Rights; Sheriff Sales; the current fee sheet (Rev. 1/4/2023, postage $3.00); an older Document Center copy of the sheet (postage $0.62); the Civil Process Information Sheet (2/11/2021; a second link is byte-identical); the 2021 eviction document; Landlord-Tenant Facts (bilingual, October 2022).
- Copied, not re-fetched (`eagle/COPIED-FROM.txt`): the statewide E-Filing for Non-Attorneys page (Douglas unit).
- Not fetched: Family Cases Information, the Weekend Bond Hearing Schedule, Transcript Request, Find a Mediator, interpreter and ADA pages, the Spanish pages, and the Clear Creek, Lake and Summit county pages (later units).
- **OCR:** one scan with no text layer, the March 7, 2022 order rescinding the COVID-19 orders (media/5609, a 3-page Canon scan), OCR'd at 300 dpi with tesseract (`tools/ocr-eagle.sh`; `eagle/ocr/media-5609/`, page images kept; `txt/media-5609.ocr.txt`). The other orders are born digital. No OCR or fetch process is running.

### District orders (the 5th JD listing, 9 items, 2020-2026, each tagged for all four counties)
- No local rules linked from the county page; the site searches found none (weak evidence, as for the earlier districts). No order on e-filing, filing method, fees, closures, mediation, evictions, small claims, or courthouse security and weapons.
- Rows: 2026-9 (trial exhibits, with firearms as evidence), 2024-6 (recordings and transcripts), and `crt-co-5jd-which-orders-govern` (2026-12, 2026-14, 26-8 and the 2022 rescission's Webex sentence). 2026-10 (Eagle division assignments by case number; all El Jebel cases to Division 1 from August 1, 2026), 2026-14 and 2026-13 (recusals) are in `crt-co-eagle-returns-not-published`.
- Read, no row: 2020-101 (jurors with COVID-19 symptoms).

### Findings
- **Filing:** the Eagle County Justice Center, 885 Chambers Ave, Eagle (P.O. Box 597); Monday-Friday 8:00-5:00, the clerk's office closed 4:00-5:00 on the first Tuesday and third Thursday (staff meeting); phone 970-328-6373; fax 970-423-2050; Clerk of Court MaLinda Hollis (her own email on the location page; eaglejury@ on Judges and Staff). El Jebel, 20 Eagle County Drive, Suite B, Carbondale: every Friday and every other Thursday, 9:00-4:00. No page names email or fax as a filing route. Collections: Eagle window Monday-Friday 8-5 (cards and Apple Pay taken); El Jebel "Fridays only 9 a.m. - 4 p.m." on the Collections page, Monday-Friday 8-5 in the location page's box (the course uses the narrower hours).
- **Judges:** County Court Judges Balten (Division 1) and Causey (Division 2); no magistrate listed; Chief Judge Dunkelman. No return days published.
- **Remote:** the virtual page requires prior approval; the 2022 order leaves Webex appearances to each judicial officer; meeting codes for each courtroom; phone 720-650-7664.
- **Self-help:** coordinator Claudia Gallardo, 970-328-7036, 05selfhelp@; Friday virtual office hours 11-1. Interpreters: 970-328-8563 at least a week ahead.
- **The sheriff:** Civil Unit, P.O. Box 359 / 0885 East Chambers Ave.; prepayment with mileage; cash, check or card in person; refund or statement within 30 days; the return is attached to the statement and the landlord files it; returns mailed the next business day. Fees: summonses (civil, small claims, FED), notices, orders, interrogatories $35; subpoena $60; garnishment $20; notice of levy $60; writ of restitution and writ of execution each $60 service plus mileage and $125 execution (mileage included); attachment and replevin $75; non-service or cancellation $20; standby $40 per deputy, 2-hour minimum; copies $.25 a page; postage $3.00; zone mileage 65.5 cents a mile; late charges 1.5% after 30 days; service refused over outstanding balances; eviction cancellation by phone 24 hours ahead refunds $125. Sales: $75 to start a sale (citing 30-1-104 (x)(y)), certificate of levy $30, publication $30, deed $40, indemnity bond twice the judgment.

### Where a practice and a rule above don't mesh (each row quotes both; the rule above controls)
1. `crt-co-5jd-which-orders-govern` and `crt-co-eagle-remote`: the 2022 order's "each Judicial Officer retains the authority to permit or restrict WebEx court appearances" and the virtual page's prior approval vs. 13-40-113.5(1)(a) in residential county court evictions (as in the earlier units); outside those cases the page and order apply.
2. `crt-co-5jd-ao-2026-9-exhibits`: the order's firearm-as-evidence procedure sets handling, not who may carry; a civil party outside 18-12-105.3(2)'s exceptions can't carry a firearm into the courthouse (or its adjacent parking areas, except a permit holder's concealed handgun or one stored in a vehicle), and 214(3.5)(b) gives no permit exception; sized to the statute's (1)(c) reach (a courthouse or building used for court proceedings), not to every weapon.
3. `crt-co-eagle-clerk-filing`: the statewide page's fee-waiver e-filing bar vs. 113.5(1)(b), for the courts (as in the earlier units).
4. `crt-co-eagle-sheriff-service-fees`: refusing service over an older balance vs. 30-1-106(1); the 1.5% late charge (no paragraph of 30-1-104 names it; 30-1-106(1)); conditional: copies and postage on top of a fee already at its limit (the $35 summons) vs. (a.5) and (2); zone mileage stated both ways ((h.5)(I) per mile actually traveled, or (II) a commissioners' zone fee once per operational period), with no conflict stated on its face.
5. `crt-co-eagle-sheriff-writ` (conditional): mileage "for each round trip" vs. (gg)'s one transportation charge per location for each service or execution; the $40 standby and its 2-hour minimum, and the $125 kept on a late cancellation, fit only as actual expenses in (gg)'s detailed accounting; the posted move-out date about 10 days later fits 13-40-122(1)(b) since posting follows the 48-hour issue wait.
6. `crt-co-eagle-sheriff-collection-fees` (conditional): the $60 "Service Only" writ of execution and $60 notice of levy fit (j) as part of a levy, else (a.5)'s $35; the $75 sale-starting fee fits only as an (x) or (y) commission reached at the bid sizes stated, not charged at the start or on "Non Sale".
7. `crt-co-eagle-sheriff-guides-outdated`: the 2021 eviction document's thirty-day notice "per Governor's Orders", a court date counted from filing, 48 hours to move out, attorney fees for any prevailing party, a 45-day writ, a 10-day wait to issue, 96 hours to execute; the Landlord-Tenant Facts guide's no-cause eviction, 5-to-10-day summons with 5 days' service, an answer fee, a default with no service check, 48 hours to vacate; each against the current statute or rule. The two documents' ten-day counts disagree with each other (calendar days including weekends vs. excluding weekends and holidays); the row gives both, quotes 2-4-108(1)-(2), and takes the cautious course (calendar days, past a last day on a weekend or legal holiday), whether weekends drop out being for the courts.

### Judgment calls
- Sheriff's practice filed under Eagle County Court (as in the earlier units). The out-of-date sheriff advice is its own row (lesson), topic notice-demand-for-payment as in Montezuma.
- The sheriff's "set by 30-1-101" is noted, not stated as a conflict: 30-1-101 classes counties for fee purposes, and the limits measured are 30-1-104's, which apply in counties of every class.
- No row measures the sheriff's indemnity bond (no statute read sets it) or the Clerk and Recorder's recording fees.
- Abode service: 304(d)(1)'s family member 18 or older; the 2021 document's service statements otherwise fit and are stated as fitting. Whether abode service is "personal service" for a tenant who gave victim-survivor notice is for the courts; the course asks for service in hand.
- Small claims venue stated as 13-6-411.5 words it; whether a landlord's own claim can use (2) is for the courts, cautious course (1), pointing to `co-rule-small-claims-venue-check-before-filing`; the row says plainly that a moved-away tenant isn't sued in Eagle because the rental is there.
- 511(b): "at least seven days before", as the VERIFIED statewide row words it.
- 2024-6's "except for small claims proceedings" is read as an exception to the no-copies policy (the row says so) and paired with 13-6-410.
- Which location takes a Roaring Fork Valley rental's case isn't published; the rows give both locations and leave it to the court's papers.

### Read for the rows (official 2026 C.R.S. text, annotations cut; C.R.C.P. from `rules/lexis/`, rule text only)
C.R.S. 2-4-108; 13-6-403, 410, 411.5; 13-32-101(1)(c)(V); 13-40-104, 107.5, 108, 110, 111, 112, 113, 113.5, 115, 122, 123; 13-52-111; 13-71-144; 18-12-105.3, 18-12-214(3.5); 30-1-101, 104 (whole), 105.5, 106, 108, 109, 116; 38-12-1303. C.R.C.P. 304, 306, 312, 338, 343, 355; 504, 507, 511, 515.

### Questions for the checkers
1. `crt-co-eagle-sheriff-service-fees`: is refusing service over an older balance rightly a conflict with 30-1-106(1) (tender of "the fees allowed by law for such service"), and is the late charge rightly a conflict rather than "no paragraph names it, for the courts"?
2. `crt-co-eagle-sheriff-writ`: is reading "Mileage is charged for each round trip" against (gg)'s "only be charged once per location for each service or execution" correctly conditional?
3. `crt-co-eagle-sheriff-collection-fees`: the commission thresholds ($7,500 real estate; about $1,071.43 personal property) follow the VERIFIED Delta and Montezuma reading of (x) and (y); check the arithmetic and the $60 lines' (j)/(a.5) split.
4. `crt-co-5jd-ao-2026-9-exhibits`: is the weapons measurement sized right (a firearm, (1)(c)'s courthouse, (2)'s exceptions summarized for (b)-(c)), and is the e-filing sentence on self-represented exhibits fair to 113.5(1)(b)?
5. `crt-co-eagle-sheriff-guides-outdated`: is the 2-4-108 hedge on the ten-day count stated no wider than the texts?
6. `crt-co-eagle-clerk-filing`: the El Jebel collections hours differ between two pages; is taking the narrower one right?

### Contacts (`court-contacts-CO.csv`, appended with the csv module)
9 rows: Eagle County Court clerk (Eagle), clerk (El Jebel; no email published, stated in notes), self_help, courthouse, sheriff_civil (970-328-8502 and 970-328-8500; info@sheriff.eagle.co.us, the site's general address, no civil email published); Small Claims Division clerk; 5th JD clerk, self_help and courthouse (Eagle location only; the other counties are later units).

### Check
`check-court-contacts.py`: OK (191 rows, 68 courts). `check-court-research.py CO`: OK (151 courts, 627 rule rows). `courts-CO.csv` statuses untouched. Next: rounds 1 to 3 of the independent check.

### Eagle: round 1 (2026-12-05)
- `check-eagle-2026-12-05-r1.md`: 14 rows, 0 serious, minor findings in 7 rows. All 21 staging edits applied, no contact edits. The doubled "no independent check yet" ending was cleaned up and round 1 recorded in every row.
  - Exhibits: uploading into the case file only where a non-attorney may e-file.
  - Clerk filing: notes on window hours.
  - Returns: 2026-10's division of cases.
  - Service fees: 30-1-106(2)-(3), both readings of the $35 notice fee, and the $20 kept.
  - Eviction papers: Rule 304(d)(1)'s workplace service.
  - Writ: the 10- or 30-day wait, and (gg)'s $200 cap with the $185 already charged.
  - Out-of-date guides: three more statements measured, and the day count stated as 2-4-108 and Rule 306(a)(1) word it (every day counted; whether either governs a pre-filing notice is open).

### Eagle: round 2 (2026-12-05), and a CARES Act fix to three VERIFIED rows
- `check-eagle-2026-12-05-r2.md`: 14 rows, 1 serious, minor findings in 3 rows. All 17 staging edits applied; the 1 contact note edit applied by hand.
- **Serious:** `crt-co-eagle-sheriff-guides-outdated` dismissed the sheriff's 2021 "thirty days" notice as having no basis in the statute, without the CARES Act. At a covered property (a federally backed mortgage, a covered housing program or the rural housing voucher program), 15 U.S.C. 9058(c) and 2023 CO 24 require 30 days' notice before filing. The row now says so, pointing to the VERIFIED crt-co-cares-30-day-notice and crt-co-cares-covered-property rows.
- **Minor:**
  - Eviction papers: the 3- and 5-day exceptions, CARES, and Rule 304(d)(1)'s authorized agent.
  - Exhibits: a step for a landlord with a fee waiver, and "for the courts" on the e-filing bar.
  - Service fees: 30-1-106(2)-(3)'s conditions.
- **Targeted fix to VERIFIED rows (Claude Code, 2026-12-05):** a search of the merged court rows found three more that give the state notice periods for unpaid rent without the CARES Act's 30 days: crt-co-pueblo-sheriff-faq-notices, crt-co-montezuma-sheriff-eviction-papers and crt-co-montezuma-sheriff-faq-outdated. Each now carries the same CARES sentence, with citation and notes. 15 U.S.C. 9058(c) was read in the saved text and matches. The other sheriff rows without CARES are about fees, writs or service, not notice periods; the Adams, El Paso, Jefferson, Mesa and La Plata notice rows already have it. Guard OK.

### Eagle: round 3 (2026-12-05), and 38-12-1502 added to the CARES rows
- `check-eagle-2026-12-05-r3.md`: 14 rows, 1 serious finding (two rows), minor findings in 3 rows. All 20 staging edits and the 1 contact edit applied, the contact edit with the new contact-apply tool, which stops on any edit it can't place.
- **Serious:** `crt-co-eagle-sheriff-guides-outdated` and `crt-co-eagle-sheriff-eviction-papers` didn't have C.R.S. 38-12-1502(1) (2025), and round 2's fix had added "no thirty-day period in the state statute", which isn't so. 38-12-1502 read whole by Claude Code in the official 2026 text: (1) has every landlord who starts an eviction for nonpayment of rent comply with 9058(c)'s notice requirements as enacted March 27, 2020, with no covered-dwelling limit of its own; (2)(a) speaks of covered dwellings only for the division of housing's resource list. Whether (1) reaches an uncovered property is for the courts, so the cautious course is to file no sooner than 30 days after serving the demand in any nonpayment eviction. Both rows now say so.
- **Minor:**
  - 5th JD orders: a research note moved to `notes`, and 2026-13's two effective dates.
  - Service fees: 30-1-105.5(2) beside (1).
  - Small claims not published: what to do when no Colorado county qualifies.
  - Contact line 185: a missing period.
- **Targeted fix to VERIFIED rows (Claude Code, 2026-12-05):** every merged court row giving the CARES 30 days lacked 1502 and its cautious course. The same sentence was added to eleven rows:
  - Adams: notice periods.
  - El Paso: CARES affidavit, notice sheet, landlord pamphlet.
  - Jefferson: notice service.
  - Pueblo: FAQ notices.
  - Mesa: notices.
  - Broomfield: notices.
  - La Plata: notice sheet.
  - Montezuma: eviction papers, FAQ outdated.

  The sentence names 9058(c) itself, since in some rows it sits after a later clause. The statewide rows were fixed too: `crt-co-cares-adopted-state` gets the cautious course, and `crt-co-cares-30-day-notice` the 1502 sentence plus a Legal Tracker note: recommend no filing until 30 days after the demand in any nonpayment eviction, covered or not. The lease library's `edu-cares-act-notice-co` already explains 1502 and leaves its reach open; no change. Guard OK.
- Lesson: a check round's fix can add a new error (round 2's "state statute" sentence); read every fix's new claims against the statute, not only the finding it answers.

### Eagle: rule 80 reads, spot-check and merge (2026-12-05)
- **Rule 80 reads of round 3's changes (Claude Code):**
  - 38-12-1502(1)-(2): read whole (above).
  - 30-1-105.5(1)-(2): the zone or ZIP-code mileage alternative, quoted exactly.
  - 13-6-411.5(1)-(3): the no-Colorado-county course matches (1), and (2) stays open as the VERIFIED venue rows leave it.
  - 2026-13's two dates: "Effective: February 1, 2026" in the heading and listing, "effective September 15, 2026" in the last paragraph, both in the saved order (media-21444) and the list.
  - The research note moved out of `rule`.
  
  All hold.
- **Spot-check (five rules, official text):**
  1. 9058(c), 2023 CO 24 and 38-12-1502: the 30 days, as above.
  2. 13-6-411.5: small claims venue.
  3. 13-40-122(1)(a)-(b), (a.5): 48 hours to issue; 10 days to execute, or 30 for SSI, SSDI or Colorado Works with the statute's exceptions attached to the 30 only, and 30 for a documented victim-survivor.
  4. 30-1-104(1)(gg): actual expenses up to $200 unless the work exceeds two hours, only after a detailed accounting, transportation once per location.
  5. 13-40-113.5(1)(a)-(b): the remote choice, with the court's discretion within 48 hours, and pro se e-filing of evidence.
  
  All five rows match.
- **Merge:**
  - 14 rows VERIFIED, notes recording rounds 1-3.
  - The 3 5th JD district rows go before the first Denver County Court row (a new district). The 11 court rows go at the end.
  - Earlier rows asserted unchanged and in order, and each merged row read back field by field.
  - Staging removed. court-rules-CO.csv now has 627 rows.
  - courts-CO.csv: the 5th JD district court, Eagle County Court and its Small Claims Division are RESEARCHED.
  - Guards OK.

### Teller: drafting (2026-12-05)
Phase 4, unit 22 (busiest first): Teller County Court (Division T, the Teller County Courthouse in Cripple Creek) and its Small Claims Division. The 4th JD district rows already exist (`crt-co-4jd-*`, VERIFIED in the El Paso unit), so this unit has no district rows. 11 rows in `staging/court-teller.csv`, all NEEDS_REVIEW, last checked 2026-12-05:
- court layer, Teller County Court: 10 (four of them the Teller County Sheriff's practice, filed under the court it serves, as in the earlier units);
- court layer, its Small Claims Division: 1.

Every quote was machine-checked against the saved text (each piece split on `[...]`, whitespace collapsed, curly quotes and dashes folded, Unicode compatibility folding, a hyphen at a line break joined), with case annotations cut out first (Lexis rule files after their "Annotations" heading; C.R.S. ANNOTATION blocks to the next section heading): 221 pieces, 0 missing. The builder reads the saved HTML and PDFs directly (HTML through the same parser as `tools/h2t.py`, PDFs through `pdftotext -layout` unless a `txt/` copy is named), so no derived text files were added to the corpus. 33 planted negative tests were all caught: near misses on every row (for example courthouse hours to 5:00 p.m., a transposed fax and Webex code, Option 2 for phone payments, 5 p.m. in 2022-7, 2 copies and three days in the Division T order, Tuesday returns, a $45 summons, $18 Cripple Creek mileage, a $15 additional-person fee, a 30-day notice and 16-year-old server on the sheriff's page, 24-hour writ posting, $75 to execute, a $600 sale deposit, "sixty days" in 13-52-111, the plaintiff's property in 13-6-411.5(2), $50 small claims mediation, and 2025-06 tagged for Teller), and three pieces present only in annotations (title 13's "An actual appearance always cures a", the Rule 304 comment on 304(g), title 30's "This section is penal and must be"), each confirmed present in the raw file first. The builder also checks that every id a row names exists, that no id is already merged, and that every notes field ends with "Drafted 2026-12-05; no independent check yet." exactly once (Eagle's builder had appended it twice). Tools: `~/court-corpus-build/CO/tools/build-teller-staging.py` (with `--negative-test`) and `teller-rows.py` (statute and rule constants copied from `eagle-rows.py`).

### Saved (`~/court-corpus-build/CO/courts/teller/`, URL, UTC time and SHA-256 in `SOURCES.txt`)
- Fetched earlier in the unit (19 saved files, 2026-12-05T03:59:55Z to 04:04:28Z); nothing was fetched while drafting. Every response was 200; no 403, 429, CAPTCHA or bot page. Two co.teller.co.us Document Center links answered 301 to the county home page (`FAILURES.txt`); the county has moved to tellercounty.gov, whose Civil-Process page is byte-identical to the old one, and the two PDFs were saved from there. No `needs-taylor.md` item.
- coloradojudicial.gov (13): the Teller County page; the Teller County Courthouse location page; Judges and Staff; Livestream and Virtual Courtrooms; Collections and Online Payments (4th JD); the Chief Judge Orders and Directives listing for Teller (page 0 of 6); the Bond Hearing Schedule page; the Division T Case Management Order for FED hearings (media/18360, 1 page with a text layer); the Division T criminal case management order (media/19998) and the two domestic relations case management orders (media/6925, 6926), scans with no text layer, not OCR'd (not landlord matters); site searches for "Teller eviction" and "Teller small claims" (both "No results found.").
- Teller County (6): the old co.teller.co.us home, Sheriff and Civil-Process pages; tellercounty.gov Civil-Process (same bytes), the Service Fee and Mileage Schedule (View/314; a 2021 Word file, fees and mileage "Effective 8/2010") and the Civil Process for Service form (View/313, October 2023).
- Read from the El Paso unit's saved copies, not re-fetched: the 4th JD listing pages for El Paso (pages 1, 4, 5, 6: the tags on 2025-06, 2025-05, 2022-16, 2022-7 and 2018-03), Chief Judge Orders 2018-03, 2025-06, 2022-7 and 2022-16, the Mediation Office instructions and Request for Mediation. The statewide E-Filing for Non-Attorneys page is the Douglas unit's copy (`eagle/txt/e-filing-non-attorneys.txt`). 15 U.S.C. 9058 and 2023 CO 24 from `CO/federal/` and `CO/opinions/`.

### District orders (the 4th JD orders that reach Teller)
- Teller's listing (topic 65) page 0 has ten items, 2024-02 to 2026; only 2026-01 (Division T criminal case management, March 30, 2026) is Teller-only, criminal (read by title; no row). The rest were read in the El Paso unit.
- **2025-06 (exhibits) and 2025-05 (civil recording) are tagged for El Paso County only** on the El Paso listing, and Teller's listing runs by date from 2025-07 (10/28/2025) to 2025-03 Amended (02/03/2025) with neither of them (both 05/22/2025) between. 2025-06 is captioned "EL PASO COUNTY COMBINED COURT" and "supersedes" 2018-03, which is captioned for the Fourth Judicial District, tagged for El Paso and Teller, and still listed. Whether 2025-06 reaches Teller, or 2018-03 still governs there, isn't settled by the texts; their steps for a self-represented party are the same, and `crt-co-teller-fed-cmo-exhibits` gives a course that meets both.
- Tagged for El Paso and Teller and pointed to: 2022-7 (closures; its caption names both courthouses), 2022-13 (clerks enter defaults and issue writs), 2022-16 (ordered FED mediation), 2018-02 (subpoenas), 2025-01 (transcripts).
- No local rules; no Teller order on e-filing, filing method, fees, mediation or small claims.

### Findings
- **Filing:** Teller County Courthouse, 101 W. Bennett Avenue, Cripple Creek (P.O. Box 997); Monday-Friday 8:00-4:00 except state holidays; phone 719-689-7360; fax 719-284-4642; tellerclerkgeneral@ for general questions (not published as a filing route); Clerk of Court Sheila Griffin. Payments: window 7:30-5 on both the Collections page and the location page (wider than the courthouse hours; the course uses 8-4); phone payments Option 3 (Collections page) or Option 4 (location page). The county page announces non-attorney e-filing in domestic cases; the statewide page covers eviction cases too.
- **Returns:** evictions Thursdays 1:30 p.m.; money demand cases Wednesdays 9:00 a.m.; no small claims day published. One county judge (Elizabeth McClintock, Division T); no magistrate listed.
- **Division T FED Case Management Order (June 9, 2026):** in person or Webex under 13-40-113.5; 3 copies of exhibits in person; by Webex, exhibits filed and copies to the other side at least two days before trial; plaintiff numbers, defendant letters; Webex code 2591 251 3026. Its PDF creation date (August 26, 2025) is earlier than its signed date (notes only).
- **Weather closure:** on December 3, 2026 the location page said the courts were closed and "operating virtually", hearings on time.
- **Self-help:** coordinator Lori McLeod, 719-689-6912, lori.mcleod@; walk-in hours Tuesday afternoon, Wednesday and Friday mornings, limited Wednesday and Friday afternoons (call ahead).
- **The sheriff:** Civil Division, 11400 Highway 24 / P.O. Box 27, Divide; 719-304-5704, Monday-Friday 9:00-5:30; mail-in only (form, papers, check to TCSO). Fees (effective 8/2010): summons and other process $35, restraining orders $35, civil subpoena $60, $10 for each additional person served at the same time and address, garnishment $20, replevin serve $75 / levy $50, attachment serve $75 / levy or execution $75, writ of restitution serve/post $60 and execute $60, sheriff's sale deposit $500; ZIP-code mileage $3 (Divide) to $17 (Victor). The service form has the client initial that submitting the return to the court is the client's job. The Eviction Process Overview: a "10 days" notice the owner "can post", FED served by anyone over 18 at least 7 days before the hearing, writ issued 48 hours after judgment, posted at least 48 hours before execution, executed at least 10 days after judgment, and a landlord's crew moves the possessions "to the curb" and changes the locks.

### Where a practice and a rule above don't mesh (each row quotes both; the rule above controls)
1. `crt-co-teller-remote`: the virtual page's "without prior approval from the court" vs. 13-40-113.5(1)(a) in residential county court evictions; the court's own Division T order follows the statute. Outside those cases the page applies.
2. `crt-co-teller-clerk-filing`: the December 3 same-day notice that the closed courts were "operating virtually" with hearings on time vs. CJO 2022-7 (a full-day closure resets every case to the next open business day unless, by 4 p.m. the business day before, all parties and attorneys agreed to appear remotely and witnesses could testify remotely) and, in residential evictions, 13-40-113.5(1)(a). The order and statute control; the course joins by Webex at the scheduled time anyway (so the landlord isn't absent if the hearing goes ahead) and asks for a reset if the landlord didn't agree and wants to appear in person. Also the statewide page's fee-waiver e-filing bar vs. 113.5(1)(b), for the courts (as in the earlier units).
3. `crt-co-teller-sheriff-eviction-overview`: "The property owner/manage can post this notice" vs. 13-40-108(1)-(2) (posting only after attempts at personal service on two separate days; three attempts then posting plus certified mail for a victim-survivor); "10 days notice" and "Notice must give a time limit" vs. the periods set by law: the 3- and 5-day exceptions, 3 days for a substantial violation, the repeat-violation periods, the CARES Act 30 days before filing at a covered property (9058(c), 2023 CO 24), 38-12-1502(1) with the cautious 30-day course in any nonpayment eviction (worded as the VERIFIED Eagle rows word it), for-cause and the no-fault ninety days. The overview's server over 18 and 7 days before the hearing fit 304(c), (d)(1) and 13-40-112(3).
4. `crt-co-teller-sheriff-writ`: the page's 10-day execution wait leaves out the 30-day cases (SSI, SSDI, Colorado Works with the exceptions attached to the 30 only; a documented victim-survivor under (a.5)); the 48-hour posting is the office's own practice, set by no statute read, and fits; the $60 + $60 fit (gg) only as actual expenses in its detailed accounting, and ZIP-code mileage for both posting and execution against (gg)'s actual transportation costs once per location is for the courts; "to the curb" fits 13-40-122(2)-(4) where the deputy directs, but never a pet (122(2.5)).
5. `crt-co-teller-sheriff-service-fees` (conditional): no non-service fee is listed, so keeping more than (b.5)'s $20 of the $35 for a paper not served doesn't fit; the ZIP chart fits (h.5)(II) only if set by commissioners' resolution and charged once per ZIP code in an operational period (no per-attempt charge is stated, so no conflict on its face); the $10 additional-person fee fits 30-1-105.5.
6. `crt-co-teller-sheriff-collection-fees` (conditional): the $500 sale deposit, named by no paragraph of 30-1-104, fits only as an advance toward the sale's lawful fees and costs (30-1-116(1)); keeping any unused part would be a greater sum (30-1-106(1)).

### Judgment calls
- Sheriff's practice filed under Teller County Court (as in the earlier units); the overview is its own row (`summons-and-service`), the writ its own (`writ-of-restitution`), and a collection-fee row was added (the fee sheet has the lines; earlier units each had one), making 11 rows.
- The Division T order is measured against 13-40-113.5 and 113(4) and found to mesh (it adds an exhibit deadline for a Webex trial, not a condition on the choice). Since either side may change how it appears until shortly before trial, the course that is safe under every reading files exhibits and serves copies at least two business days before trial however the landlord appears, plus 3 copies in person. "Two business days" is at least as early as Rule 306(a)(1)'s backward count in every case.
- 2025-06's reach to Teller is stated as unsettled (El Paso-only tag and caption vs. its superseding 2018-03, which is tagged for Teller); the course meets both orders.
- On closed days, Rule 306(a)(2) and 24-11-110 are stated with the direction of the count: a forward period runs to the next open day, a period measured before an event moves earlier.
- Small claims venue stated as 13-6-411.5 words it, with the cautious course and lesson 6, worded from the VERIFIED `crt-co-eagle-sc-not-published`.
- The replevin line's "(Order of Possession)" is read as replevin of personal property, not (gg)'s "order of possession of premises" (the El Paso unit left a similar question for its checker).
- No row sends the landlord to the clerk with questions; contacts are given for filing, the coordinator and the sheriff.

### Read for the rows (official 2026 C.R.S. text, annotations cut; C.R.C.P. from `rules/lexis/`, rule text only)
C.R.S. 13-6-410, 411.5; 13-40-104, 107.5, 108, 110, 111, 112, 113, 113.5, 115, 122; 13-52-111; 24-11-110; 30-1-104 (whole), 105.5, 106, 108, 109, 116; 38-12-1303, 38-12-1502. C.R.C.P. 304, 306, 312, 343, 355; 504, 507, 511, 515. 15 U.S.C. 9058(c); 2023 CO 24 ¶ 17.

### Questions for the checkers
1. `crt-co-teller-fed-cmo-exhibits`: is the 2025-06 / 2018-03 question stated no wider than the listing tags, captions and supersession sentence allow, and is "two business days" a safe reading of "at least two days prior to the trial" under Rule 306(a)(1)?
2. `crt-co-teller-clerk-filing`: is the closure notice rightly measured against CJO 2022-7 (a district order above a court notice), and is the course (join by Webex at the scheduled time, ask for a reset if you didn't agree) right under both?
3. `crt-co-teller-sheriff-writ`: is ZIP-code mileage for both the posting and the execution rightly left to the courts under (gg)'s "actual transportation costs ... once per location for each service or execution"?
4. `crt-co-teller-sheriff-service-fees`: is the non-service conclusion (no more than $20 kept besides mileage) right under (b.5) when the schedule lists no non-service fee?
5. `crt-co-teller-sheriff-collection-fees`: is the $500 deposit measured no wider than 30-1-116(1) and 30-1-106(1) allow?

### Leads for targeted fixes to VERIFIED rows (not changed in this unit)
- `crt-co-4jd-cjo-2025-06-exhibits` (district layer) states 2025-06 as the district's exhibit order without saying it is tagged and captioned for El Paso only and that 2018-03, which it supersedes, is still tagged for Teller; its notes mention the tag.
- `crt-co-4jd-transcripts-no-audio` rests partly on 2025-05 (civil cases recorded without a reporter), which is also tagged for El Paso only.
- `court-contacts-CO.csv`'s 4th JD Teller clerk row says "Teller sheriff civil contact not saved"; the Teller sheriff_civil row is now proposed.

### Contacts (proposed in `teller/CONTACTS-PROPOSED.csv`, not yet appended to `court-contacts-CO.csv`)
5 rows: Teller County Court clerk, self_help (no room named; noted), courthouse, sheriff_civil (719-304-5704; no email published, stated in notes); Small Claims Division clerk. Checked with `check-court-contacts.py` against a scratch copy of the contacts file with the 5 rows appended: OK (196 rows, 70 courts).

### Check
`check-court-research.py CO`: OK (151 courts, 638 rule rows, the 11 staging rows included). `courts-CO.csv` statuses untouched (Teller County Court and its Small Claims Division stay NOT_STARTED until the merge). Next: rounds 1 to 3 of the independent check.
- Claude Code's review before round 1: builder rerun (221 pieces, 0 missing; 33 of 33 negatives caught); the CARES, 38-12-1502 and cautious 30-day wording matches the VERIFIED Eagle rows; 5 contact rows added to court-contacts-CO.csv by csv module. Fetching: co.teller.co.us document links 313 and 314 answered 301 to the county home page (the county moved to tellercounty.gov); both PDFs saved from tellercounty.gov, the county's current official site, linked from its old sheriff page (FAILURES.txt).

### Teller: round 1 (2026-12-05)
- `check-teller-2026-12-05-r1.md`: 11 rows, 0 serious, minor findings in 4 rows. All 8 staging edits and 2 contact edits applied.
  - Eviction overview: a summary sentence said the page's 10 days is right wherever the CARES Act doesn't cover the property. That overstated the row's own open question on 38-12-1502(1), the same pattern as Eagle's round 2 error. The sentence was rewritten, and the repeat-violation and nuisance ten-day notices ((e.5), (j)) added.
  - Clerk filing: 2022-7's automatic reset to the next open business day added to the closure course; the "except for State Holidays" source corrected.
  - FED order and exhibits: 2025-06's full caption, which also names the Fourth Judicial District.
  - Service fees: (b.5)'s $20 not-served limit is for a summons only; a co-tenant served at another time is a separate service.
  - Contacts: the stale "not saved" notes in the 4th JD Teller clerk and El Paso self-help rows now point to the new Teller rows.
- The drafter's open points (2025-06's reach, ZIP-code mileage under (gg), the $500 sale deposit) were judged rightly left open or measured.

### Teller: round 2 (2026-12-05), and a targeted fix to six VERIFIED small claims rows
- `check-teller-2026-12-05-r2.md`: 11 rows, 0 serious, minor findings in 4 rows. All 7 staging edits applied; no contact edits.
  - Service fees: round 1's own new line ("$35 and mileage" for a co-tenant served at another time) assumed one reading of 30-1-104(1)(h.5)(II). The row now gives both readings (one ZIP fee per paper, or one per ZIP code in an operational period) and leaves the choice to the courts. That's the "a fix can add a new error" pattern again, caught before merge.
  - Writ: 13-40-122(1)(a)'s opening "Except as provided in subsection (1)(a.5)" restored.
  - Collection fees: 30-1-104(1)(z)'s commission covers attachment and replevin too, and the plaintiff or whoever settles is liable for it.
  - Small claims: part 1 of article 12 of title 38 named by its contents.
- **Targeted fix to VERIFIED rows (Claude Code, 2026-12-05):** part 1 of article 12 of title 38 (38-12-101 to -106) covers security deposits, late fees (38-12-105), and pet deposits and pet rent (38-12-106), as the official 2026 part index shows. Six rows called it the security deposit part or law, and now name it by its contents as the VERIFIED Rule 503(a) rows do: crt-co-small-claims-venue, crt-co-montezuma-sheriff-faq-outdated, crt-co-den-sc-filing-venue-denver, crt-co-weld-sc-unserved-moved-defendant, crt-co-arap-sc-venue-where-property and crt-co-eagle-sc-not-published. Each row's cautious venue course is unchanged. Lead not yet searched: other merged writ rows may leave out 122(1)(a)'s (a.5) opening. That's a precision point only, since (a.5) doesn't shorten the 48 hours.

### Teller: round 3, rule 80 reads, spot-check and merge (2026-12-05)
- **Round 3** (`check-teller-2026-12-05-r3.md`): 11 rows, 0 serious, minor findings in 4 rows. All 6 staging edits and 1 contact edit applied (the report's "7 edits" counted the contact edit).
  - Service fees: 30-1-105.5(1) yields to (2) in a ZIP-code county, and how far is for the courts; a later operational period means mileage again; a research note left `rule`.
  - Writ: "neither 13-40-115 nor 13-40-122 sets a posting before execution".
  - FED order: a research phrase rewritten.
  - Small claims: notes record the part 1 index read.
- **Rule 80 reads of round 3's changes (Claude Code):**
  - 30-1-105.5(1)-(2): (1) opens "Except as provided in subsection (2)".
  - 13-40-115 and 13-40-122 searched whole for "post": 115 speaks only of service by posting under 13-40-112, and 122(2.5)(a)(III) of the landlord's notice of where pets were taken. Neither has a writ posting before execution, so the row holds.
  - The writ row's pet course points to crt-co-writ-pets.
- **Spot-check (five rules, official text):**
  1. 13-6-411.5 with the part 1 index.
  2. 9058(c), 2023 CO 24 and 38-12-1502.
  3. 13-40-122(1)(a)-(b), (a.5) and (2.5).
  4. 30-1-104(1)(b.5) (a summons not served only), (h.5)(I)-(II) and (gg), and 30-1-105.5.
  5. 13-40-113.5(1)(a)-(b) and CJO 2022-7 (captioned El Paso and Teller: a full-day closure resets cases to the next open business day unless all parties agree by 4 p.m. the day before).
  
  All five rows match.
- **Merge:**
  - 11 rows VERIFIED and appended (court layer only).
  - Earlier rows asserted unchanged and in order. Staging removed. court-rules-CO.csv now has 638 rows.
  - courts-CO.csv: Teller County Court and its Small Claims Division are RESEARCHED.
  - Guards OK.
- **Leads for targeted fixes (not done):**
  - crt-co-mesa-sheriff-civil-service and crt-co-douglas-sheriff-service-request join 30-1-105.5(1) and (2) with "and". Morgan and Otero need a read.
  - crt-co-4jd-cjo-2025-06-exhibits and crt-co-4jd-transcripts-no-audio rest on orders tagged for El Paso only.
  - Other merged writ rows may leave out 122(1)(a)'s (a.5) opening.

### Lake: drafting (2026-12-05)
Phase 4, unit 23 (busiest first): Lake County Court (Division F, the Lake County Combined Court in Leadville) and its Small Claims Division. The 5th JD district rows already exist (`crt-co-5jd-*`, VERIFIED in the Eagle unit), so this unit has no district rows. 10 rows in `staging/court-lake.csv`, all NEEDS_REVIEW, last checked 2026-12-05:
- court layer, Lake County Court: 9 (four of them the Lake County Sheriff's practice, filed under the court it serves, as in the earlier units);
- court layer, its Small Claims Division: 1.

Every quote was machine-checked against the saved text (each piece split on `[...]`, whitespace collapsed, curly quotes and dashes folded, Unicode compatibility folding, a hyphen at a line break joined), with case annotations cut out first (Lexis rule files after their "Annotations" heading; C.R.S. ANNOTATION blocks to the next section heading): 163 pieces, 0 missing. 29 planted negative tests were all caught: near misses on every row (for example a transposed fax number, the staff meeting on the first Monday, lunch to 1:30, phone payments at ext 8, "at least 48 hours in advance" in the county page's virtual line, a transposed Courtroom F code, "require WebEx" in the 2022 order, 2026-13's "Floyed" corrected to "Floyd", Division G, Thursday office hours, two weeks for an interpreter, "is a defense" in 13-40-110, $25 for unserved papers, a $15 second process, $7.00 for Zone 2, four attempts, "number of papers" in (h.5)(II), a $45 notice to quit, "older than eighteen" in 13-40-108, 5-7 days for a writ, $250 to execute, "three hundred dollars" in (gg), a $25 garnishment, "sixty days" in 13-52-111, the plaintiff's property in 13-6-411.5(2), and "shall be considered" in 2024-6), and three pieces present only in annotations (title 13's "An actual appearance always cures a", the Rule 304 comment on 304(g), title 30's "This section is penal and must be"), each confirmed present in the raw file first. The builder checks that every id a row names exists, that no id is already merged, and that every notes field ends with "Drafted 2026-12-05; no independent check yet." exactly once. Tools: `~/court-corpus-build/CO/tools/build-lake-staging.py` (with `--negative-test`) and `lake-rows.py` (statute and rule constants copied from `teller-rows.py`, the 5th JD order constants from `eagle-rows.py`).

### Saved (`~/court-corpus-build/CO/courts/lake/`, URL, UTC time and SHA-256 in `SOURCES.txt`)
- Fetched earlier in the unit (13 saved files, 2026-12-05T05:01:30Z to 05:03:22Z); nothing was fetched while drafting. Every response was 200; no 403, 429, CAPTCHA, bot page, wrong redirect or timeout (`FAILURES.txt`). No `needs-taylor.md` item.
- coloradojudicial.gov (9): the Lake County page; the Lake County Combined Court location page; Judges and Staff; Livestream and Virtual Courtrooms; Collections & Payments D05 - Lake County; the Chief Judge Orders and Directives listing for Lake (one page); the Lake County Resource List (media/6731, a Word file; text in `txt/media-6731.txt`); site searches for "Lake County eviction" and "Lake County small claims" (both "No results found.").
- lakecountyco.gov (4): the county home page and site map (which links the Sheriff page), the Sheriff page (/232/Sheriff) and Civil Process (/544/Civil-Process).
- Read from the Eagle unit's saved copies, not re-fetched: 5th JD orders 2026-13 (media-21444), 2026-14 (media-21445), 2024-6 (media-13828) and the 2022 COVID-19 rescission (media-5609, OCR text); the statewide E-Filing for Non-Attorneys page (`eagle/txt/e-filing-non-attorneys.txt`). 15 U.S.C. 9058 and 2023 CO 24 from `CO/federal/` and `CO/opinions/`.

### District orders (the 5th JD listing for Lake)
- Lake's listing has nine items, the same nine as Eagle's (2026-12, 2026-14, 2026-10, 2026-9, 2026-13, 26-8, 2024-6, the March 7, 2022 rescission, 2020-101), each tagged for all four counties, so `crt-co-5jd-which-orders-govern` covers them. (The unit brief said seven; the saved listing has nine, and they match Eagle's.)
- Lake-specific content: 2026-13 sends a Lake County Court case on Judge Floyd's recusal alternately to Judges Causey and Balten, the chief judge making the final assignment (printed "Judge Chris Floyed recuses herself"); 2026-12 names Chris Floyd (Lake) among the county judges who may sit as district judges. Stated in `crt-co-lake-returns-not-published`.
- No local rules; no 5th JD order on e-filing, filing method, fees, closures, mediation, evictions or small claims.

### Findings
- **Filing:** Lake County Combined Court, 505 Harrison Avenue, Leadville (PO Box 55); Monday-Friday 8:00-12:00 and 1:00-5:00, the clerk's office closed daily 12:00-1:00 for lunch, and the court closed 11:00-12:00 on the second Monday of each month (staff meeting); phone (719) 293-8100 ext. 9; fax (719) 293-7420; lakeclerks@ listed as the location's email (not as a filing route); Clerk of Court Chelsea Hogan, (719) 293-8105. Payments: window 8-12 and 1-5, by phone at ext 9, by mail (check or money order); Collection Investigator Office 719-293-8107.
- **Judges:** one county court judge, M. Chris Floyd (Division F); no magistrate listed; District Court Judge Catherine J. Cheroutes (Courtroom C). No return days published.
- **Remote:** the county page: to appear virtually "before Judge Scott in County Court, you or your attorney must file a motion in advance of your scheduled court date"; the virtual page requires prior approval; Courtroom F code 2661 419 6499, phone 720-650-7664 then pound twice; a Spanish interpretation phone line.
- **Self-help:** the 5th JD coordinator (Claudia Gallardo), 970-328-7036, 05selfhelp@; Friday virtual office hours 11-1 by Webex; no walk-in hours in Leadville. The resource list: Colorado Legal Services, the Colorado Bar Association, UAACOG housing; interpreters at (970) 328-8563 at least a week ahead.
- **The sheriff:** requests in person (505 Harrison Ave., the courthouse's address), by mail (PO Box 255, Attention: Civil Process), by fax (no number published) or by email (soadmin@lakecountyso.org); office phone (719) 486-1249 (Sheriff page); "a fee for all civil processes regardless of successful service"; payment may be required in advance; at most three attempts. Fees: subpoena $60; garnishment $20; summons, notice, motion and order $35; return of unserved papers $20; a second process to the same person or address at the same time $10; paperwork not court ordered $50; attachment or replevin $75; notice to quit or FED $35; writ of restitution service $60 and execution "(up to)" $200; mileage "Per Attempt" by zone ($10.50, $7.50 Leadville, $14.50). Writs: "allow for 3-5 days advance notice or scheduling". Civil standbys (court-ordered, 15 minutes, no fee; non-court-ordered $50-$60) and criminal process fees aren't landlord matters.

### Where a practice and a rule above don't mesh (each row quotes both; the rule above controls)
1. `crt-co-lake-remote`: the county page's motion in advance, the virtual page's prior approval and the 2022 order's Webex discretion vs. 13-40-113.5(1)(a) in residential county court evictions. The course is safe under every reading: choice marked on the complaint, plus JDF 105 filed and served well before and at least 48 hours ahead (a written request on file in advance); outside those cases, a motion.
2. `crt-co-lake-clerk-filing`: the statewide page's fee-waiver e-filing bar vs. 113.5(1)(b), for the courts (as in the earlier units).
3. `crt-co-lake-sheriff-service-fees`:
   - Zone mileage "Per Attempt" vs. (h.5)(II)'s "regardless of the number of attempts ... during a sheriff's operational period". Both readings are given (one fee per paper, or one fee for all papers in the zone in the period). Under either, attempts within one operational period draw one fee, so a per-attempt charge doesn't fit there; a further fee fits at most for an attempt in a later period, and the page doesn't say what its period is. The (h.5)(I) alternative is given too, as in the VERIFIED Otero row.
   - The zone figures fit (II) only if a commissioners' resolution sets them (none read).
   - Unserved papers: $20 fits (b.5) for a summons and (d.5) for a subpoena. Keeping more for either doesn't fit. A non-service fee on other papers is named by no paragraph, for the courts.
   - $50 for paperwork not court ordered: above (a.5)'s $35 if such a paper is process; otherwise named by no paragraph, for the courts.
   - The $35 notice: as Eagle (fits (a.5) if a notice to quit is "other writ of process", else for the courts).
4. `crt-co-lake-sheriff-writ` (conditional):
   - $60 service plus execution "up to" $200 vs. (gg)'s one $200 limit for "service and execution". Read as Eagle's VERIFIED row does: for work of two hours or less, more than $200 in all besides transportation doesn't fit.
   - Mileage per attempt vs. (gg)'s once per location for each service or execution. Whether a flat zone fee is "actual transportation costs" is for the courts.
   - The 3-5 days' scheduling notice fits the 10- or 30-day wait.

### Judgment calls
- Sheriff's practice filed under Lake County Court (as in the earlier units): service fees, eviction service (notice and summons), writ, and a collection-fee row (the schedule has garnishment and attachment/replevin lines).
- `crt-co-lake-sheriff-eviction-service`:
  - 13-40-108 names no server, so the notice may be served by the landlord or anyone, the sheriff included.
  - Whether the sheriff's three attempts are 13-40-112(2)'s "diligent effort" before posting is for the court in the case.
  - The row states only the CARES 30 days. The other notice periods are left to the statewide rows it names.
  - The CARES and 38-12-1502 sentences and the cautious 30-day course are copied from the VERIFIED Teller overview row.
- The county page's "Judge Scott" doesn't match any saved page (the Judges and Staff page, the virtual page and orders 2026-12 and 2026-13 name Chris Floyd). The row applies the line to the county court judge; the name is in notes only.
- The page doesn't say who gets the sheriff's return; the course asks that it be sent to the landlord, who files it.
- Small claims venue stated as 13-6-411.5 words it, with the cautious course and lesson 6, worded from the VERIFIED `crt-co-teller-sc-not-published` (part 1 of article 12 named by its contents).
- No row sends the landlord to the clerk with questions; contacts are given for filing, the coordinator and the sheriff.

### Read for the rows (official 2026 C.R.S. text, annotations cut; C.R.C.P. from `rules/lexis/`, rule text only)
C.R.S. 13-6-410, 411.5; 13-40-108, 110, 111, 112, 113, 113.5, 115, 122; 13-52-111; 30-1-104 (whole), 105.5, 106, 108, 109, 116; 38-12-1502. C.R.C.P. 304, 312, 343, 355; 504, 507, 511, 515. 15 U.S.C. 9058(c); 2023 CO 24 ¶ 17.

### Questions for the checkers
1. `crt-co-lake-remote`: is filing JDF 105 at least 48 hours ahead a course safe under every reading of the county page's "motion in advance" and 13-40-113.5(1)(a)?
2. `crt-co-lake-sheriff-service-fees`: is the per-attempt mileage conclusion stated right under both readings of (h.5)(II), with "at most" for a later operational period?
3. `crt-co-lake-sheriff-service-fees`: is the $50 "Paperwork Not Court Ordered" line rightly conditional (a conflict if it is process, otherwise for the courts)?
4. `crt-co-lake-sheriff-writ`: is reading (gg)'s $200 as one limit for service and execution together (as the VERIFIED Eagle row does) right for $60 plus "up to" $200?
5. `crt-co-lake-sheriff-eviction-service`: is pointing to the statewide notice-period rows (with only the CARES 30 days stated) enough, or should the row state the ten-day and other periods as the Teller row does?

### Leads for targeted fixes to VERIFIED rows (not changed in this unit)
- `court-contacts-CO.csv`'s 5th JD clerk and courthouse rows say "Eagle County's location only; the Clear Creek, Lake and Summit courthouses are later units"; at merge they could point to the Lake rows.
- `courts-CO.csv`'s 5th JD next_step says Lake is a later unit; update at merge.
- Earlier VERIFIED sheriff rows with per-attempt mileage (Pueblo, Otero) were read for consistency; the Lake row follows Otero's operational-period reading.

### Contacts (proposed in `lake/CONTACTS-PROPOSED.csv`, not yet appended to `court-contacts-CO.csv`)
5 rows: Lake County Court clerk, self_help (no walk-in hours; noted), courthouse, sheriff_civil (719-486-1249 from the Sheriff page; soadmin@lakecountyso.org; no fax number published, stated in notes); Small Claims Division clerk. Checked with `check-court-contacts.py` against a scratch copy of the contacts file with the 5 rows appended: OK (201 rows, 72 courts).

### Check
`check-court-research.py CO`: OK (151 courts, 648 rule rows, the 10 staging rows included). `courts-CO.csv` statuses untouched (Lake County Court and its Small Claims Division stay NOT_STARTED until the merge). Next: rounds 1 to 3 of the independent check.
- Claude Code's review before round 1: builder rerun (0 missing quote pieces; all planted negatives caught); 5 contact rows added to court-contacts-CO.csv by csv module.

### Lake: round 1 (2026-12-05)
- `check-lake-2026-12-05-r1.md`: 10 rows, 0 serious, minor findings in 5 rows. All 9 staging edits and 2 contact edits applied (the contact edits by the contact-apply tool, which now stops on a parse mismatch).
  - Remote: the course no longer says JDF 105 is the motion the county page asks for. The statute's choice controls; be ready to appear in person if no connection information arrives.
  - Self-help: a quote now matches the Word file (a tab, not a run-together word).
  - Service fees: neither 30-1-104 nor C.R.C.P. 304 sets a number of attempts; no published fax number; the Teller two-reading wording for a tenant served at another time.
  - Writ: (gg)'s $200 can be read as one cap for service and execution together, or a cap for each. Both readings are now given, the choice left to the courts, and the course is unchanged.
  - Notes: the fee table's "document posting" line.
- Lead: the VERIFIED crt-co-eagle-sheriff-writ gives only the one-cap reading of (gg). Its "more than $200 in all ... doesn't fit" sentence needs the same two readings; decide at Lake's merge.

### Lake: round 2 (2026-12-05)
- `check-lake-2026-12-05-r2.md`: 10 rows, 0 serious, minor findings in 2 rows. Both staging edits applied; no contact edits.
  - Service fees: the $35 for serving a motion fits (a.5) only if a motion is "other writ of process", left open as for a notice.
  - Writ: the course's "more than $200 in all" trigger now follows round 1's two readings of (gg).
- Round 1's fixes all hold, read against 30-1-104(1)(gg), (h.5), (b.5), 30-1-105.5, C.R.C.P. 304 (whole) and 13-40-113.5(1)(a). The lead now covers the VERIFIED Eagle and Teller writ rows too (one-cap reading of (gg) only).

### Lake: round 3, rule 80 reads, spot-check, merge and targeted fixes (2026-12-05)
- **Round 3** (`check-lake-2026-12-05-r3.md`): 10 rows, 0 serious, minor findings in 3 rows. All 5 staging edits applied; no contact edits.
  - Eviction service: "at least" 14 or 15 days, as Rules 355(a) and 515(a) say.
  - Small claims: "recovery of a security deposit", as 13-6-411.5(2) says.
  - Writ: 30-1-116(1) for "Payment may be required in advance".
- **Rule 80 reads of round 3's changes (Claude Code):** Rules 355(a) and 515(a) ("at least" 14 and fifteen days), 13-6-411.5(2), and 30-1-116(1) ("every officer shall collect every fee ... in advance, if the same can be ascertained", except as 30-1-106 provides). All hold.
- **Spot-check (five rules, official text):**
  1. 13-6-411.5 with the part 1 index.
  2. 9058(c), 2023 CO 24 and 38-12-1502: the service row's sentences match the VERIFIED Teller wording.
  3. 13-40-122(1), (a.5) and (2.5), and 115(3).
  4. 30-1-104(1)(gg), (a.5), (b.5) and (h.5)(II), and 30-1-105.5 and 116(1).
  5. 13-40-108(1)-(2) (posting after attempts on two separate days; victim-survivor posting plus certified mail), 13-40-112(1)-(3) (posting plus first-class mail by the next business day; at least seven days before the appearance), and 113.5(1)(a).
  
  All five rows match.
- **Merge:**
  - 10 rows VERIFIED and appended (court layer). Earlier rows unchanged apart from the targeted fixes below. Staging removed. court-rules-CO.csv now has 648 rows.
  - courts-CO.csv: Lake County Court and its Small Claims Division are RESEARCHED, and the 5th JD line says Lake is done.
  - Guards OK.
- **Targeted fixes to VERIFIED rows (Claude Code, 2026-12-05):**
  - crt-co-eagle-sheriff-writ: (gg)'s $200 limit given both readings in the rule and the course (one limit for service and execution together, or one for each; for the courts), as the Lake row words it.
  - crt-co-teller-sheriff-writ: the course's $200 trigger given both readings ($60 + $60 is under either).
  - crt-co-eagle-sc-not-published, crt-co-teller-sc-not-published and crt-co-montezuma-sheriff-faq-outdated: "recovery of a security deposit" as the statute words it.
  
  30-1-104(1)(gg) read whole in the official 2026 text.

### Moffat and the 14th JD: drafting (2026-12-05)
Phase 4, unit 24 (busiest first): Moffat County Court (the Moffat Combined Court in Craig) and its Small Claims Division, with the 14th Judicial District, District Court (Grand, Moffat, Routt), which is new in this unit and so gets district rows. 16 rows in `staging/court-moffat.csv`, all NEEDS_REVIEW, last checked 2026-12-05, district rows first:
- district layer, 14th Judicial District, District Court: 4 (`crt-co-14jd-which-orders-govern`, `-cjo-2025-02-filings`, `-cjo-19-03-devices`, `-cjo-19-02-audio`);
- court layer, Moffat County Court: 10 (clerk filing, returns, remote, self-help, mediation not published, eviction resources; four of them the Moffat County Sheriff's practice, filed under the court it serves, as in the earlier units);
- court layer, its Small Claims Division: 2 (`crt-co-moffat-sc-tuesday-returns`, `crt-co-moffat-sc-handout-2011`).

Every quote was machine-checked against the saved text (each piece split on `[...]`, whitespace collapsed, curly quotes and dashes folded, Unicode compatibility folding, a hyphen at a line break joined), with case annotations cut out first (Lexis rule files after their "Annotations" heading; C.R.S. ANNOTATION blocks to the next section heading): 309 pieces, 0 missing. 35 planted negative tests were all caught: near misses on every row (for example 22-08 dated 2023, ten business days in 22-07, "will be accepted" from represented parties in 2025-02, "Wrong font size, without exception", "may refuse" in C.R.C.P. 305(e), the party name in 22-08's subject line, devices "turned off" in 19-03, a class 2 misdemeanor in 18-9-117, copies "to the parties" in 19-02, 21 days to appeal, opt #9 for phone payments, a document "filed when received", 8-12 and 1-5 return windows, five days in 13-40-111, a transposed Courtroom B code, a transposed self-help meeting number, "is a defense" in 13-40-110, 8/13/22 on the resources, "before serving notice" in the Gupta steps, a $35 Craig summons, one week for service, a $25 Maybell non-service fee, "older than eighteen" in 13-40-108, "we always notarize Returns", a $60 Craig writ, "three hundred dollars" in (gg), a $20 Craig garnishment, "sixty days" in 13-52-111, Thursday small claims returns, the plaintiff's property in 13-6-411.5(2), a part-time student and sixty days in Rule 515(d)), and three pieces present only in annotations (title 13's "An actual appearance always cures a", the Rule 304 comment on 304(g), title 30's "This section is penal and must be"), each confirmed present in the raw file first. The builder checks that every id a row names exists, that no id is already merged, and that every notes field ends with "Drafted 2026-12-05; no independent check yet." exactly once; `check-court-research.py CO` passes. Tools: `~/court-corpus-build/CO/tools/build-moffat-staging.py` (with `--negative-test`) and `moffat-rows.py` (statute and rule constants copied from `lake-rows.py`; the rest read for this unit).

### Saved (`~/court-corpus-build/CO/courts/moffat/`, URL, UTC time and SHA-256 in `SOURCES.txt`)
- Fetched earlier in the unit; nothing was fetched while drafting. coloradojudicial.gov answered 200 to every request (no bot page). `FAILURES.txt`: www.moffatcounty.net failed to connect (not the county's site); moffatcounty.colorado.gov answered 403 to the shell, so its sheriff page was read in Taylor's Chrome (`chrome-county-sheriff-2026-12-05.txt`); www.moffatcountysheriff.com links built on its own host gave 404, and its pages were fetched from their canonical host, crimewatch.net/us/co/moffat/sheriff. No user agent was changed. No `needs-taylor.md` item.
- coloradojudicial.gov: the Moffat County page; the Moffat Combined Court location page; Judges and Staff; Livestream and Virtual Courtrooms (`virtual-courtrooms.html`, the same bytes as `livestream-virtual.html`); Collections & Payments D14; the Chief Judge Orders and Directives listing for Moffat (one page, nine items); orders media-21446 (19-03 Amended), 17444 (2025-02), 14194 (2022-08), 14195 (22-07 Amended), 14197 (21-08), 14193 (19-02; also the county page's `cjo-19-02.pdf`, same text); Eviction Resources (media-6701); the Small Claims Handbook (2011 revision); site searches for "14th judicial district local rules" and "Moffat eviction" (both "No results found."). PDF text in `txt/`.
- crimewatch.net (Moffat County Sheriff): Civil Services (last updated Dec 8, 2021), Records and Civil Service (Sep 15, 2021), the Civil Process Information Sheet, and the fee sheet (a scan with no text layer; quoted from `txt/sheriff-fee-sheet-transcript.txt`, the OCR checked line by line against the 300 dpi image).
- Read from earlier units' copies, not re-fetched: the statewide E-Filing for Non-Attorneys page (`eagle/txt/e-filing-non-attorneys.txt`); 15 U.S.C. 9058 and 2023 CO 24 from `CO/federal/` and `CO/opinions/`.

### District orders (the 14th JD listing for Moffat)
- Nine items, each tagged for Grand, Moffat and Routt: 19-03 Amended (09/23/2026), 25-02 (05/01/2025), 24-02 bond schedule, 24-01 probate rule 4 delegation, 22-08 (11/14/2022), 22-07 Amended (listed 10/26/2022; file name 10312025; signed October 31, 2025), 21-8 (HB21-1064), 21-6 (HB21-1315 assessments), 19-02 (05/30/2019).
- Rows: 2025-02 with 22-08; 19-03 Amended; 19-02. Read, no row (stated in the which-orders row): 22-07 Amended, 21-08. Known by title only (not saved; criminal, probate and assessment matters): 24-02, 24-01, 21-6.
- No local rules; no 14th JD order on evictions, small claims, filing fees, closures, mediation or remote appearances.

### Findings
- **Filing:** Moffat Combined Court, 1198 W. Victory Way, Suite 200/201, Craig 81625; Monday-Friday 8:00 a.m.-5:00 p.m.; 970-824-8254 (Clerk's Office ext. 7); no PO box published. Email filing at moffatclerk@judicial.state.co.us, with the county page's guidelines for self-represented parties (legible and complete, signed, case number, ID where required, or rejected; filed only when accepted and uploaded). Clerk of Court Maria Malatino.
- **Payments:** by phone (opt #7), by mail (check or money order; no cash), online. The Collections page's "Moffat County In-Person Payments" line gives 1955 Shield Drive, Suite 200, Steamboat Springs, Routt's courthouse street; the course doesn't rely on it.
- **Returns:** "Civil return dates and Notice to Set are Monday-Friday 9:00AM to 12:00PM and 1:00PM to 4:00PM"; the district Settings Procedure (by phone, 8-12 and 1-4:30, all parties call; the requesting party files the Webex notice). Different things; no conflict.
- **Judges:** County Court Judge James Hesson (Courtroom B); Magistrate Jennifer M Wright (three counties); Chief Judge Brittany A. Schneider; District Judges Billy-George Hertzke and Mary C. Hoak.
- **Remote:** the virtual page's prior-approval sentence (as in Lake); Courtroom B code 2595 110 2850, phone 720-650-7664 plus the code.
- **Self-help:** Sherlock appointments at ext. 7 in each county; 14SelfHelp@; Stella Munoz for Routt and Moffat; Webex/phone meeting 2591 679 6541.
- **Eviction resources:** a 2021 COVID-19 Emergency Rental Assistance Program document (8/13/21), with the Associate Attorney General's June 24, 2021 letter suggesting courts "Require landlords to apply for rental assistance before filing". No notice periods, so the CARES/1502 sentences aren't restated there; the row points to the statewide rows.
- **Small claims:** "All summons return dates are on TUESDAYS in person in Courtroom B at 2pm"; the handout is the Judicial Branch's Spring 2011 Small Claims Handbook.
- **The sheriff:** 800 W. 1st St., Ste. 100, Craig; (970) 824-4495; fax (970) 824-9780; papers by mail, email "(see below)" (only two administrative assistants' addresses below) or in person; payment in advance; serves only in Moffat County, "generally within two weeks", no expedited service except protection orders; Monday-Friday 8-5. Fee sheet by location (Craig, Hamilton, Maybell, Dinosaur): summons $40/$45/$55/$93 (non-service $20/$23/$35/$73); subpoena $70/$73/$85/$123 (non-service the same); garnishment $25/$28/$40/$78; "*Writ of Restitution & Order of Possession" $65/$75/$85/$123 (the asterisk has no footnote). No second-paper line; no levy, execution or sale line.

### Where a practice and a rule above don't mesh (each row quotes both; the rule above controls)
1. `crt-co-14jd-cjo-2025-02-filings` (and `crt-co-moffat-clerk-filing`): 2025-02's twelve rejection grounds and the county page's email-guideline rejections vs. C.R.C.P. 305(e) for county court papers, so far as a paper is rejected solely for its form; grounds beyond form (wrong court or case, a non-party filer, a file that can't be opened, a writ on a stayed or vacated judgment) aren't reached. C.R.C.P. 5 (district court) wasn't read; the measurement is for county court papers.
2. `crt-co-moffat-remote`: the virtual page's prior approval vs. 13-40-113.5(1)(a) in residential county court evictions (as in Lake).
3. `crt-co-14jd-cjo-19-02-audio` (conditional): 19-02's no-copies policy vs. 13-6-410's tape recording as the small claims transcript. Read together, the recording can go up with the record and the order fits; so far as it would keep a small claims appellant from using the recording as the transcript, the statute controls. Fits C.R.C.P. 411(b) for county appeals.
4. `crt-co-moffat-sheriff-service-fees` (conditional): summons and subpoena totals above (a.5) $35 and (c.5) $60, and non-service figures above (b.5)/(d.5) $20 outside Craig, fit only as far as the excess is mileage under (h.5); the minimum mileage needed is stated for each location. Location figures fit (h.5)(II) only by a commissioners' resolution (none read); (h.5)(II)'s two readings given. No 30-1-105.5 line; a full summons total for each co-tenant served at the same time and place wouldn't fit either reading of 105.5(2).
5. `crt-co-moffat-sheriff-writ` (conditional): $65-$123 is under (gg)'s $200 under either reading (together, or each); fits as far as it is actual expenses with a detailed accounting plus transportation once per location; the sheet doesn't say whether the figure covers service, execution or both.
6. `crt-co-moffat-sheriff-collection-fees` (conditional): garnishment totals above (g)'s $20 fit only as far as the excess is mileage.
7. `crt-co-moffat-sc-handout-2011`: venue ("full- time student" vs. "a student at an institution of higher education"; "regular place of business" vs. "an office for the transaction of business"; the security-deposit exception limited to a landlord defendant vs. 13-6-411.5(2)'s part 1 actions without that limit); the 30-day set-aside vs. Rule 515(d)'s "within a reasonable period and in any event not more than thirty days". Stricter and safe to follow: the "not a family member" server (vs. 304(c)). Fits, stated: $7,500 ("less than" vs. "does not exceed", noted), no evictions, magistrate objection, clerk's certified mail, 15 days, response, counterclaim removal, attorney notice, six years (13-52-102(2)(b)(I)), appeal on the record.

### Judgment calls
- 2025-02 says "14th District court cases"; its list names county court papers (summons, writ of restitution) and singles out district court only for proposed orders, so it is read as reaching both courts' cases; the course meets it either way.
- Whether an emailed answer is a filing the court must serve on the landlord under 13-40-113.5(1)(e) is for the courts.
- Sheriff timing: no statute sets how fast a sheriff serves; two weeks without expedited service can be too slow for an eviction summons (return 7-14 days after issue, service at least 7 days before). The course: set the latest return, deliver the day the summons issues, or use another adult who isn't a party (304(c)). The sheriff serves only in Moffat County.
- The fee sheet's implied mileage (Craig $10, Hamilton $13, Maybell $25, Dinosaur $63) fits every civil and criminal line except Hamilton's summons and writ; it is in notes only, and the rows state only the minimums.
- Eviction resources: the Gupta letter's steps are suggestions to courts; no 14th JD order adopts them.
- Small claims venue stated as 13-6-411.5 words it, with the cautious course and lesson 6, worded from the VERIFIED `crt-co-lake-sc-not-published`.
- No row sends the landlord to the clerk with questions; contacts are given for filing, self-help and the sheriff.

### Read for the rows (official 2026 C.R.S. text, annotations cut; C.R.C.P. from `rules/lexis/`, rule text only)
C.R.S. 13-1-120; 13-6-403, 405, 406, 407, 410, 411.5, 412; 13-40-108, 110, 111, 112, 113, 113.5, 115, 122; 13-52-102(2)(b)(I), 111; 18-9-117; 24-11-110; 30-1-104 (whole), 105.5, 106, 108, 109, 116; 38-12-1502. C.R.C.P. 121 § 1-26; 303.1, 304, 305, 305.5, 312, 343, 355, 411; 503, 504, 507, 508, 511, 512, 515, 519, 520. 15 U.S.C. 9058(c); 2023 CO 24 ¶ 17.

### Contacts (proposed in `moffat/CONTACTS-PROPOSED.csv`, not yet appended to `court-contacts-CO.csv`)
8 rows: 14th JD district court clerk, self_help, courthouse; Moffat County Court clerk, self_help, courthouse, sheriff_civil; Small Claims Division clerk. `check-court-contacts.py CO` passes on a scratch copy with them appended.

### Questions for the checkers
1. `crt-co-14jd-cjo-2025-02-filings`: is the 305(e) line right for county court papers, and is reading 2025-02 as reaching county court cases sound?
2. `crt-co-moffat-sheriff-service-fees`: are the minimum mileage figures computed right, and is the non-service conclusion stated at the right width?
3. `crt-co-14jd-cjo-19-02-audio`: is the conditional reading of 19-02 with 13-6-410 right?
4. `crt-co-moffat-sc-handout-2011`: is every handout statement measured right, and is "stricter and safe" right for the server sentence?
5. `crt-co-moffat-eviction-resources`: is pointing to the statewide notice rows (no CARES/1502 sentences) right for a document that states no notice periods?

### Lead for VERIFIED rows
- `crt-co-22jd-ao-2026-02-paper-filings` (the same twelve grounds as 2025-02) doesn't measure them against C.R.C.P. 305(e); a targeted fix could add the 305(e) sentence as here.
- Claude Code's review before round 1: builder rerun (0 missing quote pieces; all planted negatives caught); 8 contact rows added to court-contacts-CO.csv by csv module. Fetching: www.moffatcounty.net failed to connect (not the county's site); moffatcounty.colorado.gov answered 403 to the shell and its sheriff page was read in Taylor's Chrome (chrome-county-sheriff-2026-12-05.txt, outerHTML SHA-256 in the file); it links www.moffatcountysheriff.com, whose canonical address is crimewatch.net/us/co/moffat/sheriff, from which the civil pages and PDFs were fetched; a 404 on www.moffatcountysheriff.com came from Claude Code joining a relative link to the wrong host. The fee sheet is a scan: transcript checked line by line against the 300 dpi image (txt/sheriff-fee-sheet-transcript.txt).

### Moffat and the 14th JD: round 1 (2026-12-05)
- `check-moffat-2026-12-05-r1.md`: 16 rows, 0 serious, minor findings in 5 rows. All 8 staging edits applied; no contact edits. The checker compared the fee-sheet transcript with the image line for line.
  - 2025-02 filings: C.R.C.P. 5 isn't on disk, so the district-court side of the rejection grounds is left unmeasured, and the course (ask for acceptance of a paper refused only for its form) is safe whatever it says. Lead: save C.R.C.P. 5 from the official source and measure it.
  - 19-02 audio: C.R.C.P. 411(a)'s docketing step and fee within 35 days, and Rule 519 for small claims appeals.
  - Sheriff service fees: payment in advance is in person or by mailed check or money order, so emailing papers alone won't do.
  - Eviction service: the "use another adult if not served 7 days before" step came too late to act on. Another adult is now the surer choice from the start, with an alias summons if the return shows no service.
  - 2011 handbook: 13-6-411.5(2)'s "the defendant's property" may be read as a landlord defendant only, so the conflict is conditional; "Judgment or dismissal" against Rule 515(d) noted.

### Moffat and the 14th JD: round 2 (2026-12-05)
- `check-moffat-2026-12-05-r2.md`: 16 rows, 0 serious, minor findings in 3 rows. All 3 staging edits applied; no contact edits. Round 1's eight fixes all hold, read against C.R.C.P. 305(e), 411(a), 519 and 515(d), and 13-6-410, 411.5, 13-40-111 and 112, and 30-1-116.
  - 19-02 audio: 411(a)'s sentence added to `quote`.
  - Clerk filing: "ID where required" added to the email steps.
  - 2011 handbook: an LLC and a for-profit corporation's representatives stated separately, as 13-6-407(2)(a) and the VERIFIED co-rule-509-b1 row do.

### Moffat and the 14th JD: round 3, rule 80 reads, spot-check and merge (2026-12-05)
- **Round 3** (`check-moffat-2026-12-05-r3.md`): 16 rows, 0 serious, minor findings in 3 rows. All 4 staging edits applied; no contact edits.
  - Clerk filing: the case number goes on the paper and in the subject line.
  - Service fees: a co-tenant served at another time is a separate service at the full total.
  - Collection fees: a garnishment writ may be served by another adult (C.R.C.P. 403 to 304), but a writ of execution binds property only once delivered to the sheriff or other officer (13-52-111, quoted).
- **Rule 80 reads of round 3's changes (Claude Code):** 13-52-111 read whole ("no writ of execution shall bind ... until the writ is delivered to the sheriff or other officer for execution"; returnable ninety days), and the collection row's course splits garnishment and execution accordingly. C.R.C.P. 411(a)'s 35-day docketing sentence read against the audio row. The email guideline is on the county page. All hold.
- **Spot-check (five rules, official text):**
  1. 13-40-112(1)-(3): summons timing and who may serve.
  2. 13-40-113.5(1)(a): remote appearance.
  3. C.R.C.P. 411(a) and 13-6-410: appeal steps and the audio recording.
  4. 30-1-104 ((a.5), (b.5), (h.5), (gg)) and 30-1-105.5: sheriff fees.
  5. 13-6-411.5: small claims venue.
  
  All five rows match.
- **Merge:**
  - 16 rows VERIFIED. The 4 14th JD district rows go before the first Denver County Court row (a new district); the 12 court rows go at the end.
  - Earlier rows asserted unchanged and in order. Staging removed. court-rules-CO.csv now has 664 rows.
  - courts-CO.csv: the 14th JD district court, Moffat County Court and its Small Claims Division are RESEARCHED.
  - Guards OK.
- **Leads (not done):**
  - Save C.R.C.P. 5 from the official source and measure 2025-02's district-court side.
  - crt-co-22jd-ao-2026-02-paper-filings needs the same C.R.C.P. 305(e) sentence and district-court hedge.

### Routt: drafting (2026-12-05)
Phase 4, unit 25 (busiest first): Routt County Court (the Routt County Combined Court in Steamboat Springs, 14th JD) and its Small Claims Division. The 14th JD district rows are VERIFIED from the Moffat unit (`crt-co-14jd-*`), so this unit has no district rows. 8 rows in `staging/court-routt.csv`, all NEEDS_REVIEW, last checked 2026-12-05:
- court layer, Routt County Court: 6 (`crt-co-routt-clerk-filing`, `-eviction-returns`, `-money-returns`, `-remote`, `-self-help`, `-eviction-mediation-not-published`);
- court layer, its Small Claims Division: 2 (`crt-co-routt-sc-returns-mediation`, `crt-co-routt-sc-handout-2011`).
- No sheriff rows: the Routt County Sheriff's pages weren't reached (see the fetch record). No eviction-resources row: the county page's "View Eviction Resources" opens the statewide Housing Cases page, and no Routt source states a notice period, so the CARES Act and 38-12-1502 sentences aren't restated.

Every quote was machine-checked against the saved text (each piece split on `[...]`, whitespace collapsed, curly quotes and dashes folded, Unicode compatibility folding, a hyphen at a line break joined), with case annotations cut out first (Lexis rule files after their "Annotations" heading; C.R.S. ANNOTATION blocks to the next section heading): 139 pieces, 0 missing. 31 planted negative tests were all caught: near misses on every row (for example "Opt. #9" for phone payments, a document "filed when received", 8-1 and 2-5 location hours, the clerk listed for Moffat County, contacting the court "after filing", a district eviction return that is "a hearing date", five days in 13-40-111(1) and in C.R.C.P. 316.5(b), civil money returns on TUESDAY, a "trial" after mediation, fourteen days to object to mediation and "the filing fee" in 13-22-311, 90 days in C.R.C.P. 312(a), a transposed Courtroom 1A code, virtual appearance "without prior approval" allowed, the magistrate in Courtroom 1A, a transposed self-help meeting number, a "FREE" self-help line copied from Moffat's page, "is a defense" in 13-40-110, mediation 30 minutes early in county court evictions, small claims in Courtroom 2A, 15 minutes early, the plaintiff's property in 13-6-411.5(2), a county court "not of record", a part-time student, sixty days in Rule 515(d), a 2016 handbook), and four pieces present only in annotations (title 13's "An actual appearance always cures a" and 13-22-311's "A trial court lacks the authority to", the C.R.C.P. 355 "Applied in Bachman v. County Court" note, the C.R.C.P. 316 committee comment), each confirmed present in the raw file first. The builder checks that every id a row names exists, that no id is already merged, that only the two Routt courts are used, and that every notes field ends with "Drafted 2026-12-05; no independent check yet." exactly once; `check-court-research.py CO` passes. Tools: `~/court-corpus-build/CO/tools/build-routt-staging.py` (with `--negative-test`) and `routt-rows.py` (statute and rule constants copied from `moffat-rows.py`; the rest read for this unit).

### Saved (`~/court-corpus-build/CO/courts/routt/`, URL, UTC time and SHA-256 in `SOURCES.txt`)
- 14 requests, all to www.coloradojudicial.gov through `tools/fetch-routt.sh`, all 200, no 403, 429, CAPTCHA, bot page, timeout or redirect; no host blocked. No user agent was changed. No `needs-taylor.md` item.
- coloradojudicial.gov: the Routt County page; the Routt County Combined Court location page; Judges and Staff; Livestream and Virtual Courtrooms (`virtual-courtrooms.html`, the same bytes as `livestream-virtual.html`); Collections & Payments D14 (byte-identical to the Moffat copy); the Chief Judge Orders and Directives listing for Routt (the same nine orders as Moffat's, so no order fetched); the "View Eviction Resources" target (`eviction-resources-list.html`, the statewide Housing Cases page); the Small Claims Handbook (2011 revision; byte-identical to the Moffat copy, its text copied from `moffat/txt/`); Routt Probation and Cases of Interest (read only for a link to the county's or sheriff's site; none); site searches for "Routt eviction", "Routt small claims" and "Routt sheriff" (all "No results found."). HTML text in `txt/`.
- Not fetched (`FAILURES.txt`): the Routt County and Routt County Sheriff's sites (no fetched official page links them; no domain guessed, no web search); the county page's "1A Courtroom Expectations" Word document on judcous.sharepoint.com (not an allowed host). Both for Claude Code to read in Chrome.
- Read from earlier units' copies, not re-fetched: the statewide E-Filing for Non-Attorneys page (`eagle/txt/e-filing-non-attorneys.txt`).

### Findings
- **Filing:** Routt County Combined Court, 1955 Shield Drive, Unit 200, Steamboat Springs 80487; 970-879-5020 (Clerk's Office ext. 7); email filing at routtclerk@judicial.state.co.us with the same self-represented guidelines as Moffat's; Clerk of Court Carmma Parkison. No PO box published.
- **Hours (three statements):** county page "Courthouse Hours" Monday-Friday 8:00 a.m.-5:00 p.m.; location page "Location Hours" 9:00 a.m.-1:00 p.m. and 2:00-4:00 p.m.; Collections page Routt in-person payments 8-5, closed 12-1. The course uses 9-noon and 2-4, inside all three.
- **Payments:** by phone (Opt. #7), in person, by mail (check or money order; no cash), online.
- **County court evictions:** "Plaintiff is to contact the Court for Available Dates/Times for Eviction Hearings before filing. Parties are required to be present for all County Court FED Hearings." District court evictions: "an answer date only".
- **County civil money returns:** "THURSDAY at 2:00 PM", answer date only; after an answer, an order for mediation, a notice of the mediation date, and a pretrial conference about a week after mediation; with no answer, "The attorney may file a motion for default judgment."
- **Judges:** County Court Judge Erin Wilson (Courtroom 1A, 2593 753 1028); Magistrate Jennifer M Wright (Courtroom 2A, 2596 673 6076); District Judges Mary C. Hoak (2598 324 6432) and Billy-George Hertzke (Courtroom 2B, 2599 356 1777); Chief Judge Brittany A. Schneider.
- **Remote:** the virtual page's prior-approval sentence (as in Moffat and Lake).
- **Self-help:** Sherlock appointments at 970-879-5020 ext. 7 (no "FREE" on Routt's page); 14SelfHelp@; Stella Munoz; meeting 2591 679 6541.
- **Small claims:** "All summons return dates are in person in courtroom 1A. All parties are required to appear 30 minutes early to participate in mediation prior to appearing in Court." No day or time named. The handout is the 2011 Small Claims Handbook.
- **District (leads for the 14th JD rows, not drafted):** District Court Settings every Monday 10:00-11:00 a.m. by phone (970-870-2360, bridge 32323; "No notice to the clerk is necessary"; Tuesday after a Monday holiday); "Routt does not currently issue case management orders for district court civil cases (subject to change)"; district court eviction returns are answer dates only.

### Where a practice and a rule above don't mesh (each row quotes both; the rule above controls)
1. `crt-co-routt-eviction-returns` (conditional): getting a hearing date before filing fits 13-40-111(1) only if the summons issues 7 to 14 days before it; "Eviction Hearings" vs 13-40-113(4)(a) and C.R.C.P. 316.5(b) (after an answer, trial 7-10 days later unless an exception applies); "required to be present" vs 13-40-113.5(1)(a) if read as in person only.
2. `crt-co-routt-remote`: the virtual page's prior approval, and "required to be present" read as in person only, vs 13-40-113.5(1)(a) in residential county court evictions (as in Moffat and Lake).
3. `crt-co-routt-sc-returns-mediation` (conditional): the page's pre-trial mediation vs 13-22-311 (abuse bar, five-day objection, no denial for failure to pay the mediator), worded as the VERIFIED Weld and Denver rows; the page's "Digital recordings ... are not available in this district" vs 13-6-410, pointing to `crt-co-14jd-cjo-19-02-audio`.
4. `crt-co-routt-money-returns`: the mediation order measured against 13-22-311 (fits; who pays not published); "The attorney may file a motion for default judgment" read as naming the usual filer, since Rule 355(a) has no attorney-only limit.
5. `crt-co-routt-sc-handout-2011`: the same handbook as Moffat's, measured the same way (venue, the 30-day set-aside, the stricter server sentence); adds that it doesn't mention Routt's pre-trial mediation.
6. `crt-co-routt-clerk-filing`: the three hour statements don't agree with each other (no rule above sets counter hours); C.R.C.P. 305(e) via `crt-co-14jd-cjo-2025-02-filings`, as in Moffat.

### Judgment calls
- The eviction row's course has the landlord call the court for a date before filing, because the county page asks for it as a step in the landlord's own case (not a question to the clerk); the alternative of ignoring it risks a date the court can't hear. Flagged for the checkers.
- Small claims venue stated as 13-6-411.5 words it, with the cautious course and lesson 6, worded from the VERIFIED `crt-co-moffat-sc-tuesday-returns` and `crt-co-lake-sc-not-published`.
- Service is stated as by the sheriff or any adult who isn't a party (C.R.C.P. 304(c)); the Routt sheriff's timing and fees aren't stated, since its pages weren't read.
- No row sends the landlord to the clerk with questions; contacts are given for filing, the pre-filing eviction date the page requires, self-help and disconnections.

### Read for the rows (official 2026 C.R.S. text, annotations cut; C.R.C.P. from `rules/lexis/`, rule text only)
C.R.S. 13-6-102, 403, 405, 406, 407, 410, 411.5, 412; 13-22-311; 13-40-110, 111, 112, 113, 113.5; 13-52-102(2)(b)(I); 24-11-110. C.R.C.P. 303.1, 304, 312, 316, 316.5, 343, 355, 411; 503, 504, 507, 508, 511, 512, 515, 520.

### Contacts (proposed in `routt/CONTACTS-PROPOSED.csv`, not yet appended to `court-contacts-CO.csv`)
4 rows: Routt County Court clerk, self_help, courthouse; Small Claims Division clerk. No sheriff_civil row (sheriff not reached). `check-court-contacts.py CO` passes on a scratch copy with them appended.

### Questions for the checkers
1. `crt-co-routt-eviction-returns`: is the conditional reading of "Eviction Hearings" and "required to be present" right, and is the pre-filing call to the court a fair course under the no-questions-to-the-clerk rule?
2. `crt-co-routt-money-returns`: is reading "The attorney may file" as not limiting a self-represented landlord sound, and is 13-22-311 stated at the right width (court of record via 13-6-102)?
3. `crt-co-routt-sc-returns-mediation`: is the Weld/Denver 13-22-311 wording right for a mediation the page requires 30 minutes before the trial?
4. `crt-co-routt-clerk-filing`: is the course's 9-noon and 2-4 window the right answer to three disagreeing hour statements?

### Leads (not done)
- Read the Routt County Sheriff's civil process pages, fee schedule and forms in Chrome (no official link found), then draft the sheriff service-fee, eviction-service, writ and collection rows and a sheriff_civil contact, as in Moffat.
- Read "1A Courtroom Expectations" (judcous.sharepoint.com) in Chrome.
- 14th JD district rows: Routt's District Court Settings (Mondays 10-11 by phone, no notice to the clerk), its no-case-management-order line, and district court eviction returns as answer dates only aren't in the VERIFIED `crt-co-14jd-*` rows; a targeted addition could add them. The Moffat-side lead (save C.R.C.P. 5 and measure 2025-02's district-court side) still stands.
- Claude Code's review before round 1: builder rerun (0 missing quote pieces; all planted negatives caught); 4 contact rows added by csv module. The sheriff rows wait on reading the Routt County and sheriff sites in Taylor's Chrome (no official page fetched links them); they will be drafted as a second batch and checked in the same rounds if ready, or as their own small unit.
### Routt sheriff rows: drafting (2026-12-05)
Phase 4, unit 25, second batch: the Routt County Sheriff's civil practice, filed under Routt County Court as the earlier units file their sheriffs. 6 rows added to `staging/court-routt.csv`, all NEEDS_REVIEW, last checked 2026-12-05, after the county court's 6 first-batch rows and before the Small Claims Division's 2:
- `crt-co-routt-sheriff-service-fees` (summons-and-service): intake, hours, the information sheet's fee terms, the zone mileage and the civil fee list, measured against 30-1-104, 105.5, 106, 108, 109 and 116;
- `crt-co-routt-sheriff-eviction-service` (summons-and-service): who serves the notice and the summons, timing against 13-40-111 and 112, delivery by appointment or mail, fees in advance, the return;
- `crt-co-routt-sheriff-eviction-info` (summons-and-service; lease row `edu-self-help-eviction-ban-co`): the eviction sheet measured line by line against 13-40 and 38-12-510, with the notice periods and the CARES Act and 38-12-1502 sentences;
- `crt-co-routt-sheriff-writ` (writ-of-restitution): the writ steps, Wednesday scheduling, the landlord's duties at the eviction, pets, and the writ fees against (gg);
- `crt-co-routt-sheriff-landlord-lien` (post-eviction-property; lease row `edu-landlord-lien-co`): the lien sheet measured against 38-20-102 to 116 and 38-12-510, with the federal servicemember lien rule;
- `crt-co-routt-sheriff-collection-fees` (judgment-collection): the fee sheet's collection lines against 30-1-104(1), 13-52-111 and C.R.C.P. 403.

The 8 first-batch rows are unchanged: the builder now hashes them (header plus the 8 rows, in order) and refuses to write unless the SHA-256 matches the committed file's (d287e57b...); it also checks that every new id starts `crt-co-routt-sheriff-`. Every quote was machine-checked against the saved text as before (pieces split on `[...]`, whitespace collapsed, quotes and dashes folded, NFKC, a hyphen at a line break joined; C.R.S. ANNOTATION blocks and Lexis annotations cut): 331 pieces in the 14 rows (192 new), 0 missing. Two quote pieces are split with `[...]` only to step over a page header in the statute text (38-20-102(3)(c) and 13-40-122(1)(b)). 27 new planted negative tests, all caught (58 of 58 in the file): near misses on every new row (Civil Division hours to Friday, a transposed 870-5572, Zone 10 at $92.80, a .70 rate, a $2.00 phone attempt, twenty dollars in 30-1-105.5(1), "number of papers" in (h.5)(II), a server over 16, five days in 13-40-112(3), an "oral agreement" waiver, a "10-day notice" label, two times the rent in 38-12-510(2), "call law enforcement" for the lockout sentence, Tuesday evictions, a $45.50 deputy rate, ninety days in 13-40-115(3), "any animal found", liens "executed by" the sheriff, attorney fees in the lien, ten days in 38-20-116(2), one hundred dollars in 38-20-109(1), ninety days in 38-20-107(1), a $25 garnishee summons, a $100 cap in (z), sixty days in 13-52-111), and two pieces present only in annotations (title 30's "upon a single journey is entitled to receive" under 30-1-104; title 38's "Subsection (3)(a) applies to hotels," under 38-20-102), each confirmed present in the raw file first. The builder checks that every id a row names exists, that no id is already merged, that only the two Routt courts are used, and that every notes field ends with "Drafted 2026-12-05; no independent check yet." exactly once; `check-court-research.py CO` passes (151 courts, 678 rule rows). Tools: `~/court-corpus-build/CO/tools/build-routt-staging.py` (with `--negative-test`) and `routt-rows.py` (the sheriff section at the end; statute and rule constants reused from the first batch, the rest read for these rows).

### Fetch record (`~/court-corpus-build/CO/courts/routt/`, URL, UTC time and SHA-256 in `SOURCES.txt`)
- No court page links the county's or the sheriff's site (first batch, `FAILURES.txt`). Claude Code found co.routt.co.us from a web-search lead and confirmed it in Taylor's Chrome as the official site ("Routt County, CO - Official Website"); no domain was guessed.
- 6 fetches with `tools/fetch-routt.sh`, all 200, no 403, 429, CAPTCHA, bot page or redirect; no user agent changed: the Sheriff page (`/204/Sheriff`, `county-sheriff.html`), Civil Process Forms and Information (`/384/Civil-Process-Division`, `sheriff-civil.html`), and the four PDFs it links: `sheriff-fees.pdf` (DocumentCenter/View/15349, "2010-048 CIVIL FEES", 5 pages, first page marked rev 01-2026), `sheriff-info-sheet.pdf` (15351, Civil Process Information Sheet, rev 2024), `sheriff-landlord-lien.pdf` (15350, Information on Landlord Liens, rev 2025), `sheriff-eviction-process.pdf` (15295, Information on Evictions and Writs of Restitution, 4 pages, rev 2025). PDF text in `txt/`; nothing fetched while drafting.
- Not read: the page's "Zone Based Mileage Map" (experience.arcgis.com, an interactive app). No row relies on it; where a zone matters, the rows give the range ($2.90 to $92.08) and the sheet's own direction to ask the Civil Division for an address's zone. Also not saved: Resolution No. 2010-048 itself (no link found), and DocumentCenter/View/17448 (linked from both pages outside the civil list; not fetched).
- Read from earlier units' copies: 15 U.S.C. 9058 and 50 U.S.C. 3958 (`CO/federal/`), 2023 CO 24 (`CO/opinions/`). No `needs-taylor.md` item.

### Findings
- **Office:** 2027 Shield Drive, Suite #1, Steamboat Springs 80487; main line (970) 879-1090; Civil Division (970) 870-5527 (the Sheriff page adds 870-5508); fax 970-870-5525 (information sheet). No civil email. Sheriff Doug Scherar.
- **Intake:** the civil page says papers are accepted "by appointment at our office or through the mail"; the Sheriff page says "in person at our office or through the mail", both with a call to make an appointment. Hours: 8-5 Monday-Thursday and 8-noon Friday (civil page) vs 9-5 and 9-noon (Sheriff page). Prepayment of fees and mileage required; payment methods and payee not published.
- **Information sheet:** minimum fee "the cost of the service plus mileage for at least one trip", charged "for each attempted service, actual service, mileage, and other necessary processing functions"; asks for a "deadline for service".
- **Fee sheet:** zones 1-10, 4 to 127 miles round trip, $2.90 to $92.08 civil, at .725 a mile; summons/complaint $35*, petition/notice/order $35, subpoena $60, garnishment $20, unserved return $20, phone attempt $1, requested notary $5; the 30-1-105.5 note (highest fee and $10 each, single zone mileage for the first); pages 2-5 restate the 2010 resolution's list, paragraph by paragraph close to 30-1-104(1), each at its limit, with the (gg) writ line at "$200.00 Actual expenses".
- **Eviction sheet:** self-help ban (and a locked-out tenant's "reasonable and necessary force"); a "written demand for the tenant to vacate"; summons from county or district court; the court "will request a copy of your notice"; service by the Civil Section or a disinterested adult over 18; "Rule 4" personal service for money; posting "If no money judgment is sought" (cited "38-40-112"); 7 days (cited 13-40-113); writ 48 hours and 10 days; "Only sheriff's deputies"; bring the writ, order and prepayment; evictions "only scheduled on Wednesdays", "a waiting period of several weeks"; landlord hires movers, is present, one hour of removal where possible, extra hourly fees past two hours of deputy time; storage and liens; animal control and the landlord's posted notice; dangerous property impounded. Fees: notice to quit "(3-day notice)" $35, summons $35/10 per tenant, notice of writ $35, writ $60, each plus mileage; deputy $40.50 an hour plus mileage; report and return $60; "usually does not exceed $200". Mobile home park passages (out of scope).
- **Lien sheet:** "Landlord liens are not executed by the Sheriff’s Office. The landlord may take, store, and sell the property in accordance with" 38-20-102, 107-109, 111-116.

### Where a practice and a rule above don't mesh (each row quotes both; the rule above controls)
1. `crt-co-routt-sheriff-service-fees`: "for each attempted service" doesn't fit 30-1-104 as a service fee per attempt, or (h.5)(II) as zone mileage again within one operational period (either reading); the $1 phone attempt and $5 notary fit only inside the paper's actual-expense limit (conditional; beyond that, for the courts); zone figures fit (h.5)(II) only if a commissioners' resolution sets them (the sheet names Resolution 2010-048, but its 2026 figures are worked from .725 a mile). Fits: $35, $60, $20 unserved, prepayment (30-1-116), the 105.5 note and "$35/10 per tenant" under either reading.
2. `crt-co-routt-sheriff-eviction-info`: the "3-day notice" label vs the periods set by law (ten days residential; five exempt; three nonresidential, employer-provided or substantial violation; CARES 30 days; 38-12-1502 with the cautious 30-day course; for-cause and no-fault ninety days), worded as the VERIFIED Teller, Lake and Moffat rows; "a written demand for the tenant to vacate", so far as read as vacate only, vs 13-40-104(1)(d)-(e)'s alternatives (conditional); posting without the next-business-day mailing and the victim-survivor bar (13-40-112(1)-(2)). Not conflicts: the self-help sentence fits 38-12-510(1) with its exceptions; the "reasonable and necessary force" sentence is in no statute read (for the courts); "Rule 4" read as C.R.C.P. 304 in county court; "(38-40-112)" read as 13-40-112; the notice copy fits JDF 101's Attachment 2.
3. `crt-co-routt-sheriff-writ`: the 10-day wait leaves out the 30-day cases; Wednesday-only scheduling and "several weeks" fit only inside the writ's 49 days (13-40-115(3)); the listed charges ($35 + $60 + deputy time + $60) come to $236 with two hours of deputy time, over $200 if (gg)'s limit is for service and execution together (conditional; fits if it is for each); mileage on the notice of writ, the writ and the deputy time fits (gg) only if charged once for the service and once for the execution (flat zone fee as actual transportation: for the courts); the animal steps leave out pets given to a present tenant and the landlord's access and contact duties (122(2.5)).
4. `crt-co-routt-sheriff-collection-fees`: the personal property commission line's extra "over five hundred dollars ($500.00) five percent" isn't in (y); (y)'s six and seven percent control. The attachment line's ".50 mile" fits only as far as it is (h.5) mileage.
5. `crt-co-routt-sheriff-landlord-lien`: no conflict; "take, store, and sell ... in accordance with" the sections fits only within their limits, stated in full (who has the lien, exempt items, no attorney fees, no interference, no lockout under 38-12-510, judgment or abandonment before sale, the sale steps, the $90 keeping cap, 107(2)'s penalty, 50 U.S.C. 3958 for a servicemember).
6. Hours and intake wording disagree between the two county pages (no rule above; the course uses the shared 9-5 / 9-noon hours and an appointment by phone, or mail).

### Judgment calls
- The house-or-apartment reach of 38-20-102(3)(a) is stated as for the courts with the cautious course, as the VERIFIED `edu-landlord-lien-co` states it; a 38-20-102 case annotation bears on it (leads only, not relied on).
- 38-20-107(1)'s sixty days is read as running from when the charges fall due, as `edu-landlord-lien-co` reads it.
- "Notice of Writ" is read as the office's notice to the tenant before the eviction; whether it and the report and return fall under (gg) is assumed for the $236 arithmetic and stated as conditional.
- The fee sheet's "879-5503" is noted as a likely misprint (the letterhead and information sheet say 870-5503); the course uses 870-5527.
- Calling (970) 870-5527 is the office's own stated intake (and how it gives an address's zone); mail is the alternative. No row sends the landlord to the clerk or asks the landlord to research the court; the lien row keeps the sheet's attorney advice only.
- Mobile home park passages aren't measured (park lot rentals are out of scope), noted in the rows.

### Read for the rows (official 2026 C.R.S. text, annotations cut; C.R.C.P. from `rules/lexis/`, rule text only)
C.R.S. 13-40-104, 106, 107.5(4), 108, 110(3.5), 111, 112, 115, 122 (whole); 13-52-111; 30-1-104 (whole), 105.5, 106, 108, 109, 116; 38-12-510 (whole), 511, 1303(1), (3), 1502; 38-20-101, 102, 107, 108, 109, 111, 112, 113, 114, 115, 116. C.R.C.P. 304, 355, 403 (sections 1(d), 2(d)), 515. 15 U.S.C. 9058(c); 50 U.S.C. 3958(a)(1); 2023 CO 24 ¶ 17. Not read: C.R.C.P. 4; title 18 article 1 part 7; 35-80-102(10); 13-32-104; 30-11-107(1)(t); Resolution 2010-048.

### Contacts (proposed in `routt/CONTACTS-PROPOSED-SHERIFF.csv`, not yet appended to `court-contacts-CO.csv`)
1 row: Routt County Court sheriff_civil (970-870-5527 ; 970-870-5508 ; 970-879-1090; no email published, stated in notes; both hour statements). `check-court-contacts.py CO` passes on a scratch copy with it appended (214 rows, 77 courts). At merge, the Routt clerk row's note "The Routt County Sheriff's civil process pages weren't reached in this unit; no sheriff_civil row yet." needs updating.

### Questions for the checkers
1. `crt-co-routt-sheriff-service-fees`: is "for each attempted service" measured at the right width (no per-attempt service fee; zone mileage per attempt only across operational periods), and are the phone-attempt and notary lines rightly conditional?
2. `crt-co-routt-sheriff-writ`: is the $236 conditional under (gg)'s two readings stated right, given that the sheet doesn't say whether the notice of writ and the report and return are part of the service or the execution?
3. `crt-co-routt-sheriff-eviction-info`: is the "3-day notice" measurement at the right width, and is the "written demand for the tenant to vacate" conflict rightly conditional?
4. `crt-co-routt-sheriff-landlord-lien`: is every limit in 38-20-102 to 116 stated no wider or narrower than the text (venue, the sixty days, 108's complaint and summons, 109's notice and sale, 116's notice)?
5. `crt-co-routt-sheriff-collection-fees`: is the (y) reading of the sheet's extra five-percent clause right?

### Leads (not done)
- `edu-abandoned-property-co` (lease library, VERIFIED) states the 38-20-116(2) notice as "registered or certified mail, return receipt requested" without "signed by the addressee only"; `edu-landlord-lien-co` has it. The VERIFIED `crt-co-pueblo-sheriff-faq-liens` also leaves it out. A targeted fix could add the words.
- Resolution No. 2010-048 and the zone map could settle whether the 2026 zone figures are the commissioners'; neither is a plain official page.

### Routt: round 1 applied (2026-12-05)
`check-routt-2026-12-05-r1.md`: 14 rows, 7 OK, 7 MINOR, 0 serious. All 18 staging edits and the 1 contact edit are applied.
- **Eviction info row:** the "3-day" label is now sized properly. The row adds the CARES Act, the 38-12-1502 question, and 13-40-107(2)(d)'s three days for week-to-week and at-will tenancies. The 38-12-510(1) summary keeps its two conditions, and the notes record 18-1-704 to 706.
- **Landlord lien row:** adds
  - 107(1)'s installment sentence and its fourth venue,
  - the 30-day wait before filing,
  - the 50 U.S.C. 3958 court order for a servicemember tenant (3958(c) makes acting without it a misdemeanor),
  - 116(2)'s adjoining-county newspaper,
  - the $90 cap out of the sale proceeds.
- **Writ row:** the $236 total is now conditional on whether the notice of writ and the report and return count under (gg). The $60 return matches (ee).
- **Eviction service row:** picks the return date from the dates the court gives.
- **Fee row:** the landlord asks about payment on the zone call.
- **Two county rows:** their notes now point to the sheriff rows.
- **Contacts:** the Routt courthouse contact no longer says there is no sheriff row.
### Summit: drafting (2026-12-05)
Phase 4, unit 26 (busiest first): Summit County Court (the Summit County Justice Center in Breckenridge) and its Small Claims Division, 5th Judicial District. No district rows: the `crt-co-5jd-*` rows are VERIFIED from the Eagle unit, and Summit's order listing has the same nine orders as Eagle's and Lake's. 11 rows in `staging/court-summit.csv`, all NEEDS_REVIEW, last checked 2026-12-05:
- court layer, Summit County Court: 10 (clerk filing, returns, remote, self-help, mediation not published; five of them the Summit County Sheriff's practice, filed under the court it serves, as in the earlier units: service fees, eviction service, writ, collection fees, and the outdated Tenant-Landlord Facts);
- court layer, its Small Claims Division: 1 (`crt-co-summit-sc-not-published`).

Every quote was machine-checked against the saved text (each piece split on `[...]`, whitespace collapsed, curly quotes and dashes folded, Unicode compatibility folding, a hyphen at a line break joined), with case annotations cut out first (Lexis rule files after their "Annotations" heading; C.R.S. ANNOTATION blocks to the next section heading): 294 pieces, 0 missing. 33 planted negative tests were all caught: near misses on every row (for example a transposed fax number, the second and fourth Thursday, Apple Pay at the window, 1:30 p.m. returns, Judge Causey for Gregory's recusals, five days in 13-40-111, a transposed Courtroom G code, virtual appearance "without" approval, a transposed self-help meeting number, two weeks for interpreters, "is a defense" in 13-40-110, a $5.00 mailing charge, a 2.5% card fee, two weeks for service, $12.61 for Hoosier Pass, a 4-mile Breckenridge round trip, $0.70 a mile, "over the age of 18" for the notice, "older than eighteen" in 13-40-108, "English or Spanish" in 13-40-106, 5 days before execution, "all pets", "three hundred dollars" in (gg), $50 an extra hour in the resolution, a $25 garnishment, "sixty days" in 13-52-111, "the 4th day" and 21 days for six months in the Tenant-Landlord Facts, the plaintiff's property in 13-6-411.5(2), ten days in Rule 504(a)), and three pieces present only in annotations (title 13's "An actual appearance always cures a", the Rule 304 comment on 304(g), title 30's "This section is penal and must be"), each confirmed present in the raw file first. The builder checks that every id a row names exists, that no id is already merged, and that every notes field ends with "Drafted 2026-12-05; no independent check yet." exactly once; `check-court-research.py CO` passes. Tools: `~/court-corpus-build/CO/tools/build-summit-staging.py` (with `--negative-test`) and `summit-rows.py` (statute and rule constants copied from `moffat-rows.py`; the 5th JD order constants from `lake-rows.py`; the rest read for this unit).

### Saved (`~/court-corpus-build/CO/courts/summit/`, URL, UTC time and SHA-256 in `SOURCES.txt`)
- 24 requests through `tools/fetch-summit.sh`, one at a time, 2026-12-05 07:16-07:28 UTC; every one answered 200, with no bot page, block, CAPTCHA or redirect (`FAILURES.txt`: nothing failed).
- coloradojudicial.gov (9): `summit-county.html`, `media-14317.docx` (the county page's "Summit County Resource Page", a Word file; text by `tools/docx2txt.py` in `txt/media-14317.txt`), `location-summit.html`, `judges-staff.html`, `virtual-courtrooms.html`, `collections-summit.html`, `cjo-list-p0.html` (the same nine orders and media links as Eagle's; no order fetched again), `search-summit-eviction.html` and `search-summit-small-claims.html` (both "No results found.").
- summitcountyco.gov (1): `summitcounty-home.html` (linked from the resource list; it links the sheriff's site).
- summitsheriffcolorado.gov (14): `sheriff-home.html`, `sheriff-civil.html` (Civil Section), `sheriff-civil-request.html`, `sheriff-service-of-process.html`, `sheriff-fees.html`, `sheriff-evictions.html`, `sheriff-sales.html`, and the PDFs they link: `sheriff-fees-2026.pdf`, `sheriff-info-sheet.pdf`, `sheriff-eviction-process.pdf`, `sheriff-writ-requirements.pdf`, `sheriff-tenant-landlord-facts.pdf`, `sheriff-sale-instructions.pdf` (from the Sheriff's Sales page) and `bocc-reso-2010-69.pdf` (from the Fees page). Born-digital PDFs through `pdftotext -layout` into `txt/`.
- The resolution is a 6-page Xerox scan with an Acrobat Paper Capture text layer that has OCR errors; it was OCR'd with tesseract at 300 dpi into `ocr/bocc-reso-2010-69/` (page images and text) and `ocr/bocc-reso-2010-69.ocr.txt`; the passages the rows quote were checked line by line against the page images and saved as `txt/bocc-reso-2010-69-transcript.txt` (the handwritten "69" in the blank on pages 1 and 3 is given as printed text).
- Not fetched: the sheriff's online civil service request form (rja.revize.com, a third-party host), the Spanish copies, the records request PDF (media/6916), the civil standbys page and the Sheriff's Sale Fees Computation Worksheet (no saved link found). Orders 2026-13, 2026-14, 2024-6 and the March 7, 2022 order are the Eagle unit's saved copies.

### Findings
- **Filing:** Summit County Justice Center, 501 N. Park Avenue (physical), P.O. Box 269 (mailing), Breckenridge 80424; 970-453-2272; fax 970-423-2150; 5thJDclerks@judicial.state.co.us (the location's email; no page names email or fax for filing pleadings; self-represented parties may email or fax 970-453-1134 a transcript request). Monday-Friday 8-5; the Clerk's Office is closed 4-5 p.m. on the first and third Thursday (staff meeting). Clerk of Court Heidi Hershberger ((970) 547-2613, also ADA coordinator).
- **Payments:** window Monday-Friday 8-noon and 1-5 (check, cash, money order, Visa, MC, Discover); by phone 970-453-2272; by mail check or money order only; online for existing cases ("**Auto-payments are not available"); Collection Investigator 970-547-2612.
- **Returns:** "CIVIL RETURNS: Any day of the week at 4:00 p.m." Read with the location hours as any weekday; whether returns are held at 4:00 on the first and third Thursday isn't published, and the course avoids those days.
- **Judges:** County Court Judge Robert Gregory (Division G, (970) 547-2610); the Magistrate heading is empty; District Judges Reed W. Owens and Karen A. Romeo; Chief Judge Paul R. Dunkelman. 2026-13: Gregory's recusals go to Judge Cynthia Jones (Clear Creek).
- **Remote:** the virtual page's prior-approval sentence (as in Lake and Moffat); Courtroom G code 2663 342 8057, phone 720-650-7664; Spanish interpretation line (970) 547-2670 + 72711 + # + #. Unlike Lake, no county-page motion requirement.
- **Self-help:** the SRLC (970-328-7036, 05selfhelp@, Friday 11-1 Webex 2661 236 7715, password SRLC); Claudia Gallardo. The resource list: Colorado Legal Services, CBA lawyer search, "The Workforce Rental Assistance (by FIRC)", the Summit Combined Housing Authority, interpreters at (970) 328-8563 a week ahead.
- **Mediation:** only the statewide Find a Mediator link; no order.
- **Eviction resources:** no eviction page (the search found nothing); the resource list's housing items are folded into the self-help row; the sheriff's three brochures are the county's eviction guidance and are measured in the sheriff rows.
- **Small claims:** nothing published.
- **The sheriff:** Civil Section, 501 N. Park Ave (P.O. Box 210), 970-423-8907, CivilInfo@SummitCountyCO.gov, Monday-Friday 8:00-4:30; papers once filed, by mail, hand or (with approval) electronically ($0.25 a page); $3.00 for mailing returns without a stamped envelope; prepayment of the fee and one mileage attempt; no cash; card fee $0.75 + 2.25%; invoice or refund within 30 days; fees still due if service fails; the return is sent once fees are paid and the requester files it; service generally within one week. Fees (effective July 20, 2026 on the page; July 21 on the PDF; "approved ... under County Resolution No. 2010-69"): summons, interrogatories, citations, petitions $35; subpoena $60; attachment, replevin, execution $75; garnishment $20; writ of restitution $60 service only and $200 when the deputy assists in removal; non est $20; sale $200 in advance; zone mileage by ZIP code at $0.76 a mile (Breckenridge $1.52 to Heeney $60.80). Each 2026 zone figure is exactly the resolution's 2010 round-trip mileage times $0.76. The brochures add $35 + mileage for a notice and for a summons "(each defendant)", $200 execution up to 2 hours, $40 an hour beyond.
- **Resolution 2010-69** (adopted and effective September 28, 2010): recites HB 10-1057 authorizing a zone structure "set by resolution"; Exhibit A's (h.5) is "Mileage rate authorized for County officials and employees"; its zone table is "Mileage Based on IRS reimbursement rate 4X4 vehicle", "subject to change as the rate increases"; (gg) "For service of any writ of restitution ... $200.00 ... (Maximum)", and $40 an hour beyond two hours of execution.

### Where a practice and a rule above don't mesh (each row quotes both; the rule above controls)
1. `crt-co-summit-sheriff-service-fees`: the Civil Section page's mileage "for each attempt" vs. (h.5)(II) (one zone fee regardless of attempts within an operational period; the office's own Fees page says the same); (h.5)(II)'s two readings given. "if service is unsuccessful, fees for the service and mileage are still due" vs. (b.5)'s $20 for a summons not served (the Fees page's own Non Est $20 fits). Conditional: whether 2026 figures recomputed at $0.76 are fees "set by resolution" (the resolution's table is in miles at an IRS rate "subject to change"); whether the printing, mailing and card fees are actual expenses or a "greater sum"; whether interrogatories, citations and petitions are "other writ of process". 30-1-105.5(1) yields to (2) in a zone county; the Fees page states both and doesn't say whether its two $10 charges are one.
2. `crt-co-summit-sheriff-eviction-service`: the brochure's notice contents vs. 13-40-106(1)-(4) (it omits the specific description, the premises, the SSI/SSDI/Colorado Works mediation statement, the language rule and the victim-survivor repayment statement, though it points to 106); posting "If no one is present" vs. 13-40-108(1)'s attempts on two separate days (and the victim-survivor steps); "10 days" vs. the CARES/1502 sentences (worded exactly as the Teller overview, with the cautious 30-day course); the summons "served no less than 7 days nor more than 14 days from the date the Summons was issued" vs. 13-40-111(1) and 112(3) (the window is for the return; service is at least 7 days before it); the blank answer alone vs. 304(b)(2)'s list; "attorney’s fees" vs. 13-40-123; "$35 + mileage (each defendant)" vs. 30-1-105.5(2) for co-tenants served at the same time and place. Fits: mailing "no later than the day following the day the Complaint was filed" (stricter than the next business day), 304(c) servers, 7 days before the court date, posting gives possession only.
3. `crt-co-summit-sheriff-writ`: "at least 10 days" vs. 13-40-122(1)(a)-(b), (a.5) (the 30-day cases); "civil liability may attach" to a landlord who stores vs. 122(2)-(3) (immunity; no bailment); "most pets" vs. 122(2.5) (every pet animal found while the tenant is away goes to animal control; none left unattended). Conditional: $60 + $200 = $260 vs. (gg)'s two readings (together or each), and vs. the resolution's own "(Maximum)" $200 if read as one limit for the writ; mileage once per location per service or execution. Fits: "No one else but the Sheriff" (122(1)(c), 30-1-104(1.5)), daylight, prepayment, refund on timely notice, $40 an hour beyond two hours as actual expenses with an accounting.
4. `crt-co-summit-sheriff-collection-fees`: none on the figures ($20 garnishment fits (g); $75 fits (f), (j), (k) as actual expenses; $35 interrogatories fits (a.5)); the $200 sale advance fits only as an advance, any unused part a greater sum (as the VERIFIED Teller row). 13-52-111 (an execution binds only once delivered to the sheriff) vs. a garnishment writ any non-party adult may serve (C.R.C.P. 403 to 304).
5. `crt-co-summit-sheriff-guides-outdated` (Tenant-Landlord Facts): "on the 11th day" vs. CARES/1502 and pre-filing mediation; "Contact the Summit Combined Courts for the filing fee" for a tenant's answer vs. 13-32-101(1)(c)(V) and 13-40-113.5(1)(c)(II); "48 hours to vacate" after a default vs. 13-40-111(1), C.R.C.P. 355(b) and 13-40-122(1)(a)-(b); "Even if the tenant remedies the situation, the landlord may still proceed" vs. 13-40-104(1)(e) (only (e.5) repeats and 107.5 substantial violations end without a cure); "NO REASON" at lease end vs. 38-12-1303(1), (2)(c); deposit suits "in the county where the landlord or his/her agent has offices" and "both sides appear without attorneys" vs. 13-6-411.5(1)-(2), 13-6-407(2)(b) and C.R.C.P. 520(b). Fits: 7 to 14 days, trial in "approximately 7 days", the 107 periods (for the premises 107 names).
6. `crt-co-summit-remote`: the virtual page's prior approval and the 2022 order's discretion vs. 13-40-113.5(1)(a) in residential county court evictions (as in Lake and Moffat).

### Judgment calls
- "CIVIL RETURNS: Any day of the week at 4:00 p.m." is read as any weekday the court is open; the course avoids the first and third Thursday, when the Clerk's Office closes at 4:00.
- The resolution is the only commissioners' resolution read; no later one resetting the zone figures was found. The row states that each 2026 figure is the 2010 mileage times $0.76 and leaves to the courts whether recomputed figures are fees "set by resolution".
- The Fees page's two $10 sentences (30-1-105.5(1) and (2)) may be one charge or two; the course pays $10 once for each additional paper served with the first.
- The resolution's (gg) line says "service" only; the row measures the $260 against it conditionally ("if read as one limit for the writ").
- The writ brochure's 48-hour reclaim period, hazardous-items rule, crew size and cancellation for insufficient resources are the office's practice (no statute read sets them); stated, not measured, except where 122 speaks.
- Livestock: whether a livestock animal is a "pet animal" (35-80-102(10)) wasn't read; not stated.
- The Tenant-Landlord Facts' lease, lien, lockout, rent-hike, entry, mobile home, deposit and move-in sections are lease-library topics; not measured.
- Small claims venue stated as 13-6-411.5 words it, with the cautious course and lesson 6, worded from the VERIFIED `crt-co-lake-sc-not-published` and `crt-co-moffat-sc-tuesday-returns`.
- No row sends the landlord to the clerk with questions or asks them to research the court; contacts are given for filing, self-help and the sheriff.

### Read for the rows (official 2026 C.R.S. text, annotations cut; C.R.C.P. from `rules/lexis/`, rule text only)
C.R.S. 13-6-403, 407, 410, 411.5; 13-32-101(1)(c)(V); 13-40-104(1)(c)-(e.5), 106, 107, 107.5(4), 108, 110, 111, 112, 113, 113.5, 115, 122 (whole), 123; 13-52-111; 30-1-104 (whole), 105.5, 106, 108, 109, 116; 38-12-1303(1)-(2), 38-12-1502. C.R.C.P. 304, 312, 343, 355, 403; 504, 507, 511, 515, 520. 15 U.S.C. 9058(c); 2023 CO 24 ¶ 17. 5th JD orders 2026-13, 2026-14, 2024-6 and the March 7, 2022 order (Eagle unit copies).

### Contacts (proposed in `summit/CONTACTS-PROPOSED.csv`, not yet appended to `court-contacts-CO.csv`)
6 rows: Summit County Court clerk, self_help, courthouse, sheriff_civil; Small Claims Division clerk; and a 5th JD district court courthouse row for the Summit County Justice Center (Courtrooms O and R). `check-court-contacts.py CO` passes on a scratch copy with them appended.

### Questions for the checkers
1. `crt-co-summit-sheriff-service-fees`: is the (h.5)(II) measurement of the 2026 zone figures (2010 resolution miles times $0.76) stated at the right width, and is the 30-1-105.5 sentence right?
2. `crt-co-summit-sheriff-writ`: is the conditional measurement against the resolution's "(Maximum)" $200 sound, and is the 122(3) reading of the storage warning right?
3. `crt-co-summit-sheriff-eviction-service`: is "the 7-to-14-day window is for the return date, not for service" right, and is the 13-40-106 list complete?
4. `crt-co-summit-sheriff-guides-outdated`: is the cure statement under 13-40-104(1)(e) stated at the right width (first violation vs. (e.5) and 107.5)?
5. `crt-co-summit-returns`: is reading "Any day of the week" as any weekday the court is open sound?

### Lead for VERIFIED rows
- `crt-co-5jd-which-orders-govern`: its 2026-13 description could name Summit's reassignment (Judge Gregory's recusals to Judge Cynthia Jones), if it doesn't already.
- The Eagle, Lake and Moffat contacts rows say the Summit courthouse is a later unit; once the proposed contacts are merged, the 5th JD district rows' notes could point to the new Summit courthouse row.

### Routt: round 2 applied (2026-12-05)
`check-routt-2026-12-05-r2.md`: 14 rows, 10 OK, 3 MINOR, 1 SERIOUS. All 11 edits are applied.
- **Serious, `crt-co-routt-sheriff-landlord-lien`:** the course told every landlord to foreclose or use the abandoned-property route. But the row itself says that whether the lien reaches a whole house let to one household is for the courts. The course now opens: for a whole house, assume the lien may not reach it, don't hold, sell or dispose of property under it, and sue for what's owed. That matches `edu-landlord-lien-co`.
  - The lien row also now quotes the 107(1) installment sentence and states 3958(c), and its notes no longer contradict round 1's venue fix.
- **Minor:**
  - eviction info: 13-40-107 is quoted and listed;
  - writ: (ee) is quoted and cited;
  - collection: (l)'s $12-a-day rate is quoted.
- **Lesson:** round 1 added rule text without its quote, three times. A check-round fix needs its quote and citation in the same edit.

### Routt: round 3, rule 80 reads, merge (2026-12-05)
`check-routt-2026-12-05-r3.md`: 12 OK, 2 MINOR, 0 serious. Both fixes are applied:
- the lien course now includes 116(2)'s one-year record and the newspaper notice for unclaimed mail;
- the writ's item (4) now uses the statute's "any lien rights the landlord has".

Rule 80 reads: Claude Code read both changes against 38-20-116(2) and 13-40-122(4). Spot-check of five rules, all matching:
- 13-40-115(3)'s forty-nine days;
- 13-40-112's posting and next-business-day mailing;
- 38-20-107(1)'s thirty and sixty days;
- 30-1-104(1)(y)'s six and seven percent;
- (gg)'s $200 and two hours.

All 14 rows are VERIFIED and merged into court-rules-CO.csv (12 Routt County Court, 2 Small Claims Division; 678 rows now). The staging file is removed. Both courts are RESEARCHED in courts-CO.csv.

Lead for a targeted fix: seven VERIFIED rows discuss the landlord lien without the whole-house caution:
- crt-co-pueblo-sheriff-faq-liens
- crt-co-writ-property-immunity
- crt-co-larimer-sheriff-removed-property
- crt-co-douglas-sheriff-removed-property
- crt-co-pueblo-sheriff-writ-execution
- crt-co-mesa-sheriff-property-pets
- crt-co-broomfield-bpd-property-pets

Next unit: 27 Chaffee. Summit (26) is in its check rounds.

### Summit: round 1 applied (2026-12-05)
`check-summit-2026-12-05-r1.md`: 11 rows checked, 6 OK, 5 MINOR, 0 serious. All 10 staging edits and 2 contact edits are applied.

What changed:
- **Returns:** the row now points to the sheriff's service timing.
- **Service fees:** payment for papers sent by email is arranged with the civil technician. A co-tenant served at another time is covered under both readings of (h.5)(II).
- **Eviction service:** the course sets the latest return date, says another adult is the surer server from the start, and uses an alias summons if service fails. This is the same fix as Moffat's round 1.
- **Outdated guides:** "the 11th day" now carries the weekend and holiday count (2-4-108(2), C.R.C.P. 306(a)(1)), as the Eagle row does. The row also keeps 104(1)(e)'s "material" and its 3- and 5-day periods, and the "without attorneys" sentence is split.
- **Small claims:** the $20 is stated only as the statute's limit.
- **Contacts:** the returns wording now reads "Any day of the week", taken as any weekday the court is open.

Lead for a later fix: the Eagle-unit 5th JD contacts (lines 190 and 192) still call Summit a later unit.

### Summit: round 2 applied (2026-12-05)
Report: `check-summit-2026-12-05-r2.md`. 11 rows: 8 OK, 3 MINOR, 0 serious. All 10 staging edits and the 1 contact edit are applied.

Three round 1 fixes had again added rule text without its quote or citation:
- **Guides row:** added the 2-4-108(2) and C.R.C.P. 306(a)(1) quotes and citations, 104(1)(e)'s "material", and the end of 13-6-407(2)(b).
- **Eviction service row:** added the (h.5)(II) passage. The co-tenant sentence now covers only a co-tenant in the same zone; one in another zone owes that zone's fee.
- **Small claims row:** added the (b.5) limit and the Civil Section page's quotes and citations.

**Sheriff contact:** online and email requests are paid as the civil technician arranges.

**Lesson for later rounds:** the round prompts now say outright that a fix adding rule text adds its quote and citation. Round 3 is next.

### Chaffee: drafting (2026-12-05)
Phase 4, unit 27 (busiest first): Chaffee County Court (the Chaffee Combined Court in Salida) and its Small Claims Division, 11th Judicial District. No district rows: the `crt-co-11jd-*` rows are VERIFIED from the Fremont unit, and Chaffee's order listing is Fremont's plus two directives (20-03, 10-02). No sheriff rows: no official page fetched links Chaffee County's site or the Chaffee County Sheriff's, so none was requested or searched for. 7 rows in `staging/court-chaffee.csv`, all NEEDS_REVIEW, last checked 2026-12-05:
- court layer, Chaffee County Court: 6 (clerk filing, returns, remote, self-help, mediation not published, courthouse security);
- court layer, its Small Claims Division: 1 (`crt-co-chaffee-sc-not-published`).

Every quote was machine-checked against the saved text (each piece split on `[...]`, whitespace collapsed, curly quotes and dashes folded, Unicode compatibility folding, a hyphen at a line break joined), with case annotations cut out first (Lexis rule files after their "Annotations" heading; C.R.S. ANNOTATION blocks to the next section heading): 127 pieces, 0 missing, none matched only without spaces. 29 planted negative tests were all caught: near misses on every row (a transposed location fax, 8:00 a.m. opening, a November 26 closure, Apple Pay at the Chaffee window, "8th amended" in 22-02, e-filing for unrepresented parties in 07-03, 9:00 a.m. returns, a transposed judge's phone, a Custer judge in 16-04, "Columbus day" in 24-11-101, "forward" for both directions in Rule 306(a), "a different time and place" in 24-11-110, a transposed Courtroom 1 code, virtual appearance "without" approval, in-person F.E.D. in 20-03, a transposed coordinator extension, every Friday in the CLS memo, a transposed CLS number, 30-minute Ask an Attorney sessions, "is a defense" in 13-40-110, clerk's office visitors "shall be searched" in 02-02, an April 29, 2024 amendment of 18-05, a class 2 misdemeanor in 18-12-105.3(3), concealed carry "in any location" in (2)(e), the plaintiff's property in 13-6-411.5(2), ten days in Rule 504(a), five days for the clerk's certified mail in 504(c)(1)), and two pieces present only in annotations (title 13's "An actual appearance always cures a", the Rule 304 comment on 304(g)), each confirmed present in the raw file first. The builder checks that every id a row names exists, that no id is already merged, that only the two Chaffee courts are used, and that every notes field ends with "Drafted 2026-12-05; no independent check yet." exactly once; `check-court-research.py CO` passes (151 courts, 696 rule rows). Tools: `~/court-corpus-build/CO/tools/build-chaffee-staging.py` (with `--negative-test`) and `chaffee-rows.py` (statute and rule constants copied from `summit-rows.py` lines 8-195, the rest read for this unit).

### Saved (`~/court-corpus-build/CO/courts/chaffee/`, URL, UTC time and SHA-256 in `SOURCES.txt`)
- 25 requests through `tools/fetch-chaffee.sh`, one at a time, 2026-12-05 07:59:31-08:05:03 UTC, all to www.coloradojudicial.gov; every one answered 200, with no bot page, block, CAPTCHA or redirect (`FAILURES.txt`: nothing failed; a one-line summary is appended). Text in `chaffee/txt/` (`pdftotext -layout`; HTML through `tools/h2t.py`).
- Pages (10): `chaffee-county.html` (topic 16), `location-chaffee.html`, `judges-staff.html`, `virtual-courtrooms.html`, `self-help.html`, `collections-d11.html` (the same district page the Fremont unit saved; today's copy differs only in a banner), `probation-chaffee.html` and `cases-interest.html` (both read only for a link to the county or sheriff; neither has one, and Cases of Interest is empty), `search-chaffee-eviction.html` and `search-chaffee-small-claims.html` (both "No results found.").
- The Chief Judge Orders and Directives listing for Chaffee, all 8 pages (`cjo-list-p0.html` to `p7.html`): 75 entries. Compared entry by entry with the Fremont unit's saved listing (73), it adds only 20-03 (tagged Chaffee) and 10-02 (tagged Chaffee and Custer) and drops none; page 0's media links are identical to Fremont's.
- Directives (6), all born digital: 20-03 (Ninth Amended COVID-19 operations, June 18, 2021; media/5089), 22-02 (Masks, First Amended February 11, 2022; media/15576), 07-03 (mandatory e-filing for Chaffee and Park district court DR and Rule 120 cases, November 30, 2007; media/5484), 02-02 (Security at Chaffee Judicial Facility, February 1, 2002; media/5479), 18-05 (weapons in the district's courthouses, amended April 29, 2025; media/17476) and 19-01 (screening at the Fremont County Justice Center, 2019; media/15587, saved only to see which building it covers). 07-03 and 02-02 were on Fremont's listing but not saved there; 18-05 and 19-01 likewise.
- `cls-outreach-2026.pdf`: the Self-Help page's "Monthly Free Legal Clinics Provided by Colorado Legal Service-Chaffee, Park & Custer Counties" (Colorado Legal Services memo dated December 15, 2025, intake schedule for January-April 2026).
- Reused from the Fremont unit, not fetched again (the Chaffee pages link the same media ids): the Ask an Attorney flyer (media/16240), the Legal Resource Day flyer (media/20385), and Directives 16-04, 16-05, 17-01, 18-03 and 08-03 (stated in the VERIFIED district rows or quoted from `fremont/txt/cjo-16-04.txt`). The statewide E-Filing for Non-Attorneys page is the Douglas unit's copy (`eagle/txt/e-filing-non-attorneys.txt`, as in Summit).
- **No county or sheriff site:** none of the fetched pages or PDFs links chaffeecounty.org or a sheriff's site (all `.links` files checked; the only outside links are state agencies, the CBA, the parenting-class vendor, Webex and Microsoft Forms). Per the unit's rules no domain was guessed and no search was run.
- **Not fetched:** media/16238 (Fremont's "Free Legal Clinics" link, 403 in the Fremont unit); media/6933 (CJD 23-02, linked as "Virtual Proceedings Policy"); media/12040 (WebEx how-to); the Self-Help page's media/16792, 19260, 16862 and 19161; the interpreter, records, transcript and jury pages; the remaining directives (read by title: criminal, juvenile, jury, security and personnel matters; 20-11 and 18-04 by title only).
- **OCR and scans:** none. Every saved PDF has a born-digital text layer (fonts embedded; images only for seals, signatures and logos); no page image needed comparing, and `ocr/` was not used.

### Findings
- **Filing:** Chaffee Combined Court, 142 Crestone Avenue (P.O. Box 279), Salida 81201; 719-539-2561. Clerk's office "7:30 a.m.-12:00 p.m. & 12:30 p.m.-4:30 p.m. daily except for State Holidays" (from March 1, 2026), closed for lunch 12-12:30; closures November 27 and December 24, 2026. ChaffeeCountyClerk@judicial.state.co.us is for "general questions regarding a case or matter"; no page names email or fax for filing pleadings. Clerk of Court Elizabeth Laughlin (x30424).
- **Two faxes:** the county page's general-questions contact gives 719-539-6281; the location page gives 719-530-7017. Neither is a filing route; no row relies on either.
- **Payments:** the D11 Collections page gives Chaffee in-person payments "Monday - Friday 8 a.m. - 5 p.m." (wider than the clerk's office hours; the course uses the clerk's office hours), phone 719-539-2561, mail by check or money order; Collections Investigator in Cañon City (719-204-2205).
- **Returns:** "County Civil - Monday at 10:00 a.m." (and "District Court Rule 120 - Monday at 10:00 a.m."). No separate FED line; read as evictions and money cases alike.
- **Judges:** County Court Judge Diana C. Bull (Courtroom 1, 2660 472 2860); District Court Magistrate Joanne Morando (listed twice); District Judge Dayna Vise; Chief Judge Amanda Hunter. The virtual page lists Fremont's County Court Judge Alexandra Robak (Division A) in Chaffee's Courtroom CPDV; 16-04 lets the Chaffee, Fremont and Park county judges sit anywhere in the district.
- **Remote:** the virtual page's prior-approval sentence (as in Fremont, Lake, Moffat, Summit); the county page's "directed by the court to participate remotely".
- **Superseded but still listed:** 20-03 (Ninth Amended, tagged only for Chaffee): clerk's hours 8-5, in-person or remote decided by each judicial officer, "F.E.D. cases will be heard pursuant to any Executive Order or public health order in effect at the time". 22-02 "supersedes C.J.D. 21-01 and C.J.D. 20-03 (9th amended)"; its 2022 amendment rescinds only the mask requirement.
- **Self-help:** coordinator Lori Hale (719-539-2561 ext. 30434), for Chaffee, Custer and Park, also the family court facilitator. CLS walk-in intake at the Chaffee courthouse, every Friday but the first, 9-11, for January-April 2026 only; CLS office (719) 539-4251. Ask an Attorney (15 minutes, landlord/tenant listed). The October 16, 2026 Legal Resource Day (streamed to Chaffee, with an "Evictions: Landlord Overview") is past.
- **Mediation:** only the statewide Find a Mediator link; no order.
- **Eviction resources:** none published (no eviction page, the search found nothing; the only eviction items are the e-filing note and the past Legal Resource Day, folded into the clerk and self-help rows). No notice periods appear in any source, so the CARES Act and 38-12-1502 sentences aren't restated (the statewide notice rows carry them, worded as `crt-co-teller-sheriff-eviction-overview`).
- **Security (Chaffee-specific):** 02-02 limits searches to people entering a courtroom when the sheriff or judge finds a need, and says clerk's office visitors "shall not be searched"; 18-05 bans weapons from every 11th JD courthouse and makes everyone entering subject to screening and search.
- **Small claims:** nothing published.
- **The sheriff:** not reached (no official link). No landlord lien, writ, service-fee or collection-fee rows; the returns and small claims rows give the statewide service course (another adult or a process server from the start; the sheriff named only as one option).

### Where a practice and a rule above don't mesh (each row quotes both; the rule above controls)
1. `crt-co-chaffee-remote`: the virtual page's prior approval and the county page's "directed by the court" vs. 13-40-113.5(1)(a), (2) and 113(4)(c) in residential county court evictions (as in Fremont and Summit).
2. `crt-co-chaffee-courthouse-security`: 02-02 (no search except on entering a courtroom; clerk's office visitors not searched) vs. 18-05 (everyone entering any district courthouse may be screened and searched). Same authority; 18-05 is later and district-wide, and 02-02 lasts "until modified by the Chief Judge", so the cautious reading is 18-05; whether it displaced 02-02 in full is left "for the courts". Above both, 18-12-105.3: the 18-05 sign's "return them to your motor vehicle" fits only a concealed-carry permit holder (2)(e) or a firearm left stored in the vehicle (5); otherwise carrying a firearm across the adjacent parking area is within (1)'s ban, and the statute controls.
3. `crt-co-chaffee-clerk-filing`: the statewide page's fee-waiver e-filing bar vs. 13-40-113.5(1)(b) (whether they mesh is for the courts, as in Fremont and Summit); 20-03's 8-5 hours vs. the current pages (20-03 superseded by 22-02; not a live conflict); the Collections page's 8-5 in-person payment hours vs. the clerk's office hours (a difference between two court pages; the course uses the narrower hours).
4. `crt-co-chaffee-sc-not-published`: 18-03's no-audio policy vs. 13-6-410 for small claims appeals (as in the VERIFIED district row).
5. Differences, not called conflicts: the two published fax numbers; the county page's "Park County Family Court Facilitator" on the Chaffee page; the stray Fremont transcript paragraph on the Chaffee page.

### Judgment calls
- "County Civil - Monday at 10:00 a.m." is read as covering evictions and money cases; the course puts the date and time on the summons and lets the court's papers control.
- The Monday-holiday problem: the 7-to-14-day window always holds a Monday, but sometimes the only one is a legal holiday (24-11-101(1): the third Monday in January and February, the last in May, the first in September and October, and a Monday observed for a Sunday holiday). The course says to file on another day so a working Monday falls in the window, rather than rely on 24-11-101(2)/24-11-110's continuance to the next day (off the Monday docket and possibly outside the window).
- The weekend and holiday count for service: "at least 7 days before" a Monday return is counted backward (C.R.C.P. 306(a)), so a Monday holiday a week before moves the service deadline to the preceding Friday; 24-11-101(2) still lets process be served on a holiday or Sunday, which the row says doesn't meet the earlier deadline.
- The "latest return date, with another adult as the surer server from the start" lesson (Moffat round 1, Summit round 1) is in the returns row without a sheriff timing, since none was read: the latest working Monday, service from the day the summons issues by another adult, a process server or the sheriff, and an alias summons if service fails.
- No landlord-lien row: the lien lesson applies only if the sheriff publishes on it, and the sheriff wasn't reached.
- 19-01 is read as Fremont-only (its orders name the Fremont County Justice Center); 18-05 is the district-wide weapons directive.
- The courthouse security row is topic `answer-and-hearing`, as `crt-co-morgan-security-zones`.
- Small claims venue stated as 13-6-411.5 words it, with the cautious course and lesson 6, worded from the VERIFIED `crt-co-moffat-sc-tuesday-returns` and `crt-co-lake-sc-not-published`.
- No row sends the landlord to the clerk with questions or asks them to research the court; contacts are given for filing, self-help and reconnecting to a remote hearing.

### Read for the rows (official 2026 C.R.S. text, annotations cut; C.R.C.P. from `rules/lexis/`, rule text only)
C.R.S. 13-6-410, 411.5, 412, 501(5); 13-40-110, 111, 112, 113, 113.5; 18-12-105.3; 24-11-101, 24-11-110. C.R.C.P. 304, 306, 312, 343, 355; 504, 507, 511, 515. 11th JD Directives 02-02, 07-03, 16-04 (Fremont copy), 18-05, 19-01, 20-03, 22-02. Not read, so no row states them: CJD 23-02 (media/6933), C.R.S. 13-1-132, 18-12-214, Directives 20-11 and 18-04, and anything on the Chaffee County Sheriff's or county's sites.

### Contacts (proposed in `chaffee/CONTACTS-PROPOSED.csv`, not yet appended to `court-contacts-CO.csv`)
7 rows: Chaffee County Court clerk, self_help, courthouse; its Small Claims Division clerk; and the 11th JD district court's Chaffee location (clerk, self_help, courthouse; the Fremont location's rows are from the Fremont unit). No sheriff_civil row (no sheriff source). `check-court-contacts.py CO` passes on a scratch copy with them appended (227 rows).

### Questions for the checkers
1. `crt-co-chaffee-courthouse-security`: is the 02-02 / 18-05 reading (later, district-wide directive governs; full displacement "for the courts") sized right, and is the 18-12-105.3 point about the sign's "return them to your motor vehicle" stated at the right width?
2. `crt-co-chaffee-returns`: is the Monday-holiday course right under 24-11-101(2) and 24-11-110, and is the backward count for service under C.R.C.P. 306(a) right for a statutory "at least seven days before" (13-40-112(3))?
3. `crt-co-chaffee-clerk-filing`: is treating 20-03 as superseded by 22-02 sound, given that 22-02's amendment rescinded its mask rule?
4. `crt-co-chaffee-self-help`: the CLS schedule linked has ended; is the row's handling (state it, point to the office number) right?

### Leads for Claude Code (not done in this unit)
- **Chaffee County Sheriff's civil practice:** no official page links it. If Claude Code can find the county or sheriff site by an allowed route (as Routt's was confirmed in Taylor's Chrome), the sheriff rows (service fees, eviction service, writ, landlord lien if published, collection fees) go in as a targeted addition, measured against 30-1-104 to 116, 13-40-108, 111, 112, 122 and 38-20.
- media/6933 (CJD 23-02, "Virtual Proceedings Policy") is linked on the county page and wasn't read; a statewide row may be worth drafting.
- Directive 20-03 is still on Chaffee's listing though superseded; Directives 02-02 and 18-05 (and 07-03) aren't stated in the VERIFIED `crt-co-11jd-which-orders-govern`, which reads them "by title" as security matters. A targeted fix to that district row could name 18-05 (district-wide weapons ban and screening) and 20-03/10-02 as Chaffee-only listings.
- Custer and Park county pages remain later units; 02-02 and 07-03 bear on them too (07-03 on Park).

### Summit: round 3, rule 80 reads, merge (2026-12-05)
`check-summit-2026-12-05-r3.md`: 6 OK, 5 MINOR, 0 serious. All 18 edits are applied.
- **Co-tenant service fee:** the service-fees course now has the same-zone/other-zone wording.
- **Notices:** a notice is (a.5) process only if it is "other writ of process"; that is for the courts.
- **Quotes extended:** 304(d)(1), 304(b)(2)/JDF 108, 106(4)'s nine months and (z)'s liability clause.
- **Writ row:** now has the whole of 122(4), the whole-house caution and the 38-20-116 steps.
- **Guides row:** gains item (8) on the sheriff's lien sheet (it omits pet animals and cooking utensils) and widens 407(2)(b) and 411.5(2) to damage claims.

**Rule 80 reads:** Claude Code read the round 3 lien and small-claims text against 38-20-102(3)(a), 38-20-116(1)-(2), 13-40-122(4), 13-6-407(2)(b) and 13-6-411.5(2), all matching. These five also served as the spot-check, since the round 3 additions had no later round.

**Result:** all 11 rows are VERIFIED and merged. The staging file is removed. Summit County Court and its Small Claims Division are RESEARCHED.

**Lead:** contact lines 190 and 192 (Eagle unit) still call Summit a later unit; a notes-only fix.

### Chaffee: round 1 applied (2026-12-05)
`check-chaffee-2026-12-05-r1.md`: 5 OK, 1 MINOR, 1 SERIOUS. All 17 staging edits are applied.

**Serious, `crt-co-chaffee-returns`:** the backward service count took its holidays only from 24-11-101. C.R.C.P. 306(a)(2)'s own list still names Columbus Day, the second Monday in October; Claude Code read the rule and confirmed it. As written, the course would have had service on Columbus Day, which is late under Rule 306. The fix counts Rule 306's holidays too. The same row also gains:
- the fixed-date holidays that fall on a Monday, and days the governor or President appoints;
- C.R.C.P. 303.1(b): the summons issues only after docketing, so use the return date on the summons as issued;
- 13-40-112(1): after victim-survivor notice, personal service only.

**Minor, `crt-co-chaffee-courthouse-security`:** Directive 18-05's officer exception is now quoted with its carve-back.

**Lead (contacts):** the hours fields read the pages' "daily" as "Monday-Friday".

**Lesson:** a holiday count before a court deadline uses the court rule's own list (C.R.C.P. 306(a)(2)), not only the statute's.

**Lead from Chaffee round 1 (targeted fix, not yet done):** 22 VERIFIED rows mention holidays with 306(a) or 24-11-101 but never name Columbus Day. Most are closure rows and may be right as they stand. Each needs a read to see whether any of them counts a deadline over a Monday holiday. The rows:
- co-cjd-11-01-efile-return-date
- crt-co-18jd-cjo-26-02-closures
- crt-co-8jd-ao-2016-7-closures
- crt-co-20jd-ao-03-105-weather
- crt-co-10jd-ao-16-07-closures
- crt-co-10jd-ao-13-06-notice-to-set
- crt-co-11jd-cjd-16-05-closures
- crt-co-9jd-ao-16-01-closures
- crt-co-7jd-ao-2016-05-closures
- crt-co-12jd-ao-2016-06-closures
- crt-co-pueblo-sheriff-faq-procedure
- crt-co-fremont-sheriff-civil-service
- crt-co-la-plata-closures
- crt-co-la-plata-sheriff-eviction-service
- crt-co-otero-closures
- crt-co-logan-closures
- crt-co-morgan-closures
- crt-co-montezuma-closures
- crt-co-eagle-sheriff-guides-outdated
- crt-co-teller-clerk-filing
- crt-co-teller-fed-cmo-exhibits
- crt-co-summit-sheriff-guides-outdated

### Targeted fix: Rule 306 holidays in VERIFIED rows (2026-12-05)
Report: `check-holidays-2026-12-05.md`. It checked the 22 rows from the Chaffee round 1 lead: 12 OK, 9 MINOR and 1 SERIOUS, with 31 fixes (rule text, quotes and citations) applied to 10 rows.

**Serious, `crt-co-teller-fed-cmo-exhibits`:** "two business days before trial" filed late when Columbus Day fell in the count. The row now counts no legal holiday or closed day as a business day.

**Minor, 9 rows:** these now carry the backward count and Rule 306's holidays, Columbus Day included:
- co-cjd-11-01-efile-return-date
- the 18th and 8th JD closures
- the 10th JD notice to set
- the Pueblo, Fremont and La Plata sheriff service rows
- the Eagle and Summit guides rows

**Claude Code's rule 80 read:** checked the changes against crcp-306.txt 306(a)(1)'s "backward when measured before an event" and 306(a)(2)'s list.

**Lead:** the statewide co-rule-306-a-time-computation says "one of the listed holidays"; naming Columbus Day there is a small follow-up.

### Chaffee: round 2 applied (2026-12-05)
`check-chaffee-2026-12-05-r2.md`: 5 OK, 2 MINOR, 0 serious. All 13 staging edits and 6 contact edits are applied.

`crt-co-chaffee-returns`:
- **Monday-holiday trap:** in the weeks before a Monday holiday, the service window shrinks to 0 to 2 days, so the course now says to file after the holiday.
- **Money cases:** Rule 312(a)'s 14 days now get the same backward count.
- **Victim-survivor service:** now in hand.
- **Disclosure:** the 13-40-110(3.5) disclosure is added.
- **Wording:** 24-11-101(1)'s "appointed or recommended".

`crt-co-chaffee-courthouse-security`:
- **Firearms:** added 18-12-114.5, the locked container in a locked vehicle.
- **Weapons:** 18-05's "agent of potential harm or any simulation" now covers pepper spray and replicas.

Contacts: hours now quote the pages' "daily except for State Holidays", read as weekdays.

Lead for a targeted fix: three VERIFIED weapons rows say a firearm "may be securely stored in a vehicle" without 18-12-114.5:
- crt-co-7jd-ao-2003-02-weapons
- crt-co-22jd-ao-2018-03-weapons
- crt-co-5jd-ao-2026-9-exhibits

### Targeted fix: firearms in vehicles, 18-12-114.5 (2026-12-05)
Report: `check-weapons-2026-12-05.md`. It checked 4 rows, including one found by a search of the whole file: 1 SERIOUS and 3 MINOR, all applied.

**Serious, `crt-co-12jd-courthouse-conduct`:** the row said to leave firearms "at home or in the car" and gave no locking rule. Following it could be a civil infraction under 114.5(2).

**Minor, three rows:** these relied on 105.3(5)'s "as required by state law" without stating that law.
- crt-co-7jd-ao-2003-02-weapons
- crt-co-22jd-ao-2018-03-weapons
- crt-co-5jd-ao-2026-9-exhibits

**The fix:** each row now gives 114.5's rule: a locked container in a locked vehicle or trunk, hard-sided for handguns, with the soft-sided rules and the disability exception, and a civil infraction for a violation. Each row's directive text is unchanged.

**Rule 80 read:** Claude Code read 18-12-114.5(1)-(5) and checked the added text against it. The row omits the locked-recreational-vehicle option and some exceptions. That makes it narrower, which is safe.

### Clear Creek: drafting (2026-12-05)
Phase 4, unit 28 (busiest first): Clear Creek County Court (the Clear Creek County Courthouse in Georgetown) and its Small Claims Division, 5th Judicial District. No district rows: the `crt-co-5jd-*` rows are VERIFIED from the Eagle unit, and Clear Creek's order listing has the same nine orders and media links as Eagle's and Summit's. The Clear Creek County Sheriff's civil practice is filed under the court it serves, as in the earlier units. 11 rows in `staging/court-clear-creek.csv`, all NEEDS_REVIEW, last checked 2026-12-05:
- court layer, Clear Creek County Court: 10 (clerk filing, returns not published, remote, self-help, mediation not published; five of them the sheriff's practice: service fees, eviction service, writ, collection fees, and the outdated 2021 eviction information);
- court layer, its Small Claims Division: 1 (`crt-co-clear-creek-sc-not-published`).

Every quote was machine-checked against the saved text (each piece split on `[...]`, whitespace collapsed, curly quotes and dashes folded, Unicode compatibility folding, a hyphen at a line break joined), with case annotations cut out first (Lexis rule files after their "Annotations" heading; C.R.S. ANNOTATION blocks to the next section heading): 247 pieces, 0 missing, none matched only without spaces. 40 planted negative tests were all caught: near misses on every row (a transposed fax, a 12:30-1:30 lunch closing, the fourth Thursday, Apple Pay at the window, a $35 payment plan fee, Gregory's recusals going to Judge Floyd, "Indigenous Peoples Day" in Rule 306(a)(2), five days in 13-40-111, a transposed Courtroom J code, virtual appearance "without" approval, a transposed interpretation line, a transposed self-help meeting number, two weeks for interpreters, a transposed housing authority number, "is a defense" in 13-40-110, a 2.5% card fee, $86.65 for a Zone 6 summons, Idaho Springs in Zone 3, 70 cents a mile, $15 for each added paper, 10 calendar days before court, a server over 21, 45 days for the writ, Monday/Wednesday evictions, 24 hours' cancellation notice, a $200 move-out fee, a $150 writ fee in the PDF, cooking utensils dropped from 38-20-102(3)(a), a $40 certificate of levy, "sixty days" in 13-52-111, $40 for a certificate of redemption, "eighteen years" in the PDF's notice service, "English or Spanish" in 13-40-106, 24 hours before a writ, the plaintiff's property in 13-6-411.5(2), ten days in Rule 504(a), a $25 not-served fee), and three pieces present only in annotations (title 13's "An actual appearance always cures a", the Rule 304 comment on 304(g), title 30's "This section is penal and must be"), each confirmed present in the raw file first. The builder checks that every id a row names exists, that no id is already merged, that only the two Clear Creek courts are used, and that every notes field ends with "Drafted 2026-12-05; no independent check yet." exactly once; `check-court-research.py CO` passes (151 courts, 707 rule rows). Tools: `~/court-corpus-build/CO/tools/fetch-clear-creek.sh`, `build-clear-creek-staging.py` (with `--negative-test`; adapted from `build-summit-staging.py`) and `clear-creek-rows.py` (statute, rule and federal pieces copied from the VERIFIED `crt-co-summit-*` rows and the Chaffee staging row's Rule 306, 24-11-101, 303.1 and 13-6-501 pieces; the rest read for this unit).

### Saved (`~/court-corpus-build/CO/courts/clear-creek/`, URL, UTC time and SHA-256 in `SOURCES.txt`)
- 19 requests through `tools/fetch-clear-creek.sh`, one at a time, 2026-12-05 08:24:28-08:27:05 UTC; every one answered 200, with no bot page, block, CAPTCHA or redirect (`FAILURES.txt`: nothing failed; a one-line summary is appended). Text in `clear-creek/txt/` (`pdftotext -layout`; HTML through `tools/h2t.py`; the Word file through `tools/docx2txt.py`).
- coloradojudicial.gov (9): `clear-creek-county.html` (topic 18), `location-clear-creek.html`, `judges-staff.html`, `virtual-courtrooms.html`, `collections-clear-creek.html`, `cjo-list-p0.html` (the same nine orders and media links as Eagle's and Summit's; no order fetched again), `media-18604.docx` (the county page's "Clear Creek Resource List"; saved by the script as `media-18604.bin` and renamed, same bytes, `SOURCES.txt` corrected), `search-clear-creek-eviction.html` and `search-clear-creek-small-claims.html` (both "No results found.").
- clearcreekcounty.us (10): `clearcreekcounty-home.html` (the county site, which the resource list links, e.g. clearcreekcounty.us/113/Human-Services; its home page links /216/Sheriff), `sheriff-home.html`, `sheriff-civil-info.html` (Civil Process Information), `sheriff-civil-fees.html` (Civil Process Fees), `sheriff-evictions.html` (Evictions), `sheriff-fee-schedule.html` (records, permits and jail fees; nothing on civil process), `sheriff-municipalities.html` (which agency patrols each town; not a civil matter), and the PDFs they link: `sheriff-fees-2026.pdf` (Civil Process Fees, "Revised 01-07-26"), `sheriff-eviction-info-2021.pdf` (Information on Residential Evictions and Writs of Restitution, linked as "Eviction-Information---Effective-6-25-2021") and `sheriff-doc-9315.pdf` (the Evictions page's link sentence also points to DocumentCenter/View/9315, which is a jail bond notice; not used).
- **OCR and scans:** `sheriff-fees-2026.pdf` is a one-page Ricoh scan with no text layer. Tesseract at 300 dpi into `ocr/sheriff-fees-2026/` (page image and text) and `ocr/sheriff-fees-2026.ocr.txt`; I compared the transcript with the page image line by line (the zone names, the zone mileage row and every fee cell) and saved it as `ocr/sheriff-fees-2026.checked.txt` and `txt/sheriff-fees-2026.transcript.txt`, cells separated by " | ". The OCR's zone header was garbled and is corrected from the image; the image itself prints the "ALL OTHERS" row as 41.60 (Zone 2) and 55.30 (Zone 3), which the transcript keeps. `sheriff-doc-9315.pdf` (2 pages, scan) was OCR'd only to see what it is. `sheriff-eviction-info-2021.pdf` is born digital (Word 2016).
- **Not fetched:** the superseded 2021/2022 Civil Fees PDF (DocumentCenter/View/11767), CAC Appointments (media/19796, the Eagle unit's copy), Cases of Interest, Jury, Probation, Find a Mediator, the interpreter, records and transcript pages, the county Housing page and the 2014 resource referral document (View/2341), the Spanish page, and resolutions R-10-81 and R-10-95 (not linked from any page read). Orders 2026-13, 2026-14, 2024-6 and the March 7, 2022 order are the Eagle unit's saved copies; the statewide E-Filing for Non-Attorneys page is the Douglas unit's copy (`eagle/txt/e-filing-non-attorneys.txt`).

### Findings
- **Filing:** Clear Creek County Courthouse, 405 Argentine (P.O. Box 367), Georgetown 80444; (303) 569-0820; fax (720) 784-6179; ClearCreekClerk@judicial.state.co.us (the location's and the clerk of court's email; no page names email or fax for filing pleadings). Monday-Friday 8-5; "closed every day for lunch from 12:00 pm - 1:00 pm" and 4-5 p.m. on the first Tuesday and third Thursday (staff meeting). Clerk of Court Katrina Lovato (303-569-0821, also local ADA coordinator).
- **Payments:** the Collections page's window hours (8-5, no lunch closing mentioned) are wider than the location page's; the course uses the narrower. Phone 303-569-0820; mail by check or money order; Collection Investigator 303-569-0824. The payment plan's "annual $25 processing fee" is for fines and fees due at sentencing.
- **Returns:** none published (no return day, eviction page or civil notice; both searches found nothing). The row gives the statewide timing and the course: the summons as issued sets the return; where the landlord fills it in, the latest day in the 7-to-14-day window; another adult or a process server from the day the summons issues; the backward count for "at least 7 days before" with Rule 306(a)(2)'s Columbus Day; an alias summons if service fails.
- **Judges:** County Court Judge Cynthia J Jones, titled "County Court Judge, Magistrate" (Courtroom J); the Magistrate heading below her is empty. District Judge Catherine J. Cheroutes (Clear Creek and Lake; Courtroom C); Chief Judge Paul R. Dunkelman. 2026-13: Judge Jones's recusals go to Judge Robert Gregory (Summit). 13-6-501(5) (a county court magistrate only with every party's waiver on the record) is stated because of the title.
- **Remote:** the virtual page's prior-approval sentence (as in Lake, Moffat, Summit); Courtroom J code 925 749 277, phone 720-650-7664; Spanish interpretation line (303) 569-0840 + 20721 + # + #. No county-page motion requirement.
- **Self-help:** the SRLC (970-328-7036, 05selfhelp@, Friday 11-1 Webex 2661 236 7715, password SRLC); Claudia Gallardo. The resource list: Colorado Legal Services, the CBA lawyer search, Habitat for Humanity, the County Housing Authority (Amy Saxton, (303) 679-4238), interpreters at (970) 328-8563 a week ahead.
- **Mediation:** only the statewide Find a Mediator link; no order.
- **Courthouse security:** nothing published for Clear Creek (no directive, order or page on screening or weapons), so no security row.
- **Small claims:** nothing published.
- **The sheriff (Clear Creek-specific):** 405 Argentine Street (P.O. Box 2000), Georgetown; Monday-Thursday 7:30-4:00; two phone numbers for payments and inquiries ((303) 679-2453 on Civil Process Information, (303) 679-2376, the front desk, on Evictions and in the 2021 PDF). Prepayment of the fee plus a one-day zone mileage for each day of attempts the customer chooses, refunded for days not used; 2.7% card fee; cover sheet with date of birth and employer; two copies and a stamped envelope. Six zones at 72.5 cents a mile ($7.25 Georgetown to $53.65 Brook Forest), one zone fee per one-day operational period whatever the attempts. Summons $35, subpoena $60, garnishment $20, levy or replevin $75, distraint warrant $30, all others $35, not found/not served $20, writ of restitution $60, eviction (move out) $160; other fees: certificate of levy $30, certificate of redemption $30, return on execution $60, certificate of sale $30, sheriff's deed $40, publication $30, storage $20 a day. Writ valid 49 days; evictions only Tuesdays or Thursdays at 2:30 p.m., after the deputy posts the writ and a warning notice; 2 hours of stand-by, then $50 an hour; $50 if cancelled on less than 12 hours' notice. No landlord lien publication; the 2021 PDF cites 13-40-122(4) for storage costs only.
- **The 2021 eviction information PDF** (still linked): notice "personally served ... or posted", posting "if no one is on the premises at the time service is attempted", no notice period, no mediation step, 10 days before the writ is executed, $160 "for posting, serving and returning a Writ", mileage "for each trip", animals impounded at the owner's expense, mobile home park items (lot rentals; out of scope, not measured).

### Where a practice and a rule above don't mesh (each row quotes both; the rule above controls)
1. `crt-co-clear-creek-remote`: the virtual page's prior approval and the 2022 order's discretion vs. 13-40-113.5(1)(a), (2) and 113(4)(c) in residential county court evictions (as in Lake, Moffat and Summit).
2. `crt-co-clear-creek-clerk-filing`: the statewide page's fee-waiver e-filing bar vs. 13-40-113.5(1)(b) (whether they mesh is for the courts, as in Summit); the Collections page's 8-5 window vs. the location page's lunch closing (two court pages; the course uses the narrower hours).
3. `crt-co-clear-creek-sheriff-service-fees`: none on the figures ($35 (a.5), $20 not served (b.5), one zone fee per operational period fits (h.5)(II), the several-papers paragraph fits 30-1-105.5(2)). Conditional: whether figures recomputed each year at the state mileage rate are fees "set by resolution" (R-10-81 not read); whether the 2.7% card fee is a "greater sum"; (h.5)(II)'s two readings for a co-tenant served in the same zone in the same operational period (one reading: the zone fee again; the other: none), a later period (that day's fee), or another zone (that zone's fee).
4. `crt-co-clear-creek-sheriff-eviction-service`: the page's "Personal" or "Posting" choice vs. 13-40-112(2) (posting only after diligent effort; the landlord's first-class mailing by the next business day, which neither source mentions); the papers to serve vs. C.R.C.P. 304(b)(2) (a blank answer and JDF 108 too); a notice to quit under "ALL OTHERS $35" fits (a.5) only if a notice is "other writ of process", which is for the courts. Fits: 7 calendar days before court (13-40-112(3)), personal service for a money judgment (13-40-115), a disinterested adult server (304(c)).
5. `crt-co-clear-creek-sheriff-writ`: the 2021 PDF's "at least ten days" vs. 13-40-122(1)(a)-(b), (a.5) (the 30-day cases); its mileage "for each trip" vs. (gg)'s "once per location for each service or execution"; the PDF's animal impoundment vs. 122(2.5) (pets to a tenant who is present; the landlord's access and notice duties); the PDF's storage item, which states only 122(4)'s first sentence (122(4) quoted whole in the row). Conditional: the 2026 table's $60 + $160 = $220 vs. (gg)'s $200 if the limit is for service and execution together (fits if it is for each); the $50 cancellation fee, named by no paragraph (actual expenses or a "greater sum", for the courts). Fits: 49 days (13-40-115(3)), 48 hours, 2:30 p.m. (daytime), "Only Sheriff's Deputies" (122(1)(c), 30-1-104(1.5)), the immunity sentences (122(2)), $50 an hour beyond two hours as actual expenses with an accounting. The lien: whole-house caution, the 38-20-102(3)(a) exempt list and the 38-20-116(1)-(2) record and publication steps, in both the measurement and the course.
6. `crt-co-clear-creek-sheriff-collection-fees`: none on the figures ($20 garnishment (g); $75 levy (f), (j), (k) as actual expenses; certificates, deed, publication and return within (m), (r), (s), (t), (ee), (ff)). Conditional: "Storage $20/day" (named by no paragraph; fits only as actual custodial costs under (j), (k); (l)'s $12 custodian is a different thing). 13-52-111 (an execution binds only once delivered) vs. a garnishment writ any non-party adult may serve (C.R.C.P. 403 to 304).
7. `crt-co-clear-creek-sheriff-guides-outdated` (2021 PDF items 1-3, 5): notice contents vs. 13-40-106(1)-(4); "personally served ... or posted" and posting after one attempt vs. 13-40-108(1)-(2) (two separate days; victim-survivor steps); no notice period vs. 13-40-104(1)(d) and the CARES/1502 sentences (worded exactly as `crt-co-teller-sheriff-eviction-overview`, with the cautious 30-day course); the weekend and holiday count (2-4-108(2), C.R.C.P. 306(a)(1), whether either governs a pre-filing notice is for the courts); no mediation step vs. 13-40-110(1)(a), (d); no for-cause mention vs. 38-12-1303(1). Fits: "above the age of fifteen years", the 48-hour writ (122(1)(a)), the default for possession.
8. `crt-co-clear-creek-sc-not-published`: none; venue only as 13-6-411.5 words it, with 411.5(2) and 13-6-407(2)(b) quoted with their damage-to-property words; the sheriff's $20 not-served fee fits (b.5).

### Judgment calls
- No return day is published; the row doesn't guess one. "Set the latest return date" is worded as "where the return date is yours to fill in, choose the latest day in the 7-to-14-day window that the court is open"; another adult or a process server is the surer server from the start, since the sheriff publishes no service time and takes requests Monday to Thursday only.
- The backward count for "at least 7 days before" uses Rule 306(a)(2)'s own list (Columbus Day included), per the Chaffee round 1 lesson; 24-11-110 isn't relied on.
- The sheriff's prepaid "number of days to attempt" is read with (h.5)(II): one zone fee per one-day operational period fits; the course has the landlord choose only days that end before the last day to serve.
- The 2026 fee table is the later document; where it and the 2021 PDF differ ($60 + $160 vs. $160 alone), the row measures the table against (gg) under both readings and notes that the PDF's single $160 fits either.
- The "ALL OTHERS" row's two low figures ($41.60, $55.30) are stated in notes as printed; they charge less than fee plus mileage, so no conflict with the statute is stated.
- The sheriff's 2021 PDF is split as in Summit: service in the eviction-service row, the writ items in the writ row, the notice and filing items in the guides row.
- The lien appears only through 122(4) (the PDF's storage item); the writ row carries the full lien lesson (whole-house caution, exempt list, 38-20-116 steps) in both the measurement and the course. The guides row doesn't repeat it, since the PDF's notice items don't touch the lien.
- Judge Jones's "Magistrate" title: whether she serves as a magistrate isn't stated; 13-6-501(5) and Rule 511(b) are given so a party knows its rights either way.
- Distraint warrant ($30) and the criminal fees aren't landlord matters and aren't measured; the "Cert. of Redemption $30" is measured against (ff).
- Courthouse security: nothing published for Clear Creek, so no row (Chaffee's came from its own directives).
- No row sends the landlord to the clerk with questions or asks them to research the court; contacts are given for filing, self-help, reconnecting to a remote hearing and the sheriff.

### Read for the rows (official 2026 C.R.S. text, annotations cut; C.R.C.P. from `rules/lexis/`, rule text only)
C.R.S. 2-4-108; 13-6-407(2)(b), 410, 411.5, 501(5); 13-40-104(1)(d), 106, 108, 110, 111, 112, 113, 113.5, 115, 122 (whole), 123; 13-52-111; 24-11-101; 30-1-104 (whole), 105.5, 106, 108, 109, 116; 30-10-515; 38-12-1303(1), 38-12-1502; 38-20-102(3)(a), 38-20-116. C.R.C.P. 303.1, 304, 306, 312, 343, 355, 403; 504, 507, 511, 515. 15 U.S.C. 9058(c); 2023 CO 24 ¶ 17. 5th JD orders 2026-13, 2026-14, 2024-6 and the March 7, 2022 order (Eagle unit copies). Not read, so no row states them: resolutions R-10-81 and R-10-95, C.R.S. 24-9-104 and 30-11-107(1)(t) (mileage rates), 35-80-102(10), Christensen v. Hoover, 643 P.2d 525 (Colo. 1982).

### Contacts (proposed in `clear-creek/CONTACTS-PROPOSED.csv`, not yet appended to `court-contacts-CO.csv`)
6 rows: Clear Creek County Court clerk, self_help, courthouse, sheriff_civil (two phone numbers; no email published); its Small Claims Division clerk; and a 5th JD district court courthouse row for the Clear Creek County Courthouse (Courtroom C). `check-court-contacts.py CO` passes on a scratch copy with them appended (233 rows).

### Questions for the checkers
1. `crt-co-clear-creek-sheriff-service-fees`: is the (h.5)(II) measurement of a prepaid zone fee for each day of attempts right, and are the co-tenant cases (same zone same period, same zone later period, another zone) stated at the right width?
2. `crt-co-clear-creek-sheriff-writ`: is the $220 measured correctly against (gg)'s two readings, and is "the PDF's mileage 'for each trip' doesn't fit for a third or later trip" sound under "once per location for each service or execution"?
3. `crt-co-clear-creek-sheriff-writ`: is the $50 cancellation fee rightly left to the courts (actual expenses already incurred, or a greater sum)?
4. `crt-co-clear-creek-sheriff-collection-fees`: is "Storage $20/day" measured at the right width against (j), (k) and (l)?
5. `crt-co-clear-creek-returns-not-published`: is stating 13-6-501(5) because of the judge's "Magistrate" title sound, or too wide?

### Leads for Claude Code (not done in this unit)
- The Eagle-unit 5th JD contacts (lines 190 and 192) and the Summit unit's 5th JD courthouse row say Clear Creek's courthouse is a later unit; once these contacts are merged, a notes-only fix can point to the new Clear Creek courthouse row.
- `crt-co-5jd-which-orders-govern`: its 2026-13 description could name Clear Creek's reassignment (Judge Jones's recusals to Judge Gregory), if it doesn't already.
- Resolutions R-10-81 and R-10-95 (the zone mileage and criminal mileage resolutions) aren't linked from the sheriff's pages; if Claude Code can reach them by an allowed route, the service-fees row's "set by resolution" point could be measured.
- The 2021 eviction PDF is still the sheriff's linked eviction guide; its mobile home park items (A to I) aren't measured (lot rentals are out of scope).

### Chaffee: round 3, rule 80 reads, merge (2026-12-05)
`check-chaffee-2026-12-05-r3.md`: 4 OK, 3 MINOR, 0 serious. All 3 staging edits and 1 contact edit are applied:
- the money-case appearance date avoids holidays and closure days and leaves time to serve;
- two quote pieces were added (the Ask an Attorney flyer; 13-40-110(1)(a)(II)(B));
- the line 224 contact gives 18-05's full wording.

Round 2's work held up. The round 3 checker recomputed the Monday-holiday squeeze for every weekday from 2026-12-01 to 2027-12-31, and it holds.

Rule 80 read and spot-check: five rules, all matching:
- 24-11-101(1);
- 13-40-110(3.5);
- C.R.C.P. 312(a);
- 306(a)(2);
- 18-12-114.5(1).

All 7 rows are VERIFIED and merged. The staging file is removed. Both Chaffee courts are RESEARCHED; the sheriff wasn't drafted because no official page linked its site.

### Las Animas and the 3rd JD: drafting (2026-12-05)
Phase 4, unit 29 (busiest first): Las Animas County Court (the Las Animas County Courthouse in Trinidad) and its Small Claims Division, with the 3rd Judicial District, District Court (Huerfano and Las Animas), which is new in this unit and so gets district rows. No official page read links the Las Animas County Sheriff, so the sheriff's practice isn't stated; two sheriff rows give only the statutes and the course, filed under the court as in the earlier units. 10 rows in `staging/court-las-animas.csv`, all NEEDS_REVIEW, last checked 2026-12-05, district rows first:
- district layer, 3rd Judicial District, District Court: 2 (`crt-co-3jd-which-orders-govern`, `crt-co-3jd-ao-2018-06-devices`);
- court layer, Las Animas County Court: 7 (`crt-co-las-animas-clerk-filing`, `-returns`, `-remote`, `-self-help`, `-mediation-not-published`, `-sheriff-service-not-published`, `-sheriff-writ-not-published`);
- court layer, its Small Claims Division: 1 (`crt-co-las-animas-sc-not-published`).

Every quote was machine-checked against the saved text (each piece split on `[...]`, whitespace collapsed, curly quotes and dashes folded, Unicode compatibility folding, a hyphen at a line break joined), with case annotations cut out first (Lexis rule files after their "Annotations" heading; C.R.S. ANNOTATION blocks to the next section heading): 162 pieces, 0 missing, none matched only without spaces. 37 planted negative tests were all caught: near misses on every row (18-06 dated 2019 on the listing, West 6th Street for the Huerfano Judicial Center, ten business days in 22-09, "Indigenous Peoples Day" in Rule 306(a)(2), devices "muted" in courtrooms, an 18-06 dated 2019, self-represented parties in the attorneys' exception, transcripts through the Court Executive, "does accept fax filings", a 5:00 p.m. close, a transposed telephone payment number, American Express at the window, a $35 payment plan fee, a 9:30 a.m. return, Monday thru Thursday returns, five days in 13-40-111, virtual appearance "without" approval, a transposed Courtroom C code, the 720-650-7664 number with Courtroom C's code, a transposed coordinator number, the coordinator listed for Las Animas only, "is a defense" in 13-40-110, ten or fewer homes in the mediation exception, $40 in (a.5), $15 for each added paper in 105.5, the commissioners and "the Sheriff of Las Animas County" in 18-06, forty-five days in 13-40-115(3), $300 in (gg), cooking utensils dropped from 38-20-102(3)(a), ten days' notice in 38-20-116, the plaintiff's property in 13-6-411.5(2), ten days in Rule 504(a), $25 in (b.5), an "unsigned" response in Rule 507), and three pieces present only in annotations (title 13's "An actual appearance always cures a", the Rule 304 comment on 304(g), title 30's "This section is penal and must be"), each confirmed present in the raw file first. The builder checks that every id a row names exists, that no id is already merged, that only the three unit courts are used, and that every notes field ends with "Drafted 2026-12-05; no independent check yet." exactly once; `check-court-research.py CO` passes (151 courts, 717 rule rows). Tools: `~/court-corpus-build/CO/tools/fetch-las-animas.sh`, `build-las-animas-staging.py` (with `--negative-test`; adapted from `build-clear-creek-staging.py`) and `las-animas-rows.py` (statute, rule and federal pieces copied from `clear-creek-rows.py` and `moffat-rows.py`, pieces of VERIFIED rows; the rest read for this unit).

### Saved (`~/court-corpus-build/CO/courts/las-animas/`, URL, UTC time and SHA-256 in `SOURCES.txt`)
- 15 requests through `tools/fetch-las-animas.sh`, one at a time, 2026-12-05 08:44:17-08:50:12 UTC, all to www.coloradojudicial.gov; every one answered 200, with no bot page, block, CAPTCHA or redirect (`FAILURES.txt`: nothing failed; a one-line summary is appended). Text in `las-animas/txt/` (HTML through `tools/h2t.py`, with each page's links; PDFs through `pdftotext -layout`).
- coloradojudicial.gov: `las-animas-county.html` (topic 43), `location-las-animas.html`, `judges-staff.html`, `virtual-courtrooms.html`, `collections-d03.html`, `cjo-list-p0.html` (two orders, each listed twice), `cjo-18-06.pdf` (media/6216), `cjo-22-09.pdf` (media/6215), `probation.html` and `cases-interest.html` (fetched to look for a county or sheriff link; none; Cases of Interest is empty), and site searches for "Las Animas eviction", "Las Animas small claims", "3rd judicial district", "Las Animas" and "Trinidad" (all "No results found."; the search for "Las Animas" alone finding nothing suggests the search doesn't index these pages).
- **OCR:** `cjo-18-06.pdf` is a 3-page Canon scan with no text layer. Tesseract at 300 dpi into `ocr/cjo-18-06/` (page images and text) and `ocr/cjo-18-06.ocr.txt`; I compared the transcript with the page images line by line and saved it as `ocr/cjo-18-06.checked.txt` and `txt/cjo-18-06.transcript.txt`, correcting the section headings ("INALL", "Il.", "Ill."), the courts.state.co.us link on page 2 and the handwritten signature (given as [signature]). `cjo-22-09.pdf` is born digital.
- **Not fetched:** the listing's duplicate media links (6461, 6462; same file names), the weekend bond hearing schedule (/node/300), jury, FAQs, records, transcript and interpreter pages, Find a Mediator, the Spanish page, and the Huerfano County page (a later unit). The statewide E-Filing for Non-Attorneys page is the Douglas unit's copy (`eagle/txt/e-filing-non-attorneys.txt`).
- **The sheriff:** no official page fetched (the county page, location, Judges and Staff, virtual, collections, probation, Cases of Interest and order pages, and both orders) links the Las Animas County Sheriff's Office or Las Animas County's own site, and the searches found nothing. No domain was guessed and nothing was fetched outside coloradojudicial.gov. Lead for Claude Code (Chrome).

### District orders (the 3rd JD listing for Las Animas)
- Two orders, each listed twice and tagged for Huerfano and Las Animas: 18-06 (Electronic Devices in Judicial Buildings, 09/26/2018; Chief District Judge Claude W. Appel) and 22-09 (Complaints against a Judicial Officer, 08/28/2022; Chief Judge Leslie J. Gerbracht).
- Rows: 18-06. Read, no row (stated in the which-orders row): 22-09.
- No local rules; no 3rd JD order on evictions, small claims, filing, fees, closures, mediation, remote appearances, audio recordings or weapons.

### Findings
- **Filing:** Las Animas County Courthouse, 200 E. 1st St., Room 304, Trinidad 81082; 719-846-3316; hours Monday-Friday 8:00 a.m.-12:00 p.m. and 1:00-4:00 p.m.; fax 719-497-8267 listed, but "Las Animas County Combined Court does NOT accept fax filings." No email filing route and no separate mailing address (the collections "In-person and Mailing Address" is the same street address). Clerk of Court and Probate Registrar Joanne Montero.
- **Payments:** the window 8-12 and 1-4 (check, cash, money order, Visa, Master Card, Discover); phone 719-846-3317; mail by check or money order to the courthouse; Collections 719-497-8242, 03Collections@; Collections Investigator Room 301. The $25 payment plan fee is for fines and fees at sentencing.
- **Returns:** "County Court Civil Return Dates are held Monday thru Friday at 10:30 a.m." Every weekday, so the one-weekday squeeze before a Monday holiday (Chaffee) doesn't force same-day service, but the backward count still applies (example: a return on Monday, October 18, 2027 has its seventh day before on the second Monday in October, so service is due by Friday, October 8).
- **Judges:** County Court Judge Matthew Berumen (Courtroom C); Magistrate Keri Williams (both counties; Courtroom D); Chief Judge John "Clay" McKisson; District Judge Pierce L. Fowler; Court Executive Bob Kreiman. The virtual page also lists "County Court Judge Dawn Mann" in a Las Animas Courtroom D; the Judges and Staff page doesn't list her.
- **Remote:** the virtual page's prior-approval sentence (as in Lake, Moffat, Summit, Clear Creek); phone appearances at 415-655-0001 with an access code (Courtroom C: 2664 599 8642##), not the 720-650-7664 other districts give.
- **Self-help:** Self-Represented Litigant Coordinator Sam Benson (719-497-8252, samuel.benson@), both counties; no hours or room published; Family Court Facilitator Kerry Gabrielson (family cases). No legal aid or housing resource list.
- **Mediation:** only the statewide Find a Mediator link; no order.
- **Devices (18-06):** applies to the Huerfano and Las Animas courthouses and judicial buildings; devices on vibrate or silent in public areas and never used to record; any recording device anywhere in the courthouse (clerk's window included) barred without the court's consent; devices "turned off" in courtrooms unless the presiding officer approves; official transcripts through the Clerk of Court; attorneys' exception only; contempt, confiscation on probable cause, search by consent or warrant. No weapons rule.
- **Small claims:** nothing published; whether small claims trials sit on the 10:30 civil docket isn't stated.

### Where a practice and a rule above don't mesh (each row quotes both; the rule above controls)
1. `crt-co-las-animas-remote`: the virtual page's prior approval vs. C.R.S. 13-40-113.5(1)(a), (2) and 113(4)(c) in residential county court evictions (as in Lake, Moffat, Summit and Clear Creek).
2. `crt-co-las-animas-clerk-filing`: the statewide page's fee-waiver e-filing bar vs. 13-40-113.5(1)(b) (whether they mesh is for the courts, as in Summit and Clear Creek).
3. `crt-co-las-animas-sheriff-service-not-published` (no practice measured): stated as open questions for the courts, not conflicts: (h.5)(II)'s two readings for a co-tenant served in the same zone in the same operational period (the zone fee again, or none), and whether a notice to quit is "other writ of process" under (a.5).
4. `crt-co-las-animas-sheriff-writ-not-published` (no practice measured): (gg)'s $200 for service and execution together or for each, stated both ways in the course.
- No conflict on the 3rd JD orders: 18-06 cites no statute, and C.R.C.P. 107 and CJD 95-01 weren't read, so no fit or conflict is stated; 22-09 isn't a landlord matter.

### Judgment calls
- "County Court Civil" is read as county court civil cases, evictions and money cases alike; the course puts the date and time on the summons, and the court's papers control.
- The return-date course: 10:30 a.m. on the latest weekday in the 7-to-14-day window that isn't a legal holiday under 24-11-101 or Rule 306(a)(2) (the second Monday in October included) or a closed day; another adult or a process server as the surer server from the start; service in hand after victim-survivor notice; the 13-40-110(3.5) disclosure; an alias summons if service fails; the money case's 14 days counted backward the same way.
- Sheriff rows without a sheriff source: drafted as statute-only rows (topics summons-and-service and writ-of-restitution) because a landlord needs the fee limits, the writ timing, the pets duties and the lien caution whatever the sheriff publishes; each says no practice is measured. The lien text carries the whole-house caution, the 38-20-102(3)(a) exempt list, the 38-20-116(1)-(2) steps and 13-40-122(4) whole. The course doesn't send the landlord to the clerk; it says to read the fee table posted in the sheriff's office (30-1-108) and ask the sheriff for a certified fee bill (30-1-109).
- No notice-to-quit or guides row: nothing Las Animas publishes states notice periods, so the CARES/1502 sentences aren't restated; the statewide rows carry them.
- No weapons or security row: 18-06 mentions a media "security checkpoint" but sets no screening or weapons rule, and no 3rd JD weapons order is listed, so 18-12-105.3 and 18-12-114.5 aren't restated.
- Judge Dawn Mann's Las Animas courtroom listing and Magistrate Williams's role in county court aren't explained; 13-6-501(5) and Rule 511(b) are stated so a party knows its rights either way.
- No row sends the landlord to the clerk with questions or asks them to research the court; contacts are given for filing, self-help and reconnecting to a remote hearing.

### Read for the rows (official 2026 C.R.S. text, annotations cut; C.R.C.P. from `rules/lexis/`, rule text only)
C.R.S. 13-6-407(2)(b), 410, 411.5, 501(5); 13-40-110, 111, 112, 113, 113.5, 115, 122 (whole); 24-11-101, 24-11-110; 30-1-104 (whole), 105.5, 106, 108, 109, 116; 30-10-515; 38-20-102(3)(a), 38-20-116. C.R.C.P. 303.1, 304, 306, 312, 343, 355; 504, 507, 511, 515, 519. 3rd JD Administrative Orders 18-06 and 22-09. Not read, so no row states them: C.R.C.P. 107, CJD 95-01, Chapter 38 Rule 3, C.R.S. 13-5.3-106(4), 30-11-107(1)(t).

### Contacts (proposed in `las-animas/CONTACTS-PROPOSED.csv`, not yet appended to `court-contacts-CO.csv`)
7 rows: 3rd JD district court clerk, self_help, courthouse (Las Animas County Courthouse); Las Animas County Court clerk, self_help, courthouse; Small Claims Division clerk. No sheriff_civil row (no sheriff source). `check-court-contacts.py CO` passes on a scratch copy with them appended.

### Questions for the checkers
1. `crt-co-las-animas-returns`: is the October 2027 example counted right under Rule 306(a), and is reading "County Court Civil" as including evictions safe given the course?
2. `crt-co-las-animas-sheriff-service-not-published` and `-writ-not-published`: are statute-only sheriff rows the right width, and is the 30-1-105.5(1)-(2) sentence stated right for a county whose mileage method isn't known?
3. `crt-co-3jd-ao-2018-06-devices`: is "the order cites no statute, so no fit or conflict is stated" right, or should 18-9-117 be measured as in the Moffat row?
4. `crt-co-las-animas-clerk-filing`: is mailing to the street address (no separate mailing address published) the right course?

### Leads for Claude Code (not done in this unit)
- **Las Animas County Sheriff's civil practice:** no official page links it. If Claude Code can find the county or sheriff site by an allowed route (Taylor's Chrome), the sheriff rows (service fees, eviction service, writ, landlord lien if published, collection fees) can replace or add to the two statute-only rows, measured against 30-1-104 to 116, 13-40-108, 111, 112, 122 and 38-20.
- The Judicial Branch site search returned "No results found." for every query in this unit, including "Las Animas" alone; earlier units' "no results" searches may be weaker evidence than they look.
- Huerfano County Court (a later unit) shares 18-06 and 22-09; its unit needs no new district rows unless its listing differs.

### Site search evidence void (2026-12-05)
Every saved Judicial Branch site search, 74 in all units, used `?keys=`. The site ignores that parameter, so it always shows "No results found". Claude Code checked this in Chrome and with a plain fetch: the working parameter is `?search_api_fulltext=`, which returns real results (113 for "Mesa small claims").

So any "a site search returned 'No results found'" is no evidence. A targeted redo of the VERIFIED rows that rely on one is running (`check-search-redo-2026-12-05.md`), and the Clear Creek and Las Animas checkers apply the same rule to their staging rows.

Lesson: test a search tool with a query that must return results before treating "none" as evidence.

### Clear Creek: round 1 applied (2026-12-05)
Report: `check-clear-creek-2026-12-05-r1.md`. 11 rows: 5 OK, 6 MINOR, 0 serious. All 19 staging edits and 2 contact edits are applied.

**Returns row:**
- Rule 312(a)'s backward count is added.
- The 13-40-110(3.5) disclosure is added.

**Service fees:**
- The co-tenant prepayment wording is added.
- The fee-bill step is now no wider than (h.5)(II).

**Eviction service:** the return date now agrees with the returns row.

**Collection fees:** the quote now reaches (y)'s $100 cap.

**Guides:** Columbus Day is now counted, under 306(a)(1)-(2).

**Search fix:** the returns and small claims rows (and the small claims clerk contact) no longer rest on the void searches. "Not published" now rests only on the six court pages read.

### Las Animas and the 3rd JD: round 1 applied (2026-12-05)
Report: `check-las-animas-2026-12-05-r1.md`. 10 rows: 2 OK, 8 MINOR, 0 serious. All 26 staging edits and 3 contact edits are applied.

**Search claims:** removed from the rows and from the small claims clerk contact. "Not published" now rests on the pages read, and the notes say the searches used the wrong parameter.

**Other fixes:**
- **Devices order 18-06:** measured against 18-9-117, as the Moffat row is: a petty offense only after notice is posted or given. The warrantless-search sentence is now quoted.
- **Clerk filing:** a new eviction goes to the counter, not the mail, so the landlord knows the filing day and can mail the papers by the next business day as 13-40-112(2) requires.
- **Sheriff service fees:** a second co-tenant served together draws only $10 (30-1-105.5). "Another adult who isn't a party, or a process server" is reworded.
- **Writ:** 30-1-104(1.5) says "shall contract"; Claude Code read it.
- **Mediation:** (1)(a)(II)(B) is now quoted.

**Contacts:** the clerk contacts keep the court's published "counter or by mail", since they state the court's practice, and the rows carry the course.

**Lead for a targeted fix:** VERIFIED clerk-filing rows in earlier units that offer mail filing for a new eviction may need the same 13-40-112(2) caution.

### Las Animas and the 3rd JD: round 2 applied (2026-12-05)
Report: `check-las-animas-2026-12-05-r2.md`. Of 10 rows, 7 are OK, 3 MINOR and 0 serious; all 4 staging edits and 2 contact edits are applied.

Minor fixes:
- **18-06:** the order's signature is back after its date in the quote.
- **Clerk filing:** the fee-waiver sentence now covers only later papers.
- **Sheriff service:** co-tenants served together pay the zone fee once (105.5(2)).

Contacts: lines 235 and 238 no longer offer mail for a new eviction. No page read publishes mail as a filing route; the one mailing address is collections'. This supersedes round 1's choice to keep the clerk contacts' "counter or by mail".

### Clear Creek: round 2 applied (2026-12-05)
`check-clear-creek-2026-12-05-r2.md`: 7 OK, 4 MINOR, 0 serious; all 11 staging edits applied.

The minor fixes:
- **Money-case appearance date:** uses the Chaffee round 3 wording.
- **(h.5)(II):** now quoted in the eviction-service row. The row also says to mail the return early enough to arrive.
- **Guides row:** adds Rule 306(a)(2)'s "any other day ... when the court is closed".
- **Small claims, 15 days before trial:** now counted back under 306(a).
- **Pages read:** named in the citations.

Leads for a targeted fix:
- Seven VERIFIED small claims rows say "at least 15 days before trial" without the backward count: Eagle, Teller, Lake, Summit, Chaffee, crt-co-moffat-sc-tuesday-returns and crt-co-routt-sc-returns-mediation.
- The VERIFIED Eagle and Summit guides rows lack the closed-day clause.

### Targeted fix: no mail filing of a new eviction (2026-12-05)
Report: `check-mail-filing-2026-12-05.md`. 12 VERIFIED rows were MINOR and are fixed; the rest were OK.

**The rows fixed:**
- clerk filing in Montezuma, Eagle, Teller, Lake, Summit, Chaffee, Moffat, Routt and Otero;
- 22nd JD AO 2026-02;
- the Jefferson pro se row (mail and drop box);
- El Paso pro se.

**The fix:** each row now has a new eviction filed at the counter and says why: a landlord who mails a complaint can't know its filing day. 13-40-112(2) has the landlord mail the summons and complaint by the next business day after filing (on posting, which the landlord can't rule out in advance). An eviction can't be started by e-filing ("An Eviction case cannot be started in CCE"). Money and small claims complaints may still be mailed.

**Read:** Claude Code read 13-40-112(1)-(4) and checked the Teller fix as a sample.

**Contacts:** the contacts' "by mail" how_to_file lines in earlier units are a lead to align (Las Animas is done).

### Targeted fix: small claims and service counts back (2026-12-05)
Report: `check-sc-15-days-2026-12-05.md`. It checked 9 rows: 9 MINOR, all fixed.

- **Small claims rows:** seven ("at least 15 days before trial" in Eagle, Teller, Lake, Summit, Chaffee, Moffat and Routt) now count back under 306(a)(1)-(2), with Columbus Day and closed days included.
- **Guides rows:** the Eagle and Summit rows gain the closed-day clause.
- **Statewide rows:** Claude Code then added the same backward count to co-rule-304-b2 (7 days), co-rule-312-a (14 days) and co-rule-504-a (15 days). Those are the rows the county returns rows point to, so the 53 county rows the report listed (14/15/7 days without a count) are covered through their pointers rather than edited one by one.
- **Rule 306 and small claims:** Rule 306 governs small claims timing as part of county court procedure (Rule 501(a): the small claims rules are "additions to C.R.C.P."). District court's Rule 6(a) also counts back, so the course is safe under either reading.

**Lead:** the Pueblo, Fremont and La Plata sheriff rows count back with Columbus Day but don't include the closed-day clause.

The Pueblo, Fremont and La Plata sheriff rows now include the closed-day clause as well (Claude Code, 2026-12-05).

### Las Animas and the 3rd JD: round 3, rule 80 reads, merge (2026-12-05)
Report: `check-las-animas-2026-12-05-r3.md`. 10 rows: 7 OK, 3 MINOR, 0 serious. All 6 edits are applied:
- **Zone fee:** for co-tenants served together, the zone fee is charged once, and whether the $35 is also due is for the courts (30-1-105.5(2)). Round 2's wording had assumed the $35 was due.
- **Money cases:** the 14 days are now counted back under 306(a).
- **Small claims:** the 15 days are now stated in the row, with the 306 quote.

**Rule 80 read:** Claude Code read 30-1-105.5(1)-(2) in full.

**Spot-check:** five rules, all matching:
- 30-1-105.5(2);
- 306(a)(1)-(2);
- 13-40-112(2);
- 30-1-104(1.5);
- C.R.C.P. 312(a).

**Merge:** all rows are VERIFIED and merged, and the staging file is removed. The 3rd JD district court, Las Animas County Court and its Small Claims Division are RESEARCHED.

**Lead:** the same 105.5(2) question (whether the $35 is due on top of the zone fee for the first paper) may need stating in earlier zone-county rows that assume the $35. The VERIFIED Teller row already leaves it to the courts.

### Clear Creek: round 3, rule 80 reads, merge (2026-12-05)
Report: `check-clear-creek-2026-12-05-r3.md`. 11 rows: 6 OK, 5 MINOR, 0 serious. All 9 edits and the 1 contact edit are applied.
- **Mail filing:** new evictions go to the counter (the clerk-filing and eviction-service rows, contact line 229 and the guides notes), matching the mail-filing fix.
- **Holidays:** "appoints or recommends".
- **Quotes:** the 105.5(1) quote is lengthened, and the Evictions page's link sentence is quoted.

**Rule 80 reads:** Claude Code read the changes against 13-40-112, 24-11-101(1) and 30-1-105.5.

**Spot-check:** five rules, all matching.

**Merge:** all rows are VERIFIED and merged, and the staging file is removed. Clear Creek County Court and its Small Claims Division are RESEARCHED.

**Leads:**
- The clerk rows changed by the mail-filing fix still end "with a fee waiver ... file at the counter or by mail". That wording could say "later papers".
- Earlier service-fees rows may quote 105.5(1)'s "Except as provided in subsection (2)" in `rule` without it in `quote`.

Wording fix (Claude Code, 2026-12-05): in the 6 clerk rows the mail-filing fix touched, the fee-waiver sentence now reads "file later papers at the counter (window) or by mail", so a new eviction stays at the counter.

### Targeted fix: site searches redone (2026-12-05)
Report: `check-search-redo-2026-12-05.md`. It covers 78 rows: 22 OK, 47 MINOR and 9 SERIOUS. The report proposed 274 field edits and 14 contact edits, and all are applied (76 rows changed).

The searches were redone with `search_api_fulltext`: 84 requests, all answered 200. The files are saved in `~/court-corpus-build/CO/search-redo/`.

No rule, quote or citation now cites a site search. The search results are recorded in the notes only.

**Serious findings, now in the rows:**
- **Broomfield eviction papers:** Broomfield publishes a 2021 eviction and money case management order and an FED advisement. Both require both parties at the return in person, and hearings are by WebEx. The row now states them, says the advisement is served with the summons, and holds that 13-40-113.5(1)(a) (remote appearance) controls.
- **Jefferson small claims brochure:** the 1st JD's "Small Claims Cases" brochure (12/13/2018) is now measured in the row.
- **Teller eviction order:** Division T's July 10, 2023 eviction order requires a C.A.R.E.S. Act Affidavit at filing. It is still on the site, and the 2026 order doesn't say it replaces it. The course now files the affidavit, with Option A only where no ground of coverage applies.
- **5th JD mediators:** the 2024 overview's volunteer mediators for small claims now appear in the Eagle, Lake and Summit small claims and mediation rows.

**Claude Code's read:** machine-checked the key new quote pieces against the saved files ("Both parties are required to appear at the Return Date", the C.A.R.E.S. affidavit sentence, the 5th JD mediator sentence, the WebEx sentence).

**Lesson:** a search tool must be tested with a query that has to return results.

**Leads:**
- Clear Creek (5th JD) small claims and mediation rows: add the 5th JD volunteer mediator sentence.
- The Broomfield page's media/7297 is the 17th JD's May 29, 2020 mandatory mediation order for Adams money cases (evictions excluded). Measure the Adams rows against it.

### Rio Grande: drafting (2026-12-05)
Phase 4, unit 30 (busiest first): Rio Grande County Court (the Rio Grande Combined Court in Del Norte) and its Small Claims Division, 12th Judicial District. No district rows: the `crt-co-12jd-*` rows are VERIFIED from the Alamosa unit, and Rio Grande's order listing (topic 72) carries the same orders as Alamosa's. No official page read links the Rio Grande County Sheriff, so the two sheriff rows give only the statutes and the course, filed under the court as in the earlier units (as in Las Animas). 8 rows in `staging/court-rio-grande.csv`, all NEEDS_REVIEW, last checked 2026-12-05:
- court layer, Rio Grande County Court: 7 (`crt-co-rio-grande-clerk-filing`, `-returns`, `-remote`, `-self-help`, `-mediation-not-published`, `-sheriff-service-not-published`, `-sheriff-writ-not-published`);
- court layer, its Small Claims Division: 1 (`crt-co-rio-grande-sc-not-published`).

Every quote was machine-checked against the saved text (each piece split on `[...]`, whitespace collapsed, curly quotes and dashes folded, Unicode compatibility folding, a hyphen at a line break joined), with case annotations cut out first (Lexis rule files after their "Annotations" heading; C.R.S. ANNOTATION blocks to the next section heading): 146 pieces, 0 missing, none matched only without spaces (2017-01's "self- represented", as the VERIFIED 12th JD quote spells it, matched only without spaces and was respelled "self-represented"). A separate pass checked that every passage quoted inside `rule` is in the row's own quote. 38 planted negative tests were all caught: near misses on every row (a 5:00 p.m. location close, 925 5th Street, a December 23-24 closure, a transposed clerk phone, American Express at the window, a $35 payment plan fee, counters to 5:00 p.m. in 2021-01, pro se parties who "must e-file", an 8:30 a.m. return, Thursday returns, Judge Stenger listed for Alamosa, five days in 13-40-111, "Indigenous Peoples Day" in Rule 306(a)(2), virtual appearance "without" approval, a transposed Courtroom B code, "two weeks" in 13-40-113.5(2), a transposed self-help phone, Ms. Mizell's office in Del Norte, a "weekly" clinic, "is a defense" in 13-40-110, ten or fewer homes in the mediation exception, mediation "in Rio Grande County" court ordered, $40 in (a.5), $15 for each added paper in 105.5, a server 21 or older, forty-five days in 13-40-115(3), $300 in (gg), cooking utensils dropped from 38-20-102(3)(a), ten days' notice in 38-20-116, seven days before a writ is executed, the plaintiff's property in 13-6-411.5(2), ten days in Rule 504(a), $25 in (b.5), an "unsigned" response in Rule 507, exhibits returned to a party without an attorney), and three pieces present only in annotations (title 13's "An actual appearance always cures a", title 30's "This section is penal and must be", the Rule 304 comment on 304(g)), each confirmed present in the raw file first. The builder checks that every id a row names exists, that no id is already merged, that only the two unit courts are used, and that every notes field ends with "Drafted 2026-12-05; no independent check yet." exactly once; `check-court-research.py CO` passes (151 courts, 725 rule rows). Tools: `~/court-corpus-build/CO/tools/fetch-rio-grande.sh`, `build-rio-grande-staging.py` (with `--negative-test`; adapted from `build-las-animas-staging.py`) and `rio-grande-rows.py` (statute, rule and federal pieces copied from `las-animas-rows.py`, pieces of VERIFIED rows; the 12th JD order pieces from the VERIFIED `crt-co-12jd-*` and `crt-co-alamosa-*` rows; the rest read for this unit; rule wording adapted from the VERIFIED Las Animas, Alamosa and Chaffee rows).

### Saved (`~/court-corpus-build/CO/courts/rio-grande/`, URL, UTC time and SHA-256 in `SOURCES.txt`)
- 15 requests through `tools/fetch-rio-grande.sh`, one at a time, 2026-12-05 09:24:16-09:26:30 UTC, all to www.coloradojudicial.gov; every one answered 200, with no bot page, block, CAPTCHA or redirect (`FAILURES.txt`: nothing failed, no host blocked; a one-line summary is appended). Text in `rio-grande/txt/` (HTML through `tools/h2t.py`, with each page's links).
- coloradojudicial.gov: `rio-grande-county.html` (topic 72), `location-rio-grande.html`, `judges-staff.html`, `virtual-courtrooms.html`, `webex-links-rio-grande.html` (the county page's "Rio Grande County WebEx Links"; byte for byte the same page, not used further), `advisements-local-procedure.html` and `faq.html` (both "This page is currently under construction"), `court-business-resources.html` (the San Luis Valley attorney list and truancy materials), `self-help.html`, `legal-clinics.html`, `collections-d12.html`, `cjo-list-p0.html` and `cjo-list-p6.html`, and the first results pages of site searches with the working `search_api_fulltext` parameter for "Rio Grande eviction" (32 results) and "Rio Grande small claims" (98 results). The results are statewide or unrelated (the Sherlocks page, Garate, ELDF reports, tenant FAQs, water divisions); no Rio Grande eviction or small claims page, notice or order. The searches are no evidence that nothing is published; "not published" rests on the pages read.
- **No PDFs or scans** were fetched, so nothing needed `pdftotext` or OCR. The 12th JD orders used (2003-06, 2011-04, 2017-01, 2021-01, 2005-06, 2017-02) are the Alamosa unit's saved copies and checked text (`alamosa/txt/`), and the Eviction Clinic slides are its `fed-clinic-slides.pdf`.
- **Order listing:** Rio Grande's page 0 and page 6 have the same media links as the Alamosa unit's saved pages 0 and 6, both list seven pages, and every one of the 63 orders on Alamosa's seven pages is tagged for all six counties, so the listing is district-wide; pages 1-5 weren't fetched and no order was fetched again.
- **Not fetched:** listing pages 1-5, Cases of Interest, Jury, Bond Hearing Schedule, Probation, the truancy materials, the attorney list (media/14263), the clinic flyers, Find a Mediator, the interpreter, records, ADA and transcript pages, the Spanish page and the other 12th JD county pages (later units). The statewide E-Filing for Non-Attorneys page is the Douglas unit's copy (`eagle/txt/e-filing-non-attorneys.txt`).
- **The sheriff:** no official page fetched (the county page and its location, Judges and Staff, virtual, collections, self-help, legal clinics, business resources, advisements, FAQ and order pages) links the Rio Grande County Sheriff's Office or Rio Grande County's own site, and the Alamosa unit's saved 12th JD pages don't either. No domain was guessed and nothing was fetched outside coloradojudicial.gov. Lead for Claude Code (Chrome).

### Findings
- **Filing:** Rio Grande Combined Court, 925 6th Street, Room 204, Del Norte 81132; 719-657-3394; riograndeclerk@judicial.state.co.us (the location's and the Clerk of Court's; no page names email for filing). Hours on the location and county pages are Monday-Friday 8-4 ("except for State Holidays"); 12th JD AO 2011-04 and 2021-01 open the courts and counters 8-noon and 1-4, and the course uses those. No post office box or separate mailing address. No fax filings (AO 2003-06); pro se paper filings scanned free (AO 2017-01). Clerk of Court Marisol Hernandez. The county page announces the district closure on December 24 and 25, 2026 (a Thursday and Friday).
- **Payments:** in person at 925 6th Street 8-4, pay-by-phone 719-657-3394; mail to the courthouse by check or money order. There are two collections numbers: the D12 page's Collections Investigator (Alamosa, 719-589-4996 ext. 2, 8-5) and the county page's Collections Office (719-589-7626, 8-4). The $25 payment plan fee is for fines and fees at sentencing.
- **Returns:** "Rio Grande County Court Civil Return Dates are set on Wednesdays at 9:00 a.m." The 7-to-14-day window always holds a Wednesday. The seventh day before a Wednesday is a Wednesday, so the Monday-holiday squeeze (Chaffee) doesn't arise, Columbus Day included. A Wednesday holiday or closure moves service back to the Tuesday: a return on Wednesday, July 11, 2029 needs service by Tuesday, July 3, since July 4 falls on the seventh day before. No Wednesday from December 2026 through 2028 is a 24-11-101(1) holiday. The one-weekday docket squeezes differently: the latest Wednesday is 14, 13, 12, 9 or 8 days after a summons issued Wednesday, Thursday, Friday, Monday or Tuesday, so issuing on a Monday or Tuesday leaves 1-2 days to serve. For example, a summons issued Tuesday, January 5, 2027 has only January 13 in its window, so service is due January 6. The course: file Wednesday to Friday when the return is yours to fill in.
- **Judges:** County Court Judges John W. Stenger (Rio Grande; Courtroom B, code 2594 004 3624) and Jason Kelly (all six counties). The Judges and Staff page's "Magistrate" heading is empty. The virtual page's Courtroom Z "Magistrate 12th Judicial District Advisements" uses 2598 753 7910, the code the county page gives for "Judge Jason Kelly's WebEx room for Advisements". District: Chief Judge Amanda C. Hopkins, Judges Kim Cortez-Rodriguez, Michael A. Gonzales and Crista Newmyer-Olsen. Court Executive Jennifer Pacheco.
- **Remote:** the virtual page's prior-approval sentence (as in Alamosa, Las Animas and others); phone 720-650-7664 with each officer's code.
- **Self-help:** the self-help page names Lisa Mizell, (719) 589-7621, 12selfhelp@, with her office in the Alamosa Justice Center, and sends readers to the Alamosa County Self-Help page. Judges and Staff names Caitlin Mizell (same phone and email). The Legal Clinics page lists the Call4All monthly clinic for seniors and low-income individuals, and the business resources page has a San Luis Valley attorney list.
- **Mediation:** only the statewide Find a Mediator link; no order. The Alamosa clinic slides (linked through the Alamosa self-help page) say "in some counties" mediation is court ordered, without naming Rio Grande.
- **Small claims:** nothing published; whether small claims trials sit on the Wednesday docket isn't stated. The 12th JD orders on small claims recordings (2005-06) and pro se exhibits (2017-02) apply.

### Where a practice and a rule above don't mesh (each row quotes both; the rule above controls)
1. `crt-co-rio-grande-remote`: the virtual page's prior approval vs. C.R.S. 13-40-113.5(1)(a), (2) and 113(4)(c) in residential county court evictions (as in Alamosa, Las Animas, Clear Creek and others).
2. `crt-co-rio-grande-clerk-filing`: the statewide page's fee-waiver e-filing bar vs. 13-40-113.5(1)(b); whether they mesh is for the courts (as in the earlier units). The pages' 8-4 hours vs. the district orders' 8-noon and 1-4 is a difference within the court's own sources, not a conflict with a higher rule; the course uses the narrower hours.
3. `crt-co-rio-grande-sheriff-service-not-published` (no practice measured): stated as open questions for the courts, not conflicts: (h.5)(II)'s two readings for a co-tenant served in the same zone in the same operational period; whether the $35 is also due with the zone fee for the first paper (30-1-105.5(2)); whether a notice to quit is "other writ of process" under (a.5).
4. `crt-co-rio-grande-sheriff-writ-not-published` (no practice measured): (gg)'s $200 for service and execution together or for each, stated both ways in the course.
- Fits, not conflicts: the Wednesday 9:00 a.m. return with 13-40-111(1)'s 7-to-14-day window (every window holds a Wednesday); the Alamosa-held 12th JD orders with C.R.C.P. 305.5(o) (crt-co-12jd-filing-efiling-hours).

### Judgment calls
- "County Court Civil" is read as county court civil cases, evictions and money cases alike; the course puts the date and time on the summons, and the court's papers control.
- The returns course adds "file on a Wednesday, Thursday or Friday if you can" because of the one-weekday squeeze computed above. The backward count, 13-40-110(3.5) disclosure, service in hand after victim-survivor notice, another adult or a process server from the start, and the alias summons follow the VERIFIED Las Animas and Chaffee rows. The money case's 14 days are counted backward the same way.
- Sheriff rows without a sheriff source are drafted as statute-only rows, worded as the VERIFIED Las Animas rows (whole-house lien caution, the 38-20-102(3)(a) exempt list, the 38-20-116(1)-(2) steps, 13-40-122(4) quoted whole, the co-tenant readings and the 105.5(2) $35 question).
- There is no notice-to-quit or guides row, since nothing Rio Grande publishes states notice periods. So the CARES/1502 sentences aren't restated in a row (the statewide rows carry them; the shared sentences are in the rows file unused).
- There is no weapons or security row: `crt-co-12jd-courthouse-conduct` (2013-03, with 18-12-114.5) and `crt-co-12jd-devices` reach every courthouse in the district, and the clerk-filing notes point to them.
- Mail filing: no page names mail as a filing route. The course keeps a new eviction at the counter (13-40-112(2)), and a money or small claims complaint may be mailed to the street address, which is the address the Collections page gives for mailing payments, as in the VERIFIED Las Animas rows.
- No row sends the landlord to the clerk with questions or asks them to research the court. Contacts are given for filing, self-help and reconnecting to a remote hearing.

### Read for the rows (official 2026 C.R.S. text, annotations cut; C.R.C.P. from `rules/lexis/`, rule text only)
- C.R.S.: 13-6-407(2)(b), 410, 411.5, 501(5); 13-40-110, 111, 112, 113, 113.5, 115, 122 (whole); 24-11-101, 24-11-110; 30-1-104 (whole), 105.5, 106, 108, 109, 116; 30-10-515; 38-20-102(3)(a), 38-20-116.
- C.R.C.P.: 303.1, 304, 306, 312, 343, 355; 504, 507, 511, 515, 519.
- 12th JD orders 2003-06, 2005-06, 2011-04, 2017-01, 2017-02 and 2021-01 (Alamosa unit copies, as stated in the VERIFIED 12th JD rows).
- Not read, so no row states them: 12th JD 2014-02 (named only through `crt-co-12jd-which-orders-govern`), C.R.S. 13-22-311, 30-11-107(1)(t).

### Contacts (proposed in `rio-grande/CONTACTS-PROPOSED.csv`, not yet appended to `court-contacts-CO.csv`)
5 rows:
- Rio Grande County Court: clerk, self_help, courthouse;
- its Small Claims Division: clerk;
- a 12th JD district court courthouse row for the Rio Grande Combined Court.

There is no sheriff_civil row, since there is no sheriff source. The clerk row offers a new eviction at the counter only, with money and small claims complaints at the counter or by mail. `check-court-contacts.py CO` passes on a scratch copy with them appended (245 rows).

### Questions for the checkers
1. `crt-co-rio-grande-returns`:
   - Are the weekday counts (14, 13, 12, 9, 8 days; 7, 6, 5, 2, 1 days to serve) and both dated examples right under Rule 306(a)?
   - Is "file on a Wednesday, Thursday or Friday if you can" the right course?
   - Is reading "County Court Civil" as including evictions safe given the course?
2. `crt-co-rio-grande-returns`: is stating 13-6-501(5) because of the empty "Magistrate" heading and Courtroom Z sound, or too wide?
3. `crt-co-rio-grande-clerk-filing`: is mailing a money or small claims complaint to the street address (no mailing address published) the right course?
4. `crt-co-rio-grande-mediation-not-published`: is citing the Alamosa clinic slides through the Rio Grande self-help page's pointer the right width?

### Leads for Claude Code (not done in this unit)
- **Rio Grande County Sheriff's civil practice:** no official page links it. If Claude Code can find the county or sheriff site by an allowed route (Taylor's Chrome), sheriff rows (service fees, eviction service, writ, collection fees) can replace or add to the two statute-only rows. They would be measured against 30-1-104 to 116, 13-40-108, 111, 112, 122 and 38-20.
- Once these rows merge, notes-only fixes:
  - the VERIFIED Alamosa contact for the 12th JD district court clerk (line 150) says the Rio Grande court is a later unit;
  - `crt-co-12jd-which-orders-govern` could point to the Rio Grande rows.
- The Alamosa contact notes AO 2011-04's "Mineral court open 2nd and 4th Fridays, otherwise business at the Rio Grande court"; the Mineral County unit should check that line against 2011-04 and point to the Rio Grande contacts.
- The other 12th JD counties (Conejos, Costilla, Mineral, Saguache) share the same district listing; their units need no district rows unless a listing differs.

### Search-redo changes: independent check applied (2026-12-05)
Report: `check-redo-serious-2026-12-05.md`. 1 SERIOUS and 11 MINOR; all 44 fixes applied to 12 VERIFIED rows.

**Serious, Broomfield FED advisement:** the advisement says "Send your Answer and filing fee". A tenant pays no fee to answer an eviction (C.R.S. 13-32-101(1)(c)(V), read by Claude Code; 13-40-113.5(1)(c)(II)). The row now says the statutes control, and the course says not to treat an answer as defective for lack of a fee. The 2021 order's paragraph 1 now reads "all" FED and money cases.

**Minor:**
- **Jefferson small claims:** the brochure is measured against C.R.C.P. 520(b) and 345(c).
- **Teller returns:** the course adds the 38-12-1502(1) 30-day filing wait and a path for a property in a housing program without a covered mortgage.
- **Eagle, Lake and Summit small claims and mediation rows:** the 5th JD overview is cited, and 13-22-311(1) and (4) are stated.
- **Clear Creek small claims and mediation rows:** the 5th JD volunteer mediator sentence is added.
- **crt-co-adams-sc-no-local-info:** now states the 17th JD's May 29, 2020 mandatory mediation order for Adams money cases, which excludes evictions.

**New row, staged:** the checker drafted `crt-co-adams-money-mediation-2020`. It is in `staging/court-adams-money.csv` (NEEDS_REVIEW) and needs independent check rounds before it merges.

**Lead:** no row covers a Broomfield money case. Broomfield's money-case advisement and paragraph 9 of the 2021 order belong in one.

### Adams money mediation row: round 1 applied (2026-12-05)
`check-adams-money-2026-12-05-r1.md`: MINOR. All 14 edits are applied, and effective_date is set to 2020-05-29. The fixes:
- **Default:** default applies to the defendant only.
- **13-22-311(1):** its full compelling-reasons example and its abuse bar.
- **Statute and order:** the statute controls only through the abuse bar and (4), not over the order's cost split.
- **Course:** follows the 2020 order unless the case papers say otherwise.
- **Wording:** in `rule` and the notes.

Lead: crt-co-adams-sc-no-local-info also says "linked only from".

### Adams money mediation row: round 2 applied (2026-12-05)
`check-adams-money-2026-12-05-r2.md`: 2 MINOR, 0 serious; 6 edits applied.
- **ODR fee:** the $120 is now the order's 2020 rate, since ODR fees are set by supreme court order (13-22-305(3)) and may differ today.
- **Objection motion:** while it is pending, keep to the order's deadlines.

### Rio Grande: round 1 applied (2026-12-05)
Report: `check-rio-grande-2026-12-05-r1.md`. 4 OK, 4 MINOR, 0 serious; all 8 staging edits and 1 contact edit are applied.
- **Small claims:** the row now lists every holiday itself: 24-11-101(1)-(2) plus Rule 306(a)(2)'s Columbus Day and closed days, since the trial day isn't published.
- **Returns:**
  - a summons issued the day before a Wednesday holiday must be served that same day;
  - an emergency closure on the return day continues the return (24-11-110).
- **Mediation:** the quote pieces are back in the statute's order.
- **Payment types:** these belong to the Collections office in Alamosa, not the Rio Grande window. The row and contact line 242 are corrected.

### Adams money mediation row: round 3, rule 80 read, merge (2026-12-05)
`check-adams-money-2026-12-05-r3.md`: OK, no edits. Claude Code read 13-22-305(3) and 311(1) and (4). The row is VERIFIED and merged, and the staging file is removed. crt-co-adams-sc-no-local-info now says "linked from" instead of "linked only from".

### Prowers and the 15th JD: drafting (2026-12-05)
Phase 4, unit 31 (busiest first): Prowers County Court (the Prowers County Combined Court in Lamar) and its Small Claims Division, with the 15th Judicial District, District Court (Baca, Cheyenne, Kiowa and Prowers), which is new in this unit and so gets district rows. The Prowers order listing is empty, so the district layer is the which-orders row and the district's transcript handout. No official page read links the Prowers County Sheriff, so the sheriff's practice isn't stated; two sheriff rows give only the statutes and the course, filed under the court as in the earlier units. 10 rows in `staging/court-prowers.csv`, all NEEDS_REVIEW, last checked 2026-12-05, district rows first:
- district layer, 15th Judicial District, District Court: 2 (`crt-co-15jd-which-orders-govern`, `crt-co-15jd-transcript-requests`);
- court layer, Prowers County Court: 7 (`crt-co-prowers-clerk-filing`, `-returns`, `-remote`, `-self-help`, `-mediation-not-published`, `-sheriff-service-not-published`, `-sheriff-writ-not-published`);
- court layer, its Small Claims Division: 1 (`crt-co-prowers-sc-not-published`).

Every quote was machine-checked against the saved text (each piece split on `[...]`, whitespace collapsed, curly quotes and dashes folded, Unicode compatibility folding, a hyphen at a line break joined), with case annotations cut out first (Lexis rule files after their "Annotations" heading; C.R.S. ANNOTATION blocks to the next section heading): 165 pieces, 0 missing, none matched only without spaces. Every phrase the `rule` fields put in single quotes was also checked to be in the row's own quote. 40 planted negative tests were all caught: near misses on every row (Division D for the Chief Judge, a transposed Court Executive number, Bent County among the 15th JD counties, "Indigenous Peoples Day" in Rule 306(a)(2), audio "will be provided", a transcript started before the deposit, Suite 100 for the Prowers clerk, parties allowed to listen in CJD 05-03, audio copies usable as the official record, 42 days to docket in 411(a), a 4:00 p.m. close, a transposed fax number, American Express at the window, a $35 payment plan fee, a transposed Clerk of Court number, Thursday returns, 9:30 a.m. returns, five days in 13-40-111, "Freedom day" in 24-11-101, virtual appearance "without" approval, a transposed Courtroom A code, the 415-655-0001 number, a transposed coordinator number, 8929 on the 2024 list, "is a defense" in 13-40-110, ten days in 13-22-311(1), "the court" unpaid in 13-22-311(4), $15 for each added paper in 105.5, a Sheriff link in the Quick Links, forty-five days in 13-40-115(3), $300 in (gg), cooking utensils dropped from 38-20-102(3)(a), ten days' notice in 38-20-116, the plaintiff's property in 13-6-411.5(2), ten days in Rule 504(a), an "unsigned" response in Rule 507), and three pieces present only in annotations (title 13's "An actual appearance always cures a", the Rule 304 comment on 304(g), title 30's "This section is penal and must be"), each confirmed present in the raw file first. The builder checks that every id a row names exists, that no id is already merged, that only the three unit courts are used, and that every notes field ends with "Drafted 2026-12-05; no independent check yet." exactly once; `check-court-research.py CO` passes (151 courts, 736 rule rows). Tools: `~/court-corpus-build/CO/tools/fetch-prowers.sh`, `build-prowers-staging.py` (with `--negative-test`; adapted from `build-las-animas-staging.py`) and `prowers-rows.py` (statute, rule and directive pieces marked `SP_*` copied verbatim from the quote fields of the VERIFIED Las Animas, 3rd JD and 14th JD rows; the rule text of the two sheriff rows and the small claims row is the VERIFIED Las Animas rows' with only the court facts changed, each change asserted in the generator; the Prowers, 15th JD, CJD 05-03 and 13-22-311 pieces were read for this unit).

### Saved (`~/court-corpus-build/CO/courts/prowers/`, URL, UTC time and SHA-256 in `SOURCES.txt`)
- 21 requests through `tools/fetch-prowers.sh`, one at a time, 2026-12-05 09:38:16-09:42:49 UTC, all to www.coloradojudicial.gov; every one answered 200, with no bot page, block, CAPTCHA or redirect (`FAILURES.txt`: nothing failed; a one-line summary is appended). Text in `prowers/txt/` (HTML through `tools/h2t.py`, with each page's links; PDFs through `pdftotext -layout`).
- coloradojudicial.gov: `prowers-county.html` (topic 56), `location-prowers.html`, `judges-staff.html`, `virtual-courtrooms.html` (the same bytes as `livestream-virtual.html`, the county page's "webex and livestream" link), `collections-d15.html`, `cjo-list-p0.html` (the Chief Judge Orders and Directives page for Prowers: the order view block has no rows and no media links), `15jd-prowers.html` (the weekend bond hearing page: Saturday at 4:00 p.m.), `cases-interest.html` (empty), `probation.html`, `jury-information.html`, `sherlocks.html` (statewide Self-Represented Litigant Coordinators page), `holidays.html` (the 2027 closure list), `transcript-request-6588.pdf` (media/6588, the county page's "To request a transcript" link; saved without an extension and renamed, its SOURCES.txt line renamed to match, SHA-256 unchanged).
- **Site searches** (`?search_api_fulltext=`, first results pages only): "Prowers eviction" (9 results: the Sherlocks page, FED_Filings.xlsx, the 2021 FAQs for Tenants, ELDF funding tables and reports, two self-help center contact lists), "Prowers small claims" (29: records request, Trial Courts by County, Sherlocks, Water Division 2 files, the two contact lists, 02SC87.doc, two ODR brochures), "15th Judicial District" (290: 15th JD vacancy, applicant and Chief Judge appointment notices and the four 15th JD bond hearing pages) and "15th judicial district local rules" (45: statewide and water court pages; nothing 15th JD). Fetched from the results: the 2021 FAQs for Tenants (`faqs-tenants-2021.pdf`) and both contact lists (`contact-list-public-2024-09.pdf`, `self-help-centers-2023-08.pdf`). Not fetched: the spreadsheets and ELDF files (data, not rules), the water court and vacancy pages, the ODR brochures and 02SC87.doc (statewide). A search finds pages only; no row cites one, and "none found" is evidence of nothing.
- **No scans:** every PDF has a text layer, so no OCR was needed.
- **Read from other copies, not re-fetched:** the statewide E-Filing for Non-Attorneys page (`eagle/txt/e-filing-non-attorneys.txt`); CJD 05-03 as amended effective November 1, 2026 (`CO/rules/cjd/CJD_05-03_amended_eff_2026-11-01.pdf`, section VI.D).
- **Not fetched:** JDF 4, Find a Mediator, Request an Interpreter, Records Request, FAQs, ADA and online payment pages (statewide), the Baca, Cheyenne and Kiowa County pages (later units), the Spanish page.
- **The sheriff:** no official page fetched (the county page, location, Judges and Staff, virtual, collections, jury, probation, Cases of Interest, 15th JD - Prowers and order pages, the Sherlocks page and the transcript handout) links or names the Prowers County Sheriff's Office or Prowers County's own site, and the searches list none. No domain was guessed and nothing was fetched outside coloradojudicial.gov. Lead for Claude Code (Chrome).

### District orders (the 15th JD listing for Prowers)
- The Chief Judge Orders and Directives page for Prowers (topic 56) lists no orders: its order view block is empty (the Las Animas listing, same page structure, has four rows and four media links there). As in the Adams and Broomfield units, an empty listing isn't stated as proof that no order exists; the which-orders row says the page "lists no orders" and the course follows the court's papers.
- No local rules are linked. The one district document is the transcript handout "How to Request a Hearing Transcript, 15th Judicial District" (media/6588; PDF metadata author Diane Crow, created February 24, 2025; undated on its face): JDF 4; file by mail, delivery or email (Prowers: 301 S. Main Street, Suite 300; Becky.fletcher@); a transcriber's estimate, a deposit before work starts, payment before delivery; "Requests for audio CDs or Tapes of the hearing will not be provided per CJD 05-03." Row: `crt-co-15jd-transcript-requests`.
- No 15th JD order or page on evictions, small claims, filing, fees, closures, mediation, remote appearances, devices or weapons.

### Findings
- **Filing:** Prowers County Combined Court, 301 S. Main, Suite 300, Lamar 81052; 719-336-7424; hours Monday-Friday 8:00 a.m.-12:00 p.m. and 1:00-5:00 p.m.; fax 719-361-8022 ("*****NEW FAX NUMBER*****"), with no statement that pleadings may be faxed or emailed; no separate mailing address. Clerk of Court, Jury Commissioner and Probate Registrar Becky Fletcher (719-336-8947). Both the county and location pages say "Please contact the court at 719-336-7424 for instructions on proceeding with court business." (quoted in notes only; no course depends on a call).
- **Payments:** the window Monday-Friday 8-5, closed 12-1 (check, cash, money order, Visa, Master Card, Discover); pay by phone 719-336-7424; mail by check or money order to the courthouse; Collections Investigator's Office, Suite 100, 719-336-8314, fax 719-336-8349. The $25 payment plan fee is for fines and fees at sentencing.
- **Returns:** "Prowers County Court Civil return dates are set on Tuesdays at 9:00 a.m." A one-weekday docket: the seventh day before a Tuesday return is the Tuesday a week earlier, so a Monday holiday doesn't squeeze it the way a Monday docket is squeezed (Chaffee), but two squeezes do arise: a summons issued on a Monday has only the Tuesday 8 days out, so service is due the next day (March 1, 2027 issue, March 9 return, service by March 2); and when a Tuesday is a legal holiday (next: July 4, 2028), a summons issued from the Wednesday two weeks before through the Monday of the week before has no working Tuesday in its window (June 21-26, 2028), and a June 27, 2028 summons uses July 11 with service due Monday, July 3 (the seventh day before is the holiday). Days to serve by issue day: Tuesday 7, Wednesday 6, Thursday 5, Friday 4, Monday 1.
- **Judges:** County Court Judge Lane Porter (Courtroom A); District Court Chief Judge Tarryn L. Johnson (Division J) and District Court Judge Mike Davidson (Division D), all four counties; Court Executive and ADA Coordinator Diane Crow (719-336-8946); a "Magistrate" heading with no one listed.
- **Remote:** the virtual page's prior-approval sentence (as in Lake, Moffat, Summit, Clear Creek, Las Animas); Courtroom A meeting code 2599 570 6021; phone 720-650-7664 plus the code.
- **Self-help:** Self-Represented Litigant Coordinator and Family Court Facilitator Richard Chandler, richard.chandler@, 719-336-8929 (Judges and Staff and Sherlocks pages), all four counties; no hours or room. The Judicial Branch's self-help centers lists (August 2023 and September 2024 files) give 719-336-8928.
- **Mediation:** only the statewide Find a Mediator link; no order.
- **Small claims:** nothing published; whether small claims trials sit on the Tuesday civil docket isn't stated.
- **2021 FAQs for Tenants** (statewide, August 2021, COVID-era CDC moratorium and 30-day notice period now expired): not a Prowers document; no row; noted in the self-help row.

### Where a practice and a rule above don't mesh (each row quotes both; the rule above controls)
1. `crt-co-prowers-remote`: the virtual page's prior approval vs. C.R.S. 13-40-113.5(1)(a), (2) and 113(4)(c) in residential county court evictions (as in Lake, Moffat, Summit, Clear Creek and Las Animas).
2. `crt-co-prowers-clerk-filing`: the statewide page's fee-waiver e-filing bar vs. 13-40-113.5(1)(b) (whether they mesh is for the courts, as in Summit, Clear Creek and Las Animas).
3. `crt-co-15jd-transcript-requests` (conditional): the handout's "audio ... will not be provided per CJD 05-03" and CJD 05-03 VI.D.2(b) (audio copies not the official record) vs. C.R.S. 13-6-410's tape recording as the small claims transcript on a nominal fee. Read together, the recording can go up with the record without a copy to a party, and the handout fits; so far as either would keep a small claims appellant from using the recording as the transcript, the statute controls (as `crt-co-14jd-cjo-19-02-audio` with 19-02). The handout fits CJD 05-03 VI.D (a district may choose not to sell audio; transcripts start after payment arrangements) and C.R.C.P. 411(a)-(b).
4. `crt-co-prowers-sheriff-service-not-published` (no practice measured): stated as open questions for the courts, not conflicts: (h.5)(II)'s two readings for a co-tenant served in the same zone in the same operational period; whether the $35 is also due with the zone fee for the first paper (30-1-105.5(2)); and whether a notice to quit is "other writ of process" under (a.5).
5. `crt-co-prowers-sheriff-writ-not-published` (no practice measured): (gg)'s $200 for service and execution together or for each, stated both ways in the course.
- Not a conflict with a rule: the self-help number (8929 on both current pages; 8928 on the 2024 and 2023 lists). The course uses 8929 and the email.

### Judgment calls
- "County Court Civil" is read as county court civil cases, evictions and money cases alike; the course puts the date and time on the summons, and the court's papers control.
- The return-date course: 9:00 a.m. on the latest Tuesday in the 7-to-14-day window that isn't a legal holiday under 24-11-101 or Rule 306(a)(2) or a closed day; file on a Tuesday if possible, avoid a Monday filing, and in the two weeks before a Tuesday holiday file on the Tuesday a week before it or later; another adult or a process server as the surer server from the start; service in hand after victim-survivor notice; the 13-40-110(3.5) disclosure; an alias summons if service fails; the money case's 14 days counted backward the same way. Rule 306(a)(2)'s second Monday in October stays a holiday for the count although the Judicial Branch's 2027 closure list doesn't close for it (the Chaffee round 1 lesson).
- The transcript handout is a district row (district layer) though it isn't a chief judge order: it is the district's CJD 05-03 VI.D procedure, linked from the county page, and it reaches every 15th JD county.
- Mediation row adds C.R.S. 13-22-311(1), (3), (4) (court referral; abuse bar; five-day objection; continuance only on the mediator's and parties' notice; no denial for not paying the mediator), read for this row.
- Sheriff rows without a sheriff source: drafted as statute-only rows, as in Las Animas; the lien text carries the whole-house caution, the 38-20-102(3)(a) exempt list, the 38-20-116(1)-(2) steps and 13-40-122(4) whole; the zone-fee sentence is Las Animas round 3's. The course doesn't send the landlord to the clerk; it says to read the fee table posted in the sheriff's office (30-1-108) and ask for a certified fee bill (30-1-109).
- No notice-to-quit or guides row: nothing Prowers publishes states notice periods, so the CARES/1502 sentences aren't restated; the statewide rows carry them. The statewide 2021 FAQs for Tenants isn't a Prowers court paper.
- No weapons, devices or security row: no 15th JD order is listed, so 18-12-105.3, 18-12-114.5 and 18-9-117 aren't restated.
- No row sends the landlord to the clerk with questions or asks them to research the court; contacts are given for filing, transcripts, self-help and reconnecting to a remote hearing.

### Read for the rows (official 2026 C.R.S. text, annotations cut; C.R.C.P. from `rules/lexis/`, rule text only)
C.R.S. 13-6-407(2)(b), 410, 411.5; 13-22-311; 13-40-110, 111, 112, 113, 113.5, 115, 122 (whole); 24-11-101, 24-11-110; 30-1-104 (whole), 105.5, 106, 108, 109, 116; 30-10-515; 38-20-102(3)(a), 38-20-116. C.R.C.P. 303.1, 304, 306, 312, 343, 355, 411; 504, 507, 511, 515, 519. CJD 05-03 (amended effective November 1, 2026) VI.D. The 15th JD transcript handout (media/6588). Not read, so no row states them: JDF 4, CJD 05-03's appendices and other sections, C.R.C.P. 121 § 1-25.

### Contacts (proposed in `prowers/CONTACTS-PROPOSED.csv`, not yet appended to `court-contacts-CO.csv`)
7 rows: 15th JD district court clerk, self_help, courthouse (Prowers County Combined Court); Prowers County Court clerk, self_help, courthouse; Small Claims Division clerk. No sheriff_civil row (no sheriff source). No contact offers mail for a new eviction (the clerk rows: a new eviction at the counter; money and small claims also by mail; no fax or email filing, the transcript handout's email for transcript requests only). `check-court-contacts.py CO` passes on a scratch copy with them appended.

### Questions for the checkers
1. `crt-co-prowers-returns`: are the Tuesday-docket counts right (days to serve by issue day; the July 4, 2028 example; the Monday filing), and is the course safe under Rule 306(a)?
2. `crt-co-15jd-transcript-requests`: is the handout measured right against CJD 05-03 VI.D and C.R.S. 13-6-410, and is a district-layer row the right place for a handout that isn't an order?
3. `crt-co-15jd-which-orders-govern`: is "lists no orders" stated at the right width for an empty order view?
4. `crt-co-prowers-self-help`: is the 8928/8929 difference handled right?
5. `crt-co-prowers-mediation-not-published`: is the 13-22-311 sentence stated as the statute words it?

### Leads for Claude Code (not done in this unit)
- **Prowers County Sheriff's civil practice:** no official page links it. If Claude Code can find the county or sheriff site by an allowed route (Taylor's Chrome), the sheriff rows (service fees, eviction service, writ, landlord lien if published, collection fees) can replace or add to the two statute-only rows, measured against 30-1-104 to 116, 13-40-108, 111, 112, 122 and 38-20.
- **Baca, Cheyenne and Kiowa units:** the transcript handout and the which-orders row cover them; check each county's own listing (it may not be empty) and its return days (Kiowa's collections window is Monday-Thursday).
- **Statewide 2021 FAQs for Tenants** (sites/default/files/2023-10/FAQs for Tenants English y Español 8.9.21.pdf) is still on the site and found by an eviction search; its CDC moratorium and 30-day notice answers expired in 2021. A statewide row could note it as outdated (as the Clear Creek sheriff's 2021 eviction information row does for a county).
- The self-help centers list's 719-336-8928 for Baca, Kiowa and Prowers may be stale; earlier units' self-help contacts drawn from that list could be compared with the current Judges and Staff pages.

Claude Code checked the Prowers Chief Judge Orders page (topic=56) in Chrome on 2026-12-05. It is empty there too: the page heading shows and no orders are listed. The plain fetch was not hiding content.

### Rio Grande: round 2 applied (2026-12-05)
Report: `check-rio-grande-2026-12-05-r2.md`. 6 OK, 2 MINOR, 0 serious; all 8 edits applied.

Returns row:
- **The week two weeks before a Wednesday holiday:** a Wednesday summons must be served the same day, and Thursday-Tuesday summonses have no open Wednesday at all. First seen in June 2029. The course now says to file the following week.
- **Monday summons:** one day to serve in a holiday week.
- **AO 2016-06:** now quoted. Its "next available date" yields to 24-11-110, so the landlord follows both.

Both rows: a spurious `[...]` is removed from the 24-11-101 quote.

Leads:
- co-rule-306-a-time-computation: a court closure on the Friday before a Saturday holiday counts only through the closed-day clause.
- crt-co-12jd-ao-2016-06-closures could say 24-11-110 controls.

### Rio Grande: round 3, rule 80 reads, merge (2026-12-05)
`check-rio-grande-2026-12-05-r3.md`: 7 OK, 1 MINOR, 0 serious; its 1 edit is applied.

The fix: round 2's "the court may still continue the case (13-40-115(1))" is replaced with what 24-11-110 says. 115(1)'s continuance is only for posting-only service.

Checks before merging:
- The round 3 checker recomputed the calendar through 2030.
- Rule 80 read: Claude Code read 13-40-115(1) and 24-11-110 against the change.
- Spot-check: five rules, all matching.

Result: all 8 rows are VERIFIED and merged, and the staging file is removed. Rio Grande County Court and its Small Claims Division are RESEARCHED.

### Prowers and the 15th JD: round 1 applied (2026-12-05)
Report: `check-prowers-2026-12-05-r1.md`. 5 OK, 5 MINOR, 0 serious; all 18 staging edits and 1 contact edit are applied.
- **Returns:**
  - Thanksgiving added to the holiday list.
  - The week before July 4, 2028: a Monday summons must be served the same day, and Wednesday-Friday summonses get one day fewer.
  - 24-11-110 continues a return when the court is closed that day.
- **Small claims:** the row now carries the full 24-11-101(1)-(2) holiday list plus Columbus Day, and says the pages don't publish fax or email filing (rather than that it's barred). For an appeal, request a transcript unless the court accepts the recording.
- **Transcripts:** CJD 05-03 VI.D.3(a) allows ADA requests case by case. JDF 4 is the fallback within Rule 411(b)'s 42 days.
- **Mediation:**
  - "if" in place of "only if";
  - (1)'s availability clause and its compelling-reasons example;
  - the five-day objection.
- **Which orders govern:** the empty listing isn't proof that no order exists. The notes record the Chrome check.

### Prowers and the 15th JD: round 2 applied (2026-12-05)
Report: `check-prowers-2026-12-05-r2.md`. 6 OK, 4 MINOR, 0 serious; all 7 edits are applied.

**Round 1 was applied short.** Claude Code's apply script read only "Replace:" and "In `field`, replace:", so it silently skipped round 1's five edits labeled "Replace (quote):", "Replace (citation):" or "Replace (notes):". As a result, three rows stated things their quotes didn't support. Round 2 caught this and re-proposed the four quote and citation edits; the notes edit isn't needed, since the Chrome check is in this log.

The script now:
- reads "Replace (field):";
- refuses to write if it finds any replace marker it can't parse.

Every other check report today used the recognized forms, so no earlier unit is affected.

Round 2's own fixes:
- **Transcripts:** the quote now carries D.3(a)'s ADA sentence.
- **Mediation:** the quote now carries 13-22-311(1)'s compelling-reasons sentence.
- **Small claims:** the 24-11-101(1)-(2) pieces are in the quote and the citation.
- **Returns:**
  - December 25, 2029 and January 1, 2030 are back-to-back Tuesday holidays: file December 26, 2029 or later.
  - A spurious `[...]` is removed.

### Prowers and the 15th JD: round 3, rule 80 reads, merge (2026-12-05)
`check-prowers-2026-12-05-r3.md`: 9 OK, 1 MINOR, 0 serious. The one edit drops research-process words ("later units") from `crt-co-15jd-which-orders-govern`, and it is applied. The checker confirmed that every edit from rounds 1 and 2 is in the text, including round 1's skipped edits that round 2 re-applied.

Rule 80 reads by Claude Code:
- CJD 05-03 VI.D.3(a)'s ADA sentence, read in the saved PDF: word for word.
- The weekdays of the dated examples: July 4, 2028, December 25, 2029 and January 1, 2030 are Tuesdays; the October 26, 2027 trial means serving by Friday, October 8, with Columbus Day on October 11.

The spot-check of five rules all matched. All 10 rows are VERIFIED and merged, and the staging file is removed. The 15th JD District Court, Prowers County Court and its Small Claims Division are RESEARCHED.

Lead applied: `crt-co-22jd-which-orders-govern` loses the same kind of research-process words ("a later unit", "for the Dolores unit"); what it claims is unchanged.

### Grand: drafting (2026-12-05)
Phase 4, unit 32 (busiest first): Grand County Court (the Grand County Judicial Center in Hot Sulphur Springs, 14th JD) and its Small Claims Division. No district rows: the `crt-co-14jd-*` rows are VERIFIED from the Moffat unit, Grand's order listing (topic 32) has the same nine orders, and the three orders refetched (19-03 Amended, 2025-02, 2022-08) are byte-identical to the Moffat copies; no 14th JD order those rows miss was found. No official page read links the Grand County Sheriff, so the two sheriff rows give only the statutes and the course, filed under the court as in Rio Grande and Prowers. 10 rows in `staging/court-grand.csv`, all NEEDS_REVIEW, last checked 2026-12-05:
- court layer, Grand County Court: 8 (`crt-co-grand-clerk-filing`, `-returns`, `-remote`, `-self-help`, `-mediation-not-published`, `-eviction-resources`, `-sheriff-service-not-published`, `-sheriff-writ-not-published`);
- court layer, its Small Claims Division: 2 (`crt-co-grand-sc-wednesday-returns`, `crt-co-grand-sc-handout-2011`).

Every quote was machine-checked against the saved text (each piece split on `[...]`, whitespace collapsed, curly quotes and dashes folded, Unicode compatibility folding, a hyphen at a line break joined), with case annotations cut out first (Lexis rule files after their "Annotations" heading; C.R.S. ANNOTATION blocks to the next section heading): 267 pieces, 0 missing, none matched only without spaces. The builder also checks that every phrase the `rule` field puts in single quotes is in the row's own quote (it caught three on the first run, fixed: a file name, the Gupta letter's "should consider", and the handbook title, which has no comma on the page). 39 planted negative tests were all caught: near misses on every row (clerk hours to 4 PM, PO Box 129, a document "filed when received", ext. 9 for phone payments, Heather Harms listed for Moffat, the party name in 22-08's subject line, a 2 p.m. lunch close, Tuesday civil returns, 9-4 return hours, five days in 13-40-111, a Columbus Day closure line on the 2027 list, "Freedom day", "WRONG NAMES" in 2025-02, virtual appearance "without" approval allowed, a transposed Courtroom 1 code, a Courtroom 2 meeting code, ext. 3 for self-help, a transposed meeting number, Stella Munoz for Grand, a "25-03" mediation order, "is a defense" in 13-40-110, "the court" unpaid in 13-22-311(4), the ERAP document dated 8/13/22, rental assistance "after filing", 60 days in 9058(c), the Sheriff's "Office" in 19-03, $15 in 105.5, forty-five days in 13-40-115(3), $300 in (gg), cooking utensils dropped from 38-20-102(3)(a), Thursday small claims returns, the plaintiff's property in 13-6-411.5(2), ten days in Rule 504(a), recordings "available" in the district, a 2016 handbook, sixty days in Rule 515(d), a part-time student), and two pieces present only in annotations (title 13's "An actual appearance always cures a", title 30's "This section is penal and must be"), each confirmed present in the raw file first. The builder checks that every id a row names exists, that no id is already merged, that every id starts `crt-co-grand-`, that only the two unit courts are used, and that every notes field ends with "Drafted 2026-12-05; no independent check yet." exactly once; `check-court-research.py CO` passes (151 courts, 746 rule rows). Tools: `~/court-corpus-build/CO/tools/fetch-grand.sh`, `build-grand-staging.py` (with `--negative-test`; adapted from `build-prowers-staging.py`) and `grand-rows.py`. The statute, rule and federal pieces, and the rule text of the adapted rows, are read at build time from the VERIFIED rows' fields in court-rules-CO.csv (so they are the final checked text) and changed only by asserted one-time replacements: the sheriff rows and the mediation row from Prowers, the handbook row from Routt, the eviction resources row from Moffat; the clerk, returns, remote, self-help and Wednesday small claims rows were written for this unit, reusing the Routt, Moffat and Prowers wording.

### Saved (`~/court-corpus-build/CO/courts/grand/`, URL, UTC time and SHA-256 in `SOURCES.txt`)
- 18 requests through `tools/fetch-grand.sh`, one at a time, 2026-12-05 10:18:26-10:21:10 UTC, all to www.coloradojudicial.gov; every one answered 200, with no bot page, block, CAPTCHA, timeout or redirect (`FAILURES.txt`: nothing failed, no host blocked; a one-line summary is appended). Text in `grand/txt/` (HTML through `tools/h2t.py`, with each page's links; PDFs through `pdftotext -layout`).
- coloradojudicial.gov: `grand-county.html` (topic 32), `location-grand.html`, `judges-staff.html`, `virtual-courtrooms.html` (the same bytes as `livestream-virtual.html`), `collections-d14.html` (byte-identical to the Moffat and Routt copies), `cjo-list-p0.html` (nine orders, the same as Moffat's and Routt's), `cases-interest.html` (empty), `eviction-resources-2023-09.pdf` (the county page's "For Eviction Resources Click here"; the same text as Moffat's media/6701), `small-claims-handout.pdf` (byte-identical to the Moffat and Routt copies), `cjo-19-02.pdf` (the county page's link), `cjo-19-03-amended.pdf`, `cjo-25-02.pdf`, `cjo-22-08.pdf` (media/21446, 17444, 14194; byte-identical to the Moffat copies), `holidays.html` (byte-identical to the Prowers copy; the 2027 closure list).
- **Site searches** (`?search_api_fulltext=`, first results pages only): "Grand County eviction" (55 results), "Grand County small claims" (229), "14th Judicial District" (2022). The results are the Grand, Moffat and Routt county pages, statewide pages and files (Sherlocks, self-help forms, the 2021 FAQs for Tenants, ELDF reports and tables, FED_Filings.xlsx, Garate, legal resource day notices, water divisions, CJO 25-05 of another district) and 14th JD vacancy and appointment notices. None is a Grand or 14th JD eviction, small claims, mediation or order document beyond those read, so nothing more was fetched from them. No row cites a search; "none found" is evidence of nothing.
- **No scans:** every PDF has a text layer, so no OCR was needed.
- **Read from other copies, not re-fetched:** the statewide E-Filing for Non-Attorneys page (`eagle/txt/e-filing-non-attorneys.txt`); 15 U.S.C. 9058 (`CO/federal/`); 2023 CO 24 (`CO/opinions/`).
- **Not fetched:** orders 22-07 Amended, 21-08, 24-02, 24-01 and 21-6 (read or known by title in the Moffat unit; the listing is unchanged); the Jury, Probation, Weekend Bond Hearing, transcript, research request and blank form PDFs (JDF 74, 76, 77), the parenting class links, Find a Mediator, the interpreter, records, ADA and payment pages; the `/m/25-1` and `/m/25-2` virtual courtroom links and the self-help Webex link; the Moffat and Routt pages (earlier units).
- **The sheriff:** no official page fetched (the county page and its location, Judges and Staff, virtual, collections, Cases of Interest and order pages, the eviction resources document, the handbook and the three orders) links the Grand County Sheriff's Office or Grand County's own site; 19-03 Amended only names the "Grand County Sheriff’s Department" among the agencies that enforce it. No domain was guessed, no web search was made, and nothing was fetched outside coloradojudicial.gov. Lead for Claude Code (Chrome).

### Findings
- **Filing:** Grand County Judicial Center, 307 Moffat Avenue, PO Box 192, Hot Sulphur Springs 80451; 970-725-3357 (Clerk's Office ext. 7); Clerk of Court Heather J. Harms. Hours agree across the pages: 8:00-12:00 and 1:00-5:00 weekdays (county page twice; location page 8-5 closed noon-1; Collections 8-5 closed 12-1). Email filing to grandclerk@judicial.state.co.us with the same self-represented guidelines as Moffat and Routt, plus a second "If you are filing a document" list of the three clerks' addresses. Mailing address with PO Box 192 (Collections page for mailed payments).
- **Payments:** in person at 307 Moffat Avenue 8-5 (closed 12-1), by phone 970-725-3357 ext. 7, by mail (check or money order; no cash), online. The Collections Investigator Office is in Craig (Grand County hours Monday and Tuesday 8:30-5 and Thursday 8-noon), for payment arrangements.
- **Returns:** "Please note: Civil return dates are anytime 8:00 AM to Noon and 1 PM to 5:00 PM, Monday through Friday." Any weekday, so the latest return is normally the same weekday two weeks after issue, leaving 7 days to serve. Worked for every weekday issue date from December 7, 2026 through 2030: 7 days for 933 dates, 6 for 31 (a holiday on another weekday one or two weeks out: Thursday, November 4, 2027 serves by November 10; Tuesday, December 18, 2029 uses Monday, December 31 and serves by December 24), and 4 for 49, every one a Monday summons one or two weeks before a Monday holiday (Monday, January 4, 2027: return Friday, January 15, serve by January 8; Monday, January 11, 2027: return January 25, serve by Friday, January 15). Filing on the Tuesday instead gives 7 days in every 4-day case. No squeeze below 4 days. The Friday closures before Saturday holidays are published only for 2027 (June 18, December 24, December 31); later ones (for example Friday, November 10, 2028) were assumed for the count and are stated as assumed in notes.
- **Judges:** County Court Judge Nicholas Catanzarite (Courtroom 2; a Join Virtual Courtroom link, no meeting code published); District Court Judge Mary C. Hoak (Courtroom 1, 2598 324 6432); Magistrate Jennifer M Wright and District Judges Brittany A. Schneider (Chief) and Billy-George Hertzke for all three counties.
- **Remote:** the virtual page's prior-approval sentence (as in Moffat and Routt); phone 720-650-7664 plus the code.
- **Self-help:** "Free Self Help program" at 970-725-3357 ext. 7; Linda Manguso for Grand County; 14SelfHelp@; Webex or phone meeting 2591 679 6541; Family Court Facilitator Susan Ritschard (Wednesdays, ext. 3; family cases).
- **Eviction resources:** the same 2021 ERAP document as Moffat's.
- **Mediation:** only the statewide Find a Mediator link; no order; the small claims line states no mediation (unlike Routt's).
- **Small claims:** "Small Claims - All summons return dates are on WEDNESDAYS in person. Please review most recent Small Claims Handout." No time or courtroom. The fifteenth day before a Wednesday is a Tuesday: July 19, 2028 trial serves by Monday, July 3; January 9 and 16, 2030 trials serve by Monday, December 24 and Monday, December 31, 2029; Wednesday holidays July 4, 2029, June 19, 2030 and December 25, 2030 continue under 24-11-101(2) and 24-11-110.
- **Other page lines, not landlord matters:** civil protection orders after 4:30 p.m. handled the next business day; weekend bond hearings; ERPO counsel; the "Courthouse Closures and Delays:" heading lists nothing.

### Where a practice and a rule above don't mesh (each row quotes both; the rule above controls)
1. `crt-co-grand-remote`: the virtual page's prior approval vs. C.R.S. 13-40-113.5(1)(a), (2) and 113(4)(c) in residential county court evictions (as in Moffat, Routt and Prowers).
2. `crt-co-grand-clerk-filing`: the statewide page's fee-waiver e-filing bar vs. 13-40-113.5(1)(b) (whether they mesh is for the courts); C.R.C.P. 305(e) through `crt-co-14jd-cjo-2025-02-filings`, as in Moffat and Routt.
3. `crt-co-grand-sc-wednesday-returns` (conditional): the county page's "Digital recordings of court proceedings are not available in this district" and 19-02 vs. 13-6-410's tape recording as the small claims transcript, through `crt-co-14jd-cjo-19-02-audio`.
4. `crt-co-grand-sc-handout-2011`: the same handbook as Moffat's and Routt's, measured the same way (venue, the 30-day set-aside, the stricter server sentence), with the 15-day count added.
5. `crt-co-grand-sheriff-service-not-published` (no practice measured): open questions for the courts, not conflicts: (h.5)(II)'s two readings for a co-tenant in the same zone in the same operational period; whether the $35 is also due with the zone fee for the first paper (30-1-105.5(2)); whether a notice to quit is "other writ of process" under (a.5).
6. `crt-co-grand-sheriff-writ-not-published` (no practice measured): (gg)'s $200 for service and execution together or for each, stated both ways in the course.
- Fits, not conflicts: the any-weekday return with 13-40-111(1)'s 7-to-14-day window; the Wednesday small claims day with C.R.S. 13-6-406 and C.R.C.P. 512(a); the ERAP document (background only; no 14th JD order adopts the Gupta letter's steps).

### Judgment calls
- "Civil return dates" is read as county court civil cases, evictions and money cases alike; the course puts the date and time on the summons, and the court's papers control.
- The returns course: the latest weekday in the 7-to-14-day window that isn't a legal holiday under 24-11-101 or Rule 306(a)(2) or a closed day, at a time in the page's hours; file on the Tuesday instead of a Monday when a Monday holiday falls one or two weeks later; another adult or a process server as the surer server from the start; service in hand after victim-survivor notice; the 13-40-110(3.5) disclosure; an alias summons if service fails; the money case's 14 days counted backward the same way.
- Every row that counts days before an event (returns, Wednesday small claims, the handbook row) carries one shared holiday sentence: the backward count under Rule 306(a)(1)-(2), the full 24-11-101(1) list with the Sunday rule of (2) and the fasting-or-prayer days, Columbus Day, closed days, and the Judicial Branch's three 2027 Friday closures.
- The eviction resources row adds the CARES Act and 38-12-1502 sentence worded as the VERIFIED `crt-co-teller-sheriff-eviction-overview` (Moffat's VERIFIED row pointed to the statewide rows instead), and its course gives 30 days' notice before filing at a possibly covered property and in any nonpayment case, the course safe under every reading.
- Sheriff rows without a sheriff source: the VERIFIED Prowers rows with the court names changed (whole-house lien caution, the 38-20-102(3)(a) list, 38-20-116(1)-(2), 13-40-122(4) quoted whole, the co-tenant readings, the 105.5(2) $35 question, the (a.5) notice question).
- Mail filing: a new eviction stays at the counter (13-40-112(2)); a money or small claims complaint may be mailed to the PO Box 192 mailing address, the one the Collections page gives for mailed payments. With a fee waiver, later papers go to the counter, by mail or by email. No contact offers mail for a new eviction, and none says a route is barred.
- No weapons or security row: no 14th JD weapons order is listed; 19-03 Amended (devices) is the district row.
- No row sends the landlord to the clerk with questions or asks them to research the court; contacts are given for filing, self-help and reconnecting to a remote hearing.

### Read for the rows (official 2026 C.R.S. text, annotations cut; C.R.C.P. from `rules/lexis/`, rule text only)
C.R.S. 13-6-403, 405, 406, 407, 410, 411.5, 412; 13-22-311; 13-40-110, 111, 112, 113, 113.5, 115, 122 (whole); 13-52-102(2)(b)(I); 24-11-101, 24-11-110; 30-1-104 (whole), 105.5, 106, 108, 109, 116; 30-10-515; 38-12-1502; 38-20-102(3)(a), 38-20-116. C.R.C.P. 303.1, 304, 306, 312, 343, 355, 411; 503, 504, 507, 508, 509, 511, 512, 515, 519, 520. 15 U.S.C. 9058(a)(2), (c); 2023 CO 24 ¶ 17. 14th JD orders 19-03 Amended, 2025-02, 2022-08, 19-02.

### Contacts (proposed in `grand/CONTACTS-PROPOSED.csv`, not yet appended to `court-contacts-CO.csv`)
5 rows: Grand County Court clerk, self_help, courthouse; its Small Claims Division clerk; a 14th JD district court courthouse row for the Grand County Judicial Center. No sheriff_civil row (no sheriff source). `check-court-contacts.py CO` passes on a scratch copy with them appended (257 rows).

### Questions for the checkers
1. `crt-co-grand-returns`: are the any-weekday counts right (7, 6 and 4 days; the dated examples; the 933/31/49 tally from December 7, 2026), and is "file on the Tuesday instead of a Monday before a Monday holiday" the right course? Is assuming Friday closures before Saturday holidays after 2027 safe (it only shortens the count)?
2. `crt-co-grand-sc-wednesday-returns`: are the Tuesday-holiday dates and the continued Wednesday trial dates right, and is citing 24-11-101(2) beside 24-11-110 for a trial date on a holiday right?
3. `crt-co-grand-eviction-resources`: is adding the CARES Act and 38-12-1502 sentence (and the 30-day course) right where Moffat's VERIFIED row only pointed to the statewide rows?
4. `crt-co-grand-clerk-filing`: is mailing a money or small claims complaint to PO Box 192 (published only as the courthouse's mailing address and for mailed payments) the right course, and is "with a fee waiver, later papers at the counter, by mail or by email" safe?
5. `crt-co-grand-remote`: with no meeting code published for Courtroom 2, is relying on the court's connection information (and the phone line with the code the court gives) the right course?

### Leads for Claude Code (not done in this unit)
- **Grand County Sheriff's civil practice:** no official page links it. If Claude Code can find the county or sheriff site by an allowed route (Taylor's Chrome), sheriff rows (service fees, eviction service, writ, landlord lien if published, collection fees) can replace or add to the two statute-only rows, measured against 30-1-104 to 116, 13-40-108, 111, 112, 122 and 38-20, and a sheriff_civil contact added.
- **VERIFIED `crt-co-moffat-eviction-resources`:** its `rule` quotes "should consider", which isn't in its quote field (the document has "the letter provides that courts “should consider taking the following steps"); a targeted fix can add that piece, as this unit's row does.
- **VERIFIED `crt-co-routt-sc-handout-2011` and `crt-co-moffat-sc-handout-2011`:** each `rule` quotes 'Small Claims Handbook, A Guide for Non-Lawyers' with a comma the page doesn't have; a targeted fix can drop the comma or split the quotation.
- **VERIFIED `crt-co-14jd-which-orders-govern` notes:** say the Grand and Routt county courts are later units; once these rows merge, a notes-only fix can point to them. The VERIFIED 14th JD district clerk contact says the same of Grand.
- **Routt clerk contact:** its how_to_file still offers a new eviction "at the clerk's counter or by mail" (the mail-filing fix reached the row's rule, not this contact line); the Las Animas-style alignment applies.
- The 14th JD lead from the Moffat and Routt units (save C.R.C.P. 5 and measure 2025-02's district-court side; Routt's District Court Settings) still stands; nothing for it was found on the Grand pages.

### Targeted fix: counter filing in the contacts (2026-12-05)
The mail-filing fix (`ebf2147`) corrected the rule rows. Twelve county court clerk contacts still offered mail for every new case, eviction included: Adams, Douglas, Boulder, Broomfield, Fremont, Eagle, Teller, Lake, Moffat, Routt, Summit and Chaffee. Each now adds that a new eviction is filed at the counter, not by mail, so the filing day is known for 13-40-112(2)'s next-business-day mailing. Their mail routes for other cases are unchanged.

Correction: commit 481730d recorded this fix, but its script stopped at Boulder ("By mail", capitalized) before writing, so no contact had changed. The next commit applies it to all twelve.

### Targeted fixes from the Grand drafting leads (2026-12-05)
- **crt-co-moffat-eviction-resources:** `rule` quotes 'should consider'. The quote now also has the letter's "the letter provides that courts “should consider taking the following steps" (media/6701, read; it runs across a page break).
- **crt-co-moffat-sc-handout-2011 and crt-co-routt-sc-handout-2011:** `rule`'s handbook title loses a comma the document doesn't have.
- **crt-co-20jd-which-orders-govern:** `rule` said "the other eviction rows in this unit"; it now says "the other Boulder County Court eviction rows".

A scan of every `rule` and contact field found no other unit wording. Notes may keep it, since they stay backend.

### Grand: round 1 applied (2026-12-05)
Report: `check-grand-2026-12-05-r1.md`. 8 OK, 2 MINOR, 0 serious; all 5 edits are applied.
- **Small claims recordings:** the row now measures them against CJD 05-03 VI.D, including D.3(a)'s ADA case-by-case exception, and gives the Transcript Request Form step.
- **Clerk row:** the "ext. 7" sentence is now in its quote.

The checker's own calendar reproduced the drafter's 7/6/4-day tally.

Lead: `crt-co-14jd-cjo-19-02-audio` also lacks D.3(a).

### Targeted fix: ADA copies in the 14th JD audio row (2026-12-05)
`crt-co-14jd-cjo-19-02-audio` now states CJD 05-03 VI.D.3(a): ADA requests for copies of recordings are considered case by case. Its quote was read in the saved directive. The order and the page don't mention it, and the directive controls; the course gives the ADA request. This is the same treatment as the 15th JD row, and it covers the Moffat and Routt small claims rows that point here.

### Grand: round 2 applied (2026-12-05)
Report: `check-grand-2026-12-05-r2.md`. 8 OK, 2 MINOR, 0 serious; both edits are applied.
- **Small claims row:** round 1 had dropped D.2(c)'s "sell them", and it is restored. Where 13-6-410 meets D.2(b), the row now uses the VERIFIED rows' conditional wording.
- **Clerk row:** the notes now say the ext. 7 sentence is quoted.

The calendar was recomputed again, and it matches.

### Lead: round notes missing in earlier units' rows (2026-12-05)
About 130 VERIFIED rows from earlier units still end their notes with "Drafted ...; no independent check yet.", for example the 4th JD, El Paso, Montrose, Larimer, Boulder and Pueblo rows. Their check rounds and merges are recorded in this log and in their `check-<unit>-*-r1..r3.md` reports; per-row round notes started later. A notes-only fix can append each row's rounds from those reports.

### Grand: round 3, rule 80 reads, merge (2026-12-05)
`check-grand-2026-12-05-r3.md`: 9 OK, 1 MINOR, 0 serious; both edits are applied.
- 13-6-410's record sentence is now in the quote.
- "so far as the directive would keep ..." now matches the 15th JD row.

Claude Code read 13-6-410's record sentence in the 2026 text. The five-rule spot-check matched. All 10 rows are VERIFIED and merged, and the staging file is removed. Grand County Court and its Small Claims Division are RESEARCHED.

Lead: `crt-co-moffat-sc-tuesday-returns` and `crt-co-routt-sc-returns-mediation` state the same 13-6-410 record sentence without quoting it.

### Targeted fix: ADA copies across the districts (2026-12-05)
**What changed:** CJD 05-03 VI.D.3(a) ("Requests for copies of digital recordings made pursuant to the Americans with Disabilities Act will be considered on a case-by-case basis") is now stated in 15 VERIFIED rows whose district policy refuses audio copies or listening:
- Arapahoe;
- the 1st, 4th, 5th, 6th, 7th, 8th, 9th, 10th, 11th, 12th, 13th, 17th, 18th and 21st JDs.

**How:** an agent drafted the fixes (`fix-ada-copies-2026-12-05.md`), and an independent checker reviewed them (`check-ada-copies-2026-12-05.md`: 8 OK, 7 MINOR, 0 serious). Claude Code applied both to a scratch copy. Exactly those 15 rows changed, in `rule`, `quote` and `citation` only, and Claude Code read the reworded 17th and 5th JD sentences before copying the result over.

**The checker's fixes:**
- **17th and 5th JD:** their own exceptions ("except when required by law"; "where otherwise provided by law or court rule") leave room, so the directive controls only "so far as" the source would keep such a request from case-by-case consideration.
- **9th-12th JD:** the quote pieces are moved into the source's order.
- **8th JD:** the citation is written out in full.

The 18th, 21st and 10th JD rows also gained quote pieces for phrases their `rule` already quoted.

**No change:** Douglas, 13th JD 2021-E, the 18th JD and 23rd JD reporter rows, and the 20th JD (which sells copies).

**Leads from the draft, unchecked:**
- 6th JD La Plata's local "listening" CD form and fee, against VI.D.2's rate and approved forms;
- stale CJD 05-03 section numbers in older orders;
- the 7th and 12th JD's "Completed transcripts will not be uploaded", against VI.G.3.

### Targeted fix: 13-6-410 record sentence quoted (2026-12-05)
`crt-co-moffat-sc-tuesday-returns` and `crt-co-routt-sc-returns-mediation` state that "a record is made of every small claims proceeding". Their quotes now carry the statute's sentence, read in the 2026 text.

### Archuleta: drafting (2026-12-05)
Phase 4, unit 33 (busiest first): Archuleta County Court (the Archuleta County Courthouse in the Archuleta County Justice Center, Pagosa Springs, 6th JD) and its Small Claims Division. No new district rows: the `crt-co-6jd-*` rows are VERIFIED from the La Plata unit, and the four orders they rest on (2005-8, 2021-22, 2021-24, 2021-15; media/188, 5440, 137, 141) were refetched and are byte-identical to the La Plata copies. Archuleta's order listing (topic 68, 3 pages, 21 items) matches La Plata's except that it lacks La Plata's misdemeanor-filing order ("12162010", media/184) and has one order tagged for Archuleta County only, which the district rows miss: **6th JD Amended Administrative Order 2016-9** (mandatory e-filing, 04/15/2016, media/118). It is drafted as a court row for Archuleta (its caption names all three counties; the listings tag it for Archuleta only). No official page read links the Archuleta County Sheriff, so the two sheriff rows give only the statutes and the course, filed under the court as in Grand, Rio Grande and Prowers. 10 rows in `staging/court-archuleta.csv`, all NEEDS_REVIEW, last checked 2026-12-05:
- court layer, Archuleta County Court: 9 (`crt-co-archuleta-clerk-filing`, `-ao-2016-9-efiling`, `-closures`, `-returns-not-published`, `-remote`, `-self-help`, `-mediation-not-published`, `-sheriff-service-not-published`, `-sheriff-writ-not-published`);
- court layer, its Small Claims Division: 1 (`crt-co-archuleta-sc-not-published`).

Every quote was machine-checked against the saved text (each piece split on `[...]`, whitespace collapsed, curly quotes and dashes folded, Unicode compatibility folding, a hyphen at a line break joined), with case annotations cut out first (Lexis rule files after their "Annotations" heading; C.R.S. ANNOTATION blocks to the next section heading): 222 pieces, 0 missing, none matched only without spaces. The builder also checks that every phrase the `rule` field puts in single quotes is in the row's own quote (none flagged). 41 planted negative tests were all caught: near misses on every row (4:30 changed to 5:00 in the county and location hours, "Harmon" Park Drive, ext 2 for phone payments, "Mulberry", cash "accepted" by mail, 2016-9 letting unrepresented parties e-file, the paperwork "retained", 2016-4 for 2016-3, jPOD "email", a 2017 listing date, a New Year's Eve closure, MLK Day on January 25, 24-11-110 at "a different time and place", Division 2 for Judge Edwards, "full-time" county judges, five days in 13-40-111, Columbus Day "commonly called", Juneteenth observed June 19, 2027, virtual appearance "without" approval allowed, a transposed Courtroom 1 code, Webex-first appearance, Judge Edwards in Courtroom 2, a transposed self-help phone, a wrong facilitator phone, a made-up 2024-3 mediation order, a transposed mediator phone, mediation "is a defense" in 13-40-110, providers "required", $45 in (a.5), $15 in 105.5, forty-five days in 13-40-115(3), $300 in (gg), cooking utensils dropped from 38-20-102(3)(a), recordings copies "allowed upon request", the plaintiff's property in 13-6-411.5(2), ten days in Rule 504(a), $30 in (b.5), a part-time student), and two pieces present only in annotations (title 13's "An actual appearance always cures a", title 30's "This section is penal and must be"), each confirmed present in the raw file first. The builder checks that every id a row names exists, that no id is already merged, that every id starts `crt-co-archuleta-`, that only the two unit courts are used, and that every notes field ends with "Drafted 2026-12-05; no independent check yet." exactly once; `check-court-research.py CO` passes (151 courts, 756 rule rows with the staging file). Tools: `~/court-corpus-build/CO/tools/fetch-archuleta.sh`, `ocr-archuleta.sh`, `build-archuleta-staging.py` (with `--negative-test`; adapted from `build-grand-staging.py`) and `archuleta-rows.py`. The statute, rule and federal pieces, and the rule text of the adapted rows, are read at build time from the VERIFIED rows' fields in court-rules-CO.csv and changed only by asserted one-time replacements: the returns row from Clear Creek's (its counting sentence replaced by the Grand holiday sentence, with Archuleta's December 24, 2026 closure), the mediation and both sheriff rows from Grand's, the e-filing and statute pieces of the clerk and 2016-9 rows from Las Animas's, the closures pieces from Montezuma's and Clear Creek's, the remote statute pieces from Grand's, the small claims statute and rule pieces from Rio Grande's; the clerk, 2016-9, closures, remote, self-help and small claims rows were written for this unit, reusing that wording.

### Saved (`~/court-corpus-build/CO/courts/archuleta/`, URL, UTC time and SHA-256 in `SOURCES.txt`)
- 17 requests through `tools/fetch-archuleta.sh`, one at a time, 5 s apart, all to www.coloradojudicial.gov: six at 10:59:10-10:59:49 UTC, eleven at 15:15:16-15:16:33 UTC; every one answered 200, with no bot page, block, CAPTCHA, timeout or redirect (`FAILURES.txt`: nothing failed, no host blocked; a one-line summary is appended). A first request for the listing's page 2 (about 11:00 UTC) left only `cjo-list-p1.html.part` (the earlier run stopped before the rename and the SOURCES line); it wasn't used, and the page was fetched again. Text in `archuleta/txt/` (HTML through `tools/h2t.py`, with each page's links; PDFs through `pdftotext -layout`).
- coloradojudicial.gov: `archuleta-county.html` (topic 68), `location-archuleta.html`, `judges-staff.html`, `virtual-courtrooms.html`, `cjo-list-p0.html`, `cjo-list-p1.html`, `cjo-list-p2.html` (10, 10 and 1 items), `cases-interest.html` (one case, 26CV30076, a lender against a person; not a landlord matter), `collections-d06.html` (the same text as the La Plata copy; the HTML differs only in page tokens), `mediation-parenting.html` (the 6th JD's approved ODR mediation and parenting class providers), `media-118.pdf` (2016-9), `media-188.pdf`, `media-5440.pdf`, `media-137.pdf`, `media-141.pdf` (byte-identical to the La Plata copies).
- **Site searches** (`?search_api_fulltext=`, first results pages only): "Archuleta County eviction" (12 results), "Archuleta County small claims" (29). The results are statewide pages and files (Sherlocks, legal resource day notices, FED_Filings.xlsx, the 2021 FAQs for Tenants, ELDF reports and tables, self-help contact lists, the trial courts directory, the record request form, water divisions, 6th JD overviews, old opinions). None is an Archuleta or 6th JD eviction, small claims, mediation or order document beyond those read, so nothing more was fetched from them. No row cites a search; "none found" is evidence of nothing.
- **Scan:** `media-118.pdf` (2016-9) is a 2-page Canon scan with no text layer; OCR'd at 300 dpi with tesseract (`tools/ocr-archuleta.sh`; `ocr/media-118/`, `txt/media-118.ocr.txt`). The OCR reads the title's number as "2016- F" and the signing line as "Done this _\5 day of Road , 2016"; its "shail" slips are kept out of the quote pieces.
- **Read from other copies, not re-fetched:** the statewide E-Filing for Non-Attorneys page (`eagle/txt/e-filing-non-attorneys.txt`); the Judicial Branch Holiday Closures page (`grand/holidays.html`, saved earlier today; the county page links /holidays); the 6th JD Overview, January 2026 (`search-redo/doc-06-overview-2026-01.pdf`); 2005-8's OCR (`la-plata/txt/media-188.ocr.txt`; the refetched PDF is byte-identical).
- **Not fetched:** the other 16 orders on the listing (read or known by title in the La Plata unit; the listing is unchanged apart from 2016-9 and 12162010); Jury Information, Probation, the Weekend Bond Hearing page, the mediators' "View Details" pages, the virtual courtroom and livestream links, the self-help, forms, interpreter, ADA, records, transcript and Find a Mediator pages; the La Plata and San Juan pages.
- **The sheriff:** no official page fetched (the county page and its location, Judges and Staff, virtual, Cases of Interest, order listing, mediation and collections pages, and the five orders) links the Archuleta County Sheriff's Office or Archuleta County's own site. No domain was guessed, no web search was made, and nothing was fetched outside coloradojudicial.gov. Lead for Claude Code (Chrome).

### Findings
- **Filing:** Archuleta County Courthouse, 109 Harman Park Drive, Pagosa Springs 81147 (the Archuleta County Justice Center, near Wells Fargo Bank, where the clerk's office and probation moved); (970) 264-8160; Clerk of Court and Jury Commissioner Cheryl Mulbery, archuletaclerk@judicial.state.co.us. Hours 8:00 a.m.-4:30 p.m. weekdays on the county, location and Collections pages. The phone and email are given "If questions arise concerning court operations"; no email or fax filing route and no separate mailing address (the Collections page's mailing address for payments is the street address).
- **2016-9 (Archuleta only):** attorneys e-file in all mandatory civil and criminal case types; court orders go to unrepresented parties by mail through jPOD; parties without an attorney "shall continue to file documents in the traditional paper format", which the clerk scans and then shreds; a person with good cause may petition the chief judge.
- **Payments:** at the window (check, cash, money order, Visa, Master Card, Discover), by phone 970-264-8160 ext 1, by mail (check or money order), online; the 6th Judicial Collections Office (970-264-8196, 970-385-6145) for payment plans.
- **Closures:** Thursday, December 24 and Friday, December 25, 2026; Friday, January 1 and Monday, January 18, 2027, all called "legal holidays" on the page; December 24 isn't one under 24-11-101(1), but the court is closed.
- **Judges:** County Court Judge Anthony Edwards (Division 1), part-time under the 6th JD's January 2026 overview; no magistrate listed under the Magistrate heading; District Court Judge Justin P. Fay (Courtroom 3; 970-264-8160), Chief Judge Kim S. Shropshire, Judges David Ottman and Reid Stewart for the three counties.
- **Returns:** none published; no eviction page or civil notice.
- **Remote:** the county page ("Parties should appear in person ... unless previously authorized to appear by telephone or Webex") and the virtual page (prior approval); Courtrooms 1 (2598 804 0936), 2 (2597 396 2005) and 3 (Fay, 2592 907 5811); phone 720-650-7664 plus the code; which courtroom the county court uses isn't stated.
- **Self-help:** Miriah Sandoval, 970-385-6179, 6thselfhelp@ (the three counties); Family Court Facilitator Ryan Gallegos (family cases).
- **Mediation:** the 6th JD's Mediation & Parenting Classes page lists five approved ODR mediation providers (Jock Fleming, Dr. William Lee Mangrum, Maria Jose Murray, Drew Richman, Hon. (Ret.) Vincent White), case types not stated; no mediation order; no small claims mediation stated.
- **Small claims:** nothing published (no page, handout, day or time).

### Where a practice and a rule above don't mesh (each row quotes both; the rule above controls)
1. `crt-co-archuleta-ao-2016-9-efiling`: "Parties who are not represented by an attorney shall continue to file documents in the traditional paper format" vs. C.R.S. 13-40-113.5(1)(b), (e) (a self-represented party in a residential county court eviction may e-file motions and other documents, evidence included) and the statewide page's e-filing for non-attorneys in eviction cases.
2. `crt-co-archuleta-remote`: the county page's "unless previously authorized" and the virtual page's prior approval vs. C.R.S. 13-40-113.5(1)(a), (2) and 113(4)(c) in residential county court evictions (as in La Plata and Grand).
3. `crt-co-archuleta-clerk-filing`: the statewide page's fee-waiver e-filing bar vs. 13-40-113.5(1)(b) (whether they mesh is for the courts).
4. `crt-co-archuleta-sc-not-published`: 6th JD order 2005-8's bar on copies of recordings without a court order vs. 13-6-410's tape recording as the small claims transcript, through `crt-co-6jd-ao-2005-8-recordings` (which carries CJD 05-03 VI.D.3(a)'s ADA copies).
5. `crt-co-archuleta-sheriff-service-not-published` (no practice measured): open questions for the courts, not conflicts: (h.5)(II)'s two readings for a co-tenant in the same zone in the same operational period; whether the $35 is also due with the zone fee for the first paper (30-1-105.5(2)); whether a notice to quit is "other writ of process" under (a.5).
6. `crt-co-archuleta-sheriff-writ-not-published` (no practice measured): (gg)'s $200 for service and execution together or for each, stated both ways in the course.
- Differences, not called conflicts: the page calls Christmas Eve a "legal holiday" (it isn't under 24-11-101(1); it counts as a closed day under C.R.C.P. 306(a)(2) and 24-11-110); 2016-9's "jPOD" mailing of orders to unrepresented parties (the course keeps the mailing address current).

### Judgment calls
- 2016-9 is a court row, not a district row: the listings tag it for Archuleta only (La Plata's listing doesn't carry it), though its caption names all three counties. Whether it governs in La Plata and San Juan is stated as not settled by the listings; the row is for Archuleta.
- 2016-9's shredding sentence leads the course to keep copies and to file a copy rather than the only original unless the court's papers call for the original; the order's attorney mandate (C.R.C.P. 121, CJD 11-01, Orders 2016-3, 08-10, 09-2, 10-8, 15-1, none read) isn't measured, since it binds the attorney.
- Returns: with no return day published and a part-time county judge, the course has a landlord without an attorney let the clerk issue the summons, so the return falls on a day the court sits; where the date is the landlord's to fill in, the latest open day in the 7-to-14-day window. The backward count uses the shared Grand holiday sentence with Archuleta's December 24, 2026 closure added; the rest of the row is the VERIFIED Clear Creek wording.
- Closures: the forward and backward next days are worked for each listed closure (December 24-25, 2026: Monday, December 28 / Wednesday, December 23; January 1, 2027: Monday, January 4 / Thursday, December 31; January 18, 2027: Tuesday, January 19 / Friday, January 15).
- Mail filing: no page names mail as a filing route. The course keeps a new eviction at the counter (13-40-112(2)), and a money or small claims complaint may be mailed to the street address the Collections page gives for mailed payments, as in the VERIFIED Las Animas and Rio Grande rows.
- Sheriff rows without a sheriff source: the VERIFIED Grand rows with the court names changed.
- The mediation row names the 6th JD's approved ODR providers as where a landlord can find a mediator for the statewide pre-filing mediation, without saying they take eviction cases (the page doesn't say).
- No weapons or security row: 2021-24 (devices) is the district row; no 6th JD weapons order is listed. No eviction resources or notice row: nothing Archuleta publishes states notice periods.
- No row sends the landlord to the clerk with questions or asks them to research the court; contacts are given for filing, self-help and reconnecting to a remote hearing.

### Read for the rows (official 2026 C.R.S. text, annotations cut; C.R.C.P. from `rules/lexis/`, rule text only)
C.R.S. 13-6-407(2)(b), 410, 411.5; 13-22-311; 13-40-110, 111, 112, 113, 113.5, 115, 122 (whole); 24-11-101, 24-11-110; 30-1-104 (whole), 105.5, 106, 108, 109, 116; 30-10-515; 38-20-102(3)(a), 38-20-116. C.R.C.P. 303.1, 304, 306, 312, 343, 355, 411; 504, 507, 511, 515, 519. 6th JD orders 2016-9 (OCR) and 2005-8 (OCR, through the VERIFIED district row). Not read, so no row states them: C.R.C.P. 121, 305.5, Crim. P. 49.5, CJD 11-01 and the orders 2016-9 amends or revises.

### Contacts (proposed in `archuleta/CONTACTS-PROPOSED.csv`, not yet appended to `court-contacts-CO.csv`)
5 rows: Archuleta County Court clerk, self_help, courthouse; its Small Claims Division clerk; a 6th JD district court courthouse row for the Archuleta County Courthouse. No sheriff_civil row (no sheriff source). `check-court-contacts.py CO` passes on a scratch copy with them appended (262 rows).

### Questions for the checkers
1. `crt-co-archuleta-ao-2016-9-efiling`: compare the quoted lines with the scan's page images (the quote check can only match the OCR); is filing it as an Archuleta court row (not a district row) right, and is "whether it governs in La Plata and San Juan isn't settled by the listings" the right statement? Is the conflict with 13-40-113.5(1)(b), (e) rightly limited to residential county court evictions?
2. `crt-co-archuleta-returns-not-published`: is "without an attorney, have the clerk issue the summons" (because the county judge is part-time and no return day is published) a fair course, and does it sit well beside "where the return date is yours to fill in"?
3. `crt-co-archuleta-closures`: are the forward and backward next days right, and is treating the page's "legal holiday" Christmas Eve as a closed day (not a 24-11-101 holiday) right?
4. `crt-co-archuleta-clerk-filing`: is mailing a money or small claims complaint to the street address (published only as the Collections page's mailing address for payments) the right course?
5. `crt-co-archuleta-mediation-not-published`: is naming the 6th JD's approved ODR providers in the course right when the page doesn't say they take eviction cases?

### Leads for Claude Code (not done in this unit)
- **Archuleta County Sheriff's civil practice:** no official page links it. If Claude Code can find the county or sheriff site by an allowed route (Taylor's Chrome), sheriff rows (service fees, eviction service, writ, landlord lien if published, collection fees) can replace or add to the two statute-only rows, measured against 30-1-104 to 116, 13-40-108, 111, 112, 122 and 38-20, and a sheriff_civil contact added.
- **VERIFIED `crt-co-6jd-which-orders-govern`:** describes the La Plata listing only (21 items, no 2016-9) and says the Archuleta county court is a later unit. A targeted fix can name the Archuleta listing's 2016-9 (Archuleta only) and point to `crt-co-archuleta-ao-2016-9-efiling` once it merges; the 6th JD courthouse contact for La Plata says the same of Archuleta.
- **La Plata and San Juan:** whether 2016-9 (caption: all three counties) also governs La Plata County Court filings; `crt-co-la-plata-clerk-filing` doesn't mention it. The San Juan unit can check its own listing.
- **6th JD overview vs. Judges and Staff:** the January 2026 overview names A. Nathaniel Baca as a district judge; the Judges and Staff pages list David Ottman. Not relied on by any row.
- The ADA-copies lead from the 2026-12-05 fix (La Plata's local "listening" CD form and fee against CJD 05-03 VI.D.2) still stands; nothing on the Archuleta pages adds to it.

### Archuleta: round 1 applied (2026-12-05)
Report: `check-archuleta-2026-12-05-r1.md`. 7 OK, 3 MINOR, 0 serious; all 7 staging edits are applied (no contact edits), each matched exactly once by a script that refuses to write unless every "Replace" block parses.
- **2016-9's signer:** the OCR read "Gregory G Lynton"; the page image prints "Gregory G. Lyman, Chief Judge" (the La Plata text layer has the same name). The rule, quote and notes now carry the page image's reading; that quote piece is checked against page 2's image, not the OCR text.
- **"certain" paper filings:** the clerk scans and uploads "certain paper filed documents" (2016-9); restored in the clerk and 2016-9 rows.
- **Mediation:** the request stays with the Office of Dispute Resolution, which schedules the mediation under 13-40-110(1)(c); the providers list is no longer read as a route around it.
- A wrong file path in the clerk row's notes is corrected.

### Archuleta: round 2, spot-check, merge (2026-12-05)
`check-archuleta-2026-12-05-r2.md`: 10 OK, 0 MINOR, 0 serious; no edits. The checker read 2016-9's page image itself ("Gregory G. Lyman, Chief Judge"; the restored "certain"); the one quote piece not in the OCR text is that name, matched against the image. A clean round, so the checks stop at round 2 (SOP rule 80); no row was edited after round 2, so no rule 80 reads were needed.

Claude Code's spot-check of five rules against the 2026 C.R.S. text matched: 13-40-110(1)(a) and (d) (affidavit grounds; dismissal without prejudice); 13-40-111(1) (7 to 14 days; no default before close of business); 13-40-112(3) (service at least seven days before); 13-40-113.5(1)(b), (e) (pro se e-filing; the court serves a paper filing free); 30-1-104(1)(gg) ($200 actual expenses, more past two hours, after a detailed accounting; transportation once per location). All 10 rows are VERIFIED and merged, the 5 contacts appended, and the staging file removed. Archuleta County Court and its Small Claims Division are RESEARCHED.

Leads (from drafting): the Archuleta County Sheriff's site (Chrome, from an official page); `crt-co-6jd-which-orders-govern` can name 2016-9; whether 2016-9 governs in La Plata and San Juan too (its caption names all three counties; only Archuleta's listing carries it); the 6th JD overview names A. Nathaniel Baca where the Judges and Staff pages list David Ottman (no row relies on it).

### Gilpin: drafting (2026-12-05)
Phase 4, unit 34 (busiest first): Gilpin County Court (the Gilpin Combined Court, 2960 Dory Hill Road, Suite 200, Black Hawk; the queue's "Central City" isn't on any page read, which all give Black Hawk) and its Small Claims Division, 1st JD. No district rows: the `crt-co-1jd-*` rows are VERIFIED from the Jefferson unit. Gilpin's order listing (topic 31, 11 pages, 104 items) is Jefferson's listing (topic 37, 103 items) plus one order tagged for Gilpin County only, **CJO 2020-04 (Revised)** (COVID-19 order on arrest warrants, March 23, 2020; media/6302, a scan, OCR'd): it "expires on May 1, 2020, unless continued", so it is spent and has no row. The three orders the district rows rest on (2016-13, 2017-10, 2022-03; media/6372, 6369, 6282) were refetched and are byte-identical to the Jefferson copies. No 1st JD order those rows miss was found on Gilpin's listing. No official page read links the Gilpin County Sheriff, so the two sheriff rows give only the statutes and the course, filed under the court as in Archuleta, Grand, Rio Grande and Prowers. 9 rows in `staging/court-gilpin.csv`, all NEEDS_REVIEW, last checked 2026-12-05:
- court layer, Gilpin County Court: 8 (`crt-co-gilpin-clerk-filing`, `-closures`, `-returns-not-published`, `-remote`, `-self-help`, `-mediation-not-published`, `-sheriff-service-not-published`, `-sheriff-writ-not-published`);
- court layer, its Small Claims Division: 1 (`crt-co-gilpin-sc-not-published`).

Every quote was machine-checked against the saved text (each piece split on `[...]`, whitespace collapsed, curly quotes and dashes folded, Unicode compatibility folding, a hyphen at a line break joined), with case annotations cut out first (Lexis rule files after their "Annotations" heading; C.R.S. ANNOTATION blocks to the next section heading): 172 pieces, 0 missing, none matched only without spaces. The builder also checks that every phrase the `rule` field puts in single quotes is in the row's own quote (it caught one on the first run, fixed: the mailing address, which the page prints without commas). 43 planted negative tests were all caught: near misses on every row (8:00 for the clerk's 9:00 opening, Suite 100, a transposed fax number, 4:30 PM payment close, telephone payments "ACCEPTED", ext 22706, pro se e-filing allowed by 2022-03, a 10:00 am December 10 opening, a Tuesday reopening, Gilpin parties to "appear in person" after a closure, a closed-day hearing "dismissed", a noon delayed-opening rule, 24-11-110 at "a different time and place", Monday or Tuesday bond returns, a full-time Gilpin judge, five days in 13-40-111, 2019-07 retitled for Gilpin, Juneteenth observed June 19, 2027, virtual appearance "without" approval allowed, transposed Lane and Tims meeting codes, a transposed phone bridge, 3:30 p.m. Resource Center hours, pro se transcript requests "e-filed", a transposed interpreter phone, a Central City caption, the Resource Center at the Gilpin phone, 2020-04 retitled as a mediation order, "is a defense" in 13-40-110, "Find an Approved Mediator", $45 in (a.5), a "Sheriff Civil Process" quick link, forty-five days in 13-40-115(3), $300 in (gg), cooking utensils dropped from 38-20-102(3)(a), audio copies "provided upon request", a $25 JDF 4 audio fee, magistrates handling "evictions", the plaintiff's property in 13-6-411.5(2), ten days in Rule 504(a), a part-time student), and two pieces present only in annotations (title 13's "An actual appearance always cures a", title 30's "This section is penal and must be"), each confirmed present in the raw file first. The builder checks that every id a row names exists, that no id is already merged, that every id starts `crt-co-gilpin-`, that only the two unit courts are used, and that every notes field ends with "Drafted 2026-12-05; no independent check yet." exactly once; the rows script also asserts that no Archuleta or 6th JD fact survives in a rule field. `check-court-research.py CO` passes (151 courts, 765 rule rows with the staging file). Tools: `~/court-corpus-build/CO/tools/fetch-gilpin.sh`, `ocr-gilpin.sh`, `build-gilpin-staging.py` (with `--negative-test`; adapted from `build-archuleta-staging.py`) and `gilpin-rows.py`. The statute, rule and federal pieces, and the rule text of the adapted rows, are read at build time from the VERIFIED rows' fields in court-rules-CO.csv and changed only by asserted one-time replacements: the returns, remote, mediation, both sheriff and small claims rows from Archuleta's (themselves from Grand's and Clear Creek's), with the closure clause of the shared holiday sentence replaced by Gilpin's December 10-11, 2026 closure; the e-filing and statute pieces of the clerk row from Archuleta's, the 2022-03 pieces from `crt-co-1jd-cjo-2022-03-efiling`; the closures statute pieces from Archuleta's; the recordings sentence of the small claims row from `crt-co-1jd-transcripts-no-audio`; the clerk, closures and self-help rows were written for this unit, reusing that wording.

### Saved (`~/court-corpus-build/CO/courts/gilpin/`, URL, UTC time and SHA-256 in `SOURCES.txt`)
- 28 requests through `tools/fetch-gilpin.sh`, one at a time, 5 s apart, 2026-12-05 15:44:40-15:50:12 UTC, all to www.coloradojudicial.gov; every one answered 200, with no bot page, block, CAPTCHA, timeout or redirect (`FAILURES.txt`: nothing failed, no host blocked; a one-line summary is appended). Text in `gilpin/txt/` (HTML through `tools/h2t.py`, with each page's links; PDFs through `pdftotext -layout`).
- coloradojudicial.gov: `gilpin-county.html` (topic 31), `location-gilpin.html`, `judges-staff.html`, `virtual-courtrooms.html` (the same bytes as `livestream-virtual.html`), `district-1st-gilpin.html` (the 1st Judicial District - Gilpin page: bond hearing and jail information), `cases-interest.html` (empty), `closure-2026-12.html` (the Judicial Branch alert for the December 10-11, 2026 closure), `collections-d01.html`, `media-18720.pdf` (the county page's protection order sheet; not a landlord matter), `cjo-list-p0.html` to `cjo-list-p10.html` (the order listing, 10 items a page, 4 on the last), `media-6372.pdf`, `media-6369.pdf`, `media-6282.pdf` (2016-13, 2017-10, 2022-03; byte-identical to the Jefferson copies), `media-6302.pdf` (2020-04 (Revised)), `doc-01-overview-2026-01.pdf` (the 1st JD overview, January 2026, from the small claims search results).
- **Site searches** (`?search_api_fulltext=`, first results pages only): "Gilpin County eviction" (13 results), "Gilpin County small claims" (48). The results are the Jefferson County page, statewide pages and files (Sherlocks, legal resource day notices, FED_Filings.xlsx, the 2021 FAQs for Tenants, ELDF reports and tables, self-help contact lists, the trial courts directory, the record request form, water divisions, 1st JD overviews, old opinions and resumes). None is a Gilpin or 1st JD eviction, small claims, mediation or order document beyond those read, so only the 2026 overview was fetched from them. No row cites a search; "none found" is evidence of nothing.
- **Scans:** `media-6302.pdf` (2020-04 (Revised), 1 page) OCR'd at 300 dpi (`tools/ocr-gilpin.sh`; `ocr/media-6302/`, `txt/media-6302.ocr.txt`); not quoted. The three district orders use the Jefferson unit's OCR (`jefferson/ocr/`), since the refetched files are byte-identical. 2016-13's Gilpin paragraph (II.A(b)), which the closures row quotes and the VERIFIED district row doesn't, was read against page 2's image (`jefferson/ocr/cjo-2016-13-closures-2.png`) and matches the OCR, "the days docket" included.
- **Read from other copies, not re-fetched:** the statewide E-Filing for Non-Attorneys page (`eagle/txt/e-filing-non-attorneys.txt`); the Judicial Branch Holiday Closures page (`grand/holidays.html`; the county page links /holidays); the Jefferson unit's JDF 4 Transcript Request Form, Motion for Authorization of Representation by a Corporate Officer (media/8465) and Notice of Mediation (media/14542), whose captions name Gilpin County Court; 2019-06 and 2019-07 (Jefferson OCR).
- **Not fetched:** the other orders on the listing (the same as Jefferson's, read or known by title in that unit); the Bond Hearing Schedule, Jury, Probation and Presiding Juvenile Judge pages; the transcript and records "click here" links, the self-help forms, interpreter, ADA, FAQs and Find a Mediator pages; the Webex and livestream links; the survey link; the Spanish page; the Jefferson pages (earlier unit).
- **The sheriff:** no official page fetched links the Gilpin County Sheriff's Office or Gilpin County's own site. The 1st Judicial District - Gilpin page gives only an email address at gilpincounty.org (JailBond@) for jail bond paperwork; that is not a link to a site, and no URL was built from it. No domain was guessed, no web search was made, and nothing was fetched outside coloradojudicial.gov. Lead for Claude Code (Chrome).

### Findings
- **Filing:** Gilpin Combined Court, 2960 Dory Hill Road, Suite 200, Black Hawk 80422; phone 303-582-5522, fax 720-894-8659, GilpinClerksOffice@judicial.state.co.us (location page "Location Contact Info"); Clerk of Court Terri Meredith (ext 22760). Clerk's Office Monday-Friday 9:00-4:00; "Court Dockets begin at 8:30 am". Mailing address "Clerk of The Combined Court", same street address, under the location page's Collections and Payments. No email or fax filing route is named.
- **Payments:** location page: in person 9:00-3:30, collections phone 720-772-2300; Collections & Payments D01: Gilpin in person 8-5, check, cash, money order, Visa, Master Card, Discover; "**TELEPHONE PAYMENTS ARE NOT ACCEPTED**"; mail by check or money order; online; the Collection Investigator (720-772-2300) sits at the Jefferson County Courthouse.
- **Closure:** building maintenance: closed until noon Thursday, December 10, 2026, and all day Friday, December 11; normal hours Monday, December 14 (county page and Judicial Branch alert). 2016-13 II.A(b): Gilpin parties phone the Clerk's Office the first business day after a closure to reschedule, or the hearing is reset and noticed by mail.
- **Judges:** County Court Judge Timothy Lane; Magistrate Marianne Tims; the 1st JD Duty Division; Chief Judge Jeffrey R. Pilkington and four district judges for Gilpin. The 1st JD overview (January 2026): "a .75 judge in Gilpin County Court"; "The magistrates handle small claims, traffic infractions, protection orders and 48-hour bond hearings" (after its Jefferson figures).
- **Returns:** none published for civil cases; the 1st Judicial District - Gilpin page's "Return Date Information" (bonded defendants, Tuesday or Wednesday at 8:30 a.m.) is criminal. Jefferson's Division H procedures are Jefferson's.
- **Remote:** the virtual page's prior-approval sentence; Webex codes for Judge Lane (2663 737 7343), Magistrate Tims (921 283 125) and the district judges; phone 720-650-7664 plus the code. Unlike Archuleta, the county page has no in-person notice of its own.
- **Self-help:** the 1st JD Court Resource Center in Golden, Monday-Thursday 7:30-1:30, Friday 7:30-11:30 ("applies to both Gilpin County & Jefferson County Combined Courts"); interpreter 720-772-2752; pro se transcript requests emailed to terri.meredith@.
- **Mediation:** only the statewide Find a Mediator link; no order. **Small claims:** nothing published.

### Where a practice and a rule above don't mesh (each row quotes both; the rule above controls)
1. `crt-co-gilpin-remote`: the virtual page's prior approval vs. C.R.S. 13-40-113.5(1)(a), (2) and 113(4)(c) in residential county court evictions (as in Archuleta and Grand).
2. `crt-co-gilpin-clerk-filing`: 2022-03's paper-only line for parties without attorneys vs. 13-40-113.5(1)(b), (e), through `crt-co-1jd-cjo-2022-03-efiling`; the statewide page's fee-waiver e-filing bar vs. 113.5(1)(b) (whether they mesh is for the courts).
3. `crt-co-gilpin-sc-not-published`: 2017-10's "Copies of the audio will not be provided." vs. 13-6-410's tape recording as the small claims transcript, through `crt-co-1jd-transcripts-no-audio` (the VERIFIED district wording: the statute controls; whether the district must provide the recording is for the courts).
4. `crt-co-gilpin-closures`: whether a day the court opens at noon (December 10, 2026) is a day it "is closed" under C.R.C.P. 306(a)(2) and 24-11-110 is for the courts; the course counts it as open for a deadline after an event and as closed for a count back. 2016-13's delayed-opening rule (8:00-10:00 matters at 10:00) doesn't fit a noon opening; the course follows the court's papers and phones the Clerk's Office if a morning hearing isn't reset.
5. `crt-co-gilpin-sheriff-service-not-published` and `-sheriff-writ-not-published` (no practice measured): the open questions of the VERIFIED Archuleta and Grand rows ((h.5)(II)'s co-tenant readings, 30-1-105.5(2)'s first-paper $35, a notice to quit under (a.5), (gg)'s $200 for service and execution together or each).
- Differences, not called conflicts: the location page's 9:00-3:30 payment window vs. the Collections page's 8-5 (the course uses 9:00-3:30, inside both and the clerk's hours); the location page's collections phone vs. the Collections page's "TELEPHONE PAYMENTS ARE NOT ACCEPTED" (the course doesn't pay by phone).

### Judgment calls
- No district row: Gilpin's listing adds only the spent 2020-04 (Revised). 2019-17 (weapons) and 2020-19 (electronic devices) are on both listings and have no 1st JD row; the Jefferson unit read them by title only. They aren't orders "those rows miss" from Gilpin's listing, so they are a lead for a targeted district fix, not drafted here.
- Returns: the Archuleta course (have the clerk issue the summons, so the return falls on a day the court sets) is kept, because no civil return day is published and the overview gives Gilpin County Court "a .75 judge"; read as less than one full-time judge. 2019-06 (county judges may be assigned across both counties when a judge is unavailable) is docket only and stays in notes.
- The closures row is a court row: the closure is Gilpin's, and 2016-13's II.A(b) is Gilpin-specific; the district row keeps the order's general procedure.
- Mail filing: a new eviction stays at the counter (13-40-112(2)); a money or small claims complaint may be mailed to the "Clerk of The Combined Court" mailing address, the only one published (under payments), as in the VERIFIED Archuleta, Las Animas and Rio Grande rows.
- Self-help names the 1st JD corporate officer motion (Jefferson pages; caption names Gilpin County Court) by pointer only; the Notice of Mediation form (same caption) is in notes, since it isn't a mediation requirement.
- Sheriff rows without a sheriff source: the VERIFIED Archuleta rows with the court names changed.
- No weapons, devices or eviction resources row: no Gilpin page publishes them; see the district lead above.
- No row sends the landlord to the clerk with questions or asks them to research the court; contacts are given for filing, self-help, interpreters, transcripts, rescheduling after a closure (2016-13's own step) and reconnecting to a remote hearing.

### Read for the rows (official 2026 C.R.S. text, annotations cut; C.R.C.P. from `rules/lexis/`, rule text only)
C.R.S. 13-6-407(2)(b), 410, 411.5; 13-22-311; 13-40-110, 111, 112, 113, 113.5, 115, 122 (whole); 24-11-101, 24-11-110; 30-1-104 (whole), 105.5, 106, 108, 109, 116; 30-10-515; 38-20-102(3)(a), 38-20-116. C.R.C.P. 303.1, 304, 306, 312, 343, 355, 411; 504, 507, 511, 515, 519. 1st JD orders 2016-13 (OCR, II.A(b) against the page image), 2017-10 and 2022-03 (through the VERIFIED district rows' pieces), 2020-04 (Revised) (OCR), 2019-06 and 2019-07 (Jefferson OCR, not quoted).

### Contacts (proposed in `gilpin/CONTACTS-PROPOSED.csv`, not yet appended to `court-contacts-CO.csv`)
5 rows: Gilpin County Court clerk, self_help (the 1st JD Court Resource Center in Golden), courthouse; its Small Claims Division clerk; a 1st JD district court courthouse row for the Gilpin Combined Court. No sheriff_civil row (no sheriff source). `check-court-contacts.py CO` passes on a scratch copy with them appended (267 rows).

### Questions for the checkers
1. `crt-co-gilpin-closures`: is the December 10 treatment right (open for a deadline counted forward, closed for a count back, "for the courts" between), and is phoning the Clerk's Office on the first business day after the closure the right reading of 2016-13 II.A(b) for a morning hearing on December 10? Compare the quoted II.A(b) with page 2's image.
2. `crt-co-gilpin-returns-not-published`: is ".75 judge" fairly stated as "less than one full-time judge", and does it support the clerk-issued summons course as Archuleta's part-time judge did?
3. `crt-co-gilpin-clerk-filing`: is the 9:00-3:30 window the right course given the two pages' payment hours, and is mailing a money or small claims complaint to the "Clerk of The Combined Court" address (published under payments) right?
4. `crt-co-gilpin-sc-not-published`: is citing the overview's magistrate sentence (which follows its Jefferson figures) for Gilpin right, with the Rule 511(b) objection course?
5. Is it right not to draft 1st JD rows for 2019-17 (weapons) and 2020-19 (electronic devices), leaving them as a lead?

### Leads for Claude Code (not done in this unit)
- **Gilpin County Sheriff's civil practice:** no official page links it (only the JailBond@gilpincounty.org email on the 1st Judicial District - Gilpin page). If Claude Code can find the county or sheriff site by an allowed route (Taylor's Chrome), sheriff rows (service fees, eviction service, writ, landlord lien if published, collection fees) can replace or add to the two statute-only rows, and a sheriff_civil contact added.
- **1st JD orders without a row:** CJO 2019-17 (Weapons and Prohibited Items, 12/30/2019) and CJO 2020-19 (Amended Order Regarding the Use of Electronic Devices in Court Facilities, 09/17/2020; a scan) are on both listings; other districts have weapons and devices rows measured against C.R.S. 18-12-105.3 and 18-12-114.5. A targeted district fix can read them.
- **VERIFIED 1st JD notes and contacts:** the Jefferson rows and the 1st JD clerk contact say Gilpin County is a later unit; once these rows merge, a notes-only fix can point to them.
- **Queue wording:** `phase4-order-CO.csv` and the Gilpin queue entries don't name a city; the task brief said Central City, but every page read gives the court's address as Black Hawk.

### Gilpin: round 1 applied (2026-12-05)
Report: `check-gilpin-2026-12-05-r1.md`. 7 OK, 1 MINOR, 1 SERIOUS; all 4 staging edits and the 1 contact edit are applied (the refusing script; the contact edit to `CONTACTS-PROPOSED.csv`).
- **Closures (serious):** the December 10-11, 2026 course left out count-back periods whose last day falls on Saturday the 12th or Sunday the 13th; under C.R.C.P. 306(a)(1) they also move back past the closure (a small claims trial on Monday, December 28, 2026: 15 days back is Sunday the 13th, so serve by Wednesday the 9th; Claude Code recomputed the weekdays). A hearing set during the closure now follows C.R.S. 24-11-110 (continued to the next full business day at the same time and place): be at the window when the court opens and present at the original time on the continued day; 2016-13's call stays as an addition. Filing that afternoon uses the 3:30 p.m. fee window.
- **Small claims (minor):** the overview's magistrate sentence follows Jefferson's figures, not Gilpin's; the row now says where it sits and leaves who hears the case to the court's papers.
- **Lead (targeted fix):** the VERIFIED `crt-co-archuleta-closures` row has the same weekend gap around its December closures.

### Gilpin: round 2 applied (2026-12-05)
Report: `check-gilpin-2026-12-05-r2.md`. 8 OK, 1 MINOR, 0 serious; the 3 edits (all in `crt-co-gilpin-closures`) are applied. Round 1's count-back and C.R.S. 24-11-110 course read right against 24-11-110 whole, C.R.C.P. 306(a) and 2016-13's page images. The course now covers both readings of the noon opening on December 10: an afternoon hearing not heard or reset that day, and a morning hearing, also mean being present at the original time on Monday, December 14; "is due by December 9" becomes "should be done by December 9" (under the open reading the due date is December 10).

### Gilpin: round 3, rule 80 reads, merge (2026-12-05)
`check-gilpin-2026-12-05-r3.md`: 7 OK, 1 MINOR, 1 SERIOUS; all 4 edits applied.
- **Serious, closures:** a landlord filing an eviction on December 9 or 10, 2026 must still mail the summons and complaint by the next business day (C.R.S. 13-40-112(2)); "business days" exclude only "Saturdays, Sundays, and legal holidays" (112(4)), and neither closure day is a legal holiday under 24-11-101(1), so the mailing is due December 10 or 11, not after the court reopens. Late mailing can leave service incomplete (C.R.C.P. 355(b)). Whether a closed day counts is for the courts; the course mails the day of filing or the next weekday.
- **Minor, returns:** its mailing step points to that fix.

Claude Code's rule 80 reads of the changes matched C.R.S. 13-40-112(2), (4), 24-11-101(1), 24-11-110 (filings, appearances and returns at a public office; the landlord's mailing isn't one) and C.R.C.P. 306(a), 355(b). The five-rule spot-check matched. All 9 rows are VERIFIED and merged, the 5 contacts appended, and the staging file removed. Gilpin County Court and its Small Claims Division are RESEARCHED.

Leads: the same weekend gap in VERIFIED `crt-co-archuleta-closures` (round 1), and any other VERIFIED closures row with a mailing step around a closure; the Gilpin sheriff (Chrome); CJO 2019-17 and 2020-19 read by title only; the Jefferson and 1st JD notes and contacts still calling Gilpin a later unit.

### Targeted fix: Archuleta closures, weekend count-back and mailing (2026-12-05)
From the Gilpin rounds' lead. `crt-co-archuleta-closures` (VERIFIED) told a landlord counting back to finish early only when the last day fell on a closure day itself. Under C.R.C.P. 306(a)(1) a last day on the adjacent Saturday or Sunday moves back past the closure too: December 24-27, 2026 now finish by Wednesday, December 23; January 1-3, 2027 by Thursday, December 31, 2026; January 16-18, 2027 by Friday, January 15 (weekdays recomputed). Added the next-business-day mailing after a December 23 filing (13-40-112(2), (4): due December 24 though the court is closed, since December 24 isn't a legal holiday unless appointed or recommended), with the statute pieces in the quote, machine-checked against the 2026 text. Drafted by Claude Code; an independent check follows when an agent slot frees, and the row's notes say so until then.

### Park: drafting (2026-12-05)
Phase 4, unit 35 (busiest first): Park County Court (the Park Combined Court, 300 Fourth St., Fairplay, 11th JD) and its Small Claims Division. No district rows: the `crt-co-11jd-*` rows are VERIFIED from the Fremont unit. Park's order listing (topic 53, 8 pages, 73 items) is item for item Fremont's (the same titles and media links; Chaffee's adds 20-03 and 10-02), and the four orders the district rows rest on (18-03, 17-01, 16-05, 08-03; media/15590, 15894, 5522, 5488) were refetched and are byte-identical to the Fremont copies, so no 11th JD order those rows miss is on Park's listing. No official page read links the Park County Sheriff, so the two sheriff rows give only the statutes and the course, filed under the court as in Gilpin, Archuleta and Grand. 10 rows in `staging/court-park.csv`, all NEEDS_REVIEW, last checked 2026-12-05:
- court layer, Park County Court: 9 (`crt-co-park-clerk-filing`, `-closures`, `-returns`, `-remote`, `-self-help`, `-mediation-not-published`, `-courthouse-security`, `-sheriff-service-not-published`, `-sheriff-writ-not-published`);
- court layer, its Small Claims Division: 1 (`crt-co-park-sc-not-published`).

Every quote was machine-checked against the saved text (each piece split on `[...]`, whitespace collapsed, curly quotes and dashes folded, Unicode compatibility folding, a hyphen at a line break joined), with case annotations cut out first (Lexis rule files after their "Annotations" heading; C.R.S. ANNOTATION blocks to the next section heading): 212 pieces, 0 missing, none matched only without spaces. The builder also checks that every phrase the `rule` field puts in single quotes is in the row's own quote (it caught three on the first run, fixed: the returns row's inherited 'at least 7 days before', now 'at least seven days before' as 13-40-112(3) words it; the county page's 'Information Regarding Virtual Proceedings' heading, now quoted; and the 18-05 sign's 'return them to your motor vehicle', now in the sign's capitals). 46 planted negative tests were all caught: near misses on every row (5:00 p.m. courthouse hours, P.O. Box 109, a transposed fax, x30250 for the clerk, Google Pay, cash "accepted" by mail, 07-03 letting unrepresented parties e-file, a December 31 closure, "same business day" in 16-05, two alternative dates, Veterans Day on November 18, 2027, 24-11-110 at "a different time and place", Saturdays dropped from 13-40-112(4)'s business days, Tuesday returns, 9:00 a.m. returns, a transposed Courtroom A code, "Brian Gray" in 16-04, five days in 13-40-111, Thanksgiving renamed in 24-11-101, virtual appearance "without" approval allowed, a transposed Courtroom B code, a transposed phone bridge, "Zoom" conference information, a transposed coordinator phone and extension, a second-Friday Fairplay intake, 30-minute Ask an Attorney sessions, a transposed library phone, a January 7 clinic date, "is a defense" in 13-40-110, a made-up mediation order on the self-help list, an April 29, 2024 amendment of 18-05, a class 2 misdemeanor in 18-12-105.3(3), concealed carry "in any location", 02-02 retitled for Park, $45 in (a.5), a "Sheriff Civil Process" quick link, forty-five days in 13-40-115(3), $300 in (gg), cooking utensils dropped from 38-20-102(3)(a), a transposed Morando code, the plaintiff's property in 13-6-411.5(2), ten days in Rule 504(a), a part-time student), and two pieces present only in annotations (title 13's "An actual appearance always cures a", title 30's "This section is penal and must be"), each confirmed present in the raw file first. The builder checks that every id a row names exists, that no id is already merged, that every id starts `crt-co-park-`, that only the two unit courts are used, and that every notes field ends with "Drafted 2026-12-05; no independent check yet." exactly once; the rows script also asserts that no Chaffee or Gilpin fact (Salida, Crestone, P.O. Box 279, Laughlin, Courtroom 1, Black Hawk and others) survives in a rule field except the named district facts. `check-court-research.py CO` passes (151 courts, 775 rule rows with the staging file). Tools: `~/court-corpus-build/CO/tools/fetch-park.sh`, `ocr-park.sh` (not needed: no scans), `build-park-staging.py` (with `--negative-test`; adapted from `build-gilpin-staging.py`) and `park-rows.py`. The statute, rule and federal pieces, and the rule text of the adapted rows, are read at build time from the VERIFIED rows' fields in court-rules-CO.csv and changed only by asserted one-time replacements: the clerk, returns, remote, self-help, mediation, courthouse security and small claims rows from Chaffee's (same district, same Collections page, coordinators and memo); the closures row's holiday, statute and mailing pieces from Archuleta's (with its 2026-12-05 targeted fix) and its 16-05 pieces from `crt-co-11jd-cjd-16-05-closures`; both sheriff rows from Gilpin's.

### Saved (`~/court-corpus-build/CO/courts/park/`, URL, UTC time and SHA-256 in `SOURCES.txt`)
- 25 requests through `tools/fetch-park.sh`, one at a time, 5 s apart, 2026-12-05 16:17:21-16:22:47 UTC, all to www.coloradojudicial.gov; every one answered 200, with no bot page, block, CAPTCHA, timeout or redirect (`FAILURES.txt`: nothing failed, no host blocked; a one-line summary). Text in `park/txt/` (HTML through `tools/h2t.py`, with each page's links; PDFs through `pdftotext -layout`).
- coloradojudicial.gov: `park-county.html` (topic 53), `location-park.html`, `judges-staff.html`, `virtual-courtrooms.html` (the same bytes as `livestream-virtual.html`, the county page's "Park County WebEx & Phone Conference Information"), `self-help.html`, `cases-interest.html` (empty), `collections-d11.html` (byte-identical to the Chaffee copy), `media-12040.pdf` (the county page's Webex controls sheet; no row), `cjo-list-p0.html` to `cjo-list-p7.html` (73 items), `media-15590.pdf`, `media-15894.pdf`, `media-5522.pdf`, `media-5488.pdf` (byte-identical to the Fremont copies), `media-17476.pdf` (18-05, byte-identical to the Chaffee copy), `media-16791.pdf` (the Self-Help page's "Free Legal Clinics": the Virtual Pro Se Clinic's 2026 flyer, Park County libraries).
- **Site searches** (`?search_api_fulltext=`, first results pages only): "Park County eviction" (79 results), "Park County small claims" (339). The results are the Park County page, other county pages, statewide pages and files (Start an Eviction, Housing Resources, the Eviction Informational Order, Self-Help Forms, Sherlocks, legal resource day notices, the Garate opinion, the ELDF report, rule changes, water divisions), the Jefferson eviction instructions, the 1st JD small claims brochure (identified in the search-redo check) and the 14th JD small claims handbook. None is a Park or 11th JD eviction, small claims, mediation or order document beyond those read, so nothing more was fetched from them. No row cites a search; "none found" is evidence of nothing.
- **No scans:** every PDF has a text layer, so no OCR was needed.
- **Read from other copies, not re-fetched** (the Park pages link the same media ids or URLs): Directive 07-03 and 02-02 and the Colorado Legal Services outreach memo (Chaffee unit); Directive 16-04 and the Ask an Attorney flyer, media/16240 (Fremont unit); the statewide E-Filing for Non-Attorneys page (`eagle/txt/e-filing-non-attorneys.txt`); the Judicial Branch Holiday Closures page (`grand/holidays.html`).
- **Not fetched:** the other directives on the listing (read or known by title in the Fremont unit; the listing is unchanged); the Weekend Bond Hearing page (/node/300), the Legal Resource Day flyer (media/20385, Fremont copy; the October 16, 2026 event is past), the Consultorios, Colorado Legal Services, Statewide Legal Clinics and media/19190 links, the survey, Jury, Probation, interpreter, ADA, records, transcript and Find a Mediator pages, the Webex and livestream links; the Chaffee, Custer and Fremont pages.
- **The sheriff:** no official page fetched links the Park County Sheriff's Office or Park County's own site. No domain was guessed, no web search was made, and nothing was fetched outside coloradojudicial.gov. Lead for Claude Code (Chrome).

### Findings
- **Filing:** Park Combined Court, 300 Fourth St., P.O. Box 190, Fairplay 80440; 719-836-2940; fax 719-838-4569; parkcountyclerk@judicial.state.co.us (given "If you have general questions regarding a case or matter"); Clerk of Court Julie Akers (x30205). Courthouse hours Monday-Friday 8:00 a.m.-4:30 p.m. "except for State Holidays" (county and location pages). No email or fax filing route is named. The county page: a party without an attorney in a domestic relations or eviction (FED) case "may now E-file court documents".
- **Payments:** D11 Collections page: Park in person 8:00 AM-5:00 PM (wider than the courthouse hours; the course uses 8:00-4:30), check, cash, money order, Visa, Master Card, Discover Card and Apple Pay; telephone 719-836-2940; mail by check or money order; the Collections Investigator in Cañon City (719-204-2205).
- **Closures:** "November 27, 2026 December 24, 2026" (November 27 past). Thursday, December 24, 2026 is also the county court's return day.
- **Returns:** "Civil Return Dates: County Court: Thursday at 10:00 a.m. District Court Rule 120: Monday at 10:00 a.m." The latest Thursday in the 7-to-14-day window leaves 7 days to serve for a Thursday filing, 6 for a Friday, 3 for a Monday, 2 for a Tuesday and 1 for a Wednesday. Worked for every weekday the court is open from December 7, 2026 through 2030 (990 dates): Thursday 7 (192), 6 (7), 0 (6); Friday 6 (193), 5 (7), no working Thursday (6); Monday 3 (174), 2 (7), none (6); Tuesday 2 (195), 1 (7), none (7); Wednesday 1 (195), 0 (7), none (7). All 26 "none" dates fall in the eight days (Friday to Wednesday) before a Thursday holiday or closure two weeks out (December 11-16, 2026; October 29-November 3 and November 12-17, 2027; November 13-15, 2028; November 9-14, 2029; June 21-26 and November 15-20, 2030); the Thursday a week before such a day gives 6 days. The assumed Friday closures after 2027 (only November 10, 2028 in range) don't change a Thursday count.
- **Judges:** County Court Judge Brian Green (Courtroom A, 2660 762 5286); District Court Chief Judge Amanda Hunter (Courtroom B, 2661 223 9575); the Judges and Staff page lists no one under District Court Judge or Magistrate for Park; the virtual page also lists Chaffee's County Court Judge Diana C. Bull and Magistrate Joanne Morando in Courtroom B, and Fremont's Judge Alexandra Robak in Courtroom CPDV (16-04).
- **Remote:** the virtual page's prior-approval sentence (as in Chaffee); the county page's "directed by the court to participate remotely"; phone 720-650-7664 plus the code.
- **Self-help:** Danica Turner, Park County Self-Represented Litigant Coordinator (719-836-2940 x 30233); Lori Hale (Chaffee, Custer and Park coordinator; Chaffee and Park Family Court Facilitator). The Colorado Legal Services memo's Fairplay intake (first Friday, 9-11, January-April 2026) has ended; the Virtual Pro Se Clinic flyer's last 2026 date (December 3) has passed (its heading says "Second Thursday" but its dates are first Thursdays).
- **Mediation:** only the statewide Find a Mediator link; no order. **Small claims:** nothing published. **Security:** Directive 18-05 (district-wide weapons ban and screening); 02-02 is tagged for Park on the listing but is written for the Chaffee Judicial Facility.

### Where a practice and a rule above don't mesh (each row quotes both; the rule above controls)
1. `crt-co-park-remote`: the virtual page's prior approval and the county page's "directed by the court" vs. C.R.S. 13-40-113.5(1)(a), (2) and 113(4)(c) in residential county court evictions (as in Chaffee).
2. `crt-co-park-clerk-filing`: the statewide page's fee-waiver e-filing bar vs. 13-40-113.5(1)(b) (whether they mesh is for the courts); 07-03's paper filing reaches only domestic relations and Rule 120 cases.
3. `crt-co-park-sc-not-published` (conditional): Directive 18-03's no audio recordings vs. 13-6-410's tape recording as the small claims transcript, through `crt-co-11jd-cjd-18-03-recordings` (which carries CJD 05-03 VI.D.3(a)).
4. `crt-co-park-courthouse-security`: the 18-05 sign's "RETURN THEM TO YOUR MOTOR VEHICLE" vs. 18-12-105.3's adjacent parking areas (fits only a permit holder carrying concealed or a firearm stored in the vehicle), as in Chaffee.
5. `crt-co-park-closures`: whether a day the court is closed counts among 13-40-112(4)'s "business days" for the next-business-day mailing is for the courts; the course mails by December 24 after a December 23 filing.
6. `crt-co-park-sheriff-service-not-published` and `-sheriff-writ-not-published` (no practice measured): the open questions of the VERIFIED Gilpin rows ((h.5)(II)'s co-tenant readings, 30-1-105.5(2)'s first-paper $35, a notice to quit under (a.5), (gg)'s $200 for service and execution together or each).
- Fits, not conflicts: the Thursday return with 13-40-111(1)'s 7-to-14-day window; a Thursday money appearance with C.R.C.P. 312(a); the Collections page's 8-5 payment hours (the course uses the courthouse hours).

### Judgment calls
- "Civil Return Dates: County Court" is read as county court civil cases, evictions and money cases alike; the course puts the date and time on the summons, and the court's papers control.
- The returns course says outright that a Monday-Wednesday filing leaves 1-3 days to serve and recommends filing on a Thursday or Friday, with the server ready the day the summons issues otherwise; in the weeks before a Thursday holiday or closure it gives the Thursday a week before (6 days). The Chaffee row's Columbus Day sentence is left out: no 7- or 14-day count back from a Thursday lands on a Monday (the small claims row keeps it for the 15-day count).
- The closures row is a court row with the Archuleta course (count-back days through the adjacent weekend, the December 23 filing's mailing by December 24) and the Gilpin lesson for a return set on the closure day: be present at the original time on Monday, December 28 (C.R.S. 24-11-110; December 25 is a legal holiday and December 26-27 a weekend) and go to the window, with 16-05's call as an addition. December 24 is a full-day closure, so no partial-day reading arises.
- Courthouse security is a court row (as Chaffee's): 18-05 is on Fremont's listing too, so it isn't an order "those rows miss" only on Park's; the district row isn't redrafted (lead below).
- Mail filing: a new eviction in person (13-40-112(2)); a money or small claims complaint may be mailed to P.O. Box 190, the box the county page and the Collections page give.
- Sheriff rows without a sheriff source: the VERIFIED Gilpin rows with the court names changed.
- No row sends the landlord to the clerk with questions or asks them to research the court; contacts are given for filing, self-help, rescheduling after a closure (16-05's own step) and reconnecting to a remote hearing.

### Read for the rows (official 2026 C.R.S. text, annotations cut; C.R.C.P. from `rules/lexis/`, rule text only)
C.R.S. 13-6-410, 411.5, 501(5); 13-22-311 (through the Gilpin pieces); 13-40-110, 111, 112, 113, 113.5, 115, 122 (whole); 18-12-105.3, 18-12-114.5; 24-11-101, 24-11-110; 30-1-104 (whole), 105.5, 106, 108, 109, 116; 30-10-515; 38-20-102(3)(a), 38-20-116. C.R.C.P. 303.1, 304, 306, 312, 343, 355; 503, 504, 507, 511, 515. 11th JD Directives 02-02, 07-03, 16-04, 16-05, 18-03 (through the VERIFIED district row), 18-05.

### Contacts (proposed in `park/CONTACTS-PROPOSED.csv`, not yet appended to `court-contacts-CO.csv`)
7 rows: Park County Court clerk, self_help, courthouse; its Small Claims Division clerk; the 11th JD district court's Park location (clerk, self_help, courthouse), as Chaffee's were added. No sheriff_civil row (no sheriff source). `check-court-contacts.py CO` passes on a scratch copy with them appended (274 rows).

### Questions for the checkers
1. `crt-co-park-returns`: are the Thursday counts right (7/6/3/2/1 days by filing weekday; the 0-day Thursdays and the "no working Thursday" weeks; the December 10 and 17, 2026 examples; the 990-date tally), and is "file on a Thursday or Friday" the right course?
2. `crt-co-park-closures`: are the forward and backward days right (December 28, January 4; December 23 and December 31), is the December 23 filing's mailing by December 24 stated at the right width, and is "be present Monday, December 28 at the original time" right for a return set on December 24?
3. `crt-co-park-courthouse-security`: is it right to treat 02-02 (tagged for Park on the listing) as the Chaffee facility's only?
4. `crt-co-park-self-help`: is it right to state the ended CLS Fairplay schedule and the passed Virtual Pro Se Clinic date, and to give Danica Turner's extension from the Judges and Staff page beside the county page's main number?
5. `crt-co-park-clerk-filing`: is mailing a money or small claims complaint to P.O. Box 190 (published as the court's mailing address and for mailed payments) the right course?

### Leads for Claude Code (not done in this unit)
- **Park County Sheriff's civil practice:** no official page links it. If Claude Code can find the county or sheriff site by an allowed route (Taylor's Chrome), sheriff rows (service fees, eviction service, writ, landlord lien if published, collection fees) can replace or add to the two statute-only rows, and a sheriff_civil contact added.
- **11th JD district rows:** Directive 18-05 (weapons, district-wide) and 18-02 (electronic devices in judicial buildings, second amended June 21, 2024) are on all four counties' listings and have no district row (Chaffee's and Park's security rows are court rows); a targeted district fix can read 18-02 and name 18-05 in `crt-co-11jd-which-orders-govern`.
- **VERIFIED 11th JD notes and contacts:** `crt-co-11jd-which-orders-govern` and the 11th JD district contacts say the Park county court is a later unit; once these rows merge, a notes-only fix can point to them.
- **VERIFIED `crt-co-chaffee-returns`:** its rule puts 'at least 7 days before' in single quotes, which isn't in its quote (13-40-112(3) says "at least seven days before"); the same check caught `crt-co-chaffee-remote`'s 'Information Regarding Virtual Proceedings' heading (not quoted) and `crt-co-chaffee-courthouse-security`'s 'return them to your motor vehicle' (the sign is in capitals). Targeted fixes can match this unit's rows.

### Park: round 1 applied; Archuleta targeted fix checked (2026-12-05)
Report: `check-park-2026-12-05-r1.md`. Park: 9 OK, 1 MINOR, 0 serious; the returns row's mailing step points to the December 23, 2026 filing (mail by December 24 though the court is closed), and the clerk contact says Thursday or Friday filing "usually" leaves 6-7 days. The checker recomputed the Thursday counts independently (they match; the log's "990 dates" total should read 1,016, the sum of the drafter's own counts; no row states it). Task B, the Archuleta closures fix: the changed sentences, weekdays and quote pieces are right; one MINOR, applied: a return or hearing the court set on a closure day is attended at its original time on the next full business day under 24-11-110 (Monday, December 28, 2026; Monday, January 4 and Tuesday, January 19, 2027; weekdays recomputed by Claude Code). The row's "check pending" note now records the check.

### Park: round 2 applied (2026-12-05)
Report: `check-park-2026-12-05-r2.md`. 9 OK, 1 MINOR, 0 serious; the one edit applied. The checker's own recount gives the same 1,016 dates and per-weekday counts. The returns row now says Monday, Tuesday and Wednesday filings leave 2, 1 and 0 days to serve in the week before a Thursday holiday or closure: a summons issued Wednesday, December 23, 2026 (return Thursday, December 31; seven days back is the December 24 closure) must be served that day. Claude Code confirmed the example.

### Park: round 3, rule 80 reads, merge (2026-12-05)
`check-park-2026-12-05-r3.md`: 8 OK, 2 MINOR, 0 serious; both edits applied. The returns row adds the Friday before a Thursday closure (5 days: a summons issued Friday, December 18, 2026 is served by Wednesday, December 23); the closures row's mailing course now covers the 2027 Friday closures (June 18, December 24 and 31, 2027 aren't legal holidays, since 24-11-101(2) moves only a Sunday holiday, so a filing the Thursday before is mailed by that Friday). Claude Code's rule 80 reads (24-11-101(1)-(2), 13-40-112(2), (4); weekdays recomputed) and five-rule spot-check matched. All 10 rows are VERIFIED and merged, the 7 contacts appended, the staging file removed. Park County Court and its Small Claims Division are RESEARCHED.

Targeted fix, same day: `crt-co-archuleta-closures` gets the same 2027 mailing sentence (round 3's lead); its independent check rides with the next unit's round 1.

Leads: the Park County Sheriff (Chrome); 11th JD directives 18-02 (devices) and 18-05 (weapons) have no district row; the VERIFIED 11th JD notes and contacts still call Park a later unit; three VERIFIED Chaffee rows (returns, remote, courthouse security) single-quote phrases not in their quote fields.

### Gunnison: drafting (2026-12-05)
Phase 4, unit 36 (busiest first): Gunnison County Court (the Gunnison County Combined Court, 200 E. Virginia Avenue, Gunnison, 7th JD) and its Small Claims Division. No district rows: the `crt-co-7jd-*` rows are VERIFIED from the Montrose and Delta units. Gunnison's order listing (topic 33, 18 pages, 176 items; `gunnison/txt/cjo-index.tsv`) is item for item Montrose's (the same media ids, dates, titles and file names, in the same order), and every order the district rows' source URLs name (2023-04, 2014-2, 2016-05, 2010-05, the Transcript Ordering Policy, 2003-05, 97-4, 2008-05, 96-04, 95-5, 2003-02, 2000-03; media/12017, 12177, 19113, 12187, 16263, 13523, 14028, 13020, 14035, 14288, 13638, 13967), plus 2008-04 (Gunnison district civil e-filing), 2008-06, 2026-03 and the Pro Bono sheet, was refetched and is byte-identical to the Montrose or Delta copy. So no 7th JD order those rows miss is on Gunnison's listing. The one order fetched new to the corpus, **2020-04 (Gunnison County Court Closure, March 19, 2020)**, closed the courthouse on March 20 and 23, 2020 for COVID-19 and is spent; no row. No official page read links the Gunnison County Sheriff, so the two sheriff rows give only the statutes and the course, filed under the court as in Park, Gilpin, Archuleta and Grand. 8 rows in `staging/court-gunnison.csv`, all NEEDS_REVIEW, last checked 2026-12-05:
- court layer, Gunnison County Court: 7 (`crt-co-gunnison-clerk-filing`, `-returns`, `-remote`, `-self-help`, `-mediation-not-published`, `-sheriff-service-not-published`, `-sheriff-writ-not-published`);
- court layer, its Small Claims Division: 1 (`crt-co-gunnison-sc-not-published`).

Every quote was machine-checked against the saved text (each piece split on `[...]`, whitespace collapsed, curly quotes and dashes folded, Unicode compatibility folding, a hyphen at a line break joined), with case annotations cut out first (Lexis rule files after their "Annotations" heading; C.R.S. ANNOTATION blocks to the next section heading): 146 pieces, 0 missing, none matched only without spaces. The builder also checks that every phrase the `rule` field puts in single quotes is in the row's own quote (none flagged). 39 planted negative tests were all caught: near misses on every row (5:00 p.m. clerk hours, 200 "W." Virginia Avenue, a transposed fax, Clerk of Court Fry without Hinsdale, a first-floor clerk's office, a "full-time" County Judge, a transposed collection investigator phone, cash "accepted" by mail, a 2009 date for 2008-04, Thursday returns, 2:00 p.m. returns, Division C for Judge Schumacher, an answer due "before" (not on or before) the return, a Division B-to-D reassignment row, Juneteenth relabeled Independence Day, five days in 13-40-111, Saturdays dropped from 13-40-112(4)'s business days, virtual appearance "without" approval allowed, a transposed Courtroom B code, a transposed phone bridge, a transposed clerk phone, a transposed coordinator phone, transposed Northwest Colorado Legal Services and Uncompahgre phones, forms "free of charge", "is a defense" in 13-40-110, a made-up mediation order link, $45 in (a.5), a "Sheriff Civil Process" quick link, forty-five days in 13-40-115(3), $300 in (gg), cooking utensils dropped from 38-20-102(3)(a), 2008-06 assigning county cases to the Chief Judge, the plaintiff's property in 13-6-411.5(2), ten days in Rule 504(a), a part-time student, December 31, 2027 labeled Christmas), and two pieces present only in annotations (title 13's "An actual appearance always cures a", title 30's "This section is penal and must be"), each confirmed present in the raw file first. The first run let two weak negatives through (a 2026-03 table line that also matched across two printed rows, and a prefix of a real holiday line); both were replaced with tighter ones, and the 2026-03 quote now pins the table's first four rows in order. The builder checks that every id a row names exists, that no id is already merged, that every id starts `crt-co-gunnison-`, that only the two unit courts are used, and that every notes field ends with "Drafted 2026-12-05; no independent check yet." exactly once; the rows script also asserts that no Park, Chaffee, Fremont, Delta or Montrose court fact (Fairplay, P.O. Box 190, Brian Green, Zeerip, Division A, Palmer Street, Thursday returns and others) survives in a rule field except named intended phrases. `check-court-research.py CO` passes (151 courts, 783 rule rows with the staging file). Tools: `~/court-corpus-build/CO/tools/fetch-gunnison.sh`, `build-gunnison-staging.py` (with `--negative-test`; adapted from `build-park-staging.py`) and `gunnison-rows.py`. The statute, rule and federal pieces, and the rule text of the adapted rows, are read at build time from the VERIFIED rows' fields in court-rules-CO.csv and changed only by asserted one-time replacements: the returns row from Park's (Thursday 10:00 a.m. changed to Tuesday 4:00 p.m., counts and examples recomputed), with the 2023-04, 2008-06 and 2026-03 pieces from `crt-co-delta-returns-not-published` and the 2027 holiday and business-day pieces from `crt-co-park-closures`; the remote, self-help and mediation rows from Delta's (same district and page template); both sheriff rows and the small claims row from Park's, the small claims recordings sentence from `crt-co-7jd-transcripts-recordings`; the clerk row written for this unit with the statewide e-filing and statute sentences of Park's.

### Saved (`~/court-corpus-build/CO/courts/gunnison/`, URL, UTC time and SHA-256 in `SOURCES.txt`)
- 44 requests through `tools/fetch-gunnison.sh`, one at a time, 5 s apart, 2026-12-05 16:51:53-16:57:46 UTC, all to www.coloradojudicial.gov; every one answered 200, with no bot page, block, CAPTCHA, timeout or redirect (`FAILURES.txt`: nothing failed, no host blocked; a one-line summary). Text in `gunnison/txt/` (HTML through `tools/h2t.py`, with each page's links; PDFs through `pdftotext -layout`).
- coloradojudicial.gov: `gunnison-county.html` (topic 33), `location-gunnison.html`, `judges-staff.html`, `virtual-courtrooms.html` (the same bytes as `livestream-virtual.html`), `cases-interest.html` (empty), `collections-d07.html` (the same text as the Montrose copy; the HTML differs only in page tokens), `cjo-list-p0.html` to `cjo-list-p17.html` (176 items), `media-12017`, `12177`, `19113`, `12187`, `16263`, `13523`, `14028`, `13020`, `14035`, `14288`, `15408`, `20982`, `11998` (byte-identical to the Montrose copies), `media-13638`, `13967`, `20981` (byte-identical to the Delta copies), `media-12101.pdf` (2020-04; born digital).
- **Site searches** (`?search_api_fulltext=`, first results pages only): "Gunnison County eviction" (12 results), "Gunnison County small claims" (78). The results are statewide pages and files (Sherlocks, legal resource day notices, FED_Filings.xlsx, the 2021 FAQs for Tenants, ELDF reports and tables, self-help contact lists, Trial Courts by County, the record request form, water divisions, old opinions and resumes). None is a Gunnison or 7th JD eviction, small claims, mediation or order document beyond those read, so nothing more was fetched from them. No row cites a search; "none found" is evidence of nothing.
- **No scans quoted:** every order quoted (2023-04, 2008-06, 2026-03) and the Pro Bono sheet are born digital, with text layers; 2026-03's Attachment B was read in its layout text (recusing division in the left column, reassignment on the right). The scanned district orders are quoted only through the VERIFIED district rows, which were checked against their OCR in the Montrose and Delta units.
- **Read from other copies, not re-fetched:** the statewide E-Filing for Non-Attorneys page (`eagle/txt/e-filing-non-attorneys.txt`); the Judicial Branch Holiday Closures page (`grand/holidays.html`; the county page links /holidays).
- **Not fetched:** the other 158 orders on the listing (read or known by title in the Montrose and Delta units; the listing is unchanged); Jury Information, Probation, the Weekend Bond Hearing page (/node/300), the 2026 On-Call Judge List (media/16221), the Office of Dispute Resolution, Find a Mediator, interpreter, ADA, records, transcript and FAQs pages, the Webex and livestream links; the Delta, Hinsdale, Montrose, Ouray and San Miguel pages.
- **The sheriff:** no official page fetched links the Gunnison County Sheriff's Office or Gunnison County's own site. 2020-04 gives only "The Gunnison County Sheriff's Office (970) 641-1113" for emergency protection orders during that 2020 closure; that is a phone number, not a link, and no URL was built from it. No domain was guessed, no web search was made, and nothing was fetched outside coloradojudicial.gov. Lead for Claude Code (Chrome).

### Findings
- **Filing:** Gunnison County Combined Court, 200 E. Virginia Avenue, Gunnison 81230 (clerk's office and courtrooms on the second floor); 970-642-8300; fax 970-642-8350; GunnisonClerk@judicial.state.co.us (the location page's contact information); Clerk of Court Cirenda S. Fry (Gunnison and Hinsdale). Clerk's Office Monday-Friday 8:00-4:30 (county and location pages). "Courthouse Closures and Delays: Operating as normal." No email or fax filing route is named (unlike Delta's page, which names email filing). "The court supplies forms free or for a minimal fee." The county page says the court employs "a District Judge, a part-time County Judge".
- **Payments:** Collections & Payments D07: in person at 200 E. Virginia Avenue 8-5 (wider than the clerk's hours; the course uses 8:00-4:30), check, cash, money order, Visa, Master Card, Discover Card, Apple Pay; pay by phone 970-642-8300; mail by check or money order "to the courthouse at the mailing address shown below", which for Gunnison is the street address (no P.O. box); Collection Investigator 970-642-8359; online payments "for certain fees, fines, and restitution".
- **Returns:** "Civil Return Dates: County Civil-Tuesday at 4:00 p.m. District Court Rule 120-Monday at 8:00 a.m." Under 2023-04 the eviction return is the tenant's answer deadline. The latest Tuesday in the 7-to-14-day window leaves 7 days to serve for a Tuesday filing, 6 for a Wednesday, 5 for a Thursday, 4 for a Friday and 1 for a Monday. Worked for every weekday the court is open from December 7, 2026 through 2030 (1,013 dates): Tuesday 7 (203), 6 (2), 0 (3), none (1); Wednesday 6 (202), 5 (3), none (4); Thursday 5 (199), 4 (3), none (4); Friday 4 (199), 3 (3), none (4); Monday 1 (176), 0 (3), none (4). All 17 "none" dates are in the eight days before a Tuesday holiday two weeks out (July 4, 2028; June 19, 2029; December 25, 2029 and January 1, 2030, which together leave no working Tuesday for any summons issued December 12-24, 2029). No 7- or 14-day count back from a Tuesday lands on a weekend or Monday, so the Monday holidays, Columbus Day and the Friday closures (2027's and the one assumed later, November 10, 2028) change no count; they matter only for the next-business-day mailing.
- **Judges:** County Court Judge Jon R. Schumacher (Division B; Courtroom B, Webex 2590 278 4124); no magistrate listed for Gunnison; six district judges for all six counties. 2008-06 assigns county cases to the county's own judge; 2026-03 reassigns a Division B recusal to Division C. 2026-03's Attachment A names Ashley Burgemeister for Division B (the Delta unit noted the same difference); the row relies on the pages for the judge.
- **Remote:** the virtual page's prior-approval sentence; the page lists every 7th JD judge and magistrate under "Gunnison County Combined Court" (only Courtroom B's Webex link names a Gunnison room, D07-GUNN-DIVB); phone 720-650-7664 plus the code.
- **Self-help:** the 7th JD coordinator Trudy Gastineau (07SRLC@, 970-252-4312); Family Court Facilitator Traci Silverberg; the Pro Bono Resources sheet: Northwest Colorado Legal Services Project for Gunnison and Hinsdale (800.521.6968), Uncompahgre Volunteer Legal Aid (970.249.7202).
- **Mediation:** only the Office of Dispute Resolution and Find a Mediator links; no order. **Small claims:** nothing published.
- **Other page lines, not landlord matters:** the Weekend Bond Hearing Schedule, the On-Call Judge List, the criminal livestream banner and the Gilpin closure banner (Gilpin's).

### Where a practice and a rule above don't mesh (each row quotes both; the rule above controls)
1. `crt-co-gunnison-remote`: the virtual page's prior approval vs. C.R.S. 13-40-113.5(1)(a), (2) and 113(4)(c) in residential county court evictions (as in Delta and Montrose); 2023-04's return-date carve-out through `crt-co-7jd-ao-2023-04-return-remote`.
2. `crt-co-gunnison-clerk-filing`: the statewide page's fee-waiver e-filing bar vs. 13-40-113.5(1)(b) (whether they mesh is for the courts).
3. `crt-co-gunnison-sheriff-service-not-published` and `-sheriff-writ-not-published` (no practice measured): the open questions of the VERIFIED Park rows ((h.5)(II)'s co-tenant readings, 30-1-105.5(2)'s first-paper $35, a notice to quit under (a.5), (gg)'s $200 for service and execution together or each).
- Fits, not conflicts: the Tuesday return with 13-40-111(1)'s 7-to-14-day window; a Tuesday money appearance with C.R.C.P. 312(a); 2018-04's small claims recordings with 13-6-410 (through `crt-co-7jd-transcripts-recordings`); the Collections page's 8-5 payment hours (the course uses the clerk's hours).

### Judgment calls
- "County Civil" is read as county court civil cases, evictions and money cases alike; the course puts the date and time on the summons, and the court's papers control.
- The returns course says outright that a Monday filing leaves 1 day to serve and recommends filing on a Tuesday or Wednesday; in the weeks before a Tuesday holiday it gives the Tuesday a week before (6 days), except in December 2029, when both Christmas and New Year's Day are Tuesdays and the first workable filing day after December 11 is Wednesday, December 26 (5 days). Every dated example was recomputed with Python's calendar.
- Closures (the lessons from the Gilpin, Park and Archuleta rounds): Gunnison lists none. The returns row carries the 24-11-110 course for a return or hearing that falls on a day the court turns out to be closed (be present at the original time on the next full business day; watch for the clerk's notice under 2016-05), and the next-business-day mailing course for the Judicial Branch's 2027 Friday closures (a Thursday, June 17, December 23 or December 30, 2027 filing is mailed by that Friday, since 13-40-112(4)'s business days exclude only weekends and legal holidays and 24-11-101(2) moves only a Sunday holiday). The small claims row's 15-day count back names those Friday closures; its "last earlier day that isn't one" carries a count back past an adjacent weekend too.
- No closures row: Gunnison lists no closure, and the district closure order is the VERIFIED `crt-co-7jd-ao-2016-05-closures`.
- Mail filing: a new eviction in person (13-40-112(2)); a money or small claims complaint may be mailed to 200 E. Virginia Avenue, the only address the Collections page gives for mailed payments (as in the VERIFIED Archuleta row's street address).
- The virtual courtrooms page is treated as a district template, as in Delta: only Courtroom B (Judge Schumacher) is relied on.
- Sheriff rows without a sheriff source: the VERIFIED Park rows with the court names changed. 2020-04's sheriff phone number is in notes only (an emergency protection order line during a 2020 closure).
- No weapons, devices or eviction resources row: the VERIFIED 7th JD rows cover weapons (2003-02) and devices (2010-05); no Gunnison page publishes more.
- No row sends the landlord to the clerk with questions or asks them to research the court; contacts are given for filing, paying, self-help and reconnecting to a remote hearing.

### Read for the rows (official 2026 C.R.S. text, annotations cut; C.R.C.P. from `rules/lexis/`, rule text only)
C.R.S. 13-6-410, 411.5, 501(5); 13-40-110, 111, 112, 113, 113.5, 115, 122 (whole); 24-11-101, 24-11-110; 30-1-104 (whole), 105.5, 106, 108, 109, 116; 30-10-515; 38-20-102(3)(a), 38-20-116. C.R.C.P. 303.1, 304, 306, 312, 343, 355; 503, 504, 507, 511, 515. 7th JD Administrative Orders 2023-04, 2008-06 (amended July 15, 2026), 2026-03 (with Attachments A and B), 2008-04 and 2020-04 (text layers), and the Pro Bono Resources sheet.

### Contacts (proposed in `gunnison/CONTACTS-PROPOSED.csv`, not yet appended to `court-contacts-CO.csv`)
6 rows: Gunnison County Court clerk, self_help, courthouse; its Small Claims Division clerk; the 7th JD district court's Gunnison location (clerk, courthouse; the 7th JD self_help row from the Montrose unit already covers the coordinator). No sheriff_civil row (no sheriff source). `check-court-contacts.py CO` passes on a scratch copy with them appended (280 rows).

### Questions for the checkers
1. `crt-co-gunnison-returns`: are the Tuesday counts right (7/6/5/4/1 days by filing weekday; the 0-day and "no working Tuesday" weeks before July 4, 2028, June 19, 2029 and the December 2029 pair; the 1,013-date tally), and is "file on a Tuesday or Wednesday" the right course? Is the 2027 Friday mailing sentence rightly placed in this row (no closures row)?
2. `crt-co-gunnison-returns`: is relying on the Judges and Staff page for Division B (Schumacher) while citing 2026-03 only for the Division B-to-C reassignment right, given that 2026-03's Attachment A names Burgemeister?
3. `crt-co-gunnison-clerk-filing`: is mailing a money or small claims complaint to 200 E. Virginia Avenue (published only as the courthouse address, under mailed payments) the right course?
4. `crt-co-gunnison-sc-not-published`: is the 2027 Friday closures example in the 15-day count right, and is "2008-06 assigns small claims to the county judge" a fair reading of "County Court cases in every county"?
5. Is it right to draft no district row, given that the listing and the refetched orders match the Montrose and Delta copies byte for byte?

### Leads for Claude Code (not done in this unit)
- **Gunnison County Sheriff's civil practice:** no official page links it (only 2020-04's phone number for emergency protection orders). If Claude Code can find the county or sheriff site by an allowed route (Taylor's Chrome), sheriff rows (service fees, eviction service, writ, landlord lien if published, collection fees) can replace or add to the two statute-only rows, and a sheriff_civil contact added.
- **VERIFIED 7th JD notes and contacts:** `crt-co-7jd-which-orders-govern` describes the Montrose listing and says the Gunnison county court is a later unit, as does the 7th JD queue line in `courts-CO.csv`; once these rows merge, a notes-only fix can point to them and record that Gunnison's listing is the same 176 items.
- **2026-03 vs. the pages:** Attachment A (July 15, 2026) names Ashley Burgemeister for Division B and Joseph Gaffney for MD1; the Judges and Staff and virtual pages name Jon R. Schumacher (Division B, Gunnison) and Molly B. Newman (MD1). Not relied on beyond the reassignment table.

### Gunnison: round 1 applied; Archuleta and Park 2027 sentence (2026-12-05)
Report: `check-gunnison-2026-12-05-r1.md`. Gunnison: 6 OK, 2 MINOR, 0 serious; all edits applied. The checker's own recount matches every Tuesday count and dated example. The returns row's 2027 Friday mailing sentence now gives both readings (the Judicial Branch page lists the three Fridays among "the legal holidays for the 2027 calendar year"; 24-11-101(2) moves only a Sunday holiday), leaves the question to the courts, and keeps the safe course: mail that day or by the Friday. The notes' tally adds the four Columbus Day Mondays (1,017). The self-help row and contact no longer tie Uncompahgre Volunteer Legal Aid to Gunnison and Hinsdale (the Pro Bono sheet names no county for it). Task B, the Archuleta 2027 sentence: dates, weekdays and course right; the same both-ways wording applied. Targeted fix, same day: `crt-co-park-closures` gets the same wording (course unchanged); its independent check rides with Gunnison's round 2.

### Gunnison: round 2 (clean), spot-check, merge (2026-12-05)
`check-gunnison-2026-12-05-r2.md`: all 8 rows and 6 contacts OK, no edits; the checks stop early on a clean round (SOP rule 80), and no row changed after the last check, so no rule 80 reads were needed. The checker's own recount of 1,017 filing days matches the returns row. Claude Code's five-rule spot-check (24-11-110; 24-11-101(1), including Cabrini Day as the first Monday in October; 13-40-111(1); 13-40-112(2); C.R.C.P. 306(a)(2), whose list adds "the second Monday in October, observed as Columbus Day") matched. All 8 rows VERIFIED and merged, 6 contacts appended, staging removed; Gunnison County Court and its Small Claims Division RESEARCHED. Task B: the Park closures rewording checked OK.

Leads: the Gunnison County Sheriff (Chrome); the 7th JD notes and queue line that still call Gunnison a later unit; 2026-03's Attachment A names Burgemeister for Division B where the court's pages name Schumacher; the three 2027 Fridays are likely federal holidays too (post offices closed), which the mailing course already covers by offering same-day mailing; the 2029-30 examples assume no new closures.

### Huerfano: drafting (2026-12-05)
Phase 4, unit 37 (busiest first): Huerfano County Court (the Huerfano County Judicial Center, 200 West 5th Street, Suite 141, Walsenburg, 3rd JD) and its Small Claims Division. No district rows: the `crt-co-3jd-*` rows are VERIFIED from the Las Animas unit. Huerfano's order listing (topic 35, one page) is item for item the Las Animas listing (22-09 and 18-06, each listed twice, the same titles, dates, file names and media links 6215/6461 and 6216/6462), and all four files were refetched and are byte-identical to the Las Animas copies (`cjo-18-06.pdf`, `cjo-22-09.pdf`), so no 3rd JD order those rows miss is on Huerfano's listing. No official page read links the Huerfano County Sheriff, so the two sheriff rows give only the statutes and the course, filed under the court as in Gunnison, Park, Gilpin, Archuleta and Grand. 8 rows in `staging/court-huerfano.csv`, all NEEDS_REVIEW, last checked 2026-12-05:
- court layer, Huerfano County Court: 7 (`crt-co-huerfano-clerk-filing`, `-returns`, `-remote`, `-self-help`, `-mediation-not-published`, `-sheriff-service-not-published`, `-sheriff-writ-not-published`);
- court layer, its Small Claims Division: 1 (`crt-co-huerfano-sc-not-published`).

Every quote was machine-checked against the saved text (each piece split on `[...]`, whitespace collapsed, curly quotes and dashes folded, Unicode compatibility folding, a hyphen at a line break joined), with case annotations cut out first (Lexis rule files after their "Annotations" heading; C.R.S. ANNOTATION blocks to the next section heading): 145 pieces, 0 missing, none matched only without spaces. The builder also checks that every phrase the `rule` field puts in single quotes is in the row's own quote (none flagged). 41 planted negative tests were all caught: near misses on every row (a 5:00 p.m. close, 200 "East" 5th Street, a transposed fax, "does NOT accept fax filings" without email, the clerk listed for Las Animas, a transposed telephone payment number, Apple Pay at the window, cash "accepted" by mail, a $35 payment plan fee, Tuesday returns, 10:30 a.m. returns, "Option 1" for eviction return dates, Judge Mann listed for Las Animas, five days in 13-40-111, Saturdays dropped from 13-40-112(4)'s business days, Thanksgiving on November 18, 2027, "Indigenous Peoples Day" in Rule 306(a)(2), 35 days in Rule 312(a), virtual appearance "without" approval allowed, a transposed Courtroom A code, a transposed phone bridge, a transposed magistrate code, a transposed clerk phone, a transposed coordinator phone, the coordinator for Huerfano only, a "Transcript Request Form" in Important Links, "is a defense" in 13-40-110, ten or fewer homes in the mediation exception, $45 in (a.5), a "Sheriff Civil Process" quick link, 18-06 dated 2019 on the listing, forty-five days in 13-40-115(3), $300 in (gg), cooking utensils dropped from 38-20-102(3)(a), transcripts through the Court Executive in 18-06, the plaintiff's property in 13-6-411.5(2), ten days in Rule 504(a), a part-time student, December 24, 2027 labeled New Year's Day), and two pieces present only in annotations (title 13's "An actual appearance always cures a", title 30's "This section is penal and must be"), each confirmed present in the raw file first. The first run let one weak negative through (Important Links ending "Transcript Request", which the page does have: the first reading of the page text was cut short); the self-help row was corrected to the page and the negative replaced. The builder checks that every id a row names exists, that no id is already merged, that every id starts `crt-co-huerfano-`, that only the two unit courts are used, and that every notes field ends with "Drafted 2026-12-05; no independent check yet." exactly once; the rows script also asserts that no Las Animas, Gunnison, Park or 7th/11th JD court fact (Trinidad, Room 304, Berumen, Montero, 10:30, Courtroom C, Virginia Avenue, Schumacher, Tuesday at 4, 2008-06, 2023-04, 2016-05 and others) survives in a rule field except named intended phrases. `check-court-research.py CO` passes (151 courts, 791 rule rows with the staging file). Tools: `~/court-corpus-build/CO/tools/fetch-huerfano.sh`, `build-huerfano-staging.py` (with `--negative-test`; adapted from `build-gunnison-staging.py`) and `huerfano-rows.py`. The statute, rule and federal pieces, and the rule text of the adapted rows, are read at build time from the VERIFIED rows' fields in court-rules-CO.csv and changed only by asserted one-time replacements: the clerk row's e-filing, 13-40-113.5 and statewide sentences and the remote, self-help and mediation rows from Las Animas's (same district, same page templates and collections page); the returns row written for this unit, with the magistrate, statute, money-case, mailing (2027 Fridays both ways) and victim-survivor pieces from `crt-co-gunnison-returns`, the Rule 306 "next day" and Columbus Day pieces from `crt-co-las-animas-returns` and the 2027 closure pieces from `crt-co-park-closures`; both sheriff rows and the small claims row from Gunnison's, the small claims transcript sentences from `crt-co-las-animas-sc-not-published`.

### Saved (`~/court-corpus-build/CO/courts/huerfano/`, URL, UTC time and SHA-256 in `SOURCES.txt`)
- 14 requests through `tools/fetch-huerfano.sh`, one at a time, 5 s apart, 2026-12-05 17:23:29-17:25:13 UTC, all to www.coloradojudicial.gov; every one answered 200, with no bot page, block, CAPTCHA, timeout or redirect (`FAILURES.txt`: nothing failed, no host blocked; a one-line summary). Text in `huerfano/txt/` (HTML through `tools/h2t.py`, with each page's links).
- coloradojudicial.gov: `huerfano-county.html` (topic 35), `location-huerfano.html`, `judges-staff.html`, `virtual-courtrooms.html` (the same bytes as `livestream-virtual.html`, the county page's Quick Links "Virtual Courtrooms"), `cases-interest.html` (empty), `cjo-list-p0.html` (the listing: four items, two orders), `collections-d03.html` (the same text as the Las Animas copy), `cjo-18-06.pdf` (media/6216), `cjo-22-09.pdf` (media/6215), `media-6462.pdf` and `media-6461.pdf` (the listing's second links), all four byte-identical to the Las Animas copies.
- **Site searches** (`?search_api_fulltext=`, first results pages only): "Huerfano County eviction" (13 results), "Huerfano County small claims" (70). The results are statewide pages and files (the traffic violation scam notice, Sherlocks, legal resource day notices, FED_Filings.xlsx, the 2021 FAQs for Tenants, ELDF reports and tables, self-help contact lists, Trial Courts by County, the record request form, water divisions, old opinions and resumes). None is a Huerfano or 3rd JD eviction, small claims, mediation or order document beyond those read, so nothing more was fetched from them. No row cites a search; "none found" is evidence of nothing.
- **Scan:** 18-06 (media/6216) is a 3-page scan with no text layer. The one sentence a Huerfano row quotes from it ("Official transcripts of proceedings may be ordered through the office of the Clerk of Court.") was read on the page image of page 1 (rendered with `pdftoppm`) and matches the checked Las Animas transcript (`las-animas/txt/cjo-18-06.transcript.txt`), which the builder checks it against.
- **Read from other copies, not re-fetched:** the statewide E-Filing for Non-Attorneys page (`eagle/txt/e-filing-non-attorneys.txt`); the Judicial Branch Holiday Closures page (`grand/holidays.html`; the county page links /holidays).
- **Not fetched:** Jury Information, Probation, the Weekend Bond Hearing page (/courts/trial-courts/bond-hearing-office-2), the Transcript Request and Record Search Request forms, the protection order and guardian videos, the docket search, the ADA, FAQs, Find a Mediator, interpreter and records pages, the Webex and livestream links; the Las Animas page.
- **The sheriff:** no official page fetched links the Huerfano County Sheriff's Office or Huerfano County's own site (no page read mentions the sheriff). No domain was guessed, no web search was made, and nothing was fetched outside coloradojudicial.gov. Lead for Claude Code (Chrome).

### Findings
- **Filing:** Huerfano County Judicial Center, 200 West 5th Street, Suite 141, Walsenburg 81089; 719-793-7100; fax 719-738-5717 listed, but "Huerfano County Combined Court does NOT accept fax or emailed filings." Hours Monday-Friday 8:00 a.m.-12:00 p.m. and 1:00-4:00 p.m. No separate mailing address (the location page's collections "In-person and Mailing Address" is the same street address). Clerk of Court and Probate Registrar Lorraine A. Cisneros.
- **Payments:** the D03 window 8-12 and 1-4 (check, cash, money order, Visa, Master Card, Discover); mail by check or money order to the county mailing address; telephone payments 719-793-7189 (Huerfano location page) or 719-846-3317 (the district collections page, also the Las Animas number); Collections Investigator 719-497-8242, 03Collections@, office in Trinidad. The $25 payment plan fee is for fines and fees at sentencing.
- **Returns:** "Return Dates for County Court MONEY DEMAND cases and all other CIVIL RETURN Dates are Thursdays at 10:00 a.m." and "Return Dates for County Court EVICTIONS/REMOVAL OF UNAUTHORIZED PERSONS-Contact the Clerk's Office at 719-793-7100 Option 2". No eviction weekday or time is published. Money case: the fourteenth day before a Thursday is a Thursday, so a Thursday holiday or closure moves it to the Wednesday before. Worked for every weekday the court is open from December 7, 2026 through 2030 (1,013 dates), the latest Thursday 63 days or less out leaves Thursday 49 days (195), 48 (5), 42 (6); Friday 48 (195), 47 (5), 41 (6); Monday 45 (176), 44 (1), 38 (6); Tuesday 44 (198), 43 (5), 37 (6); Wednesday 43 (198), 42 (5), 36 (6); 195+5+6+195+5+6+176+1+6+198+5+6+198+5+6 = 1,013. The week-less dates are in September (the latest Thursday is Thanksgiving or Veterans Day 2027), the day-less dates in October and May 16-22, 2030 (July 4, 2030 two weeks before the latest Thursday).
- **Judges:** County Court Judge Dawn Mann (Huerfano; Courtroom A, Meeting Codes: 928 365 885 by 720-650-7664); Magistrate Keri Williams (both counties; Courtroom B, 415-655-0001, 2664 472 2762##); Chief Judge John "Clay" McKisson and District Judge Pierce L. Fowler (Courtroom B); Court Executive Bob Kreiman. The Las Animas virtual page lists Judge Mann in a Las Animas Courtroom D with the same code as "415-655-0001 with access code of: 928 365 885##"; the Huerfano page gives 720-650-7664.
- **Remote:** the virtual page's prior-approval sentence (as in Las Animas).
- **Self-help:** Self-Represented Litigant Coordinator Sam Benson (719-497-8252), both counties; Family Court Facilitator Kerry Gabrielson. No legal aid or housing list.
- **Mediation:** only the statewide Find a Mediator link; no order. **Small claims:** nothing published. **Closures:** the county page lists none; no 3rd JD closure order.
- **Other page lines, not landlord matters:** the traffic violation scam notice, the Weekend Bond Hearing Schedule, the protection order and guardian videos, the criminal livestream banner and the Gilpin closure banner (Gilpin's).

### Where a practice and a rule above don't mesh (each row quotes both; the rule above controls)
1. `crt-co-huerfano-remote`: the virtual page's prior approval vs. C.R.S. 13-40-113.5(1)(a), (2) and 113(4)(c) in residential county court evictions (as in Las Animas).
2. `crt-co-huerfano-clerk-filing`: the statewide page's fee-waiver e-filing bar vs. 13-40-113.5(1)(b) (whether they mesh is for the courts).
3. `crt-co-huerfano-returns`: whether the Judicial Branch's 2027 Friday closures are legal holidays for 13-40-112(4)'s next-business-day mailing is for the courts (the page lists them among "the legal holidays for the 2027 calendar year"; 24-11-101(2) moves only a Sunday holiday); the course mails that day or at the latest the Friday.
4. `crt-co-huerfano-sheriff-service-not-published` and `-sheriff-writ-not-published` (no practice measured): the open questions of the VERIFIED Gunnison rows ((h.5)(II)'s co-tenant readings, 30-1-105.5(2)'s first-paper $35, a notice to quit under (a.5), (gg)'s $200 for service and execution together or each).
- Fits, not conflicts: a Thursday money appearance with C.R.C.P. 312(a); an eviction return date given by the Clerk's Office with 13-40-111(1) (the date must still fall 7 to 14 days out, and the clerk issues the summons, C.R.C.P. 303.1(b)); 18-06's transcripts through the Clerk of Court with 13-6-410's tape recording for a small claims appeal.

### Judgment calls
- "MONEY DEMAND cases and all other CIVIL RETURN Dates" is read as county court civil returns other than evictions; whether small claims trials sit on that docket isn't stated, so the small claims row follows the court's notice of trial.
- Eviction returns: the page directs parties to the Clerk's Office for the date, so the course has the landlord get it there (at the counter when filing, or at the published number and option) and use the summons as issued. This is the court's own published filing step, not a question about the court's practice; it is a question for the checkers below. No days-to-serve count by filing weekday is given for evictions (no weekday is published); the course says the date may be as soon as 7 days out, leaving only the day the summons issues, so the server should be ready that day.
- The money-case count: the latest Thursday in the 63-day window is given by filing weekday (49/48/45/44/43 days) with the week-less and day-less cases; the Friday and Monday closures and holidays don't change a Thursday count.
- Closures (the Park, Gunnison, Archuleta and Gilpin lessons): Huerfano lists none, so no closures row; the returns row carries the 24-11-110 course (a return set on Friday, December 24, 2027 stands continued to Monday, December 27, 2027), the Gilpin partial-day course (appear at the set time if open, and also at the original time on the next full business day if not heard or reset), the 2027 Friday mailing both ways, and the count-back examples (Friday, June 25, 2027 return: by Thursday, June 17; Monday, October 18, 2027: by Friday, October 8, Columbus Day). The small claims row counts back past an adjacent weekend (a Monday, January 10, 2028 trial: by Thursday, December 23, 2027, past Sunday, December 26, Christmas on Saturday and the December 24 closure). Every dated example was recomputed with Python's calendar. Cabrini Day (24-11-101(1)) and Columbus Day (Rule 306(a)(2)) are both named.
- The returns row's closure course doesn't use the 11th JD's "go to the window" step (16-05 is Park's district); the 3rd JD has no closure order, so the course is 24-11-110 and the court's notice.
- Mail filing: a new eviction at the counter (13-40-112(2)); a money or small claims complaint may be mailed to the Judicial Center, the only address published (the location page calls it the "In-person and Mailing Address").
- Telephone payments: both published numbers are given; the course says "by phone".
- Sheriff rows without a sheriff source: the VERIFIED Gunnison rows with the court names and the order sentence changed.
- No weapons, devices or security row: 18-06 is the VERIFIED district row; no Huerfano page publishes more.
- No row sends the landlord to the clerk with questions or asks them to research the court; contacts are given for filing (including getting the eviction return date the page directs), paying, self-help and reconnecting to a remote hearing.

### Read for the rows (official 2026 C.R.S. text, annotations cut; C.R.C.P. from `rules/lexis/`, rule text only)
C.R.S. 13-6-410, 411.5, 501(5); 13-40-110, 111, 112, 113, 113.5, 115, 122 (whole); 24-11-101, 24-11-110; 30-1-104 (whole), 105.5, 106, 108, 109, 116; 30-10-515; 38-20-102(3)(a), 38-20-116. C.R.C.P. 303.1, 304, 306, 312, 343, 355; 503, 504, 507, 511, 515, 519. 3rd JD Administrative Order 18-06 (page 1 image) and the order listing.

### Contacts (proposed in `huerfano/CONTACTS-PROPOSED.csv`, not yet appended to `court-contacts-CO.csv`)
6 rows: Huerfano County Court clerk, self_help, courthouse; its Small Claims Division clerk; the 3rd JD district court's Huerfano location (clerk, courthouse; the 3rd JD self_help row from the Las Animas unit already covers the coordinator). No sheriff_civil row (no sheriff source). `check-court-contacts.py CO` passes on a scratch copy with them appended (286 rows).

### Questions for the checkers
1. `crt-co-huerfano-returns`: is "get the eviction return date from the Clerk's Office as the county page directs" a court filing step the row may give (not a question routed to the clerk), and is the "as soon as 7 days out, so be ready to serve the day the summons issues" course the right width?
2. `crt-co-huerfano-returns`: are the Thursday money-case counts right (49/48/45/44/43; the week-less and day-less dates; the 1,013-date tally) and the examples (December 9, 2027 appearance served by November 24; June 25 and October 18, 2027 returns; the December 24, 2027 continuance to December 27)?
3. `crt-co-huerfano-sc-not-published`: is the January 10, 2028 count-back example right, and is reading the Thursday "all other CIVIL RETURN Dates" as not settling small claims trials right?
4. `crt-co-huerfano-remote`: the Huerfano page gives Judge Mann's code with 720-650-7664 and no "##"; the Las Animas page gives the same code with 415-655-0001 and "##". Is giving the Huerfano page's number, with the court's connection information controlling, right?
5. `crt-co-huerfano-clerk-filing`: is giving both telephone payment numbers right?
6. Is it right to draft no district row, given that the listing and the refetched orders match the Las Animas copies byte for byte?

### Leads for Claude Code (not done in this unit)
- **Huerfano County Sheriff's civil practice:** no official page links it. If Claude Code can find the county or sheriff site by an allowed route (Taylor's Chrome), sheriff rows (service fees, eviction service, writ, landlord lien if published, collection fees) can replace or add to the two statute-only rows, and a sheriff_civil contact added.
- **VERIFIED 3rd JD notes and contacts:** `crt-co-3jd-which-orders-govern` and the 3rd JD district clerk contact (line 235) say Huerfano County Court is a later unit, as does the 3rd JD queue line in `courts-CO.csv`; once these rows merge, a notes-only fix can point to them and record that Huerfano's listing is the same two orders.
- **Judge Mann's dial-in:** the two county pages list the same meeting code with different numbers (above); the VERIFIED Las Animas courthouse contact gives the Las Animas page's form.

### Huerfano: round 1 applied (2026-12-05)
Report: `check-huerfano-2026-12-05-r1.md`. 6 OK, 2 MINOR, 0 serious; all 5 edits applied, contacts unchanged. Question 1: the eviction return date is set when the summons issues at filing (13-40-111(1); C.R.C.P. 303.1(b)), so the returns row now makes the date part of filing at the counter and no longer gives a phone call as the course; it adds the case of a summons issued on Columbus Day (courts open, a 306(a)(2) legal holiday) with a 7-day return, which leaves no day to serve and goes to the alias summons step. The money-case tally is 1,017 with the four Columbus Days (the drafting entry's 1,013 is superseded). The self-help row's two Highlights forms are the same links as Records Request and Transcript Request.

### Huerfano: round 2 applied (2026-12-05)
Report: `check-huerfano-2026-12-05-r2.md`. 7 OK, 1 MINOR, 0 serious; 3 row edits and 1 contact edit applied. The alias step rests on 13-40-112(2) and 13-40-115(1) (no county court rule names it), the clerk issues it at the counter (C.R.C.P. 303.1(b)), and it is mailed by the next business day after it issues; a Columbus Day filing (the only day leaving no day to serve) is avoided by filing another day; the stale phone route is gone from the returns notes and the clerk contact's hours. The checker's recount (1,017 money-case filing days) and every dated example match.

### Huerfano: round 3, rule 80 reads, merge (2026-12-05)
`check-huerfano-2026-12-05-r3.md`: 7 OK, 1 MINOR, 0 serious; the edit applied. The returns row's mailing step now says Columbus Day is still a business day for the next-business-day mailing (24-11-101(1) lists Cabrini Day, not Columbus Day), while 306(a)(2) treats it as a holiday for counting back; the reach is for the courts, and the course is to mail that day or at the latest the Monday. Claude Code's rule 80 reads and five-rule spot-check matched. All 8 rows VERIFIED and merged, 6 contacts appended, staging removed; Huerfano County Court and its Small Claims Division RESEARCHED.

Leads: the Huerfano County Sheriff (Chrome); `crt-co-3jd-which-orders-govern`, contact line 235 and the queue line that still call Huerfano a later unit; Judge Mann's meeting code listed with two dial-in numbers (720-650-7664 on the Huerfano page, 415-655-0001 on the Las Animas page); the Columbus Day mailing point may reach other VERIFIED returns rows with one-weekday returns (Park, Gunnison) where a Friday filing precedes it.

### Pitkin: drafting (2026-12-05)
Phase 4, unit 38 (busiest first): Pitkin County Court (the Pitkin County Courthouse, 506 E Main Street, Aspen, 9th JD) and its Small Claims Division. No district rows: the `crt-co-9jd-*` rows are VERIFIED from the Garfield unit. Pitkin's order listing (topic 55, five pages, 46 items; `pitkin/txt/cjo-index.tsv`) is item for item a subset of the Garfield listing (60 items; the same media ids, dates, titles and file names), plus one Pitkin-only item with no file linked: **26-02, Order Approving a Reduction in Courthouse Hours in Pitkin County (09/28/2026)**. Every order the district rows rest on (05-07, 16-01, 10-03, 23-02, 20-02; media/5702, 21788, 5714, 5755, 5635, the last also byte-identical to the county-page WebEx file the Garfield unit saved) and the two newest assignment orders (25-08, 25-09; media/21468, 21469) were refetched and are byte-identical to the Garfield copies. So no 9th JD order those rows miss is on Pitkin's listing, except that 26-02 can't be read (no file); its subject is covered by the county page's hours "As of October 1st, 2026". The 15 Garfield-only items (23-06, 25-01, 25-02, 25-05, 25-06, 25-07, the D&N plan, 13-05, 05-06, 98-07 and five older ones) are Garfield's or read in that unit. No official page read links the Pitkin County Sheriff, so the two sheriff rows give only the statutes and the course, filed under the court as in Huerfano, Gunnison, Park, Gilpin, Archuleta and Grand. 9 rows in `staging/court-pitkin.csv`, all NEEDS_REVIEW, last checked 2026-12-05:
- court layer, Pitkin County Court: 8 (`crt-co-pitkin-clerk-filing`, `-returns`, `-remote`, `-self-help`, `-mediation-not-published`, `-sheriff-service-not-published`, `-sheriff-writ-not-published`, `-transcripts`);
- court layer, its Small Claims Division: 1 (`crt-co-pitkin-sc-not-published`).

Every quote was machine-checked against the saved text (each piece split on `[...]`, whitespace collapsed, curly quotes and dashes folded, Unicode compatibility folding, a hyphen at a line break joined), with case annotations cut out first (Lexis rule files after their "Annotations" heading; C.R.S. ANNOTATION blocks to the next section heading): 162 pieces, 0 missing, none matched only without spaces. The builder also checks that every phrase the `rule` field puts in single quotes is in the row's own quote (none flagged). 51 planted negative tests were all caught on the first run: near misses on every row (a 4:00 p.m. close on the location page, 605 for 506 E Main Street, a 4:30 Wednesday close, hours "As of October 1st, 2025", a transposed courthouse phone, the clerk listed for Garfield County, Suite F for the payments window, Apple Pay, cash "accepted" by mail, a $35 payment plan fee, 26-02 dated 2025, 10am money returns, money returns that include evictions, a November 28th closure, Judge Andrews in Division K, five days in 13-40-111, Saturdays dropped from 13-40-112(4)'s business days, Thanksgiving on November 18, 2027, "Indigenous Peoples Day" in Rule 306(a)(2), 35 days in Rule 312(a), virtual appearance "without" approval allowed, a transposed Andrews meeting code, a transposed phone bridge, Magistrate McConaughy in Division C, a transposed courthouse phone, a transposed coordinator phone, the coordinator for Pitkin only, a "Transcript Request Form" in Important Links, "is a defense" in 13-40-110, ten or fewer homes in the mediation exception, a 26-02 "approving mediation", $45 in (a.5), a "Sheriff Civil Process" quick link, forty-five days in 13-40-115(3), $300 in (gg), cooking utensils dropped from 38-20-102(3)(a), audio recordings "are available", 24 hours to download the recording, a $25 audio recording, expedited transcripts in 30 days, JDF 4 revised 2023, a district that "will copy" recordings, Courtreporter09 as the Pitkin transcript email, small claims on the Thursday money docket, the plaintiff's property in 13-6-411.5(2), ten days in Rule 504(a), a part-time student, December 24, 2027 labeled New Year's Day, Magistrate McConaughy in Division H), and two pieces present only in annotations (title 13's "An actual appearance always cures a", title 30's "This section is penal and must be"), each confirmed present in the raw file first. The builder checks that every id a row names exists, that no id is already merged, that every id starts `crt-co-pitkin-`, that only the two unit courts are used, and that every notes field ends with "Drafted 2026-12-05; no independent check yet." exactly once; the rows script also asserts that no Huerfano, Las Animas, Gunnison, Park, Garfield-location or 3rd/7th/11th JD court fact (Walsenburg, Dawn Mann, Keri Williams, 719-, 10:00, Option 2, Courtroom A/B, Glenwood, Rifle, Courtreporter09, 970-928-3065, Pototsky, 23-06, 4:00 p.m. and others) survives in a rule field. `check-court-research.py CO` passes (151 courts, 800 rule rows with the staging file). Tools: `~/court-corpus-build/CO/tools/fetch-pitkin.sh`, `build-pitkin-staging.py` (with `--negative-test`; adapted from `build-huerfano-staging.py`), `pitkin-rows.py` and `pitkin-calendar.py` (the money-case counts and every dated example; output in `pitkin/calc/`). The statute, rule and federal pieces, and the rule text of the adapted rows, are read at build time from the VERIFIED rows' fields in court-rules-CO.csv and changed only by asserted one-time replacements: the returns, remote, self-help, mediation, both sheriff and small claims rows from Huerfano's (the returns row with the court facts, the Thursday 11:00 time, the eviction return-date step and the closure examples changed; the counts recomputed); the clerk row written for this unit with Huerfano's e-filing, 13-40-113.5 and statewide sentences; the transcripts row written for this unit with the appeal and rent-deposit sentences and pieces of `crt-co-9jd-ao-05-07-recordings`.

### Saved (`~/court-corpus-build/CO/courts/pitkin/`, URL, UTC time and SHA-256 in `SOURCES.txt`)
- 21 requests through `tools/fetch-pitkin.sh`, one at a time, 5 s apart, 2026-12-05 18:41:36-18:48:25 UTC, all to www.coloradojudicial.gov; every one answered 200, with no bot page, block, CAPTCHA, timeout or redirect (`FAILURES.txt`: nothing failed, no host blocked; a one-line summary). Text in `pitkin/txt/` (HTML through `tools/h2t.py`, with each page's links; PDFs through `pdftotext -layout`).
- coloradojudicial.gov: `pitkin-county.html` (topic 55), `location-pitkin.html`, `judges-staff.html`, `virtual-courtrooms.html`, `cases-interest.html` (empty), `collections-d09.html` (the same text as the Garfield copy), `cjo-list-p0.html` to `cjo-list-p4.html` (46 items), `media-1526.pdf` (JDF 4, Transcript Request Form, R: April 24, 2024; the county page's link), `media-5702`, `21788`, `5714`, `5755`, `5635`, `21468`, `21469` (byte-identical to the Garfield copies).
- **Site searches** (`?search_api_fulltext=`, first results pages only): "Pitkin County eviction" (13 results), "Pitkin County small claims" (94). The results are statewide pages and files (Sherlocks, legal resource day notices, the 9th JD's 2020-05 COVID order, FED_Filings.xlsx, the 2021 FAQs for Tenants, ELDF reports and tables, self-help contact lists, Trial Courts by County, the record request form, water divisions, a 9th JD overview (09_Overview.pdf, not fetched), old opinions and resumes). None is a Pitkin or 9th JD eviction, small claims, mediation or order document beyond those read, so nothing more was fetched from them. No row cites a search; "none found" is evidence of nothing.
- **No scans quoted:** JDF 4 and 05-07 (media/5702) are born digital, with text layers (checked with `pdffonts`); 05-07's "will not copy" sentence is quoted from its text layer. No other order is quoted.
- **Read from other copies, not re-fetched:** the statewide E-Filing for Non-Attorneys page (`eagle/txt/e-filing-non-attorneys.txt`); the Judicial Branch Holiday Closures page (`grand/holidays.html`; the county page links /holidays).
- **Not fetched:** the other 39 orders on the listing (read or known by title in the Garfield unit; the listing is a subset of Garfield's), 26-02 (no file linked; no URL was built for it), Jury Information, Probation, the Weekend Bond Hearing page (/courts/trial-courts/bond-hearing-office-1), the docket search, the ADA, FAQs, Find a Mediator, interpreter, records and statewide transcript pages, the Webex and livestream links, 09_Overview.pdf; the Garfield and Rio Blanco pages.
- **The sheriff:** no official page fetched links the Pitkin County Sheriff's Office or Pitkin County's own site (no page read mentions the sheriff). No domain was guessed, no web search was made, and nothing was fetched outside coloradojudicial.gov. Lead for Claude Code (Chrome).
- **Tool note:** `tools/cjo-index.py` (the listing indexer the Montrose and Gunnison units used) was overwritten by mistake at the start of this unit; it was rewritten and checked to reproduce `montrose/txt/cjo-index.tsv` and `gunnison/txt/cjo-index.tsv` byte for byte before indexing Pitkin's and Garfield's listings.

### Findings
- **Filing:** Pitkin County Courthouse, 506 E Main Street, Aspen 81611; 970-925-7635; PCAspen@judicial.state.co.us (the location page's contact and transcript email); no fax published; no email or fax filing route named. Clerk of Court, Jury Commissioner and Probate Registrar Analy Luquin-Andrade (phone printed "9704296631"). Hours: the county page's "As of October 1st, 2026" Monday-Tuesday 8:30-12:00 and 1:00-4:30, Wednesday-Friday 8:30-12:30 and 1:30-3:00, "*Except for State Holidays", with telephone access for emergencies; the location page still says Monday-Friday 8-12 and 1-5. "Effective Immediately - New Security Screening Procedures". "Courthouse Closures and Delays: The Courthouse will be closed Friday, November 27th." (2026, the day after Thanksgiving; past).
- **Payments:** Collections & Payments D09: in person at 506 E Main Street, Suite E, Monday-Friday 8-5, closed 12-1 (check, cash, money order, Visa, Master Card, Discover); pay-by-phone 970-925-7635; Collections Investigator 970-665-6092; mail by check or money order to the courthouse (the address listed is 506 E Main Street; no P.O. box). The $25 payment plan fee is for fines and fees at sentencing.
- **Returns:** "Civil Return Dates for money cases are Thursdays at 11am (does NOT include evictions OR small claims)". No eviction or small claims day or time is published. The money-case count (the latest Thursday 63 days or less out) is 49/48/45/44/43 days to serve for a Thursday/Friday/Monday/Tuesday/Wednesday filing, a week less for 30 dates and a day less for 25, over 1,017 filing days from December 7, 2026 through 2030 (4 Columbus Days among them); every number recounted with `pitkin-calendar.py`.
- **Judges:** County Court Judge Ashley Andrews (Division H; Courtroom 1, Meeting Codes 2590 730 5909, 720-650-7664, "press #, and then press # again"); the Judges and Staff page's Magistrate heading is empty. The virtual page also lists County Court Judge Angela Roff (Division K, Courtroom 1; the Garfield pages list her as Garfield's Division K judge) and Magistrate Jill McConaughy (Division D) at the Pitkin County Courthouse. Five district judges list Pitkin County; Court Executive Liz Mackin.
- **Remote:** the virtual page's prior-approval sentence (as in Garfield).
- **Self-help:** the 9th JD coordinator Amy Davis (970-928-3061), all three counties; Family Court Facilitator Alana Billings. No legal aid or housing list.
- **Transcripts:** the county page: complete the Transcript Request Form (JDF 4) and email it to PCAspen@ ("Please note that audio recordings are not available."; e-filing a request doesn't reach the transcriber; 48 hours); the location page gives the same address. The link behind the first visible "PCAspen@" is `mailto:04TranscriptRequest@judicial.state.co.us` (a 4th JD address). JDF 4 offers an "Audio Recording (CD/MP4) $35 For Small Claims Appeals only".
- **Mediation:** only the statewide Find a Mediator link; no order. **Small claims:** nothing published beyond the exclusion from the Thursday money returns. **Closures:** the past November 27, 2026 closure; the district closure order is the VERIFIED `crt-co-9jd-ao-16-01-closures`.
- **Other page lines, not landlord matters:** the Weekend Bond Hearing Schedule, the docket search, the criminal livestream banner and the Gilpin closure banner (Gilpin's).

### Where a practice and a rule above don't mesh (each row quotes both; the rule above controls)
1. `crt-co-pitkin-remote`: the virtual page's prior approval vs. C.R.S. 13-40-113.5(1)(a), (2) and 113(4)(c) in residential county court evictions (as in Huerfano and Garfield).
2. `crt-co-pitkin-clerk-filing`: the statewide page's fee-waiver e-filing bar vs. 13-40-113.5(1)(b) (whether they mesh is for the courts).
3. `crt-co-pitkin-transcripts` and `-sc-not-published`: the county page's "audio recordings are not available" (and 05-07's no copies) vs. 13-6-410's tape recording for a small claims appeal; JDF 4's own small claims audio option fits the statute.
4. `crt-co-pitkin-returns`: whether the Judicial Branch's 2027 Friday closures are legal holidays for 13-40-112(4)'s next-business-day mailing is for the courts (the page lists them among "the legal holidays for the 2027 calendar year"; 24-11-101(2) moves only a Sunday holiday); the course mails that day or at the latest the Friday; Columbus Day is a holiday for counting back (Rule 306(a)(2)) but still a business day for the mailing (24-11-101(1) lists Cabrini Day), so the course mails that day or at the latest the Monday.
5. `crt-co-pitkin-sheriff-service-not-published` and `-sheriff-writ-not-published` (no practice measured): the open questions of the VERIFIED Huerfano rows ((h.5)(II)'s co-tenant readings, 30-1-105.5(2)'s first-paper $35, a notice to quit under (a.5), (gg)'s $200 for service and execution together or each).
- Fits, not conflicts: a Thursday 11:00 a.m. money appearance with C.R.C.P. 312(a); an eviction return date set on the summons when the clerk issues it at filing with 13-40-111(1) and C.R.C.P. 303.1(b); the collections page's 8-5 payment hours (the course uses the courthouse hours).

### Judgment calls
- Eviction returns: the county page leaves evictions out of the Thursday money returns and publishes no eviction day, so the course makes the return date part of filing at the counter (the summons issues there with the date the clerk puts on it; 13-40-111(1); C.R.C.P. 303.1(b)), never a phone call, and works for any date set: be ready to serve the day the summons issues, count back past weekends, holidays (Columbus Day included) and closures, the Columbus Day filing that leaves no day to serve, and the alias step (all from the VERIFIED Huerfano row). No days-to-serve count by filing weekday is given for evictions (no weekday is published).
- Hours: the county page's "As of October 1st, 2026" hours are used over the location page's older ones (26-02, dated September 28, 2026, approves a reduction but has no file; the row says so).
- Closures (the Park, Gunnison, Archuleta, Gilpin and Huerfano lessons): the returns row carries the 24-11-110 course (a return set on Friday, December 24, 2027 stands continued to Monday, December 27, 2027), the partial-day course, the 2027 Friday mailing both ways and the Columbus Day mailing, the count-back examples (Friday, June 25, 2027 return: by Thursday, June 17; Monday, October 18, 2027: by Friday, October 8, Columbus Day passed over), and points to 16-01 for weather and emergency closures and to the county page's listed closures. The small claims row keeps the adjacent-weekend count back (a Monday, January 10, 2028 trial: by Thursday, December 23, 2027). Whether the 9th JD closes the day after Thanksgiving every year isn't published (the Pitkin and Garfield pages listed November 27, 2026); no count assumes it, and a Thursday money count wouldn't change. Every dated example was recomputed with `pitkin-calendar.py`.
- A transcripts row, unlike Huerfano and Gunnison: the VERIFIED 05-07 row's course sends transcript requests to Garfield's Courtreporter09@ address, while the Pitkin pages give PCAspen@; the Pitkin row gives the Pitkin address and JDF 4's terms without redrafting the district row (a lead below).
- The visible address PCAspen@ is used over the first link's mailto (04TranscriptRequest@), since the second mention and the location page both link PCASPEN@.
- Mail filing: a new eviction at the counter (13-40-112(2)); a money or small claims complaint may be mailed to 506 E Main Street, the only address published (the collections page's mailing address for payments).
- Sheriff rows without a sheriff source: the VERIFIED Huerfano rows with the court names and the order sentence changed. Garfield's sheriff practice isn't relied on for Pitkin.
- No weapons, devices or security row: 23-02 (VERIFIED `crt-co-9jd-ao-23-02-devices`) names the Aspen courthouse; the new security screening line is in the clerk row.
- No row sends the landlord to the clerk with questions or asks them to research the court; contacts are given for filing, paying, self-help, transcripts and reconnecting to a remote hearing.

### Read for the rows (official 2026 C.R.S. text, annotations cut; C.R.C.P. from `rules/lexis/`, rule text only)
C.R.S. 13-6-410, 411.5, 501(5); 13-40-110, 111, 112, 113, 113.5, 115, 117, 118, 122 (whole); 24-11-101, 24-11-110; 30-1-104 (whole), 105.5, 106, 108, 109, 116; 30-10-515; 38-20-102(3)(a), 38-20-116. C.R.C.P. 303.1, 304, 306, 312, 343, 355, 411; 503, 504, 507, 511, 515, 519. 9th JD Administrative Order 05-07 (text layer), JDF 4 (text layer) and the order listing.

### Contacts (proposed in `pitkin/CONTACTS-PROPOSED.csv`, not yet appended to `court-contacts-CO.csv`)
6 rows: Pitkin County Court clerk, self_help, courthouse; its Small Claims Division clerk; the 9th JD district court's Pitkin location (clerk, courthouse; the 9th JD self_help row from the Garfield unit already covers the coordinator). No sheriff_civil row (no sheriff source). `check-court-contacts.py CO` passes on a scratch copy with them appended (292 rows).

### Questions for the checkers
1. `crt-co-pitkin-returns`: is "have the summons issued at the counter with the return date the clerk puts on it", for a court that publishes no eviction return day, the right course, and does the rest of the course work for any date set? Are the Thursday 11:00 money counts right (49/48/45/44/43; 30 week-less and 25 day-less dates; 1,017 filing days with 4 Columbus Days) and the dated examples?
2. `crt-co-pitkin-clerk-filing`: is planning on the county page's hours (as of October 1, 2026) over the location page's right, given 26-02 has no file?
3. `crt-co-pitkin-transcripts`: is a separate row right, is PCAspen@ (the visible text and the location page) right over the first link's 04TranscriptRequest@ mailto, and is the 13-6-410 conflict stated at the right width?
4. `crt-co-pitkin-remote` and `-returns`: is listing Judge Roff (Garfield's Division K judge on the Garfield pages) and Magistrate McConaughy (not on the Pitkin Judges and Staff page) as the virtual page shows them, with the summons controlling, right?
5. Is it right to draft no district row, given that the listing is a subset of Garfield's plus 26-02 (no file) and the refetched orders match the Garfield copies byte for byte?

### Leads for Claude Code (not done in this unit)
- **Pitkin County Sheriff's civil practice:** no official page links it. If Claude Code can find the county or sheriff site by an allowed route (Taylor's Chrome), sheriff rows (service fees, eviction service, writ, landlord lien if published, collection fees) can replace or add to the two statute-only rows, and a sheriff_civil contact added.
- **26-02 (Order Approving a Reduction in Courthouse Hours in Pitkin County, 09/28/2026):** listed with no file; if a file is later linked, read it against the clerk row's hours.
- **`crt-co-9jd-ao-05-07-recordings`:** its course sends every district transcript request to Courtreporter09@ (Garfield's address); a targeted fix could say the address is the case's location's (Pitkin: PCAspen@, `crt-co-pitkin-transcripts`).
- **VERIFIED 9th JD notes and contacts:** `crt-co-9jd-which-orders-govern`, the 9th JD district clerk contact (Garfield location) and the 9th JD queue line in `courts-CO.csv` say the Pitkin county court is a later unit; once these rows merge, a notes-only fix can point to them and record that Pitkin's listing is a subset of Garfield's plus 26-02.
- **The Pitkin page's transcript link:** the visible "PCAspen@" links `mailto:04TranscriptRequest@judicial.state.co.us`; nothing for the landlord to do, noted only.

### Pitkin: round 1 (2026-12-05)
`check-pitkin-2026-12-05-r1.md`: 0 serious, 3 minor (9 edits, applied to staging): clerk-filing plans on the hours open under both pages and pays outside the payment window's noon-to-1 closing; remote notes add Judge Makar's "press # twice"; transcripts states the page's audio line both ways, adds ordering the written transcript as a fallback, says to type the address (the page's link goes to a 4th JD address) and drops a cross-row remark. Quotes 162/162, 22 planted negatives caught; money-case counts, dated examples, mailing (2027 Fridays, Columbus Day) and the return-date course confirmed. Task B: `crt-co-9jd-ao-05-07-recordings` needs a targeted fix (its transcript address is Garfield's, not the district's), applied at merge.

### Pitkin: round 2 (2026-12-05)
`check-pitkin-2026-12-05-r2.md`: 0 serious, 1 minor (applied): the small claims row's "the district doesn't copy recordings" restores 05-07's "for dissemination". Quotes 163/163 with the checker's own script, 27 planted negatives caught; counts and dated examples recomputed and matching; 6 contacts match. Task B: round 2 corrected round 1's 05-07 fix to name Rio Blanco; its rule text pointed the landlord to a row id, so the block to apply at merge (`task-b-05-07-proposed.md`) gives Pitkin's address in plain words instead. Not clean, so round 3 runs. Leads: the 2027 Fridays as federal observed holidays (post offices); `crt-co-garfield-sc-not-published` drops the same "for dissemination".

### Pitkin: round 3 and merge (2026-12-05)
`check-pitkin-2026-12-05-r3.md`: clean (9 rows OK, 6 contacts OK; quotes 163/163, 55 single-quoted passages in their quotes, 30 planted negatives caught; counts and dated examples matching). Task B: round 3 corrected the 05-07 block (the Pitkin address gets its quote piece and citation, the reason to type it in is in the course, one parenthetical, the notes say only the county page's first link is wrong); applied to `crt-co-9jd-ao-05-07-recordings` at merge. Rule 80 reads by Claude Code: C.R.S. 13-6-410 read whole; the saved Pitkin location page's transcript line and the county page's two links (04TranscriptRequest@ first, PCASPEN@ second) confirmed; row ids in parentheses are the court rows' usual cross-reference style, so the transcripts row keeps them. Spot-check: 13-40-111(1), 13-40-112(2), (4), 24-11-101(1), 24-11-110, C.R.C.P. 306(a), all matching. 9 rows merged VERIFIED (800 rule rows), 6 contacts appended, Pitkin County Court and its Small Claims Division RESEARCHED (105 of 151); the 9th JD district row's next_step updated. Leads: Pitkin County Sheriff (Chrome); order 26-02 has no file; the 9th JD notes and the Garfield clerk contact still call Pitkin a later unit; `crt-co-garfield-sc-not-published` drops 05-07's "for dissemination"; the 2027 Fridays may be federal observed holidays (post offices).

### Elbert: drafting (2026-12-05)
Phase 4, unit 39 (busiest first): Elbert County Court (the Elbert County Courthouse, 751 Ute Ave., Kiowa, 23rd JD) and its Small Claims Division. Elbert's order listing (topic 28, three pages, 24 items; `elbert/txt/cjo-index.tsv`) is item for item the Douglas listing the `crt-co-23jd-*` rows were drafted from (same media ids, dates, titles and file names), and the orders those rows rest on (25-21, 25-22, 25-34; media/16465, 16466, 16471) and the assignments order 26-01 (media/21780) were refetched and are byte-identical to the Douglas copies. One district row is drafted anyway: CJO 25-31 (firearms) is on the listing but no 23rd JD row covers it (the Douglas unit listed it by title only), and CJO 25-12 (prohibited activities at the Elbert County Courthouse) goes with it. No official page read links the Elbert County Sheriff, so the two sheriff rows give only the statutes and the course, filed under the court as in Pitkin and Huerfano. 9 rows in `staging/court-elbert.csv`, all NEEDS_REVIEW, last checked 2026-12-05:
- district layer, "23rd Judicial District, District Court": 1 (`crt-co-23jd-cjo-25-31-weapons`);
- court layer, Elbert County Court: 7 (`crt-co-elbert-clerk-filing`, `-returns`, `-remote`, `-self-help`, `-mediation-not-published`, `-sheriff-service-not-published`, `-sheriff-writ-not-published`);
- court layer, its Small Claims Division: 1 (`crt-co-elbert-sc-not-published`).

Every quote was machine-checked twice: by the builder (`~/court-corpus-build/CO/tools/build-elbert-staging.py`, adapted from Pitkin's, each row's pieces against that row's own files, case annotations cut, same folding as before): 209 pieces, 0 missing, none matched only without spaces; and by an independent scratch script (`python3 -I`, paths as arguments) against the union of the unit's files: 209/209. Planted negatives: 52 in the builder (`--negative-test`; near misses on every row, among them 715 Ute Ave., a 5:00 p.m. close, a noon-to-1:00 closure, "accepts emailed documents", Gina Parker appointed July 1, 2025, P.O. Box 323, e-filing "before" the complaint, American Express, telephone payments accepted, 5-day records answers, $35 plan fee, Thursday returns, evictions named in the Tuesday returns, "BOTH PARTIES ARE REQUIRED TO APPEAR", Division B, 9 a.m. after a closure, a transposed meeting code and phone, a 30-minute Webex, 615 Beverly St., a 1:00 clinic start, 6:30-8:30 enforcement, the Douglas sheriff enforcing 25-12, a class 2 misdemeanor, a self-help center ordering transcripts, a $25 audio recording, statute and rule near misses as in Pitkin, and the two annotation-only pieces) and 30 in the independent script: all caught. The single-quote check (every phrase the rule puts in single quotes is in the row's quote) flagged nothing. The builder also checks ids (new, known, `crt-co-elbert-` or, for the district row only, `crt-co-23jd-`), courts (the unit's three) and that each notes field ends with "Drafted 2026-12-05; no independent check yet." once; the rows script asserts no Pitkin, Huerfano, Montezuma or 9th/3rd/22nd JD court fact survives in a rule field. `check-court-research.py CO` passes (151 courts, 809 rule rows with the staging file). Tools (all new, `elbert-` prefix; no existing tool changed): `fetch-elbert.sh`, `build-elbert-staging.py`, `elbert-rows.py`, `elbert-calendar.py` (output in `elbert/calc/`). Statute, rule and federal pieces and the rule text of adapted rows are read at build time from VERIFIED rows and changed only by asserted one-time replacements: the returns, remote, self-help, mediation, both sheriff and small claims rows from Pitkin's; the clerk row written for this unit with Pitkin's e-filing, 13-40-113.5 and statewide sentences; the district row written for this unit with the statute sentences and pieces of `crt-co-22jd-ao-2018-03-weapons` (after the 18-12-114.5 fix).

### Saved (`~/court-corpus-build/CO/courts/elbert/`, URL, UTC time and SHA-256 in `SOURCES.txt`)
- 23 requests through `tools/fetch-elbert.sh`, one at a time, 5 s apart, 2026-12-05 19:33:02-19:45:55 UTC, all to www.coloradojudicial.gov; every one answered 200, no bot page, block, CAPTCHA or redirect (`FAILURES.txt`: a one-line summary).
- coloradojudicial.gov: `elbert-county.html` (topic 28), `location-elbert.html`, `judges-staff.html`, `virtual-courtrooms.html`, `cases-interest.html` (empty), `collections-d23.html` (Douglas's text but for the site banner), `cjo-list-p0..p2.html`; the county page's files `media-21542.pdf` ("Civil Case": the County Civil Case? sheet, marked "Revised 10/26"), `media-20442.pdf` (Elbert County FAQs), `media-20432.pdf` (Elizabeth Legal Clinic flyer, 2026), `media-14218.pdf` (records request information), `media-2775.pdf` (JDF 4), `media-12742.pdf` (Self-Help Center sheet), `media-20330.pdf` (virtual appointment flyer; the last three byte-identical to the Douglas copies); orders 25-12 (media/16464), 25-39 (media/16474, whose file is CJO 2025-62), 25-31 (media/16470), and 25-21, 25-22, 25-34, 26-01 (byte-identical to Douglas).
- **No scans quoted:** every PDF has a text layer (pdffonts); the clinic flyer is two-column, so only short runs are quoted. 25-22's transcript sentence is split by a page number and quoted in two pieces.
- **Read from other copies, not refetched:** the statewide E-Filing for Non-Attorneys page (`eagle/txt/e-filing-non-attorneys.txt`), the Judicial Branch Holiday Closures page (`grand/holidays.html`).
- **Not fetched:** the other 17 orders on the listing (known by title; Douglas read 10), the Bond Hearing, Jury, Probation and Spanish pages, the Pro Se Family Law Clinic flyer (media/14895), the CFI and wedding files, the statewide Court Mediation Services, Find a Mediator, Records, Interpreter and Transcript Request pages, the docket search, Webex and livestream links. No site search was run (Pitkin's searches found nothing court-specific; none is cited).
- **The sheriff:** no official page fetched links the Elbert County Sheriff's Office (the county page links Elbert County's own site only for Human Services; 25-12 and 25-31 name the sheriff only for courthouse security). Nothing was fetched outside coloradojudicial.gov; no domain was guessed.

### Findings
- **Filing:** counter at 751 Ute Ave., Kiowa, Monday-Friday 8:00-4:00 (county, location and collections pages agree); mail to Elbert Combined Court, P.O. Box 232, Kiowa, CO 80117 with fees by check or money order (FAQs); "**Elbert County Combined Courts does not accept emailed documents."; e-filing for parties without attorneys only in DR and FED cases, an eviction only after the complaint is filed in person (FAQs; fits the statewide page). The clerk's office is closed 12:00-1:30 p.m. Monday, December 7, 2026. Phone (303) 621-2131, elbertclerk@. Clerk of Court Lynda Eichler (CJO 2025-62, July 1, 2025; the listing still titles the item "Appointing Gina Parker"). County Court Judge Rory Devlin, Division A; no magistrate listed.
- **Payments:** in person 8-4 (check, cash, money order, Visa, Master Card, Discover, Apple Pay); by mail to PO Box 232 (no cash); "No telephone payments"; Collections Investigator 303-621-3235, 23DEL-Collections@.
- **Returns:** "Elbert County Court Civil returns are at 2:00pm on Tuesdays" (location page), not saying whether evictions or small claims are among them. The County Civil Case sheet, for defendants in money and eviction cases: "NEITHER PARTY IS REQUIRED TO APPEAR IN PERSON ... There is NO court hearing on this initial date." (Arapahoe's sheet says the same; the statewide JDF 102 row already notes the county variation). Money-case count (latest Tuesday 63 days or less out): 49/48/47/46/43 days to serve for a Tuesday/Wednesday/Thursday/Friday/Monday filing; 15 week-less, 5 two-week-less (October 30-November 5, 2029: January 1, 2030 and December 25, 2029 both Tuesdays) and 19 day-less dates over 1,017 filing days, December 7, 2026 through 2030 (4 Columbus Days); recounted by `elbert-calendar.py`.
- **Remote:** the virtual page's prior-approval sentence; Judge Devlin, Courtroom A, meeting code 2664 490 0816 at 720-650-7664; the livestream warning adds "a failure to appear with a warrant for your arrest".
- **Self-help:** the 23rd JD center in Castle Rock (720-437-6112, virtual sessions Tuesday and Thursday); the Elizabeth Library's free Virtual Pro Se Clinic (first Wednesday, 2-4 p.m.; 2026 dates only); Interpreter Coordinator 720-437-6114.
- **Service:** the FAQs: a "neutral 3rd party", "the local Sheriff, a private process server, or ... someone over the age of 18"; "Generally, process service is the only method of service" (vs. 13-40-112(2) posting and mailing and C.R.C.P. 504(c)(1) clerk's certified mail).
- **Transcripts:** only the JDF 4 link; no Elbert address for transcript requests; folded into the small claims row (no separate row, nothing county-specific beyond the link and the no-email line).
- **Mediation:** only the statewide Court Mediation Services and Find a Mediator links and the sheet's encouragement to talk. **Small claims:** nothing published.
- **District orders:** 25-31 (firearms; public barred from bringing firearms and deadly weapons into court and probation buildings; permits don't override; sheriffs enforce; contempt) and 25-12 (no picketing, signs, literature, soliciting, obstruction or amplified sound inside the Elbert courthouse at all times and on the mapped grounds weekdays 6:30 a.m.-6:30 p.m.).

### Where a practice and a rule above don't mesh (each row quotes both; the rule above controls)
1. `crt-co-elbert-returns`: the 23rd JD closure order's "appear at 8 a.m. on the first business day following the closure" vs. C.R.S. 24-11-110's continuance "at the same time and place"; the course is at the courthouse from 8:00 a.m. through the original time on the next full business day. The VERIFIED `crt-co-23jd-cjo-25-34-closures` row gives only the order's 8 a.m. (a lead).
2. `crt-co-elbert-remote`: the prior-approval sentence vs. 13-40-113.5(1)(a), (2) and 113(4)(c) (as in Pitkin).
3. `crt-co-elbert-clerk-filing`: the statewide fee-waiver e-filing bar vs. 13-40-113.5(1)(b) (for the courts, as in Pitkin).
4. `crt-co-elbert-sheriff-service-not-published` and `-sc-not-published`: the FAQs' "Generally, process service is the only method" vs. 13-40-112(2) posting and mailing in evictions and C.R.C.P. 504(c)(1) in small claims.
5. `crt-co-elbert-returns`: the 2027 Friday closures and Columbus Day for the 13-40-112(4) mailing, both ways (from the VERIFIED Pitkin row).
- Fits, not conflicts: a Tuesday 2:00 p.m. money appearance with C.R.C.P. 312(a); "no hearing on this initial date" with 13-40-111(1) and C.R.C.P. 355 (no statute or rule read requires the landlord at the return); 25-31 with 18-12-105.3 (it goes further inside, the statute governs the parking areas).

### Judgment calls
- Eviction returns: whether the Tuesday 2:00 p.m. civil returns include evictions isn't stated, so the course makes the return date part of filing at the counter (the summons issues there with the clerk's date; 13-40-111(1); C.R.C.P. 303.1(b)), never a phone call, and states both readings; no eviction days-to-serve count by weekday.
- The no-appearance line: the course says the landlord need not appear unless the summons or the court's papers say so, and that appearing (in person or remotely) is safe under every reading when unsure; default only after close of business on the return day.
- Closures: the district's 8 a.m. and the statute's same time are both met; the partial-day course cites the December 7, 2026 noon-1:30 clerk's office closure; December 7 counted as a filing day.
- District row: 25-31 isn't covered by any 23rd JD row, so one is drafted under the brief's rule; its id keeps the `crt-co-23jd-` prefix since it is the district's row (the order covers all three counties), with 25-12's Elbert courthouse rules folded in. Whether county offices share a 23rd JD courthouse isn't published; the course is the same either way.
- No transcripts row: Elbert's pages publish nothing county-specific on transcripts beyond the JDF 4 link; the small claims row carries the 13-6-410 course (file JDF 4 at the counter or by mail, ask for the $35 recording, order the written transcript too if the recording is refused).
- Clerk: CJO 2025-62's file and the Judges and Staff page (Lynda Eichler) are used over the listing's title (Gina Parker).
- No row sends the landlord to the clerk with questions or asks them to research the court; contacts are given for filing, paying, records, self-help, interpreters and reconnecting to a remote hearing.

### Read for the rows (official 2026 C.R.S. text, annotations cut; C.R.C.P. from `rules/lexis/`, rule text only)
C.R.S. 13-6-410, 411.5, 501(5); 13-40-110, 111, 112, 113, 113.5, 115, 122; 18-12-105.3 (whole), 18-12-114.5 and 18-12-214(3.5) (as in the VERIFIED 22nd JD row's pieces, re-checked against title 18); 24-11-101, 24-11-110; 30-1-104, 105.5, 106, 108, 109, 116; 30-10-515; 38-20-102(3)(a), 38-20-116. C.R.C.P. 303.1, 304, 306, 312, 343, 355; 503, 504 (read whole), 507, 511, 515, 519. 23rd JD CJO 25-12, 25-31, 2025-62, 25-22, 25-34 and the Third Amended 26-01 (text layers), the County Civil Case sheet, the Elbert FAQs, the records sheet, the clinic flyer, JDF 4 and the order listing.

### Contacts (proposed in `elbert/CONTACTS-PROPOSED.csv`, not yet appended to `court-contacts-CO.csv`)
6 rows: Elbert County Court clerk, self_help, courthouse; its Small Claims Division clerk; the 23rd JD district court's Elbert location (clerk, courthouse). No sheriff_civil row (no sheriff source). `check-court-contacts.py CO` passes on a scratch copy with them appended.

### Questions for the checkers
1. `crt-co-elbert-returns`: is the course on the County Civil Case sheet's "NEITHER PARTY IS REQUIRED TO APPEAR IN PERSON" right for the landlord (not required unless the papers say so; appearing is safe when unsure), and is "the return date the clerk puts on the summons" right when the Tuesday 2:00 p.m. returns may or may not include evictions? Are the Tuesday counts (49/48/47/46/43; 15, 5 and 19 shorter dates; 1,017 filing days) and the dated examples right?
2. `crt-co-elbert-returns`: is "from 8:00 a.m. through the original time" the right course where CJO 25-34's 8 a.m. and 24-11-110's same time differ, and should `crt-co-23jd-cjo-25-34-closures` get a targeted fix?
3. `crt-co-23jd-cjo-25-31-weapons`: is a district row right under the brief (the listing is Douglas's, but no row covers 25-31), is the `crt-co-23jd-` id right, and does 25-12 belong in it or in the Elbert clerk row?
4. `crt-co-elbert-sheriff-service-not-published` and `-sc-not-published`: is the FAQs' "Generally, process service is the only method" stated at the right width against 13-40-112(2) and C.R.C.P. 504(c)(1)?
5. `crt-co-elbert-clerk-filing`: is relying on CJO 2025-62 and the Judges and Staff page (Lynda Eichler) over the listing's 25-39 title right, and is the row's description of the County Civil Case sheet's "Revised 10/26" (read as a revision mark, not a date) right?
6. Is folding transcripts into the small claims row (no separate row) right, given no Elbert transcript address is published?

### Leads for Claude Code (not done in this unit)
- **Elbert County Sheriff's civil practice:** no official page links it. If Claude Code can reach the sheriff's site by an allowed route (Taylor's Chrome), sheriff rows (service fees, eviction service, writ, removed property) can replace or add to the two statute-only rows, and a sheriff_civil contact added.
- **`crt-co-23jd-cjo-25-34-closures` (VERIFIED):** its course gives only the order's 8 a.m. next-business-day appearance; C.R.S. 24-11-110 continues a return or hearing "at the same time and place" on the next full business day. A targeted fix could add "and stay through the original time", as `crt-co-elbert-returns` does (the Douglas returns rows may carry the same sentence).
- **`crt-co-23jd-which-orders-govern` and the 23rd JD notes and contacts:** they call Elbert a later unit and list 25-12 and 25-31 by title only; once these rows merge, a notes-only fix can point to `crt-co-23jd-cjo-25-31-weapons` and record that Elbert's listing is Douglas's. The 25-39 and 25-42 listing titles name Gina Parker, but their files are CJO 2025-62 and 2025-63 (Lynda Eichler).
- **The Elizabeth Legal Clinic flyer** lists 2026 dates only; a later unit or the watch could pick up a 2027 flyer.
- **Lincoln County Court** (the 23rd JD's third court) shares the listing; its unit can reuse `crt-co-23jd-cjo-25-31-weapons`.

### Elbert: round 1 (2026-12-05)
`check-elbert-2026-12-05-r1.md`: 0 serious, 2 minor (7 edits, applied to staging): the weapons row restores CJO 25-12's solicitation exception and sound condition and 25-31's family-member definition, and narrows the C.R.S. 18-12-105.3(1)(b) sentence; the self-help row no longer leans on a clinic date (December 2, 2026) that has passed. Quotes 209/209, 61 single-quoted passages in their quotes; Tuesday counts (1,017 filing days, 4 Columbus Days), dated examples and the mailing courses confirmed. Task B: `crt-co-23jd-cjo-25-34-closures` needs a targeted fix (be there at the order's 8 a.m. and stay through the original time, under C.R.S. 24-11-110), applied at merge after rounds 2 and 3 check it.

### Elbert: round 2 (2026-12-05)
`check-elbert-2026-12-05-r2.md`: 0 serious, 2 minor (applied to staging): the weapons row's C.R.S. 18-12-105.3(1)(b) sentence now covers a local governing body's building only while a meeting is being held; the returns row's closure course now has the landlord come both days when the court opens for only part of the first business day after a closure. Quotes 211/211, 68 single-quoted passages in their quotes; counts recomputed and matching. Contacts: the courthouse contact's notes restore CJO 25-12's exceptions (soliciting toward the Judicial Branch or Elbert County; courtrooms; weekday hours), applied to CONTACTS-PROPOSED.csv. Task B: round 2 replaced round 1's 25-34 block (same two-day course; the statute's opening words added to the quote), kept in the r2 report for round 3. Not clean, so round 3 runs.

### Elbert: round 3 and merge (2026-12-05)
`check-elbert-2026-12-05-r3.md`: clean (9 rows OK, 6 contacts OK; quotes 211/211, 68 single-quoted passages in their quotes, planted negatives caught; Tuesday counts and dated examples recomputed and matching). Task B: round 3 corrected round 2's 25-34 block (being there on the first business day meets the statute only when that day is a full business day), applied to `crt-co-23jd-cjo-25-34-closures` at merge, last_checked moved to 2026-12-05. Rule 80 reads by Claude Code: CJO 25-34 II.A ("at 8 a.m. on the first business day following the closure") and C.R.S. 24-11-110 read whole ("the next succeeding full business day ... at the same time and place"), the block's quote pieces matching both. Spot-check: 13-40-111(1), 13-40-112(2), (4), 24-11-101(1), 24-11-110, C.R.C.P. 306(a), all matching. The weapons row's notes record round 2's fix. 9 rows merged VERIFIED (809 rule rows), 6 contacts appended, Elbert County Court and its Small Claims Division RESEARCHED (107 of 151); the 23rd JD district row's next_step updated. Leads: the Elbert County Sheriff (Chrome); the clerk contact's one-off December 7, 2026 closure goes stale after that day; two order-list titles name Gina Parker while the files appoint Lynda Eichler; the mailing courses name the 2027 Fridays but not Friday, November 10, 2028 (all counties' returns rows; course still safe).

### Lincoln: drafting (2026-12-05)
Phase 4, unit 40 (busiest first): Lincoln County Court (the Lincoln County Courthouse, 103 Third Ave., Hugo, 23rd JD) and its Small Claims Division. Lincoln's order listing (topic 71, three pages, 25 items; `lincoln/txt/cjo-index.tsv`) is Elbert's listing item for item (same media ids, dates, titles and file names) plus one item, 19-05 Bond Schedule (media/305, criminal bonds). No Lincoln courthouse conduct order is listed (25-11 and 25-12 are Douglas's and Elbert's), and the orders a landlord meets are covered by the VERIFIED `crt-co-23jd-*` rows (25-21, 25-22, 25-31, 25-34), so no district row is drafted. No official page read links the Lincoln County Sheriff, so the two sheriff rows give only the statutes and the course, as in Elbert. 8 rows in `staging/court-lincoln.csv`, all NEEDS_REVIEW, last checked 2026-12-05:
- court layer, Lincoln County Court: 7 (`crt-co-lincoln-clerk-filing`, `-returns`, `-remote`, `-self-help`, `-mediation-not-published`, `-sheriff-service-not-published`, `-sheriff-writ-not-published`);
- court layer, its Small Claims Division: 1 (`crt-co-lincoln-sc-not-published`).

Every quote was machine-checked twice: by the builder (`~/court-corpus-build/CO/tools/build-lincoln-staging.py`, adapted from Elbert's, each row's pieces against that row's own files, case annotations cut, same folding as before): 187 pieces, 0 missing, none matched only without spaces; and by an independent scratch script (`python3 -I`, paths as arguments, its own regex HTML stripping) against the union of the unit's files: 187/187. The county page's Self Help Center lines sit in separate h6 elements, which `tools/h2t.py` doesn't break, so they are quoted as separate pieces (the independent parser breaks them). Planted negatives: 52 in the builder (`--negative-test`; near misses on every row, among them 130 Third Ave., a transposed phone and fax, a 5:00 p.m. close, "does not accept emailed documents", "accepts faxed documents", Gina Parker appointed for Lincoln, P.O. Box 182, e-filing "before" the complaint, American Express, telephone payments accepted, 5-day records answers, a $35 plan fee, Thursday and 10:30 returns, evictions named in the Wednesday returns, Elbert's no-appearance line, Division B, Judge Rory Devlin for Lincoln, 9 a.m. after a closure, transposed meeting codes, recording permitted, a D23-Elbert Webex link, statute and rule near misses as in Elbert, and the two annotation-only pieces) and 31 in the independent script: all caught. The single-quote check (every phrase the rule puts in single quotes is in the row's quote) flagged nothing (66 passages). The builder also checks ids (new, known, `crt-co-lincoln-` only), courts (the unit's two) and that each notes field ends with "Drafted 2026-12-05; no independent check yet." once; the rows script asserts no Elbert, Pitkin, Huerfano, Montezuma or other court fact (Kiowa, Ute Ave., Devlin, Eichler, 303-621-, P.O. Box 232, Tuesday 2:00 p.m., December 7, the 2664 490 code, the no-appearance and emailed-documents lines, 23DEL outside the collections sentence) survives in a rule field. `check-court-research.py CO` passes (151 courts, 817 rule rows with the staging file). Tools (all new, `lincoln-` prefix; no existing tool changed): `fetch-lincoln.sh`, `build-lincoln-staging.py`, `lincoln-rows.py`, `lincoln-calendar.py` (output in `lincoln/calc/`). The statute, rule and federal pieces and the rule text are read at build time from the VERIFIED Elbert rows (after their three rounds, so the 24-11-110 closure course and the 2027 Friday and Columbus Day mailing courses are the merged ones) and changed only by asserted one-time replacements; the clerk row is written for this unit with Elbert's e-filing, 13-40-113.5 and statewide sentences.

### Saved (`~/court-corpus-build/CO/courts/lincoln/`, URL, UTC time and SHA-256 in `SOURCES.txt`)
- 14 requests through `tools/fetch-lincoln.sh`, one at a time, 5 s apart, 2026-12-05 20:58:03-21:00:39 UTC, all to www.coloradojudicial.gov; every one answered 200, no bot page, block, CAPTCHA, sign-in or redirect (`FAILURES.txt`: a one-line summary).
- coloradojudicial.gov: `lincoln-county.html` (topic 71), `location-lincoln.html`, `judges-staff.html`, `virtual-courtrooms.html` (`livestream-virtual.html`, the county page's virtual courtrooms link, byte-identical), `cases-interest.html` (empty), `collections-d23.html` (byte-identical to Elbert's), `cjo-list-p0..p2.html`; the county page's files `media-12224.pdf` ("View FED (Eviction) Returns/Answers Virtual Meeting Room"), `media-20443.pdf` (Lincoln County FAQs), `media-14567.pdf` (records request information); and CJO 2025-40 (media/16475, appointing Kimberly Graham Clerk of Court effective January 14, 2025; it matches its listing title and the Judges and Staff page).
- **No scans quoted:** every PDF has a text layer (pdffonts).
- **Read from other copies, not refetched:** the same media ids the Elbert unit saved the same day (JDF 4 media/2775, the Self-Help Center sheet media/12742, the appointment flyer media/20330, the Elizabeth Legal Clinic flyer media/20432; orders 25-22, 25-34, 26-01), the statewide E-Filing for Non-Attorneys page (`eagle/txt/`), the Judicial Branch Holiday Closures page (`grand/holidays.html`).
- **Not fetched:** the other 21 orders on the listing (known by title; 19-05 is criminal), the Bond Hearing, Jury and Probation pages, the Webex link, the probate, guardianship, family law, Pro Se Family Law Clinic and CFI files, the statewide Court Mediation Services, Find a Mediator, Records, Interpreter and Transcript Request pages, the docket search and livestream links. No site search was run.
- **The sheriff:** no official page fetched links the Lincoln County Sheriff's Office (the county page links lincolncounty.colorado.gov only for Human Services; 25-31 names the sheriff's departments only for courthouse security). Nothing was fetched outside coloradojudicial.gov; no domain was guessed.

### Findings
- **Filing:** counter at 103 Third Ave., Hugo, Monday-Friday 8:00-4:00, "Closed for State Holidays." (county and location pages); mail to Lincoln Combined Court, 103 Third Avenue, P.O. Box 128, Hugo, CO 80821, with fees by check or money order (FAQs); "**Lincoln County Combined Courts does not accept faxed documents." although the location page lists Fax (719) 825-4093; no email filing line either way (unlike Elbert); e-filing for parties without attorneys only in DR and FED cases, an eviction only after the complaint is filed in person (FAQs; fits the statewide page). Phone (719) 743-2455, lincolnclerk@. Clerk of Court Kimberly Graham (CJO 2025-40). County Court Judge Miles Cabral, Division A (Judges and Staff page, virtual page, CJO 26-01); no magistrate listed.
- **Payments:** in person 8-4 (check, cash, money order, Visa, Master Card, Discover, Apple Pay); by mail (no cash); "**Telephone Payments Not Accepted**"; Collections Investigator 719-743-2455; two collections emails published (county page 23DEL-Collections@, location page 23Collections@).
- **Returns:** 'County Court Civil "C" case return dates are Wednesday's at 9:30 a.m.' (location page), not defining a "C" case or saying whether evictions or small claims are among them. The county page's Highlights, under "Public Livestreaming", link a "FED (Eviction) Returns/Answers Virtual Meeting Room" sheet (Webex D23-Lincoln-EvictionReturns, 2663 052 7411; "To appear" instructions; recording barred absent a court order, sanctions including contempt), setting no day or time. Lincoln has no County Civil Case sheet (Elbert's no-appearance line has no Lincoln counterpart). Money-case count (latest Wednesday 63 days or less out): 49/48/47/44/43 days to serve for a Wednesday/Thursday/Friday/Monday/Tuesday filing; 15 week-less, 5 two-week-less (October 30-November 5, 2030: January 1, 2031 and December 25, 2030 both Wednesdays) and 19 day-less dates over 1,017 filing days, December 7, 2026 through 2030 (4 Columbus Days); recounted by `lincoln-calendar.py`.
- **Remote:** the virtual page's prior-approval sentence; Judge Cabral, Courtroom A, meeting code 2662 191 1039 at 720-650-7664; the livestream warning; the FED room above.
- **Self-help:** the 23rd JD center in Castle Rock (720-437-6112, virtual sessions Tuesday and Thursday); the same Elizabeth Library Virtual Pro Se Clinic flyer as Elbert (2026 dates only); Interpreter Coordinator 720-437-6114.
- **Service:** the Lincoln FAQs carry Elbert's lines: a "neutral 3rd party", "the local Sheriff, a private process server, or ... someone over the age of 18"; "Generally, process service is the only method of service" (vs. 13-40-112(2) posting and mailing and C.R.C.P. 504(c)(1) clerk's certified mail).
- **Transcripts:** only the JDF 4 link; folded into the small claims row as in Elbert. **Mediation:** only the statewide Court Mediation Services and Find a Mediator links. **Small claims:** nothing published.
- **District orders:** nothing beyond the 23rd JD rows (19-05 Bond Schedule is criminal).

### Where a practice and a rule above don't mesh (each row quotes both; the rule above controls)
1. `crt-co-lincoln-returns`: the 23rd JD closure order's 8 a.m. vs. C.R.S. 24-11-110's same time and place (the merged course: from 8 a.m. through the original time on the first business day after the closure, and again on the next full business day if that day is only partly open).
2. `crt-co-lincoln-remote`: the prior-approval sentence vs. 13-40-113.5(1)(a), (2) and 113(4)(c) (as in Elbert); the FED room fits the statute.
3. `crt-co-lincoln-clerk-filing`: the statewide fee-waiver e-filing bar vs. 13-40-113.5(1)(b) (for the courts, as in Elbert).
4. `crt-co-lincoln-sheriff-service-not-published` and `-sc-not-published`: the FAQs' "Generally, process service is the only method" vs. 13-40-112(2) posting and mailing in evictions and C.R.C.P. 504(c)(1) in small claims.
5. `crt-co-lincoln-returns`: the 2027 Friday closures and Columbus Day for the 13-40-112(4) mailing, both ways (from the VERIFIED Elbert row).
- Fits, not conflicts: a Wednesday 9:30 a.m. money appearance with C.R.C.P. 312(a); the location page's fax number beside the no-fax line is a practice point, not a rule conflict (the course doesn't fax).

### Judgment calls
- Eviction returns: whether the Wednesday 9:30 a.m. "C" case returns include evictions isn't stated, and the FED room sets no day or time, so the course makes the return date part of filing at the counter (the summons issues there with the clerk's date; 13-40-111(1); C.R.C.P. 303.1(b)), never a phone call, states both readings, and gives no eviction days-to-serve count by weekday.
- Appearing at the return: with no Lincoln no-appearance sheet and an eviction returns/answers meeting room published, the course has the landlord appear at the return time on the summons, in person or remotely (through the FED room for an eviction), which is safe under every reading; default only after close of business on the return day.
- The FED room is listed under "Public Livestreaming" but gives instructions "To appear"; the course uses it as an appearance room (with the complaint and JDF 105 steps), never the livestream, and adds "don't record any part of it" from its sheet.
- No district row: Lincoln's listing adds only 19-05 Bond Schedule (criminal).
- No row sends the landlord to the clerk with questions or asks them to research the court; contacts are given for filing, paying, records, self-help, interpreters and reconnecting to a remote hearing.

### Read for the rows (official 2026 C.R.S. text, annotations cut; C.R.C.P. from `rules/lexis/`, rule text only)
The VERIFIED Elbert rows' statute and rule pieces, re-checked against C.R.S. titles 13, 24, 30 and 38 and C.R.C.P. 303.1, 304, 306, 312, 343, 355, 503, 504, 507, 511, 515 and 519 by both quote checks. 23rd JD CJO 2025-40, 25-22, 25-34 and the Third Amended 26-01 (text layers), the FED room sheet, the Lincoln FAQs, the records sheet, JDF 4 and the order listing.

### Contacts (proposed in `lincoln/CONTACTS-PROPOSED.csv`, not yet appended to `court-contacts-CO.csv`)
6 rows: Lincoln County Court clerk, self_help, courthouse; its Small Claims Division clerk; the 23rd JD district court's Lincoln location (clerk, courthouse). No sheriff_civil row (no sheriff source). `check-court-contacts.py CO` passes on a scratch copy with them appended.

### Questions for the checkers
1. `crt-co-lincoln-returns`: is "appear at the return at the time on the summons" right where no Lincoln page says whether a return is a hearing, and is "the return date the clerk puts on the summons" right when the Wednesday 9:30 a.m. "C" case returns may or may not include evictions? Are the Wednesday counts (49/48/47/44/43; 15, 5 and 19 shorter dates; 1,017 filing days) and the dated examples (Wednesday, July 18, 2029, served by Tuesday, July 3, 2029) right?
2. `crt-co-lincoln-remote`: is the FED (Eviction) Returns/Answers Virtual Meeting Room stated at the right width (listed under "Public Livestreaming", but an appearance room by its sheet), and is the no-recording step right?
3. `crt-co-lincoln-clerk-filing`: is the fax point (listed number, "does not accept faxed documents") and the email point (no filing email published; no refusal line either) stated right, and are both collections emails right to give?
4. `crt-co-lincoln-sheriff-service-not-published` and `-sc-not-published`: is the FAQs' "Generally, process service is the only method" stated at the right width against 13-40-112(2) and C.R.C.P. 504(c)(1)?
5. Is drafting no district row right, given the listing adds only 19-05 Bond Schedule?

### Leads for Claude Code (not done in this unit)
- **Lincoln County Sheriff's civil practice:** no official page links it. If Claude Code can reach the sheriff's site by an allowed route (Taylor's Chrome), sheriff rows (service fees, eviction service, writ, removed property) can replace or add to the two statute-only rows, and a sheriff_civil contact added.
- **`crt-co-23jd-cjo-25-31-weapons` (VERIFIED):** its rule says the pages read publish only the courts in the Elbert County Courthouse; a notes-only fix can record that the Lincoln County Courthouse (103 Third Ave., Hugo) is also a 23rd JD court facility under 25-31 and has no conduct order like 25-12.
- **`crt-co-23jd-which-orders-govern` and the 23rd JD courts-CO.csv next_step:** they call Lincoln a later unit; once these rows merge, a notes-only fix can record that Lincoln's listing is Elbert's plus 19-05 Bond Schedule.
- **Two collections emails** (23DEL-Collections@ on the county page, 23Collections@ on the location page) may be worth watching; the Elbert rows give only 23DEL-Collections@.
- **The Elizabeth Legal Clinic flyer** lists 2026 dates only; a later unit or the watch could pick up a 2027 flyer.

### Lincoln: round 1 (2026-12-05)
`check-lincoln-2026-12-05-r1.md`: 0 serious, 2 minor (3 edits, applied to staging): the returns row tells the landlord to file Wednesday to Friday when they can, since if evictions are among the Wednesday returns a Wednesday 7 to 14 days out isn't always open (17 filing days have none; a Monday or Tuesday filing can leave one or two days to serve), with the counts in the notes; the remote row's in-person fallback rests on the court's papers in the case, not on the publicly posted FED room sheet alone. Quotes 187/187, 65 single-quoted passages in their quotes; the calendar (1,017 filing days, Wednesday counts 49/48/47/44/43), the closure and mailing courses, the fax point, the transcript course and both collections emails confirmed. Contacts OK. Not clean, so round 2 runs.

### Lincoln: round 2 (2026-12-05)
`check-lincoln-2026-12-05-r2.md`: 0 serious, 1 minor (2 edits, applied to staging): the returns row's filing advice drops Wednesday (the clerk could set the next Wednesday, 7 days out, open in 206 of 209 Wednesday filings, leaving only the issue day to serve), so it says Thursday or Friday, with the notes to match. Quotes 187/187, 67 single-quoted passages in their quotes; the calendar (1,017 filing days; 49/48/47/44/43; 17 eviction filing days with no open Wednesday) recomputed and matching; contacts OK. Not clean, so round 3 runs.

### Lincoln: round 3 and merge (2026-12-05)
`check-lincoln-2026-12-05-r3.md`: 0 serious, 1 minor (applied): eight Thursday or Friday filing dates (June 21-22, 2029; June 6-7, 2030; December 12-13 and 19-20, 2030) have no open Wednesday 7 to 14 days out, so the returns row says to expect a Wednesday "in most weeks", with a notes line. Rule 80 read by Claude Code: the eight dates recomputed; each window's only Wednesday is a holiday (July 4, 2029; June 19, 2030; December 25, 2030; January 1, 2031). Spot-check: 13-40-111(1), 13-40-112(2), (4), 24-11-101(1), 24-11-110, C.R.C.P. 306(a), all matching. 8 rows merged VERIFIED (817 rule rows), 6 contacts appended, Lincoln County Court and its Small Claims Division RESEARCHED (109 of 151); the 23rd JD district row's next_step updated (all three county courts done). Leads: the Lincoln County Sheriff (Chrome); notes-only fixes to `crt-co-23jd-cjo-25-31-weapons` and `crt-co-23jd-which-orders-govern`, which still call Lincoln a later unit; two published collections emails (23DEL-Collections@ and 23Collections@); the 2027 Friday closures as probable federal holidays (postmarks).

### Bent: drafting (2026-12-05)
Phase 4, unit 41 (busiest first): Bent County Court (the Bent Combined Court, 725 Bent Avenue, Las Animas, 16th JD) and its Small Claims Division. Bent's order listing (topic 13, one page, four items) holds the three district orders the VERIFIED `crt-co-16jd-*` rows cover (2021-01, 2021-02, 2021-03; the same media ids as the Otero copies) plus **2024-04, firearms in the judicial facilities of the Bent County Courthouse** (media/17556, December 2, 2024, tagged Bent County only), which no 16th JD row covers, so one district row is drafted. Its id follows the district convention (`crt-co-16jd-ao-2024-04-firearms`, as Elbert's `crt-co-23jd-cjo-25-31-weapons`), not `crt-co-bent-`. No official page read links the Bent County Sheriff, so the two sheriff rows give only the statutes and the course, as in Lincoln. 9 rows in `staging/court-bent.csv`, all NEEDS_REVIEW, last checked 2026-12-05:
- district layer, "16th Judicial District, District Court": 1 (`crt-co-16jd-ao-2024-04-firearms`);
- court layer, Bent County Court: 7 (`crt-co-bent-clerk-filing`, `-returns`, `-remote`, `-self-help`, `-mediation-not-published`, `-sheriff-service-not-published`, `-sheriff-writ-not-published`);
- court layer, its Small Claims Division: 1 (`crt-co-bent-sc-not-published`).

Every quote was machine-checked twice: by the builder (`~/court-corpus-build/CO/tools/build-bent-staging.py`, adapted from Lincoln's, each row's pieces against that row's own files, case annotations cut, same folding as before): 195 pieces, 0 missing, none matched only without spaces; and by an independent scratch script (`python3 -I`, paths as arguments, its own regex HTML stripping) against the union of the unit's files (165 files): 195/195 (six pieces matched only without spaces there, all at inline tag boundaries such as "Las Animas</span>, ", which the page renders "Las Animas, CO"). Planted negatives: 48 in the builder (`--negative-test`; near misses on every row, among them a Tuesday or 9:30 county return, "non-holiday Wednesday", Division A for Judge Clark, Division D "designated for County Civil and Eviction cases", the 23rd JD's 8 a.m. closure line, a 5:00 p.m. close, transposed phone, fax and meeting-code digits, an email filing address, exhibits "will be accepted via email", Caryl Pearce as Bent's clerk, American Express, a $35 plan fee, a December 11 closure, 2024-04 read as the whole courthouse or the first floor, Resolution 2024-51, a 2025 signing, Samuel S. Vigil as signer, (4)(b) reaching (1)(c), a class 2 misdemeanor, "video or audio" in 2021-01, a JDF 5, a $25 audio recording, statute and rule near misses as in Lincoln, and the two annotation-only pieces) and 26 in the independent script: all caught. The single-quote check (every phrase a rule puts in single quotes is in the row's quote) flagged nothing in either script (58 passages in the independent count). The builder also checks ids (new, known; `crt-co-bent-` or the one district id), courts and layers (the district row only in the district layer), and that each notes field ends with "Drafted 2026-12-05; no independent check yet." once; the rows script asserts no Lincoln, Elbert, Otero-court or other court fact (Hugo, Cabral, 9:30, D23, 23rd, Castle Rock, Kiowa, Culver, Room 207, the Otero fax, 2:30 p.m., 8:15, Pearce, the FED room, "faxed documents", FAQs) survives in a rule field. `check-court-research.py CO` passes (151 courts, 826 rule rows with the staging file). Tools (all new, `bent-` prefix; no existing tool changed): `fetch-bent.sh`, `build-bent-staging.py`, `bent-rows.py`, `bent-calendar.py` (output in `bent/calc/`). The statute, rule and federal pieces and the rule text are read at build time from the VERIFIED Lincoln rows (so the 2027 Friday and Columbus Day mailing courses and the eviction Wednesday advice after Lincoln's three rounds are the merged ones), the 2021-01 and Housing Cases pieces from the VERIFIED Otero rows, and the title 18 sentences from `crt-co-23jd-cjo-25-31-weapons`, changed only by asserted one-time replacements; the clerk, remote, self-help and firearms rows are written for this unit around those sentences.

### Saved (`~/court-corpus-build/CO/courts/bent/`, URL, UTC time and SHA-256 in `SOURCES.txt`)
- 10 requests through `tools/fetch-bent.sh`, one at a time, 5 s apart, 2026-12-05 21:25:11-21:26:49 UTC, all to www.coloradojudicial.gov; every one answered 200, no bot page, block, CAPTCHA, sign-in or redirect (`FAILURES.txt`: a one-line summary).
- coloradojudicial.gov: `bent-county.html` (topic 13), `location-bent.html`, `judges-staff.html`, `virtual-courtrooms.html`, `cjo-list-p0.html` (four items, no pager), `collections-d16.html` (text identical to Otero's copy; bytes differ in page chrome), `cases-interest.html` (empty); order 2024-04 (`media-17556.pdf`, five pages, born digital); the county page's "Transcript Request Form" link (`transcript-request.html`, the statewide page) and the JDF4.pdf it links (`jdf4.pdf`; text identical to media/2775).
- **No scans quoted from this unit's fetches:** 2024-04 has a text layer (pdffonts). 2021-01 is quoted from the Otero unit's fresh OCR (same media id).
- **Read from other copies, not refetched:** orders 2021-01, 2021-02, 2021-03 (media/17743, 17553, 17555; Otero), the "Fed Evictions Information" page (/taxonomy/term/451; Otero), the Otero location page (the coordinator's phone), the statewide E-Filing for Non-Attorneys page (`eagle/txt/`), the Judicial Branch Holiday Closures page (`grand/holidays.html`).
- **Not fetched:** the Weekend Bond Hearing, Record Search, Jury, Probation and FAQs pages, Find a Mediator, Request an Interpreter, ADA, the docket search, livestream and Join links, the Spanish page, the Family Court Facilitator's links. No site search was run.
- **The sheriff:** no official page fetched links the Bent County Sheriff's Office (2024-04 names the sheriff only as enforcing it; its certificate of mailing lists the sheriff by name). Nothing was fetched outside coloradojudicial.gov; no domain was guessed.

### Findings
- **Filing:** the Bent Combined Court, 725 Bent Avenue, Las Animas, Monday-Friday 8:00-12:00 and 1:00-4:30, "Closed Daily: 12:00 p.m. - 1:00 p.m." (county and location pages); phone 719-456-1353, fax 719-456-0040 (location page; no page says faxed filings are accepted or refused). The county page carries Otero's "Other Information" paragraph word for word: e-filing only through CCE, and in cases "not subject to electronic filing" pleadings by email "to the appropriate county email address" or by U.S. mail; no filing email is published (staff addresses only). Clerk of Court, Jury Commissioner and Registrar Anita Kuhn. County Court Judge Lance P. Clark, Division C; District Court Magistrates Brewer (Division D, "District Civil and Protective Proceedings") and Fouracre (Division M) listed for all three counties.
- **Payments:** the Collections & Payments D16 page: Clerk's Office window "Monday - Friday: 8 AM - 5 PM" (past the 4:30 courthouse close), check, cash, money order, Visa, Master Card, Discover; "Pay-by-Phone: 719-456-1353"; mailed checks or money orders to the courthouse; Collection Investigator in La Junta (16Collections@). Written for fines and fees; filing fees by phone or online not published.
- **Closures:** "closed for training and an event on Friday, December 4, 2026" (the whole day, unlike Otero's 10-4), Christmas and New Year's Day. No 16th JD closure order.
- **Returns:** "Bent County Court - any Wednesday at 8:30 a.m." and "Bent District Court - any non-holiday Monday at 8:30 a.m." (county page, "Civil Return Dates"); the county line doesn't say whether evictions or small claims are among them, nor "non-holiday". Money-case count (latest open Wednesday 63 days or less out): 49/48/47/44/43 days to serve for a Wednesday/Thursday/Friday/Monday/Tuesday filing; 15 week-less, 5 two-week-less and 19 day-less dates over 1,017 filing days, December 7, 2026 through 2030 (4 Columbus Days), recounted by `bent-calendar.py`; identical to Lincoln's (same weekday, holidays and closures). Eviction, if the Wednesday returns include evictions: latest open Wednesday leaves 7/6/5/2/1 days in most weeks; a Wednesday filing's nearer Wednesday (open in 206 of 209) leaves only the issue day; 17 filing days have no open Wednesday 7 to 14 days out, 8 of them Thursdays or Fridays.
- **Remote:** the virtual page's prior-approval sentence; Judge Clark, Courtroom C, 2592 208 5765 at 720-650-7664; magistrates' rooms; the livestream warning; 2021-01's video requirement (Otero row).
- **Self-help:** 16thSelfHelp@ and (719) 383-7152 (county page); coordinator Kathy Tompkins at (719)-384-4951 (Judges and Staff page); "Fed Evictions Information" is the statewide Housing Cases page. **Mediation:** only the statewide Find a Mediator link. **Small claims:** nothing published. **Transcripts:** only the statewide Transcript Request page (JDF 4); folded into the small claims row as in Lincoln.
- **2024-04:** bars firearms and other deadly weapons on the second and third floors (court floors) and the second-floor court entrances; excludes the first floor (basement level: commissioners, administrator), left to Bent County Resolution 2024-15; exceptions track 18-12-105.3(2)(a)-(e); secure vehicle storage in the parking area; enforced by the sheriff and contempt.

### Where a practice and a rule above don't mesh (each row quotes both; the rule above controls)
1. `crt-co-16jd-ao-2024-04-firearms`: the order leaves the courthouse's first floor to the county's resolution, while 18-12-105.3(1)(c) bars carrying in "A courthouse" with its adjacent parking areas and (4)(b) lets a local government permit carrying only at (1)(b) places; whether the first floor is within (1)(c) is for the courts; the course carries nowhere in the building, and in the parking area only as the statute allows.
2. `crt-co-bent-remote`: the prior-approval sentence and 2021-01's video requirement vs. 13-40-113.5(1)(a), (2) and 113(4)(c) (as in Otero and Lincoln).
3. `crt-co-bent-clerk-filing`: the statewide fee-waiver e-filing bar vs. 13-40-113.5(1)(b) (for the courts, as in Otero and Lincoln).
4. `crt-co-bent-returns`: "any Wednesday" without "non-holiday" vs. 24-11-110 (a return set on a closed day stands continued to the next full business day at the same time and place; no 16th JD order sets another time); the 2027 Friday closures and Columbus Day for the 13-40-112(4) mailing, both ways (from the VERIFIED Lincoln row).
- Fits, not conflicts: a Wednesday 8:30 a.m. money appearance with C.R.C.P. 312(a); the collections page's 8-5 payment hours beside the 4:30 courthouse close (a practice difference, stated; the course pays during courthouse hours).

### Judgment calls
- Eviction returns: as in Lincoln, whether the Wednesday civil returns include evictions isn't stated, so the course takes the return date the clerk puts on the summons at filing, never a phone call, states both readings, expects a Wednesday "in most weeks" and prefers a Thursday or Friday filing.
- Closures: with no district closure order, the 23rd JD's 8 a.m. step was replaced by 24-11-110 alone (the original time on the next full business day), with Lincoln's partial-day fallback kept.
- Self-help is written from the VERIFIED Otero row (same district contacts), not Lincoln's (the 23rd JD center).
- Sheriff: the Lincoln FAQs sentences ("neutral 3rd party", "Generally, process service is the only method") have no Bent counterpart and were dropped from the service and small claims rows.
- District row id: `crt-co-16jd-ao-2024-04-firearms`, by the district-row convention, although the order reaches only the Bent courthouse.
- No row sends the landlord to the clerk with questions or asks them to research the court; contacts are given for filing, paying, self-help and reconnecting to a remote hearing.

### Read for the rows (official 2026 C.R.S. text, annotations cut; C.R.C.P. from `rules/lexis/`, rule text only)
The VERIFIED Lincoln rows' statute and rule pieces, re-checked against C.R.S. titles 13, 24, 30 and 38 and C.R.C.P. 303.1, 304, 306, 312, 343, 355, 503, 504, 507, 511, 515 and 519 by both quote checks; C.R.S. 18-12-105.3 read whole (the order's exceptions against (2)(a)-(e)), with 18-12-114.5 and 214(3.5)(b) through the VERIFIED 23rd JD row's pieces. 16th JD AO 2024-04 (text layer), 2021-01 (Otero OCR), the county, location, Judges and Staff, virtual, collections and transcript pages, JDF 4 and the order listing. Not read, so no row states them: Bent County Resolution 2024-15, Chief Justice Directive 95-01 (named by 2024-04).

### Contacts (proposed in `bent/CONTACTS-PROPOSED.csv`, not yet appended to `court-contacts-CO.csv`)
6 rows: Bent County Court clerk, self_help, courthouse; its Small Claims Division clerk; the 16th JD district court's Bent location (clerk, courthouse). No sheriff_civil row (no sheriff source). `check-court-contacts.py CO` passes on a scratch copy with them appended (310 rows, no warnings).

### Questions for the checkers
1. `crt-co-16jd-ao-2024-04-firearms`: is the first-floor point stated at the right width ("for the courts", the statute controlling), and is "Otherwise the order fits the statute" right given the order doesn't cover the parking area for anyone but its exceptions?
2. `crt-co-bent-returns`: are the Wednesday counts (49/48/47/44/43; 15, 5 and 19 shorter dates; 1,017 filing days), the eviction advice (Thursday or Friday; 17 no-Wednesday days) and the continuance examples (July 4 to July 5, 2029; December 24 to 27, 2027) right, and is the "non-holiday" point stated right?
3. `crt-co-bent-clerk-filing`: is the course (eviction in person; money and small claims in person or by mail, early; no email, no fax) a fair reading of the county page's email and mail sentence and the listed fax number, and are the collections page's 8-5 hours and phone payments stated at the right width?
4. `crt-co-bent-remote`: is 2021-01 folded in at the right width beside the prior-approval sentence and 13-40-113.5?
5. Is drafting only the 2024-04 district row right, given the other three orders are VERIFIED from the Otero unit?

### Leads for Claude Code (not done in this unit)
- **Bent County Sheriff's civil practice:** no official page links it. If Claude Code can reach the sheriff's site by an allowed route (Taylor's Chrome), sheriff rows can replace or add to the two statute-only rows, and a sheriff_civil contact added.
- **`crt-co-16jd-which-orders-govern` (VERIFIED):** it says the listing holds three orders and calls Bent a later unit; once these rows merge, a notes-only fix can record that Bent's listing adds 2024-04 (Bent County only) and that the Bent courthouse rows exist. The 16th JD `courts-CO.csv` next_step likewise (Crowley remains).
- **Bent County Resolution 2024-15** isn't on any judicial page; if the county publishes it, it would only add to the first-floor point, which stays for the courts.
- **Crowley** (the 16th JD's last county court): check whether its listing carries a like firearms order.

### Bent: rounds 1-3, rule 80 reads, merge (2026-12-05)

- Round 1 (`check-bent-2026-12-05-r1.md`): 8 OK, 1 minor, applied. `crt-co-bent-returns`: the next-business-day mailing course now covers any weekday closure that isn't a legal holiday (a Friday closed for a Saturday holiday, as on Saturday, November 11, 2028; a closure for training or weather, as on Friday, December 4, 2026). Both dates' weekdays were checked.
- Round 2 (`-r2.md`): 8 OK, 1 minor, applied. `crt-co-bent-clerk-filing`: the fee step asks for the case number only once the case has one.
- Round 3 (`-r3.md`): all 9 rows OK, so the round is clean. One minor contact fix was applied: the courthouse contact's notes now add the state bar on carrying a firearm in a courthouse and its adjacent parking areas (C.R.S. 18-12-105.3).
- Rule 80 reads (Claude Code): 18-12-105.3 read whole for the contact fix. It covers (1)(c) "A courthouse" and its adjacent parking areas. Its exceptions are in (2), including concealed-carry permit holders in the parking area only, and in (5), secure storage in a vehicle.
- Spot-check against the saved 2026 C.R.S.: 13-40-111(1) (appear 7 to 14 days after issuing), 13-40-112(2) and (4) (mail by the next business day; business days exclude Saturdays, Sundays and legal holidays), 24-11-101(1) (Cabrini Day, the first Monday in October), 24-11-110 (continued to the next full business day, same time and place) and 18-12-105.3. All match.
- Merged: 9 rows VERIFIED into `court-rules-CO.csv` and 6 contacts appended. Bent County Court and its Small Claims Division are RESEARCHED, and the 16th JD's next_step is updated. Staging was removed.
- Leads: the Bent County Sheriff's civil pages, through Chrome; a notes-only fix to `crt-co-16jd-which-orders-govern`, which says the listing holds three orders; whether Crowley's order listing has a similar firearms order.

### Baca: drafting (2026-12-05)
Phase 4, unit 42 (busiest first): Baca County Court (741 Main Street, Suite 5, Springfield, 15th JD) and its Small Claims Division. The district was read in unit 31 (Prowers; the VERIFIED `crt-co-15jd-*` rows). Baca's own order page (topic 12) is empty like Prowers's, its Judges and Staff page lists the same district judges, Court Executive and coordinator, and no Baca page links a district document the 15th JD rows don't cover, so **no district row is drafted** (none needed the `crt-co-15jd-*` id). No official page read links or names the Baca County Sheriff, so the two sheriff rows give only the statutes and the course, as in Prowers and Bent. 8 rows in `staging/court-baca.csv`, all NEEDS_REVIEW, last checked 2026-12-05:
- court layer, Baca County Court: 7 (`crt-co-baca-clerk-filing`, `-returns-not-published`, `-remote`, `-self-help`, `-mediation-not-published`, `-sheriff-service-not-published`, `-sheriff-writ-not-published`);
- court layer, its Small Claims Division: 1 (`crt-co-baca-sc-not-published`).

Every quote was machine-checked twice: by the builder (`~/court-corpus-build/CO/tools/build-baca-staging.py`, adapted from Bent's, each row's pieces against that row's own files, case annotations cut): 151 pieces, 0 missing, none matched only without spaces; and by an independent scratch script (`python3 -I`, paths as arguments, its own regex HTML stripping) against the union of the unit's files (31 files): 151/151 (eight pieces matched only without spaces there, all at inline tag boundaries such as "Springfield</span>, <span>CO", which the page renders "Springfield, CO"). Planted negatives: 44 in the builder (`--negative-test`: an 8:00 a.m. opening on the location page, transposed fax, phone and meeting-code digits, a 5 p.m. window, American Express, a $35 plan fee, a Probate Registrar title, 714 Main Street, a fax filing line, the fee-waiver e-filing line reversed, a Tuesday 9:00 a.m. return line, a 9:00 a.m. bond hearing, Divisions B and G, a June 19 Juneteenth closure, a Columbus Day closure, statute and rule near misses (five days, 60 days, 8:00 a.m. continuance, "commonly called Columbus day", forty and fifteen dollars, sixty days, three hundred dollars, seven days, ten days, fourteen days), a .gov address, the coordinator at 741 Main Street, a Colleen Palmer handout line, a $25 audio line, "will be provided", a Tuesday small claims line, and the two annotation-only pieces) and 26 in the independent script: all caught. The single-quote check (every phrase a rule puts in single quotes is in the row's quote) flagged nothing in either script (48 passages). `check-court-research.py CO` passes (151 courts, 834 rule rows with the staging file). Tools (all new, `baca-` prefix; no existing tool changed): `fetch-baca.sh`, `build-baca-staging.py`, `baca-rows.py`, `baca-calendar.py` (output in `baca/calc/baca-calendar.out`). The statute, rule and federal pieces and most rule text are read at build time from the VERIFIED rows (the returns row from `crt-co-bent-returns`; the clerk, remote, self-help, mediation, sheriff and small claims rows from the `crt-co-prowers-*` rows), changed only by asserted one-time replacements, with an assertion that no Prowers, Bent or other court fact (Lamar outside the named Collections Investigator and the 2024 list address, Porter, Fletcher, 336-7424, Tuesday 9:00 a.m., Bent, Clark, 16th, Wednesday, counter and others) survives in a rule field.

### Saved (`~/court-corpus-build/CO/courts/baca/`, URL, UTC time and SHA-256 in `SOURCES.txt`)
- 11 requests through `tools/fetch-baca.sh`, one at a time, 5 s apart, 2026-12-05 22:31:45-22:33:16 UTC, all to www.coloradojudicial.gov; every one answered 200, no bot page, block, CAPTCHA, sign-in or redirect (`FAILURES.txt`: a one-line summary).
- `baca-county.html` (topic 12), `location-baca.html`, `judges-staff.html`, `virtual-courtrooms.html`, `cjo-list-p0.html` (empty order view), `cases-interest.html` (empty), `15jd-baca.html` (weekend bond hearing only), `collections-d15.html`, `transcript-request.html` (the county page's "Transcript Request" link) and the `jdf4.pdf` it links (byte-identical to Bent's), `holidays.html` (the footer "Holidays" link).
- **Read from other copies, not refetched:** the 15th JD transcript handout (media/6588, `prowers/`; not linked from the Baca page, but it lists the Baca clerk's address and email), the Sherlocks page and the 2024 self-help list (`prowers/`), the statewide E-Filing for Non-Attorneys page (`eagle/txt/`).
- **Not fetched:** Jury, Probation, FAQs, Find a Mediator, Request an Interpreter, Records Request, ADA, the docket search, livestream and Join links, the Spanish page. No site search was run.
- **The sheriff:** no official page fetched links or names the Baca County Sheriff's Office; nothing was fetched outside coloradojudicial.gov; no domain was guessed.

### Findings
- **Filing:** Baca County Court, 741 Main Street, Suite 5, Springfield, CO 81073; phone 719-361-7020; fax 719-931-0389 (no page says faxed or emailed filings are accepted or refused). Two hours: the location page "Monday - Friday 8:30 a.m. - 12:00 p.m.; 12:30 p.m. - 4:30 p.m."; the D15 collections page's Baca window "Monday - Friday: 8 a.m. - 4:30 p.m.", "Closed 12 p.m. - 12:30 p.m. for lunch". County Court Judge Tyler K. Gibson (Division A); Clerk of Court and Jury Commissioner Faith Camp; no magistrate listed. The county page's only Highlight: "Please contact the court at 719-361-7020 for instructions on proceeding with court business."
- **Payments:** D15 page: window, check, cash, money order, Visa, Master Card, Discover; "Pay-by-Phone: 719-361-7020"; mailed checks or money orders to the courthouse; written for fines and fees.
- **Returns:** none published (no civil return day or time, eviction schedule or civil notice). Count (`baca-calendar.py`, December 7, 2026 through 2030, 1,017 filing days, 4 Columbus Days; the Bent holiday and closure model): every 7-to-14-day window holds 4 to 6 open days (none empty); with the latest, service is due 7 days after issue on 937 filing days, 6 on 31, 4 on 49; with the earliest, 0 days on 972, 1 on 37, 3 on 4, and on the 4 Columbus Days a return 7 days out leaves no countable day (its count falls back to the Friday before). Money: the latest workable open day 14 to 63 days out leaves 49 days on 927 filing days, 48 on 32, 47 on 2, 46 on 53, 45 on 3.
- **Remote:** prior-approval sentence; Judge Gibson, Courtroom A, 2594 283 9376 at 720-650-7664; district Courtrooms D and J; the livestream warning. No 15th JD decorum order (unlike the 16th JD's 2021-01).
- **Self-help:** coordinator Richard Chandler, 719-336-8929 (Judges and Staff, Sherlocks); the 2024 list's 719-336-8928 at the Lamar address. **Mediation:** only the statewide Find a Mediator link. **Small claims:** nothing published. **Transcripts:** the county page links only the statewide Transcript Request page (JDF 4, with its $35 small claims audio line); the 15th JD handout (Prowers copy) says audio CDs won't be provided; both stated in the small claims row beside 13-6-410.

### Where a practice and a rule above don't mesh (each row quotes both; the rule above controls)
1. `crt-co-baca-remote`: the prior-approval sentence vs. 13-40-113.5(1)(a), (2) and 113(4)(c) (as in Prowers).
2. `crt-co-baca-clerk-filing`: the statewide fee-waiver e-filing bar vs. 13-40-113.5(1)(b) (for the courts, as in Prowers and Bent).
3. `crt-co-baca-returns-not-published`: the 2027 Friday closures and Columbus Day for the 13-40-112(4) mailing, both ways, and 24-11-110 for a return on a closed day (from the VERIFIED Bent row).
4. `crt-co-baca-sc-not-published`: JDF 4's $35 audio line and the 15th JD handout's "will not be provided" line vs. 13-6-410 (the statute controls on a small claims appeal).
- Fits, not conflicts: the two published hours (the course uses the hours both give, 8:30-12:00 and 12:30-4:30).

### Judgment calls
- Returns: with no return day or time published, the course has the landlord file at the clerk's office and use the return date and time the clerk puts on the summons (as in Gilpin and Bent), never a phone call; the "Please contact the court" line is quoted, not relied on. The money step offers the clerk's date or, where the date is the landlord's to fill in, any open day 14 to 63 days out (as in Clear Creek). The 13-6-501(5) magistrate sentence was dropped (no magistrate listed).
- Remote: the fallback to appearing in person is tied to the court's papers in the case (the Bent wording, from the Lincoln round 1 lesson), not to the publicly posted meeting code.
- No district row: Baca's pages add nothing at the district level. The 15th JD handout is cited from the Prowers copy because it names the Baca clerk.
- No 18-12-105.3 courthouse sentence was added to the contacts (no Baca order; the statute wasn't read in this unit).
- No row sends the landlord to the clerk with questions or asks them to research the court; contacts are given for filing, paying, self-help and reconnecting to a remote hearing.

### Read for the rows (official 2026 C.R.S. text, annotations cut; C.R.C.P. from `rules/lexis/`, rule text only)
The VERIFIED Bent returns and Prowers rows' statute and rule pieces, re-checked against C.R.S. titles 13, 24, 30 and 38 and C.R.C.P. 303.1, 304, 306, 312, 343, 355, 503, 504, 507, 511, 515 and 519 by both quote checks; the Baca county, location, Judges and Staff, virtual, order, Cases of Interest, 15th JD - Baca, collections, transcript and holidays pages, JDF 4 and the 15th JD handout.

### Contacts (proposed in `baca/CONTACTS-PROPOSED.csv`, not yet appended to `court-contacts-CO.csv`)
6 rows: Baca County Court clerk, self_help, courthouse; its Small Claims Division clerk; the 15th JD district court's Baca location (clerk, courthouse). No sheriff_civil row (no sheriff source). `check-court-contacts.py CO` passes on a scratch copy with them appended (316 rows, no warnings).

### Questions for the checkers
1. `crt-co-baca-returns-not-published`: are the counts right (4 to 6 open days in every window; latest 7/6/4 days on 937/31/49 filing days; earliest 0/1/3 on 972/37/4, and none on the 4 Columbus Days; money 49/48/47/46/45 on 927/32/2/53/3), and is "4 or 6 days ... in some holiday weeks" stated at the right width?
2. Same row: is the clerk-set return course (and the money step's two options) right when no day or time is published, and does it keep everything the Bent row's course carried (mailing both ways, Columbus Day, alias summons, 24-11-110)?
3. `crt-co-baca-clerk-filing`: are the two published hours stated at the right width, and is the course's 8:30-12:00 / 12:30-4:30 window the safe one?
4. `crt-co-baca-sc-not-published`: is pairing JDF 4's $35 audio line with the district handout's "will not be provided" line, under 13-6-410, stated right, and is citing the Prowers copy of the handout acceptable when the Baca page doesn't link it?
5. Is drafting no district row right?

### Leads for Claude Code (not done in this unit)
- **Baca County Sheriff's civil practice:** no official page links it; if reachable by an allowed route (Taylor's Chrome), sheriff rows can replace or add to the two statute-only rows, and a sheriff_civil contact added.
- **`crt-co-15jd-which-orders-govern` (VERIFIED):** once these rows merge, a notes-only fix can record that Baca's order page is empty too. The 15th JD `courts-CO.csv` next_step likewise (Cheyenne and Kiowa remain; Kiowa's window is Monday-Thursday on the D15 page).

### Baca: round 1, merge (2026-12-05)

- Round 1 (`check-baca-2026-12-05-r1.md`) was clean: all 8 rows and 6 contacts OK. Checks stopped there (SOP rule 80), and no row changed after the check, so there were no rule 80 reads.
- The checker recomputed the returns counts independently: 1,017 filing days; days left to serve 7/6/4 if the clerk sets the latest open day; the Columbus Day case; money cases 49 to 45 days. All match.
- Spot-check (Claude Code, the saved 2026 C.R.S.) found all five matching:
  - 13-40-111(1);
  - 13-40-112(2), (4);
  - 24-11-101(1);
  - 24-11-110;
  - 13-6-410.
- Merged: 8 rows VERIFIED and 6 contacts appended. Baca County Court and its Small Claims Division are RESEARCHED, and the 15th JD's next_step is updated. Staging was removed.
- Leads:
  - the Baca County Sheriff's civil pages, through Chrome;
  - a notes-only fix to `crt-co-15jd-which-orders-govern`, which covers only Prowers's order page, so that it also names Baca's empty page.

### Rio Blanco: drafting (2026-12-05)
Phase 4, unit 43 (busiest first): Rio Blanco County Court and its Small Claims Division (9th JD). The court sits in two places: the **Rio Blanco Combined Court**, 455 Main Street, P.O. Box 1150, Meeker 81641 (970-878-5622; RBCtyMeeker@; Monday-Friday 8-12 and 1-5), and the **Rio Blanco County Associate Court**, 209 E. Main Street, Rangely 81648 (970-675-2342; RBCtyRangely@; Tuesday-Wednesday 8-12 and 1-5, Thursday 8-12). No district rows: the `crt-co-9jd-*` rows are VERIFIED (Garfield unit). Rio Blanco's order listing (topic 58, six pages, 54 items; `rio-blanco/txt/cjo-index.tsv`) is item for item a subset of the Garfield listing (same media ids, dates, titles, file names) plus two Rio Blanco-only items, both read: **2025-03** (August 8, 2025: the Meeker courthouse closed for the Lee and Elk Fires, all appearances virtual unless a party insisted on an in-person proceeding it had a right to, Meeker county court litigants sent to the Garfield County Associate Court staff in Rifle, Rangely left open, 30 days) and **2025-04** (August 13, 2025: 2025-03 rescinded; "The judges of assignment have discretion to authorize remote appearances"). Both are spent, so no district row: the returns row cites 2025-03 as an example of an emergency closure order, and the remote row cites 2025-04's remote-appearance sentence. Every order the district rows rest on (05-07, 16-01, 10-03, 23-02, 20-02), 25-08, 25-09 and 93-4 were refetched and are byte-identical to the Garfield copies. No official page links the Rio Blanco County Sheriff, so the two sheriff rows give only the statutes and the course. 9 rows in `staging/court-rio-blanco.csv` (LF), all NEEDS_REVIEW, last checked 2026-12-05:
- court layer, Rio Blanco County Court: 8 (`crt-co-rio-blanco-clerk-filing`, `-returns-not-published`, `-remote`, `-self-help`, `-mediation-not-published`, `-sheriff-service-not-published`, `-sheriff-writ-not-published`, `-transcripts`);
- court layer, its Small Claims Division: 1 (`crt-co-rio-blanco-sc-not-published`).

Quotes machine-checked twice: by the builder (`~/court-corpus-build/CO/tools/build-rio-blanco-staging.py`, adapted from Pitkin's: each row's pieces against that row's own files, case annotations cut, curly quotes and dashes folded, NFKC, line-break hyphens joined): 174 pieces, 0 missing, none matched only without spaces; and by an independent script (`tools/rio-blanco-qcheck.py`, `python3 -I`, paths as arguments; its own regex HTML stripping and annotation cutting) against the union of the unit's files: 174/174, and 56 single-quoted passages in `rule` fields all in their row's quote. Planted negatives: 42 in the builder (`--negative-test`; near misses on every row: 545 Main Street, P.O. Box 1510, a transposed Meeker phone, Rangely's phone as 970-625-2342 on the location page, Rangely open Monday-Wednesday, Thursday until 5:00, a 4:30 payment close, "opt 2", the clerk for Garfield, a November 28th closure, cash "accepted" by mail, an October 12, 2026 Rangely closure, Judge Edwards in Division K, a Thursday 11am return line, Rangely "closed" in 2025-03, Meeker litigants sent to Glenwood Springs, 2025-03 effective August 18, five days in 13-40-111, Saturdays dropped from 13-40-112(4), "Indigenous Peoples Day" in Rule 306(a)(2), a transposed meeting code, a Courtroom 1 at Rangely, judges with "no discretion", a transposed Rangely phone, a transposed coordinator phone, JDF 5, ten or fewer homes, 25-09 dated 2024, a "Sheriff Civil Process" link, $300 in (gg), forty-five days in 13-40-115(3), the Meeker and Rangely transcript emails swapped both ways, a $25 audio recording, a district that "will copy", e-filed requests that "get" to the transcriber, the plaintiff's property in 13-6-411.5(2), ten days in Rule 504(a), 209 W. Main Street, and the two annotation-only pieces, each confirmed present in the raw file first) and 31 in the independent script (`tools/rio-blanco-qcheck-negatives.txt`): all caught. The builder also checks ids (new, known, `crt-co-rio-blanco-` prefix), the two unit courts and that each notes field ends with "Drafted 2026-12-05; no independent check yet." once; the rows script asserts no Pitkin, Baca, Huerfano or Garfield-location court fact survives in a rule field. `check-court-research.py CO` passes (151 courts, 843 rule rows with the staging file); `check-court-contacts.py CO` passes on a scratch copy with the 7 proposed contacts appended (323 rows). Tools (all new, no existing tool changed): `fetch-rio-blanco.sh`, `build-rio-blanco-staging.py`, `rio-blanco-rows.py`, `rio-blanco-calendar.py` (run with `MEEKER` and `RANGELY`; output in `rio-blanco/calc/`), `rio-blanco-qcheck.py`. Statute, rule and federal pieces and adapted rule text are read at build time from VERIFIED rows and changed only by asserted one-time replacements: the returns row from Baca's (`crt-co-baca-returns-not-published`, itself Bent's: no return day published); the remote, self-help, mediation, both sheriff and small claims rows from Pitkin's; the clerk row written for this unit with Pitkin's e-filing, 13-40-113.5 and statewide sentences; the transcripts row written for this unit with the appeal and rent-deposit sentences of `crt-co-9jd-ao-05-07-recordings` and the two-readings course of `crt-co-pitkin-transcripts`.

### Saved (`~/court-corpus-build/CO/courts/rio-blanco/`, URL, UTC time and SHA-256 in `SOURCES.txt`)
- 29 requests through `tools/fetch-rio-blanco.sh`, one at a time, 5 s apart, 2026-12-05 22:51:43-22:58:51 UTC, all to www.coloradojudicial.gov; every one answered 200, no bot page, block, CAPTCHA or redirect (`FAILURES.txt`: a one-line summary). Text in `txt/` (HTML through `tools/h2t.py`, with links; PDFs through `pdftotext -layout`).
- `rio-blanco-county.html` (topic 58), `location-meeker.html`, `location-rangely.html`, `judges-staff.html`, `virtual-courtrooms.html`, `cases-interest.html` (empty), `cjo-list-p0.html` to `-p5.html` (54 items), `collections-d09.html` (byte-identical to Pitkin's), `transcript-request.html` (the county page's Transcript Request link, the statewide page) and `jdf4.pdf` (byte-identical to Bent's), `holidays.html` (byte-identical to Grand's), `bond-schedule.html` (the Weekend Bond Hearing link, /node/255; criminal), `media-18290.pdf` and `media-18293.pdf` (25-03, 25-04; born digital, text layers per `pdffonts`), `media-5702`, `21788`, `5714`, `5755`, `5635`, `21468`, `21469`, `5689` (byte-identical to the Garfield copies).
- Site searches (`?search_api_fulltext=`, first results pages): "Rio Blanco County eviction" (14 results), "Rio Blanco County small claims" (34): statewide pages and files only (Pitkin County page, Sherlocks, legal resource days, 2020-05, FED_Filings.xlsx, FAQs for Tenants, ELDF files, self-help lists, Trial Courts by County, the record request form, water divisions, 09_Overview.pdf, a vacancy notice for the Rio Blanco county judgeships, resumes, an old opinion). Nothing more fetched from them; no row cites a search.
- Read from other copies: the statewide E-Filing for Non-Attorneys page (`eagle/txt/e-filing-non-attorneys.txt`); the Garfield Courthouse location page's e-filed-transcript line (`garfield/location-glenwood.html`).
- Not fetched: the other 43 listed orders (read or known by title in the Garfield unit), Jury Information, Probation, the docket search, the ADA, FAQs, Find a Mediator, interpreter and records pages, the Webex and livestream links, 09_Overview.pdf, the vacancy notice. No sheriff or county site: no official page fetched links one; no domain guessed, no web search.

### Findings
- **Two locations, one court:** no page or order says which location takes a county civil case (Garfield's ZIP-code order 23-06 isn't on Rio Blanco's listing). The rows rely on the place the summons or notice states.
- **Hours and closures:** as above. County page: "Operating as normal. Closed on State Holidays. The Court will be closed on Friday, November 27th." Meeker listed November 11, 26, 27, 2026; Rangely October 13, November 11, 26, 2026 and 9-4 on October 14, 2026 (a weekday closure that isn't a legal holiday). Rangely is closed every Monday and Friday and Thursday afternoon.
- **Judges and staff:** County Court Judge Jay Edwards (Division J; Combined Court Courtroom A, 25982249554); the Magistrate heading is empty; Clerk of Court Alysha Smith; coordinator Amy Davis; virtual Courtroom B (25901700379) and Rangely Courtroom 2 (25911206642) with no officer named.
- **Payments:** Collections & Payments D09: Meeker 455 Main Street, Monday-Friday 8-5, closed 12-1, phone 970-878-5622 opt 1; Rangely 209 E Main Street, Tuesday-Wednesday 8-5 (closed 12-1), Thursday 8-12, phone printed **970-625-2342** (the Rangely location page says 970-675-2342; 970-625- is Rifle's prefix on the same page); Collections Investigator 970-878-6104. The clerk row uses the Meeker number for phone payments.
- **Returns:** none published (no day, time, eviction or small claims notice).
- **Transcripts:** the county page's Highlights: Meeker requests to RBCtyMeeker@, Rangely to RBCtyRangely@; no 48-hour or audio line; the Transcript Request link goes to the statewide page and JDF 4.
- **Mediation, small claims, sheriff:** nothing published beyond the statewide Find a Mediator link.

### Where a practice and a rule above don't mesh (each row quotes both; the rule above controls)
1. `-remote`: the virtual page's prior approval (and 2025-04's discretion sentence) vs. C.R.S. 13-40-113.5(1)(a), (2), 113(4)(c) in residential county court evictions.
2. `-clerk-filing`: the statewide fee-waiver e-filing bar vs. 13-40-113.5(1)(b) (for the courts).
3. `-transcripts`, `-sc-not-published`: 05-07's no copying "for dissemination" vs. 13-6-410 (read whole 2026-12-05: a record of every small claims proceeding; appeals under county court rules; a tape recording satisfies the transcript requirement for a nominal fee); both readings stated, JDF 4's small claims audio option fits, fallback of a written transcript.
4. `-returns-not-published`: the 2027 Friday closures and Columbus Day for 13-40-112(4)'s mailing (as in Baca and Pitkin); new: **Rangely's closed Mondays and Fridays**. Whether a day the Rangely location is closed while Meeker is open is a day "the court is closed" under C.R.C.P. 306(a)(2) is for the courts, so counting back for a Rangely return or trial treats them as closed (earlier deadline, safe under both readings: a Rangely return on Tuesday, July 11, 2028 is served by Thursday, June 29, not Monday, July 3); for the next-business-day mailing they are business days under 13-40-112(4) (only Saturdays, Sundays and legal holidays are excluded), so a Thursday filing at Rangely is mailed by the Friday. A Rangely return continued under 24-11-110 goes to the next day Rangely is open.
5. Sheriff rows: the open questions of the VERIFIED Pitkin/Huerfano rows.

### Judgment calls
- Returns: the Baca course (file at the counter; the summons issued there with the date, time and place the clerk sets; never a phone call; be ready to serve on the issue day). Counts with `rio-blanco-calendar.py` for both locations, December 7, 2026 through 2030 (1,013 Meeker filing days, 4 Columbus Days; closures: the 2027 Fridays, an assumed Friday before each later Saturday holiday, and an **assumed closure on each Friday after Thanksgiving**, since the 9th JD pages listed November 27, 2026; assuming it is the cautious course when counting back). No filing day lacks an open return day 7 to 14 days out at either location (Meeker 4-6 open days; Rangely 2-4). Latest open day: Meeker 7 days to serve on 926 days, 6 on 31, 5 on 7, 4 on 49; Rangely 7 on 601, 6 on 208, 5 on 11, 3 on 176 (Mondays), 2 on 17. Earliest: mostly the issue day only; no day left on the 4 Columbus Days (Meeker) and, if Rangely's closed days count, on 6 Rangely filing days (Friday/Monday before the Tuesday holidays July 4, 2028, June 19, 2029 and January 1, 2030); the row names those days to avoid. Money cases (no day published): Meeker 49 days on 916, 48 on 31, 47 on 10, 46 on 53, 45 on 3; Rangely 49 (Tue-Thu), 48 (Fri), 45 (Mon), 43-48 in holiday weeks. Every dated example recomputed in the script.
- Filing place: either location's counter in its hours; mailed money and small claims complaints to the Meeker address with the P.O. box (the only P.O. box published; open every weekday).
- No new district row for 25-03/25-04 (spent orders); cited as examples only. 93-4 (one Garfield or Rio Blanco county judge disqualified, the other appointed) is docket handling (no row), and the Judges page lists one Rio Blanco county judge.
- The returns row drops the 13-6-501(5) magistrate sentence (no magistrate listed), as Baca's did; the small claims row keeps the statewide magistrate-objection pointer.
- No row sends the landlord to the clerk with questions; contacts are for filing, paying, self-help, transcripts and reconnecting.

### Proposed targeted fix (not applied; court-rules-CO.csv untouched)
`crt-co-9jd-ao-05-07-recordings` gives no Rio Blanco address ("for a Rio Blanco County case, the transcript address the Rio Blanco County court pages give"), so nothing mismatches, but the gap can now be filled. Proposed: in `rule`, replace that clause with "for a Rio Blanco County case, RBCtyMeeker@judicial.state.co.us for a case heard in Meeker and RBCtyRangely@judicial.state.co.us for one heard in Rangely"; add to `quote` the piece "Transcript Requests for Rio Blanco County – Meeker can be emailed to RBCtyMeeker@judicial.state.co.us Transcript Request for Rio Blanco County - Rangely can be emailed to RBCtyRangely@judicial.state.co.us" (in `rio-blanco/rio-blanco-county.html`); add "Rio Blanco County page (Highlights)" to `citation`; in `notes`, replace "Rio Blanco County's pages are a later unit." with "The Rio Blanco County page's Highlights give RBCtyMeeker@ (Meeker) and RBCtyRangely@ (Rangely), each linked to its own mailto (saved rio-blanco/rio-blanco-county.html; crt-co-rio-blanco-transcripts)."

### Contacts (proposed in `rio-blanco/CONTACTS-PROPOSED.csv`, not appended)
7 rows: Rio Blanco County Court clerk (Meeker), clerk (Rangely), self_help, courthouse (Meeker), courthouse (Rangely); its Small Claims Division clerk (Meeker; Rangely in notes); the 9th JD district court's Rio Blanco clerk (Meeker). No sheriff_civil row. Rangely's collections phone (970-625-2342) isn't listed (notes only).

### Questions for the checkers
1. `-returns-not-published`: is treating Rangely's closed Mondays and Fridays as closed days when counting back (and as business days for the mailing) the right course under both readings? Are the two-location counts right (Meeker/Rangely windows, latest and earliest days to serve, the 6 Rangely no-day filing days, the money counts) and is assuming each Friday after Thanksgiving closed right?
2. Is using 2025-03/2025-04 only as examples in the returns and remote rows, with no district row, right?
3. `-clerk-filing`: is mailing complaints to the Meeker P.O. box address right, and is the Rangely pay-by-phone mismatch handled right (Meeker number in the course, both numbers stated)?
4. `-transcripts`: is citing the Garfield location page's e-filing line (the Rio Blanco pages don't say) right, and is the 13-6-410 conflict stated at the right width?
5. The proposed `crt-co-9jd-ao-05-07-recordings` fix above.

### Leads for Claude Code (not done in this unit)
- Rio Blanco County Sheriff's civil practice (no official page links it; Chrome).
- `crt-co-9jd-which-orders-govern` notes call Rio Blanco a later unit and don't list 25-03/25-04 under "Read, no row"; a notes-only fix after merge. The 9th JD queue line in `courts-CO.csv` and the Garfield clerk contact say the same.
- The collections page's Rangely phone (970-625-2342 vs. the location page's 970-675-2342): nothing for the landlord to do beyond the row's course.
- The search listed a 9th JD notice of Rio Blanco county judgeship vacancies (not fetched); the Judges page still lists Judge Edwards. If the judge changes, the remote row's Courtroom A name and the contacts' notes need a refresh.

### Rio Blanco: rounds 1-3, rule 80 reads, merge (2026-12-05)

- **Round 1** (`check-rio-blanco-2026-12-05-r1.md`): 0 serious, 2 minor, applied.
  - A Rangely afternoon return continued under 24-11-110 goes to a Tuesday or Wednesday.
  - A money-case appearance at Rangely is on a Tuesday, a Wednesday or a Thursday morning.
  - A note on order 08-03.
- **Round 1, Task B:** applied to the VERIFIED `crt-co-9jd-ao-05-07-recordings`. Its rule, quote, citation and notes now give RBCtyMeeker@ (Meeker) and RBCtyRangely@ (Rangely) from the Rio Blanco County page.
- **Round 2** (`-r2.md`): 0 serious, 1 minor, applied. A morning Rangely return continued to a Thursday is for the courts, with this course: go that Thursday and, if the case isn't heard or reset, go on the next Tuesday or Wednesday Rangely is open. It also fixed punctuation in the 05-07 notes.
- **Round 3** (`-r3.md`): 0 serious, 1 minor, applied. A Wednesday legal holiday continues the return to "the next succeeding day" under 24-11-101(2), so also be at Rangely that Thursday at the original time. Task B and the contacts were OK.
- **Rule 80 reads** (Claude Code): 24-11-101(2) read whole. It continues a holiday return or adjourned day "to the next succeeding day at the same time and place", unless that day is a Sunday. The rule's single-quoted phrase is in the row's quote, and 24-11-101 is in its citation.
- **Spot-check:** 13-40-111(1); 13-40-112(2), (4); 24-11-101(1), (2); 24-11-110; and 13-6-410. All match.
- **Merged:** 9 rows VERIFIED and 7 contacts appended. Rio Blanco County Court and its Small Claims Division are RESEARCHED, and the 9th JD's next_step is updated. Staging was removed after the merge read its final copy.
- **Lead:** the Rio Blanco County Sheriff's civil pages, through Chrome.

### Saguache: drafting (2026-12-05)
Phase 4, unit 44 (busiest first): Saguache County Court (the Saguache Combined Court, 501 4th Street, P.O. Box 197, Saguache 81149; 719-655-2522; saguacheclerk@; Monday-Friday 8-4) and its Small Claims Division, 12th JD. No district rows: the `crt-co-12jd-*` rows are VERIFIED (Alamosa unit), and Saguache's order listing (topic 60, seven pages, 63 items) is item for item the Alamosa listing (same titles, dates, file names and media ids, compared by script), so nothing new is on Saguache's own listing. No official page links the Saguache County Sheriff, so the two sheriff rows give only the statutes and the course. 8 rows in `staging/court-saguache.csv` (LF), all NEEDS_REVIEW, last checked 2026-12-05:
- court layer, Saguache County Court: 7 (`crt-co-saguache-clerk-filing`, `-returns`, `-remote`, `-self-help`, `-mediation-not-published`, `-sheriff-service-not-published`, `-sheriff-writ-not-published`);
- court layer, its Small Claims Division: 1 (`crt-co-saguache-sc-not-published`, with the transcript course).

Quotes machine-checked twice: by the builder (`~/court-corpus-build/CO/tools/build-saguache-staging.py`, adapted from Rio Blanco's; each row's pieces against that row's own files, annotations cut, quotes and dashes folded, NFKC, line-break hyphens joined): 161 pieces, 0 missing, none matched only without spaces; and by an independent script (`tools/saguache-qcheck.py`, `python3 -I`, paths as arguments, its own regex HTML stripping) against the union of the unit's files: 161/161, and 67 single-quoted passages in `rule` fields all in their row's quote. Planted negatives: 40 in the builder (`--negative-test`: near misses on every row, e.g. 510 4th Street, P.O. Box 179, a transposed phone, 5:00 p.m. location hours, 4:00 p.m. payment hours, Thursday or 10:00 a.m. returns, Judge Schuenemann for Alamosa, a transposed Courtroom Z code, New Year's Day "(observed)", five days in 13-40-111, Sundays-only in 13-40-112(4), "Indigenous Peoples Day", a Saturday exception in 24-11-101(2), a same-day 2016-06 contact, a transposed Schuenemann code, a Courtroom B, a transposed coordinator phone, "Saguache County Attorneys", $25 audio, a fee-free tape in 13-6-410, district court appeals in 13-6-410, the plaintiff's property in 13-6-411.5(2), ten days in Rule 504(a), "Christmas Eve" for December 24, 2027, an "Audio Request Form", and the two annotation-only pieces, each confirmed present in the raw file first) and 31 in the independent script (`tools/saguache-qcheck-negatives.txt`): all caught. The builder also checks ids (new, known, `crt-co-saguache-` prefix), the two unit courts, and that each notes field ends with "Drafted 2026-12-05; no independent check yet." once; the rows script asserts no Rio Grande, Bent or Las Animas court fact survives in a rule field. `check-court-research.py CO` passes (151 courts, 851 rule rows with the staging file); `check-court-contacts.py CO` passes on a scratch copy with the 5 proposed contacts appended (328 rows). Tools (all new, no existing tool changed): `fetch-saguache.sh`, `build-saguache-staging.py`, `saguache-rows.py`, `saguache-calendar.py` (run with `A` and `B`; output in `saguache/calc/`), `saguache-qcheck.py`. Rule text and pieces are read at build time from VERIFIED rows and changed only by asserted one-time replacements: the clerk, remote, self-help, mediation, both sheriff and small claims rows from Rio Grande's (same district, same page templates and collections page); the returns row from `crt-co-bent-returns` (the latest single-weekday docket row, with the 2027 Friday mailing both ways, the 24-11-110 continuance and the partial-day course).

### Saved (`~/court-corpus-build/CO/courts/saguache/`, URL, UTC time and SHA-256 in `SOURCES.txt`)
- 23 requests through `tools/fetch-saguache.sh`, one at a time, 5 s apart, 2026-12-05 23:29-23:32 UTC, all to www.coloradojudicial.gov; every one 200, no bot page, block, CAPTCHA or redirect (no `FAILURES.txt`). Text in `txt/`.
- `saguache-county.html` (topic 60), `location-saguache.html`, `judges-staff.html`, `virtual-courtrooms.html` (and `webex-links-saguache.html`, the county page's "Saguache County WebEx Links", byte-identical), `cases-interest.html` (one criminal case), `cjo-list-p0.html` to `-p6.html`, `advisements-local-procedure.html` and `faq.html` ("under construction"), `court-business-resources.html`, `self-help.html`, `bond-hearing-schedule.html` (criminal), `collections-d12.html` (byte-identical to Rio Grande's), `holidays.html` (byte-identical to Rio Blanco's), `transcript-policy.pdf` (byte-identical to Alamosa's), `jdf4-2025-09.pdf` (the county page's Transcript Request Form link; R: April 24, 2024; text identical to the 2024-09 JDF4.pdf), `transcript-request.html`.
- Read from other units' copies: the 12th JD orders 2003-06, 2011-04, 2016-06, 2017-01, 2017-02, 2005-06, 2021-01 (`alamosa/txt/`, same media links on Saguache's listing); the Alamosa eviction clinic slides; the statewide E-Filing for Non-Attorneys page (`eagle/txt/`).
- Not fetched: the Live Captioning PDF, survey, probation, jury, ADA, Find a Mediator, interpreter and records pages, the Webex join links, the San Luis Valley attorney list, the Alamosa self-help page (read in the Alamosa unit). No site search was run (not a linked page). No sheriff or county site: no official page fetched links one; no domain guessed, no web search.

### Findings
- **Returns:** county page Highlights: "Saguache County Court Civil Return Dates are set on Fridays at 10:30 a.m." No eviction page, notice or local procedure (both pages "under construction").
- **Judges and staff:** County Court Judges Craig Schuenemann (Saguache; virtual room "Saguache Combined Court", 2591 360 1018) and Jason Kelly (all six counties; Courtroom Z advisements, 2598 753 7910); Magistrate heading empty; Clerk of Court Brandie Taylor; coordinator listed as Caitlin Mizell (self-help page: Lisa Mizell; same email and phone, as in Alamosa and Rio Grande).
- **Hours and closures:** location and county pages 8-4; orders 8-12 and 1-4; Collections & Payments D12 gives Saguache in-person payments 8-5 (the course uses the orders' hours). Closed December 24 and 25, 2026 (Thursday December 24 isn't a legal holiday). The P.O. box is published (Rio Grande has none).
- **Transcripts:** the county page links the district's Transcript Policy and JDF 4; covered by `crt-co-12jd-transcripts-recordings`; the small claims row carries the 13-6-410 course (no separate Saguache transcripts row: nothing Saguache-specific beyond the links).
- **Mediation, small claims, sheriff:** nothing published beyond the statewide Find a Mediator link.

### Where a practice and a rule above don't mesh (each row quotes both; the rule above controls)
1. `-remote`: the virtual page's prior approval vs. C.R.S. 13-40-113.5(1)(a), (2), 113(4)(c) in residential county court evictions.
2. `-clerk-filing`: the statewide fee-waiver e-filing bar vs. 13-40-113.5(1)(b) (for the courts).
3. `-returns`: 2016-06's "contact the Court Clerk's Office ... to reschedule" vs. 24-11-110's automatic continuance; the statute controls, and the course uses 2016-06's window route on the day the landlord is at the courthouse anyway, never a phone call. The 2027 Friday closures and Columbus Day for 13-40-112(4)'s mailing, both ways (from the VERIFIED Bent row). New: a **Friday** legal holiday sends a return under 24-11-101(2) to "the next succeeding day", a Saturday, which 24-11-110 continues to the next full business day; both routes land on the Monday (Tuesday if that Monday is a holiday).
4. `-sc-not-published`: 13-6-410 (read whole) vs. 2005-06 and the Transcript Ordering Policy: they mesh (2005-06 excepts small claims appeals; JDF 4 offers $35 audio "For Small Claims Appeals only"); whether $35 is the "nominal fee" is for the courts; written transcript kept as a fallback.

### Judgment calls
- Returns: the course has the landlord file at the counter and take the return date the clerk puts on the summons at filing (never one given by phone), expect a Friday at 10:30 a.m., and file on a Friday (7 days to serve with the later Friday) or a Monday (4) when possible. Counts with `saguache-calendar.py` for every filing day December 7, 2026 through 2030: model A (published closures: December 24, 2026; the 2027 Fridays; an assumed Friday before each later Saturday holiday, only November 10, 2028) and model B (A plus an **assumed closure each Friday after Thanksgiving**, not published for the 12th JD; cautious both for counting back and for choosing a filing day). B: 1,012 filing days, 4 Columbus Days; no open Friday 7 to 14 days out on 40 (A: 25), all listed in the rule; latest Friday: Fri 7 (187), Mon 4 (170), Tue 3 (191), Wed 2 (191), Thu 1 (192), fewer in holiday weeks, 0 (issue day only) on 7 Friday, 4 Wednesday and 4 Thursday filings; no filing day's open Friday leaves no service day. Money: every filing day has a workable Friday; Fri 49, Mon 46, Tue 45, Wed 44, Thu 43 usual, down to 29-35 when two closed Fridays fall together. Columbus Day (a Monday) never falls 7 or 14 days before a Friday, so it changes only the mailing after a Friday filing. Dated examples (January 8, June 25, December 3, 2027 returns; the January 8, 2027 money appearance served by December 23, 2026; continuances December 24, 2027 to December 27 and December 31, 2027 to January 3, 2028; the small claims January 10, 2028 trial served by December 23, 2027) recomputed in the script.
- The returns row drops Bent's district-court and magistrate facts and adds Courtroom Z and 13-6-501(5) (no magistrate listed for Saguache).
- Filing place: the counter in Saguache; mailed money and small claims complaints to 501 4th Street, P.O. Box 197 (the address the collections page gives for mail).
- No row sends the landlord to the clerk with questions; contacts are for filing, paying, self-help and reconnecting.

### Contacts (proposed in `saguache/CONTACTS-PROPOSED.csv`, not appended)
5 rows: Saguache County Court clerk, self_help, courthouse; its Small Claims Division clerk; the 12th JD district court's Saguache Combined Court courthouse. No sheriff_civil row.

### Questions for the checkers
1. `-returns`: are the Friday counts right (models A and B; the 40 no-Friday filing days; the 0-day Friday filings; the money counts), and is assuming each Friday after Thanksgiving closed the right cautious course when the 12th JD publishes no such closure?
2. `-returns`: is the Friday-holiday continuance right (24-11-101(2) to Saturday, then 24-11-110 to Monday; both readings land on the Monday), and is using 2016-06's window route (not the phone) the right way to fit the order under the statute?
3. `-returns`: is "file on a Friday, or else a Monday" the right course, given a Friday summons may be set for the next Friday (issue day only)?
4. `-clerk-filing`: is mailing complaints to the P.O. box address right, and are the three hour sets (8-4 pages, 8-12/1-4 orders, 8-5 payments) handled right?
5. `-sc-not-published`: is folding the transcript course into the small claims row (no separate Saguache transcripts row) right, and is the 13-6-410 meshing stated at the right width?

### Leads for Claude Code (not done in this unit)
- Saguache County Sheriff's civil practice (no official page links it; Chrome).
- `crt-co-12jd-which-orders-govern` and the 12th JD queue line in `courts-CO.csv`, and the Alamosa clerk and Rio Grande district courthouse contacts, still call Saguache a later unit; notes-only fixes after merge.
- `crt-co-12jd-transcripts-recordings` notes say the county page's JDF 4 wasn't fetched; it is now (`saguache/jdf4-2025-09.pdf`, R: April 24, 2024); a notes-only fix after merge.
- Whether the 12th JD closes the Friday after Thanksgiving (the counts assume it may).

### Saguache: rounds 1-3, rule 80 reads, merge (2026-12-05)

- **Round 1** (`check-saguache-2026-12-05-r1.md`): 0 serious, 2 minor, 7 edits applied.
  - Filing advice leads with Monday "in most weeks": a Monday leaves 4 days to serve, while a Friday leaves 7 or only the day of issue.
  - Mail by the first weekday after a legal holiday, even if the court is closed then (the Wednesday before Thanksgiving).
  - A Columbus Day example that can't happen on a Friday docket was dropped.
  - Small claims: the transcript step applies only on the landlord's appeal (C.R.C.P. 411(a) added), and the Thanksgiving Friday is in the closures counted back.
- **Round 2** (`-r2.md`): 0 serious, 1 minor, applied. On a tenant's appeal, C.R.C.P. 411(b) lets either party designate parts of the record, and the other side has 14 days to object.
- **Round 3** (`-r3.md`): 0 serious, 1 minor, applied.
  - The appellant deposits only the estimated record fee.
  - Rule 411 doesn't say who pays for a part the landlord designates, and the JDF 4 signer certifies they will pay the full cost, so the landlord should be ready to pay.
  - Designate at once, and object within 14 days of the clerk's notice.
- **Rule 80 reads** (Claude Code):
  - C.R.C.P. 411(a), (b) read whole from the saved text: the deposit of an estimated fee in advance; the record includes the parts the parties designate; the clerk prepares the transcription within 42 days; written notice to the opposing parties, who then have 14 days to object.
  - JDF 4's "By signing below I certify that I, or my firm/agency, will pay the full cost of the transcript."
- **Spot-check:** 13-40-111(1); 13-40-112(2), (4); 24-11-101(1), (2); 24-11-110; and 13-6-410. All match.
- **Merged:** 8 rows VERIFIED and 5 contacts appended. Saguache County Court and its Small Claims Division are RESEARCHED, and the 12th JD's next_step is updated. Staging was removed after the merge read its final copy.
- **Leads:**
  - the Saguache County Sheriff's civil pages, through Chrome;
  - whether the 12th JD closes the Friday after Thanksgiving.
