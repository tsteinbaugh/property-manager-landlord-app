# Independent check, round 3 (last): Delta County Court, Small Claims Division, 7th JD (two orders)

Staging file: `legal-tracker/research/staging/court-delta.csv` (12 rows, all NEEDS_REVIEW, with rounds 1 and 2 applied). I checked it on 2026-12-05 from disk only. I fetched nothing and edited nothing but this report. I didn't draft the rows or run rounds 1-2. I read every row in full, including `quote`, `citation` and `notes`.

**Counts: 12 checked. OK 8, MINOR 4, SERIOUS 0** (10 edits in staging; 2 contact edits to apply by hand).

No SERIOUS findings. All of round 2's 16 staging edits are in place (machine-checked: each "with" text is in its row). Round 1's 16 are in place too, apart from three that round 2 later rewrote, as intended. The four MINOR findings:
- **crt-co-7jd-ao-2003-02-weapons:** the rule says the attachment lists "firearms". It doesn't. The attachment lists bullets, pen guns, toy guns and so on, and paragraphs 1-2 of the order are what ban firearms. Round 2's note says the commissioners' "chambers and offices" are in the complex. The page names only "the Board of County Commissioners" among the government offices "within the building complex"; where its chambers are isn't published. Round 2's (1)(b) and (4)(b) addition itself holds, and so does 29-1-102(12). See below.
- **crt-co-7jd-ao-2000-03-media-coverage:** the `rule` carries a research note ("which this row doesn't state (it wasn't read)"). The notes don't record round 2's edit.
- **crt-co-delta-sheriff-eviction-papers:** round 2's new course says "13-40-112(2) provides for an alias summons". 112(2) only requires a copy of an alias summons to be mailed if one issues. (It's 13-40-115(1) that lets the court issue alias summonses, and that is in the posting-only case.) The re-service step also leaves out that mailing. The rest of round 2's course holds.
- **crt-co-delta-sheriff-writ-fee:** round 2's 30-1-104(1.5) wording is right, but two points remain:
  - The `rule` keeps the process words "no source read shows". It also still calls the deputy-only line a fit with no condition, though (1.5) can require a county to contract out the *serving* of writs.
  - The notes still say "no private contracting for execution". That is the reading round 1 corrected in `rule`: the subsection only "shall not be deemed to authorize" it.

What I did:
- **Quotes.** I wrote and ran my own script (`-I`, paths as arguments). Each quote is split on `[...]`, NFKC folded, curly quotes and dashes folded, whitespace collapsed, and also tried with hyphens joined at line breaks.
  - Sources: every file in `courts/delta/txt/` and `courts/delta/ocr/*.txt`, `chrome-sheriff-2026-12-05.txt`, every file in `courts/montrose/txt/`, and every `rules/lexis/*.txt` cut at its first "Annotations"/"ANNOTATION" line. Statutes: C.R.S. 2026 titles 13, 18, 24, 29, 30 and 38, with page headers removed and every ANNOTATION block cut to the next section heading.
  - **All 165 pieces are found in page, order, sheet, rule or statute text, none only in an annotation.** The script reports each piece's source, and each piece comes from the source its citation names. For example, round 2's (1)(b), (4)(b) pieces come from title 18, "Governing body" from title 29, 30-1-104(1.5) from title 30, and the status-line sentence from the Chrome transcript.
  - Planted negatives, 12 pieces, all caught:
    - Annotation-only pieces: "Landlord properly can take possession" (13-40-112's annotation) and "Acknowledgment of receipt of notice is" (13-40-108's annotation). The script finds both in the raw title 13 file, so the cut is what catches them.
    - Near misses on round 2's text: "chambers, galleries, or offices of a local government's governing body"; (4)(b) "permits ... at a place described in subsection (1)(c)"; "shall make all reasonable efforts to bring the request" (the order has no "bring"); "such county may contract"; "awarded to the highest bidder"; the status line with 970-874-2000; "a copy of the alias summons ... by certified mail"; "other elected body" in 29-1-102(12); county offices "within the courthouse"; and the writ "served by a Sheriff's Deputy or a disinterested party".
  - Two positive controls (C.R.C.P. 507 and 511(b) sentences) were found, as they should be.
  - Every "old" text in this report occurs exactly once in its row and field (checked on a scratch copy). No edit here changes a `quote`.
- **Higher law read today** (official 2026 text, annotations cut):
  - C.R.S. 18-12-105.3 (whole), 18-12-214(3.5) and (4), 29-1-102(12) and (13).
  - C.R.S. 13-40-108, 13-40-110(1), 13-40-111(1), 13-40-112, 13-40-113.5, 13-40-115(1)-(3) and 13-40-122(1).
  - C.R.S. 30-1-104(1)(a.5)-(j), (m), (bb)-(gg), (1.5) and (2); the other title 30 pieces in place.
  - C.R.C.P. 304 (rule text, whole).
  - 7th JD orders 2000-03 and 2003-02 (text layer, whole); 2008-06 and 2026-03 dates; the Chrome transcript (whole); the Delta County page's building-complex sentence.
- **Round 2's points, read myself:**
  - **18-12-105.3(1)(b) and (4)(b).** (1)(b) bars firearms "on the property or within any building in which" a local government's governing body has its chambers or galleries, or meets, or "The official office of any elected member ... or of the chief executive officer" is, "Unless permitted by a local government, as described in subsection (4)(b)". (4)(b) lets a local government permit carrying there by "ordinance, regulation, or other law". (6)(a) adopts 29-1-102's "Governing body", and (6)(b) includes counties. The row states it no wider than that. It names chambers and members' offices but not galleries, meetings or the chief executive officer, which is narrower but harmless. The course (leave the firearm at home or securely stored in the vehicle, (5)) is safe under every reading. Only the note and the attachment wording need fixing.
  - **The eviction-papers course.** The checks are right and doable:
    - the sheriff's status line (the Eviction Process page's own number);
    - checking the court's file, then getting a copy from the sheriff and filing it;
    - the 7-day test (112(3));
    - re-serving after a late or non-found return;
    - posting only after a qualified server's diligent effort, never for a victim-survivor (112(1)-(2));
    - personal service when money is sought (115(1)-(2); crt-co-posting-possession-only, which matches the VERIFIED crt-co-montrose-sheriff-eviction-service).

    Only the alias-summons citation and the mailing step need fixing (below).
  - **30-1-104(1.5).** "such county shall contract with a private provider pursuant to a competitive bidding system ... awarded to the lowest bidder", and the subsection "shall not be deemed to authorize" private contracting for execution. Round 2's `rule` wording is right. The leftovers are below.
- **Pointer ids.** I machine-checked all 79 `crt-`, `co-` and `edu-` ids in `rule`, `notes`, `citation`, `quote` and `lease_row`:
  - Every id outside the staging file exists and is VERIFIED. The only non-hit is the word "co-tenant".
  - I read the content of crt-co-posting-possession-only, crt-co-summons-service, crt-co-notice-service-methods, crt-co-montrose-sheriff-eviction-service, crt-co-montrose-self-help, crt-co-7jd-efiling-paper-fax, crt-co-7jd-ao-2023-04-return-remote, crt-co-7jd-transcripts-recordings, co-rule-511-b-small-claims-magistrate, crt-co-small-claims-service and co-cjd-06-03-interpreters-parties. Each says what the Delta rows say it does.
  - The sheriff fee measures match the VERIFIED Logan, Otero and Montrose rows.
- **Fresh read of every row.**
  - Clerk filing, returns, remote, self-help, mediation, service fees, collection fees and small claims are right as they stand. I re-checked:
    - 13-40-110(1)(a)(I)-(III) and (d), 113.5(1)(a), (b), (e), (2) and 111(1) against the rows;
    - the (x), (y) and (z) thresholds, and (g) against the $25 garnishment;
    - the (h.5)(I)/(II) sizing and the 106(1) refund conflict;
    - 105.5's "same time and place";
    - 2026-03's Division A to F and 2008-06's July 15, 2026 date.
  - Conflicts are quoted on both sides and sized no wider than the texts, with the statute controlling. The conditional ones (per-day mileage, the cancellation fee, the certificate of mailing, the bill of sale) are stated as conditional.
  - No row sends the landlord to the clerk for an answer or tells them to research the court.
  - Each course is doable and safe under every reading the row admits, once the eviction-papers edit is applied.
- **Contacts** (the 7 Delta rows in `court-contacts-CO.csv`). Round 1's two hand edits are in. Two further points, listed at the end.

---

## FINDINGS

### crt-co-7jd-ao-2003-02-weapons: MINOR (the attachment doesn't list firearms; round 2's note overstates "chambers")

Attachment 1 (text layer, matching the page images rounds 1 and 2 compared) lists items from "Alarms (audio)" to "Water guns", including "Bullets", "Pen Guns", "Toy guns", "Weapon, facsimiles", knives, "Mace" and "Stun guns". It doesn't list firearms; the order's paragraphs 1 and 2 ban those. The Delta County page says: "Delta County government offices include the Board of County Commissioners, Clerk and Recorder, Treasurer and Assessor within the building complex." It doesn't mention the board's chambers. The `rule` text is careful here ("which the page places 'within the building complex'" refers to the board). The round 2 note isn't.

Replace:
> Its attachment lists prohibited items, from firearms, knives, mace and stun guns to tools, scissors, alcohol and toy guns,
with:
> Its attachment lists prohibited items, from knives, bullets, mace and stun guns to tools, scissors, alcohol and toy guns,

In `notes`, replace:
> (the county commissioners' chambers and offices are in the building complex;
with:
> (the page places the Board of County Commissioners among the county government offices 'within the building complex'; where the board's chambers are isn't published;

In `notes`, replace:
> 29-1-102(12) read 2026-12-05 in the official 2026 text.
with:
> 29-1-102(12) read 2026-12-05 in the official 2026 text. Round 3 (check-delta-2026-12-05-r3.md): the attachment's list doesn't name firearms (paragraphs 1-2 of the order ban them); the round 2 note no longer says the board's chambers are in the complex.

### crt-co-7jd-ao-2000-03-media-coverage: MINOR (research note in `rule`; round 2 note missing)

Paragraphs A, B and C match the order, and round 2's "makes all reasonable efforts to bring" holds (the order's missing verb is noted). But the `rule` says "which this row doesn't state (it wasn't read)", which is a research note. The notes already say Rule 3 wasn't read. Round 2's edit to this row isn't recorded in its notes.

Replace:
> The judicial officer decides under Rule 3, which this row doesn't state (it wasn't read).
with:
> The judicial officer decides the request under Rule 3.

In `notes`, replace:
> Drafted 2026-12-04; no independent check yet.
with:
> Drafted 2026-12-04; no independent check yet. Round 2 (check-delta-2026-12-05-r2.md) applied 2026-12-05 by Claude Code: paragraph C's 'all reasonable efforts'. Round 3 (check-delta-2026-12-05-r3.md): the note that Rule 3 wasn't read moved out of `rule` (it is stated above in these notes).

### crt-co-delta-sheriff-eviction-papers: MINOR (alias summons attributed to 112(2); mailing on re-service left out)

Round 2's course holds: the status call, the court's file, the 7-day check, re-service, posting only after diligent effort and never for a victim-survivor, and personal service when money is sought (13-40-115(1)-(2)). But "13-40-112(2) provides for an alias summons" overstates 112(2). It says only that "in the event that an alias summons is issued", the plaintiff mails "a copy of the alias summons, and a copy of the complaint to the defendant at the premises by postage prepaid, first-class mail". (It's 13-40-115(1) that lets the court "issue alias and pluries summonses", in the posting-only case.) A new appearance date also means a new 7-to-14-day window from issue (13-40-111(1)) and service at least 7 days before it (112(3)). The course doesn't say to mail the alias summons, which 112(2) requires. Mailing it is cautious and doable whatever the method of re-service.

Replace:
> the tenant has to be served again for a later appearance date (13-40-112(2) provides for an alias summons),
with:
> the tenant has to be served again, on an alias summons with a later appearance date, at least 7 days before that date, and you mail a copy of the alias summons and the complaint first-class to the tenant at the premises (13-40-111(1), 13-40-112(2)-(3)),

In `notes`, replace:
> covers a late or non-found return, and asks for personal service when money is sought.
with:
> covers a late or non-found return, and asks for personal service when money is sought. Round 3 (check-delta-2026-12-05-r3.md): the re-service step no longer says 112(2) provides for an alias summons (112(2) requires a copy of an alias summons to be mailed if one issues; 13-40-115(1) lets the court issue alias summonses after posting), and it adds that mailing; 13-40-115 read 2026-12-05 in the official 2026 text, annotations cut.

### crt-co-delta-sheriff-writ-fee: MINOR (process words in `rule`; deputy-only "fits" stated without (1.5)'s condition; notes still say "no private contracting")

The timing, (gg), the cancellation condition and the victim-survivor step match 13-40-115(3), 13-40-122(1)(a)-(c) and 30-1-104(1)(gg), (2), read today.

(1.5) says a county "shall contract with a private provider" for *serving* writs where a private provider "may" do it at lower cost, and it doesn't authorize private contracting for execution. So the page's "this can only be served by a Sheriff's Deputy" fits 13-40-122(1)(c) for executing the writ. For serving it, it fits unless a private provider would cost the county less, and that isn't published. The county, not the landlord, acts on that, so the course is unaffected.

"no source read shows" is a research phrase in `rule`. The notes' "no private contracting for execution" is the stronger reading round 1 corrected in `rule`.

Replace:
> no source read shows such a contract in Delta), so the page's deputy-only line fits the statute.
with:
> whether that is so in Delta, or Delta has such a contract, isn't published), so the page's deputy-only line fits the statute for executing the writ, and for serving it unless a private provider would cost the county less, which is the county's duty, not the landlord's.

In `notes`, replace:
> 30-1-104(1.5) read whole in round 1 (a private provider for serving writs where that costs the county less; no private contracting for execution).
with:
> 30-1-104(1.5) read whole in round 1 (a county must contract with a private provider for serving writs where that costs the county less; the subsection doesn't authorize private contracting for execution).

In `notes`, replace:
> 30-1-104(1.5) worded as a duty to contract where cheaper, not a limit.
with:
> 30-1-104(1.5) worded as a duty to contract where cheaper, not a limit. Round 3 (check-delta-2026-12-05-r3.md): the deputy-only fit stated for execution, and for serving only unless a private provider would cost the county less; process words out of `rule`; the (1.5) note matches the statute's 'shall not be deemed to authorize'.

### crt-co-delta-clerk-filing: OK

The address, Room 338, the 3rd floor (sheriff's page), hours, phones, fax, email, clerk, payments and statewide e-filing lines match the saved pages. 13-40-113.5(1)(b) and (e) are stated rightly. 97-2's "only means" is a difference, not a conflict, as the VERIFIED crt-co-7jd-efiling-paper-fax reconciles it. The course is safe under every reading of the email line.

### crt-co-delta-returns-not-published: OK

The search result, the Division A judge and the empty Magistrate heading match. So do 2023-04, 2008-06 (amended and effective July 15, 2026), 2005-04 and 2026-03 (Division A to F), and 13-40-111(1) and C.R.C.P. 312(a) with its 304(e) exception. The course follows the court's papers.

### crt-co-delta-remote: OK

The page lines and the Division A code match. 13-40-113.5(1)(a), with the 48-hour discretion, matches, and so do (2) and 113(4)(c). The conflict is limited to residential county court evictions and matches crt-co-montrose-remote. Relying only on Courtroom A is right.

### crt-co-delta-self-help: OK

The coordinator, facilitator, links, interpreter sentence, forms line and Pro Bono lines match. The course matches the VERIFIED Montrose row.

### crt-co-delta-mediation-not-published: OK

13-40-110(1)(a)(I)-(III) and (d), read whole today, are stated rightly. (b) and (c) are left to the statewide rows, and no 7th JD order is on mediation. The course (written inquiry; ODR unless an affidavit ground truthfully applies) is sound.

### crt-co-delta-sheriff-service-fees: OK

Every fee and ZIP line matches the Fees and Civil Process pages and the request form. The following are right:
- both readings of "regardless of how many attempts are actually made";
- the (h.5)(I)/(II) sizing;
- the 106(1) refund conflict;
- 105.5's "same time and place";
- the notary point left to the courts.

### crt-co-delta-sheriff-collection-fees: OK

The fee lines match the Fees and Civil Process pages. The measures against (a.5), (f), (g), (j), (r), (s), (t), (x), (y), (z), (ee) and (ff) are right, and so are the thresholds (7% of $1,428.58; 1% and 1.5% of $10,000). The certificate of mailing (no paragraph names it; (m) and (dd) are certificates of levy) and the bill of sale are rightly left conditional.

### crt-co-delta-sc-not-published: OK

The search result, email line, 2005-04 line and sheriff's county-only line match. C.R.C.P. 507, 511(b) (read as "at least seven days", as the VERIFIED co-rule-511-b-small-claims-magistrate reads it) and 515(a) are right, and so is C.R.S. 13-6-410. The course checks venue first (lesson 6).

---

## Contact edits (`court-contacts-CO.csv`; apply by hand)

- **"7th Judicial District, District Court", `clerk` (Delta County Combined Court, Clerk's Office), `how_to_file`.** It offers email filing without the caution the Delta County Court row gives. The page doesn't say whether email covers a new case or a filing that needs a fee, and a district civil money case starts with a fee.
  Replace:
  > or by email for cases that can't be e-filed by non-attorneys (Delta County page); attorneys must e-file
  with:
  > or by email for cases that can't be e-filed by non-attorneys (Delta County page; it doesn't say whether that covers a new case or a filing that needs a fee, so bring new cases and fees to the counter); attorneys must e-file
- **Delta County Court, `sheriff_civil`, `how_to_file`.** The Fees page says "All requests for service must include the number of days you wish us to attempt service along with the required fee. If no number is specified, we will attempt three (3) times". It doesn't speak only of asking for fewer.
  Replace:
  > (three attempts, once a day, unless you ask for fewer)
  with:
  > (three attempts, once a day, unless the request names another number of days)

---

## Spot-check: five high-stakes rules

1. **Eviction summons service and re-service** (crt-co-delta-sheriff-eviction-papers): C.R.S. 13-40-111(1), 13-40-112(1)-(3), 13-40-115(1)-(2); C.R.C.P. 304(b)(2), (c), (d)(1). Read: personal service only for a victim-survivor; posting only after a qualified server's diligent effort; the first-class mailing (including an alias summons); 7 days before the appearance; possession only after posting.
2. **Remote appearance in a residential county court eviction** (crt-co-delta-remote): C.R.S. 13-40-113.5(1)(a), (2), 13-40-113(4)(c); 7th JD AO 2023-04 (media/12017). Read: the parties' choice at "any return", the 48-hour discretion, and no default after a technology failure.
3. **Writ of restitution timing and the sheriff's writ fee** (crt-co-delta-sheriff-writ-fee): C.R.S. 13-40-122(1)(a), (a.5), (b), (c), 13-40-115(3); 30-1-104(1)(gg), (1.5), (2), 30-1-106(1). Read: 48 hours to issue; 10 days, or 30 with the exceptions, to execute; 49 days to expire; (gg)'s $200, two-hour exception and detailed accounting.
4. **Mandatory mediation before filing** (crt-co-delta-mediation-not-published): C.R.S. 13-40-110(1)(a)(I)-(III), (b), (c), (d). Read: the three affidavit grounds, the small-landlord and 501(c)(3) grounds, and dismissal without prejudice.
5. **Firearms at the Delta courthouse** (crt-co-7jd-ao-2003-02-weapons): C.R.S. 18-12-105.3(1)(b)-(c), (2)(e), (3), (4)(b), (5), (6); 29-1-102(12); 18-12-214(3.5)(b); 7th JD AO 2003-02 recital A and paragraphs 1-3 (media/13638, page images). Read: "A courthouse" against "portion of a building"; the local-government carve-out; vehicle storage; the permit holder in the parking area.
