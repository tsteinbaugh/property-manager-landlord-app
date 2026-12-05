# Independent check, round 3 (last): Morgan County Court, Small Claims Division, 13th JD

Staging file: `legal-tracker/research/staging/court-morgan.csv` (13 rows, all NEEDS_REVIEW, with rounds 1 and 2 applied, commit cee4a7a). I checked it on 2026-12-05 from disk only. I fetched nothing and edited nothing but this report. I didn't draft the rows or run rounds 1-2. I read every row in full, including `quote`, `citation` and `notes`.

**Counts: 13 checked. OK 10, MINOR 3, SERIOUS 0** (9 edits in staging; no contact edits).

No SERIOUS findings. Every round 1 and round 2 edit is in place. Round 2's four finding edits were machine-checked: each "with" text is in its row and field. Round 1's edits were read in their rows. The one round 1 edit that round 2 rewrote (the service-fees refund step) is in its round 2 form, as intended. The 13 round 2 housekeeping lines are in. The three MINOR findings:
- **crt-co-morgan-service-and-returns:** the course has the landlord e-file the return but leaves out C.R.S. 13-40-110(3.5). Under it, a tenant who has given victim-survivor notice and consents to sharing it with the court must have it disclosed "on the complaint or with the return of service filed with the court". The VERIFIED crt-co-complaint-remote-and-type states it. The eviction-papers row sends the landlord to this row for the return, so one fix here covers both.
- **crt-co-morgan-sheriff-service-fees:** round 2's refund step glosses "the mileage (h.5) allows" as "the miles actually traveled on the attempts". (h.5)(I) says "actually and necessarily traveled", at no more than the county's rate. The gloss is wider than the text. The rule's own statement of (h.5)(I) is right.
- **crt-co-morgan-sheriff-collection-fees:** the 12.00 on the revival notice to show cause and the order to show cause for contempt is measured against (b.5)'s $20. (b.5) is "a return on a summons ... not served", and neither paper is a summons. Round 2 fixed the same point for notices in the service-fees row ("no paragraph of 30-1-104 sets a return fee for it"). This row now reads against that.

What I did:
- **Round 2's service-fees fix, read myself.** I read C.R.S. 30-1-104(1)(a.5), (b.5), (c.5), (d.5), (h.5)(I)-(II) and (2), 30-1-105.5 and 30-1-106 (all of it) in the official 2026 text.
  - (b.5) reaches only "a return on a summons in other than a criminal action not served". The refund step is now kept to an unserved summons, and that is right.
  - Nothing in 30-1-104 sets a return fee for an unserved notice to vacate or quit. (d.5) is for subpoenas. So "no paragraph of 30-1-104 sets a return fee for it" is true.
  - The zone step is now conditional on the sheriff charging the figures as zone fees, which matches (h.5)(II): one fee "regardless of the number of attempts ... during a sheriff's operational period".
  - 106(1) bars "any greater sum" and sets no time for a refund.
  - Only the mileage gloss needs a change (finding below).
- **Quotes.** I wrote and ran my own script (`-I`, paths as arguments). It doesn't reuse the drafter's or the earlier checkers' scripts.
  - **Matching.** Each quote is split on `[...]`, NFKC folded, curly quotes and dashes folded, and whitespace collapsed. Each piece is also tried with a hyphen at a line break dropped, and with it kept.
  - **Sources.** Every file in `courts/morgan/txt/` and `courts/morgan/ocr/`, `chrome-sheriff-2026-12-05.txt`, and every `rules/lexis/*.txt` cut at its first "Annotations"/"ANNOTATION" line. Statutes: C.R.S. 2026 titles 13, 18, 24, 30 and 38, with page headers removed and every ANNOTATION block cut to the next section heading.
  - **All 201 pieces are found, none only in an annotation.** Each piece comes from the source its citation names:
    - title 13 pieces from title 13, title 24 from title 24 and title 30 from title 30;
    - 304, 312, 338 and 355 from their own rule files;
    - 306(a) from `crcp-306.txt` and its twin `crcp-6.txt`;
    - 504, 507, 511 and 515 from the small claims files;
    - the schedule and sheriff page lines only from the Chrome transcript;
    - the court pages and orders from their saved text.
  - **Planted negatives: 29 pieces, all caught.**
    - Three annotation-only pieces, each confirmed in the raw file, so the cut is what catches them: two from 30-1-104's annotation ("The mileage fee prescribed for the", "Farmers Union Milling") and one from 24-11-110's ("Public utilities commission is a \"public").
    - Twenty-five near misses:
      - (b.5) at "twenty-five dollars";
      - (h.5)(I) without "and necessarily";
      - (h.5)(II) with "a sheriff's business day";
      - (gg) "once per service or execution";
      - the FED summons with a 12.00 non-service fee;
      - the small claims line at 20.00;
      - Fort Morgan $3.00;
      - refunds within 30 days;
      - till-tap '$35 SVC';
      - a $150 foreclosure commission;
      - '$60 / UP TO $250';
      - 106(1) "lesser sum";
      - 355(b) citing 13-40-112 for the default timing;
      - 504(a) at "fourteen days";
      - 112(3) at "five days";
      - 338(c) at 7 days;
      - December 11 from 1:00 p.m.;
      - the lunch closure from 11:30;
      - the coordinator's phone 970-542-5525;
      - 2021-17 "may e-file";
      - 2026-1 dated "17th day of August";
      - 113.5(2) rescheduling "remotely";
      - 13-40-110 "ten or fewer" homes;
      - 24-11-101 without the President;
      - writs "the highest priority".
    - One made-up sentence about the sheriff filing returns.
  - **The edits.** Every "old" text below occurs exactly once in its row and field, checked on a scratch copy. With all 9 edits applied there, all 202 pieces are found. The one new quote piece (13-40-110(3.5)) is found only in title 13 body text.
- **Fee schedule images.** I checked the figures and wording the rows use against `chrome/fee-schedule-p1-top.png`, `p1-bottom.png`, `p2-table.png`, `p2-mileage.png` and `p2-writ-clean.png`, and all match the transcript:
  - the two eviction summons lines, with the blank NON SVC column, 'POST/PERS' and the 7-to-14-day window;
  - the notices; the county court and small claims summonses, each with 12.00; the civil subpoena;
  - every collection and sale line, including the 12.00 on 'MOTION REVIVAL OF JUDGMENT NOTICE TO SHOW CAUSE' and 'ORDER TO SHOW CAUSE CONTEMPT' and the blank on 'CITATION – CONTEMPT';
  - the till-tap cell ('$60 SVC' over '$75 LEVY');
  - the writ cell ('$60 /' over 'UP TO' over '$200' on the clean image);
  - the two red lines and the mileage table.
- **Page image.** On 2026-1's Attachment 2 (`ocr/media-21153/morgan-p-4.png`), the security-zones description holds. The red areas are beside the north and south sides of the west wing, with unshaded parking between each and Warner St, and a larger unshaded lot east of the south area.
- **Higher law read today** (official 2026 text, annotations cut):
  - C.R.S. 13-40-108, 110 (whole, including (3.5)), 111, 112, 113(4), 113.5 and 115, each whole; 13-40-122 (whole); 13-71-144(1); 13-6-410.
  - C.R.S. 24-11-101 and 24-11-110.
  - C.R.S. 30-1-104 (all of (1), (1.5) and (2)), 105.5, 106, 108, 109 and 116.
  - C.R.C.P. 304(b)(2), (c), (d); 338 (whole); 504 (whole); and the rule text of 306(a), 312(a), 355, 507, 511 and 515.
  - 13th JD 2021-17 (second amended): the returns sentence in its context, which applies to returns generally, not only to counsel.
- **Pointer ids.** I machine-checked 82 distinct `crt-`, `co-` and `edu-` strings in `rule`, `notes`, `citation`, `quote` and `lease_row`:
  - 71 are VERIFIED rows, and 9 are rows of this staging file;
  - "co-tenant" and "co-tenants" are words, not ids;
  - none is missing.

  I read the rows the courses lean on: crt-co-posting-possession-only, crt-co-writ-timing, co-rule-504-a-small-claims-service-15-days, crt-co-form-jdf105-remote-48-hours, co-cjd-23-03-trials-in-person, crt-co-kc-ao-2021-17-efiling, crt-co-kc-self-help-coordinator, crt-co-13jd-ao-2026-1-security-zones and crt-co-complaint-remote-and-type. Each says what the Morgan rows say it does. The alias-summons step cites "(13-40-111(1), 13-40-112(2)-(3))" for the later appearance date, the 7 days and the mailing, not for the alias summons itself. That is the same wording as the VERIFIED crt-co-delta-sheriff-eviction-papers after its round 3, and it is right.
- **Conflicts.** Each is quoted on both sides and sized no wider than the texts, with the statute controlling:
  - prior remote approval against 113.5(1)(a), limited to residential county court evictions;
  - the fee-waiver e-filing bar, left to the courts;
  - 'NON SVC FEE' charged instead of the $35 or on top of it;
  - the city-limits figures under (h.5)(I) or (II), each conditional;
  - '$60 / UP TO $200' read as $200 in all or as $260;
  - the levy and till-tap lines, conditional between (j) and (a.5);
  - the flat foreclosure commission against (x);
  - the certified mail of deed, left to the courts.

  The only sizing problem is the collection row's (b.5) measure (finding below).
- **The clerk; plain words.** No row sends the landlord to the clerk for an answer or tells them to research the court. The sheriff steps are the landlord's own dealings with the officer serving their papers. `rule` carries no process words. Every research note is in `notes`.
- **Courses.** I read each course under every reading its row admits. Each is doable and safe, once the (3.5) step is added to the returns course.
- **Contacts.** I checked the 10 rows that name Morgan: Morgan County Court's clerk, self_help, courthouse and sheriff_civil; the Small Claims Division clerk; the 13th JD's clerk, self_help and courthouse at Morgan's location; and the Kit Carson clerk and Logan courthouse rows, which mention Morgan.
  - Each matches the saved pages and the Chrome transcript: address, phone, extension 4, fax, email, hours, lunch closure, Debra Welsch and Debra L. Welsch, the judge, the coordinator, the facilitator's 970-526-3969, the sheriff's address, 970-542-3445, fax 970-542-3453 and dispatch 970-867-2461.
  - Round 2's two optional edits are in.
  - No contact edits.

---

## FINDINGS

### crt-co-morgan-clerk-filing: OK

The address, phone, extension 4, fax, email, clerk and hours match the location page, and the noon-to-1:00 closure matches the county page. The statewide e-filing lines match, and so do 2021-17's "shall refuse", "shall e-file", paper filing and rejection of emailed pleadings. 13-40-113.5(1)(b) and (e) are stated rightly. The course is safe.

### crt-co-morgan-returns-not-published: OK

The search result, judge and magistrate lines match. These are stated rightly: 13-40-111(1) and 112(3); C.R.C.P. 312(a) with its 312.5 and 304(e) exceptions; 338(b)-(c), read whole; and 13-71-144(1)(b)-(c), both fee versions. The jury step follows 338(c) and the VERIFIED statewide jury rows.

### crt-co-morgan-remote: OK

The page text matches. 13-40-113.5(1)(a), (2) and 113(4)(c) are stated rightly. The conflict is limited to residential county court evictions.

### crt-co-morgan-closures: OK

The closures list, its heading and the lunch closure match the county page. 24-11-101(1)-(2) is stated rightly, with "the next succeeding day ... unless the next day is Sunday". So are 24-11-110 and 306(a). The count-back course is safe whether or not a half-day closure counts.

### crt-co-morgan-self-help: OK

The coordinator, the facilitator and the "Request an Interpreter" link match the Judges and Staff page. The pointers are VERIFIED.

### crt-co-morgan-mediation-not-published: OK

13-40-110(1)(a)(I)-(III) and (d) are stated in full. The course is narrower than (II)(A), since it mediates whenever the tenant receives the benefits, so it is safe.

### crt-co-morgan-security-zones: OK

The description matches the image. The order's quoted text matches `txt/media-21153.txt`.

### crt-co-morgan-service-and-returns: MINOR (13-40-110(3.5) left out of the returns course)

13-40-108(1)-(2), 111(1), 112(1)-(3) and 115(1)-(2), all read whole, are stated rightly. So are C.R.C.P. 304(b)(2), (c), (d)(1), 355(a) (money cases only) and (b), 515(a), and 2021-17's returns sentence. The re-service step's citations are right (see "Pointer ids" above).

One gap. 13-40-110(3.5): "If the tenant provides written or actual notice to the landlord that the tenant is a victim-survivor of unlawful sexual behavior, stalking, domestic violence, or domestic abuse, and the tenant consents to the landlord sharing the information with the court, the landlord shall disclose the information on the complaint or with the return of service filed with the court." The row already covers a victim-survivor tenant's service, and its course has the landlord file the return. A landlord who follows the course and skipped the disclosure on the complaint would miss a duty tied to the very paper the course has them file. The duty is conditional on the tenant's consent. The edits below keep it so.

In `rule`, replace:
> and the 13th JD's order says 'All returns of service shall be filed electronically with the court' (crt-co-kc-ao-2021-17-efiling).

with:
> and the 13th JD's order says 'All returns of service shall be filed electronically with the court' (crt-co-kc-ao-2021-17-efiling). If a tenant has given the landlord written or actual notice of being a victim-survivor and consents to the landlord sharing that with the court, the landlord must disclose it on the complaint or with the return of service filed with the court (C.R.S. 13-40-110(3.5); crt-co-complaint-remote-and-type).

In `rule`, replace:
> then check the case file to see that it is there, and keep a copy;

with:
> then check the case file to see that it is there, and keep a copy; if a tenant who gave you victim-survivor notice consents to your sharing it with the court and you didn't disclose it on the complaint, disclose it with the return;

In `quote`, replace:
> [...] All returns of service shall be filed electronically with the court. [...]

with:
> [...] All returns of service shall be filed electronically with the court. [...] If the tenant provides written or actual notice to the landlord that the tenant is a victim-survivor of unlawful sexual behavior, stalking, domestic violence, or domestic abuse, and the tenant consents to the landlord sharing the information with the court, the landlord shall disclose the information on the complaint or with the return of service filed with the court. [...]

In `citation`, replace:
> C.R.S. 13-40-108(1)-(2), 13-40-111(1),

with:
> C.R.S. 13-40-108(1)-(2), 13-40-110(3.5), 13-40-111(1),

In `notes`, replace:
> Round 2 (check-morgan-2026-12-05-r2.md) applied 2026-12-05 by Claude Code.

with:
> Round 2 (check-morgan-2026-12-05-r2.md) applied 2026-12-05 by Claude Code. Round 3 (check-morgan-2026-12-05-r3.md): 13-40-110(3.5)'s disclosure with the return of service added to the rule and the course; 13-40-110 read 2026-12-05 in the official 2026 text, annotations cut.

### crt-co-morgan-sheriff-service-fees: MINOR (refund step's mileage gloss drops "necessarily" and the rate)

Round 2's three changes hold, as set out above (the refund step limited to an unserved summons, the notice line, and the conditional zone step). Every line, the red lines, the mileage table and the page lines match the images. These are stated rightly: (a.5), (b.5), (c.5), (h.5)(I)-(II), (2), 105.5(1)-(2), 106(1)-(2), 109 and 116(1).

One point. The refund step's gloss, "(the miles actually traveled on the attempts, or the single zone fee)", drops two limits that (h.5)(I) sets: miles "actually and necessarily traveled", and no more than the county's rate under 30-11-107(1)(t). The rule states (h.5)(I) rightly earlier, so the gloss should match it.

In `rule`, replace:
> besides the mileage (h.5) allows (the miles actually traveled on the attempts, or the single zone fee),

with:
> besides the mileage (h.5) allows (the miles actually and necessarily traveled on the attempts, at no more than the county's rate, or the single zone fee),

In `notes`, replace:
> Round 2 (check-morgan-2026-12-05-r2.md) applied 2026-12-05 by Claude Code.

with:
> Round 2 (check-morgan-2026-12-05-r2.md) applied 2026-12-05 by Claude Code. Round 3 (check-morgan-2026-12-05-r3.md): the refund step's mileage keeps (h.5)(I)'s 'necessarily' and the county's rate.

### crt-co-morgan-sheriff-eviction-papers: OK

Round 2's 504 note is in. The four steps, the title 38 line, the priority line and every schedule line match. The statutes and rules are stated rightly. The course is safe, and it sends the landlord to crt-co-morgan-service-and-returns for the return, so the (3.5) step added there reaches it.

### crt-co-morgan-sheriff-writ-fee: OK

The writ line (clean image), the priority, scheduling and civil standby lines match. These are stated rightly: (gg), (1.5) (read whole), (2), 106(1), 109, 13-40-115(3) and 122(1)(a), (a.5), (b) and (c). Both readings of '$60 / UP TO $200' are fair. The mileage sentence keeps (gg)'s "necessarily incurred" and "once per location". The course is safe.

### crt-co-morgan-sheriff-collection-fees: MINOR (the 12.00 on show-cause papers measured against (b.5))

Every line matches the images. These are stated rightly, with the thresholds sized right: (a.5), (f), (g), (i), (j), (k), (l), (m), (r), (s), (t), (x), (y), (z), (ee) and (ff).

One point. The schedule's 12.00 non-service figures in this row are on 'MOTION REVIVAL OF JUDGMENT NOTICE TO SHOW CAUSE' and 'ORDER TO SHOW CAUSE CONTEMPT'. The row says the 12.00 is "within (b.5)'s $20". (b.5) is "For making a return on a summons in other than a criminal action not served". A notice or order to show cause isn't a summons, and no other paragraph sets a return fee for one ((d.5) is for subpoenas). Round 2 drew the same line for notices in crt-co-morgan-sheriff-service-fees, and this row should match it. Nothing in the course turns on the 12.00.

In `rule`, replace:
> ((a.5)), with the 12.00 for one not served within (b.5)'s $20 if it is charged instead of the $35 (crt-co-morgan-sheriff-service-fees).

with:
> ((a.5)). For a revival notice to show cause or an order to show cause for contempt that isn't served, the schedule shows 12.00; (b.5)'s $20 return fee names only an unserved summons, and no paragraph of 30-1-104 sets a return fee for an unserved show-cause notice or order, so whether the 12.00 may be kept is for the courts (compare crt-co-morgan-sheriff-service-fees).

In `notes`, replace:
> Round 2 (check-morgan-2026-12-05-r2.md) applied 2026-12-05 by Claude Code.

with:
> Round 2 (check-morgan-2026-12-05-r2.md) applied 2026-12-05 by Claude Code. Round 3 (check-morgan-2026-12-05-r3.md): the 12.00 for an unserved revival notice or order to show cause is no longer measured against (b.5), which names only a summons.

### crt-co-morgan-sc-not-published: OK

Round 2's 504(a) notes edit is in. The search result and the sheriff's small claims line match. These are stated rightly: C.R.C.P. 504(a), 507, 511(b) and 515(a), and C.R.S. 13-6-410. The course checks venue first (lesson 6) and is safe. Serving 15 days before trial also fits the clerk's certified-mail route in 504(c), which the pointed-to co-rule-504-a-small-claims-service-15-days covers.

---

## Spot-check: five high-stakes rules

1. **Victim-survivor service and disclosure** (crt-co-morgan-service-and-returns, -sheriff-eviction-papers): read C.R.S. 13-40-108(1)-(2), 13-40-112(1)-(3) and 13-40-110(3.5).
2. **Eviction summons timing and the default for possession** (crt-co-morgan-returns-not-published, -service-and-returns): read C.R.S. 13-40-111(1), 13-40-112(3) and C.R.C.P. 355(b).
3. **Writ execution waits and expiry** (crt-co-morgan-sheriff-writ-fee): read C.R.S. 13-40-122(1)(a), (a.5), (b) and 13-40-115(3).
4. **Sheriff's writ and service fee limits** (crt-co-morgan-sheriff-writ-fee, -sheriff-service-fees): read C.R.S. 30-1-104(1)(a.5), (b.5), (h.5), (gg) and (2), and 30-1-106(1).
5. **Mandatory mediation before filing** (crt-co-morgan-mediation-not-published): read C.R.S. 13-40-110(1)(a)(I)-(III) and (d).

## Contact edits

None. The Morgan contact rows are right as they stand after round 2's two optional edits.
