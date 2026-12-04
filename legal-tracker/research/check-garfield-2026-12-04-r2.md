# Independent check, round 2: Garfield County Court, Small Claims Division, 9th JD, Garfield County Sheriff

Staging file: `legal-tracker/research/staging/court-garfield.csv` (18 rows, all NEEDS_REVIEW). I checked it on 2026-12-04 from disk only, with no fetches, and did not edit the CSV.

**Counts: 18 checked. OK 8, MINOR 10, SERIOUS 0.**

MINOR: `crt-co-9jd-ao-10-03-district-efiling`, `crt-co-9jd-ao-16-01-closures`, `crt-co-garfield-ao-23-06-location`, `crt-co-garfield-remote`, `crt-co-garfield-sheriff-civil-service`, `crt-co-garfield-sheriff-eviction-service`, `crt-co-garfield-sheriff-writ-timing`, `crt-co-garfield-sheriff-writ-fee`, `crt-co-garfield-sheriff-eviction-day`, `crt-co-garfield-sheriff-property-pets`.

What I did:
- **Round 1's fixes.** All 17 edits to `rule` logged under "Garfield rows: round 1" in `decision-log-CO.md` are in the rows word for word. I read each against its source. They are accurate, add no new error and drop no exception: the closely held entity pointer (10-03); "for example" (16-01); evictions "appear to be included" as "C" cases, with a cautious course that works either way (23-06); 113(4)(c) after an answer (remote); the narrowed (h.5)(I)/(II) reading and the certified fee bill (civil service); mailing tied to posting, the two separate days and 108(2)'s steps (eviction service); the direction of the ten-day mismatch (writ timing); the deposit's unused balance (writ fee); and the curb and lien course shared by the eviction-day and property rows.
- **Round 1 edits that weren't applied.** Round 1 also asked for six edits to `quote` or `citation`, and none of them is in the file:
  - remote: the "After an answer is provided" piece;
  - civil service: the "billed ... per mile, round trip" piece;
  - writ fee: 30-1-106(1) in `citation`, and its quote piece;
  - property and pets: the widened 38-20-116(1) and (2) pieces.

  So four rules now state something their quote doesn't carry. Those fixes are given again below.
- **Notes.** Every row's notes still end "Drafted 2026-12-04; no independent check yet." In the VERIFIED Mesa and Fremont rows, each row changed in a round also records that round ("Round 1 (check-...-r1.md) applied ... by Claude Code ..."). The 10 rows round 1 changed have no such record. I give that fix in each of those rows. The unchanged rows match the precedent and need nothing.
- **Quotes.** I split each quote on `[...]`, applied NFKC, folded curly quotes and dashes, and collapsed whitespace. I then searched each piece in `courts/garfield/txt/`, `douglas/txt/e-filing-non-attorneys.txt`, `jefferson/txt/fed-packet.txt`, `rules/lexis/` and C.R.S. 2026 titles 13, 30 and 38. All pieces were found verbatim, none only without spaces. Three 23-06 pieces match only the fresh OCR (`media-16194.ocr.txt`): "All civil cases with the civil designation", "Effective January 1, 2024, County Court civil "C" cases shall only be accepted" and "Order and shall be filed in either Court". I compared both page images (page 1 rendered from the PDF, page 2 at `ocr/media-16194/p-2.png`), and the OCR is exact for those sentences and the ZIP lists. Every new quote piece proposed below was machine-checked the same way (0 missing).
- **Sources read in full:**
  - the sheriff's pages: the Civil page, the Civil Process Fees page, the Evictions page, the Civil Process Information Sheet and the Eviction Acknowledgment Form;
  - the court's pages: both location pages, Virtual Courtrooms (room list), Judges and Staff (names checked), and the three search pages;
  - orders 10-03, 16-01, 23-02 (pages 1-3), 05-07 (with Attachment A's head) and 23-06 (both pages, against the images).
- **Higher law read** (official C.R.S. 2026):
  - 30-1-104(1)(a.5), (b.5), (c.5), (g), (h), (h.5), (gg), (1.5), (2); 30-1-105.5; 30-1-106 to 30-1-111; 30-1-116;
  - 13-6-410; 13-40-108; 111; 112; 113(1)-(4); 113.5; 115; 116; 117; 118; 122;
  - 38-20-116(1)-(2);
  - C.R.C.P. 411(b) (Lexis page).
- **Related ids.** Every `crt-`, `co-` and `edu-` id in `rule` and `notes` exists in `court-rules-CO.csv`, the staging file or `lease-clauses.csv`.
- **Conflicts sized.** Each is sized right, with both texts quoted and the higher rule controlling:
  - pets against 13-40-122(2.5);
  - remote against 113.5(1)(a), (2), limited to residential county court evictions;
  - 05-07 against 13-6-410, small claims appeals only;
  - writ timing: the tenant's time isn't cut;
  - the ZIP-code mileage under (I) and (II).

  The differences are rightly not called conflicts: 23-06 (location, not venue), 10-03 (113.5(1)(b) reaches only county court), the eviction-day form, and "abandoned" against 38-20-116. The clerk-only points (wrong-location filings, unlisted ZIP codes, who hears what, the deposit after a cancellation) are left to "the court's papers in your case" or stated as not published.
- **Process words in `rule`.** None found.
- **Points I left alone.**
  - 30-1-105.5 speaks of papers "on the same person" or "at the same time and place in the same action", while the sheriff's $10 is per "Additional Paper to Same Address". The sheriff's figure is never above what 105.5 allows, so "follows" is acceptable.
  - The closely held entity pointer that round 1 added to 10-03 isn't in `crt-co-garfield-clerk-filing`. In a county court eviction the amount is usually under the $15,000 limit, and `crt-co-garfield-self-help` already carries the pointer, so I didn't flag it.

---

## FINDINGS

### crt-co-9jd-which-orders-govern: OK

The listing, the order titles and summaries, the addresses and "No results found." all match. The process wording ("Read, no row") was accepted in round 1, consistent with the VERIFIED 11th and 21st JD rows.

### crt-co-9jd-ao-05-07-recordings: OK

These match the text: the order ("Amended February 2016", "Dated: February 4, 2016", "implements Chief Justice Directive 05-03", the reporter's district court assignments, "will not copy", JDF 4 R7/15, the FTR machines) and both location pages' transcript paragraph. C.R.C.P. 411(b) ("within 42 days after the filing of the notice of appeal", after "the deposit of the estimated record fee") is stated correctly. So are 13-40-117(1) and 13-40-118: nonpayment actions only (104(1)(d)), "not perfected", and "shall affirm" on the appellee's motion.

### crt-co-9jd-ao-10-03-district-efiling: MINOR (notes don't record round 1)

The round 1 entity pointer holds. Order 10-03 (November 1, 2010; "Beginning on December 1, 2010"; paragraphs 1, 3, 4, 5, 6) is stated correctly, including "the Clerk of the Court will only accept pleadings filed electronically" and the "$50 per document as provided for in C.R.C.P. 121, Section 1-26, sub-part 13".

In `notes`, replace:
> Drafted 2026-12-04; no independent check yet.

with:
> Drafted 2026-12-04; no independent check yet. Round 1 (check-garfield-2026-12-04-r1.md) applied 2026-12-04 by Claude Code.

### crt-co-9jd-ao-16-01-closures: MINOR (notes don't record round 1)

The round 1 "for example" wording holds. These are stated correctly: the order ("Done on and effective February 2, 2016"; paragraphs 1, 2, 3, 6, 9 and 10, "after 6:30 am"), the location pages' closure line, and C.R.C.P. 306(a) as in the VERIFIED row.

In `notes`, replace:
> Drafted 2026-12-04; no independent check yet.

with:
> Drafted 2026-12-04; no independent check yet. Round 1 (check-garfield-2026-12-04-r1.md) applied 2026-12-04 by Claude Code.

### crt-co-9jd-ao-23-02-devices: OK

These match pages 1-3 of the order: the five courthouses, the courtroom rules (muted; written communication and the Internet if not disruptive; no photographs, recordings or streaming except by security and court personnel; no calls unless authorized), the other-area rule, the banned devices, and the judge's power to set other limits. The undated signature block is noted correctly.

### crt-co-9jd-ao-20-02-webex: OK

The procedures and the out-of-date premise are stated correctly. The current Virtual Courtrooms page's prior-approval rule and codes are rightly placed above the 2020 order, and 113.5(1)(a) is stated as the statewide rule.

### crt-co-garfield-clerk-filing: OK

These are as on the location pages: the addresses, phones, emails and hours (Rifle "8:00 a.m. - 12:00 p.m. and 1:00 p.m. - 5:00 p.m.") and "The Court is closed on all State Holidays." The statewide e-filing quotes and 113.5(1)(b) are stated correctly. The fee-waiver bar is left for the courts, as in the VERIFIED rows.

### crt-co-garfield-ao-23-06-location: MINOR (notes don't record round 1)

Both round 1 edits hold. The order's text matches the page images:
- page 1: "Effective January 1, 2024, all new cases, both civil and criminal ... shall be assigned as follows", both ZIP lists, and "shall only be accepted for filing in the proper Court";
- page 2: "Protective Orders and Small Claims Cases shall not be affected by this Administrative Order and shall be filed in either Court at the discretion of the filing party."

81630 and 81637 are on the sheriff's mileage tables. The notes still match the rule as revised.

In `notes`, replace:
> Drafted 2026-12-04; no independent check yet.

with:
> Drafted 2026-12-04; no independent check yet. Round 1 (check-garfield-2026-12-04-r1.md) applied 2026-12-04 by Claude Code.

### crt-co-garfield-returns-not-published: OK

The judges and divisions (Pototsky, Division I, the Rifle courtroom; Roff, Division K, Glenwood Springs Courtroom 1) are as on the two pages. These are stated correctly: 13-40-111(1) (7 to 14 days; no default for possession before the close of business), 113(4)(a) (7 to 10 days, with exceptions) and C.R.C.P. 312(a).

### crt-co-garfield-remote: MINOR (round 1's quote piece not applied; notes don't record round 1)

C.R.S. 13-40-113(4):
> (4) After an answer is provided to the court pursuant to this section: [...] (c) The court shall provide any party who opted to participate remotely with necessary information to facilitate such participation. The information must include a phone number and email address for the court and instructions on what to do in the event remote participation is disrupted.

The rule now says "after an answer is filed ... including a phone number, an email address and instructions for a disruption", but the quote carries only the first sentence of (c) and not the opening condition. The rest of the row is as on the Virtual Courtrooms page: the codes, 720-650-7664, Roff's "Please identify yourself with your full name to be admitted.", and the livestream line. 113.5(1)(a) and (2) are stated correctly.

In `quote`, replace:
> [...] The court shall provide any party who opted to participate remotely with necessary information to facilitate such participation.

with:
> [...] After an answer is provided to the court pursuant to this section: [...] The court shall provide any party who opted to participate remotely with necessary information to facilitate such participation. The information must include a phone number and email address for the court and instructions on what to do in the event remote participation is disrupted.

In `notes`, replace:
> Drafted 2026-12-04; no independent check yet.

with:
> Drafted 2026-12-04; no independent check yet. Round 1 (check-garfield-2026-12-04-r1.md) applied 2026-12-04 by Claude Code.

### crt-co-garfield-self-help: OK

The coordinator's entry, the county page's links and the sheriff's no-legal-advice line match. The Evictions page ends "if you have legal questions please contact an attorney". The pointers exist.

### crt-co-garfield-sheriff-civil-service: MINOR (round 1's quote piece not applied; 116(1)'s billing-account exception dropped; one unit slip; notes)

Civil page:
> Fees for service must be paid in advance. Some types of service require a deposit so always call ahead to verify the amount needed. If you are due a refund, a check will be mailed to you and mailings are done once a month. If you owe additional fees for time or mileage, you will be billed and payment is requested as soon as possible after service. All fees for mileage are per mile, round trip.

C.R.S. 30-1-116(1):
> Except as provided in section 30-1-106, every officer shall collect every fee, as prescribed, for services performed by him or her in advance, if the same can be ascertained

C.R.S. 30-1-106(2):
> A sheriff shall have the authority to establish billing accounts for licensed attorneys and licensed collection agencies that have a principal office located in the state.

The round 1 reading of (h.5)(I) and (II) holds against the statute and the pages. The fee figures, the offices and divisions, the hours, the copy rules, the $0.25 copy fee and the Silt difference ($25.20 and $25.50) all match. But:
1. The rule quotes 'All fees for mileage are per mile, round trip' and relies on the after-service billing, and neither is in `quote`.
2. The advance-collection sentence drops 116(1)'s opening exception. Round 2 fixed the same point in Fremont (`crt-co-fremont-sheriff-writ-fee`), and the parenthetical puts the sheriff's own after-service billing under the statute.
3. "a figure that is more than the miles actually traveled" compares dollars with miles.

In `rule`, replace:
> Fees are paid in advance where they can be worked out, with any further time or mileage billed after service (C.R.S. 30-1-116(1)):

with:
> Fees are paid in advance where they can be worked out, except for billing accounts a sheriff may set up for licensed attorneys and licensed collection agencies with a principal office in Colorado (C.R.S. 30-1-116(1), 30-1-106(2)), and the sheriff bills any further time or mileage after service:

In `rule`, replace:
> or a figure that is more than the miles actually traveled, point to 30-1-104(1)(h.5)

with:
> or a mileage charge above the miles actually traveled at the mileage rate, point to 30-1-104(1)(h.5)

In `quote`, replace:
> If you are due a refund, a check will be mailed to you and mailings are done once a month. [...] Fees for mileage on the fees list

with:
> If you are due a refund, a check will be mailed to you and mailings are done once a month. If you owe additional fees for time or mileage, you will be billed and payment is requested as soon as possible after service. All fees for mileage are per mile, round trip. Fees for mileage on the fees list

In `quote`, replace:
> within the zone or zip code during a sheriff's operational period.

with:
> within the zone or zip code during a sheriff's operational period. [...] A sheriff shall have the authority to establish billing accounts for licensed attorneys and licensed collection agencies that have a principal office located in the state.

In `notes`, replace:
> Drafted 2026-12-04; no independent check yet.

with:
> Drafted 2026-12-04; no independent check yet. Round 1 (check-garfield-2026-12-04-r1.md) applied 2026-12-04 by Claude Code.

### crt-co-garfield-sheriff-eviction-service: MINOR ("all reasonable efforts" not in quote; notes)

C.R.S. 13-40-108(2):
> the landlord shall make all reasonable efforts to perfect service described in subsection (1) of this section through personal service to the tenant who provided the written or actual notice. If personal service cannot be perfected after three attempts, [...]

The round 1 edits hold:
- mailing tied to posting under 112(2), with 112(4)'s "business days" and mailing in every case as the cautious course;
- "at least two fall on separate days" (108(1): "at least once on two separate days");
- 108(2)'s steps, which round 1 added to the landlord line.

The rule twice relies on "all reasonable efforts", but the quote starts the 108(2) piece at its second sentence. 112(1), 112(3) and 115(1)-(2) are stated correctly.

In `quote`, replace:
> [...] If personal service cannot be perfected after three attempts,

with:
> [...] the landlord shall make all reasonable efforts to perfect service described in subsection (1) of this section through personal service to the tenant who provided the written or actual notice. If personal service cannot be perfected after three attempts,

In `notes`, replace:
> Drafted 2026-12-04; no independent check yet.

with:
> Drafted 2026-12-04; no independent check yet. Round 1 (check-garfield-2026-12-04-r1.md) applied 2026-12-04 by Claude Code.

### crt-co-garfield-sheriff-writ-timing: MINOR (notes don't record round 1)

Both round 1 edits hold. 13-40-122(1)(a), (a.5) and (b) are stated correctly:
- 48 hours after judgment before issue;
- 10 days after judgment, or 30 for SSI, SSDI or Colorado Works "as specified in the writ", with the substantial-violation and five-or-fewer-homes exceptions;
- (a.5)'s 30 days with no such exceptions, and the plaintiff's statements;
- execution between sunrise and sunset.

115(3)'s 49 days matches. Ten days from issue is never earlier than ten days from judgment, so the "doesn't shorten" sentence is right.

In `notes`, replace:
> Drafted 2026-12-04; no independent check yet.

with:
> Drafted 2026-12-04; no independent check yet. Round 1 (check-garfield-2026-12-04-r1.md) applied 2026-12-04 by Claude Code.

### crt-co-garfield-sheriff-writ-fee: MINOR (round 1's citation and quote edits not applied; 116(1)'s billing-account exception dropped; notes)

C.R.S. 30-1-106:
> (1) [...] nor shall he or she charge, demand, or receive any greater sum or compensation or allowance. (2) A sheriff shall have the authority to establish billing accounts for licensed attorneys and licensed collection agencies that have a principal office located in the state.

The rule now cites 30-1-106(1) in the landlord line, but `citation` and `quote` lack it and the notes don't list 30-1-106 as read. The advance-collection sentence also drops 116(1)'s "Except as provided in section 30-1-106", as in the civil-service row. The rest is right:
- the fees match the fee page, the Information Sheet and the form ("Deposit: $200.00", "$60.00", "$64.00", "All applicable fees will be deducted from the initial deposit", "We require a 24-hour notice of a landlord cancellation");
- (gg) and (2) are stated correctly;
- the two deputies at $64 for two hours plus the $60 posting already pass $200, so "count toward the $200 limit for the first two hours" is the right measure.

In `rule`, replace:
> Fees are collected in advance where they can be worked out (30-1-116(1)), and anyone liable

with:
> Fees are collected in advance where they can be worked out, except for billing accounts a sheriff may set up for licensed attorneys and licensed collection agencies with a principal office in Colorado (30-1-116(1), 30-1-106(2)), and anyone liable

In `citation`, replace:
> C.R.S. 30-1-104(1)(gg), (2), 30-1-109, 30-1-116(1)

with:
> C.R.S. 30-1-104(1)(gg), (2), 30-1-106(1)-(2), 30-1-109, 30-1-116(1)

In `quote`, replace:
> but does not include mileage.

with:
> but does not include mileage. [...] nor shall he or she charge, demand, or receive any greater sum or compensation or allowance. [...] A sheriff shall have the authority to establish billing accounts for licensed attorneys and licensed collection agencies that have a principal office located in the state.

In `notes`, replace:
> C.R.S. 30-1-104, 30-1-109 and 30-1-116 read 2026-12-04 in the official 2026 text. Drafted 2026-12-04; no independent check yet.

with:
> C.R.S. 30-1-104, 30-1-106, 30-1-109 and 30-1-116 read 2026-12-04 in the official 2026 text. Drafted 2026-12-04; no independent check yet. Round 1 (check-garfield-2026-12-04-r1.md) applied 2026-12-04 by Claude Code.

### crt-co-garfield-sheriff-eviction-day: MINOR (notes don't record round 1)

The round 1 edit holds and now meets the property row. Items 1-6 of the form, the crew table and the Evictions page's duties are stated correctly. 13-40-122(2)-(3) is stated as in the VERIFIED `crt-co-writ-property-immunity`.

In `notes`, replace:
> Drafted 2026-12-04; no independent check yet.

with:
> Drafted 2026-12-04; no independent check yet. Round 1 (check-garfield-2026-12-04-r1.md) applied 2026-12-04 by Claude Code.

### crt-co-garfield-sheriff-property-pets: MINOR (round 1's quote widening not applied; notes)

C.R.S. 38-20-116:
> (1) Property is presumed to be abandoned if the owner has failed to contact the lienholder for a period of not less than thirty days and the lienholder, in good faith, is without knowledge of any evidence indicating that the owner does not intend to abandon the property. (2) At least fifteen days prior to selling or otherwise disposing of abandoned property, the lienholder shall notify the owner of the proposed manner and date of disposition by transmitting said notice to the owner's last-known address by registered or certified mail, return receipt requested, signed by the addressee only. [...] If the written notice is returned unclaimed, the lienholder shall publish said notice at least one day in a newspaper in the county in which the property is located

Both round 1 edits to `rule` hold. The rule now states the good-faith condition, "return receipt requested, signed by the addressee only" and the newspaper publication, but the quote still cuts off before each. The rest is stated correctly:
- 13-40-122(2.5) (the officer's inspection and call to animal control; the landlord's access, contact information and posted notice; no pet left unattended);
- 122(2)-(4);
- the pages' "responsible for animals and/or pets", "plan in place", "safeguard" and "considered abandoned property".

The conflict and the difference are sized right.

In `quote`, replace:
> for a period of not less than thirty days [...]

with:
> for a period of not less than thirty days and the lienholder, in good faith, is without knowledge of any evidence indicating that the owner does not intend to abandon the property. [...]

In `quote`, replace:
> by transmitting said notice to the owner's last-known address by registered or certified mail,

with:
> by transmitting said notice to the owner's last-known address by registered or certified mail, return receipt requested, signed by the addressee only. [...] If the written notice is returned unclaimed, the lienholder shall publish said notice at least one day in a newspaper in the county in which the property is located

In `notes`, replace:
> Drafted 2026-12-04; no independent check yet.

with:
> Drafted 2026-12-04; no independent check yet. Round 1 (check-garfield-2026-12-04-r1.md) applied 2026-12-04 by Claude Code.

### crt-co-garfield-sc-not-published: OK

These are quoted and stated correctly:
- AO 23-06's small claims sentence (checked against the page 2 image);
- the fee page's "Notice, Claim and Summons (Small Claims)" at $35.00;
- C.R.C.P. 507 and 515(a);
- 13-6-410.

The magistrate line matches the VERIFIED `co-rule-511-b-small-claims-magistrate`.
