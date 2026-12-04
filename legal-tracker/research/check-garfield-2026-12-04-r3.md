# Independent check, round 3 (last): Garfield County Court, Small Claims Division, 9th JD, Garfield County Sheriff

Staging file: `legal-tracker/research/staging/court-garfield.csv` (18 rows, all NEEDS_REVIEW). I checked it on 2026-12-04 from disk only, with no fetches, and did not edit the CSV. I did not draft the rows or run rounds 1 or 2. I read every row fresh, including `quote`, `citation` and `notes`, and did not limit the check to the round 2 fixes.

**Counts: 18 checked. OK 9, MINOR 9, SERIOUS 0.**

MINOR: `crt-co-9jd-which-orders-govern`, `crt-co-9jd-ao-10-03-district-efiling`, `crt-co-garfield-clerk-filing`, `crt-co-garfield-returns-not-published`, `crt-co-garfield-remote`, `crt-co-garfield-sheriff-civil-service`, `crt-co-garfield-sheriff-eviction-service`, `crt-co-garfield-sheriff-writ-fee`, `crt-co-garfield-sheriff-property-pets`.

What I did:
- **Quotes.** I split each quote on `[...]`, applied NFKC, folded curly quotes and dashes, and collapsed whitespace. I then searched for each piece in:
  - `courts/garfield/txt/` (the OCR text for 23-06);
  - the Douglas copy of the E-Filing for Non-Attorneys page;
  - the Jefferson eviction packet;
  - `rules/lexis/`;
  - C.R.S. 2026 titles 13, 30 and 38.

  All 167 pieces were found verbatim, each in the source its row names. Round 2's twelve added or widened pieces are all in the file: 113(4)'s opening, the civil page's per-mile line, 30-1-106(1)-(2) and 38-20-116(1)-(2). The one new piece proposed below (C.R.C.P. 312(a)'s Rule 304(e) sentence) was machine-checked the same way, and it is in `rules/lexis/crcp-312.txt`.
- **Related ids.** Every `crt-`, `co-` and `edu-` id in `rule` and `notes` exists in `court-rules-CO.csv` or the staging file (0 missing).
- **Round 1 and round 2 fixes.** All of them are in the rows and hold against the sources. They add no new error, and none drops an exception or condition. This covers 113(4)'s "after an answer", the (h.5)(I)/(II) reading, 116(1)'s billing-account exception, the units fix, 108(2)'s "all reasonable efforts", the ten-day direction, the deposit's unused balance, and 38-20-116's good-faith, notice and publication terms.
- **Notes record of round 2.** Round 2 changed `rule`, `quote` or `citation` in five rows, but no row's notes record round 2. The decision log says "each changed row records round 1 and round 2", and the VERIFIED rows of earlier units record each round that changed them. The fix is given in each of those five rows. I didn't ask for a round 2 entry in the rows where round 2 changed only the notes.
- **Sources read in full:**
  - court pages: the county page, both location pages, Judges and Staff, Virtual Courtrooms and the three search pages;
  - the listing: all six pages, 60 dated items (12/26/1990 to 09/14/2026);
  - orders: 05-07 (with Attachment A), 10-03, 16-01, 23-02, 20-02 (pages 1-3), 17-03 (OCR), 23-06 (fresh OCR) and 25-08 (table and notes 2-5);
  - sheriff: the Civil page, Civil Process Fees page, Evictions page, Civil Process Information Sheet (both pages) and the Eviction Acknowledgment Form (both pages).
- **Higher law read** (official 2026 C.R.S. and the saved rules):
  - C.R.S. 13-40-108; 13-40-111(1); 13-40-112; 13-40-113(4); 13-40-113.5; 13-40-115; 13-40-117; 13-40-118; 13-40-122 (whole);
  - C.R.S. 30-1-104(1)(c.5)-(h.5), (gg), (1.5), (2); 30-1-105.5; 30-1-106; 30-1-109; 30-1-116;
  - C.R.S. 38-20-116(1)-(2);
  - C.R.C.P. 303 and 304 (who issues a summons), 312(a), 411(b), 515(a), and 121 § 1-26 (the section 10-03 cites).
- **Conflicts.** Each is sized right, and in each the higher rule controls:
  - pets against 13-40-122(2.5);
  - remote against 113.5(1)(a), (2), limited to residential county court evictions;
  - 05-07 against 13-6-410, limited to small claims appeals;
  - writ timing: the tenant's time isn't cut, and only "48 hours after issuance" and the missing 30-day cases are wrong;
  - the ZIP-code mileage under (h.5)(I) and (II).

  The differences that aren't called conflicts are rightly so: 23-06, 10-03, eviction service, writ fee, eviction day, and "abandoned" against 38-20-116. No lower layer switches off a higher one. Clerk-only points are left to the papers in the case or stated as not published.
- **Process words in `rule`.** The "Read, no row" and "read by title only" wording in `crt-co-9jd-which-orders-govern` matches the VERIFIED 10th, 11th, 20th, 21st and 23rd JD rows, as rounds 1 and 2 found, so I didn't flag it. I found none elsewhere.

---

## FINDINGS

### crt-co-9jd-which-orders-govern: MINOR ("return-filing dockets" could be read as eviction returns)

AO 25-08, table and Note 2:
> GARFIELD CR NORRDIN 33.3% (1/3rd) Except Note 2 [...] GARFIELD ADVISEMENT, RETURN FILINGS and HEARING REFERRALS MCCONAUGHY ALL Note 2

> Note 2: Sitting as a magistrate judge, Magistrate McConaughy shall preside over the daily advisement and return filing dockets in Garfield County whenever she is available to do so. [...] District Judges may refer to Magistrate McConaughy preliminary hearings, Bergerud hearings, and other matters which may be heard by a district court magistrate without consent under C.R.M. 6(a).

The order covers district court cases only, and this entry sits among the Garfield criminal (CR) rows. A landlord reading "return-filing dockets" in an eviction tool would likely take it to mean FED returns. The rest of the row is right:
- the 60 listed items, 12/26/1990 to 09/14/2026, each tagged with the counties it reaches;
- the titles and summaries;
- the addresses (17-03 confirms the district court sits at the Glenwood Springs courthouse);
- "No results found."

In `rule`, replace:
> with the district magistrate taking the Garfield advisement and return-filing dockets,
with:
> with the district magistrate taking the Garfield advisement and return-filing dockets listed with the district court's criminal cases,

### crt-co-9jd-ao-05-07-recordings: OK

The row matches order 05-07 on every point: "Amended February 2016", "Dated: February 4, 2016", the reporter's Division A, B, C, F and 5 assignments, "will not copy", JDF 4 R7/15, "recorded only by the Court's official court reporter or the FTR machines", and "No unauthorized recording devices". Both location pages carry the transcript paragraph word for word.

13-40-118 applies only to an "action founded upon section 13-40-104 (1)(d)", and its "not perfected" and "shall affirm the judgment ... with costs" are stated correctly. So are 13-40-117(1) and 411(b)'s 42 days. The landlord line covers transcripts only, so it doesn't need 411(a)'s other appeal steps. It points to `co-rule-411-a-notice-of-appeal-bond` for those.

### crt-co-9jd-ao-10-03-district-efiling: MINOR (notes misdescribe the order's numbering)

Order 10-03 prints paragraphs 1, 3, 4, 5, 6 and 7:
> 5. Parties without an attorney may file documents in paper form without charge.
> 6. Any attorney who files a document in paper form shall be charged $50 per document [...]
> 7. The judicial assistants shall promptly scan and upload any paper documents that have been filed.

The rule is right. It matches "the Clerk of the Court will only accept pleadings filed electronically", the returns of service, the originals envelope, paragraph 5 and the $50. Its "Not a conflict" with 113.5(1)(b) is correctly limited to "For a residential action filed in county court". The round 1 entity pointer holds. But the notes say the paragraphs run "1, 3, 4".

C.R.C.P. 121 § 1-26 is on disk at `rules/lexis/crcp-121-1-26.txt`. Its ¶1(b) ("pro se parties ... may register to use the E-System" where the system is in place) and ¶13 (the $50 "After notice to an attorney"; "the Chief Judge ... may exclude pro se parties from mandatory E-Filing requirements") are consistent with the row's cautious paper course. I have no fix there.

In `notes`, replace:
> The order's paragraphs run 1, 3, 4 (no 2 is printed).
with:
> The order's paragraphs run 1 and 3 to 7 (no 2 is printed).

### crt-co-9jd-ao-16-01-closures: OK

These are as in the order ("Done on and effective February 2, 2016"):
- the opening sentence;
- the Administrative Authority's closures and paragraph 6's "Chief Judge or designee";
- paragraphs 2 and 3 (the governor's and the county's orders don't apply);
- paragraph 9 (voice mail);
- paragraph 10 ("after 6:30 am", the website).

Both location pages carry the closure line. C.R.C.P. 306(a)(2)'s "any other day except Saturday or Sunday when the court is closed" and the forward and backward count are as in the VERIFIED `co-rule-306-a-time-computation`. The round 1 "for example" wording holds.

### crt-co-9jd-ao-23-02-devices: OK

These match pages 1-4:
- the five courthouses;
- the courtroom rules, including "No other person shall use electronic devices to make telephone calls unless specifically authorized";
- the other-area rule ("unless specifically permitted by a judicial officer or security personnel");
- the banned devices;
- judicial officers' own orders;
- enforcement, including C.R.C.P. 107.

The undated signature block ("Done on .") is noted correctly. The media exception is rightly left out, since it doesn't apply to a landlord.

### crt-co-9jd-ao-20-02-webex: OK

The procedures match the text, and so does the COVID-era premise ("unless otherwise notified by the Court, all dockets and hearings shall be conducted electronically"). The current Virtual Courtrooms page's prior-approval rule and codes are rightly placed above the 2020 order. 113.5(1)(a) is stated as the statewide rule, and `co-cjd-23-03-trials-in-person` is pointed to correctly.

### crt-co-garfield-clerk-filing: MINOR (states evictions as "C" cases after round 1 softened that in the 23-06 row)

AO 23-06 (OCR):
> All civil cases with the civil designation "C" shall be assigned to the County Court in Glenwood Springs or the Special Associate County Court in Rifle according to the residence of the Defendant

Round 1 changed `crt-co-garfield-ao-23-06-location` to say evictions "appear to be included", because the order doesn't name them and the only evidence is one sample case number. This row still says "a county civil case, an eviction included" as settled.

The rest is as on the location pages and the statewide e-filing page:
- the addresses, phones, emails and hours, including Rifle's "8:00 a.m. - 12:00 p.m. and 1:00 p.m. - 5:00 p.m.";
- "closed on all State Holidays";
- the DR and eviction limit, "cannot be started in CCE", the fee-waiver bar and "Opt-In".

The fee-waiver point is rightly left for the courts.

In `rule`, replace:
> Which location takes a county civil case, an eviction included, is set by the defendant's ZIP code
with:
> Which location takes a county civil case (evictions appear to be included) is set by the defendant's ZIP code

### crt-co-garfield-ao-23-06-location: OK

The rule matches the fresh OCR of both pages:
- "Effective January 1, 2024, all new cases";
- the two ZIP lists;
- "shall only be accepted for filing in the proper Court";
- the small claims and protection orders sentence.

81630 and 81637 are on the sheriff's mileage tables. The round 1 edits hold: evictions "appear to be included", and the cautious course works either way. The "difference, not a conflict" sizing (location within the county, not venue) is right.

### crt-co-garfield-returns-not-published: MINOR (312(a)'s exceptions dropped, including the Rule 304(e) one)

C.R.C.P. 312(a):
> Except as otherwise provided in this Rule and Rule 312.5, the appearance date shall not be more than 63 days from the date of the issuance of the summons and the summons must have been served at least 14 days before the appearance date. When circumstances require that the plaintiff proceed under Rule 304(e), the above limitation shall not apply and the appearance date shall not be less than 14 days after the completion of service by publication or mail.

The row's quote carries the "Except as otherwise provided" sentence, but the rule leaves out both exceptions. A money case against a former tenant who has moved is the case where service by publication or mail is likeliest. The VERIFIED `co-rule-312-a-civil-appearance-date`, which the row points to, keeps both exceptions. Round 2 of the Fremont check made the same fix in `crt-co-fremont-money-returns`.

The rest of the row is right:
- the judges and divisions, as on the two pages;
- 13-40-111(1): 7 to 14 days, and no default for possession "before the close of business on the date upon which an appearance is due";
- the pointers.

McConaughy is listed only as "Magistrate", and 25-08 gives her district dockets, so "no county court magistrate is listed" holds. The notes cover her.

In `rule`, replace:
> the defendant answers on or before the appearance date in the summons, which can be no more than 63 days after the summons issues, and the summons must be served at least 14 days before it (C.R.C.P. 312(a);
with:
> the defendant answers on or before the appearance date in the summons; except as Rules 312 and 312.5 provide otherwise, the appearance date can be no more than 63 days after the summons issues, and the summons must be served at least 14 days before it; when the plaintiff must proceed under Rule 304(e), those limits don't apply and the appearance date must be at least 14 days after service by publication or mail is complete (C.R.C.P. 312(a);

In `quote`, replace:
> the summons must have been served at least 14 days before the appearance date.
with:
> the summons must have been served at least 14 days before the appearance date. When circumstances require that the plaintiff proceed under Rule 304(e), the above limitation shall not apply and the appearance date shall not be less than 14 days after the completion of service by publication or mail.

### crt-co-garfield-remote: MINOR (notes don't record round 2)

C.R.S. 13-40-113.5(1)(a):
> except that, if a party or witness contacts the court within forty-eight hours of the scheduled appearance, the court has discretion whether to approve the party or witness's requested change in participation.

These are all stated correctly:
- the Virtual Courtrooms page: prior approval, the codes 25932798941 and 2592 988 1332, 720-650-7664, Roff's full-name line and the livestream warning;
- 113.5(1)(a), including the 48-hour discretion, and 113.5(2);
- 113(4)(c), with its round 2 quote piece now present.

The conflict is correctly limited to residential county court evictions. Round 2 changed the quote, and the notes don't record it.

In `notes`, replace:
> Round 1 (check-garfield-2026-12-04-r1.md) applied 2026-12-04 by Claude Code.
with:
> Round 1 (check-garfield-2026-12-04-r1.md) applied 2026-12-04 by Claude Code. Round 2 (check-garfield-2026-12-04-r2.md) applied 2026-12-04 by Claude Code.

### crt-co-garfield-self-help: OK

These match their pages:
- the coordinator's entry (Amy Davis, 970-928-3061, amy.davis@judicial.state.co.us, Garfield, Pitkin and Rio Blanco);
- the county page's Important Links;
- the sheriff's no-legal-advice line;
- the Evictions page's "please contact an attorney".

The pointers exist.

### crt-co-garfield-sheriff-civil-service: MINOR (notes don't record round 2)

C.R.S. 30-1-104(1)(h.5)(II):
> The single mileage fees for each zone or zip code shall be set by resolution of the board of county commissioners for the county and posted pursuant to section 30-1-108.

The two offices and their East and West lists match the fee page. So do the addresses (107 8th St; 106 County Road 333-A), the hours and the copy rules. The fees match the fee page and the Information Sheet: $35, $10, $20, $60, $20, $0.25 a page, $0.50 a mile, and the Silt difference ($25.20 and $25.50). So does the refund policy.

Round 2's edits hold: the 30-1-106(2) billing-account exception, the after-service billing and the units fix. The (I)/(II) reading is accurate, the caps in (a.5), (b.5), (c.5) and (g) are right, and 105.5's $10 is never above what the statute allows. Round 2 changed `rule` and `quote`, and the notes don't record it.

In `notes`, replace:
> Round 1 (check-garfield-2026-12-04-r1.md) applied 2026-12-04 by Claude Code.
with:
> Round 1 (check-garfield-2026-12-04-r1.md) applied 2026-12-04 by Claude Code. Round 2 (check-garfield-2026-12-04-r2.md) applied 2026-12-04 by Claude Code.

### crt-co-garfield-sheriff-eviction-service: MINOR (summons trigger in the landlord line is narrower than 112(1) and 108(2); notes don't record round 2)

C.R.S. 13-40-112(1):
> If a defendant provides the plaintiff with written or actual notice that the defendant is a victim-survivor of unlawful sexual behavior, stalking, domestic violence, or domestic abuse, the plaintiff shall only perfect service through personal service to the defendant who provided the written or actual notice.

The rule body uses the statute's "written or actual notice". The landlord line says "has told you". A landlord could read that as leaving out a tenant who gave written notice, or one whose situation the landlord actually knows of without being told. Telling the sheriff to post would then break 112(1). Round 3 of the Fremont check made the same fix in `crt-co-fremont-sheriff-eviction-posting`.

The rest is right:
- the Evictions page, the Information Sheet and the civil page are quoted correctly;
- 108(1): two separate days, and someone "older than fifteen years of age";
- 108(2), including "all reasonable efforts" and the courier option;
- 112(2) mailing, tied to posting, with mailing in every case as the cautious course;
- 112(3) and 306(a);
- 115(1)-(2) (posting gives possession only).

In `rule`, replace:
> tell the sheriff if a tenant has told you they are a victim-survivor,
with:
> tell the sheriff if a tenant has given you written or actual notice of being a victim-survivor,

In `notes`, replace:
> Round 1 (check-garfield-2026-12-04-r1.md) applied 2026-12-04 by Claude Code.
with:
> Round 1 (check-garfield-2026-12-04-r1.md) applied 2026-12-04 by Claude Code. Round 2 (check-garfield-2026-12-04-r2.md) applied 2026-12-04 by Claude Code.

### crt-co-garfield-sheriff-writ-timing: OK

C.R.S. 13-40-122(1)(a), (a.5) and (b) are stated correctly:
- 48 hours after judgment before issue;
- 10 days after judgment, or 30 for SSI, SSDI or Colorado Works "as specified in the writ", with the substantial-violation and five-or-fewer-homes exceptions;
- (a.5)'s 30 days with no small-landlord exception, and the plaintiff's two statements;
- sunrise to sunset.

The page's "normally not effective until ten (10) days after the courts issue it" and "not effective until 48 hours after issuance" are quoted correctly. The round 1 direction of the mismatch is right: ten days from issue is never earlier than ten days from judgment. 115(3)'s 49 days matches.

(1)(a) opens "Except as provided in subsection (1)(a.5)", so the 48-hour wait doesn't bind a (a.5) writ. Asking no sooner than 48 hours is still lawful in every case, so the landlord line is safe.

### crt-co-garfield-sheriff-writ-fee: MINOR (notes don't record round 2)

C.R.S. 30-1-106(1):
> nor shall he or she charge, demand, or receive any greater sum or compensation or allowance.

The fee page, the Information Sheet and the form are quoted correctly: "$200.00 includes posting, +mileage and 2 hours move out time", "$64.00 per hour, per deputy", "Deposit: $200.00", "$60.00", the deductions, the rescheduling fees, the two deputies and the 24-hour notice.

(gg) and (2) are stated correctly: actual expenses exclude mileage, the $200 is exceeded only past two hours, the detailed accounting comes first, and transportation is charged once per location. Two deputies for two hours ($256) plus the $60 posting pass $200, so "count toward the $200 limit" is the right measure. "For the courts" on rescheduling stands. Round 2's citation, quote and 116(1) edits hold. Round 2 changed `rule`, `citation` and `quote`, and the notes don't record it.

In `notes`, replace:
> Round 1 (check-garfield-2026-12-04-r1.md) applied 2026-12-04 by Claude Code.
with:
> Round 1 (check-garfield-2026-12-04-r1.md) applied 2026-12-04 by Claude Code. Round 2 (check-garfield-2026-12-04-r2.md) applied 2026-12-04 by Claude Code.

### crt-co-garfield-sheriff-eviction-day: OK

The row matches:
- form items 1-6: 10 minutes early, the 15-minute wait, the crew table (two adults minimum, or one if the home is guaranteed empty, up to 8-10), bags, the curb "(or the nearest PUBLIC ACCESS)", vehicles towed, pets, and curb removal;
- the "WILL BE rescheduled or cancelled" line;
- the Evictions page's duties ("controlled manner", the key or locksmith, the tools, the weapons, the health hazards).

13-40-122(2)-(3) is stated as in the VERIFIED `crt-co-writ-property-immunity`. The round 1 pointer to the property row holds.

### crt-co-garfield-sheriff-property-pets: MINOR (notes don't record round 2)

C.R.S. 38-20-116(2):
> If the written notice is returned unclaimed, the lienholder shall publish said notice at least one day in a newspaper in the county in which the property is located or, if no newspaper is published in that county, then a newspaper in some adjoining county.

13-40-122(2.5)(a)(I)-(III) and (b) are stated correctly: the officer inspects "Notwithstanding subsections (3) and (4)" and gives a pet to the tenant or calls animal control; the landlord gives access and contact information and posts the notice; no pet may be left unattended. So are 122(2)-(4) and 38-20-116(1)-(2), and round 2's widened quote pieces are present.

The adjoining-county fallback can be left out, since Garfield County has its own newspapers. The conflict (pets) and the difference ("abandoned") are sized right. Round 2 changed the quote, and the notes don't record it.

In `notes`, replace:
> Round 1 (check-garfield-2026-12-04-r1.md) applied 2026-12-04 by Claude Code.
with:
> Round 1 (check-garfield-2026-12-04-r1.md) applied 2026-12-04 by Claude Code. Round 2 (check-garfield-2026-12-04-r2.md) applied 2026-12-04 by Claude Code.

### crt-co-garfield-sc-not-published: OK

The row matches its sources:
- AO 23-06's small claims sentence (OCR);
- the fee page's "Notice, Claim and Summons (Small Claims)" at $35.00;
- C.R.C.P. 507 ("on or before the trial date");
- 515(a): "the court shall be satisfied that venue of the action is proper pursuant to C.R.C.P. 503 and may require the plaintiff to present sufficient evidence";
- 13-6-410.

The magistrate line matches the VERIFIED `co-rule-511-b-small-claims-magistrate`. "Who hears small claims" is rightly stated as not published.

---

## Points I left alone

- In `crt-co-garfield-returns-not-published`, the landlord line says to use the date "the clerk puts on the summons". Under C.R.C.P. 303 and 304, process is issued by the clerk unless the rules provide otherwise, and an attorney of record may also issue a summons. So the line is right for a landlord without an attorney, and the notes say who fills in the date isn't published.
- The listing's titles-only categories in `crt-co-9jd-which-orders-govern` don't name every leftover title (25-07 protection-order clerk hours, 2002-02 library books, 95-2 audit). None bears on landlord cases.
- C.R.S. 30-1-104(2)'s last sentence ("the fee for each type of service shall be fixed by ordinance or resolution") isn't raised in the sheriff rows. The VERIFIED rows of earlier units don't raise it either. Whether Garfield has such a resolution isn't published, and the rows already treat the commissioners' resolution as unpublished.

## Spot-check: five high-stakes rows

1. `crt-co-garfield-sheriff-writ-timing`: 13-40-122(1)(a), (a.5), (b) against the sheriff's "48 hours after issuance" and ten days from issue.
2. `crt-co-garfield-sheriff-property-pets`: 13-40-122(2.5) and 38-20-116(1)-(2) against "responsible for animals" and "considered abandoned property".
3. `crt-co-garfield-sheriff-eviction-service`: 13-40-108(1)-(2), 112(1)-(3) and 115(1)-(2) (posting limits, the victim-survivor steps, the next-business-day mailing).
4. `crt-co-garfield-remote`: 13-40-113.5(1)(a), (2) and 113(4)(c) against the prior-approval rule.
5. `crt-co-garfield-ao-23-06-location`: AO 23-06's ZIP lists and "only be accepted for filing in the proper Court", read against the page images.
